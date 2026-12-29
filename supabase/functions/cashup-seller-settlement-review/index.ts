import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
const origins=new Set(["https://cashup-859.pages.dev","http://localhost:8081","http://localhost:19006"]);
const headers=(origin:string|null)=>({"Access-Control-Allow-Origin":origin&&origins.has(origin)?origin:"https://cashup-859.pages.dev","Access-Control-Allow-Headers":"authorization, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS","Vary":"Origin","Content-Type":"application/json"});
const reply=(status:number,body:Record<string,unknown>,origin:string|null)=>new Response(JSON.stringify(body),{status,headers:headers(origin)});
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
Deno.serve(async(req)=>{
 const origin=req.headers.get("origin");
 if(req.method==="OPTIONS")return new Response("ok",{headers:headers(origin)});
 if(req.method!=="POST")return reply(405,{error:"Method not allowed"},origin);
 const bearer=(req.headers.get("Authorization")||"").match(/^Bearer\s+(.+)$/i);
 if(!bearer)return reply(401,{error:"Authentication required"},origin);
 const url=Deno.env.get("SUPABASE_URL"),anon=Deno.env.get("SUPABASE_ANON_KEY"),service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
 if(!url||!anon||!service)return reply(503,{error:"Settlement review is not configured"},origin);
 try{
  const raw=await req.text();
  if(new TextEncoder().encode(raw).byteLength>4096)return reply(413,{error:"Request too large"},origin);
  const body=JSON.parse(raw);
  const auth=createClient(url,anon,{auth:{persistSession:false,autoRefreshToken:false}});
  const {data:{user},error:authError}=await auth.auth.getUser(bearer[1]);
  if(authError||!user)return reply(401,{error:"Invalid session"},origin);
  const roles=Array.isArray(user.app_metadata?.cashup_roles)?user.app_metadata.cashup_roles:[];
  if(!roles.includes("finance_operator"))return reply(403,{error:"Finance operator role required"},origin);
  const settlementId=String(body?.settlement_id||""),action=String(body?.action||"");
  if(!uuid.test(settlementId))return reply(400,{error:"Invalid settlement id"},origin);
  const admin=createClient(url,service,{auth:{persistSession:false,autoRefreshToken:false}});
  const {data:record,error:readError}=await admin.from("cashup_seller_settlements")
   .select("id,seller_user_id,status").eq("id",settlementId).maybeSingle();
  if(readError||!record)return reply(404,{error:"Seller settlement not found"},origin);
  if(record.seller_user_id===user.id)return reply(403,{error:"A seller cannot approve their own settlement"},origin);
  const actions:Record<string,{from:string[],to:string}>={
   submit_review:{from:["draft"],to:"review"},
   approve:{from:["review"],to:"approved"},
   mark_payable:{from:["approved"],to:"payable"},
   hold:{from:["draft","review","approved","payable"],to:"held"},
   reopen:{from:["held"],to:"review"}
  };
  const transition=actions[action];
  if(!transition)return reply(400,{error:"Unsupported settlement review action"},origin);
  if(!transition.from.includes(record.status))return reply(409,{error:"Settlement is not in the required state"},origin);
  const patch:Record<string,unknown>={status:transition.to};
  if(action==="approve"){patch.approved_by=user.id;patch.approved_at=new Date().toISOString();}
  const {data,error}=await admin.from("cashup_seller_settlements")
   .update(patch).eq("id",settlementId).eq("status",record.status).select("id,status,net_minor,currency").maybeSingle();
  if(error||!data)return reply(409,{error:"Settlement transition was rejected"},origin);
  return reply(200,{ok:true,...data,money_transferred:false},origin);
 }catch{return reply(400,{error:"Invalid settlement review request"},origin);}
});

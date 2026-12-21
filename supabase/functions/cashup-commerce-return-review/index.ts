import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
const allowedOrigins=new Set(["https://cashup-859.pages.dev","http://localhost:8081","http://localhost:19006"]);
const cors=(origin:string|null)=>({"Access-Control-Allow-Origin":origin&&allowedOrigins.has(origin)?origin:"https://cashup-859.pages.dev","Access-Control-Allow-Headers":"authorization, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS","Vary":"Origin","Content-Type":"application/json"});
const reply=(status:number,body:Record<string,unknown>,origin:string|null)=>new Response(JSON.stringify(body),{status,headers:cors(origin)});
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
Deno.serve(async(req)=>{
 const origin=req.headers.get("origin");
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors(origin)});
 if(req.method!=="POST")return reply(405,{error:"Method not allowed"},origin);
 const bearer=(req.headers.get("Authorization")||"").match(/^Bearer\s+(.+)$/i);
 if(!bearer)return reply(401,{error:"Authentication required"},origin);
 const url=Deno.env.get("SUPABASE_URL"),anon=Deno.env.get("SUPABASE_ANON_KEY"),service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
 if(!url||!anon||!service)return reply(503,{error:"Returns service is not configured"},origin);
 try{
  const raw=await req.text();
  if(new TextEncoder().encode(raw).byteLength>4096)return reply(413,{error:"Request too large"},origin);
  const body=JSON.parse(raw);
  const auth=createClient(url,anon,{auth:{persistSession:false,autoRefreshToken:false}});
  const {data:{user},error:authError}=await auth.auth.getUser(bearer[1]);
  if(authError||!user)return reply(401,{error:"Invalid session"},origin);
  const roles=Array.isArray(user.app_metadata?.cashup_roles)?user.app_metadata.cashup_roles:[];
  const admin=createClient(url,service,{auth:{persistSession:false,autoRefreshToken:false}});
  const returnId=String(body?.return_id||"");
  const action=String(body?.action||"");
  if(!uuid.test(returnId))return reply(400,{error:"Invalid return id"},origin);
  const {data:record,error:readError}=await admin.from("cashup_commerce_return_cases")
   .select("id,order_id,buyer_user_id,seller_user_id,requested_amount_minor,currency,status")
   .eq("id",returnId).maybeSingle();
  if(readError||!record)return reply(404,{error:"Return case not found"},origin);
  if(user.id===record.buyer_user_id||user.id===record.seller_user_id)
   return reply(403,{error:"A buyer or seller cannot review their own return"},origin);

  if(["start_review","approve","reject"].includes(action)){
   if(!roles.includes("returns_moderator"))return reply(403,{error:"Returns moderator role required"},origin);
   const transitions:Record<string,{from:string[],to:string}>={
    start_review:{from:["requested"],to:"under_review"},
    approve:{from:["requested","under_review"],to:"approved"},
    reject:{from:["requested","under_review"],to:"rejected"}
   };
   const transition=transitions[action];
   if(!transition.from.includes(record.status))return reply(409,{error:"Return case is not in a reviewable state"},origin);
   const {data,error}=await admin.from("cashup_commerce_return_cases")
    .update({status:transition.to,resolution_note:String(body?.resolution_note||"").slice(0,2000)})
    .eq("id",returnId).eq("status",record.status).select("id,status").maybeSingle();
   if(error||!data)return reply(409,{error:"Return review action was rejected"},origin);
   return reply(200,{ok:true,return_id:data.id,status:data.status},origin);
  }

  if(action==="request_refund"){
   if(!roles.includes("finance_operator"))return reply(403,{error:"Finance operator role required"},origin);
   if(record.status!=="approved"&&record.status!=="item_received")
    return reply(409,{error:"Return must be approved and, where required, received before refund request"},origin);
   const amount=Number(body?.amount_minor),key=String(body?.idempotency_key||"");
   if(!Number.isSafeInteger(amount)||amount<=0||amount>Number(record.requested_amount_minor)||key.length<8||key.length>200)
    return reply(400,{error:"Invalid refund amount or idempotency key"},origin);
   const {data:order,error:orderError}=await admin.from("cashup_commerce_orders")
    .select("financial_order_id").eq("id",record.order_id).maybeSingle();
   if(orderError||!order)return reply(404,{error:"Financial order not found"},origin);
   const {data:existing,error:existingError}=await admin.from("cashup_commerce_refunds")
    .select("id,amount_minor,status").eq("idempotency_key",key).maybeSingle();
   if(existingError)return reply(409,{error:"Refund idempotency check failed"},origin);
   if(existing){
    if(existing.amount_minor!==amount)return reply(409,{error:"Refund key reused with a different amount"},origin);
    return reply(200,{ok:true,refund_id:existing.id,status:existing.status,idempotent_replay:true},origin);
   }
   const {data:refund,error:refundError}=await admin.from("cashup_commerce_refunds").insert({
    return_case_id:returnId,financial_order_id:order.financial_order_id,amount_minor:amount,
    currency:record.currency,idempotency_key:key,status:"requested"
   }).select("id,status").single();
   if(refundError||!refund)return reply(409,{error:"Refund request could not be recorded"},origin);
   const {error:updateError}=await admin.from("cashup_commerce_return_cases")
    .update({status:"refund_pending"}).eq("id",returnId).eq("status",record.status);
   if(updateError)return reply(409,{error:"Refund recorded but return state requires reconciliation"},origin);
   return reply(200,{ok:true,refund_id:refund.id,status:refund.status,idempotent_replay:false,provider_refund_not_sent:true},origin);
  }
  return reply(400,{error:"Unsupported return action"},origin);
 }catch{return reply(400,{error:"Invalid returns request"},origin);}
});

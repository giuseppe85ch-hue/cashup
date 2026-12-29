import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const jsonHeaders={"Content-Type":"application/json","Cache-Control":"no-store"};
const reply=(status:number,body:Record<string,unknown>)=>new Response(JSON.stringify(body),{status,headers:jsonHeaders});
const constantTimeEqual=(a:string,b:string)=>{
 const encoder=new TextEncoder(), left=encoder.encode(a), right=encoder.encode(b);
 let diff=left.length^right.length;
 const size=Math.max(left.length,right.length);
 for(let i=0;i<size;i++)diff|=(left[i]||0)^(right[i]||0);
 return diff===0;
};

Deno.serve(async(req)=>{
 if(req.method!=="POST")return reply(405,{error:"Method not allowed"});
 const secret=Deno.env.get("CASHUP_RESERVATION_CRON_SECRET")||"";
 if(secret.length<32)return reply(503,{error:"Reservation expiry scheduler is not configured"});
 const supplied=req.headers.get("x-cashup-cron-secret")||"";
 if(!constantTimeEqual(secret,supplied))return reply(401,{error:"Unauthorized"});
 const url=Deno.env.get("SUPABASE_URL"),service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
 if(!url||!service)return reply(503,{error:"Reservation expiry service is not configured"});
 try{
  const raw=await req.text();
  if(new TextEncoder().encode(raw).byteLength>1024)return reply(413,{error:"Request too large"});
  if(raw.trim()&&raw.trim()!=="{}")return reply(400,{error:"Unexpected request body"});
  const admin=createClient(url,service,{auth:{persistSession:false,autoRefreshToken:false}});
  const {data,error}=await admin.rpc("cashup_commerce_release_order_reservations",{p_order_id:null});
  if(error)return reply(503,{error:"Expired reservations could not be released"});
  return reply(200,{ok:true,released_reservations:Number(data)||0});
 }catch{return reply(400,{error:"Invalid scheduler request"});}
});

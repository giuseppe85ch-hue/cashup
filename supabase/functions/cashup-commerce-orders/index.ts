import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigins = new Set(["https://cashup-859.pages.dev","http://localhost:8081","http://localhost:19006"]);
const cors = (origin: string | null) => ({
  "Access-Control-Allow-Origin": origin && allowedOrigins.has(origin) ? origin : "https://cashup-859.pages.dev",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
  "Content-Type": "application/json",
});
const respond = (status: number, body: Record<string, unknown>, origin: string | null) =>
  new Response(JSON.stringify(body), { status, headers: cors(origin) });
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

Deno.serve(async (req) => {
  const origin=req.headers.get("origin");
  if(req.method==="OPTIONS") return new Response("ok",{headers:cors(origin)});
  if(req.method!=="POST") return respond(405,{error:"Method not allowed"},origin);
  const bearer=(req.headers.get("Authorization")||"").match(/^Bearer\s+(.+)$/i);
  if(!bearer) return respond(401,{error:"Authentication required"},origin);
  const url=Deno.env.get("SUPABASE_URL"),anon=Deno.env.get("SUPABASE_ANON_KEY"),service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if(!url||!anon||!service) return respond(503,{error:"Commerce order service is not configured"},origin);
  try {
    const raw=await req.text();
    if(new TextEncoder().encode(raw).byteLength>4096) return respond(413,{error:"Request too large"},origin);
    const body=JSON.parse(raw);
    const auth=createClient(url,anon,{auth:{persistSession:false,autoRefreshToken:false}});
    const {data:{user},error:authError}=await auth.auth.getUser(bearer[1]);
    if(authError||!user) return respond(401,{error:"Invalid session"},origin);
    const admin=createClient(url,service,{auth:{persistSession:false,autoRefreshToken:false}});
    const action=String(body?.action||"");

    if(action==="create") {
      const listingId=String(body?.listing_id||"");
      const quantity=Number(body?.quantity);
      const key=String(body?.idempotency_key||"");
      if(!uuid.test(listingId)||!Number.isInteger(quantity)||quantity<1||quantity>100||key.length<8||key.length>200)
        return respond(400,{error:"Invalid order input"},origin);
      const {data,error}=await admin.rpc("cashup_commerce_create_order",{
        p_buyer_user_id:user.id,p_listing_id:listingId,p_quantity:quantity,p_idempotency_key:key
      });
      if(error) return respond(409,{error:"Order could not be created; listing availability or order rules may have changed"},origin);
      return respond(200,{ok:true,...data},origin);
    }

    if(action==="create_from_quote") {
      const quoteId=String(body?.quote_id||"");
      const key=String(body?.idempotency_key||"");
      if(!uuid.test(quoteId)||key.length<8||key.length>200)
        return respond(400,{error:"Invalid checkout quote input"},origin);
      const {data,error}=await admin.rpc("cashup_commerce_create_order_from_quote",{
        p_buyer_user_id:user.id,p_quote_id:quoteId,p_idempotency_key:key
      });
      if(error) return respond(409,{error:"Checkout quote is expired, already consumed, changed or no longer eligible"},origin);
      return respond(200,{ok:true,...data},origin);
    }

    if(action==="cancel") {
      const orderId=String(body?.order_id||"");
      if(!uuid.test(orderId)) return respond(400,{error:"Invalid order id"},origin);
      const {data:order,error:readError}=await admin.from("cashup_commerce_orders")
        .select("id,buyer_user_id,status").eq("id",orderId).maybeSingle();
      if(readError||!order) return respond(404,{error:"Order not found"},origin);
      if(order.buyer_user_id!==user.id) return respond(403,{error:"Only the buyer can cancel this reservation"},origin);
      if(order.status!=="awaiting_payment") return respond(409,{error:"Only unpaid reservations can be cancelled"},origin);
      const {data,error}=await admin.rpc("cashup_commerce_release_order_reservations",{p_order_id:orderId});
      if(error||data!==1) return respond(409,{error:"Order reservation could not be released"},origin);
      return respond(200,{ok:true,order_id:orderId,status:"cancelled"},origin);
    }

    if(action==="request_return") {
      const orderId=String(body?.order_id||"");
      const reason=String(body?.reason_code||"");
      const description=String(body?.description||"");
      const amount=Number(body?.amount_minor);
      if(!uuid.test(orderId)||!["not_received","damaged","not_as_described","wrong_item","changed_mind","other"].includes(reason)
        ||!Number.isSafeInteger(amount)||amount<=0||description.length>5000)
        return respond(400,{error:"Invalid return request"},origin);
      const {data,error}=await admin.rpc("cashup_commerce_request_return",{
        p_buyer_user_id:user.id,p_order_id:orderId,p_reason_code:reason,
        p_description:description,p_amount_minor:amount
      });
      if(error) return respond(409,{error:"Return request could not be accepted"},origin);
      return respond(200,{ok:true,...data},origin);
    }

    if(action==="update_fulfilment") {
      const orderId=String(body?.order_id||"");
      const status=String(body?.status||"");
      const carrier=String(body?.carrier_name||"");
      const tracking=String(body?.tracking_reference||"");
      const note=String(body?.event_note||"");
      if(!uuid.test(orderId)||!["preparing","ready_for_pickup","shipped","failed","returned"].includes(status)
        ||carrier.length>120||tracking.length>200||note.length>2000)
        return respond(400,{error:"Invalid fulfilment update"},origin);
      const {data,error}=await admin.rpc("cashup_commerce_update_fulfilment",{
        p_seller_user_id:user.id,p_order_id:orderId,p_status:status,
        p_carrier_name:carrier,p_tracking_reference:tracking,p_event_note:note
      });
      if(error) return respond(409,{error:"Seller fulfilment update was rejected"},origin);
      return respond(200,{ok:true,...data},origin);
    }

    return respond(400,{error:"Unsupported commerce order action"},origin);
  } catch {
    return respond(400,{error:"Invalid commerce order request"},origin);
  }
});

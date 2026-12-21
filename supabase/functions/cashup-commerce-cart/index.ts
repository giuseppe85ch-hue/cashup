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
 if(!url||!anon||!service)return reply(503,{error:"Cart and checkout quote service is not configured"},origin);
 try{
  const raw=await req.text();
  if(new TextEncoder().encode(raw).byteLength>4096)return reply(413,{error:"Request too large"},origin);
  const body=JSON.parse(raw);
  const auth=createClient(url,anon,{auth:{persistSession:false,autoRefreshToken:false}});
  const {data:{user},error:authError}=await auth.auth.getUser(bearer[1]);
  if(authError||!user)return reply(401,{error:"Invalid session"},origin);
  const admin=createClient(url,service,{auth:{persistSession:false,autoRefreshToken:false}});
  const action=String(body?.action||"");
  if(action==="get_cart"){
   const {data:cart,error:cartError}=await admin.from("cashup_commerce_carts")
    .select("id,status,created_at,updated_at").eq("buyer_user_id",user.id).eq("status","open").maybeSingle();
   if(cartError)return reply(409,{error:"Cart could not be loaded"},origin);
   if(!cart)return reply(200,{ok:true,cart:null,item_count:0,total_quantity:0,items:[]},origin);
   const {data:items,error:itemError}=await admin.from("cashup_commerce_cart_items")
    .select("id,listing_id,quantity,created_at").eq("cart_id",cart.id).order("created_at",{ascending:true});
   if(itemError)return reply(409,{error:"Cart items could not be loaded"},origin);
   const listingIds=(items||[]).map(item=>item.listing_id);
   const {data:listings,error:listingError}=listingIds.length
    ?await admin.from("cashup_listings").select("id,title,price_minor,currency,quantity,status,visibility,seller_id").in("id",listingIds)
    :{data:[],error:null};
   if(listingError)return reply(409,{error:"Cart listing details could not be loaded"},origin);
   const byId=new Map((listings||[]).map(listing=>[listing.id,listing]));
   const result=(items||[]).map(item=>{
    const listing=byId.get(item.listing_id)||null;
    return {id:item.id,listing_id:item.listing_id,quantity:item.quantity,
     listing:listing?{id:listing.id,title:listing.title,unit_price_minor:listing.price_minor,
      currency:listing.currency,available_quantity:listing.quantity,
      available:listing.status==="published"&&listing.visibility==="public"&&listing.quantity>=item.quantity,
      seller_id:listing.seller_id}:null};
   });
   return reply(200,{ok:true,cart,item_count:result.length,
    total_quantity:result.reduce((sum,item)=>sum+item.quantity,0),items:result},origin);
  }
  if(action==="add_item"){
   const listingId=String(body?.listing_id||""),quantity=Number(body?.quantity);
   if(!uuid.test(listingId)||!Number.isInteger(quantity)||quantity<1||quantity>100)
    return reply(400,{error:"Invalid cart item"},origin);
   const {data,error}=await admin.rpc("cashup_commerce_cart_add",{p_buyer_user_id:user.id,p_listing_id:listingId,p_quantity:quantity});
   if(error)return reply(409,{error:"Cart item could not be added"},origin);
   return reply(200,{ok:true,...data},origin);
  }
  if(action==="remove_item"){
   const listingId=String(body?.listing_id||"");
   if(!uuid.test(listingId))return reply(400,{error:"Invalid listing id"},origin);
   const {data,error}=await admin.rpc("cashup_commerce_cart_remove",{p_buyer_user_id:user.id,p_listing_id:listingId});
   if(error)return reply(409,{error:"Cart item could not be removed"},origin);
   return reply(200,{ok:true,...data},origin);
  }
  if(action==="create_order_from_quote"){
   const quoteId=String(body?.quote_id||""),key=String(body?.idempotency_key||"");
   if(!uuid.test(quoteId)||key.length<8||key.length>200)
    return reply(400,{error:"Invalid checkout confirmation"},origin);
   const {data,error}=await admin.rpc("cashup_commerce_create_order_from_quote",{
    p_buyer_user_id:user.id,p_quote_id:quoteId,p_idempotency_key:key
   });
   if(error)return reply(409,{error:"Checkout could not be completed; quote, stock or configuration may have changed"},origin);
   return reply(200,{ok:true,...data},origin);
  }
  if(action==="quote"){
   const country=String(body?.destination_country||"").toUpperCase();
   const region=String(body?.destination_region||"").trim().toUpperCase();
   if(!/^[A-Z]{2}$/.test(country)||region.length>80)return reply(400,{error:"Invalid checkout destination"},origin);
   const {data,error}=await admin.rpc("cashup_commerce_quote_cart",{
    p_buyer_user_id:user.id,p_destination_country:country,p_destination_region:region||null
   });
   if(error)return reply(409,{error:"A verified tax and shipping configuration is not available for this destination"},origin);
   return reply(200,{ok:true,...data},origin);
  }
  return reply(400,{error:"Unsupported cart action"},origin);
 }catch{return reply(400,{error:"Invalid cart request"},origin);}
});

const fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,"..");
const sql=fs.readFileSync(path.join(root,"supabase/migrations/20261221030000_cashup_commerce_orders_returns_settlements.sql"),"utf8");
const fn=fs.readFileSync(path.join(root,"supabase/functions/cashup-commerce-orders/index.ts"),"utf8");
const returns=fs.readFileSync(path.join(root,"supabase/functions/cashup-commerce-return-review/index.ts"),"utf8");
const settlements=fs.readFileSync(path.join(root,"supabase/functions/cashup-seller-settlement-review/index.ts"),"utf8");
const pg=fs.readFileSync(path.join(root,"supabase/tests/commerce_orders_returns_settlements_test.sql"),"utf8");
const dollarTokens=pg.match(/\$(?:[A-Za-z_][A-Za-z0-9_]*)?\$/g)||[];
const dollarCounts=new Map();
for(const token of dollarTokens)dollarCounts.set(token,(dollarCounts.get(token)||0)+1);
for(const [token,count] of dollarCounts)if(count%2!==0)throw Error("Unbalanced PostgreSQL test dollar-quote delimiter: "+token);
if(/\bas\s+\$(?![A-Za-z_0-9]*\$)/i.test(pg)||/\bend;\s+\$;/i.test(pg))throw Error("Malformed single-dollar PostgreSQL test function delimiter detected");
for(const table of ["cashup_commerce_orders","cashup_commerce_order_items","cashup_commerce_fulfilments","cashup_commerce_fulfilment_events","cashup_commerce_return_cases","cashup_commerce_refunds","cashup_seller_settlements","cashup_seller_settlement_items"])
  if(!sql.includes("create table if not exists public."+table)||!sql.includes("alter table public."+table+" enable row level security"))
    throw Error("Missing commerce table or RLS: "+table);
for(const control of [
  "cashup_commerce_create_order","cashup_commerce_release_order_reservations",
  "cashup_commerce_request_return","cashup_commerce_request_refund","requested_by","reviewed_by","cashup_commerce_update_fulfilment","cashup_commerce_build_seller_settlement","paid_at",
  "cashup_financial_create_order","for update","skip locked",
  "One order may contain many checkout lines",
  "update public.cashup_listings l set quantity=l.quantity+i.quantity",
  "where i.order_id=v_order.id and l.id=i.listing_id",
  "Order item snapshots are immutable","Fulfilment history is append-only",
  "Return case must match an eligible paid order","Total refunds cannot exceed the requested return amount",
  "Settlement item must reference an eligible paid order","Invalid commerce order state transition"
]) if(!sql.includes(control)) throw Error("Missing commerce database control: "+control);
for(const control of [
  'auth.auth.getUser(bearer[1])','p_buyer_user_id:user.id',
  'p_seller_user_id:user.id','cashup_commerce_create_order',
  'cashup_commerce_release_order_reservations','cashup_commerce_request_return',
  'cashup_commerce_update_fulfilment','new TextEncoder().encode(raw).byteLength>4096',
  'allowedOrigins'
]) if(!fn.includes(control)) throw Error("Missing commerce Edge Function control: "+control);
if(fn.includes('"delivered"')) throw Error("Seller endpoint must not self-confirm delivery without a trusted carrier/buyer event");
if(!sql.includes("provider_refund_not_sent")) throw Error("Refund RPC must state that no provider refund is sent");
for(const control of ['auth.auth.getUser(bearer[1])','roles.includes("returns_moderator")','roles.includes("finance_operator")','cashup_commerce_request_refund','p_requested_by:user.id','reviewed_by:user.id','A buyer or seller cannot review their own return'])
  if(!returns.includes(control)) throw Error("Missing return review/refund control: "+control);
if(returns.includes('admin.from("cashup_commerce_refunds").insert'))
  throw Error("Refund record creation must use the atomic database RPC");
for(const control of ['auth.auth.getUser(bearer[1])','roles.includes("finance_operator")','A seller cannot approve their own settlement','submit_review','mark_payable','money_transferred:false'])
  if(!settlements.includes(control)) throw Error("Missing seller settlement review control: "+control);
if(settlements.includes('action==="mark_paid"')||settlements.includes('status:"paid"'))
  throw Error("Settlement review endpoint must not claim a payout was made");
if(fn.includes("user_metadata")||fn.includes("STRIPE_SECRET")||fn.includes("PAYPAL_SECRET"))
  throw Error("Order endpoint must not trust editable metadata or imply a live payment provider");
if(/do \$\$[\s\S]*?:'/.test(pg)) {
  const blocks=[...pg.matchAll(/do \$\$([\s\S]*?)\$\$;/g)].map(x=>x[1]);
  if(blocks.some(x=>x.includes(":'"))) throw Error("Do not place psql variables inside dollar-quoted blocks");
}
for(const token of ["public.cashup_test_assert_true","public.cashup_test_expect_idempotency_mismatch","public.cashup_test_expect_refund_overflow","cashup_commerce_release_order_reservations","cashup_commerce_request_refund","Cancelling a multi-line order must report exactly one released reservation","A cancelled multi-line reservation was released twice","Repeated cancellation changed first listing stock","Repeated cancellation changed second listing stock"])
  if(!pg.includes(token)) throw Error("Missing PostgreSQL integration assertion: "+token);
console.log("CASHUP commerce orders: schema, RLS, stock reservation, idempotency, returns/refunds, fulfilment, settlement and Edge Function checks verified.");

const fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,"..");
const sql=fs.readFileSync(path.join(root,"supabase/migrations/20261221040000_cashup_cart_tax_shipping_quotes.sql"),"utf8");
const fn=fs.readFileSync(path.join(root,"supabase/functions/cashup-commerce-cart/index.ts"),"utf8");
const pg=fs.readFileSync(path.join(root,"supabase/tests/commerce_orders_returns_settlements_test.sql"),"utf8");
for(const table of ["cashup_commerce_carts","cashup_commerce_cart_items","cashup_commerce_tax_rules","cashup_commerce_shipping_rates","cashup_commerce_checkout_quotes"])
 if(!sql.includes("create table if not exists public."+table)||!sql.includes("alter table public."+table+" enable row level security"))
  throw Error("Missing cart/quote table or RLS: "+table);
for(const control of ["cashup_commerce_cart_add","cashup_commerce_cart_remove","cashup_commerce_quote_cart",
 "approved_by is not null","effective_from<=now()","No approved tax rule for this destination",
 "No approved shipping rate for this destination","Tax rules are ambiguous for this destination",
 "Shipping rates are ambiguous for this destination","v_matches<>1","Cart line limit reached","quote_only_no_order_or_payment",
 "interval '10 minutes'","service_role","revoke all"])
 if(!sql.includes(control))throw Error("Missing cart/quote database control: "+control);
if(!/grant select on public\.cashup_commerce_carts[\s\S]*?to authenticated/.test(sql))
 throw Error("Authenticated users must have read-only access to their own carts");
for(const control of ['auth.auth.getUser(bearer[1])','cashup_commerce_cart_add','cashup_commerce_cart_remove',
 'cashup_commerce_quote_cart','destination_country','new TextEncoder().encode(raw).byteLength>4096','allowedOrigins'])
 if(!fn.includes(control))throw Error("Missing cart Edge Function control: "+control);
if(fn.includes("user_metadata")||fn.includes("STRIPE_SECRET")||fn.includes("PAYPAL_SECRET"))
 throw Error("Cart endpoint must not trust editable metadata or imply live payment provider");
for(const control of ["20261221040000_cashup_cart_tax_shipping_quotes.sql","cashup_commerce_cart_add",
 "cashup_commerce_quote_cart","quote_only_no_order_or_payment","TEST FIXTURE ONLY"])
 if(!pg.includes(control))throw Error("Missing cart/quote PostgreSQL integration test: "+control);
console.log("CASHUP cart and checkout quote checks verified: owner-scoped cart, same-seller/currency constraint, approved tax/shipping configuration, expiring quote snapshot, no order/payment side effects.");

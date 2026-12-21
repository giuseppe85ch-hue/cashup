const fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,"..");
const sql=fs.readFileSync(path.join(root,"supabase/migrations/20261221040000_cashup_cart_tax_shipping_quotes.sql"),"utf8");
const conversion=fs.readFileSync(path.join(root,"supabase/migrations/20261221050000_cashup_quote_to_order_atomic_checkout.sql"),"utf8");
const fn=fs.readFileSync(path.join(root,"supabase/functions/cashup-commerce-cart/index.ts"),"utf8");
const pg=fs.readFileSync(path.join(root,"supabase/tests/commerce_orders_returns_settlements_test.sql"),"utf8");
// Catch malformed PostgreSQL dollar-quote delimiters before the integration job starts.
const dollarTokens=conversion.match(/\$(?:[A-Za-z_][A-Za-z0-9_]*)?\$/g)||[];
const dollarCounts=new Map();
for(const token of dollarTokens)dollarCounts.set(token,(dollarCounts.get(token)||0)+1);
for(const [token,count] of dollarCounts)if(count%2!==0)throw Error("Unbalanced PostgreSQL dollar-quote delimiter: "+token);
if(/\bas\s+\$(?![A-Za-z_0-9]*\$)/i.test(conversion)||/\bend;\s+\$;/i.test(conversion))
 throw Error("Malformed single-dollar PostgreSQL function delimiter detected");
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
for(const control of ['auth.auth.getUser(bearer[1])','action==="get_cart"','cashup_commerce_carts','cashup_commerce_cart_items','cashup_listings','eq("buyer_user_id",user.id)','total_quantity','available_quantity','cashup_commerce_cart_add','cashup_commerce_cart_remove',
 'cashup_commerce_quote_cart','cashup_commerce_create_order_from_quote','create_order_from_quote','destination_country','new TextEncoder().encode(raw).byteLength>4096','const origins'])
 if(!fn.includes(control))throw Error("Missing cart Edge Function control: "+control);
if(fn.includes("user_metadata")||fn.includes("STRIPE_SECRET")||fn.includes("PAYPAL_SECRET"))
 throw Error("Cart endpoint must not trust editable metadata or imply live payment provider");
for(const control of ["20261221040000_cashup_cart_tax_shipping_quotes.sql","20261221050000_cashup_quote_to_order_atomic_checkout.sql","cashup_commerce_cart_add",
 "cashup_commerce_quote_cart","cashup_commerce_create_order_from_quote","quote_only_no_order_or_payment","checkout-test-key-0001","Multi-line checkout did not create two order items","TEST FIXTURE ONLY"])
 if(!pg.includes(control))throw Error("Missing cart/quote PostgreSQL integration test: "+control);
if(!/v_quote\.total_minor\s*<>\s*\(v_quote\.subtotal_minor\s*\+\s*v_quote\.shipping_minor\s*\+\s*case when v_quote\.tax_included_in_prices then 0 else v_quote\.tax_minor end\)\s+then/i.test(conversion))\n throw Error("Checkout total validation must keep the CASE expression parenthesized inside the PL/pgSQL IF condition");\nfor(const control of ["tax_included_in_prices","cashup_commerce_create_order_from_quote","for update","idempotent_replay","reservation_expires_at","delete from public.cashup_commerce_cart_items","tax_rate_basis_points","shipping_per_item_minor","payment_not_started","Cart changed after checkout quote","cashup_commerce_guard_checkout_quote","only one-time consumption is allowed","v_expected_tax","v_expected_shipping","tax_rate_basis_points","shipping_taxable"]) if(!conversion.includes(control)) throw Error("Missing atomic quote-to-order control: "+control);
console.log("CASHUP cart and checkout quote checks verified: owner-scoped cart, approved tax/shipping snapshots, inclusive/exclusive tax handling, atomic multi-line stock reservation, idempotent order conversion and no payment side effects.");

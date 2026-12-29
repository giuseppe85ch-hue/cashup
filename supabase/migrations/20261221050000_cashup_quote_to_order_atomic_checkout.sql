-- CASHUP quote-to-order atomic conversion: multi-line, one seller/currency, stock and financial snapshot.
alter table public.cashup_commerce_checkout_quotes
 add column if not exists tax_included_in_prices boolean not null default false,
 add column if not exists consumed_at timestamptz,
 add column if not exists tax_rate_basis_points integer,
 add column if not exists shipping_taxable boolean,
 add column if not exists shipping_base_minor bigint,
 add column if not exists shipping_per_item_minor bigint,
 add column if not exists shipping_handling_days integer,
 add column if not exists shipping_service_name text;
alter table public.cashup_commerce_checkout_quotes
 drop constraint if exists cashup_commerce_checkout_quotes_total_minor_check;
alter table public.cashup_commerce_checkout_quotes
 drop constraint if exists cashup_commerce_checkout_quotes_check;
alter table public.cashup_commerce_checkout_quotes
 add constraint cashup_commerce_checkout_quotes_total_minor_check
 check(total_minor=subtotal_minor+shipping_minor+
   case when tax_included_in_prices then 0 else tax_minor end);

alter table public.cashup_commerce_orders
 add column if not exists shipping_minor bigint not null default 0 check(shipping_minor>=0),
 add column if not exists tax_minor bigint not null default 0 check(tax_minor>=0),
 add column if not exists tax_included_in_prices boolean not null default false,
 add column if not exists checkout_quote_id uuid references public.cashup_commerce_checkout_quotes(id) on delete restrict,
 add column if not exists total_minor bigint generated always as
  (subtotal_minor+shipping_minor+case when tax_included_in_prices then 0 else tax_minor end) stored;
create unique index if not exists cashup_commerce_orders_checkout_quote_unique
 on public.cashup_commerce_orders(checkout_quote_id) where checkout_quote_id is not null;

alter table public.cashup_commerce_return_cases
 drop constraint if exists cashup_commerce_return_cases_requested_amount_minor_check;
alter table public.cashup_commerce_return_cases
 add constraint cashup_commerce_return_cases_requested_amount_minor_check
 check(requested_amount_minor>0);

create or replace function public.cashup_commerce_cart_add(
 p_buyer_user_id uuid,p_listing_id uuid,p_quantity integer
) returns jsonb language plpgsql security definer
set search_path=pg_catalog,public,auth,pg_temp as $cashup$
declare v_listing public.cashup_listings%rowtype; v_seller public.cashup_sellers%rowtype;
 v_cart public.cashup_commerce_carts%rowtype; v_count integer;
begin
 if coalesce(auth.role(),'')<>'service_role' then raise exception 'Server role required'; end if;
 if p_buyer_user_id is null or p_listing_id is null or p_quantity is null or p_quantity not between 1 and 100 then
  raise exception 'Invalid cart item';
 end if;
 insert into public.cashup_commerce_carts(buyer_user_id) values(p_buyer_user_id)
 on conflict(buyer_user_id) do update set status='open',updated_at=now()
 returning * into v_cart;
 select * into v_cart from public.cashup_commerce_carts where id=v_cart.id for update;
 select * into v_listing from public.cashup_listings where id=p_listing_id for update;
 if not found or v_listing.status<>'published' or v_listing.visibility<>'public' or v_listing.price_minor<=0 then
  raise exception 'Listing is unavailable';
 end if;
 select * into v_seller from public.cashup_sellers where id=v_listing.seller_id;
 if not found or v_seller.verification_status<>'verified' or v_seller.owner_user_id=p_buyer_user_id then
  raise exception 'Seller is not eligible';
 end if;
 if exists(select 1 from public.cashup_commerce_cart_items ci
  join public.cashup_listings l on l.id=ci.listing_id
  join public.cashup_sellers s on s.id=l.seller_id
  where ci.cart_id=v_cart.id and (l.seller_id<>v_listing.seller_id or l.currency<>v_listing.currency
   or s.owner_user_id<>v_seller.owner_user_id)) then
  raise exception 'A cart can contain one seller and one currency per checkout';
 end if;
 if not exists(select 1 from public.cashup_commerce_cart_items where cart_id=v_cart.id and listing_id=p_listing_id)
  and (select count(*) from public.cashup_commerce_cart_items where cart_id=v_cart.id)>=100 then
  raise exception 'Cart line limit reached';
 end if;
 if p_quantity>v_listing.quantity then raise exception 'Requested quantity exceeds available stock'; end if;
 insert into public.cashup_commerce_cart_items(cart_id,listing_id,quantity)
 values(v_cart.id,p_listing_id,p_quantity)
 on conflict(cart_id,listing_id) do update set quantity=excluded.quantity,updated_at=now();
 select count(*) into v_count from public.cashup_commerce_cart_items where cart_id=v_cart.id;
 return jsonb_build_object('cart_id',v_cart.id,'item_count',v_count,'quantity',p_quantity,'currency',v_listing.currency);
end $cashup$;
revoke all on function public.cashup_commerce_cart_add(uuid,uuid,integer) from public,anon,authenticated;
grant execute on function public.cashup_commerce_cart_add(uuid,uuid,integer) to service_role;

create or replace function public.cashup_commerce_quote_cart(
 p_buyer_user_id uuid,p_destination_country char(2),p_destination_region text default null
) returns jsonb language plpgsql security definer
set search_path=pg_catalog,public,auth,pg_temp as $$
declare
 v_cart public.cashup_commerce_carts%rowtype; v_seller public.cashup_sellers%rowtype;
 v_seller_id uuid; v_currency char(3); v_subtotal numeric; v_qty integer;
 v_tax_rule public.cashup_commerce_tax_rules%rowtype; v_shipping public.cashup_commerce_shipping_rates%rowtype;
 v_tax numeric; v_shipping_minor numeric; v_total numeric; v_quote_id uuid; v_items jsonb;
 v_matches integer; v_rate integer; v_tax_base numeric; v_total_tax numeric;
begin
 if coalesce(auth.role(),'')<>'service_role' then raise exception 'Server role required'; end if;
 if p_buyer_user_id is null or p_destination_country !~ '^[A-Z]{2}$' then raise exception 'Invalid quote destination'; end if;
 select * into v_cart from public.cashup_commerce_carts where buyer_user_id=p_buyer_user_id and status='open' for update;
 if not found then raise exception 'Open cart not found'; end if;
 select count(distinct l.seller_id),count(distinct l.currency),sum(l.price_minor::numeric*ci.quantity),sum(ci.quantity),
  (array_agg(l.seller_id))[1],(array_agg(l.currency))[1]
 into v_matches,v_rate,v_subtotal,v_qty,v_seller_id,v_currency
 from public.cashup_commerce_cart_items ci join public.cashup_listings l on l.id=ci.listing_id
 where ci.cart_id=v_cart.id and l.status='published' and l.visibility='public' and l.quantity>=ci.quantity;
 if v_matches<>1 or v_rate<>1 then raise exception 'Cart must contain available items from one seller and one currency'; end if;
 if (select count(*) from public.cashup_commerce_cart_items where cart_id=v_cart.id)<>
    (select count(*) from public.cashup_commerce_cart_items ci join public.cashup_listings l on l.id=ci.listing_id
     where ci.cart_id=v_cart.id and l.status='published' and l.visibility='public' and l.quantity>=ci.quantity) then
  raise exception 'One or more cart items are unavailable';
 end if;
 select * into v_seller from public.cashup_sellers where id=v_seller_id;
 if not found or v_seller.verification_status<>'verified' then raise exception 'Seller is not verified'; end if;
 select count(*) into v_matches from public.cashup_commerce_tax_rules r
 where r.seller_country_code=v_seller.country_code and r.buyer_country_code=p_destination_country
  and r.currency=v_currency and r.active and r.approved_by is not null
  and r.effective_from<=now() and (r.effective_until is null or r.effective_until>now())
  and (r.buyer_region_code is null or r.buyer_region_code=upper(nullif(p_destination_region,'')));
 if v_matches=0 then raise exception 'No approved tax rule for this destination'; end if;
 select * into v_tax_rule from public.cashup_commerce_tax_rules r
 where r.seller_country_code=v_seller.country_code and r.buyer_country_code=p_destination_country
  and r.currency=v_currency and r.active and r.approved_by is not null
  and r.effective_from<=now() and (r.effective_until is null or r.effective_until>now())
  and (r.buyer_region_code is null or r.buyer_region_code=upper(nullif(p_destination_region,'')))
 order by (r.buyer_region_code is not null) desc,r.effective_from desc limit 1;
 select count(*) into v_matches from public.cashup_commerce_tax_rules r
 where r.seller_country_code=v_seller.country_code and r.buyer_country_code=p_destination_country
  and r.currency=v_currency and r.active and r.approved_by is not null
  and r.effective_from<=now() and (r.effective_until is null or r.effective_until>now())
  and (r.buyer_region_code is null or r.buyer_region_code=upper(nullif(p_destination_region,'')))
  and (r.buyer_region_code is not null)=(v_tax_rule.buyer_region_code is not null)
  and r.effective_from=v_tax_rule.effective_from;
 if v_matches<>1 then raise exception 'Tax rules are ambiguous for this destination'; end if;
 select count(*) into v_matches from public.cashup_commerce_shipping_rates r
 where r.seller_id=v_seller_id and r.destination_country_code=p_destination_country
  and r.currency=v_currency and r.active and r.approved_by is not null
  and (r.destination_region_code is null or r.destination_region_code=upper(nullif(p_destination_region,'')));
 if v_matches=0 then raise exception 'No approved shipping rate for this destination'; end if;
 select * into v_shipping from public.cashup_commerce_shipping_rates r
 where r.seller_id=v_seller_id and r.destination_country_code=p_destination_country
  and r.currency=v_currency and r.active and r.approved_by is not null
  and (r.destination_region_code is null or r.destination_region_code=upper(nullif(p_destination_region,'')))
 order by (r.destination_region_code is not null) desc limit 1;
 select count(*) into v_matches from public.cashup_commerce_shipping_rates r
 where r.seller_id=v_seller_id and r.destination_country_code=p_destination_country
  and r.currency=v_currency and r.active and r.approved_by is not null
  and (r.destination_region_code is not null)=(v_shipping.destination_region_code is not null);
 if v_matches<>1 then raise exception 'Shipping rates are ambiguous for this destination'; end if;
 v_shipping_minor:=v_shipping.base_minor::numeric+v_shipping.per_item_minor::numeric*v_qty;
 v_tax_base:=v_subtotal+case when v_tax_rule.shipping_taxable then v_shipping_minor else 0 end;
 if v_tax_rule.price_includes_tax then
  v_tax:=round(v_tax_base*v_tax_rule.rate_basis_points/(10000+v_tax_rule.rate_basis_points));
 else
  v_tax:=round(v_tax_base*v_tax_rule.rate_basis_points/10000);
 end if;
 v_total:=v_subtotal+v_shipping_minor+case when v_tax_rule.price_includes_tax then 0 else v_tax end;
 if v_tax>9223372036854775807 or v_shipping_minor>9223372036854775807 or v_total>9223372036854775807 then
  raise exception 'Checkout quote exceeds supported amount range';
 end if;
 select jsonb_agg(jsonb_build_object('listing_id',l.id,'title',l.title,'quantity',ci.quantity,
   'unit_price_minor',l.price_minor,'line_total_minor',l.price_minor::numeric*ci.quantity,'currency',l.currency)
   order by l.id) into v_items
 from public.cashup_commerce_cart_items ci join public.cashup_listings l on l.id=ci.listing_id
 where ci.cart_id=v_cart.id;
 insert into public.cashup_commerce_checkout_quotes(
  cart_id,buyer_user_id,seller_id,seller_country_code,destination_country_code,destination_region_code,
  currency,subtotal_minor,shipping_minor,tax_minor,total_minor,tax_rule_id,shipping_rate_id,item_snapshot,
  tax_included_in_prices,tax_rate_basis_points,shipping_taxable,shipping_base_minor,shipping_per_item_minor,
  shipping_handling_days,shipping_service_name,expires_at
 ) values(v_cart.id,p_buyer_user_id,v_seller_id,v_seller.country_code,p_destination_country,
  upper(nullif(p_destination_region,'')),v_currency,v_subtotal::bigint,v_shipping_minor::bigint,v_tax::bigint,
  v_total::bigint,v_tax_rule.id,v_shipping.id,v_items,v_tax_rule.price_includes_tax,v_tax_rule.rate_basis_points,
  v_tax_rule.shipping_taxable,v_shipping.base_minor,v_shipping.per_item_minor,v_shipping.handling_days,
  v_shipping.service_name,now()+interval '10 minutes')
 returning id into v_quote_id;
 return jsonb_build_object('quote_id',v_quote_id,'currency',v_currency,'subtotal_minor',v_subtotal::bigint,
  'shipping_minor',v_shipping_minor::bigint,'tax_minor',v_tax::bigint,'total_minor',v_total::bigint,
  'tax_included_in_prices',v_tax_rule.price_includes_tax,'shipping_service',v_shipping.service_name,
  'handling_days',v_shipping.handling_days,'expires_in_seconds',600,'quote_only_no_order_or_payment',true);
end; $$;
revoke all on function public.cashup_commerce_quote_cart(uuid,char,text) from public,anon,authenticated;
grant execute on function public.cashup_commerce_quote_cart(uuid,char,text) to service_role;

create or replace function public.cashup_commerce_guard_checkout_quote()
returns trigger language plpgsql set search_path=pg_catalog,public as $cashup$
begin
 if (to_jsonb(new)-'consumed_at') is distinct from (to_jsonb(old)-'consumed_at')
  or old.consumed_at is not null or new.consumed_at is null then
  raise exception 'Checkout quote snapshots are immutable; only one-time consumption is allowed';
 end if;
 return new;
end $cashup$;
revoke all on function public.cashup_commerce_guard_checkout_quote() from public,anon,authenticated;
drop trigger if exists cashup_commerce_checkout_quote_immutable on public.cashup_commerce_checkout_quotes;
create trigger cashup_commerce_checkout_quote_immutable
before update on public.cashup_commerce_checkout_quotes
for each row execute function public.cashup_commerce_guard_checkout_quote();

create or replace function public.cashup_commerce_create_order_from_quote(
 p_buyer_user_id uuid,p_quote_id uuid,p_idempotency_key text
) returns jsonb language plpgsql security definer
set search_path=pg_catalog,public,auth,pg_temp as $$
declare
 v_quote public.cashup_commerce_checkout_quotes%rowtype;
 v_cart public.cashup_commerce_carts%rowtype;
 v_seller public.cashup_sellers%rowtype;
 v_existing public.cashup_commerce_orders%rowtype;
 v_item record; v_financial jsonb; v_financial_id uuid; v_order_id uuid;
 v_check_total numeric; v_check_subtotal numeric; v_lines integer:=0; v_total_qty integer:=0;
 v_expected_tax numeric; v_expected_shipping numeric; v_tax_base numeric;
begin
 if coalesce(auth.role(),'')<>'service_role' then raise exception 'Server role required'; end if;
 if p_buyer_user_id is null or p_quote_id is null or p_idempotency_key is null
  or char_length(p_idempotency_key) not between 8 and 200 then raise exception 'Invalid checkout request'; end if;
 select * into v_existing from public.cashup_commerce_orders
 where checkout_quote_id=p_quote_id for update;
 if found then
  if v_existing.buyer_user_id<>p_buyer_user_id then raise exception 'Checkout quote is not owned by buyer'; end if;
  if exists(select 1 from public.cashup_financial_orders where id=v_existing.financial_order_id
    and idempotency_key=p_idempotency_key) then
   return jsonb_build_object('order_id',v_existing.id,'status',v_existing.status,'idempotent_replay',true,
    'total_minor',v_existing.total_minor);
  end if;
  raise exception 'Checkout quote has already been consumed';
 end if;
 select * into v_quote from public.cashup_commerce_checkout_quotes where id=p_quote_id for update;
 if not found or v_quote.buyer_user_id<>p_buyer_user_id or v_quote.expires_at<=now()
  or v_quote.consumed_at is not null then raise exception 'Checkout quote is expired, consumed or not owned'; end if;
 select * into v_cart from public.cashup_commerce_carts where id=v_quote.cart_id and buyer_user_id=p_buyer_user_id for update;
 if not found or v_cart.status<>'open' then raise exception 'Checkout cart is no longer open'; end if;
 select * into v_seller from public.cashup_sellers where id=v_quote.seller_id for update;
 if not found or v_seller.verification_status<>'verified' or v_seller.country_code<>v_quote.seller_country_code then
  raise exception 'Seller is no longer eligible';
 end if;
 if not exists(select 1 from public.cashup_commerce_tax_rules r where r.id=v_quote.tax_rule_id
  and r.active and r.approved_by is not null and r.effective_from<=now()
  and (r.effective_until is null or r.effective_until>now())
  and r.seller_country_code=v_quote.seller_country_code and r.buyer_country_code=v_quote.destination_country_code
  and r.currency=v_quote.currency and r.price_includes_tax=v_quote.tax_included_in_prices
  and r.rate_basis_points=v_quote.tax_rate_basis_points and r.shipping_taxable=v_quote.shipping_taxable
  and (r.buyer_region_code is null or r.buyer_region_code=v_quote.destination_region_code)) then
  raise exception 'Tax configuration changed after quote';
 end if;
 if not exists(select 1 from public.cashup_commerce_shipping_rates r where r.id=v_quote.shipping_rate_id
  and r.active and r.approved_by is not null and r.seller_id=v_quote.seller_id
  and r.destination_country_code=v_quote.destination_country_code and r.currency=v_quote.currency
  and r.base_minor=v_quote.shipping_base_minor and r.per_item_minor=v_quote.shipping_per_item_minor
  and r.handling_days=v_quote.shipping_handling_days and r.service_name=v_quote.shipping_service_name
  and (r.destination_region_code is null or r.destination_region_code=v_quote.destination_region_code)) then
  raise exception 'Shipping configuration changed after quote';
 end if;
 v_check_subtotal:=0;
 for v_item in
  select x.listing_id,x.title,x.quantity,x.unit_price_minor,x.line_total_minor,x.currency
  from jsonb_to_recordset(v_quote.item_snapshot) as x(
   listing_id uuid,title text,quantity integer,unit_price_minor bigint,line_total_minor bigint,currency char(3))
  order by x.listing_id
 loop
  perform 1 from public.cashup_listings where id=v_item.listing_id for update;
  if not found then raise exception 'A quoted listing no longer exists'; end if;
  if not exists(select 1 from public.cashup_listings l where l.id=v_item.listing_id
   and l.seller_id=v_quote.seller_id and l.status='published' and l.visibility='public'
   and l.currency=v_quote.currency and l.title=v_item.title and l.price_minor=v_item.unit_price_minor
   and l.quantity>=v_item.quantity) then raise exception 'A quoted listing changed or has insufficient stock'; end if;
  if v_item.quantity<1 or v_item.quantity>100 or v_item.line_total_minor<>v_item.unit_price_minor::numeric*v_item.quantity
   or v_item.currency<>v_quote.currency then raise exception 'Invalid quoted item snapshot'; end if;
  v_check_subtotal:=v_check_subtotal+v_item.line_total_minor;
  v_total_qty:=v_total_qty+v_item.quantity;
  v_lines:=v_lines+1;
 end loop;
 if (select count(*) from public.cashup_commerce_cart_items where cart_id=v_cart.id)
   <>jsonb_array_length(v_quote.item_snapshot) then
  raise exception 'Cart changed after checkout quote';
 end if;
 if exists(
  select 1 from jsonb_to_recordset(v_quote.item_snapshot) as x(listing_id uuid,quantity integer)
  where not exists(select 1 from public.cashup_commerce_cart_items ci
   where ci.cart_id=v_cart.id and ci.listing_id=x.listing_id and ci.quantity=x.quantity)
 ) then raise exception 'Cart changed after checkout quote'; end if;
 v_expected_shipping:=v_quote.shipping_base_minor::numeric+
  v_quote.shipping_per_item_minor::numeric*v_total_qty;
 v_tax_base:=v_quote.subtotal_minor::numeric+
  case when v_quote.shipping_taxable then v_expected_shipping else 0 end;
 if v_quote.tax_included_in_prices then
  v_expected_tax:=round(v_tax_base*v_quote.tax_rate_basis_points/(10000+v_quote.tax_rate_basis_points));
 else
  v_expected_tax:=round(v_tax_base*v_quote.tax_rate_basis_points/10000);
 end if;
 if v_lines=0 or v_lines>100 or v_check_subtotal<>v_quote.subtotal_minor
  or v_expected_shipping<>v_quote.shipping_minor or v_expected_tax<>v_quote.tax_minor
  or v_quote.total_minor<>(v_quote.subtotal_minor+v_quote.shipping_minor+
    case when v_quote.tax_included_in_prices then 0 else v_quote.tax_minor end) then
  raise exception 'Checkout quote totals or lines are inconsistent';
 end if;
 v_check_total:=v_quote.total_minor;
 v_financial:=public.cashup_financial_create_order(p_buyer_user_id,v_seller.owner_user_id,
  v_check_total::bigint,v_quote.currency,p_idempotency_key,
  jsonb_build_object('checkout_quote_id',p_quote_id,'line_count',v_lines,
   'subtotal_minor',v_quote.subtotal_minor,'shipping_minor',v_quote.shipping_minor,
   'tax_minor',v_quote.tax_minor,'tax_included_in_prices',v_quote.tax_included_in_prices));
 v_financial_id:=(v_financial->>'order_id')::uuid;
 update public.cashup_financial_orders set status='awaiting_payment' where id=v_financial_id and status='draft';
 insert into public.cashup_commerce_orders(
  financial_order_id,buyer_user_id,seller_id,seller_user_id,currency,subtotal_minor,
  shipping_minor,tax_minor,tax_included_in_prices,checkout_quote_id,reservation_expires_at
 ) values(v_financial_id,p_buyer_user_id,v_quote.seller_id,v_seller.owner_user_id,v_quote.currency,
  v_quote.subtotal_minor,v_quote.shipping_minor,v_quote.tax_minor,v_quote.tax_included_in_prices,
  p_quote_id,now()+interval '15 minutes')
 returning id into v_order_id;
 for v_item in
  select x.listing_id,x.title,x.quantity,x.unit_price_minor,x.line_total_minor,x.currency
  from jsonb_to_recordset(v_quote.item_snapshot) as x(
   listing_id uuid,title text,quantity integer,unit_price_minor bigint,line_total_minor bigint,currency char(3))
  order by x.listing_id
 loop
  insert into public.cashup_commerce_order_items(order_id,listing_id,seller_id,title_snapshot,quantity,
   unit_price_minor,line_total_minor,currency)
  values(v_order_id,v_item.listing_id,v_quote.seller_id,v_item.title,v_item.quantity,
   v_item.unit_price_minor,v_item.line_total_minor,v_item.currency);
  update public.cashup_listings set quantity=quantity-v_item.quantity where id=v_item.listing_id;
 end loop;
 update public.cashup_commerce_checkout_quotes set consumed_at=now() where id=p_quote_id and consumed_at is null;
 if not found then raise exception 'Checkout quote was consumed concurrently'; end if;
 delete from public.cashup_commerce_cart_items where cart_id=v_cart.id;
 update public.cashup_commerce_carts set status='checked_out',updated_at=now() where id=v_cart.id;
 return jsonb_build_object('order_id',v_order_id,'status','awaiting_payment','idempotent_replay',false,
  'subtotal_minor',v_quote.subtotal_minor,'shipping_minor',v_quote.shipping_minor,
  'tax_minor',v_quote.tax_minor,'tax_included_in_prices',v_quote.tax_included_in_prices,
  'total_minor',v_quote.total_minor,'currency',v_quote.currency,'line_count',v_lines,
  'reservation_expires_at',now()+interval '15 minutes','payment_not_started',true);
end; $$;
revoke all on function public.cashup_commerce_create_order_from_quote(uuid,uuid,text) from public,anon,authenticated;
grant execute on function public.cashup_commerce_create_order_from_quote(uuid,uuid,text) to service_role;

create or replace function public.cashup_commerce_validate_return_case()
returns trigger language plpgsql set search_path=pg_catalog,public as $cashup$
declare v_buyer uuid; v_seller uuid; v_currency char(3); v_total bigint; v_status text;
begin
 select o.buyer_user_id,o.seller_user_id,o.currency,o.total_minor,o.status
 into v_buyer,v_seller,v_currency,v_total,v_status
 from public.cashup_commerce_orders o where o.id=new.order_id for update;
 if not found or new.buyer_user_id<>v_buyer or new.seller_user_id<>v_seller
  or new.currency<>v_currency or new.requested_amount_minor>v_total
  or v_status not in ('paid','fulfilment_pending','shipped','delivered','refund_pending','partially_refunded','disputed') then
  raise exception 'Return case must match an eligible paid order and its parties';
 end if;
 if tg_op='UPDATE' and (new.order_id,new.buyer_user_id,new.seller_user_id,new.reason_code,new.requested_amount_minor,new.currency)
  is distinct from (old.order_id,old.buyer_user_id,old.seller_user_id,old.reason_code,old.requested_amount_minor,old.currency) then
  raise exception 'Return case request identity is immutable';
 end if;
 if tg_op='UPDATE' and new.status<>old.status and not (
  (old.status='requested' and new.status in ('under_review','approved','rejected','disputed')) or
  (old.status='under_review' and new.status in ('approved','rejected','disputed')) or
  (old.status='approved' and new.status in ('item_received','refund_pending','closed','disputed')) or
  (old.status='item_received' and new.status in ('refund_pending','closed','disputed')) or
  (old.status='refund_pending' and new.status in ('refunded','disputed')) or
  (old.status='disputed' and new.status in ('under_review','approved','rejected','refund_pending','closed'))
 ) then raise exception 'Invalid return case status transition'; end if;
 new.updated_at:=now();
 return new;
end $cashup$;
revoke all on function public.cashup_commerce_validate_return_case() from public,anon,authenticated;

create or replace function public.cashup_commerce_request_return(
 p_buyer_user_id uuid,p_order_id uuid,p_reason_code text,p_description text,p_amount_minor bigint
) returns jsonb language plpgsql security definer
set search_path=pg_catalog,public,auth,pg_temp as $$
declare v_order public.cashup_commerce_orders%rowtype; v_return public.cashup_commerce_return_cases%rowtype;
begin
 if coalesce(auth.role(),'')<>'service_role' then raise exception 'Server role required'; end if;
 if p_buyer_user_id is null or p_order_id is null or p_reason_code not in
  ('not_received','damaged','not_as_described','wrong_item','changed_mind','other')
  or char_length(coalesce(p_description,''))>5000 or p_amount_minor is null or p_amount_minor<=0 then
  raise exception 'Invalid return request';
 end if;
 select * into v_order from public.cashup_commerce_orders where id=p_order_id for update;
 if not found or v_order.buyer_user_id<>p_buyer_user_id
  or v_order.status not in ('paid','fulfilment_pending','shipped','delivered','disputed')
  or p_amount_minor>v_order.total_minor then raise exception 'Order is not eligible for this return request'; end if;
 select * into v_return from public.cashup_commerce_return_cases where order_id=p_order_id and buyer_user_id=p_buyer_user_id;
 if found then
  if v_return.reason_code<>p_reason_code or v_return.requested_amount_minor<>p_amount_minor then
   raise exception 'A return already exists with different request details';
  end if;
  return jsonb_build_object('return_id',v_return.id,'status',v_return.status,'idempotent_replay',true);
 end if;
 insert into public.cashup_commerce_return_cases(order_id,buyer_user_id,seller_user_id,reason_code,description,
  requested_amount_minor,currency)
 values(v_order.id,v_order.buyer_user_id,v_order.seller_user_id,p_reason_code,coalesce(p_description,''),
  p_amount_minor,v_order.currency) returning * into v_return;
 update public.cashup_commerce_orders set status='refund_pending' where id=v_order.id;
 update public.cashup_financial_orders set status='refund_pending' where id=v_order.financial_order_id;
 update public.cashup_seller_settlements s set status='held'
 from public.cashup_seller_settlement_items i where i.settlement_id=s.id and i.order_id=v_order.id
  and s.status in ('draft','review','approved','payable');
 return jsonb_build_object('return_id',v_return.id,'status',v_return.status,'idempotent_replay',false);
end; $$;
revoke all on function public.cashup_commerce_request_return(uuid,uuid,text,text,bigint) from public,anon,authenticated;
grant execute on function public.cashup_commerce_request_return(uuid,uuid,text,text,bigint) to service_role;

create or replace function public.cashup_commerce_release_order_reservations(p_order_id uuid default null)
returns integer language plpgsql security definer
set search_path=pg_catalog,public,auth,pg_temp as $$
declare v_order record; v_item record; v_count integer:=0;
begin
 if coalesce(auth.role(),'')<>'service_role' then raise exception 'Server role required'; end if;
 for v_order in
  select o.id,o.financial_order_id from public.cashup_commerce_orders o
  where o.status='awaiting_payment' and o.reservation_released_at is null
   and (p_order_id is null or o.id=p_order_id)
   and (p_order_id is not null or o.reservation_expires_at<=now())
  order by o.created_at,o.id for update of o skip locked
 loop
  for v_item in select listing_id,quantity from public.cashup_commerce_order_items where order_id=v_order.id order by listing_id
  loop
   update public.cashup_listings set quantity=quantity+v_item.quantity where id=v_item.listing_id;
  end loop;
  update public.cashup_commerce_orders set status='cancelled',reservation_released_at=now()
   where id=v_order.id and reservation_released_at is null;
  update public.cashup_financial_orders set status='cancelled'
   where id=v_order.financial_order_id and status='awaiting_payment';
  v_count:=v_count+1;
 end loop;
 return v_count;
end; $$;
revoke all on function public.cashup_commerce_release_order_reservations(uuid) from public,anon,authenticated;
grant execute on function public.cashup_commerce_release_order_reservations(uuid) to service_role;

comment on function public.cashup_commerce_create_order_from_quote(uuid,uuid,text) is
 'Atomically consumes a current buyer checkout quote, snapshots multiple same-seller lines, reserves inventory and creates an unpaid order; never initiates payment.';

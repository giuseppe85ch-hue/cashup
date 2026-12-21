-- CASHUP persistent carts and server-calculated tax/shipping quote foundation.
-- Rules are intentionally empty until a qualified operator configures and approves each jurisdiction/carrier.
create table if not exists public.cashup_commerce_carts (
 id uuid primary key default gen_random_uuid(),
 buyer_user_id uuid not null references auth.users(id) on delete cascade,
 status text not null default 'open' check(status in ('open','checked_out','abandoned')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 unique(buyer_user_id)
);
create table if not exists public.cashup_commerce_cart_items (
 id uuid primary key default gen_random_uuid(),
 cart_id uuid not null references public.cashup_commerce_carts(id) on delete cascade,
 listing_id uuid not null references public.cashup_listings(id) on delete cascade,
 quantity integer not null check(quantity between 1 and 100),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 unique(cart_id,listing_id)
);
create table if not exists public.cashup_commerce_tax_rules (
 id uuid primary key default gen_random_uuid(),
 seller_country_code char(2) not null check(seller_country_code ~ '^[A-Z]{2}$'),
 buyer_country_code char(2) not null check(buyer_country_code ~ '^[A-Z]{2}$'),
 buyer_region_code text,
 currency char(3) not null check(currency ~ '^[A-Z]{3}$'),
 rate_basis_points integer not null check(rate_basis_points between 0 and 10000),
 price_includes_tax boolean not null default false,
 shipping_taxable boolean not null default true,
 effective_from timestamptz not null,
 effective_until timestamptz,
 legal_reference text not null check(char_length(btrim(legal_reference)) between 3 and 500),
 approved_by uuid references auth.users(id) on delete set null,
 active boolean not null default false,
 created_at timestamptz not null default now(),
 check(effective_until is null or effective_until>effective_from)
);
create index if not exists cashup_commerce_tax_rules_lookup
 on public.cashup_commerce_tax_rules(seller_country_code,buyer_country_code,currency,active,effective_from desc);
create table if not exists public.cashup_commerce_shipping_rates (
 id uuid primary key default gen_random_uuid(),
 seller_id uuid not null references public.cashup_sellers(id) on delete cascade,
 destination_country_code char(2) not null check(destination_country_code ~ '^[A-Z]{2}$'),
 destination_region_code text,
 currency char(3) not null check(currency ~ '^[A-Z]{3}$'),
 service_code text not null check(char_length(btrim(service_code)) between 2 and 80),
 service_name text not null check(char_length(btrim(service_name)) between 2 and 120),
 base_minor bigint not null check(base_minor>=0),
 per_item_minor bigint not null check(per_item_minor>=0),
 handling_days integer not null check(handling_days between 0 and 90),
 legal_reference text not null check(char_length(btrim(legal_reference)) between 3 and 500),
 approved_by uuid references auth.users(id) on delete set null,
 active boolean not null default false,
 created_at timestamptz not null default now()
);
create index if not exists cashup_commerce_shipping_rates_lookup
 on public.cashup_commerce_shipping_rates(seller_id,destination_country_code,currency,active);
create table if not exists public.cashup_commerce_checkout_quotes (
 id uuid primary key default gen_random_uuid(),
 cart_id uuid not null references public.cashup_commerce_carts(id) on delete restrict,
 buyer_user_id uuid not null references auth.users(id) on delete cascade,
 seller_id uuid not null references public.cashup_sellers(id) on delete restrict,
 seller_country_code char(2) not null,
 destination_country_code char(2) not null,
 destination_region_code text,
 currency char(3) not null check(currency ~ '^[A-Z]{3}$'),
 subtotal_minor bigint not null check(subtotal_minor>0),
 shipping_minor bigint not null check(shipping_minor>=0),
 tax_minor bigint not null check(tax_minor>=0),
 total_minor bigint not null check(total_minor=subtotal_minor+shipping_minor+tax_minor),
 tax_rule_id uuid not null references public.cashup_commerce_tax_rules(id) on delete restrict,
 shipping_rate_id uuid not null references public.cashup_commerce_shipping_rates(id) on delete restrict,
 item_snapshot jsonb not null check(jsonb_typeof(item_snapshot)='array'),
 expires_at timestamptz not null,
 created_at timestamptz not null default now()
);
create index if not exists cashup_commerce_checkout_quotes_buyer_idx
 on public.cashup_commerce_checkout_quotes(buyer_user_id,created_at desc);

alter table public.cashup_commerce_carts enable row level security;
alter table public.cashup_commerce_cart_items enable row level security;
alter table public.cashup_commerce_tax_rules enable row level security;
alter table public.cashup_commerce_shipping_rates enable row level security;
alter table public.cashup_commerce_checkout_quotes enable row level security;
create policy "Buyers read own cart" on public.cashup_commerce_carts
 for select to authenticated using(buyer_user_id=(select auth.uid()));
create policy "Buyers read own cart items" on public.cashup_commerce_cart_items
 for select to authenticated using(exists(select 1 from public.cashup_commerce_carts c where c.id=cart_id and c.buyer_user_id=(select auth.uid())));
create policy "Buyers read own checkout quotes" on public.cashup_commerce_checkout_quotes
 for select to authenticated using(buyer_user_id=(select auth.uid()));
revoke all on public.cashup_commerce_carts,public.cashup_commerce_cart_items,
 public.cashup_commerce_tax_rules,public.cashup_commerce_shipping_rates,
 public.cashup_commerce_checkout_quotes from anon,authenticated;
grant select on public.cashup_commerce_carts,public.cashup_commerce_cart_items,
 public.cashup_commerce_checkout_quotes to authenticated;
grant all on public.cashup_commerce_carts,public.cashup_commerce_cart_items,
 public.cashup_commerce_tax_rules,public.cashup_commerce_shipping_rates,
 public.cashup_commerce_checkout_quotes to service_role;

create or replace function public.cashup_commerce_cart_add(
 p_buyer_user_id uuid,p_listing_id uuid,p_quantity integer
) returns jsonb language plpgsql security definer
set search_path=pg_catalog,public,auth,pg_temp as $$
declare v_listing public.cashup_listings%rowtype; v_seller public.cashup_sellers%rowtype;
 v_cart public.cashup_commerce_carts%rowtype; v_qty integer; v_count integer;
begin
 if coalesce(auth.role(),'')<>'service_role' then raise exception 'Server role required'; end if;
 if p_buyer_user_id is null or p_listing_id is null or p_quantity is null or p_quantity not between 1 and 100 then
  raise exception 'Invalid cart item';
 end if;
 select * into v_listing from public.cashup_listings where id=p_listing_id for update;
 if not found or v_listing.status<>'published' or v_listing.visibility<>'public' or v_listing.price_minor<=0 then
  raise exception 'Listing is unavailable';
 end if;
 select * into v_seller from public.cashup_sellers where id=v_listing.seller_id;
 if not found or v_seller.verification_status<>'verified' or v_seller.owner_user_id=p_buyer_user_id then
  raise exception 'Seller is not eligible';
 end if;
 insert into public.cashup_commerce_carts(buyer_user_id) values(p_buyer_user_id)
 on conflict(buyer_user_id) do update set status='open',updated_at=now()
 returning * into v_cart;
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
 select coalesce(quantity,0) into v_qty from public.cashup_commerce_cart_items
 where cart_id=v_cart.id and listing_id=p_listing_id;
 v_qty:=coalesce(v_qty,0)+p_quantity;
 if v_qty>100 or v_qty>v_listing.quantity then raise exception 'Requested quantity exceeds available stock'; end if;
 insert into public.cashup_commerce_cart_items(cart_id,listing_id,quantity)
 values(v_cart.id,p_listing_id,v_qty)
 on conflict(cart_id,listing_id) do update set quantity=excluded.quantity,updated_at=now();
 select count(*) into v_count from public.cashup_commerce_cart_items where cart_id=v_cart.id;
 return jsonb_build_object('cart_id',v_cart.id,'item_count',v_count,'quantity',v_qty,'currency',v_listing.currency);
end $$;
revoke all on function public.cashup_commerce_cart_add(uuid,uuid,integer) from public,anon,authenticated;
grant execute on function public.cashup_commerce_cart_add(uuid,uuid,integer) to service_role;

create or replace function public.cashup_commerce_cart_remove(
 p_buyer_user_id uuid,p_listing_id uuid
) returns jsonb language plpgsql security definer
set search_path=pg_catalog,public,auth,pg_temp as $$
declare v_cart_id uuid; v_deleted integer; v_count integer;
begin
 if coalesce(auth.role(),'')<>'service_role' then raise exception 'Server role required'; end if;
 select id into v_cart_id from public.cashup_commerce_carts where buyer_user_id=p_buyer_user_id and status='open' for update;
 if not found then raise exception 'Open cart not found'; end if;
 delete from public.cashup_commerce_cart_items where cart_id=v_cart_id and listing_id=p_listing_id;
 get diagnostics v_deleted=row_count;
 select count(*) into v_count from public.cashup_commerce_cart_items where cart_id=v_cart_id;
 return jsonb_build_object('cart_id',v_cart_id,'removed',v_deleted=1,'item_count',v_count);
end $$;
revoke all on function public.cashup_commerce_cart_remove(uuid,uuid) from public,anon,authenticated;
grant execute on function public.cashup_commerce_cart_remove(uuid,uuid) to service_role;

create or replace function public.cashup_commerce_quote_cart(
 p_buyer_user_id uuid,p_destination_country char(2),p_destination_region text default null
) returns jsonb language plpgsql security definer
set search_path=pg_catalog,public,auth,pg_temp as $$
declare
 v_cart public.cashup_commerce_carts%rowtype; v_seller public.cashup_sellers%rowtype;
 v_seller_id uuid; v_currency char(3); v_subtotal numeric; v_qty integer;
 v_tax_rule public.cashup_commerce_tax_rules%rowtype; v_shipping public.cashup_commerce_shipping_rates%rowtype;
 v_tax numeric; v_shipping_minor numeric; v_total numeric; v_quote_id uuid; v_items jsonb;
 v_matches integer; v_rate integer; v_tax_base numeric;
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
  and (r.destination_region_code is null or r.destination_region_code=upper(nullif(p_destination_region,'')))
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
  currency,subtotal_minor,shipping_minor,tax_minor,total_minor,tax_rule_id,shipping_rate_id,item_snapshot,expires_at
 ) values(v_cart.id,p_buyer_user_id,v_seller_id,v_seller.country_code,p_destination_country,
  upper(nullif(p_destination_region,'')),v_currency,v_subtotal::bigint,v_shipping_minor::bigint,v_tax::bigint,
  v_total::bigint,v_tax_rule.id,v_shipping.id,v_items,now()+interval '10 minutes')
 returning id into v_quote_id;
 return jsonb_build_object('quote_id',v_quote_id,'currency',v_currency,'subtotal_minor',v_subtotal::bigint,
  'shipping_minor',v_shipping_minor::bigint,'tax_minor',v_tax::bigint,'total_minor',v_total::bigint,
  'tax_included_in_prices',v_tax_rule.price_includes_tax,'shipping_service',v_shipping.service_name,
  'handling_days',v_shipping.handling_days,'expires_in_seconds',600,'quote_only_no_order_or_payment',true);
end $$;
revoke all on function public.cashup_commerce_quote_cart(uuid,char,text) from public,anon,authenticated;
grant execute on function public.cashup_commerce_quote_cart(uuid,char,text) to service_role;

comment on table public.cashup_commerce_tax_rules is 'Empty-by-default, operator-approved jurisdiction tax configuration; not tax advice or automatic legal compliance.';
comment on table public.cashup_commerce_shipping_rates is 'Empty-by-default, seller-specific shipping rates; no carrier booking, label or live tracking.';
comment on table public.cashup_commerce_checkout_quotes is 'Ten-minute server-side cart quote snapshot; quote does not reserve stock, create an order or charge payment.';

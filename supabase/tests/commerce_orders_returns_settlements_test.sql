-- Integration tests for commerce orders, stock reservations, returns and seller settlement records.
-- Run only in a disposable PostgreSQL database as its owner/superuser.
\set ON_ERROR_STOP on
create extension if not exists pgcrypto;
do $$ begin
  if not exists(select 1 from pg_roles where rolname='anon') then create role anon nologin; end if;
  if not exists(select 1 from pg_roles where rolname='authenticated') then create role authenticated nologin; end if;
  if not exists(select 1 from pg_roles where rolname='service_role') then create role service_role nologin bypassrls; end if;
end $$;
create schema if not exists auth;
create table if not exists auth.users(id uuid primary key);
create or replace function auth.uid() returns uuid language sql stable as $$
  select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid
$$;
create or replace function auth.role() returns text language sql stable as $$
  select nullif(current_setting('request.jwt.claim.role',true),'')
$$;
grant usage on schema auth to anon,authenticated,service_role;
grant execute on function auth.uid() to anon,authenticated,service_role;
grant execute on function auth.role() to anon,authenticated,service_role;
insert into auth.users(id) values
 ('10000000-0000-4000-8000-000000000001'),
 ('20000000-0000-4000-8000-000000000002'),
 ('30000000-0000-4000-8000-000000000003')
on conflict do nothing;
\ir ../migrations/20261220180000_cashup_financial_core_foundation.sql
\ir ../migrations/20261221020000_cashup_shared_commerce_core.sql
\ir ../migrations/20261221030000_cashup_commerce_orders_returns_settlements.sql
\ir ../migrations/20261221040000_cashup_cart_tax_shipping_quotes.sql
\ir ../migrations/20261221050000_cashup_quote_to_order_atomic_checkout.sql

create or replace function public.cashup_test_assert_true(p_ok boolean,p_message text)
returns void language plpgsql as $$
begin if not coalesce(p_ok,false) then raise exception '%',p_message; end if; end;
$$;
grant execute on function public.cashup_test_assert_true(boolean,text) to anon,authenticated,service_role;
create or replace function public.cashup_test_expect_idempotency_mismatch(p_listing uuid)
returns void language plpgsql as $$
begin
  begin
    perform public.cashup_commerce_create_order(
      '20000000-0000-4000-8000-000000000002',p_listing,3,'order-test-key-0001'
    );
    raise exception 'Expected idempotency mismatch rejection';
  exception when others then
    if sqlerrm='Expected idempotency mismatch rejection' then raise; end if;
  end;
end;
$$;
grant execute on function public.cashup_test_expect_idempotency_mismatch(uuid) to anon,authenticated,service_role;
create or replace function public.cashup_test_expect_refund_overflow(p_return uuid,p_financial uuid)
returns void language plpgsql as $$
begin
  begin
    insert into public.cashup_commerce_refunds(
      return_case_id,financial_order_id,amount_minor,currency,idempotency_key
    ) values(p_return,p_financial,2600,'EUR','refund-test-key-0002');
    raise exception 'Expected refund amount rejection';
  exception when others then
    if sqlerrm='Expected refund amount rejection' then raise; end if;
  end;
end;
$$;
grant execute on function public.cashup_test_expect_refund_overflow(uuid,uuid) to anon,authenticated,service_role;

create or replace function public.cashup_test_expect_stale_cart_rejected(p_buyer uuid,p_quote uuid)
returns void language plpgsql as $$
begin
 begin
  perform public.cashup_commerce_create_order_from_quote(p_buyer,p_quote,'stale-cart-test-key-0001');
  raise exception 'Expected stale cart rejection';
 exception when others then
  if sqlerrm='Expected stale cart rejection' then raise; end if;
  if sqlerrm<>'Cart changed after checkout quote' then raise; end if;
 end;
end;
$$;
grant execute on function public.cashup_test_expect_stale_cart_rejected(uuid,uuid) to anon,authenticated,service_role;


set role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',false);
insert into public.cashup_sellers(owner_user_id,display_name,country_code,business_type)
values(auth.uid(),'Order Test Seller','IT','company') returning id as seller_id \gset
insert into public.cashup_listings(seller_id,owner_user_id,title,category_id,currency,price_minor,quantity)
values(:'seller_id',auth.uid(),'Order Test Product','home.tools','EUR',2500,10) returning id as listing_id \gset
reset role;

set role service_role;
select set_config('request.jwt.claim.role','service_role',false);
update public.cashup_sellers set verification_status='verified' where id=:'seller_id';
update public.cashup_listings set status='published',visibility='public',
  approved_by='30000000-0000-4000-8000-000000000003',approved_at=now()
where id=:'listing_id';

select public.cashup_commerce_cart_add('20000000-0000-4000-8000-000000000002',:'listing_id',3) as cart_add_one \gset
select public.cashup_commerce_cart_add('20000000-0000-4000-8000-000000000002',:'listing_id',3) as cart_add_two \gset
select public.cashup_test_assert_true((:'cart_add_two'::jsonb->>'quantity')::integer=3,'Repeated cart quantity set changed the requested quantity');
insert into public.cashup_listings(seller_id,owner_user_id,title,category_id,currency,price_minor,quantity,status,visibility,approved_by,approved_at)
values(:'seller_id','10000000-0000-4000-8000-000000000001','Order Test Product Two','home.tools','EUR',2500,10,
 'published','public','30000000-0000-4000-8000-000000000003',now()) returning id as listing_two_id \gset
select public.cashup_commerce_cart_add('20000000-0000-4000-8000-000000000002',:'listing_two_id',2) as cart_add_three \gset
insert into public.cashup_commerce_tax_rules(
 seller_country_code,buyer_country_code,currency,rate_basis_points,price_includes_tax,
 shipping_taxable,effective_from,legal_reference,approved_by,active
) values('IT','IT','EUR',2000,false,true,now()-interval '1 day','TEST FIXTURE ONLY - not a real tax rate',
 '30000000-0000-4000-8000-000000000003',true);
insert into public.cashup_commerce_shipping_rates(
 seller_id,destination_country_code,currency,service_code,service_name,
 base_minor,per_item_minor,handling_days,legal_reference,approved_by,active
) values(:'seller_id','IT','EUR','TEST','Test fixture shipping',500,100,2,
 'TEST FIXTURE ONLY - not a carrier offer','30000000-0000-4000-8000-000000000003',true);
select public.cashup_commerce_quote_cart('20000000-0000-4000-8000-000000000002','IT',null) as quote_result \gset
select public.cashup_test_assert_true((:'quote_result'::jsonb->>'subtotal_minor')::bigint=12500,'Cart quote subtotal is wrong');
select public.cashup_test_assert_true((:'quote_result'::jsonb->>'shipping_minor')::bigint=1000,'Cart quote shipping is wrong');
select public.cashup_test_assert_true((:'quote_result'::jsonb->>'tax_minor')::bigint=2700,'Cart quote tax is wrong');
select public.cashup_test_assert_true((:'quote_result'::jsonb->>'total_minor')::bigint=16200,'Cart quote total is wrong');
select public.cashup_test_assert_true((:'quote_result'::jsonb->>'quote_only_no_order_or_payment')::boolean,'Cart quote must not create an order or payment');
select (:'quote_result'::jsonb->>'quote_id') as quote_id \gset
select public.cashup_commerce_cart_add('20000000-0000-4000-8000-000000000002',:'listing_id',4);
select public.cashup_test_expect_stale_cart_rejected('20000000-0000-4000-8000-000000000002',:'quote_id'::uuid);
select public.cashup_commerce_cart_add('20000000-0000-4000-8000-000000000002',:'listing_id',3);
select public.cashup_commerce_create_order_from_quote('20000000-0000-4000-8000-000000000002',:'quote_id','checkout-test-key-0001') as checkout_result \gset
select (:'checkout_result'::jsonb->>'order_id') as checkout_order_id \gset
select public.cashup_test_assert_true((:'checkout_result'::jsonb->>'total_minor')::bigint=16200,'Converted order total is incorrect');
select public.cashup_test_assert_true((select count(*)=2 from public.cashup_commerce_order_items where order_id=:'checkout_order_id'),'Multi-line checkout did not create two order items');
select public.cashup_test_assert_true((select subtotal_minor=12500 and shipping_minor=1000 and tax_minor=2700 and total_minor=16200 from public.cashup_commerce_orders where id=:'checkout_order_id'),'Order tax/shipping snapshot is incorrect');
select public.cashup_test_assert_true((select f.amount_minor=16200 from public.cashup_financial_orders f join public.cashup_commerce_orders o on o.financial_order_id=f.id where o.id=:'checkout_order_id'),'Financial order amount does not match final checkout total');
select public.cashup_test_assert_true((select consumed_at is not null from public.cashup_commerce_checkout_quotes where id=:'quote_id'),'Checkout quote was not marked consumed');
select public.cashup_test_assert_true((select count(*)=0 from public.cashup_commerce_cart_items where cart_id=(select cart_id from public.cashup_commerce_checkout_quotes where id=:'quote_id')),'Checked-out cart lines were not cleared');
select public.cashup_test_assert_true((select quantity=7 from public.cashup_listings where id=:'listing_id'),'Checkout did not reserve first listing stock');
select public.cashup_test_assert_true((select quantity=8 from public.cashup_listings where id=:'listing_two_id'),'Checkout did not reserve second listing stock');
select public.cashup_commerce_create_order_from_quote('20000000-0000-4000-8000-000000000002',:'quote_id','checkout-test-key-0001') as checkout_replay \gset
select public.cashup_test_assert_true((:'checkout_replay'::jsonb->>'idempotent_replay')::boolean,'Checkout retry was not idempotent');
select public.cashup_test_assert_true((select quantity=7 from public.cashup_listings where id=:'listing_id'),'Checkout retry reserved stock twice');
select public.cashup_commerce_release_order_reservations(:'checkout_order_id') as cancelled_order_count \gset
select public.cashup_test_assert_true(:'cancelled_order_count'::integer=1,'Cancelling a multi-line order must report exactly one released reservation');
select public.cashup_test_assert_true((select quantity=10 from public.cashup_listings where id=:'listing_id'),'Cancelled multi-line checkout did not restore first listing stock');
select public.cashup_test_assert_true((select quantity=10 from public.cashup_listings where id=:'listing_two_id'),'Cancelled multi-line checkout did not restore second listing stock');
select public.cashup_test_assert_true(public.cashup_commerce_release_order_reservations(:'checkout_order_id')=0,'A cancelled multi-line reservation was released twice');
select public.cashup_test_assert_true((select quantity=10 from public.cashup_listings where id=:'listing_id'),'Repeated cancellation changed first listing stock');
select public.cashup_test_assert_true((select quantity=10 from public.cashup_listings where id=:'listing_two_id'),'Repeated cancellation changed second listing stock');

update public.cashup_commerce_tax_rules set price_includes_tax=true where buyer_country_code='IT' and seller_country_code='IT';
select public.cashup_commerce_cart_add('20000000-0000-4000-8000-000000000002',:'listing_id',2) as inclusive_add_one \gset
select public.cashup_commerce_cart_add('20000000-0000-4000-8000-000000000002',:'listing_two_id',1) as inclusive_add_two \gset
select public.cashup_commerce_quote_cart('20000000-0000-4000-8000-000000000002','IT',null) as inclusive_quote \gset
select public.cashup_test_assert_true((:'inclusive_quote'::jsonb->>'tax_included_in_prices')::boolean,'Tax-inclusive quote flag missing');
select public.cashup_test_assert_true((:'inclusive_quote'::jsonb->>'total_minor')::bigint=8300,'Tax-inclusive tax was added twice');
select public.cashup_test_assert_true((:'inclusive_quote'::jsonb->>'tax_minor')::bigint=1383,'Tax-inclusive tax extraction is incorrect');
select (:'inclusive_quote'::jsonb->>'quote_id') as inclusive_quote_id \gset
select public.cashup_commerce_create_order_from_quote('20000000-0000-4000-8000-000000000002',:'inclusive_quote_id','checkout-test-key-0002') as inclusive_checkout \gset
select (:'inclusive_checkout'::jsonb->>'order_id') as inclusive_order_id \gset
select public.cashup_test_assert_true((select total_minor=8300 and tax_included_in_prices from public.cashup_commerce_orders where id=:'inclusive_order_id'),'Tax-inclusive order total snapshot is incorrect');
select public.cashup_commerce_release_order_reservations(:'inclusive_order_id');

select public.cashup_commerce_create_order(
 '20000000-0000-4000-8000-000000000002',:'listing_id',2,'order-test-key-0001'
) as order_result \gset
select (:'order_result'::jsonb->>'order_id') as order_id \gset
select public.cashup_test_assert_true((select quantity=8 from public.cashup_listings where id=:'listing_id'),'Order creation did not reserve inventory');

select public.cashup_commerce_create_order(
 '20000000-0000-4000-8000-000000000002',:'listing_id',2,'order-test-key-0001'
) as replay_result \gset
select public.cashup_test_assert_true((:'replay_result'::jsonb->>'idempotent_replay')::boolean,'Idempotent replay was not identified');
select public.cashup_test_assert_true((select quantity=8 from public.cashup_listings where id=:'listing_id'),'Idempotent replay changed stock');
select public.cashup_test_expect_idempotency_mismatch(:'listing_id'::uuid);

update public.cashup_financial_orders f set status='paid'
from public.cashup_commerce_orders o where o.financial_order_id=f.id and o.id=:'order_id';
update public.cashup_commerce_orders set status='paid' where id=:'order_id';

select public.cashup_commerce_update_fulfilment(
 '10000000-0000-4000-8000-000000000001',:'order_id','shipped','DHL','TRACK-TEST-1','Test shipment'
) as fulfilment_result \gset
select public.cashup_test_assert_true((:'fulfilment_result'::jsonb->>'status')='shipped','Seller fulfilment RPC did not ship the order');

select public.cashup_commerce_build_seller_settlement(
 :'seller_id'::uuid,now()-interval '1 day',now()+interval '1 day',1000,50
) as settlement_result \gset
select (:'settlement_result'::jsonb->>'settlement_id') as settlement_id \gset
select public.cashup_test_assert_true((:'settlement_result'::jsonb->>'net_minor')::bigint=4450,'Settlement RPC net calculation is incorrect');
select public.cashup_test_assert_true((select net_minor=4450 from public.cashup_seller_settlements where id=:'settlement_id'),'Seller net settlement calculation is incorrect');
update public.cashup_seller_settlements set status='review' where id=:'settlement_id';

select public.cashup_commerce_request_return(
 '20000000-0000-4000-8000-000000000002',:'order_id','damaged','Test return',2500
) as return_result \gset
select (:'return_result'::jsonb->>'return_id') as return_id \gset
select public.cashup_test_assert_true((:'return_result'::jsonb->>'idempotent_replay')::boolean is false,'Return request should be newly created');
select public.cashup_test_assert_true((select status='held' from public.cashup_seller_settlements where id=:'settlement_id'),'Open seller settlement was not held after return request');

update public.cashup_commerce_return_cases set status='approved' where id=:'return_id';
select public.cashup_commerce_request_refund(:'return_id'::uuid,2000,'refund-test-key-0001','30000000-0000-4000-8000-000000000003') as refund_result \gset
select public.cashup_test_assert_true((:'refund_result'::jsonb->>'provider_refund_not_sent')::boolean,'Refund RPC must not claim to contact a payment provider');
select public.cashup_commerce_request_refund(:'return_id'::uuid,2000,'refund-test-key-0001','30000000-0000-4000-8000-000000000003') as refund_replay \gset
select public.cashup_test_assert_true((:'refund_replay'::jsonb->>'idempotent_replay')::boolean,'Refund RPC replay was not idempotent');
select public.cashup_test_expect_refund_overflow(:'return_id'::uuid,(select financial_order_id from public.cashup_commerce_orders where id=:'order_id'));

select public.cashup_test_assert_true((select net_minor=4450 from public.cashup_seller_settlements where id=:'settlement_id'),'Seller net settlement calculation is incorrect');

select public.cashup_commerce_create_order(
 '20000000-0000-4000-8000-000000000002',:'listing_id',1,'order-test-key-0002'
) as expiring_result \gset
select (:'expiring_result'::jsonb->>'order_id') as expiring_order_id \gset
update public.cashup_commerce_orders set reservation_expires_at=now()-interval '1 minute'
where id=:'expiring_order_id';
select public.cashup_commerce_release_order_reservations(null);
select public.cashup_commerce_release_order_reservations(null);
select public.cashup_test_assert_true((select status='cancelled' from public.cashup_commerce_orders where id=:'expiring_order_id'),'Expired order was not cancelled');
select public.cashup_test_assert_true((select quantity=8 from public.cashup_listings where id=:'listing_id'),'Expired order stock was not restored exactly once');

reset role;
select public.cashup_test_assert_true(not has_table_privilege('authenticated','public.cashup_commerce_orders','INSERT'),'Authenticated buyer unexpectedly has order INSERT privilege');

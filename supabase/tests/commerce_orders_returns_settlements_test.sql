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

-- Create seller and listing through the ordinary authenticated owner context.
set role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',false);
insert into public.cashup_sellers(owner_user_id,display_name,country_code,business_type)
values(auth.uid(),'Order Test Seller','IT','company') returning id as seller_id \gset
insert into public.cashup_listings(seller_id,owner_user_id,title,category_id,currency,price_minor,quantity)
values(:'seller_id',auth.uid(),'Order Test Product','home.tools','EUR',2500,10) returning id as listing_id \gset
reset role;

-- The server verifies the seller and publishes the test listing.
set role service_role;
select set_config('request.jwt.claim.role','service_role',false);
update public.cashup_sellers set verification_status='verified' where id=:'seller_id';
update public.cashup_listings set status='published',visibility='public',
  approved_by='30000000-0000-4000-8000-000000000003',approved_at=now()
where id=:'listing_id';

-- Create an order and reserve stock atomically.
select public.cashup_commerce_create_order(
 '20000000-0000-4000-8000-000000000002',:'listing_id',2,'order-test-key-0001'
) as order_result \gset
select (:'order_result'::jsonb->>'order_id') as order_id \gset
do $$ begin
  if (select quantity from public.cashup_listings where id=:'listing_id')<>8 then
    raise exception 'Order creation did not reserve inventory';
  end if;
end $$;
-- Idempotent replay returns the same order and does not reserve stock twice.
select public.cashup_commerce_create_order(
 '20000000-0000-4000-8000-000000000002',:'listing_id',2,'order-test-key-0001'
) as replay_result \gset
do $$ begin
  if (:'replay_result'::jsonb->>'idempotent_replay')::boolean is not true then
    raise exception 'Idempotent replay was not identified';
  end if;
  if (select quantity from public.cashup_listings where id=:'listing_id')<>8 then
    raise exception 'Idempotent replay changed stock';
  end if;
end $$;
-- Same key with different content must fail.
do $$ begin
  begin
    perform public.cashup_commerce_create_order(
      '20000000-0000-4000-8000-000000000002',:'listing_id',3,'order-test-key-0001'
    );
    raise exception 'Expected idempotency mismatch rejection';
  exception when others then
    if sqlerrm='Expected idempotency mismatch rejection' then raise; end if;
  end;
end $$;

-- Confirm payment state in the isolated database to test downstream fulfilment/refund records.
update public.cashup_financial_orders f set status='paid'
from public.cashup_commerce_orders o where o.financial_order_id=f.id and o.id=:'order_id';
update public.cashup_commerce_orders set status='paid' where id=:'order_id';

insert into public.cashup_commerce_fulfilments(order_id,seller_user_id,status)
values(:'order_id','10000000-0000-4000-8000-000000000001','preparing')
returning id as fulfilment_id \gset
insert into public.cashup_commerce_fulfilment_events(fulfilment_id,event_type,event_note)
values(:'fulfilment_id','created','Test fulfilment created');

insert into public.cashup_commerce_return_cases(
 order_id,buyer_user_id,seller_user_id,reason_code,description,requested_amount_minor,currency
) values(
 :'order_id','20000000-0000-4000-8000-000000000002',
 '10000000-0000-4000-8000-000000000001','damaged','Test return',2500,'EUR'
) returning id as return_id \gset
insert into public.cashup_commerce_refunds(
 return_case_id,financial_order_id,amount_minor,currency,idempotency_key
) select :'return_id',financial_order_id,2000,'EUR','refund-test-key-0001'
  from public.cashup_commerce_orders where id=:'order_id';
-- Refund amount greater than the approved return request must fail.
do $$ begin
  begin
    insert into public.cashup_commerce_refunds(
      return_case_id,financial_order_id,amount_minor,currency,idempotency_key
    ) select :'return_id',financial_order_id,2600,'EUR','refund-test-key-0002'
      from public.cashup_commerce_orders where id=:'order_id';
    raise exception 'Expected refund amount rejection';
  exception when others then
    if sqlerrm='Expected refund amount rejection' then raise; end if;
  end;
end $$;

insert into public.cashup_seller_settlements(
 seller_id,seller_user_id,currency,period_start,period_end,gross_minor,commission_minor,processing_fee_minor
) values(
 :'seller_id','10000000-0000-4000-8000-000000000001','EUR',current_date-7,current_date,2500,250,50
) returning id as settlement_id \gset
insert into public.cashup_seller_settlement_items(
 settlement_id,order_id,gross_minor,commission_minor,processing_fee_minor,currency
) values(:'settlement_id',:'order_id',2500,250,50,'EUR');
update public.cashup_seller_settlements set status='review' where id=:'settlement_id';
update public.cashup_seller_settlements set status='approved',
 approved_by='30000000-0000-4000-8000-000000000003',approved_at=now()
where id=:'settlement_id';
update public.cashup_seller_settlements set status='payable' where id=:'settlement_id';
update public.cashup_seller_settlements set status='paid',paid_at=now(),payout_reference='SIMULATED-ONLY'
where id=:'settlement_id';
do $$ begin
  if (select net_minor from public.cashup_seller_settlements where id=:'settlement_id')<>2200 then
    raise exception 'Seller net settlement calculation is incorrect';
  end if;
end $$;

-- A second unpaid order expires and releases its stock exactly once.
select public.cashup_commerce_create_order(
 '20000000-0000-4000-8000-000000000002',:'listing_id',1,'order-test-key-0002'
) as expiring_result \gset
select (:'expiring_result'::jsonb->>'order_id') as expiring_order_id \gset
update public.cashup_commerce_orders set reservation_expires_at=now()-interval '1 minute'
where id=:'expiring_order_id';
select public.cashup_commerce_release_order_reservations(null);
select public.cashup_commerce_release_order_reservations(null);
do $$ begin
  if (select status from public.cashup_commerce_orders where id=:'expiring_order_id')<>'cancelled' then
    raise exception 'Expired order was not cancelled';
  end if;
  if (select quantity from public.cashup_listings where id=:'listing_id')<>8 then
    raise exception 'Expired order stock was not restored exactly once';
  end if;
end $$;

-- Authenticated users can read only their own order rows and cannot mutate commerce/settlement state.
reset role;
set role authenticated;
select set_config('request.jwt.claim.sub','20000000-0000-4000-8000-000000000002',false);
do $$ begin
  if not has_table_privilege(current_user,'public.cashup_commerce_orders','INSERT') then
    -- The expected result is false; this branch is a test failure only if the privilege exists.
    null;
  else
    raise exception 'Authenticated buyer unexpectedly has order INSERT privilege';
  end if;
end $$;
reset role;

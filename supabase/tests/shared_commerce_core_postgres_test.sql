-- PostgreSQL integration test for the shared commerce foundation.
-- Run only in a disposable database as its owner/superuser.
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
grant usage on schema auth to anon,authenticated,service_role;
grant execute on function auth.uid() to anon,authenticated,service_role;
insert into auth.users(id) values
 ('10000000-0000-4000-8000-000000000001'),
 ('20000000-0000-4000-8000-000000000002'),
 ('30000000-0000-4000-8000-000000000003')
on conflict do nothing;
\ir ../migrations/20261221020000_cashup_shared_commerce_core.sql

set role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',false);
insert into public.cashup_sellers(owner_user_id,display_name,country_code,business_type)
values(auth.uid(),'CASHUP Test Seller','IT','company') returning id as seller_id \gset
insert into public.cashup_listings(seller_id,owner_user_id,title,category_id,currency,price_minor)
values(:'seller_id',auth.uid(),'Test listing','home.tools','EUR',12500) returning id as listing_id \gset
insert into public.cashup_deals(seller_id,owner_user_id,offer_type,title,cashback_basis_points,currency)
values(:'seller_id',auth.uid(),'partner_cashback','Partner funded test',500,'EUR') returning id as deal_id \gset
insert into public.cashup_auctions(listing_id,seller_id,owner_user_id,starts_at,ends_at,opening_price_minor,minimum_increment_minor,currency)
values(:'listing_id',:'seller_id',auth.uid(),now()-interval '1 minute',now()+interval '1 hour',1000,100,'EUR')
returning id as auction_id \gset

-- A second account cannot read another seller's private draft or promote it.
select set_config('test.seller_id', :'seller_id', false);
select set_config('test.listing_id', :'listing_id', false);
select set_config('test.deal_id', :'deal_id', false);
select set_config('test.auction_id', :'auction_id', false);
select set_config('request.jwt.claim.sub','20000000-0000-4000-8000-000000000002',false);
do $$ begin
  if exists(select 1 from public.cashup_listings where id=current_setting('test.listing_id')::uuid) then
    raise exception 'Another user can read a private listing draft';
  end if;
end $$;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',false);
do $$ declare v_rows integer; begin
  begin
    update public.cashup_sellers set verification_status='verified'
    where id=current_setting('test.seller_id')::uuid;
    get diagnostics v_rows = row_count;
    if v_rows<>0 then raise exception 'Client was able to self-verify seller'; end if;
  exception when insufficient_privilege then null;
  end;
  begin
    update public.cashup_listings set status='published',visibility='public',
      approved_by='30000000-0000-4000-8000-000000000003',approved_at=now()
    where id=current_setting('test.listing_id')::uuid;
    raise exception 'Client was able to publish a listing';
  exception
    when insufficient_privilege then null;
    when raise_exception then
      if sqlerrm='Client was able to publish a listing' then raise; end if;
      if position('Listing publication requires verified seller' in sqlerrm)=0 then raise; end if;
  end;
end $$;

-- The server may verify the seller and publish a listing after moderation.
reset role;
set role service_role;
update public.cashup_sellers set verification_status='verified'
where id=:'seller_id';
update public.cashup_listings set status='published',visibility='public',
  approved_by='30000000-0000-4000-8000-000000000003',approved_at=now()
where id=:'listing_id';

-- Cashback cannot activate without verified partner funding.
do $$ begin
  begin
    update public.cashup_deals set status='active',
      approved_by='30000000-0000-4000-8000-000000000003',approved_at=now()
    where id=current_setting('test.deal_id')::uuid;
    raise exception 'Unfunded cashback deal was activated';
  exception when raise_exception then
    if sqlerrm='Unfunded cashback deal was activated' then raise; end if;
    if position('Cashback requires verified partner funding' in sqlerrm)=0 then raise; end if;
  end;
end $$;
insert into public.cashup_partner_funding(deal_id,seller_id,partner_user_id,amount_minor,currency,contract_reference,funding_status,verified_at)
values(:'deal_id',:'seller_id','20000000-0000-4000-8000-000000000002',50000,'EUR','TEST-CONTRACT-001','funded',now());
update public.cashup_deals set status='active',
  approved_by='30000000-0000-4000-8000-000000000003',approved_at=now()
where id=:'deal_id';

-- The server opens an auction; bids are serialized and immutable.
update public.cashup_auctions set status='open' where id=:'auction_id';
insert into public.cashup_auction_bids(auction_id,bidder_user_id,amount_minor,idempotency_key)
values(:'auction_id','20000000-0000-4000-8000-000000000002',1000,'test-bid-key-0001');
do $$ begin
  begin
    insert into public.cashup_auction_bids(auction_id,bidder_user_id,amount_minor,idempotency_key)
    values(current_setting('test.auction_id')::uuid,'10000000-0000-4000-8000-000000000001',1200,'test-bid-key-0002');
    raise exception 'Seller was able to bid on own auction';
  exception when raise_exception then
    if sqlerrm='Seller was able to bid on own auction' then raise; end if;
    if position('Seller cannot bid on own auction' in sqlerrm)=0 then raise; end if;
  end;
end $$;
do $$ begin
  begin
    insert into public.cashup_auction_bids(auction_id,bidder_user_id,amount_minor,idempotency_key)
    values(current_setting('test.auction_id')::uuid,'20000000-0000-4000-8000-000000000002',1050,'test-bid-key-0003');
    raise exception 'Bid below minimum increment was accepted';
  exception when raise_exception then
    if sqlerrm='Bid below minimum increment was accepted' then raise; end if;
    if position('minimum increment' in sqlerrm)=0 then raise; end if;
  end;
end $$;
do $$ begin
  begin
    update public.cashup_auction_bids set amount_minor=1400
    where auction_id=current_setting('test.auction_id')::uuid;
    raise exception 'Direct bid update was accepted';
  exception when raise_exception then
    if sqlerrm='Direct bid update was accepted' then raise; end if;
    if position('Auction bids are immutable' in sqlerrm)=0 then raise; end if;
  end;
  begin
    delete from public.cashup_auction_bids
    where auction_id=current_setting('test.auction_id')::uuid;
    raise exception 'Direct bid deletion was accepted';
  exception when raise_exception then
    if sqlerrm='Direct bid deletion was accepted' then raise; end if;
    if position('Auction bids are immutable' in sqlerrm)=0 then raise; end if;
  end;
end $$;
do $$ declare i integer; begin
  for i in 1..9 loop
    insert into public.cashup_auction_bids(auction_id,bidder_user_id,amount_minor,idempotency_key)
    values(current_setting('test.auction_id')::uuid,'20000000-0000-4000-8000-000000000002',
      1000+(i*100),'rate-limit-key-'||lpad(i::text,4,'0'));
  end loop;
  begin
    insert into public.cashup_auction_bids(auction_id,bidder_user_id,amount_minor,idempotency_key)
    values(current_setting('test.auction_id')::uuid,'20000000-0000-4000-8000-000000000002',2000,'rate-limit-key-0010');
    raise exception 'Eleventh bid in one minute was accepted';
  exception when raise_exception then
    if sqlerrm='Eleventh bid in one minute was accepted' then raise; end if;
    if position('Bid rate limit exceeded' in sqlerrm)=0 then raise; end if;
  end;
end $$;

-- Public reads expose only approved records; client roles cannot create funding or bids.
reset role;
set role anon;
do $$ begin
  if (select count(*) from public.cashup_listings where id=current_setting('test.listing_id')::uuid)<>1 then
    raise exception 'Approved public listing is not visible';
  end if;
end $$;
reset role;
do $$ begin
  if has_table_privilege('authenticated','public.cashup_partner_funding','INSERT') then
    raise exception 'Authenticated role can insert partner funding';
  end if;
  if has_table_privilege('authenticated','public.cashup_auction_bids','INSERT') then
    raise exception 'Authenticated role can insert bids directly';
  end if;
  if has_table_privilege('authenticated','public.cashup_auction_bid_rate_limits','SELECT') or
     has_table_privilege('authenticated','public.cashup_auction_bid_rate_limits','INSERT') then
    raise exception 'Authenticated role can access private bid rate limits';
  end if;
  if not has_table_privilege('service_role','public.cashup_partner_funding','INSERT') then
    raise exception 'Service role cannot insert partner funding';
  end if;
  delete from auth.users where id='30000000-0000-4000-8000-000000000003';
  if not exists(select 1 from public.cashup_listings
    where id=current_setting('test.listing_id')::uuid and status='published'
      and approved_by is null and approved_at is not null) then
    raise exception 'Published listing was not preserved when moderator identity was anonymized';
  end if;
  if not exists(select 1 from public.cashup_deals
    where id=current_setting('test.deal_id')::uuid and status='active'
      and approved_by is null and approved_at is not null) then
    raise exception 'Active deal was not preserved when moderator identity was anonymized';
  end if;
  delete from auth.users where id='20000000-0000-4000-8000-000000000002';
  if exists(select 1 from public.cashup_auction_bids where bidder_user_id='20000000-0000-4000-8000-000000000002') then
    raise exception 'Deleted bidder UUID was not anonymized';
  end if;
  if exists(select 1 from public.cashup_auction_bid_rate_limits where user_id='20000000-0000-4000-8000-000000000002') then
    raise exception 'Deleted bidder rate-limit row was not removed';
  end if;
  if exists(select 1 from public.cashup_partner_funding where partner_user_id='20000000-0000-4000-8000-000000000002') then
    raise exception 'Deleted partner UUID was not anonymized';
  end if;
  delete from auth.users where id='10000000-0000-4000-8000-000000000001';
  if not exists(select 1 from public.cashup_partner_funding
    where seller_id is null and deal_id is null and partner_user_id is null and funding_status='funded') then
    raise exception 'Partner funding evidence was not preserved after account deletion';
  end if;
  if has_column_privilege('anon','public.cashup_sellers','owner_user_id','SELECT') then
    raise exception 'Anonymous users can read seller owner UUIDs';
  end if;
  if has_column_privilege('anon','public.cashup_listings','owner_user_id','SELECT') then
    raise exception 'Anonymous users can read listing owner UUIDs';
  end if;
  if has_column_privilege('anon','public.cashup_deals','owner_user_id','SELECT') then
    raise exception 'Anonymous users can read deal owner UUIDs';
  end if;
  if has_column_privilege('anon','public.cashup_auctions','owner_user_id','SELECT') then
    raise exception 'Anonymous users can read auction owner UUIDs';
  end if;
  if has_column_privilege('authenticated','public.cashup_sellers','owner_user_id','SELECT') then
    raise exception 'Authenticated users can read seller owner UUIDs';
  end if;
  if has_column_privilege('authenticated','public.cashup_listings','owner_user_id','SELECT') then
    raise exception 'Authenticated users can read listing owner UUIDs';
  end if;
  if has_column_privilege('authenticated','public.cashup_deals','owner_user_id','SELECT') then
    raise exception 'Authenticated users can read deal owner UUIDs';
  end if;
  if has_column_privilege('authenticated','public.cashup_auctions','owner_user_id','SELECT') then
    raise exception 'Authenticated users can read auction owner UUIDs';
  end if;
  if has_column_privilege('authenticated','public.cashup_auction_bids','bidder_user_id','SELECT') then
    raise exception 'Authenticated users can read bidder account UUIDs';
  end if;
  if has_column_privilege('authenticated','public.cashup_auction_bids','idempotency_key','SELECT') then
    raise exception 'Authenticated users can read private bid idempotency keys';
  end if;
  if not has_column_privilege('authenticated','public.cashup_auction_bids','amount_minor','SELECT') then
    raise exception 'Authenticated users cannot read visible bid amounts';
  end if;
end $$;

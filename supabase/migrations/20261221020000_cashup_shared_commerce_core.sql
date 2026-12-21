-- CASHUP shared commerce foundation.
-- Additive schema only. No live payments, KYC/KYB provider, shipping, or publication automation.
-- Public records are readable only after server-side approval and seller verification.

create table if not exists public.cashup_sellers (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  display_name text not null check (char_length(btrim(display_name)) between 2 and 120),
  country_code char(2) not null check (country_code ~ '^[A-Z]{2}$'),
  business_type text not null default 'individual'
    check (business_type in ('individual','company','professional','nonprofit')),
  verification_status text not null default 'draft'
    check (verification_status in ('draft','submitted','under_review','verified','rejected','suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, owner_user_id)
);
create index if not exists cashup_sellers_owner_idx
  on public.cashup_sellers(owner_user_id, created_at desc);
create index if not exists cashup_sellers_verified_idx
  on public.cashup_sellers(country_code, display_name) where verification_status='verified';

create table if not exists public.cashup_listings (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null,
  owner_user_id uuid not null,
  title text not null check (char_length(btrim(title)) between 2 and 180),
  description text not null default '' check (char_length(description) <= 12000),
  category_id text not null check (category_id ~ '^[a-z0-9][a-z0-9._-]{1,79}$'),
  item_condition text not null default 'new'
    check (item_condition in ('new','used_like_new','used_good','used_fair','service','digital')),
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  price_minor bigint not null check (price_minor >= 0),
  quantity integer not null default 1 check (quantity >= 0 and quantity <= 1000000),
  status text not null default 'draft'
    check (status in ('draft','review','published','paused','sold_out','archived','rejected')),
  visibility text not null default 'private' check (visibility in ('private','public')),
  approved_by uuid references auth.users(id) on delete set null,
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (seller_id, owner_user_id)
    references public.cashup_sellers(id, owner_user_id) on delete cascade,
  unique (id, seller_id),
  check ((status='published' and visibility='public' and approved_by is not null and approved_at is not null)
      or (status<>'published' and visibility='private'))
);
create index if not exists cashup_listings_owner_idx
  on public.cashup_listings(owner_user_id, updated_at desc);
create index if not exists cashup_listings_public_idx
  on public.cashup_listings(category_id, created_at desc)
  where status='published' and visibility='public';

create table if not exists public.cashup_partner_funding (
  id uuid primary key default gen_random_uuid(),
  deal_id uuid,
  seller_id uuid references public.cashup_sellers(id) on delete set null,
  partner_user_id uuid references auth.users(id) on delete set null,
  amount_minor bigint not null check (amount_minor > 0),
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  contract_reference text not null check (char_length(btrim(contract_reference)) between 3 and 200),
  funding_status text not null default 'proposed'
    check (funding_status in ('proposed','contract_pending','funding_pending','funded','reconciled','released','reversed')),
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  unique (id, deal_id)
);

create table if not exists public.cashup_deals (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null,
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  listing_id uuid,
  offer_type text not null
    check (offer_type in ('discount','coupon','affiliate','partner_cashback','bundle','sponsored')),
  title text not null check (char_length(btrim(title)) between 2 and 160),
  description text not null default '' check (char_length(description) <= 8000),
  discount_basis_points integer not null default 0 check (discount_basis_points between 0 and 10000),
  cashback_basis_points integer not null default 0 check (cashback_basis_points between 0 and 10000),
  coupon_reference text,
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  starts_at timestamptz,
  ends_at timestamptz,
  usage_limit integer check (usage_limit is null or usage_limit > 0),
  status text not null default 'draft'
    check (status in ('draft','review','approved','scheduled','active','paused','expired','rejected')),
  approved_by uuid references auth.users(id) on delete set null,
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (seller_id, owner_user_id)
    references public.cashup_sellers(id, owner_user_id) on delete cascade,
  foreign key (listing_id, seller_id)
    references public.cashup_listings(id, seller_id) on delete cascade,
  check (ends_at is null or starts_at is null or ends_at > starts_at),
  check (cashback_basis_points=0 or offer_type='partner_cashback'),
  check ((status='active' and approved_by is not null and approved_at is not null)
      or status<>'active')
);
create index if not exists cashup_deals_owner_idx
  on public.cashup_deals(owner_user_id, updated_at desc);
create index if not exists cashup_deals_active_idx
  on public.cashup_deals(starts_at, ends_at) where status='active';

alter table public.cashup_partner_funding
  add constraint cashup_partner_funding_deal_fk
  foreign key (deal_id) references public.cashup_deals(id) on delete set null;

create table if not exists public.cashup_auctions (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null,
  seller_id uuid not null,
  owner_user_id uuid not null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  opening_price_minor bigint not null check (opening_price_minor > 0),
  reserve_price_minor bigint check (reserve_price_minor is null or reserve_price_minor >= opening_price_minor),
  minimum_increment_minor bigint not null check (minimum_increment_minor > 0),
  buy_now_price_minor bigint check (buy_now_price_minor is null or buy_now_price_minor >= opening_price_minor),
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  status text not null default 'draft'
    check (status in ('draft','review','scheduled','open','ended','awaiting_payment','settled','cancelled','disputed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (seller_id, owner_user_id) references public.cashup_sellers(id, owner_user_id) on delete restrict,
  foreign key (listing_id, seller_id) references public.cashup_listings(id, seller_id) on delete restrict,
  check (ends_at > starts_at)
);
create index if not exists cashup_auctions_owner_idx
  on public.cashup_auctions(owner_user_id, created_at desc);
create index if not exists cashup_auctions_open_idx
  on public.cashup_auctions(ends_at) where status='open';

create table if not exists public.cashup_auction_bids (
  id uuid primary key default gen_random_uuid(),
  auction_id uuid not null references public.cashup_auctions(id) on delete cascade,
  bidder_user_id uuid references auth.users(id) on delete set null,
  amount_minor bigint not null check (amount_minor > 0),
  idempotency_key text not null check (char_length(idempotency_key) between 8 and 200),
  created_at timestamptz not null default now(),
  unique (bidder_user_id, auction_id, idempotency_key)
);
create index if not exists cashup_auction_bids_auction_order_idx
  on public.cashup_auction_bids(auction_id, amount_minor desc, created_at asc);

-- Atomic per-account bid rate limiter. Only the server can read or mutate it.
create table if not exists public.cashup_auction_bid_rate_limits (
  user_id uuid primary key references auth.users(id) on delete cascade,
  window_started_at timestamptz not null default now(),
  accepted_bid_count integer not null default 0
    check (accepted_bid_count between 0 and 1000),
  updated_at timestamptz not null default now()
);

-- Never allow browser clients to promote sellers, publish offers/listings, or open auctions.
create or replace function public.cashup_commerce_guard_listing()
returns trigger language plpgsql
set search_path = pg_catalog, public
as $$
declare v_status text;
begin
  if new.status='published' then
    select verification_status into v_status from public.cashup_sellers
      where id=new.seller_id for update;
    if v_status is distinct from 'verified' or new.approved_by is null or new.approved_at is null then
      raise exception 'Listing publication requires verified seller and recorded moderation approval';
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.cashup_commerce_guard_listing() from public, anon, authenticated;
drop trigger if exists cashup_commerce_listing_guard on public.cashup_listings;
create trigger cashup_commerce_listing_guard before insert or update on public.cashup_listings
for each row execute function public.cashup_commerce_guard_listing();

create or replace function public.cashup_commerce_guard_deal()
returns trigger language plpgsql
set search_path = pg_catalog, public
as $$
declare v_seller_status text; v_funded boolean;
begin
  if new.status='active' then
    select verification_status into v_seller_status from public.cashup_sellers
      where id=new.seller_id for update;
    if v_seller_status is distinct from 'verified' or new.approved_by is null or new.approved_at is null then
      raise exception 'Deal activation requires verified seller and recorded moderation approval';
    end if;
    if new.cashback_basis_points > 0 then
      select exists(select 1 from public.cashup_partner_funding f
        where f.deal_id=new.id and f.seller_id=new.seller_id
          and f.currency=new.currency and f.funding_status in ('funded','reconciled')
          and f.verified_at is not null) into v_funded;
      if not coalesce(v_funded,false) then
        raise exception 'Cashback requires verified partner funding in the same currency';
      end if;
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.cashup_commerce_guard_deal() from public, anon, authenticated;
drop trigger if exists cashup_commerce_deal_guard on public.cashup_deals;
create trigger cashup_commerce_deal_guard before insert or update on public.cashup_deals
for each row execute function public.cashup_commerce_guard_deal();

create or replace function public.cashup_commerce_guard_auction()
returns trigger language plpgsql
set search_path = pg_catalog, public
as $$
declare v_listing_status text; v_currency char(3); v_seller_status text;
begin
  if new.status in ('scheduled','open') then
    select l.status,l.currency,s.verification_status into v_listing_status,v_currency,v_seller_status
      from public.cashup_listings l join public.cashup_sellers s on s.id=l.seller_id
      where l.id=new.listing_id and l.seller_id=new.seller_id for update of l,s;
    if v_listing_status is distinct from 'published' or v_seller_status is distinct from 'verified'
       or v_currency is distinct from new.currency then
      raise exception 'Auction activation requires a published listing and verified seller in matching currency';
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.cashup_commerce_guard_auction() from public, anon, authenticated;
drop trigger if exists cashup_commerce_auction_guard on public.cashup_auctions;
create trigger cashup_commerce_auction_guard before insert or update on public.cashup_auctions
for each row execute function public.cashup_commerce_guard_auction();

-- Bid acceptance is atomic and server-only. The row lock serializes competing bids.
create or replace function public.cashup_commerce_validate_bid()
returns trigger language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_auction public.cashup_auctions%rowtype;
  v_seller_owner uuid;
  v_highest bigint;
  v_rate_count integer;
begin
  select * into v_auction from public.cashup_auctions where id=new.auction_id for update;
  if not found or v_auction.status<>'open' or now()<v_auction.starts_at or now()>=v_auction.ends_at then
    raise exception 'Auction is not accepting bids';
  end if;
  select owner_user_id into v_seller_owner from public.cashup_sellers where id=v_auction.seller_id;
  if new.bidder_user_id=v_seller_owner then raise exception 'Seller cannot bid on own auction'; end if;
  select max(amount_minor) into v_highest from public.cashup_auction_bids where auction_id=new.auction_id;
  if new.amount_minor < coalesce(v_highest,v_auction.opening_price_minor-v_auction.minimum_increment_minor)
       + v_auction.minimum_increment_minor then
    raise exception 'Bid does not meet the minimum increment';
  end if;
  insert into public.cashup_auction_bid_rate_limits(user_id,window_started_at,accepted_bid_count)
  values(new.bidder_user_id,now(),1)
  on conflict(user_id) do update set
    window_started_at=case
      when public.cashup_auction_bid_rate_limits.window_started_at<=now()-interval '1 minute'
        then now()
      else public.cashup_auction_bid_rate_limits.window_started_at end,
    accepted_bid_count=case
      when public.cashup_auction_bid_rate_limits.window_started_at<=now()-interval '1 minute'
        then 1
      else public.cashup_auction_bid_rate_limits.accepted_bid_count+1 end,
    updated_at=now()
  returning accepted_bid_count into v_rate_count;
  if v_rate_count>10 then raise exception 'Bid rate limit exceeded'; end if;
  return new;
end;
$$;
revoke all on function public.cashup_commerce_validate_bid() from public, anon, authenticated;
drop trigger if exists cashup_commerce_bid_guard on public.cashup_auction_bids;
create trigger cashup_commerce_bid_guard before insert on public.cashup_auction_bids
for each row execute function public.cashup_commerce_validate_bid();

create or replace function public.cashup_commerce_reject_bid_mutation()
returns trigger language plpgsql
set search_path = pg_catalog, public
as $$
begin
  -- Permit FK-driven anonymization/cascade during account deletion, but reject direct client mutations.
  if pg_trigger_depth()>1 then
    if tg_op='DELETE' then return old; end if;
    return new;
  end if;
  raise exception 'Auction bids are immutable';
end;
$$;
revoke all on function public.cashup_commerce_reject_bid_mutation() from public, anon, authenticated;
drop trigger if exists cashup_commerce_bid_immutable on public.cashup_auction_bids;
create trigger cashup_commerce_bid_immutable before update or delete on public.cashup_auction_bids
for each row execute function public.cashup_commerce_reject_bid_mutation();

alter table public.cashup_sellers enable row level security;
alter table public.cashup_listings enable row level security;
alter table public.cashup_deals enable row level security;
alter table public.cashup_partner_funding enable row level security;
alter table public.cashup_auctions enable row level security;
alter table public.cashup_auction_bids enable row level security;
alter table public.cashup_auction_bid_rate_limits enable row level security;

create policy "seller owner or verified public read" on public.cashup_sellers
for select to anon, authenticated using (verification_status='verified' or owner_user_id=(select auth.uid()));
create policy "seller owner creates draft" on public.cashup_sellers
for insert to authenticated with check (owner_user_id=(select auth.uid()) and verification_status='draft');
create policy "seller owner edits unverified draft" on public.cashup_sellers
for update to authenticated using (owner_user_id=(select auth.uid()) and verification_status in ('draft','rejected'))
with check (owner_user_id=(select auth.uid()) and verification_status in ('draft','submitted','rejected'));

create policy "listing owner or approved public read" on public.cashup_listings
for select to anon, authenticated using (
  (owner_user_id=(select auth.uid())) or
  (status='published' and visibility='public' and exists(
    select 1 from public.cashup_sellers s where s.id=cashup_listings.seller_id and s.verification_status='verified'
  ))
);
create policy "seller creates private listing draft" on public.cashup_listings
for insert to authenticated with check (
  owner_user_id=(select auth.uid()) and status='draft' and visibility='private'
);
create policy "seller edits own listing draft" on public.cashup_listings
for update to authenticated using (owner_user_id=(select auth.uid()) and status='draft')
with check (owner_user_id=(select auth.uid()) and status in ('draft','review') and visibility='private');

create policy "deal owner or active public read" on public.cashup_deals
for select to anon, authenticated using (
  owner_user_id=(select auth.uid()) or
  (status='active' and (starts_at is null or starts_at<=now()) and (ends_at is null or ends_at>now())
    and exists(select 1 from public.cashup_sellers s where s.id=cashup_deals.seller_id and s.verification_status='verified'))
);
create policy "seller creates deal draft" on public.cashup_deals
for insert to authenticated with check (
  owner_user_id=(select auth.uid()) and status='draft'
);
create policy "seller edits own deal draft" on public.cashup_deals
for update to authenticated using (owner_user_id=(select auth.uid()) and status='draft')
with check (owner_user_id=(select auth.uid()) and status in ('draft','review'));

create policy "auction owner or open public read" on public.cashup_auctions
for select to anon, authenticated using (
  owner_user_id=(select auth.uid()) or
  (status in ('open','ended','awaiting_payment','settled') and exists(
    select 1 from public.cashup_listings l join public.cashup_sellers s on s.id=l.seller_id
    where l.id=cashup_auctions.listing_id and l.status='published' and l.visibility='public' and s.verification_status='verified'
  ))
);
create policy "seller creates auction draft" on public.cashup_auctions
for insert to authenticated with check (
  owner_user_id=(select auth.uid()) and status='draft'
);
create policy "seller edits own auction draft" on public.cashup_auctions
for update to authenticated using (owner_user_id=(select auth.uid()) and status='draft')
with check (owner_user_id=(select auth.uid()) and status in ('draft','review'));

create policy "bidder or seller reads bids" on public.cashup_auction_bids
for select to authenticated using (
  bidder_user_id=(select auth.uid()) or exists(
    select 1 from public.cashup_auctions a where a.id=cashup_auction_bids.auction_id and a.owner_user_id=(select auth.uid())
  )
);

revoke all on public.cashup_sellers,public.cashup_listings,public.cashup_deals,
  public.cashup_partner_funding,public.cashup_auctions,public.cashup_auction_bids,
  public.cashup_auction_bid_rate_limits
  from anon,authenticated;
-- Public clients receive only display-safe columns; owner and moderator UUIDs stay private.
grant select (id,display_name,country_code,business_type,verification_status,created_at)
  on public.cashup_sellers to anon,authenticated;
grant select (id,seller_id,title,description,category_id,item_condition,currency,price_minor,quantity,status,visibility,approved_at,created_at,updated_at)
  on public.cashup_listings to anon,authenticated;
grant select (id,seller_id,listing_id,offer_type,title,description,discount_basis_points,cashback_basis_points,coupon_reference,currency,starts_at,ends_at,usage_limit,status,approved_at,created_at,updated_at)
  on public.cashup_deals to anon,authenticated;
grant select (id,listing_id,seller_id,starts_at,ends_at,opening_price_minor,reserve_price_minor,minimum_increment_minor,buy_now_price_minor,currency,status,created_at,updated_at)
  on public.cashup_auctions to anon,authenticated;
grant select,insert,update on public.cashup_sellers,public.cashup_listings,public.cashup_deals,public.cashup_auctions to authenticated;
grant select (id,auction_id,amount_minor,created_at)
  on public.cashup_auction_bids to authenticated;
grant all on public.cashup_sellers,public.cashup_listings,public.cashup_deals,
  public.cashup_partner_funding,public.cashup_auctions,public.cashup_auction_bids,
  public.cashup_auction_bid_rate_limits to service_role;

comment on table public.cashup_sellers is 'Seller applications only; verification status is server-controlled.';
comment on table public.cashup_listings is 'Owner-created private drafts; publication requires server moderation and verified seller.';
comment on table public.cashup_deals is 'Offer drafts; activation and cashback require server approval and reconciled partner funding.';
comment on table public.cashup_partner_funding is 'Server-only partner funding evidence; no client writes or CASHUP-funded cashback.';
comment on table public.cashup_auctions is 'Auction drafts; activation and settlement are server-controlled.';
comment on table public.cashup_auction_bids is 'Server-only atomic bid acceptance; bids are immutable.';
comment on table public.cashup_auction_bid_rate_limits is 'Server-only atomic limit of 10 accepted bids per account per rolling minute.';

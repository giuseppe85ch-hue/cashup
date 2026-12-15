-- CASHUP ecosystem foundation: additive schema only; no live payouts, ad billing, or external provider activation.
create extension if not exists pgcrypto;

create table if not exists public.cashup_ecosystem_modules (
  module_key text primary key check (module_key ~ '^[a-z0-9][a-z0-9_-]{1,63}$'),
  title text not null check (char_length(title) between 2 and 100),
  sector text not null check (char_length(sector) between 2 and 60),
  description text not null default '' check (char_length(description) <= 1000),
  route_path text not null default '/',
  status text not null default 'planned' check (status in ('planned','beta','active','paused','retired')),
  capabilities jsonb not null default '[]'::jsonb check (jsonb_typeof(capabilities)='array'),
  sort_order integer not null default 100,
  updated_at timestamptz not null default now()
);

create table if not exists public.cashup_locales (
  locale text primary key check (locale ~ '^[a-z]{2,3}(-[A-Z]{2})?$'),
  language_name text not null,
  currency_code char(3) not null,
  direction text not null default 'ltr' check (direction in ('ltr','rtl')),
  enabled boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.cashup_translations (
  locale text not null references public.cashup_locales(locale) on delete cascade,
  translation_key text not null check (char_length(translation_key) between 1 and 180),
  translation_value text not null check (char_length(translation_value) <= 8000),
  updated_at timestamptz not null default now(),
  primary key(locale, translation_key)
);

create table if not exists public.cashup_partner_accounts (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid references auth.users(id) on delete set null,
  legal_name text not null check (char_length(legal_name) between 2 and 180),
  display_name text not null check (char_length(display_name) between 2 and 100),
  country_code char(2),
  website_url text,
  status text not null default 'pending' check (status in ('pending','verified','suspended','closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.cashup_partner_offers (
  id uuid primary key default gen_random_uuid(),
  partner_id uuid not null references public.cashup_partner_accounts(id) on delete restrict,
  title text not null check (char_length(title) between 3 and 160),
  description text not null default '' check (char_length(description) <= 4000),
  category text not null,
  country_codes text[] not null default '{}',
  landing_url text not null,
  commission_model text not null default 'cpa' check (commission_model in ('cpa','cps','cpl','flat_sponsorship','partner_funded_discount')),
  commission_terms jsonb not null default '{}'::jsonb check (jsonb_typeof(commission_terms)='object'),
  starts_at timestamptz,
  ends_at timestamptz,
  status text not null default 'draft' check (status in ('draft','pending_review','active','paused','expired','rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.cashup_ad_campaigns (
  id uuid primary key default gen_random_uuid(),
  partner_id uuid references public.cashup_partner_accounts(id) on delete set null,
  campaign_name text not null check (char_length(campaign_name) between 3 and 160),
  placement_key text not null,
  creative jsonb not null default '{}'::jsonb check (jsonb_typeof(creative)='object' and octet_length(creative::text)<=24000),
  budget_amount numeric(14,2) check (budget_amount is null or budget_amount>=0),
  currency_code char(3) not null default 'EUR',
  starts_at timestamptz,
  ends_at timestamptz,
  status text not null default 'draft' check (status in ('draft','pending_review','active','paused','completed','rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.cashup_missions (
  id uuid primary key default gen_random_uuid(),
  mission_key text not null unique check (mission_key ~ '^[a-z0-9][a-z0-9_-]{1,79}$'),
  title text not null check (char_length(title) between 3 and 160),
  description text not null default '' check (char_length(description)<=2000),
  mission_type text not null check (mission_type in ('steps','game','visit','affiliate','sponsor','community','learning','creator')),
  requirements jsonb not null default '{}'::jsonb check (jsonb_typeof(requirements)='object'),
  reward_type text not null default 'none' check (reward_type in ('none','points','partner_coupon','badge','entry')),
  reward_value jsonb not null default '{}'::jsonb check (jsonb_typeof(reward_value)='object'),
  starts_at timestamptz,
  ends_at timestamptz,
  status text not null default 'draft' check (status in ('draft','active','paused','ended')),
  created_at timestamptz not null default now()
);

create table if not exists public.cashup_mission_participations (
  id uuid primary key default gen_random_uuid(),
  mission_id uuid not null references public.cashup_missions(id) on delete restrict,
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'started' check (status in ('started','submitted','verified','rejected','claimed')),
  evidence jsonb not null default '{}'::jsonb check (jsonb_typeof(evidence)='object' and octet_length(evidence::text)<=12000),
  submitted_at timestamptz,
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  unique(mission_id,user_id)
);

create table if not exists public.cashup_referrals (
  id uuid primary key default gen_random_uuid(),
  inviter_user_id uuid not null references auth.users(id) on delete cascade,
  invitee_user_id uuid references auth.users(id) on delete set null,
  referral_code text not null unique check (referral_code ~ '^[A-Za-z0-9_-]{6,32}$'),
  status text not null default 'created' check (status in ('created','registered','qualified','rejected')),
  qualified_at timestamptz,
  created_at timestamptz not null default now(),
  check (invitee_user_id is null or invitee_user_id <> inviter_user_id)
);

create table if not exists public.cashup_social_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  handle text unique check (handle is null or handle ~ '^[a-zA-Z0-9_]{3,24}$'),
  bio text not null default '' check (char_length(bio)<=500),
  visibility text not null default 'public' check (visibility in ('public','private')),
  updated_at timestamptz not null default now()
);

create table if not exists public.cashup_social_follows (
  follower_id uuid not null references auth.users(id) on delete cascade,
  followed_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'accepted' check (status in ('pending','accepted','blocked')),
  created_at timestamptz not null default now(),
  primary key(follower_id,followed_id),
  check(follower_id <> followed_id)
);

create table if not exists public.cashup_social_posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 5000),
  media jsonb not null default '[]'::jsonb check (jsonb_typeof(media)='array' and octet_length(media::text)<=12000),
  visibility text not null default 'public' check (visibility in ('public','followers','private')),
  moderation_status text not null default 'pending' check (moderation_status in ('pending','approved','rejected','removed')),
  created_at timestamptz not null default now()
);

create table if not exists public.cashup_social_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users(id) on delete cascade,
  object_type text not null check (object_type in ('profile','post','comment','listing','message')),
  object_id uuid not null,
  reason text not null check (char_length(reason) between 3 and 1000),
  status text not null default 'open' check (status in ('open','reviewing','resolved','dismissed')),
  created_at timestamptz not null default now()
);

create table if not exists public.cashup_seller_stores (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  store_name text not null check (char_length(store_name) between 2 and 120),
  description text not null default '' check (char_length(description)<=3000),
  country_code char(2),
  status text not null default 'pending' check (status in ('pending','verified','suspended','closed')),
  created_at timestamptz not null default now(),
  unique(owner_user_id,store_name)
);

create table if not exists public.cashup_market_listings (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.cashup_seller_stores(id) on delete restrict,
  title text not null check (char_length(title) between 3 and 180),
  description text not null default '' check (char_length(description)<=8000),
  category text not null,
  price numeric(14,2) not null check (price>=0),
  currency_code char(3) not null,
  inventory_count integer check (inventory_count is null or inventory_count>=0),
  media jsonb not null default '[]'::jsonb check (jsonb_typeof(media)='array' and octet_length(media::text)<=16000),
  listing_type text not null default 'fixed_price' check (listing_type in ('fixed_price','auction','digital')),
  status text not null default 'draft' check (status in ('draft','pending_review','published','paused','sold_out','removed')),
  created_at timestamptz not null default now()
);

create table if not exists public.cashup_market_orders (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.cashup_market_listings(id) on delete restrict,
  buyer_user_id uuid not null references auth.users(id) on delete restrict,
  quantity integer not null default 1 check (quantity between 1 and 100),
  unit_price numeric(14,2) not null check (unit_price>=0),
  currency_code char(3) not null,
  status text not null default 'created' check (status in ('created','awaiting_payment','paid','fulfilled','cancelled','refunded','disputed')),
  provider_reference text,
  created_at timestamptz not null default now()
);

create table if not exists public.cashup_auction_bids (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.cashup_market_listings(id) on delete cascade,
  bidder_user_id uuid not null references auth.users(id) on delete cascade,
  bid_amount numeric(14,2) not null check (bid_amount>0),
  currency_code char(3) not null,
  status text not null default 'placed' check (status in ('placed','leading','outbid','won','cancelled','rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.cashup_events (
  id uuid primary key default gen_random_uuid(),
  organizer_user_id uuid references auth.users(id) on delete set null,
  title text not null check (char_length(title) between 3 and 180),
  description text not null default '' check (char_length(description)<=5000),
  event_type text not null,
  country_code char(2),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  capacity integer check (capacity is null or capacity>0),
  status text not null default 'draft' check (status in ('draft','published','cancelled','completed')),
  created_at timestamptz not null default now(),
  check(ends_at>starts_at)
);

create table if not exists public.cashup_event_registrations (
  event_id uuid not null references public.cashup_events(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'registered' check (status in ('registered','waitlisted','cancelled','attended')),
  created_at timestamptz not null default now(),
  primary key(event_id,user_id)
);

create table if not exists public.cashup_user_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  notification_type text not null,
  title text not null check (char_length(title) between 1 and 160),
  body text not null default '' check (char_length(body)<=2000),
  payload jsonb not null default '{}'::jsonb check (jsonb_typeof(payload)='object' and octet_length(payload::text)<=8000),
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.cashup_content_catalog (
  id uuid primary key default gen_random_uuid(),
  content_key text not null unique check (content_key ~ '^[a-z0-9][a-z0-9._-]{1,159}$'),
  content_type text not null check (content_type in ('video','music','book','audiobook','course','recipe','podcast','article','tool')),
  title text not null check (char_length(title) between 1 and 240),
  description text not null default '' check (char_length(description)<=5000),
  provider_name text,
  external_url text,
  locale text,
  metadata jsonb not null default '{}'::jsonb check (jsonb_typeof(metadata)='object' and octet_length(metadata::text)<=16000),
  status text not null default 'draft' check (status in ('draft','published','paused','removed')),
  created_at timestamptz not null default now()
);

create table if not exists public.cashup_feature_flags (
  flag_key text primary key check (flag_key ~ '^[a-z0-9][a-z0-9._-]{1,100}$'),
  enabled boolean not null default false,
  rollout_percent smallint not null default 0 check (rollout_percent between 0 and 100),
  countries text[] not null default '{}',
  notes text not null default '' check (char_length(notes)<=1000),
  updated_at timestamptz not null default now()
);

create index if not exists cashup_partner_offers_active_idx on public.cashup_partner_offers(status,starts_at,ends_at);
create index if not exists cashup_missions_active_idx on public.cashup_missions(status,starts_at,ends_at);
create index if not exists cashup_posts_feed_idx on public.cashup_social_posts(moderation_status,created_at desc);
create index if not exists cashup_market_listings_browse_idx on public.cashup_market_listings(status,category,created_at desc);
create index if not exists cashup_notifications_user_idx on public.cashup_user_notifications(user_id,created_at desc);
create index if not exists cashup_events_calendar_idx on public.cashup_events(status,starts_at);

alter table public.cashup_ecosystem_modules enable row level security;
alter table public.cashup_locales enable row level security;
alter table public.cashup_translations enable row level security;
alter table public.cashup_partner_accounts enable row level security;
alter table public.cashup_partner_offers enable row level security;
alter table public.cashup_ad_campaigns enable row level security;
alter table public.cashup_missions enable row level security;
alter table public.cashup_mission_participations enable row level security;
alter table public.cashup_referrals enable row level security;
alter table public.cashup_social_profiles enable row level security;
alter table public.cashup_social_follows enable row level security;
alter table public.cashup_social_posts enable row level security;
alter table public.cashup_social_reports enable row level security;
alter table public.cashup_seller_stores enable row level security;
alter table public.cashup_market_listings enable row level security;
alter table public.cashup_market_orders enable row level security;
alter table public.cashup_auction_bids enable row level security;
alter table public.cashup_events enable row level security;
alter table public.cashup_event_registrations enable row level security;
alter table public.cashup_user_notifications enable row level security;
alter table public.cashup_content_catalog enable row level security;
alter table public.cashup_feature_flags enable row level security;

-- Public reads are restricted to explicitly published/active catalog data.
create policy "published ecosystem modules readable" on public.cashup_ecosystem_modules for select to anon, authenticated using (status='active');
create policy "enabled locales readable" on public.cashup_locales for select to anon, authenticated using (enabled);
create policy "translations for enabled locales readable" on public.cashup_translations for select to anon, authenticated using (exists(select 1 from public.cashup_locales l where l.locale=cashup_translations.locale and l.enabled));
create policy "active partner offers readable" on public.cashup_partner_offers for select to anon, authenticated using (status='active' and (starts_at is null or starts_at<=now()) and (ends_at is null or ends_at>now()));
create policy "active missions readable" on public.cashup_missions for select to authenticated using (status='active' and (starts_at is null or starts_at<=now()) and (ends_at is null or ends_at>now()));
create policy "published posts readable" on public.cashup_social_posts for select to authenticated using (moderation_status='approved' and visibility='public');
create policy "public social profiles readable" on public.cashup_social_profiles for select to authenticated using (visibility='public' or user_id=auth.uid());
create policy "published stores readable" on public.cashup_seller_stores for select to authenticated using (status='verified' or owner_user_id=auth.uid());
create policy "published listings readable" on public.cashup_market_listings for select to authenticated using (status='published');
create policy "published events readable" on public.cashup_events for select to authenticated using (status='published');
create policy "published content readable" on public.cashup_content_catalog for select to authenticated using (status='published');

-- User-owned rows: only the owner can read or mutate their own participation/profile/follow/report/order/registration/notification data.
create policy "own mission participations read" on public.cashup_mission_participations for select to authenticated using (user_id=auth.uid());
create policy "own mission participation start" on public.cashup_mission_participations for insert to authenticated with check (user_id=auth.uid() and status in ('started','submitted') and verified_at is null and claimed_at is null);
create policy "own mission participation update" on public.cashup_mission_participations for update to authenticated using (user_id=auth.uid() and status in ('started','submitted')) with check (user_id=auth.uid() and status in ('started','submitted') and verified_at is null and claimed_at is null);
create policy "own referrals readable" on public.cashup_referrals for select to authenticated using (inviter_user_id=auth.uid() or invitee_user_id=auth.uid());
create policy "own social profile manage" on public.cashup_social_profiles for all to authenticated using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy "own follows manage" on public.cashup_social_follows for all to authenticated using (follower_id=auth.uid()) with check (follower_id=auth.uid());
create policy "own posts manage" on public.cashup_social_posts for all to authenticated using (author_id=auth.uid()) with check (author_id=auth.uid() and moderation_status='pending');
create policy "own reports create and read" on public.cashup_social_reports for all to authenticated using (reporter_id=auth.uid()) with check (reporter_id=auth.uid() and status='open');
create policy "own seller store manage" on public.cashup_seller_stores for all to authenticated using (owner_user_id=auth.uid()) with check (owner_user_id=auth.uid() and status='pending');
create policy "seller listing manage" on public.cashup_market_listings for all to authenticated using (exists(select 1 from public.cashup_seller_stores s where s.id=store_id and s.owner_user_id=auth.uid())) with check (exists(select 1 from public.cashup_seller_stores s where s.id=store_id and s.owner_user_id=auth.uid()) and status='draft');
create policy "buyer orders read create" on public.cashup_market_orders for select to authenticated using (buyer_user_id=auth.uid());
create policy "buyer order create" on public.cashup_market_orders for insert to authenticated with check (buyer_user_id=auth.uid() and status='created');
create policy "own auction bids read create" on public.cashup_auction_bids for select to authenticated using (bidder_user_id=auth.uid());
create policy "own auction bid create" on public.cashup_auction_bids for insert to authenticated with check (bidder_user_id=auth.uid() and status='placed');
create policy "own event registrations read" on public.cashup_event_registrations for select to authenticated using (user_id=auth.uid());
create policy "own event registrations create" on public.cashup_event_registrations for insert to authenticated with check (user_id=auth.uid() and status in ('registered','waitlisted'));
create policy "own event registrations cancel" on public.cashup_event_registrations for update to authenticated using (user_id=auth.uid() and status in ('registered','waitlisted')) with check (user_id=auth.uid() and status='cancelled');
create policy "own notifications read update" on public.cashup_user_notifications for select to authenticated using (user_id=auth.uid());
create policy "own notification mark read" on public.cashup_user_notifications for update to authenticated using (user_id=auth.uid()) with check (user_id=auth.uid());

-- No client write policies on partner contracts, ad campaigns, feature flags, module catalogue, locales, translations or content catalogue.
grant select on public.cashup_ecosystem_modules, public.cashup_locales, public.cashup_translations, public.cashup_partner_offers, public.cashup_content_catalog to anon, authenticated;
grant select on public.cashup_missions, public.cashup_social_profiles, public.cashup_social_posts, public.cashup_seller_stores, public.cashup_market_listings, public.cashup_events to authenticated;
grant select, insert, update, delete on public.cashup_mission_participations, public.cashup_social_profiles, public.cashup_social_follows, public.cashup_social_posts, public.cashup_social_reports, public.cashup_seller_stores, public.cashup_market_listings, public.cashup_event_registrations to authenticated;
grant select, insert on public.cashup_market_orders, public.cashup_auction_bids to authenticated;
grant select, update on public.cashup_user_notifications to authenticated;

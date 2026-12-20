-- CASHUP financial core foundation.
-- Schema only: no provider is connected, no money is moved, and no wallet is enabled.
-- All writes are server-controlled; client roles receive read-only owner-scoped access.

create table if not exists public.cashup_financial_orders (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null,
  seller_user_id uuid,
  status text not null default 'draft'
    check (status in ('draft','awaiting_payment','paid','fulfilment_pending','fulfilled','cancelled','refund_pending','partially_refunded','refunded','disputed')),
  amount_minor bigint not null check (amount_minor >= 0),
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  idempotency_key text not null check (length(idempotency_key) between 8 and 200),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (owner_user_id, idempotency_key)
);

create index if not exists cashup_financial_orders_owner_created_idx
  on public.cashup_financial_orders (owner_user_id, created_at desc);
create index if not exists cashup_financial_orders_seller_created_idx
  on public.cashup_financial_orders (seller_user_id, created_at desc)
  where seller_user_id is not null;

create table if not exists public.cashup_financial_payment_intents (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.cashup_financial_orders(id) on delete restrict,
  owner_user_id uuid not null,
  provider text not null check (length(provider) between 2 and 80),
  provider_intent_id text,
  status text not null default 'created'
    check (status in ('created','requires_action','processing','succeeded','failed','cancelled','expired','partially_refunded','refunded')),
  amount_minor bigint not null check (amount_minor > 0),
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  idempotency_key text not null check (length(idempotency_key) between 8 and 200),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (owner_user_id, idempotency_key),
  unique (provider, provider_intent_id)
);

create index if not exists cashup_financial_payment_intents_order_idx
  on public.cashup_financial_payment_intents (order_id, created_at desc);
create index if not exists cashup_financial_payment_intents_owner_idx
  on public.cashup_financial_payment_intents (owner_user_id, created_at desc);

create table if not exists public.cashup_financial_refunds (
  id uuid primary key default gen_random_uuid(),
  payment_intent_id uuid not null references public.cashup_financial_payment_intents(id) on delete restrict,
  order_id uuid not null references public.cashup_financial_orders(id) on delete restrict,
  owner_user_id uuid not null,
  provider text not null,
  provider_refund_id text not null,
  amount_minor bigint not null check (amount_minor > 0),
  currency char(3) not null check (currency ~ '^[A-Z]{3}
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  provider_event_id text not null,
  event_type text not null,
  payload_sha256 text not null check (payload_sha256 ~ '^[0-9a-f]{64}$'),
  signature_verified boolean not null default false,
  received_at timestamptz not null default now(),
  processed_at timestamptz,
  processing_status text not null default 'received'
    check (processing_status in ('received','verified','processed','rejected','failed')),
  unique (provider, provider_event_id)
);

create table if not exists public.cashup_financial_wallet_accounts (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null,
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  ledger_kind text not null check (ledger_kind in ('fiat','points','promotional_credit','partner_cashback')),
  account_status text not null default 'disabled'
    check (account_status in ('disabled','pending_review','active','frozen','closed')),
  created_at timestamptz not null default now(),
  unique (owner_user_id, currency, ledger_kind)
);

create table if not exists public.cashup_financial_journals (
  id uuid primary key default gen_random_uuid(),
  wallet_account_id uuid not null references public.cashup_financial_wallet_accounts(id) on delete restrict,
  owner_user_id uuid not null,
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  status text not null default 'pending' check (status in ('pending','posted','reversed')),
  source_type text not null,
  source_id text not null,
  idempotency_key text not null check (length(idempotency_key) between 8 and 200),
  created_at timestamptz not null default now(),
  posted_at timestamptz,
  unique (owner_user_id, idempotency_key)
);

create table if not exists public.cashup_financial_entries (
  id uuid primary key default gen_random_uuid(),
  journal_id uuid not null references public.cashup_financial_journals(id) on delete restrict,
  owner_user_id uuid not null,
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  entry_side text not null check (entry_side in ('debit','credit')),
  amount_minor bigint not null check (amount_minor > 0),
  created_at timestamptz not null default now()
);

create index if not exists cashup_financial_journals_owner_idx
  on public.cashup_financial_journals (owner_user_id, created_at desc);
create index if not exists cashup_financial_entries_journal_idx
  on public.cashup_financial_entries (journal_id, created_at);
create index if not exists cashup_financial_entries_owner_idx
  on public.cashup_financial_entries (owner_user_id, created_at desc);

create table if not exists public.cashup_financial_partner_funding (
  id uuid primary key default gen_random_uuid(),
  partner_id text not null,
  campaign_id text not null,
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  amount_minor bigint not null check (amount_minor > 0),
  reconciled_amount_minor bigint not null default 0
    check (reconciled_amount_minor >= 0 and reconciled_amount_minor <= amount_minor),
  funding_status text not null default 'pending'
    check (funding_status in ('pending','received','reconciled','held','reversed')),
  evidence_reference text,
  created_at timestamptz not null default now(),
  unique (partner_id, campaign_id, currency)
);


-- Server-only, idempotent draft order creation. Prices/tax/shipping must be computed upstream.
create or replace function public.cashup_financial_create_order(
  p_owner_user_id uuid,
  p_seller_user_id uuid,
  p_amount_minor bigint,
  p_currency char(3),
  p_idempotency_key text,
  p_metadata jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public, auth, pg_temp
as $$
declare
  v_order public.cashup_financial_orders%rowtype;
  v_inserted boolean := false;
begin
  if coalesce(auth.role(),'') <> 'service_role' then
    raise exception 'Server role required';
  end if;
  if p_owner_user_id is null or p_amount_minor < 0
     or p_currency !~ '^[A-Z]{3}
create or replace function public.cashup_financial_reject_mutation()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  raise exception 'Financial ledger records are append-only; create a reversal instead';
end;
$$;
revoke all on function public.cashup_financial_reject_mutation() from public, anon, authenticated;

drop trigger if exists cashup_financial_refunds_no_update on public.cashup_financial_refunds;
create trigger cashup_financial_refunds_no_update
before update on public.cashup_financial_refunds
for each row execute function public.cashup_financial_reject_mutation();

drop trigger if exists cashup_financial_refunds_no_delete on public.cashup_financial_refunds;
create trigger cashup_financial_refunds_no_delete
before delete on public.cashup_financial_refunds
for each row execute function public.cashup_financial_reject_mutation();




-- A payment intent must exactly match its immutable server-created order snapshot.
create or replace function public.cashup_financial_validate_payment_intent()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_amount bigint;
  v_currency char(3);
  v_status text;
begin
  select o.owner_user_id, o.amount_minor, o.currency, o.status
    into v_owner, v_amount, v_currency, v_status
  from public.cashup_financial_orders o
  where o.id = new.order_id
  for update;
  if not found or v_owner <> new.owner_user_id
     or v_amount <> new.amount_minor or v_currency <> new.currency then
    raise exception 'Payment intent must match its order owner, amount and currency';
  end if;
  if v_status not in ('draft','awaiting_payment') then
    raise exception 'Payment intent cannot be created for an order in its current state';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_validate_payment_intent() from public, anon, authenticated;

drop trigger if exists cashup_financial_payment_intent_order_guard on public.cashup_financial_payment_intents;
create trigger cashup_financial_payment_intent_order_guard
before insert on public.cashup_financial_payment_intents
for each row execute function public.cashup_financial_validate_payment_intent();


-- Freeze order commercial terms once a payment intent exists and allow only explicit state transitions.
create or replace function public.cashup_financial_guard_order_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.owner_user_id, new.seller_user_id, new.amount_minor, new.currency, new.idempotency_key)
     is distinct from
     (old.owner_user_id, old.seller_user_id, old.amount_minor, old.currency, old.idempotency_key)
     and exists (select 1 from public.cashup_financial_payment_intents p where p.order_id = old.id) then
    raise exception 'Order owner, seller, amount, currency and idempotency key are immutable after payment intent creation';
  end if;
  if new.status <> old.status and not (
    (old.status = 'draft' and new.status in ('awaiting_payment','cancelled')) or
    (old.status = 'awaiting_payment' and new.status in ('paid','cancelled','refund_pending','disputed')) or
    (old.status = 'paid' and new.status in ('fulfilment_pending','refund_pending','partially_refunded','refunded','disputed')) or
    (old.status = 'fulfilment_pending' and new.status in ('fulfilled','refund_pending','disputed')) or
    (old.status = 'fulfilled' and new.status in ('refund_pending','partially_refunded','refunded','disputed')) or
    (old.status = 'refund_pending' and new.status in ('partially_refunded','refunded','disputed')) or
    (old.status = 'partially_refunded' and new.status in ('partially_refunded','refunded','disputed')) or
    (old.status = 'disputed' and new.status in ('refund_pending','partially_refunded','refunded'))
  ) then
    raise exception 'Invalid financial order status transition: % -> %', old.status, new.status;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_order_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_order_update_guard on public.cashup_financial_orders;
create trigger cashup_financial_order_update_guard
before update on public.cashup_financial_orders
for each row execute function public.cashup_financial_guard_order_update();

create or replace function public.cashup_financial_guard_payment_intent_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.order_id, new.owner_user_id, new.provider, new.amount_minor, new.currency, new.idempotency_key)
     is distinct from
     (old.order_id, old.owner_user_id, old.provider, old.amount_minor, old.currency, old.idempotency_key) then
    raise exception 'Payment intent commercial identity is immutable';
  end if;
  if new.status <> old.status and not (
    (old.status = 'created' and new.status in ('requires_action','processing','failed','cancelled','expired')) or
    (old.status = 'requires_action' and new.status in ('processing','failed','cancelled','expired')) or
    (old.status = 'processing' and new.status in ('succeeded','failed','cancelled')) or
    (old.status = 'succeeded' and new.status in ('partially_refunded','refunded')) or
    (old.status = 'partially_refunded' and new.status = 'refunded')
  ) then
    raise exception 'Invalid payment intent status transition: % -> %', old.status, new.status;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_payment_intent_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_payment_intent_update_guard on public.cashup_financial_payment_intents;
create trigger cashup_financial_payment_intent_update_guard
before update on public.cashup_financial_payment_intents
for each row execute function public.cashup_financial_guard_payment_intent_update();


-- A journal must belong to an active wallet with matching owner and currency.
create or replace function public.cashup_financial_validate_journal_wallet()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_currency char(3);
  v_status text;
begin
  select w.owner_user_id, w.currency, w.account_status
    into v_owner, v_currency, v_status
  from public.cashup_financial_wallet_accounts w
  where w.id = new.wallet_account_id
  for update;
  if not found or v_owner <> new.owner_user_id or v_currency <> new.currency then
    raise exception 'Journal owner and currency must match its wallet';
  end if;
  if v_status <> 'active' then
    raise exception 'Wallet must be active before creating a journal';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_validate_journal_wallet() from public, anon, authenticated;

drop trigger if exists cashup_financial_journal_wallet_guard on public.cashup_financial_journals;
create trigger cashup_financial_journal_wallet_guard
before insert on public.cashup_financial_journals
for each row execute function public.cashup_financial_validate_journal_wallet();

create or replace function public.cashup_financial_guard_journal_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.wallet_account_id, new.owner_user_id, new.currency, new.source_type, new.source_id, new.idempotency_key)
     is distinct from
     (old.wallet_account_id, old.owner_user_id, old.currency, old.source_type, old.source_id, old.idempotency_key) then
    raise exception 'Journal identity is immutable';
  end if;
  if old.status = 'posted' then
    raise exception 'Posted journals are immutable; create a separate reversal journal';
  end if;
  if old.status = 'reversed' and new.status <> old.status then
    raise exception 'Reversed journals are terminal';
  end if;
  if old.status = 'pending' and new.status not in ('pending','posted') then
    raise exception 'Invalid journal status transition';
  end if;
  if new.status = 'posted' and new.posted_at is null then
    raise exception 'Posted journal requires posted_at';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_journal_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_journal_update_guard on public.cashup_financial_journals;
create trigger cashup_financial_journal_update_guard
before update on public.cashup_financial_journals
for each row execute function public.cashup_financial_guard_journal_update();

-- Validate a journal at the exact moment it is posted.
create or replace function public.cashup_financial_assert_balanced_journal()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_count bigint;
  v_currency_count bigint;
  v_debits numeric;
  v_credits numeric;
begin
  if new.status <> 'posted' or old.status = 'posted' then return new; end if;
  select count(*), count(distinct e.currency),
         coalesce(sum(e.amount_minor) filter (where e.entry_side = 'debit'),0),
         coalesce(sum(e.amount_minor) filter (where e.entry_side = 'credit'),0)
    into v_count, v_currency_count, v_debits, v_credits
  from public.cashup_financial_entries e where e.journal_id = new.id;
  if v_count < 2 or v_currency_count <> 1 or v_debits <> v_credits then
    raise exception 'Journal % cannot be posted: entries must balance in one currency', new.id;
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_assert_balanced_journal() from public, anon, authenticated;

create or replace function public.cashup_financial_check_entry_owner_currency()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_currency char(3);
  v_status text;
begin
  select j.owner_user_id, j.currency, j.status into v_owner, v_currency, v_status
  from public.cashup_financial_journals j where j.id = new.journal_id for update;
  if not found or v_owner <> new.owner_user_id or v_currency <> new.currency then
    raise exception 'Ledger entry owner and currency must match its journal';
  end if;
  if v_status <> 'pending' then raise exception 'Entries may only be added to pending journals'; end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_check_entry_owner_currency() from public, anon, authenticated;

drop trigger if exists cashup_financial_entry_owner_currency on public.cashup_financial_entries;
create trigger cashup_financial_entry_owner_currency
before insert on public.cashup_financial_entries
for each row execute function public.cashup_financial_check_entry_owner_currency();

drop trigger if exists cashup_financial_journal_balance_check on public.cashup_financial_journals;
create trigger cashup_financial_journal_balance_check
before update of status on public.cashup_financial_journals
for each row execute function public.cashup_financial_assert_balanced_journal();

drop trigger if exists cashup_financial_entries_no_update on public.cashup_financial_entries;
create trigger cashup_financial_entries_no_update
before update or delete on public.cashup_financial_entries
for each row execute function public.cashup_financial_reject_mutation();

drop trigger if exists cashup_financial_journals_no_delete on public.cashup_financial_journals;
create trigger cashup_financial_journals_no_delete
before delete on public.cashup_financial_journals
for each row execute function public.cashup_financial_reject_mutation();

alter table public.cashup_financial_orders enable row level security;
alter table public.cashup_financial_payment_intents enable row level security;
alter table public.cashup_financial_provider_events enable row level security;
alter table public.cashup_financial_refunds enable row level security;
alter table public.cashup_financial_wallet_accounts enable row level security;
alter table public.cashup_financial_journals enable row level security;
alter table public.cashup_financial_entries enable row level security;
alter table public.cashup_financial_partner_funding enable row level security;

drop policy if exists "Owners read own financial orders" on public.cashup_financial_orders;
create policy "Owners read own financial orders"
on public.cashup_financial_orders for select to authenticated
using ((select auth.uid()) = owner_user_id or (select auth.uid()) = seller_user_id);

drop policy if exists "Owners read own payment intents" on public.cashup_financial_payment_intents;
create policy "Owners read own payment intents"
on public.cashup_financial_payment_intents for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own financial refunds" on public.cashup_financial_refunds;
create policy "Owners read own financial refunds"
on public.cashup_financial_refunds for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own wallet accounts" on public.cashup_financial_wallet_accounts;
create policy "Owners read own wallet accounts"
on public.cashup_financial_wallet_accounts for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own journals" on public.cashup_financial_journals;
create policy "Owners read own journals"
on public.cashup_financial_journals for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own entries" on public.cashup_financial_entries;
create policy "Owners read own entries"
on public.cashup_financial_entries for select to authenticated
using ((select auth.uid()) = owner_user_id);

revoke all on public.cashup_financial_orders from anon, authenticated;
revoke all on public.cashup_financial_payment_intents from anon, authenticated;
revoke all on public.cashup_financial_provider_events from anon, authenticated;
revoke all on public.cashup_financial_refunds from anon, authenticated;
revoke all on public.cashup_financial_wallet_accounts from anon, authenticated;
revoke all on public.cashup_financial_journals from anon, authenticated;
revoke all on public.cashup_financial_entries from anon, authenticated;
revoke all on public.cashup_financial_partner_funding from anon, authenticated;

grant select on public.cashup_financial_orders to authenticated;
grant select on public.cashup_financial_payment_intents to authenticated;
grant select on public.cashup_financial_refunds to authenticated;
grant select on public.cashup_financial_wallet_accounts to authenticated;
grant select on public.cashup_financial_journals to authenticated;
grant select on public.cashup_financial_entries to authenticated;

comment on table public.cashup_financial_orders is 'Schema foundation only; no live checkout or fulfilment.';
comment on table public.cashup_financial_wallet_accounts is 'Disabled-by-default ledger accounts; not a stored-value wallet.';
comment on table public.cashup_financial_provider_events is 'Server-only idempotent provider event inbox; no provider connected.';
comment on table public.cashup_financial_partner_funding is 'Server-only partner funding reconciliation; no partner funds recognized until verified.';

     or p_idempotency_key is null or length(p_idempotency_key) not between 8 and 200
     or p_metadata is null or jsonb_typeof(p_metadata) <> 'object' then
    raise exception 'Invalid order input';
  end if;
  insert into public.cashup_financial_orders(owner_user_id,seller_user_id,amount_minor,currency,idempotency_key,metadata)
  values(p_owner_user_id,p_seller_user_id,p_amount_minor,p_currency,p_idempotency_key,p_metadata)
  on conflict (owner_user_id,idempotency_key) do nothing;
  v_inserted := found;

  select * into v_order from public.cashup_financial_orders
  where owner_user_id=p_owner_user_id and idempotency_key=p_idempotency_key
  for update;
  if v_order.seller_user_id is distinct from p_seller_user_id
     or v_order.amount_minor <> p_amount_minor
     or v_order.currency <> p_currency
     or v_order.metadata <> p_metadata then
    raise exception 'Idempotency key already used with different order details';
  end if;
  return jsonb_build_object('order_id',v_order.id,'status',v_order.status,'idempotent_replay',not v_inserted);
end;
$$;
revoke all on function public.cashup_financial_create_order(uuid,uuid,bigint,char,text,jsonb) from public, anon, authenticated;
grant execute on function public.cashup_financial_create_order(uuid,uuid,bigint,char,text,jsonb) to service_role;

-- Record a refund only after the payment provider has confirmed it.
-- This function performs no external payment operation.
create or replace function public.cashup_financial_record_confirmed_refund(
  p_payment_intent_id uuid,
  p_provider_refund_id text,
  p_amount_minor bigint,
  p_currency char(3),
  p_idempotency_key text
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public, auth, pg_temp
as $
declare
  v_payment public.cashup_financial_payment_intents%rowtype;
  v_order public.cashup_financial_orders%rowtype;
  v_refund public.cashup_financial_refunds%rowtype;
  v_refunded bigint;
  v_inserted boolean := false;
begin
  if coalesce(auth.role(),'') <> 'service_role' then
    raise exception 'Server role required';
  end if;
  if p_payment_intent_id is null or p_provider_refund_id is null
     or length(p_provider_refund_id) not between 1 and 200
     or p_amount_minor is null or p_amount_minor <= 0
     or p_currency !~ '^[A-Z]{3}
create or replace function public.cashup_financial_reject_mutation()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  raise exception 'Financial ledger records are append-only; create a reversal instead';
end;
$$;
revoke all on function public.cashup_financial_reject_mutation() from public, anon, authenticated;



-- A payment intent must exactly match its immutable server-created order snapshot.
create or replace function public.cashup_financial_validate_payment_intent()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_amount bigint;
  v_currency char(3);
  v_status text;
begin
  select o.owner_user_id, o.amount_minor, o.currency, o.status
    into v_owner, v_amount, v_currency, v_status
  from public.cashup_financial_orders o
  where o.id = new.order_id
  for update;
  if not found or v_owner <> new.owner_user_id
     or v_amount <> new.amount_minor or v_currency <> new.currency then
    raise exception 'Payment intent must match its order owner, amount and currency';
  end if;
  if v_status not in ('draft','awaiting_payment') then
    raise exception 'Payment intent cannot be created for an order in its current state';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_validate_payment_intent() from public, anon, authenticated;

drop trigger if exists cashup_financial_payment_intent_order_guard on public.cashup_financial_payment_intents;
create trigger cashup_financial_payment_intent_order_guard
before insert on public.cashup_financial_payment_intents
for each row execute function public.cashup_financial_validate_payment_intent();


-- Freeze order commercial terms once a payment intent exists and allow only explicit state transitions.
create or replace function public.cashup_financial_guard_order_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.owner_user_id, new.seller_user_id, new.amount_minor, new.currency, new.idempotency_key)
     is distinct from
     (old.owner_user_id, old.seller_user_id, old.amount_minor, old.currency, old.idempotency_key)
     and exists (select 1 from public.cashup_financial_payment_intents p where p.order_id = old.id) then
    raise exception 'Order owner, seller, amount, currency and idempotency key are immutable after payment intent creation';
  end if;
  if new.status <> old.status and not (
    (old.status = 'draft' and new.status in ('awaiting_payment','cancelled')) or
    (old.status = 'awaiting_payment' and new.status in ('paid','cancelled','refund_pending','disputed')) or
    (old.status = 'paid' and new.status in ('fulfilment_pending','refund_pending','partially_refunded','refunded','disputed')) or
    (old.status = 'fulfilment_pending' and new.status in ('fulfilled','refund_pending','disputed')) or
    (old.status = 'fulfilled' and new.status in ('refund_pending','partially_refunded','refunded','disputed')) or
    (old.status = 'refund_pending' and new.status in ('partially_refunded','refunded','disputed')) or
    (old.status = 'partially_refunded' and new.status in ('partially_refunded','refunded','disputed')) or
    (old.status = 'disputed' and new.status in ('refund_pending','partially_refunded','refunded'))
  ) then
    raise exception 'Invalid financial order status transition: % -> %', old.status, new.status;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_order_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_order_update_guard on public.cashup_financial_orders;
create trigger cashup_financial_order_update_guard
before update on public.cashup_financial_orders
for each row execute function public.cashup_financial_guard_order_update();

create or replace function public.cashup_financial_guard_payment_intent_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.order_id, new.owner_user_id, new.provider, new.amount_minor, new.currency, new.idempotency_key)
     is distinct from
     (old.order_id, old.owner_user_id, old.provider, old.amount_minor, old.currency, old.idempotency_key) then
    raise exception 'Payment intent commercial identity is immutable';
  end if;
  if new.status <> old.status and not (
    (old.status = 'created' and new.status in ('requires_action','processing','failed','cancelled','expired')) or
    (old.status = 'requires_action' and new.status in ('processing','failed','cancelled','expired')) or
    (old.status = 'processing' and new.status in ('succeeded','failed','cancelled')) or
    (old.status = 'succeeded' and new.status in ('partially_refunded','refunded'))
  ) then
    raise exception 'Invalid payment intent status transition: % -> %', old.status, new.status;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_payment_intent_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_payment_intent_update_guard on public.cashup_financial_payment_intents;
create trigger cashup_financial_payment_intent_update_guard
before update on public.cashup_financial_payment_intents
for each row execute function public.cashup_financial_guard_payment_intent_update();


-- A journal must belong to an active wallet with matching owner and currency.
create or replace function public.cashup_financial_validate_journal_wallet()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_currency char(3);
  v_status text;
begin
  select w.owner_user_id, w.currency, w.account_status
    into v_owner, v_currency, v_status
  from public.cashup_financial_wallet_accounts w
  where w.id = new.wallet_account_id
  for update;
  if not found or v_owner <> new.owner_user_id or v_currency <> new.currency then
    raise exception 'Journal owner and currency must match its wallet';
  end if;
  if v_status <> 'active' then
    raise exception 'Wallet must be active before creating a journal';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_validate_journal_wallet() from public, anon, authenticated;

drop trigger if exists cashup_financial_journal_wallet_guard on public.cashup_financial_journals;
create trigger cashup_financial_journal_wallet_guard
before insert on public.cashup_financial_journals
for each row execute function public.cashup_financial_validate_journal_wallet();

create or replace function public.cashup_financial_guard_journal_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.wallet_account_id, new.owner_user_id, new.currency, new.source_type, new.source_id, new.idempotency_key)
     is distinct from
     (old.wallet_account_id, old.owner_user_id, old.currency, old.source_type, old.source_id, old.idempotency_key) then
    raise exception 'Journal identity is immutable';
  end if;
  if old.status = 'posted' then
    raise exception 'Posted journals are immutable; create a separate reversal journal';
  end if;
  if old.status = 'reversed' and new.status <> old.status then
    raise exception 'Reversed journals are terminal';
  end if;
  if old.status = 'pending' and new.status not in ('pending','posted') then
    raise exception 'Invalid journal status transition';
  end if;
  if new.status = 'posted' and new.posted_at is null then
    raise exception 'Posted journal requires posted_at';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_journal_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_journal_update_guard on public.cashup_financial_journals;
create trigger cashup_financial_journal_update_guard
before update on public.cashup_financial_journals
for each row execute function public.cashup_financial_guard_journal_update();

-- Validate a journal at the exact moment it is posted.
create or replace function public.cashup_financial_assert_balanced_journal()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_count bigint;
  v_currency_count bigint;
  v_debits numeric;
  v_credits numeric;
begin
  if new.status <> 'posted' or old.status = 'posted' then return new; end if;
  select count(*), count(distinct e.currency),
         coalesce(sum(e.amount_minor) filter (where e.entry_side = 'debit'),0),
         coalesce(sum(e.amount_minor) filter (where e.entry_side = 'credit'),0)
    into v_count, v_currency_count, v_debits, v_credits
  from public.cashup_financial_entries e where e.journal_id = new.id;
  if v_count < 2 or v_currency_count <> 1 or v_debits <> v_credits then
    raise exception 'Journal % cannot be posted: entries must balance in one currency', new.id;
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_assert_balanced_journal() from public, anon, authenticated;

create or replace function public.cashup_financial_check_entry_owner_currency()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_currency char(3);
  v_status text;
begin
  select j.owner_user_id, j.currency, j.status into v_owner, v_currency, v_status
  from public.cashup_financial_journals j where j.id = new.journal_id for update;
  if not found or v_owner <> new.owner_user_id or v_currency <> new.currency then
    raise exception 'Ledger entry owner and currency must match its journal';
  end if;
  if v_status <> 'pending' then raise exception 'Entries may only be added to pending journals'; end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_check_entry_owner_currency() from public, anon, authenticated;

drop trigger if exists cashup_financial_entry_owner_currency on public.cashup_financial_entries;
create trigger cashup_financial_entry_owner_currency
before insert on public.cashup_financial_entries
for each row execute function public.cashup_financial_check_entry_owner_currency();

drop trigger if exists cashup_financial_journal_balance_check on public.cashup_financial_journals;
create trigger cashup_financial_journal_balance_check
before update of status on public.cashup_financial_journals
for each row execute function public.cashup_financial_assert_balanced_journal();

drop trigger if exists cashup_financial_entries_no_update on public.cashup_financial_entries;
create trigger cashup_financial_entries_no_update
before update or delete on public.cashup_financial_entries
for each row execute function public.cashup_financial_reject_mutation();

drop trigger if exists cashup_financial_journals_no_delete on public.cashup_financial_journals;
create trigger cashup_financial_journals_no_delete
before delete on public.cashup_financial_journals
for each row execute function public.cashup_financial_reject_mutation();

alter table public.cashup_financial_orders enable row level security;
alter table public.cashup_financial_payment_intents enable row level security;
alter table public.cashup_financial_provider_events enable row level security;
alter table public.cashup_financial_wallet_accounts enable row level security;
alter table public.cashup_financial_journals enable row level security;
alter table public.cashup_financial_entries enable row level security;
alter table public.cashup_financial_partner_funding enable row level security;

drop policy if exists "Owners read own financial orders" on public.cashup_financial_orders;
create policy "Owners read own financial orders"
on public.cashup_financial_orders for select to authenticated
using ((select auth.uid()) = owner_user_id or (select auth.uid()) = seller_user_id);

drop policy if exists "Owners read own payment intents" on public.cashup_financial_payment_intents;
create policy "Owners read own payment intents"
on public.cashup_financial_payment_intents for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own wallet accounts" on public.cashup_financial_wallet_accounts;
create policy "Owners read own wallet accounts"
on public.cashup_financial_wallet_accounts for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own journals" on public.cashup_financial_journals;
create policy "Owners read own journals"
on public.cashup_financial_journals for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own entries" on public.cashup_financial_entries;
create policy "Owners read own entries"
on public.cashup_financial_entries for select to authenticated
using ((select auth.uid()) = owner_user_id);

revoke all on public.cashup_financial_orders from anon, authenticated;
revoke all on public.cashup_financial_payment_intents from anon, authenticated;
revoke all on public.cashup_financial_provider_events from anon, authenticated;
revoke all on public.cashup_financial_wallet_accounts from anon, authenticated;
revoke all on public.cashup_financial_journals from anon, authenticated;
revoke all on public.cashup_financial_entries from anon, authenticated;
revoke all on public.cashup_financial_partner_funding from anon, authenticated;

grant select on public.cashup_financial_orders to authenticated;
grant select on public.cashup_financial_payment_intents to authenticated;
grant select on public.cashup_financial_wallet_accounts to authenticated;
grant select on public.cashup_financial_journals to authenticated;
grant select on public.cashup_financial_entries to authenticated;

comment on table public.cashup_financial_orders is 'Schema foundation only; no live checkout or fulfilment.';
comment on table public.cashup_financial_wallet_accounts is 'Disabled-by-default ledger accounts; not a stored-value wallet.';
comment on table public.cashup_financial_provider_events is 'Server-only idempotent provider event inbox; no provider connected.';
comment on table public.cashup_financial_partner_funding is 'Server-only partner funding reconciliation; no partner funds recognized until verified.';

grant all on public.cashup_financial_orders, public.cashup_financial_payment_intents,
  public.cashup_financial_provider_events, public.cashup_financial_refunds, public.cashup_financial_wallet_accounts,
  public.cashup_financial_journals, public.cashup_financial_entries,
  public.cashup_financial_partner_funding to service_role;
),
  idempotency_key text not null check (length(idempotency_key) between 8 and 200),
  created_at timestamptz not null default now(),
  unique (provider, provider_refund_id),
  unique (owner_user_id, idempotency_key)
);
create index if not exists cashup_financial_refunds_order_idx
  on public.cashup_financial_refunds(order_id, created_at desc);

create table if not exists public.cashup_financial_provider_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  provider_event_id text not null,
  event_type text not null,
  payload_sha256 text not null check (payload_sha256 ~ '^[0-9a-f]{64}$'),
  signature_verified boolean not null default false,
  received_at timestamptz not null default now(),
  processed_at timestamptz,
  processing_status text not null default 'received'
    check (processing_status in ('received','verified','processed','rejected','failed')),
  unique (provider, provider_event_id)
);

create table if not exists public.cashup_financial_wallet_accounts (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null,
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  ledger_kind text not null check (ledger_kind in ('fiat','points','promotional_credit','partner_cashback')),
  account_status text not null default 'disabled'
    check (account_status in ('disabled','pending_review','active','frozen','closed')),
  created_at timestamptz not null default now(),
  unique (owner_user_id, currency, ledger_kind)
);

create table if not exists public.cashup_financial_journals (
  id uuid primary key default gen_random_uuid(),
  wallet_account_id uuid not null references public.cashup_financial_wallet_accounts(id) on delete restrict,
  owner_user_id uuid not null,
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  status text not null default 'pending' check (status in ('pending','posted','reversed')),
  source_type text not null,
  source_id text not null,
  idempotency_key text not null check (length(idempotency_key) between 8 and 200),
  created_at timestamptz not null default now(),
  posted_at timestamptz,
  unique (owner_user_id, idempotency_key)
);

create table if not exists public.cashup_financial_entries (
  id uuid primary key default gen_random_uuid(),
  journal_id uuid not null references public.cashup_financial_journals(id) on delete restrict,
  owner_user_id uuid not null,
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  entry_side text not null check (entry_side in ('debit','credit')),
  amount_minor bigint not null check (amount_minor > 0),
  created_at timestamptz not null default now()
);

create index if not exists cashup_financial_journals_owner_idx
  on public.cashup_financial_journals (owner_user_id, created_at desc);
create index if not exists cashup_financial_entries_journal_idx
  on public.cashup_financial_entries (journal_id, created_at);
create index if not exists cashup_financial_entries_owner_idx
  on public.cashup_financial_entries (owner_user_id, created_at desc);

create table if not exists public.cashup_financial_partner_funding (
  id uuid primary key default gen_random_uuid(),
  partner_id text not null,
  campaign_id text not null,
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  amount_minor bigint not null check (amount_minor > 0),
  reconciled_amount_minor bigint not null default 0
    check (reconciled_amount_minor >= 0 and reconciled_amount_minor <= amount_minor),
  funding_status text not null default 'pending'
    check (funding_status in ('pending','received','reconciled','held','reversed')),
  evidence_reference text,
  created_at timestamptz not null default now(),
  unique (partner_id, campaign_id, currency)
);


-- Server-only, idempotent draft order creation. Prices/tax/shipping must be computed upstream.
create or replace function public.cashup_financial_create_order(
  p_owner_user_id uuid,
  p_seller_user_id uuid,
  p_amount_minor bigint,
  p_currency char(3),
  p_idempotency_key text,
  p_metadata jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public, auth, pg_temp
as $$
declare
  v_order public.cashup_financial_orders%rowtype;
  v_inserted boolean := false;
begin
  if coalesce(auth.role(),'') <> 'service_role' then
    raise exception 'Server role required';
  end if;
  if p_owner_user_id is null or p_amount_minor < 0
     or p_currency !~ '^[A-Z]{3}
create or replace function public.cashup_financial_reject_mutation()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  raise exception 'Financial ledger records are append-only; create a reversal instead';
end;
$$;
revoke all on function public.cashup_financial_reject_mutation() from public, anon, authenticated;



-- A payment intent must exactly match its immutable server-created order snapshot.
create or replace function public.cashup_financial_validate_payment_intent()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_amount bigint;
  v_currency char(3);
  v_status text;
begin
  select o.owner_user_id, o.amount_minor, o.currency, o.status
    into v_owner, v_amount, v_currency, v_status
  from public.cashup_financial_orders o
  where o.id = new.order_id
  for update;
  if not found or v_owner <> new.owner_user_id
     or v_amount <> new.amount_minor or v_currency <> new.currency then
    raise exception 'Payment intent must match its order owner, amount and currency';
  end if;
  if v_status not in ('draft','awaiting_payment') then
    raise exception 'Payment intent cannot be created for an order in its current state';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_validate_payment_intent() from public, anon, authenticated;

drop trigger if exists cashup_financial_payment_intent_order_guard on public.cashup_financial_payment_intents;
create trigger cashup_financial_payment_intent_order_guard
before insert on public.cashup_financial_payment_intents
for each row execute function public.cashup_financial_validate_payment_intent();


-- Freeze order commercial terms once a payment intent exists and allow only explicit state transitions.
create or replace function public.cashup_financial_guard_order_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.owner_user_id, new.seller_user_id, new.amount_minor, new.currency, new.idempotency_key)
     is distinct from
     (old.owner_user_id, old.seller_user_id, old.amount_minor, old.currency, old.idempotency_key)
     and exists (select 1 from public.cashup_financial_payment_intents p where p.order_id = old.id) then
    raise exception 'Order owner, seller, amount, currency and idempotency key are immutable after payment intent creation';
  end if;
  if new.status <> old.status and not (
    (old.status = 'draft' and new.status in ('awaiting_payment','cancelled')) or
    (old.status = 'awaiting_payment' and new.status in ('paid','cancelled','refund_pending','disputed')) or
    (old.status = 'paid' and new.status in ('fulfilment_pending','refund_pending','partially_refunded','refunded','disputed')) or
    (old.status = 'fulfilment_pending' and new.status in ('fulfilled','refund_pending','disputed')) or
    (old.status = 'fulfilled' and new.status in ('refund_pending','partially_refunded','refunded','disputed')) or
    (old.status = 'refund_pending' and new.status in ('partially_refunded','refunded','disputed')) or
    (old.status = 'partially_refunded' and new.status in ('partially_refunded','refunded','disputed')) or
    (old.status = 'disputed' and new.status in ('refund_pending','partially_refunded','refunded'))
  ) then
    raise exception 'Invalid financial order status transition: % -> %', old.status, new.status;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_order_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_order_update_guard on public.cashup_financial_orders;
create trigger cashup_financial_order_update_guard
before update on public.cashup_financial_orders
for each row execute function public.cashup_financial_guard_order_update();

create or replace function public.cashup_financial_guard_payment_intent_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.order_id, new.owner_user_id, new.provider, new.amount_minor, new.currency, new.idempotency_key)
     is distinct from
     (old.order_id, old.owner_user_id, old.provider, old.amount_minor, old.currency, old.idempotency_key) then
    raise exception 'Payment intent commercial identity is immutable';
  end if;
  if new.status <> old.status and not (
    (old.status = 'created' and new.status in ('requires_action','processing','failed','cancelled','expired')) or
    (old.status = 'requires_action' and new.status in ('processing','failed','cancelled','expired')) or
    (old.status = 'processing' and new.status in ('succeeded','failed','cancelled')) or
    (old.status = 'succeeded' and new.status in ('partially_refunded','refunded'))
  ) then
    raise exception 'Invalid payment intent status transition: % -> %', old.status, new.status;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_payment_intent_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_payment_intent_update_guard on public.cashup_financial_payment_intents;
create trigger cashup_financial_payment_intent_update_guard
before update on public.cashup_financial_payment_intents
for each row execute function public.cashup_financial_guard_payment_intent_update();


-- A journal must belong to an active wallet with matching owner and currency.
create or replace function public.cashup_financial_validate_journal_wallet()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_currency char(3);
  v_status text;
begin
  select w.owner_user_id, w.currency, w.account_status
    into v_owner, v_currency, v_status
  from public.cashup_financial_wallet_accounts w
  where w.id = new.wallet_account_id
  for update;
  if not found or v_owner <> new.owner_user_id or v_currency <> new.currency then
    raise exception 'Journal owner and currency must match its wallet';
  end if;
  if v_status <> 'active' then
    raise exception 'Wallet must be active before creating a journal';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_validate_journal_wallet() from public, anon, authenticated;

drop trigger if exists cashup_financial_journal_wallet_guard on public.cashup_financial_journals;
create trigger cashup_financial_journal_wallet_guard
before insert on public.cashup_financial_journals
for each row execute function public.cashup_financial_validate_journal_wallet();

create or replace function public.cashup_financial_guard_journal_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.wallet_account_id, new.owner_user_id, new.currency, new.source_type, new.source_id, new.idempotency_key)
     is distinct from
     (old.wallet_account_id, old.owner_user_id, old.currency, old.source_type, old.source_id, old.idempotency_key) then
    raise exception 'Journal identity is immutable';
  end if;
  if old.status = 'posted' then
    raise exception 'Posted journals are immutable; create a separate reversal journal';
  end if;
  if old.status = 'reversed' and new.status <> old.status then
    raise exception 'Reversed journals are terminal';
  end if;
  if old.status = 'pending' and new.status not in ('pending','posted') then
    raise exception 'Invalid journal status transition';
  end if;
  if new.status = 'posted' and new.posted_at is null then
    raise exception 'Posted journal requires posted_at';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_journal_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_journal_update_guard on public.cashup_financial_journals;
create trigger cashup_financial_journal_update_guard
before update on public.cashup_financial_journals
for each row execute function public.cashup_financial_guard_journal_update();

-- Validate a journal at the exact moment it is posted.
create or replace function public.cashup_financial_assert_balanced_journal()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_count bigint;
  v_currency_count bigint;
  v_debits numeric;
  v_credits numeric;
begin
  if new.status <> 'posted' or old.status = 'posted' then return new; end if;
  select count(*), count(distinct e.currency),
         coalesce(sum(e.amount_minor) filter (where e.entry_side = 'debit'),0),
         coalesce(sum(e.amount_minor) filter (where e.entry_side = 'credit'),0)
    into v_count, v_currency_count, v_debits, v_credits
  from public.cashup_financial_entries e where e.journal_id = new.id;
  if v_count < 2 or v_currency_count <> 1 or v_debits <> v_credits then
    raise exception 'Journal % cannot be posted: entries must balance in one currency', new.id;
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_assert_balanced_journal() from public, anon, authenticated;

create or replace function public.cashup_financial_check_entry_owner_currency()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_currency char(3);
  v_status text;
begin
  select j.owner_user_id, j.currency, j.status into v_owner, v_currency, v_status
  from public.cashup_financial_journals j where j.id = new.journal_id for update;
  if not found or v_owner <> new.owner_user_id or v_currency <> new.currency then
    raise exception 'Ledger entry owner and currency must match its journal';
  end if;
  if v_status <> 'pending' then raise exception 'Entries may only be added to pending journals'; end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_check_entry_owner_currency() from public, anon, authenticated;

drop trigger if exists cashup_financial_entry_owner_currency on public.cashup_financial_entries;
create trigger cashup_financial_entry_owner_currency
before insert on public.cashup_financial_entries
for each row execute function public.cashup_financial_check_entry_owner_currency();

drop trigger if exists cashup_financial_journal_balance_check on public.cashup_financial_journals;
create trigger cashup_financial_journal_balance_check
before update of status on public.cashup_financial_journals
for each row execute function public.cashup_financial_assert_balanced_journal();

drop trigger if exists cashup_financial_entries_no_update on public.cashup_financial_entries;
create trigger cashup_financial_entries_no_update
before update or delete on public.cashup_financial_entries
for each row execute function public.cashup_financial_reject_mutation();

drop trigger if exists cashup_financial_journals_no_delete on public.cashup_financial_journals;
create trigger cashup_financial_journals_no_delete
before delete on public.cashup_financial_journals
for each row execute function public.cashup_financial_reject_mutation();

alter table public.cashup_financial_orders enable row level security;
alter table public.cashup_financial_payment_intents enable row level security;
alter table public.cashup_financial_provider_events enable row level security;
alter table public.cashup_financial_wallet_accounts enable row level security;
alter table public.cashup_financial_journals enable row level security;
alter table public.cashup_financial_entries enable row level security;
alter table public.cashup_financial_partner_funding enable row level security;

drop policy if exists "Owners read own financial orders" on public.cashup_financial_orders;
create policy "Owners read own financial orders"
on public.cashup_financial_orders for select to authenticated
using ((select auth.uid()) = owner_user_id or (select auth.uid()) = seller_user_id);

drop policy if exists "Owners read own payment intents" on public.cashup_financial_payment_intents;
create policy "Owners read own payment intents"
on public.cashup_financial_payment_intents for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own wallet accounts" on public.cashup_financial_wallet_accounts;
create policy "Owners read own wallet accounts"
on public.cashup_financial_wallet_accounts for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own journals" on public.cashup_financial_journals;
create policy "Owners read own journals"
on public.cashup_financial_journals for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own entries" on public.cashup_financial_entries;
create policy "Owners read own entries"
on public.cashup_financial_entries for select to authenticated
using ((select auth.uid()) = owner_user_id);

revoke all on public.cashup_financial_orders from anon, authenticated;
revoke all on public.cashup_financial_payment_intents from anon, authenticated;
revoke all on public.cashup_financial_provider_events from anon, authenticated;
revoke all on public.cashup_financial_wallet_accounts from anon, authenticated;
revoke all on public.cashup_financial_journals from anon, authenticated;
revoke all on public.cashup_financial_entries from anon, authenticated;
revoke all on public.cashup_financial_partner_funding from anon, authenticated;

grant select on public.cashup_financial_orders to authenticated;
grant select on public.cashup_financial_payment_intents to authenticated;
grant select on public.cashup_financial_wallet_accounts to authenticated;
grant select on public.cashup_financial_journals to authenticated;
grant select on public.cashup_financial_entries to authenticated;

comment on table public.cashup_financial_orders is 'Schema foundation only; no live checkout or fulfilment.';
comment on table public.cashup_financial_wallet_accounts is 'Disabled-by-default ledger accounts; not a stored-value wallet.';
comment on table public.cashup_financial_provider_events is 'Server-only idempotent provider event inbox; no provider connected.';
comment on table public.cashup_financial_partner_funding is 'Server-only partner funding reconciliation; no partner funds recognized until verified.';

     or p_idempotency_key is null or length(p_idempotency_key) not between 8 and 200
     or p_metadata is null or jsonb_typeof(p_metadata) <> 'object' then
    raise exception 'Invalid order input';
  end if;
  insert into public.cashup_financial_orders(owner_user_id,seller_user_id,amount_minor,currency,idempotency_key,metadata)
  values(p_owner_user_id,p_seller_user_id,p_amount_minor,p_currency,p_idempotency_key,p_metadata)
  on conflict (owner_user_id,idempotency_key) do nothing;
  v_inserted := found;

  select * into v_order from public.cashup_financial_orders
  where owner_user_id=p_owner_user_id and idempotency_key=p_idempotency_key
  for update;
  if v_order.seller_user_id is distinct from p_seller_user_id
     or v_order.amount_minor <> p_amount_minor
     or v_order.currency <> p_currency
     or v_order.metadata <> p_metadata then
    raise exception 'Idempotency key already used with different order details';
  end if;
  return jsonb_build_object('order_id',v_order.id,'status',v_order.status,'idempotent_replay',not v_inserted);
end;
$$;
revoke all on function public.cashup_financial_create_order(uuid,uuid,bigint,char,text,jsonb) from public, anon, authenticated;
grant execute on function public.cashup_financial_create_order(uuid,uuid,bigint,char,text,jsonb) to service_role;

-- Posted accounting records are append-only. Corrections must use reversals.
create or replace function public.cashup_financial_reject_mutation()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  raise exception 'Financial ledger records are append-only; create a reversal instead';
end;
$$;
revoke all on function public.cashup_financial_reject_mutation() from public, anon, authenticated;



-- A payment intent must exactly match its immutable server-created order snapshot.
create or replace function public.cashup_financial_validate_payment_intent()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_amount bigint;
  v_currency char(3);
  v_status text;
begin
  select o.owner_user_id, o.amount_minor, o.currency, o.status
    into v_owner, v_amount, v_currency, v_status
  from public.cashup_financial_orders o
  where o.id = new.order_id
  for update;
  if not found or v_owner <> new.owner_user_id
     or v_amount <> new.amount_minor or v_currency <> new.currency then
    raise exception 'Payment intent must match its order owner, amount and currency';
  end if;
  if v_status not in ('draft','awaiting_payment') then
    raise exception 'Payment intent cannot be created for an order in its current state';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_validate_payment_intent() from public, anon, authenticated;

drop trigger if exists cashup_financial_payment_intent_order_guard on public.cashup_financial_payment_intents;
create trigger cashup_financial_payment_intent_order_guard
before insert on public.cashup_financial_payment_intents
for each row execute function public.cashup_financial_validate_payment_intent();


-- Freeze order commercial terms once a payment intent exists and allow only explicit state transitions.
create or replace function public.cashup_financial_guard_order_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.owner_user_id, new.seller_user_id, new.amount_minor, new.currency, new.idempotency_key)
     is distinct from
     (old.owner_user_id, old.seller_user_id, old.amount_minor, old.currency, old.idempotency_key)
     and exists (select 1 from public.cashup_financial_payment_intents p where p.order_id = old.id) then
    raise exception 'Order owner, seller, amount, currency and idempotency key are immutable after payment intent creation';
  end if;
  if new.status <> old.status and not (
    (old.status = 'draft' and new.status in ('awaiting_payment','cancelled')) or
    (old.status = 'awaiting_payment' and new.status in ('paid','cancelled','refund_pending','disputed')) or
    (old.status = 'paid' and new.status in ('fulfilment_pending','refund_pending','partially_refunded','refunded','disputed')) or
    (old.status = 'fulfilment_pending' and new.status in ('fulfilled','refund_pending','disputed')) or
    (old.status = 'fulfilled' and new.status in ('refund_pending','partially_refunded','refunded','disputed')) or
    (old.status = 'refund_pending' and new.status in ('partially_refunded','refunded','disputed')) or
    (old.status = 'partially_refunded' and new.status in ('partially_refunded','refunded','disputed')) or
    (old.status = 'disputed' and new.status in ('refund_pending','partially_refunded','refunded'))
  ) then
    raise exception 'Invalid financial order status transition: % -> %', old.status, new.status;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_order_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_order_update_guard on public.cashup_financial_orders;
create trigger cashup_financial_order_update_guard
before update on public.cashup_financial_orders
for each row execute function public.cashup_financial_guard_order_update();

create or replace function public.cashup_financial_guard_payment_intent_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.order_id, new.owner_user_id, new.provider, new.amount_minor, new.currency, new.idempotency_key)
     is distinct from
     (old.order_id, old.owner_user_id, old.provider, old.amount_minor, old.currency, old.idempotency_key) then
    raise exception 'Payment intent commercial identity is immutable';
  end if;
  if new.status <> old.status and not (
    (old.status = 'created' and new.status in ('requires_action','processing','failed','cancelled','expired')) or
    (old.status = 'requires_action' and new.status in ('processing','failed','cancelled','expired')) or
    (old.status = 'processing' and new.status in ('succeeded','failed','cancelled')) or
    (old.status = 'succeeded' and new.status in ('partially_refunded','refunded'))
  ) then
    raise exception 'Invalid payment intent status transition: % -> %', old.status, new.status;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_payment_intent_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_payment_intent_update_guard on public.cashup_financial_payment_intents;
create trigger cashup_financial_payment_intent_update_guard
before update on public.cashup_financial_payment_intents
for each row execute function public.cashup_financial_guard_payment_intent_update();


-- A journal must belong to an active wallet with matching owner and currency.
create or replace function public.cashup_financial_validate_journal_wallet()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_currency char(3);
  v_status text;
begin
  select w.owner_user_id, w.currency, w.account_status
    into v_owner, v_currency, v_status
  from public.cashup_financial_wallet_accounts w
  where w.id = new.wallet_account_id
  for update;
  if not found or v_owner <> new.owner_user_id or v_currency <> new.currency then
    raise exception 'Journal owner and currency must match its wallet';
  end if;
  if v_status <> 'active' then
    raise exception 'Wallet must be active before creating a journal';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_validate_journal_wallet() from public, anon, authenticated;

drop trigger if exists cashup_financial_journal_wallet_guard on public.cashup_financial_journals;
create trigger cashup_financial_journal_wallet_guard
before insert on public.cashup_financial_journals
for each row execute function public.cashup_financial_validate_journal_wallet();

create or replace function public.cashup_financial_guard_journal_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.wallet_account_id, new.owner_user_id, new.currency, new.source_type, new.source_id, new.idempotency_key)
     is distinct from
     (old.wallet_account_id, old.owner_user_id, old.currency, old.source_type, old.source_id, old.idempotency_key) then
    raise exception 'Journal identity is immutable';
  end if;
  if old.status = 'posted' then
    raise exception 'Posted journals are immutable; create a separate reversal journal';
  end if;
  if old.status = 'reversed' and new.status <> old.status then
    raise exception 'Reversed journals are terminal';
  end if;
  if old.status = 'pending' and new.status not in ('pending','posted') then
    raise exception 'Invalid journal status transition';
  end if;
  if new.status = 'posted' and new.posted_at is null then
    raise exception 'Posted journal requires posted_at';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_journal_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_journal_update_guard on public.cashup_financial_journals;
create trigger cashup_financial_journal_update_guard
before update on public.cashup_financial_journals
for each row execute function public.cashup_financial_guard_journal_update();

-- Validate a journal at the exact moment it is posted.
create or replace function public.cashup_financial_assert_balanced_journal()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_count bigint;
  v_currency_count bigint;
  v_debits numeric;
  v_credits numeric;
begin
  if new.status <> 'posted' or old.status = 'posted' then return new; end if;
  select count(*), count(distinct e.currency),
         coalesce(sum(e.amount_minor) filter (where e.entry_side = 'debit'),0),
         coalesce(sum(e.amount_minor) filter (where e.entry_side = 'credit'),0)
    into v_count, v_currency_count, v_debits, v_credits
  from public.cashup_financial_entries e where e.journal_id = new.id;
  if v_count < 2 or v_currency_count <> 1 or v_debits <> v_credits then
    raise exception 'Journal % cannot be posted: entries must balance in one currency', new.id;
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_assert_balanced_journal() from public, anon, authenticated;

create or replace function public.cashup_financial_check_entry_owner_currency()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_currency char(3);
  v_status text;
begin
  select j.owner_user_id, j.currency, j.status into v_owner, v_currency, v_status
  from public.cashup_financial_journals j where j.id = new.journal_id for update;
  if not found or v_owner <> new.owner_user_id or v_currency <> new.currency then
    raise exception 'Ledger entry owner and currency must match its journal';
  end if;
  if v_status <> 'pending' then raise exception 'Entries may only be added to pending journals'; end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_check_entry_owner_currency() from public, anon, authenticated;

drop trigger if exists cashup_financial_entry_owner_currency on public.cashup_financial_entries;
create trigger cashup_financial_entry_owner_currency
before insert on public.cashup_financial_entries
for each row execute function public.cashup_financial_check_entry_owner_currency();

drop trigger if exists cashup_financial_journal_balance_check on public.cashup_financial_journals;
create trigger cashup_financial_journal_balance_check
before update of status on public.cashup_financial_journals
for each row execute function public.cashup_financial_assert_balanced_journal();

drop trigger if exists cashup_financial_entries_no_update on public.cashup_financial_entries;
create trigger cashup_financial_entries_no_update
before update or delete on public.cashup_financial_entries
for each row execute function public.cashup_financial_reject_mutation();

drop trigger if exists cashup_financial_journals_no_delete on public.cashup_financial_journals;
create trigger cashup_financial_journals_no_delete
before delete on public.cashup_financial_journals
for each row execute function public.cashup_financial_reject_mutation();

alter table public.cashup_financial_orders enable row level security;
alter table public.cashup_financial_payment_intents enable row level security;
alter table public.cashup_financial_provider_events enable row level security;
alter table public.cashup_financial_wallet_accounts enable row level security;
alter table public.cashup_financial_journals enable row level security;
alter table public.cashup_financial_entries enable row level security;
alter table public.cashup_financial_partner_funding enable row level security;

drop policy if exists "Owners read own financial orders" on public.cashup_financial_orders;
create policy "Owners read own financial orders"
on public.cashup_financial_orders for select to authenticated
using ((select auth.uid()) = owner_user_id or (select auth.uid()) = seller_user_id);

drop policy if exists "Owners read own payment intents" on public.cashup_financial_payment_intents;
create policy "Owners read own payment intents"
on public.cashup_financial_payment_intents for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own wallet accounts" on public.cashup_financial_wallet_accounts;
create policy "Owners read own wallet accounts"
on public.cashup_financial_wallet_accounts for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own journals" on public.cashup_financial_journals;
create policy "Owners read own journals"
on public.cashup_financial_journals for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own entries" on public.cashup_financial_entries;
create policy "Owners read own entries"
on public.cashup_financial_entries for select to authenticated
using ((select auth.uid()) = owner_user_id);

revoke all on public.cashup_financial_orders from anon, authenticated;
revoke all on public.cashup_financial_payment_intents from anon, authenticated;
revoke all on public.cashup_financial_provider_events from anon, authenticated;
revoke all on public.cashup_financial_wallet_accounts from anon, authenticated;
revoke all on public.cashup_financial_journals from anon, authenticated;
revoke all on public.cashup_financial_entries from anon, authenticated;
revoke all on public.cashup_financial_partner_funding from anon, authenticated;

grant select on public.cashup_financial_orders to authenticated;
grant select on public.cashup_financial_payment_intents to authenticated;
grant select on public.cashup_financial_wallet_accounts to authenticated;
grant select on public.cashup_financial_journals to authenticated;
grant select on public.cashup_financial_entries to authenticated;

comment on table public.cashup_financial_orders is 'Schema foundation only; no live checkout or fulfilment.';
comment on table public.cashup_financial_wallet_accounts is 'Disabled-by-default ledger accounts; not a stored-value wallet.';
comment on table public.cashup_financial_provider_events is 'Server-only idempotent provider event inbox; no provider connected.';
comment on table public.cashup_financial_partner_funding is 'Server-only partner funding reconciliation; no partner funds recognized until verified.';

grant all on public.cashup_financial_orders, public.cashup_financial_payment_intents,
  public.cashup_financial_provider_events, public.cashup_financial_refunds, public.cashup_financial_wallet_accounts,
  public.cashup_financial_journals, public.cashup_financial_entries,
  public.cashup_financial_partner_funding to service_role;

     or p_idempotency_key is null or length(p_idempotency_key) not between 8 and 200 then
    raise exception 'Invalid confirmed refund input';
  end if;

  select * into v_payment
  from public.cashup_financial_payment_intents
  where id=p_payment_intent_id
  for update;
  if not found then raise exception 'Payment intent not found'; end if;

  select * into v_order
  from public.cashup_financial_orders
  where id=v_payment.order_id
  for update;
  if not found then raise exception 'Order not found'; end if;

  insert into public.cashup_financial_refunds(
    payment_intent_id,order_id,owner_user_id,provider,provider_refund_id,
    amount_minor,currency,idempotency_key
  )
  values(
    v_payment.id,v_order.id,v_payment.owner_user_id,v_payment.provider,p_provider_refund_id,
    p_amount_minor,p_currency,p_idempotency_key
  )
  on conflict (owner_user_id,idempotency_key) do nothing;
  v_inserted := found;

  select * into v_refund from public.cashup_financial_refunds
  where owner_user_id=v_payment.owner_user_id and idempotency_key=p_idempotency_key;
  if not found then raise exception 'Refund idempotency record unavailable'; end if;
  if v_refund.payment_intent_id <> v_payment.id
     or v_refund.provider_refund_id <> p_provider_refund_id
     or v_refund.amount_minor <> p_amount_minor
     or v_refund.currency <> p_currency then
    raise exception 'Refund idempotency key already used with different details';
  end if;
  if not v_inserted then
    return jsonb_build_object('refund_id',v_refund.id,'idempotent_replay',true);
  end if;

  if v_payment.status not in ('succeeded','partially_refunded')
     or v_order.status not in ('paid','fulfilment_pending','fulfilled','refund_pending','partially_refunded','disputed') then
    raise exception 'Only captured payments can be refunded';
  end if;
  if v_payment.currency <> p_currency or v_order.currency <> p_currency
     or v_payment.amount_minor <> v_order.amount_minor then
    raise exception 'Refund currency or payment snapshot mismatch';
  end if;

  select coalesce(sum(amount_minor),0) into v_refunded
  from public.cashup_financial_refunds
  where payment_intent_id=v_payment.id;
  if v_refunded > v_payment.amount_minor then
    raise exception 'Cumulative refunds exceed captured payment amount';
  end if;

  update public.cashup_financial_payment_intents
  set status=case when v_refunded=v_payment.amount_minor then 'refunded' else 'partially_refunded' end
  where id=v_payment.id;
  update public.cashup_financial_orders
  set status=case when v_refunded=v_payment.amount_minor then 'refunded' else 'partially_refunded' end
  where id=v_order.id;

  return jsonb_build_object(
    'refund_id',v_refund.id,
    'idempotent_replay',false,
    'refunded_total_minor',v_refunded,
    'remaining_minor',v_payment.amount_minor-v_refunded,
    'payment_status',case when v_refunded=v_payment.amount_minor then 'refunded' else 'partially_refunded' end
  );
end;
$;
revoke all on function public.cashup_financial_record_confirmed_refund(uuid,text,bigint,char,text) from public, anon, authenticated;
grant execute on function public.cashup_financial_record_confirmed_refund(uuid,text,bigint,char,text) to service_role;

-- Posted accounting records are append-only. Corrections must use reversals.
create or replace function public.cashup_financial_reject_mutation()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  raise exception 'Financial ledger records are append-only; create a reversal instead';
end;
$$;
revoke all on function public.cashup_financial_reject_mutation() from public, anon, authenticated;



-- A payment intent must exactly match its immutable server-created order snapshot.
create or replace function public.cashup_financial_validate_payment_intent()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_amount bigint;
  v_currency char(3);
  v_status text;
begin
  select o.owner_user_id, o.amount_minor, o.currency, o.status
    into v_owner, v_amount, v_currency, v_status
  from public.cashup_financial_orders o
  where o.id = new.order_id
  for update;
  if not found or v_owner <> new.owner_user_id
     or v_amount <> new.amount_minor or v_currency <> new.currency then
    raise exception 'Payment intent must match its order owner, amount and currency';
  end if;
  if v_status not in ('draft','awaiting_payment') then
    raise exception 'Payment intent cannot be created for an order in its current state';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_validate_payment_intent() from public, anon, authenticated;

drop trigger if exists cashup_financial_payment_intent_order_guard on public.cashup_financial_payment_intents;
create trigger cashup_financial_payment_intent_order_guard
before insert on public.cashup_financial_payment_intents
for each row execute function public.cashup_financial_validate_payment_intent();


-- Freeze order commercial terms once a payment intent exists and allow only explicit state transitions.
create or replace function public.cashup_financial_guard_order_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.owner_user_id, new.seller_user_id, new.amount_minor, new.currency, new.idempotency_key)
     is distinct from
     (old.owner_user_id, old.seller_user_id, old.amount_minor, old.currency, old.idempotency_key)
     and exists (select 1 from public.cashup_financial_payment_intents p where p.order_id = old.id) then
    raise exception 'Order owner, seller, amount, currency and idempotency key are immutable after payment intent creation';
  end if;
  if new.status <> old.status and not (
    (old.status = 'draft' and new.status in ('awaiting_payment','cancelled')) or
    (old.status = 'awaiting_payment' and new.status in ('paid','cancelled','refund_pending','disputed')) or
    (old.status = 'paid' and new.status in ('fulfilment_pending','refund_pending','partially_refunded','refunded','disputed')) or
    (old.status = 'fulfilment_pending' and new.status in ('fulfilled','refund_pending','disputed')) or
    (old.status = 'fulfilled' and new.status in ('refund_pending','partially_refunded','refunded','disputed')) or
    (old.status = 'refund_pending' and new.status in ('partially_refunded','refunded','disputed')) or
    (old.status = 'partially_refunded' and new.status in ('partially_refunded','refunded','disputed')) or
    (old.status = 'disputed' and new.status in ('refund_pending','partially_refunded','refunded'))
  ) then
    raise exception 'Invalid financial order status transition: % -> %', old.status, new.status;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_order_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_order_update_guard on public.cashup_financial_orders;
create trigger cashup_financial_order_update_guard
before update on public.cashup_financial_orders
for each row execute function public.cashup_financial_guard_order_update();

create or replace function public.cashup_financial_guard_payment_intent_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.order_id, new.owner_user_id, new.provider, new.amount_minor, new.currency, new.idempotency_key)
     is distinct from
     (old.order_id, old.owner_user_id, old.provider, old.amount_minor, old.currency, old.idempotency_key) then
    raise exception 'Payment intent commercial identity is immutable';
  end if;
  if new.status <> old.status and not (
    (old.status = 'created' and new.status in ('requires_action','processing','failed','cancelled','expired')) or
    (old.status = 'requires_action' and new.status in ('processing','failed','cancelled','expired')) or
    (old.status = 'processing' and new.status in ('succeeded','failed','cancelled')) or
    (old.status = 'succeeded' and new.status in ('partially_refunded','refunded'))
  ) then
    raise exception 'Invalid payment intent status transition: % -> %', old.status, new.status;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_payment_intent_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_payment_intent_update_guard on public.cashup_financial_payment_intents;
create trigger cashup_financial_payment_intent_update_guard
before update on public.cashup_financial_payment_intents
for each row execute function public.cashup_financial_guard_payment_intent_update();


-- A journal must belong to an active wallet with matching owner and currency.
create or replace function public.cashup_financial_validate_journal_wallet()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_currency char(3);
  v_status text;
begin
  select w.owner_user_id, w.currency, w.account_status
    into v_owner, v_currency, v_status
  from public.cashup_financial_wallet_accounts w
  where w.id = new.wallet_account_id
  for update;
  if not found or v_owner <> new.owner_user_id or v_currency <> new.currency then
    raise exception 'Journal owner and currency must match its wallet';
  end if;
  if v_status <> 'active' then
    raise exception 'Wallet must be active before creating a journal';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_validate_journal_wallet() from public, anon, authenticated;

drop trigger if exists cashup_financial_journal_wallet_guard on public.cashup_financial_journals;
create trigger cashup_financial_journal_wallet_guard
before insert on public.cashup_financial_journals
for each row execute function public.cashup_financial_validate_journal_wallet();

create or replace function public.cashup_financial_guard_journal_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.wallet_account_id, new.owner_user_id, new.currency, new.source_type, new.source_id, new.idempotency_key)
     is distinct from
     (old.wallet_account_id, old.owner_user_id, old.currency, old.source_type, old.source_id, old.idempotency_key) then
    raise exception 'Journal identity is immutable';
  end if;
  if old.status = 'posted' then
    raise exception 'Posted journals are immutable; create a separate reversal journal';
  end if;
  if old.status = 'reversed' and new.status <> old.status then
    raise exception 'Reversed journals are terminal';
  end if;
  if old.status = 'pending' and new.status not in ('pending','posted') then
    raise exception 'Invalid journal status transition';
  end if;
  if new.status = 'posted' and new.posted_at is null then
    raise exception 'Posted journal requires posted_at';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_journal_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_journal_update_guard on public.cashup_financial_journals;
create trigger cashup_financial_journal_update_guard
before update on public.cashup_financial_journals
for each row execute function public.cashup_financial_guard_journal_update();

-- Validate a journal at the exact moment it is posted.
create or replace function public.cashup_financial_assert_balanced_journal()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_count bigint;
  v_currency_count bigint;
  v_debits numeric;
  v_credits numeric;
begin
  if new.status <> 'posted' or old.status = 'posted' then return new; end if;
  select count(*), count(distinct e.currency),
         coalesce(sum(e.amount_minor) filter (where e.entry_side = 'debit'),0),
         coalesce(sum(e.amount_minor) filter (where e.entry_side = 'credit'),0)
    into v_count, v_currency_count, v_debits, v_credits
  from public.cashup_financial_entries e where e.journal_id = new.id;
  if v_count < 2 or v_currency_count <> 1 or v_debits <> v_credits then
    raise exception 'Journal % cannot be posted: entries must balance in one currency', new.id;
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_assert_balanced_journal() from public, anon, authenticated;

create or replace function public.cashup_financial_check_entry_owner_currency()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_currency char(3);
  v_status text;
begin
  select j.owner_user_id, j.currency, j.status into v_owner, v_currency, v_status
  from public.cashup_financial_journals j where j.id = new.journal_id for update;
  if not found or v_owner <> new.owner_user_id or v_currency <> new.currency then
    raise exception 'Ledger entry owner and currency must match its journal';
  end if;
  if v_status <> 'pending' then raise exception 'Entries may only be added to pending journals'; end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_check_entry_owner_currency() from public, anon, authenticated;

drop trigger if exists cashup_financial_entry_owner_currency on public.cashup_financial_entries;
create trigger cashup_financial_entry_owner_currency
before insert on public.cashup_financial_entries
for each row execute function public.cashup_financial_check_entry_owner_currency();

drop trigger if exists cashup_financial_journal_balance_check on public.cashup_financial_journals;
create trigger cashup_financial_journal_balance_check
before update of status on public.cashup_financial_journals
for each row execute function public.cashup_financial_assert_balanced_journal();

drop trigger if exists cashup_financial_entries_no_update on public.cashup_financial_entries;
create trigger cashup_financial_entries_no_update
before update or delete on public.cashup_financial_entries
for each row execute function public.cashup_financial_reject_mutation();

drop trigger if exists cashup_financial_journals_no_delete on public.cashup_financial_journals;
create trigger cashup_financial_journals_no_delete
before delete on public.cashup_financial_journals
for each row execute function public.cashup_financial_reject_mutation();

alter table public.cashup_financial_orders enable row level security;
alter table public.cashup_financial_payment_intents enable row level security;
alter table public.cashup_financial_provider_events enable row level security;
alter table public.cashup_financial_wallet_accounts enable row level security;
alter table public.cashup_financial_journals enable row level security;
alter table public.cashup_financial_entries enable row level security;
alter table public.cashup_financial_partner_funding enable row level security;

drop policy if exists "Owners read own financial orders" on public.cashup_financial_orders;
create policy "Owners read own financial orders"
on public.cashup_financial_orders for select to authenticated
using ((select auth.uid()) = owner_user_id or (select auth.uid()) = seller_user_id);

drop policy if exists "Owners read own payment intents" on public.cashup_financial_payment_intents;
create policy "Owners read own payment intents"
on public.cashup_financial_payment_intents for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own wallet accounts" on public.cashup_financial_wallet_accounts;
create policy "Owners read own wallet accounts"
on public.cashup_financial_wallet_accounts for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own journals" on public.cashup_financial_journals;
create policy "Owners read own journals"
on public.cashup_financial_journals for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own entries" on public.cashup_financial_entries;
create policy "Owners read own entries"
on public.cashup_financial_entries for select to authenticated
using ((select auth.uid()) = owner_user_id);

revoke all on public.cashup_financial_orders from anon, authenticated;
revoke all on public.cashup_financial_payment_intents from anon, authenticated;
revoke all on public.cashup_financial_provider_events from anon, authenticated;
revoke all on public.cashup_financial_wallet_accounts from anon, authenticated;
revoke all on public.cashup_financial_journals from anon, authenticated;
revoke all on public.cashup_financial_entries from anon, authenticated;
revoke all on public.cashup_financial_partner_funding from anon, authenticated;

grant select on public.cashup_financial_orders to authenticated;
grant select on public.cashup_financial_payment_intents to authenticated;
grant select on public.cashup_financial_wallet_accounts to authenticated;
grant select on public.cashup_financial_journals to authenticated;
grant select on public.cashup_financial_entries to authenticated;

comment on table public.cashup_financial_orders is 'Schema foundation only; no live checkout or fulfilment.';
comment on table public.cashup_financial_wallet_accounts is 'Disabled-by-default ledger accounts; not a stored-value wallet.';
comment on table public.cashup_financial_provider_events is 'Server-only idempotent provider event inbox; no provider connected.';
comment on table public.cashup_financial_partner_funding is 'Server-only partner funding reconciliation; no partner funds recognized until verified.';

grant all on public.cashup_financial_orders, public.cashup_financial_payment_intents,
  public.cashup_financial_provider_events, public.cashup_financial_wallet_accounts,
  public.cashup_financial_journals, public.cashup_financial_entries,
  public.cashup_financial_partner_funding to service_role;
),
  idempotency_key text not null check (length(idempotency_key) between 8 and 200),
  created_at timestamptz not null default now(),
  unique (provider, provider_refund_id),
  unique (owner_user_id, idempotency_key)
);
create index if not exists cashup_financial_refunds_order_idx
  on public.cashup_financial_refunds(order_id, created_at desc);

create table if not exists public.cashup_financial_provider_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  provider_event_id text not null,
  event_type text not null,
  payload_sha256 text not null check (payload_sha256 ~ '^[0-9a-f]{64}$'),
  signature_verified boolean not null default false,
  received_at timestamptz not null default now(),
  processed_at timestamptz,
  processing_status text not null default 'received'
    check (processing_status in ('received','verified','processed','rejected','failed')),
  unique (provider, provider_event_id)
);

create table if not exists public.cashup_financial_wallet_accounts (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null,
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  ledger_kind text not null check (ledger_kind in ('fiat','points','promotional_credit','partner_cashback')),
  account_status text not null default 'disabled'
    check (account_status in ('disabled','pending_review','active','frozen','closed')),
  created_at timestamptz not null default now(),
  unique (owner_user_id, currency, ledger_kind)
);

create table if not exists public.cashup_financial_journals (
  id uuid primary key default gen_random_uuid(),
  wallet_account_id uuid not null references public.cashup_financial_wallet_accounts(id) on delete restrict,
  owner_user_id uuid not null,
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  status text not null default 'pending' check (status in ('pending','posted','reversed')),
  source_type text not null,
  source_id text not null,
  idempotency_key text not null check (length(idempotency_key) between 8 and 200),
  created_at timestamptz not null default now(),
  posted_at timestamptz,
  unique (owner_user_id, idempotency_key)
);

create table if not exists public.cashup_financial_entries (
  id uuid primary key default gen_random_uuid(),
  journal_id uuid not null references public.cashup_financial_journals(id) on delete restrict,
  owner_user_id uuid not null,
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  entry_side text not null check (entry_side in ('debit','credit')),
  amount_minor bigint not null check (amount_minor > 0),
  created_at timestamptz not null default now()
);

create index if not exists cashup_financial_journals_owner_idx
  on public.cashup_financial_journals (owner_user_id, created_at desc);
create index if not exists cashup_financial_entries_journal_idx
  on public.cashup_financial_entries (journal_id, created_at);
create index if not exists cashup_financial_entries_owner_idx
  on public.cashup_financial_entries (owner_user_id, created_at desc);

create table if not exists public.cashup_financial_partner_funding (
  id uuid primary key default gen_random_uuid(),
  partner_id text not null,
  campaign_id text not null,
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  amount_minor bigint not null check (amount_minor > 0),
  reconciled_amount_minor bigint not null default 0
    check (reconciled_amount_minor >= 0 and reconciled_amount_minor <= amount_minor),
  funding_status text not null default 'pending'
    check (funding_status in ('pending','received','reconciled','held','reversed')),
  evidence_reference text,
  created_at timestamptz not null default now(),
  unique (partner_id, campaign_id, currency)
);


-- Server-only, idempotent draft order creation. Prices/tax/shipping must be computed upstream.
create or replace function public.cashup_financial_create_order(
  p_owner_user_id uuid,
  p_seller_user_id uuid,
  p_amount_minor bigint,
  p_currency char(3),
  p_idempotency_key text,
  p_metadata jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, public, auth, pg_temp
as $$
declare
  v_order public.cashup_financial_orders%rowtype;
  v_inserted boolean := false;
begin
  if coalesce(auth.role(),'') <> 'service_role' then
    raise exception 'Server role required';
  end if;
  if p_owner_user_id is null or p_amount_minor < 0
     or p_currency !~ '^[A-Z]{3}
create or replace function public.cashup_financial_reject_mutation()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  raise exception 'Financial ledger records are append-only; create a reversal instead';
end;
$$;
revoke all on function public.cashup_financial_reject_mutation() from public, anon, authenticated;



-- A payment intent must exactly match its immutable server-created order snapshot.
create or replace function public.cashup_financial_validate_payment_intent()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_amount bigint;
  v_currency char(3);
  v_status text;
begin
  select o.owner_user_id, o.amount_minor, o.currency, o.status
    into v_owner, v_amount, v_currency, v_status
  from public.cashup_financial_orders o
  where o.id = new.order_id
  for update;
  if not found or v_owner <> new.owner_user_id
     or v_amount <> new.amount_minor or v_currency <> new.currency then
    raise exception 'Payment intent must match its order owner, amount and currency';
  end if;
  if v_status not in ('draft','awaiting_payment') then
    raise exception 'Payment intent cannot be created for an order in its current state';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_validate_payment_intent() from public, anon, authenticated;

drop trigger if exists cashup_financial_payment_intent_order_guard on public.cashup_financial_payment_intents;
create trigger cashup_financial_payment_intent_order_guard
before insert on public.cashup_financial_payment_intents
for each row execute function public.cashup_financial_validate_payment_intent();


-- Freeze order commercial terms once a payment intent exists and allow only explicit state transitions.
create or replace function public.cashup_financial_guard_order_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.owner_user_id, new.seller_user_id, new.amount_minor, new.currency, new.idempotency_key)
     is distinct from
     (old.owner_user_id, old.seller_user_id, old.amount_minor, old.currency, old.idempotency_key)
     and exists (select 1 from public.cashup_financial_payment_intents p where p.order_id = old.id) then
    raise exception 'Order owner, seller, amount, currency and idempotency key are immutable after payment intent creation';
  end if;
  if new.status <> old.status and not (
    (old.status = 'draft' and new.status in ('awaiting_payment','cancelled')) or
    (old.status = 'awaiting_payment' and new.status in ('paid','cancelled','refund_pending','disputed')) or
    (old.status = 'paid' and new.status in ('fulfilment_pending','refund_pending','partially_refunded','refunded','disputed')) or
    (old.status = 'fulfilment_pending' and new.status in ('fulfilled','refund_pending','disputed')) or
    (old.status = 'fulfilled' and new.status in ('refund_pending','partially_refunded','refunded','disputed')) or
    (old.status = 'refund_pending' and new.status in ('partially_refunded','refunded','disputed')) or
    (old.status = 'partially_refunded' and new.status in ('partially_refunded','refunded','disputed')) or
    (old.status = 'disputed' and new.status in ('refund_pending','partially_refunded','refunded'))
  ) then
    raise exception 'Invalid financial order status transition: % -> %', old.status, new.status;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_order_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_order_update_guard on public.cashup_financial_orders;
create trigger cashup_financial_order_update_guard
before update on public.cashup_financial_orders
for each row execute function public.cashup_financial_guard_order_update();

create or replace function public.cashup_financial_guard_payment_intent_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.order_id, new.owner_user_id, new.provider, new.amount_minor, new.currency, new.idempotency_key)
     is distinct from
     (old.order_id, old.owner_user_id, old.provider, old.amount_minor, old.currency, old.idempotency_key) then
    raise exception 'Payment intent commercial identity is immutable';
  end if;
  if new.status <> old.status and not (
    (old.status = 'created' and new.status in ('requires_action','processing','failed','cancelled','expired')) or
    (old.status = 'requires_action' and new.status in ('processing','failed','cancelled','expired')) or
    (old.status = 'processing' and new.status in ('succeeded','failed','cancelled')) or
    (old.status = 'succeeded' and new.status in ('partially_refunded','refunded'))
  ) then
    raise exception 'Invalid payment intent status transition: % -> %', old.status, new.status;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_payment_intent_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_payment_intent_update_guard on public.cashup_financial_payment_intents;
create trigger cashup_financial_payment_intent_update_guard
before update on public.cashup_financial_payment_intents
for each row execute function public.cashup_financial_guard_payment_intent_update();


-- A journal must belong to an active wallet with matching owner and currency.
create or replace function public.cashup_financial_validate_journal_wallet()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_currency char(3);
  v_status text;
begin
  select w.owner_user_id, w.currency, w.account_status
    into v_owner, v_currency, v_status
  from public.cashup_financial_wallet_accounts w
  where w.id = new.wallet_account_id
  for update;
  if not found or v_owner <> new.owner_user_id or v_currency <> new.currency then
    raise exception 'Journal owner and currency must match its wallet';
  end if;
  if v_status <> 'active' then
    raise exception 'Wallet must be active before creating a journal';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_validate_journal_wallet() from public, anon, authenticated;

drop trigger if exists cashup_financial_journal_wallet_guard on public.cashup_financial_journals;
create trigger cashup_financial_journal_wallet_guard
before insert on public.cashup_financial_journals
for each row execute function public.cashup_financial_validate_journal_wallet();

create or replace function public.cashup_financial_guard_journal_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.wallet_account_id, new.owner_user_id, new.currency, new.source_type, new.source_id, new.idempotency_key)
     is distinct from
     (old.wallet_account_id, old.owner_user_id, old.currency, old.source_type, old.source_id, old.idempotency_key) then
    raise exception 'Journal identity is immutable';
  end if;
  if old.status = 'posted' then
    raise exception 'Posted journals are immutable; create a separate reversal journal';
  end if;
  if old.status = 'reversed' and new.status <> old.status then
    raise exception 'Reversed journals are terminal';
  end if;
  if old.status = 'pending' and new.status not in ('pending','posted') then
    raise exception 'Invalid journal status transition';
  end if;
  if new.status = 'posted' and new.posted_at is null then
    raise exception 'Posted journal requires posted_at';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_journal_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_journal_update_guard on public.cashup_financial_journals;
create trigger cashup_financial_journal_update_guard
before update on public.cashup_financial_journals
for each row execute function public.cashup_financial_guard_journal_update();

-- Validate a journal at the exact moment it is posted.
create or replace function public.cashup_financial_assert_balanced_journal()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_count bigint;
  v_currency_count bigint;
  v_debits numeric;
  v_credits numeric;
begin
  if new.status <> 'posted' or old.status = 'posted' then return new; end if;
  select count(*), count(distinct e.currency),
         coalesce(sum(e.amount_minor) filter (where e.entry_side = 'debit'),0),
         coalesce(sum(e.amount_minor) filter (where e.entry_side = 'credit'),0)
    into v_count, v_currency_count, v_debits, v_credits
  from public.cashup_financial_entries e where e.journal_id = new.id;
  if v_count < 2 or v_currency_count <> 1 or v_debits <> v_credits then
    raise exception 'Journal % cannot be posted: entries must balance in one currency', new.id;
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_assert_balanced_journal() from public, anon, authenticated;

create or replace function public.cashup_financial_check_entry_owner_currency()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_currency char(3);
  v_status text;
begin
  select j.owner_user_id, j.currency, j.status into v_owner, v_currency, v_status
  from public.cashup_financial_journals j where j.id = new.journal_id for update;
  if not found or v_owner <> new.owner_user_id or v_currency <> new.currency then
    raise exception 'Ledger entry owner and currency must match its journal';
  end if;
  if v_status <> 'pending' then raise exception 'Entries may only be added to pending journals'; end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_check_entry_owner_currency() from public, anon, authenticated;

drop trigger if exists cashup_financial_entry_owner_currency on public.cashup_financial_entries;
create trigger cashup_financial_entry_owner_currency
before insert on public.cashup_financial_entries
for each row execute function public.cashup_financial_check_entry_owner_currency();

drop trigger if exists cashup_financial_journal_balance_check on public.cashup_financial_journals;
create trigger cashup_financial_journal_balance_check
before update of status on public.cashup_financial_journals
for each row execute function public.cashup_financial_assert_balanced_journal();

drop trigger if exists cashup_financial_entries_no_update on public.cashup_financial_entries;
create trigger cashup_financial_entries_no_update
before update or delete on public.cashup_financial_entries
for each row execute function public.cashup_financial_reject_mutation();

drop trigger if exists cashup_financial_journals_no_delete on public.cashup_financial_journals;
create trigger cashup_financial_journals_no_delete
before delete on public.cashup_financial_journals
for each row execute function public.cashup_financial_reject_mutation();

alter table public.cashup_financial_orders enable row level security;
alter table public.cashup_financial_payment_intents enable row level security;
alter table public.cashup_financial_provider_events enable row level security;
alter table public.cashup_financial_wallet_accounts enable row level security;
alter table public.cashup_financial_journals enable row level security;
alter table public.cashup_financial_entries enable row level security;
alter table public.cashup_financial_partner_funding enable row level security;

drop policy if exists "Owners read own financial orders" on public.cashup_financial_orders;
create policy "Owners read own financial orders"
on public.cashup_financial_orders for select to authenticated
using ((select auth.uid()) = owner_user_id or (select auth.uid()) = seller_user_id);

drop policy if exists "Owners read own payment intents" on public.cashup_financial_payment_intents;
create policy "Owners read own payment intents"
on public.cashup_financial_payment_intents for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own wallet accounts" on public.cashup_financial_wallet_accounts;
create policy "Owners read own wallet accounts"
on public.cashup_financial_wallet_accounts for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own journals" on public.cashup_financial_journals;
create policy "Owners read own journals"
on public.cashup_financial_journals for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own entries" on public.cashup_financial_entries;
create policy "Owners read own entries"
on public.cashup_financial_entries for select to authenticated
using ((select auth.uid()) = owner_user_id);

revoke all on public.cashup_financial_orders from anon, authenticated;
revoke all on public.cashup_financial_payment_intents from anon, authenticated;
revoke all on public.cashup_financial_provider_events from anon, authenticated;
revoke all on public.cashup_financial_wallet_accounts from anon, authenticated;
revoke all on public.cashup_financial_journals from anon, authenticated;
revoke all on public.cashup_financial_entries from anon, authenticated;
revoke all on public.cashup_financial_partner_funding from anon, authenticated;

grant select on public.cashup_financial_orders to authenticated;
grant select on public.cashup_financial_payment_intents to authenticated;
grant select on public.cashup_financial_wallet_accounts to authenticated;
grant select on public.cashup_financial_journals to authenticated;
grant select on public.cashup_financial_entries to authenticated;

comment on table public.cashup_financial_orders is 'Schema foundation only; no live checkout or fulfilment.';
comment on table public.cashup_financial_wallet_accounts is 'Disabled-by-default ledger accounts; not a stored-value wallet.';
comment on table public.cashup_financial_provider_events is 'Server-only idempotent provider event inbox; no provider connected.';
comment on table public.cashup_financial_partner_funding is 'Server-only partner funding reconciliation; no partner funds recognized until verified.';

     or p_idempotency_key is null or length(p_idempotency_key) not between 8 and 200
     or p_metadata is null or jsonb_typeof(p_metadata) <> 'object' then
    raise exception 'Invalid order input';
  end if;
  insert into public.cashup_financial_orders(owner_user_id,seller_user_id,amount_minor,currency,idempotency_key,metadata)
  values(p_owner_user_id,p_seller_user_id,p_amount_minor,p_currency,p_idempotency_key,p_metadata)
  on conflict (owner_user_id,idempotency_key) do nothing;
  v_inserted := found;

  select * into v_order from public.cashup_financial_orders
  where owner_user_id=p_owner_user_id and idempotency_key=p_idempotency_key
  for update;
  if v_order.seller_user_id is distinct from p_seller_user_id
     or v_order.amount_minor <> p_amount_minor
     or v_order.currency <> p_currency
     or v_order.metadata <> p_metadata then
    raise exception 'Idempotency key already used with different order details';
  end if;
  return jsonb_build_object('order_id',v_order.id,'status',v_order.status,'idempotent_replay',not v_inserted);
end;
$$;
revoke all on function public.cashup_financial_create_order(uuid,uuid,bigint,char,text,jsonb) from public, anon, authenticated;
grant execute on function public.cashup_financial_create_order(uuid,uuid,bigint,char,text,jsonb) to service_role;

-- Posted accounting records are append-only. Corrections must use reversals.
create or replace function public.cashup_financial_reject_mutation()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  raise exception 'Financial ledger records are append-only; create a reversal instead';
end;
$$;
revoke all on function public.cashup_financial_reject_mutation() from public, anon, authenticated;



-- A payment intent must exactly match its immutable server-created order snapshot.
create or replace function public.cashup_financial_validate_payment_intent()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_amount bigint;
  v_currency char(3);
  v_status text;
begin
  select o.owner_user_id, o.amount_minor, o.currency, o.status
    into v_owner, v_amount, v_currency, v_status
  from public.cashup_financial_orders o
  where o.id = new.order_id
  for update;
  if not found or v_owner <> new.owner_user_id
     or v_amount <> new.amount_minor or v_currency <> new.currency then
    raise exception 'Payment intent must match its order owner, amount and currency';
  end if;
  if v_status not in ('draft','awaiting_payment') then
    raise exception 'Payment intent cannot be created for an order in its current state';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_validate_payment_intent() from public, anon, authenticated;

drop trigger if exists cashup_financial_payment_intent_order_guard on public.cashup_financial_payment_intents;
create trigger cashup_financial_payment_intent_order_guard
before insert on public.cashup_financial_payment_intents
for each row execute function public.cashup_financial_validate_payment_intent();


-- Freeze order commercial terms once a payment intent exists and allow only explicit state transitions.
create or replace function public.cashup_financial_guard_order_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.owner_user_id, new.seller_user_id, new.amount_minor, new.currency, new.idempotency_key)
     is distinct from
     (old.owner_user_id, old.seller_user_id, old.amount_minor, old.currency, old.idempotency_key)
     and exists (select 1 from public.cashup_financial_payment_intents p where p.order_id = old.id) then
    raise exception 'Order owner, seller, amount, currency and idempotency key are immutable after payment intent creation';
  end if;
  if new.status <> old.status and not (
    (old.status = 'draft' and new.status in ('awaiting_payment','cancelled')) or
    (old.status = 'awaiting_payment' and new.status in ('paid','cancelled','refund_pending','disputed')) or
    (old.status = 'paid' and new.status in ('fulfilment_pending','refund_pending','partially_refunded','refunded','disputed')) or
    (old.status = 'fulfilment_pending' and new.status in ('fulfilled','refund_pending','disputed')) or
    (old.status = 'fulfilled' and new.status in ('refund_pending','partially_refunded','refunded','disputed')) or
    (old.status = 'refund_pending' and new.status in ('partially_refunded','refunded','disputed')) or
    (old.status = 'partially_refunded' and new.status in ('partially_refunded','refunded','disputed')) or
    (old.status = 'disputed' and new.status in ('refund_pending','partially_refunded','refunded'))
  ) then
    raise exception 'Invalid financial order status transition: % -> %', old.status, new.status;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_order_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_order_update_guard on public.cashup_financial_orders;
create trigger cashup_financial_order_update_guard
before update on public.cashup_financial_orders
for each row execute function public.cashup_financial_guard_order_update();

create or replace function public.cashup_financial_guard_payment_intent_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.order_id, new.owner_user_id, new.provider, new.amount_minor, new.currency, new.idempotency_key)
     is distinct from
     (old.order_id, old.owner_user_id, old.provider, old.amount_minor, old.currency, old.idempotency_key) then
    raise exception 'Payment intent commercial identity is immutable';
  end if;
  if new.status <> old.status and not (
    (old.status = 'created' and new.status in ('requires_action','processing','failed','cancelled','expired')) or
    (old.status = 'requires_action' and new.status in ('processing','failed','cancelled','expired')) or
    (old.status = 'processing' and new.status in ('succeeded','failed','cancelled')) or
    (old.status = 'succeeded' and new.status in ('partially_refunded','refunded'))
  ) then
    raise exception 'Invalid payment intent status transition: % -> %', old.status, new.status;
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_payment_intent_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_payment_intent_update_guard on public.cashup_financial_payment_intents;
create trigger cashup_financial_payment_intent_update_guard
before update on public.cashup_financial_payment_intents
for each row execute function public.cashup_financial_guard_payment_intent_update();


-- A journal must belong to an active wallet with matching owner and currency.
create or replace function public.cashup_financial_validate_journal_wallet()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_currency char(3);
  v_status text;
begin
  select w.owner_user_id, w.currency, w.account_status
    into v_owner, v_currency, v_status
  from public.cashup_financial_wallet_accounts w
  where w.id = new.wallet_account_id
  for update;
  if not found or v_owner <> new.owner_user_id or v_currency <> new.currency then
    raise exception 'Journal owner and currency must match its wallet';
  end if;
  if v_status <> 'active' then
    raise exception 'Wallet must be active before creating a journal';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_validate_journal_wallet() from public, anon, authenticated;

drop trigger if exists cashup_financial_journal_wallet_guard on public.cashup_financial_journals;
create trigger cashup_financial_journal_wallet_guard
before insert on public.cashup_financial_journals
for each row execute function public.cashup_financial_validate_journal_wallet();

create or replace function public.cashup_financial_guard_journal_update()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
begin
  if (new.wallet_account_id, new.owner_user_id, new.currency, new.source_type, new.source_id, new.idempotency_key)
     is distinct from
     (old.wallet_account_id, old.owner_user_id, old.currency, old.source_type, old.source_id, old.idempotency_key) then
    raise exception 'Journal identity is immutable';
  end if;
  if old.status = 'posted' then
    raise exception 'Posted journals are immutable; create a separate reversal journal';
  end if;
  if old.status = 'reversed' and new.status <> old.status then
    raise exception 'Reversed journals are terminal';
  end if;
  if old.status = 'pending' and new.status not in ('pending','posted') then
    raise exception 'Invalid journal status transition';
  end if;
  if new.status = 'posted' and new.posted_at is null then
    raise exception 'Posted journal requires posted_at';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_guard_journal_update() from public, anon, authenticated;

drop trigger if exists cashup_financial_journal_update_guard on public.cashup_financial_journals;
create trigger cashup_financial_journal_update_guard
before update on public.cashup_financial_journals
for each row execute function public.cashup_financial_guard_journal_update();

-- Validate a journal at the exact moment it is posted.
create or replace function public.cashup_financial_assert_balanced_journal()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_count bigint;
  v_currency_count bigint;
  v_debits numeric;
  v_credits numeric;
begin
  if new.status <> 'posted' or old.status = 'posted' then return new; end if;
  select count(*), count(distinct e.currency),
         coalesce(sum(e.amount_minor) filter (where e.entry_side = 'debit'),0),
         coalesce(sum(e.amount_minor) filter (where e.entry_side = 'credit'),0)
    into v_count, v_currency_count, v_debits, v_credits
  from public.cashup_financial_entries e where e.journal_id = new.id;
  if v_count < 2 or v_currency_count <> 1 or v_debits <> v_credits then
    raise exception 'Journal % cannot be posted: entries must balance in one currency', new.id;
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_assert_balanced_journal() from public, anon, authenticated;

create or replace function public.cashup_financial_check_entry_owner_currency()
returns trigger
language plpgsql
set search_path = pg_catalog, public
as $$
declare
  v_owner uuid;
  v_currency char(3);
  v_status text;
begin
  select j.owner_user_id, j.currency, j.status into v_owner, v_currency, v_status
  from public.cashup_financial_journals j where j.id = new.journal_id for update;
  if not found or v_owner <> new.owner_user_id or v_currency <> new.currency then
    raise exception 'Ledger entry owner and currency must match its journal';
  end if;
  if v_status <> 'pending' then raise exception 'Entries may only be added to pending journals'; end if;
  return new;
end;
$$;
revoke all on function public.cashup_financial_check_entry_owner_currency() from public, anon, authenticated;

drop trigger if exists cashup_financial_entry_owner_currency on public.cashup_financial_entries;
create trigger cashup_financial_entry_owner_currency
before insert on public.cashup_financial_entries
for each row execute function public.cashup_financial_check_entry_owner_currency();

drop trigger if exists cashup_financial_journal_balance_check on public.cashup_financial_journals;
create trigger cashup_financial_journal_balance_check
before update of status on public.cashup_financial_journals
for each row execute function public.cashup_financial_assert_balanced_journal();

drop trigger if exists cashup_financial_entries_no_update on public.cashup_financial_entries;
create trigger cashup_financial_entries_no_update
before update or delete on public.cashup_financial_entries
for each row execute function public.cashup_financial_reject_mutation();

drop trigger if exists cashup_financial_journals_no_delete on public.cashup_financial_journals;
create trigger cashup_financial_journals_no_delete
before delete on public.cashup_financial_journals
for each row execute function public.cashup_financial_reject_mutation();

alter table public.cashup_financial_orders enable row level security;
alter table public.cashup_financial_payment_intents enable row level security;
alter table public.cashup_financial_provider_events enable row level security;
alter table public.cashup_financial_wallet_accounts enable row level security;
alter table public.cashup_financial_journals enable row level security;
alter table public.cashup_financial_entries enable row level security;
alter table public.cashup_financial_partner_funding enable row level security;

drop policy if exists "Owners read own financial orders" on public.cashup_financial_orders;
create policy "Owners read own financial orders"
on public.cashup_financial_orders for select to authenticated
using ((select auth.uid()) = owner_user_id or (select auth.uid()) = seller_user_id);

drop policy if exists "Owners read own payment intents" on public.cashup_financial_payment_intents;
create policy "Owners read own payment intents"
on public.cashup_financial_payment_intents for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own wallet accounts" on public.cashup_financial_wallet_accounts;
create policy "Owners read own wallet accounts"
on public.cashup_financial_wallet_accounts for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own journals" on public.cashup_financial_journals;
create policy "Owners read own journals"
on public.cashup_financial_journals for select to authenticated
using ((select auth.uid()) = owner_user_id);

drop policy if exists "Owners read own entries" on public.cashup_financial_entries;
create policy "Owners read own entries"
on public.cashup_financial_entries for select to authenticated
using ((select auth.uid()) = owner_user_id);

revoke all on public.cashup_financial_orders from anon, authenticated;
revoke all on public.cashup_financial_payment_intents from anon, authenticated;
revoke all on public.cashup_financial_provider_events from anon, authenticated;
revoke all on public.cashup_financial_wallet_accounts from anon, authenticated;
revoke all on public.cashup_financial_journals from anon, authenticated;
revoke all on public.cashup_financial_entries from anon, authenticated;
revoke all on public.cashup_financial_partner_funding from anon, authenticated;

grant select on public.cashup_financial_orders to authenticated;
grant select on public.cashup_financial_payment_intents to authenticated;
grant select on public.cashup_financial_wallet_accounts to authenticated;
grant select on public.cashup_financial_journals to authenticated;
grant select on public.cashup_financial_entries to authenticated;

comment on table public.cashup_financial_orders is 'Schema foundation only; no live checkout or fulfilment.';
comment on table public.cashup_financial_wallet_accounts is 'Disabled-by-default ledger accounts; not a stored-value wallet.';
comment on table public.cashup_financial_provider_events is 'Server-only idempotent provider event inbox; no provider connected.';
comment on table public.cashup_financial_partner_funding is 'Server-only partner funding reconciliation; no partner funds recognized until verified.';

grant all on public.cashup_financial_orders, public.cashup_financial_payment_intents,
  public.cashup_financial_provider_events, public.cashup_financial_wallet_accounts,
  public.cashup_financial_journals, public.cashup_financial_entries,
  public.cashup_financial_partner_funding to service_role;

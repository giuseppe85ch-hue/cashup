-- CASHUP order, fulfilment, returns and seller settlement foundation.
-- Branch-only additive migration: no payment provider, payout, tax or shipping provider is connected.

create table if not exists public.cashup_commerce_orders (
  id uuid primary key default gen_random_uuid(),
  financial_order_id uuid not null unique references public.cashup_financial_orders(id) on delete restrict,
  buyer_user_id uuid not null references auth.users(id) on delete restrict,
  seller_id uuid not null references public.cashup_sellers(id) on delete restrict,
  seller_user_id uuid not null references auth.users(id) on delete restrict,
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  subtotal_minor bigint not null check (subtotal_minor > 0),
  status text not null default 'awaiting_payment'
    check (status in ('awaiting_payment','paid','fulfilment_pending','shipped','delivered','cancelled','refund_pending','partially_refunded','refunded','disputed')),
  reservation_expires_at timestamptz not null,
  reservation_released_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (buyer_user_id <> seller_user_id),
  check ((status='cancelled' and reservation_released_at is not null) or status<>'cancelled')
);
create index if not exists cashup_commerce_orders_buyer_idx
  on public.cashup_commerce_orders(buyer_user_id,created_at desc);
create index if not exists cashup_commerce_orders_seller_idx
  on public.cashup_commerce_orders(seller_user_id,created_at desc);
create index if not exists cashup_commerce_orders_expiry_idx
  on public.cashup_commerce_orders(reservation_expires_at)
  where status='awaiting_payment' and reservation_released_at is null;

create table if not exists public.cashup_commerce_order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.cashup_commerce_orders(id) on delete restrict,
  listing_id uuid not null references public.cashup_listings(id) on delete restrict,
  seller_id uuid not null references public.cashup_sellers(id) on delete restrict,
  title_snapshot text not null,
  quantity integer not null check (quantity between 1 and 1000000),
  unit_price_minor bigint not null check (unit_price_minor >= 0),
  line_total_minor bigint not null check (line_total_minor > 0),
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  created_at timestamptz not null default now(),
  check (line_total_minor = unit_price_minor * quantity)
);
create index if not exists cashup_commerce_order_items_order_idx
  on public.cashup_commerce_order_items(order_id);

create table if not exists public.cashup_commerce_fulfilments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references public.cashup_commerce_orders(id) on delete restrict,
  seller_user_id uuid not null references auth.users(id) on delete restrict,
  status text not null default 'preparing'
    check (status in ('preparing','ready_for_pickup','shipped','delivered','failed','returned')),
  carrier_name text,
  tracking_reference text,
  shipped_at timestamptz,
  delivered_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((status not in ('shipped','delivered') or shipped_at is not null)),
  check ((status <> 'delivered' or delivered_at is not null))
);

create table if not exists public.cashup_commerce_fulfilment_events (
  id uuid primary key default gen_random_uuid(),
  fulfilment_id uuid not null references public.cashup_commerce_fulfilments(id) on delete restrict,
  actor_user_id uuid references auth.users(id) on delete set null,
  event_type text not null check (event_type in ('created','ready','shipped','delivered','failed','returned','note')),
  event_note text not null default '' check (char_length(event_note)<=2000),
  created_at timestamptz not null default now()
);
create index if not exists cashup_commerce_fulfilment_events_idx
  on public.cashup_commerce_fulfilment_events(fulfilment_id,created_at);

create table if not exists public.cashup_commerce_return_cases (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.cashup_commerce_orders(id) on delete restrict,
  buyer_user_id uuid not null references auth.users(id) on delete restrict,
  seller_user_id uuid not null references auth.users(id) on delete restrict,
  reason_code text not null check (reason_code in ('not_received','damaged','not_as_described','wrong_item','changed_mind','other')),
  description text not null default '' check (char_length(description)<=5000),
  requested_amount_minor bigint not null check (requested_amount_minor > 0),
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  status text not null default 'requested'
    check (status in ('requested','under_review','approved','rejected','item_received','refund_pending','refunded','closed','disputed')),
  resolution_note text not null default '' check (char_length(resolution_note)<=2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(order_id,buyer_user_id)
);
create index if not exists cashup_commerce_returns_seller_idx
  on public.cashup_commerce_return_cases(seller_user_id,status,created_at desc);

create table if not exists public.cashup_commerce_refunds (
  id uuid primary key default gen_random_uuid(),
  return_case_id uuid not null references public.cashup_commerce_return_cases(id) on delete restrict,
  financial_order_id uuid not null references public.cashup_financial_orders(id) on delete restrict,
  amount_minor bigint not null check (amount_minor > 0),
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  provider text,
  provider_refund_id text,
  status text not null default 'requested'
    check (status in ('requested','approved','processing','succeeded','failed','cancelled')),
  idempotency_key text not null unique check (char_length(idempotency_key) between 8 and 200),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(provider,provider_refund_id)
);

create table if not exists public.cashup_seller_settlements (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.cashup_sellers(id) on delete restrict,
  seller_user_id uuid not null references auth.users(id) on delete restrict,
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  period_start date not null,
  period_end date not null,
  gross_minor bigint not null default 0 check (gross_minor>=0),
  commission_minor bigint not null default 0 check (commission_minor>=0),
  processing_fee_minor bigint not null default 0 check (processing_fee_minor>=0),
  adjustment_minor bigint not null default 0,
  net_minor bigint generated always as (gross_minor-commission_minor-processing_fee_minor+adjustment_minor) stored,
  status text not null default 'draft'
    check (status in ('draft','review','approved','payable','paid','held','reversed')),
  approved_by uuid references auth.users(id) on delete set null,
  approved_at timestamptz,
  paid_at timestamptz,
  payout_reference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (period_end>=period_start),
  check (net_minor>=0),
  check ((status in ('approved','payable','paid') and approved_by is not null and approved_at is not null) or status not in ('approved','payable','paid')),
  check ((status='paid' and paid_at is not null and payout_reference is not null) or status<>'paid')
);
create index if not exists cashup_seller_settlements_owner_idx
  on public.cashup_seller_settlements(seller_user_id,created_at desc);

create table if not exists public.cashup_seller_settlement_items (
  id uuid primary key default gen_random_uuid(),
  settlement_id uuid not null references public.cashup_seller_settlements(id) on delete restrict,
  order_id uuid not null references public.cashup_commerce_orders(id) on delete restrict,
  gross_minor bigint not null check (gross_minor>0),
  commission_minor bigint not null check (commission_minor>=0),
  processing_fee_minor bigint not null check (processing_fee_minor>=0),
  currency char(3) not null check (currency ~ '^[A-Z]{3}$'),
  created_at timestamptz not null default now(),
  unique(order_id),
  check (gross_minor>=commission_minor+processing_fee_minor)
);

alter table public.cashup_commerce_orders enable row level security;
alter table public.cashup_commerce_order_items enable row level security;
alter table public.cashup_commerce_fulfilments enable row level security;
alter table public.cashup_commerce_fulfilment_events enable row level security;
alter table public.cashup_commerce_return_cases enable row level security;
alter table public.cashup_commerce_refunds enable row level security;
alter table public.cashup_seller_settlements enable row level security;
alter table public.cashup_seller_settlement_items enable row level security;

create policy "Buyer and seller read commerce orders" on public.cashup_commerce_orders
for select to authenticated using (buyer_user_id=(select auth.uid()) or seller_user_id=(select auth.uid()));
create policy "Order parties read order items" on public.cashup_commerce_order_items
for select to authenticated using (exists(select 1 from public.cashup_commerce_orders o where o.id=order_id and (o.buyer_user_id=(select auth.uid()) or o.seller_user_id=(select auth.uid()))));
create policy "Order parties read fulfilments" on public.cashup_commerce_fulfilments
for select to authenticated using (seller_user_id=(select auth.uid()) or exists(select 1 from public.cashup_commerce_orders o where o.id=order_id and o.buyer_user_id=(select auth.uid())));
create policy "Order parties read fulfilment events" on public.cashup_commerce_fulfilment_events
for select to authenticated using (exists(select 1 from public.cashup_commerce_fulfilments f join public.cashup_commerce_orders o on o.id=f.order_id where f.id=fulfilment_id and (o.buyer_user_id=(select auth.uid()) or o.seller_user_id=(select auth.uid()))));
create policy "Return parties read cases" on public.cashup_commerce_return_cases
for select to authenticated using (buyer_user_id=(select auth.uid()) or seller_user_id=(select auth.uid()));
create policy "Buyers read refund status" on public.cashup_commerce_refunds
for select to authenticated using (exists(select 1 from public.cashup_commerce_return_cases r where r.id=return_case_id and (r.buyer_user_id=(select auth.uid()) or r.seller_user_id=(select auth.uid()))));
create policy "Sellers read own settlements" on public.cashup_seller_settlements
for select to authenticated using (seller_user_id=(select auth.uid()));
create policy "Sellers read own settlement items" on public.cashup_seller_settlement_items
for select to authenticated using (exists(select 1 from public.cashup_seller_settlements s where s.id=settlement_id and s.seller_user_id=(select auth.uid())));

revoke all on public.cashup_commerce_orders,public.cashup_commerce_order_items,
 public.cashup_commerce_fulfilments,public.cashup_commerce_fulfilment_events,
 public.cashup_commerce_return_cases,public.cashup_commerce_refunds,
 public.cashup_seller_settlements,public.cashup_seller_settlement_items
from anon,authenticated;
grant select on public.cashup_commerce_orders,public.cashup_commerce_order_items,
 public.cashup_commerce_fulfilments,public.cashup_commerce_fulfilment_events,
 public.cashup_commerce_return_cases,public.cashup_commerce_refunds,
 public.cashup_seller_settlements,public.cashup_seller_settlement_items
to authenticated;
grant all on public.cashup_commerce_orders,public.cashup_commerce_order_items,
 public.cashup_commerce_fulfilments,public.cashup_commerce_fulfilment_events,
 public.cashup_commerce_return_cases,public.cashup_commerce_refunds,
 public.cashup_seller_settlements,public.cashup_seller_settlement_items
to service_role;

-- Immutable snapshots: order line values cannot be changed after creation.
create or replace function public.cashup_commerce_immutable_order_item()
returns trigger language plpgsql set search_path=pg_catalog,public as $$
begin
  raise exception 'Order item snapshots are immutable';
end;
$$;
revoke all on function public.cashup_commerce_immutable_order_item() from public,anon,authenticated;
create trigger cashup_commerce_order_item_immutable
before update or delete on public.cashup_commerce_order_items
for each row execute function public.cashup_commerce_immutable_order_item();

create or replace function public.cashup_commerce_immutable_fulfilment_event()
returns trigger language plpgsql set search_path=pg_catalog,public as $$
begin
  raise exception 'Fulfilment history is append-only';
end;
$$;
revoke all on function public.cashup_commerce_immutable_fulfilment_event() from public,anon,authenticated;
create trigger cashup_commerce_fulfilment_event_immutable
before update or delete on public.cashup_commerce_fulfilment_events
for each row execute function public.cashup_commerce_immutable_fulfilment_event();

-- Server-only atomic single-listing order creation and stock reservation.
create or replace function public.cashup_commerce_create_order(
  p_buyer_user_id uuid,
  p_listing_id uuid,
  p_quantity integer,
  p_idempotency_key text
) returns jsonb
language plpgsql security definer
set search_path=pg_catalog,public,auth,pg_temp
as $$
declare
  v_listing public.cashup_listings%rowtype;
  v_seller public.cashup_sellers%rowtype;
  v_existing public.cashup_commerce_orders%rowtype;
  v_financial jsonb;
  v_financial_id uuid;
  v_order_id uuid;
  v_total numeric;
begin
  if coalesce(auth.role(),'')<>'service_role' then raise exception 'Server role required'; end if;
  if p_buyer_user_id is null or p_listing_id is null or p_quantity is null or p_quantity<1 or p_quantity>100
     or p_idempotency_key is null or char_length(p_idempotency_key) not between 8 and 200 then
    raise exception 'Invalid order request';
  end if;
  select o.* into v_existing from public.cashup_commerce_orders o
    join public.cashup_financial_orders f on f.id=o.financial_order_id
    where o.buyer_user_id=p_buyer_user_id and f.idempotency_key=p_idempotency_key
    for update of o;
  if found then
    if not exists(select 1 from public.cashup_commerce_order_items i where i.order_id=v_existing.id and i.listing_id=p_listing_id and i.quantity=p_quantity) then
      raise exception 'Idempotency key reused with different order contents';
    end if;
    return jsonb_build_object('order_id',v_existing.id,'status',v_existing.status,'idempotent_replay',true);
  end if;

  select * into v_listing from public.cashup_listings where id=p_listing_id for update;
  if not found or v_listing.status<>'published' or v_listing.visibility<>'public' then
    raise exception 'Listing is not available';
  end if;
  select * into v_seller from public.cashup_sellers where id=v_listing.seller_id for update;
  if not found or v_seller.verification_status<>'verified' or v_seller.owner_user_id=p_buyer_user_id then
    raise exception 'Seller is not eligible for this order';
  end if;
  if v_listing.price_minor<=0 or v_listing.quantity<p_quantity then
    raise exception 'Insufficient stock or invalid price';
  end if;
  v_total:=v_listing.price_minor::numeric*p_quantity::numeric;
  if v_total>9223372036854775807 then raise exception 'Order amount exceeds supported range'; end if;

  v_financial:=public.cashup_financial_create_order(
    p_buyer_user_id,v_seller.owner_user_id,v_total::bigint,v_listing.currency,
    p_idempotency_key,jsonb_build_object('commerce_listing_id',p_listing_id,'quantity',p_quantity)
  );
  v_financial_id:=(v_financial->>'order_id')::uuid;
  update public.cashup_financial_orders set status='awaiting_payment' where id=v_financial_id and status='draft';
  select id into v_order_id from public.cashup_commerce_orders where financial_order_id=v_financial_id;
  if v_order_id is not null then
    return jsonb_build_object('order_id',v_order_id,'status','awaiting_payment','idempotent_replay',true);
  end if;

  insert into public.cashup_commerce_orders(
    financial_order_id,buyer_user_id,seller_id,seller_user_id,currency,subtotal_minor,reservation_expires_at
  ) values(v_financial_id,p_buyer_user_id,v_seller.id,v_seller.owner_user_id,v_listing.currency,v_total::bigint,now()+interval '15 minutes')
  returning id into v_order_id;
  insert into public.cashup_commerce_order_items(order_id,listing_id,seller_id,title_snapshot,quantity,unit_price_minor,line_total_minor,currency)
  values(v_order_id,v_listing.id,v_seller.id,v_listing.title,p_quantity,v_listing.price_minor,v_total::bigint,v_listing.currency);
  update public.cashup_listings set quantity=quantity-p_quantity where id=v_listing.id;
  return jsonb_build_object('order_id',v_order_id,'status','awaiting_payment','idempotent_replay',false,'expires_at',now()+interval '15 minutes');
end;
$$;
revoke all on function public.cashup_commerce_create_order(uuid,uuid,integer,text) from public,anon,authenticated;
grant execute on function public.cashup_commerce_create_order(uuid,uuid,integer,text) to service_role;

-- Server-only release of expired or explicitly cancelled reservations.
create or replace function public.cashup_commerce_release_order_reservations(p_order_id uuid default null)
returns integer
language plpgsql security definer
set search_path=pg_catalog,public,auth,pg_temp
as $$
declare v_order record; v_count integer:=0;
begin
  if coalesce(auth.role(),'')<>'service_role' then raise exception 'Server role required'; end if;
  for v_order in
    select o.id,o.financial_order_id,i.listing_id,i.quantity
    from public.cashup_commerce_orders o
    join public.cashup_commerce_order_items i on i.order_id=o.id
    where o.status='awaiting_payment' and o.reservation_released_at is null
      and (p_order_id is null or o.id=p_order_id)
      and (p_order_id is not null or o.reservation_expires_at<=now())
    for update of o skip locked
  loop
    update public.cashup_commerce_orders set status='cancelled',reservation_released_at=now()
      where id=v_order.id and reservation_released_at is null;
    update public.cashup_financial_orders set status='cancelled'
      where id=v_order.financial_order_id and status='awaiting_payment';
    update public.cashup_listings set quantity=quantity+v_order.quantity where id=v_order.listing_id;
    v_count:=v_count+1;
  end loop;
  return v_count;
end;
$$;
revoke all on function public.cashup_commerce_release_order_reservations(uuid) from public,anon,authenticated;
grant execute on function public.cashup_commerce_release_order_reservations(uuid) to service_role;

comment on table public.cashup_commerce_orders is 'Single-seller commerce order snapshot; checkout provider and payment confirmation are not live.';
comment on table public.cashup_commerce_order_items is 'Immutable product title, price, quantity and currency snapshot.';
comment on table public.cashup_commerce_fulfilments is 'Seller fulfilment state; carrier and tracking are references only.';
comment on table public.cashup_commerce_return_cases is 'Return/refund workflow records; no provider refund is issued by this schema.';
comment on table public.cashup_seller_settlements is 'Seller settlement calculation records; payout provider and money movement are not connected.';


-- Cross-entity consistency checks for returns, refunds and seller settlements.
create or replace function public.cashup_commerce_validate_return_case()
returns trigger language plpgsql set search_path=pg_catalog,public as $$
declare v_buyer uuid; v_seller uuid; v_currency char(3); v_total bigint; v_status text;
begin
  select o.buyer_user_id,o.seller_user_id,o.currency,o.subtotal_minor,o.status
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
end;
$$;
revoke all on function public.cashup_commerce_validate_return_case() from public,anon,authenticated;
create trigger cashup_commerce_return_case_guard
before insert or update on public.cashup_commerce_return_cases
for each row execute function public.cashup_commerce_validate_return_case();

create or replace function public.cashup_commerce_validate_refund()
returns trigger language plpgsql set search_path=pg_catalog,public as $$
declare v_amount bigint; v_currency char(3); v_order uuid; v_financial uuid;
begin
  select r.requested_amount_minor,r.currency,r.order_id,o.financial_order_id
    into v_amount,v_currency,v_order,v_financial
  from public.cashup_commerce_return_cases r
  join public.cashup_commerce_orders o on o.id=r.order_id
  where r.id=new.return_case_id for update of r,o;
  if not found or new.financial_order_id<>v_financial or new.amount_minor>v_amount or new.currency<>v_currency then
    raise exception 'Refund must match the return case amount, currency and financial order';
  end if;
  if tg_op='UPDATE' and (new.return_case_id,new.financial_order_id,new.amount_minor,new.currency,new.idempotency_key)
     is distinct from (old.return_case_id,old.financial_order_id,old.amount_minor,old.currency,old.idempotency_key) then
    raise exception 'Refund identity is immutable';
  end if;
  if tg_op='UPDATE' and new.status<>old.status and not (
    (old.status='requested' and new.status in ('approved','cancelled','failed')) or
    (old.status='approved' and new.status in ('processing','cancelled','failed')) or
    (old.status='processing' and new.status in ('succeeded','failed'))
  ) then raise exception 'Invalid refund status transition'; end if;
  new.updated_at:=now();
  return new;
end;
$$;
revoke all on function public.cashup_commerce_validate_refund() from public,anon,authenticated;
create trigger cashup_commerce_refund_guard
before insert or update on public.cashup_commerce_refunds
for each row execute function public.cashup_commerce_validate_refund();

create or replace function public.cashup_commerce_validate_settlement_item()
returns trigger language plpgsql set search_path=pg_catalog,public as $$
declare v_seller uuid; v_currency char(3); v_order_seller uuid; v_order_currency char(3); v_order_status text;
begin
  select s.seller_id,s.currency,o.seller_id,o.currency,o.status
    into v_seller,v_currency,v_order_seller,v_order_currency,v_order_status
  from public.cashup_seller_settlements s
  join public.cashup_commerce_orders o on o.id=new.order_id
  where s.id=new.settlement_id for update of s,o;
  if not found or v_seller<>v_order_seller or v_currency<>new.currency or v_order_currency<>new.currency
     or v_order_status not in ('paid','fulfilment_pending','shipped','delivered','partially_refunded') then
    raise exception 'Settlement item must reference an eligible paid order of the same seller and currency';
  end if;
  return new;
end;
$$;
revoke all on function public.cashup_commerce_validate_settlement_item() from public,anon,authenticated;
create trigger cashup_commerce_settlement_item_guard
before insert on public.cashup_seller_settlement_items
for each row execute function public.cashup_commerce_validate_settlement_item();

create or replace function public.cashup_commerce_immutable_settlement_item()
returns trigger language plpgsql set search_path=pg_catalog,public as $$
begin raise exception 'Seller settlement items are immutable'; end;
$$;
revoke all on function public.cashup_commerce_immutable_settlement_item() from public,anon,authenticated;
create trigger cashup_commerce_settlement_item_immutable
before update or delete on public.cashup_seller_settlement_items
for each row execute function public.cashup_commerce_immutable_settlement_item();

create or replace function public.cashup_commerce_guard_settlement_update()
returns trigger language plpgsql set search_path=pg_catalog,public as $$
begin
  if (new.seller_id,new.seller_user_id,new.currency,new.period_start,new.period_end,new.gross_minor,new.commission_minor,new.processing_fee_minor,new.adjustment_minor)
     is distinct from
     (old.seller_id,old.seller_user_id,old.currency,old.period_start,old.period_end,old.gross_minor,old.commission_minor,old.processing_fee_minor,old.adjustment_minor)
     and old.status<>'draft' then raise exception 'Settlement values are immutable after draft'; end if;
  if new.status<>old.status and not (
    (old.status='draft' and new.status in ('review','held')) or
    (old.status='review' and new.status in ('approved','held','draft')) or
    (old.status='approved' and new.status in ('payable','held','reversed')) or
    (old.status='payable' and new.status in ('paid','held','reversed')) or
    (old.status='held' and new.status in ('review','reversed')) or
    (old.status='paid' and new.status='reversed')
  ) then raise exception 'Invalid seller settlement status transition'; end if;
  new.updated_at:=now();
  return new;
end;
$$;
revoke all on function public.cashup_commerce_guard_settlement_update() from public,anon,authenticated;
create trigger cashup_commerce_settlement_update_guard
before update on public.cashup_seller_settlements
for each row execute function public.cashup_commerce_guard_settlement_update();

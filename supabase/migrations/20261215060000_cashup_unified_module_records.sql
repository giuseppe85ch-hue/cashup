-- CASHUP unified domain workspace records.
-- Additive only; apply to a non-production environment first and review before production.
create table if not exists public.cashup_module_records (
  id uuid primary key default gen_random_uuid(),
  module_key text not null references public.cashup_ecosystem_modules(module_key) on delete restrict,
  owner_user_id uuid not null references auth.users(id) on delete cascade,
  record_type text not null check (record_type ~ '^[a-z][a-z0-9_-]{1,63}$'),
  title text not null check (char_length(title) between 1 and 180),
  description text not null default '' check (char_length(description) <= 10000),
  status text not null default 'draft' check (status in ('draft','pending','published','paused','archived')),
  visibility text not null default 'private' check (visibility in ('private','unlisted','public')),
  payload jsonb not null default '{}'::jsonb check (jsonb_typeof(payload)='object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint cashup_module_records_publication_guard check (
    (status='published' and visibility in ('unlisted','public')) or
    (status<>'published' and visibility='private')
  )
);
create index if not exists cashup_module_records_owner_module_idx
  on public.cashup_module_records(owner_user_id,module_key,updated_at desc);
create index if not exists cashup_module_records_public_idx
  on public.cashup_module_records(module_key,record_type,created_at desc)
  where status='published' and visibility='public';
create index if not exists cashup_module_records_payload_gin_idx
  on public.cashup_module_records using gin(payload);
alter table public.cashup_module_records enable row level security;
create policy "module records owner read" on public.cashup_module_records
  for select to authenticated using (owner_user_id=auth.uid());
create policy "published public module records read" on public.cashup_module_records
  for select to authenticated using (
    status='published' and visibility='public'
    and exists(select 1 from public.cashup_ecosystem_modules m
      where m.module_key=cashup_module_records.module_key and m.status='active')
  );
create policy "module records owner create draft" on public.cashup_module_records
  for insert to authenticated with check (
    owner_user_id=auth.uid() and status='draft' and visibility='private'
  );
create policy "module records owner update draft" on public.cashup_module_records
  for update to authenticated using (
    owner_user_id=auth.uid() and status in ('draft','pending','paused')
  ) with check (
    owner_user_id=auth.uid() and status in ('draft','pending','paused','archived')
    and (status<>'published' and visibility='private')
  );
create policy "module records owner delete draft" on public.cashup_module_records
  for delete to authenticated using (
    owner_user_id=auth.uid() and status in ('draft','archived')
  );
grant select,insert,update,delete on public.cashup_module_records to authenticated;
create or replace function public.cashup_module_records_touch_updated_at()
returns trigger language plpgsql set search_path=public as $$
begin
  new.updated_at=now();
  return new;
end;
$$;
drop trigger if exists cashup_module_records_touch_updated_at on public.cashup_module_records;
create trigger cashup_module_records_touch_updated_at
before update on public.cashup_module_records
for each row execute function public.cashup_module_records_touch_updated_at();

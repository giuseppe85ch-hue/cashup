-- Isolated owner-scope, idempotency, conflict and revision regression.
do $$ begin
  if not exists(select 1 from pg_roles where rolname='authenticated') then create role authenticated nologin; end if;
end $$;
create schema if not exists auth;
create table if not exists auth.users(id uuid primary key);
create or replace function auth.uid() returns uuid language sql stable as $$
  select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid
$$;
grant usage on schema auth to authenticated;
grant execute on function auth.uid() to authenticated;
create table public.cashup_ecosystem_modules (
  module_key text primary key,title text not null,sector text not null,
  description text not null default '',route_path text not null default '/',
  status text not null check(status in ('planned','beta','active','paused','retired')),
  capabilities jsonb not null default '[]'::jsonb,
  sort_order integer not null default 100,updated_at timestamptz not null default now()
);
insert into public.cashup_ecosystem_modules(module_key,title,sector,status)
values ('account','Account','core','active'),('seller','Seller','commerce','planned');
grant select on public.cashup_ecosystem_modules to authenticated;
insert into auth.users(id) values
 ('11111111-1111-4111-8111-111111111111'),
 ('22222222-2222-4222-8222-222222222222');
\ir ../migrations/20261215060000_cashup_unified_module_records.sql
\ir ../migrations/20261221090000_cashup_content_governance.sql
\ir ../migrations/20261221100000_cashup_local_content_import.sql
\ir ../migrations/20261221110000_cashup_business_operations_import.sql

set role authenticated;
select set_config('request.jwt.claim.sub','11111111-1111-4111-8111-111111111111',false);
select public.cashup_import_business_operation_record(
 'merchant','local-001','catalog_item','Lampada','Draft locale',
 '{"currency":"EUR","price":19.9}'::jsonb
);
do $$
declare first_result jsonb; second_result jsonb; conflict_result jsonb;
begin
 first_result := public.cashup_import_business_operation_record(
  'merchant','local-001','catalog_item','Lampada','Draft locale',
  '{"currency":"EUR","price":19.9}'::jsonb);
 second_result := public.cashup_import_business_operation_record(
  'merchant','local-001','catalog_item','Lampada','Draft locale',
  '{"currency":"EUR","price":19.9}'::jsonb);
 conflict_result := public.cashup_import_business_operation_record(
  'merchant','local-001','catalog_item','Lampada aggiornata','Draft locale',
  '{"currency":"EUR","price":19.9}'::jsonb);
 if (first_result->>'imported')::boolean is not true then
   raise exception 'First import must create a private draft';
 end if;
 if (second_result->>'imported')::boolean is not false or (second_result->>'conflict')::boolean is not false then
   raise exception 'Repeated identical import must be idempotent';
 end if;
 if (conflict_result->>'conflict')::boolean is not true then
   raise exception 'Changed source content must be reported as a conflict, not overwritten';
 end if;
 if (select count(*) from public.cashup_module_records where owner_user_id=auth.uid())<>1 then
   raise exception 'Expected exactly one owner record';
 end if;
 if (select count(*) from public.cashup_module_record_versions where owner_user_id=auth.uid())<1 then
   raise exception 'Import must be captured in immutable revision history';
 end if;
end $$;
select set_config('request.jwt.claim.sub','22222222-2222-4222-8222-222222222222',false);
do $$
begin
 if (select count(*) from public.cashup_module_records)<>0 then
   raise exception 'Second user must not read first user records';
 end if;
end $$;
reset role;
select 'PASS: owner isolation, private drafts, idempotent import, conflict detection and immutable revision history.' as result;

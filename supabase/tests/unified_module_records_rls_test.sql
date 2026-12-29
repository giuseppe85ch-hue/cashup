-- Isolated RLS and lifecycle regression for unified CASHUP module records.
-- Run with psql --set ON_ERROR_STOP=1 -f this_file.sql.
create role authenticated nologin;
create schema auth;
create table auth.users(id uuid primary key);
create or replace function auth.uid() returns uuid language sql stable as $$
  select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid
$$;
grant usage on schema auth to authenticated;
grant execute on function auth.uid() to authenticated;
create table public.cashup_ecosystem_modules (
  module_key text primary key,
  title text not null,
  sector text not null,
  description text not null default '',
  route_path text not null default '/',
  status text not null check(status in ('planned','beta','active','paused','retired')),
  capabilities jsonb not null default '[]'::jsonb,
  sort_order integer not null default 100,
  updated_at timestamptz not null default now()
);
insert into public.cashup_ecosystem_modules(module_key,title,sector,status)
values ('account','Account','core','active'),('market','Market','commerce','planned');
grant select on public.cashup_ecosystem_modules to authenticated;
insert into auth.users(id) values
 ('11111111-1111-4111-8111-111111111111'),
 ('22222222-2222-4222-8222-222222222222');
\ir ../migrations/20261215060000_cashup_unified_module_records.sql

set role authenticated;
select set_config('request.jwt.claim.sub','11111111-1111-4111-8111-111111111111',false);
insert into public.cashup_module_records(module_key,owner_user_id,record_type,title)
values ('account','11111111-1111-4111-8111-111111111111','profile-note','My private note');
do $$
begin
 if (select count(*) from public.cashup_module_records) <> 1 then
   raise exception 'Owner cannot read their own module record';
 end if;
end $$;
select set_config('request.jwt.claim.sub','22222222-2222-4222-8222-222222222222',false);
do $$
begin
 if (select count(*) from public.cashup_module_records) <> 0 then
   raise exception 'A different user can read another user private record';
 end if;
end $$;
reset role;

-- Simulate a trusted publishing workflow (not available to client roles).
insert into public.cashup_module_records(module_key,owner_user_id,record_type,title,status,visibility)
values
 ('account','11111111-1111-4111-8111-111111111111','announcement','Published account announcement','published','public'),
 ('market','11111111-1111-4111-8111-111111111111','listing','Unpublished module listing','published','public');

set role authenticated;
select set_config('request.jwt.claim.sub','22222222-2222-4222-8222-222222222222',false);
do $$
begin
 if (select count(*) from public.cashup_module_records where status='published' and visibility='public') <> 1 then
   raise exception 'Public read must be restricted to published records in active modules';
 end if;
end $$;
reset role;
select 'PASS: owner isolation, private drafts and active-module publication policy.' as result;

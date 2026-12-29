-- Isolated tests for explicit local-to-cloud imports, ownership and idempotency.
do $role$ begin create role authenticated nologin; exception when duplicate_object then null; end $role$;
do $role$ begin create role anon nologin; exception when duplicate_object then null; end $role$;
create schema auth;
create table auth.users(id uuid primary key);
create or replace function auth.uid() returns uuid language sql stable as $$
 select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid
$$;
grant usage on schema auth to authenticated;
grant execute on function auth.uid() to authenticated;
create table public.cashup_ecosystem_modules (
 module_key text primary key,title text not null,sector text not null,
 description text not null default '',route_path text not null default '/',
 status text not null check(status in ('planned','beta','active','paused','retired')),
 capabilities jsonb not null default '[]'::jsonb,sort_order integer not null default 100,
 updated_at timestamptz not null default now()
);
insert into public.cashup_ecosystem_modules(module_key,title,sector,status)
values ('market','Market','commerce','active');
grant select on public.cashup_ecosystem_modules to authenticated;
insert into auth.users(id) values
 ('11111111-1111-4111-8111-111111111111'),
 ('22222222-2222-4222-8222-222222222222');
\ir ../migrations/20261215060000_cashup_unified_module_records.sql
\ir ../migrations/20261221100000_cashup_local_content_import.sql

set role authenticated;
select set_config('request.jwt.claim.sub','11111111-1111-4111-8111-111111111111',false);
select public.cashup_import_local_module_record('market','local-1','listing','First draft','Private description');
select public.cashup_import_local_module_record('market','local-1','listing','First draft','Private description');
select public.cashup_import_local_module_record('market','local-1','listing','Changed title','Private description');
do $$
begin
 if (select count(*) from public.cashup_module_records where owner_user_id='11111111-1111-4111-8111-111111111111') <> 1 then
   raise exception 'Idempotent local import created duplicate rows';
 end if;
 if (select title from public.cashup_module_records where source_local_id='local-1') <> 'First draft' then
   raise exception 'Conflicting import overwrote existing cloud content';
 end if;
end $$;
select set_config('request.jwt.claim.sub','22222222-2222-4222-8222-222222222222',false);
do $$
begin
 if (select count(*) from public.cashup_module_records where source_local_id='local-1') <> 0 then
   raise exception 'Different account can read imported private content';
 end if;
end $$;
select public.cashup_import_local_module_record('market','local-1','listing','Second user draft','Separate account content');
reset role;

set role anon;
do $$
begin
 begin
  perform public.cashup_import_local_module_record('market','anon-1','listing','Anonymous','No');
  raise exception 'Anonymous import RPC unexpectedly executed';
 exception when insufficient_privilege then null;
 end;
end $$;
reset role;
select 'PASS: explicit import is owner-scoped, idempotent, conflict-safe and unavailable to anonymous users.' as result;

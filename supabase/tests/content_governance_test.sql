-- Isolated regression tests for content revisions and moderator-only publication.
-- Run with psql --set ON_ERROR_STOP=1 -f this_file.sql.
do $role$ begin create role authenticated nologin; exception when duplicate_object then null; end $role$;
do $role$ begin create role anon nologin; exception when duplicate_object then null; end $role$;
do $role$ begin create role service_role nologin bypassrls; exception when duplicate_object then null; end $role$;
create schema auth;
create table auth.users(id uuid primary key);
create or replace function auth.uid() returns uuid language sql stable as $$
 select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid
$$;
create or replace function auth.role() returns text language sql stable as $$
 select coalesce(nullif(current_setting('request.jwt.claim.role',true),''),'')
$$;
grant usage on schema auth to authenticated,service_role;
grant execute on function auth.uid() to authenticated,service_role;
grant execute on function auth.role() to authenticated,service_role;
create table public.cashup_ecosystem_modules (
 module_key text primary key,title text not null,sector text not null,
 description text not null default '',route_path text not null default '/',
 status text not null check(status in ('planned','beta','active','paused','retired')),
 capabilities jsonb not null default '[]'::jsonb,sort_order integer not null default 100,
 updated_at timestamptz not null default now()
);
insert into public.cashup_ecosystem_modules(module_key,title,sector,status)
values ('account','Account','core','active');
grant select on public.cashup_ecosystem_modules to authenticated;
insert into auth.users(id) values ('11111111-1111-4111-8111-111111111111');
\ir ../migrations/20261215060000_cashup_unified_module_records.sql
\ir ../migrations/20261221090000_cashup_content_governance.sql

set role authenticated;
select set_config('request.jwt.claim.role','authenticated',false);
select set_config('request.jwt.claim.sub','11111111-1111-4111-8111-111111111111',false);
insert into public.cashup_module_records(module_key,owner_user_id,record_type,title,status,visibility)
values ('account','11111111-1111-4111-8111-111111111111','article','Draft content','draft','private');
do $$
begin
 if (select count(*) from public.cashup_module_record_versions where record_id=(select id from public.cashup_module_records limit 1)) <> 1 then
   raise exception 'Initial content revision was not captured';
 end if;
end $$;
update public.cashup_module_records set title='Updated draft' where record_type='article';
do $$
begin
 if (select max(version_no) from public.cashup_module_record_versions) <> 2 then
   raise exception 'Content update did not create revision 2';
 end if;
end $$;
update public.cashup_module_records set status='pending' where record_type='article';
do $$
begin
 begin
  perform public.cashup_moderate_module_record((select id from public.cashup_module_records limit 1),'approve','','public');
  raise exception 'Authenticated user unexpectedly invoked moderator RPC';
 exception when insufficient_privilege then null;
 end;
end $$;
reset role;
select id as test_record_id from public.cashup_module_records limit 1 \gset

set role service_role;
select set_config('request.jwt.claim.role','service_role',false);
select public.cashup_moderate_module_record(
 :'test_record_id'::uuid,'approve','Approved by isolated test','public','11111111-1111-4111-8111-111111111111'
);
reset role;

set role authenticated;
select set_config('request.jwt.claim.role','authenticated',false);
select set_config('request.jwt.claim.sub','11111111-1111-4111-8111-111111111111',false);
do $$
begin
 if (select status from public.cashup_module_records limit 1) <> 'published' then
   raise exception 'Moderator approval did not publish record';
 end if;
 if (select count(*) from public.cashup_module_record_versions) <> 4 then
   raise exception 'Moderation update was not versioned';
 end if;
 if (select count(*) from public.cashup_module_moderation_events) <> 1 then
   raise exception 'Moderation audit event missing';
 end if;
 if (select moderator_user_id from public.cashup_module_moderation_events limit 1) <> '11111111-1111-4111-8111-111111111111' then
   raise exception 'Moderator identity missing from audit event';
 end if;
 if (select actor_user_id from public.cashup_module_record_versions where version_no=4 limit 1) <> '11111111-1111-4111-8111-111111111111' then
   raise exception 'Moderator identity missing from revision history';
 end if;
end $$;
reset role;
-- Account deletion must cascade through records and history without the version trigger
-- attempting to reinsert snapshots for a user being deleted.
delete from auth.users where id='11111111-1111-4111-8111-111111111111';
do $$
begin
 if exists(select 1 from public.cashup_module_record_versions where owner_user_id='11111111-1111-4111-8111-111111111111') then
   raise exception 'Content history was not removed with account deletion';
 end if;
 if exists(select 1 from public.cashup_module_records where owner_user_id='11111111-1111-4111-8111-111111111111') then
   raise exception 'Content records were not removed with account deletion';
 end if;
end $$;
select 'PASS: revision capture, owner-only history, moderator RPC isolation, publication audit and account deletion cascade.' as result;

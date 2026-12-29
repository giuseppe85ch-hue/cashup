-- Isolated PostgreSQL regression test for the CASHUP Auth deletion migration.
-- Run with: psql -v ON_ERROR_STOP=1 -f supabase/tests/auth_account_deletion_history_test.sql

create schema auth;
create table auth.users (id uuid primary key);

create table public.brain_approvals (
  id bigint generated always as identity primary key,
  requested_by uuid not null,
  decided_by uuid,
  constraint brain_approvals_requested_by_fkey foreign key (requested_by) references auth.users(id),
  constraint brain_approvals_decided_by_fkey foreign key (decided_by) references auth.users(id)
);
create table public.brain_audit_log (
  id bigint generated always as identity primary key,
  actor_user_id uuid,
  constraint brain_audit_log_actor_user_id_fkey foreign key (actor_user_id) references auth.users(id)
);
create table public.brain_memory (
  id bigint generated always as identity primary key,
  created_by uuid not null,
  constraint brain_memory_created_by_fkey foreign key (created_by) references auth.users(id)
);
create table public.brain_settings (
  id bigint generated always as identity primary key,
  updated_by uuid,
  constraint brain_settings_updated_by_fkey foreign key (updated_by) references auth.users(id)
);
create table public.brain_tasks (
  id bigint generated always as identity primary key,
  created_by uuid not null,
  constraint brain_tasks_created_by_fkey foreign key (created_by) references auth.users(id)
);

insert into auth.users(id) values ('11111111-1111-4111-8111-111111111111');
insert into public.brain_approvals(requested_by, decided_by) values
  ('11111111-1111-4111-8111-111111111111','11111111-1111-4111-8111-111111111111');
insert into public.brain_audit_log(actor_user_id) values ('11111111-1111-4111-8111-111111111111');
insert into public.brain_memory(created_by) values ('11111111-1111-4111-8111-111111111111');
insert into public.brain_settings(updated_by) values ('11111111-1111-4111-8111-111111111111');
insert into public.brain_tasks(created_by) values ('11111111-1111-4111-8111-111111111111');

\ir ../migrations/20261215040000_cashup_auth_account_deletion_history.sql

delete from auth.users where id = '11111111-1111-4111-8111-111111111111';

do $$
begin
  if (select count(*) from public.brain_approvals) <> 1
     or (select count(*) from public.brain_audit_log) <> 1
     or (select count(*) from public.brain_memory) <> 1
     or (select count(*) from public.brain_settings) <> 1
     or (select count(*) from public.brain_tasks) <> 1 then
    raise exception 'Historical BRAIN records were unexpectedly deleted';
  end if;

  if exists (select 1 from public.brain_approvals where requested_by is not null or decided_by is not null)
     or exists (select 1 from public.brain_audit_log where actor_user_id is not null)
     or exists (select 1 from public.brain_memory where created_by is not null)
     or exists (select 1 from public.brain_settings where updated_by is not null)
     or exists (select 1 from public.brain_tasks where created_by is not null) then
    raise exception 'Auth user references were not anonymized to NULL';
  end if;
end;
$$;

select 'PASS: Auth deletion preserves BRAIN history and nulls actor references.' as result;

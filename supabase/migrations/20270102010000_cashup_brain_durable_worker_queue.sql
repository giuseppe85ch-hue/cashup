-- CASHUP BRAIN durable worker queue.
-- Branch-only migration proposal. Do not apply to production without explicit approval.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists private.brain_jobs (
  id uuid primary key default gen_random_uuid(),
  idempotency_key text not null unique check (char_length(idempotency_key) between 8 and 180),
  payload_schema_version smallint not null default 1 check (payload_schema_version=1),
  division_id smallint not null check (division_id between 1 and 33),
  task_type text not null check (task_type ~ '^[a-z][a-z0-9_.-]{1,79}$'),
  payload jsonb not null default '{}'::jsonb
    check (jsonb_typeof(payload)='object' and octet_length(payload::text)<=64000),
  status text not null default 'queued'
    check (status in ('queued','leased','succeeded','retry_wait','dead_letter','cancelled')),
  priority smallint not null default 100 check (priority between 0 and 1000),
  attempts integer not null default 0 check (attempts between 0 and 10),
  max_attempts integer not null default 10 check (max_attempts between 1 and 10),
  available_at timestamptz not null default now(),
  lease_owner text,
  lease_token uuid,
  lease_expires_at timestamptz,
  heartbeat_at timestamptz,
  result jsonb check (result is null or jsonb_typeof(result)='object'),
  last_error text check (last_error is null or char_length(last_error)<=4000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  completed_at timestamptz,
  check ((status='leased') = (lease_owner is not null and lease_token is not null and lease_expires_at is not null)),
  check (status<>'succeeded' or completed_at is not null)
);

create index if not exists brain_jobs_claim_idx
  on private.brain_jobs(priority asc, available_at asc, created_at asc, id)
  where status in ('queued','retry_wait');
create index if not exists brain_jobs_lease_expiry_idx
  on private.brain_jobs(lease_expires_at) where status='leased';
create index if not exists brain_jobs_division_status_idx
  on private.brain_jobs(division_id,status,created_at desc);


-- Registered worker identities and explicit division/task scopes.
create table if not exists private.brain_worker_registry (
  worker_id text primary key check (worker_id ~ '^[A-Za-z0-9_.:-]{3,120}
revoke all on private.brain_jobs from public, anon, authenticated;
grant select,insert,update on private.brain_jobs to service_role;

create or replace function public.cashup_brain_enqueue_job(
  p_idempotency_key text,
  p_division_id smallint,
  p_task_type text,
  p_payload jsonb default '{}'::jsonb,
  p_priority smallint default 100
) returns uuid
language plpgsql security definer
set search_path = pg_catalog, public, private
as $$
declare
  v_id uuid;
begin
  if auth.uid() is null or not exists (
    select 1 from public.brain_founders f
    where f.user_id=auth.uid() and f.active=true
  ) then
    raise exception 'active_founder_required' using errcode='42501';
  end if;

  if coalesce((
    select (setting_value #>> '{}')::boolean
    from public.brain_settings where setting_key='emergency_stop'
  ), true) then
    raise exception 'brain_emergency_stop_enabled' using errcode='55000';
  end if;

  if p_idempotency_key is null or char_length(p_idempotency_key) not between 8 and 180
     or p_division_id is null or p_division_id not between 1 and 33
     or p_task_type is null or p_task_type !~ '^[a-z][a-z0-9_.-]{1,79}$'
     or jsonb_typeof(coalesce(p_payload,'{}'::jsonb)) <> 'object'
     or octet_length(coalesce(p_payload,'{}'::jsonb)::text)>64000
     or p_priority is null or p_priority not between 0 and 1000 then
    raise exception 'invalid_job_input' using errcode='22023';
  end if;

  insert into private.brain_jobs(idempotency_key,division_id,task_type,payload,priority)
  values(p_idempotency_key,p_division_id,p_task_type,coalesce(p_payload,'{}'::jsonb),p_priority)
  on conflict(idempotency_key) do update set idempotency_key=excluded.idempotency_key
  returning id into v_id;

  return v_id;
end;
$$;

create or replace function public.cashup_brain_claim_jobs(
  p_worker_id text,
  p_limit integer default 1,
  p_lease_seconds integer default 120
) returns table (
  id uuid,
  division_id smallint,
  task_type text,
  payload jsonb,
  priority smallint,
  attempts integer,
  lease_token uuid,
  lease_expires_at timestamptz
)
language plpgsql
security definer
set search_path = pg_catalog, public, private
as $$
declare
  v_registry private.brain_worker_registry%rowtype;
  v_last_division smallint;
  v_division smallint;
begin
  if coalesce(current_setting('request.jwt.claim.role',true),'') <> 'service_role' then
    raise exception 'worker_service_role_required' using errcode='42501';
  end if;
  if coalesce((select (setting_value #>> '{}')::boolean from public.brain_settings where setting_key='emergency_stop'),true) then
    raise exception 'brain_emergency_stop_enabled' using errcode='55000';
  end if;
  if p_worker_id is null or p_limit not between 1 and 20 or p_lease_seconds not between 15 and 900 then
    raise exception 'invalid_worker_claim' using errcode='22023';
  end if;
  select * into v_registry from private.brain_worker_registry
   where worker_id=p_worker_id and active=true and revoked_at is null;
  if not found then raise exception 'worker_identity_not_registered_or_revoked' using errcode='42501'; end if;
  if p_limit>v_registry.max_batch then raise exception 'worker_batch_limit_exceeded' using errcode='22023'; end if;

  select last_division into v_last_division from private.brain_dispatch_cursor
   where singleton=true for update;
  select j.division_id into v_division
  from private.brain_jobs j
  join private.brain_division_limits dl on dl.division_id=j.division_id
  where j.status in ('queued','retry_wait')
    and j.available_at<=now()
    and j.attempts<j.max_attempts
    and j.division_id=any(v_registry.allowed_divisions)
    and j.task_type=any(v_registry.allowed_task_types)
    and (select count(*) from private.brain_jobs active_jobs
         where active_jobs.division_id=j.division_id and active_jobs.status='leased'
           and active_jobs.lease_expires_at>now()) < dl.max_active_jobs
  group by j.division_id
  order by mod(j.division_id-v_last_division+33,33), min(j.priority), min(j.created_at), j.division_id
  limit 1;

  if v_division is null then return; end if;
  update private.brain_dispatch_cursor set last_division=v_division where singleton=true;
  return query
  with candidates as (
    select j.id from private.brain_jobs j
    where j.division_id=v_division and j.status in ('queued','retry_wait')
      and j.available_at<=now() and j.attempts<j.max_attempts
      and j.task_type=any(v_registry.allowed_task_types)
    order by j.priority asc,j.available_at asc,j.created_at asc,j.id asc
    for update skip locked limit p_limit
  )
  update private.brain_jobs j
  set status='leased', attempts=j.attempts+1, lease_owner=p_worker_id,
      lease_token=gen_random_uuid(), lease_expires_at=now()+make_interval(secs=>p_lease_seconds),
      heartbeat_at=now(), updated_at=now()
  from candidates c where j.id=c.id
  returning j.id,j.division_id,j.task_type,j.payload,j.priority,j.attempts,j.lease_token,j.lease_expires_at;
end;
$$;

create or replace function public.cashup_brain_heartbeat_job(
  p_job_id uuid,
  p_worker_id text,
  p_lease_token uuid,
  p_lease_seconds integer default 120
) returns boolean
language plpgsql security definer
set search_path = pg_catalog, public, private
as $$
declare
  v_count integer;
begin
  if coalesce(current_setting('request.jwt.claim.role',true),'') <> 'service_role' then
    raise exception 'worker_service_role_required' using errcode='42501';
  end if;
  if p_lease_seconds not between 15 and 900 then
    raise exception 'invalid_lease_duration' using errcode='22023';
  end if;

  update private.brain_jobs
  set heartbeat_at=now(),
      lease_expires_at=now()+make_interval(secs=>p_lease_seconds),
      updated_at=now()
  where id=p_job_id
    and status='leased'
    and lease_owner=p_worker_id
    and lease_token=p_lease_token
    and lease_expires_at>now();

  get diagnostics v_count=row_count;
  return v_count=1;
end;
$$;

create or replace function public.cashup_brain_complete_job(
  p_job_id uuid,
  p_worker_id text,
  p_lease_token uuid,
  p_result jsonb default '{}'::jsonb
) returns boolean
language plpgsql security definer
set search_path = pg_catalog, public, private
as $$
declare
  v_count integer;
begin
  if coalesce(current_setting('request.jwt.claim.role',true),'') <> 'service_role' then
    raise exception 'worker_service_role_required' using errcode='42501';
  end if;
  if jsonb_typeof(coalesce(p_result,'{}'::jsonb))<>'object'
     or octet_length(coalesce(p_result,'{}'::jsonb)::text)>64000 then
    raise exception 'invalid_job_result' using errcode='22023';
  end if;

  update private.brain_jobs
  set status='succeeded',
      result=coalesce(p_result,'{}'::jsonb),
      completed_at=now(),
      lease_owner=null,
      lease_token=null,
      lease_expires_at=null,
      updated_at=now()
  where id=p_job_id
    and status='leased'
    and lease_owner=p_worker_id
    and lease_token=p_lease_token
    and lease_expires_at>now();

  get diagnostics v_count=row_count;
  return v_count=1;
end;
$$;

create or replace function public.cashup_brain_fail_job(
  p_job_id uuid,
  p_worker_id text,
  p_lease_token uuid,
  p_error text,
  p_retry_seconds integer default 30
) returns text
language plpgsql security definer
set search_path = pg_catalog, public, private
as $$
declare
  v_status text;
begin
  if coalesce(current_setting('request.jwt.claim.role',true),'') <> 'service_role' then
    raise exception 'worker_service_role_required' using errcode='42501';
  end if;
  if p_retry_seconds not between 1 and 86400 then
    raise exception 'invalid_retry_delay' using errcode='22023';
  end if;

  update private.brain_jobs
  set status=case when attempts>=max_attempts then 'dead_letter' else 'retry_wait' end,
      available_at=case when attempts>=max_attempts then available_at else now()+make_interval(secs=>least(3600,greatest(15,p_retry_seconds)::numeric * power(2,least(attempts-1,8)) * (0.5+random()))::integer) end,
      last_error=left(coalesce(p_error,'worker_failure'),4000),
      lease_owner=null,
      lease_token=null,
      lease_expires_at=null,
      updated_at=now()
  where id=p_job_id
    and status='leased'
    and lease_owner=p_worker_id
    and lease_token=p_lease_token
    and lease_expires_at>now()
  returning status into v_status;

  return v_status;
end;
$$;

-- Expired leases are requeued or dead-lettered by an explicitly invoked service-role worker.
create or replace function public.cashup_brain_reap_expired_jobs(
  p_limit integer default 100
) returns integer
language plpgsql security definer
set search_path = pg_catalog, public, private
as $$
declare
  v_count integer;
begin
  if coalesce(current_setting('request.jwt.claim.role',true),'') <> 'service_role' then
    raise exception 'worker_service_role_required' using errcode='42501';
  end if;
  if p_limit not between 1 and 500 then
    raise exception 'invalid_reap_limit' using errcode='22023';
  end if;

  with expired as (
    select id
    from private.brain_jobs
    where status='leased' and lease_expires_at<=now()
    order by lease_expires_at,id
    for update skip locked
    limit p_limit
  )
  update private.brain_jobs j
  set status=case when j.attempts>=j.max_attempts then 'dead_letter' else 'retry_wait' end,
      available_at=case when j.attempts>=j.max_attempts then j.available_at else now()+make_interval(secs=>least(3600,(15 * power(2,least(j.attempts-1,8)) * (0.5+random()))::integer)) end,
      last_error='worker_lease_expired',
      lease_owner=null,
      lease_token=null,
      lease_expires_at=null,
      updated_at=now()
  from expired e
  where j.id=e.id;

  get diagnostics v_count=row_count;
  return v_count;
end;
$$;


create or replace function public.cashup_brain_cancel_job(p_job_id uuid)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, public, private
as $
declare v_count integer;
begin
  if auth.uid() is null or not exists (
    select 1 from public.brain_founders f where f.user_id=auth.uid() and f.active=true
  ) then raise exception 'active_founder_required' using errcode='42501'; end if;
  if coalesce((select (setting_value #>> '{}')::boolean from public.brain_settings where setting_key='emergency_stop'),true) then
    raise exception 'brain_emergency_stop_enabled' using errcode='55000';
  end if;
  update private.brain_jobs set status='cancelled',updated_at=now()
  where id=p_job_id and status in ('queued','retry_wait');
  get diagnostics v_count=row_count;
  return v_count=1;
end;
$;
revoke all on function public.cashup_brain_cancel_job(uuid) from public,anon;
grant execute on function public.cashup_brain_cancel_job(uuid) to authenticated;

revoke all on function public.cashup_brain_enqueue_job(text,smallint,text,jsonb,smallint) from public,anon;
revoke all on function public.cashup_brain_claim_jobs(text,integer,integer) from public,anon,authenticated;
revoke all on function public.cashup_brain_heartbeat_job(uuid,text,uuid,integer) from public,anon,authenticated;
revoke all on function public.cashup_brain_complete_job(uuid,text,uuid,jsonb) from public,anon,authenticated;
revoke all on function public.cashup_brain_fail_job(uuid,text,uuid,text,integer) from public,anon,authenticated;
revoke all on function public.cashup_brain_reap_expired_jobs(integer) from public,anon,authenticated;

grant execute on function public.cashup_brain_enqueue_job(text,smallint,text,jsonb,smallint) to authenticated;
grant execute on function public.cashup_brain_claim_jobs(text,integer,integer) to service_role;
grant execute on function public.cashup_brain_heartbeat_job(uuid,text,uuid,integer) to service_role;
grant execute on function public.cashup_brain_complete_job(uuid,text,uuid,jsonb) to service_role;
grant execute on function public.cashup_brain_fail_job(uuid,text,uuid,text,integer) to service_role;
grant execute on function public.cashup_brain_reap_expired_jobs(integer) to service_role;
),
  allowed_divisions smallint[] not null check (cardinality(allowed_divisions) between 1 and 33 and allowed_divisions <@ ARRAY[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33]::smallint[]),
  allowed_task_types text[] not null check (cardinality(allowed_task_types) between 1 and 20),
  max_batch integer not null default 5 check (max_batch between 1 and 5),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  revoked_at timestamptz,
  check ((active and revoked_at is null) or (not active and revoked_at is not null))
);
create table if not exists private.brain_division_limits (
  division_id smallint primary key check (division_id between 1 and 33),
  max_active_jobs integer not null default 5 check (max_active_jobs between 1 and 20)
);
insert into private.brain_division_limits(division_id)
select n::smallint from generate_series(1,33) n
on conflict (division_id) do nothing;
create table if not exists private.brain_dispatch_cursor (
  singleton boolean primary key default true check (singleton),
  last_division smallint not null default 33 check (last_division between 1 and 33)
);
insert into private.brain_dispatch_cursor(singleton,last_division)
values(true,33) on conflict(singleton) do nothing;

-- Minimal metadata-only audit: never copies payload/result/error text.
create table if not exists private.brain_job_events (
  event_id bigint generated always as identity primary key,
  job_id uuid not null,
  event_type text not null check (event_type in ('enqueued','claimed','heartbeat','retried','succeeded','dead_letter','cancelled','lease_recovered')),
  division_id smallint not null check (division_id between 1 and 33),
  worker_id text,
  old_status text,
  new_status text not null,
  attempts integer not null,
  payload_schema_version smallint not null,
  occurred_at timestamptz not null default now()
);
create index if not exists brain_job_events_job_time_idx
  on private.brain_job_events(job_id,occurred_at,event_id);

create or replace function private.brain_jobs_audit_event()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, private
as $
declare
  v_event text;
begin
  if tg_op='INSERT' then
    v_event := 'enqueued';
  elsif new.status='leased' and old.status<>'leased' then
    v_event := 'claimed';
  elsif new.status='leased' and old.heartbeat_at is distinct from new.heartbeat_at then
    v_event := 'heartbeat';
  elsif new.status='succeeded' then
    v_event := 'succeeded';
  elsif new.status='dead_letter' then
    v_event := case when old.status='leased' then 'dead_letter' else 'lease_recovered' end;
  elsif new.status='cancelled' then
    v_event := 'cancelled';
  elsif new.status='retry_wait' then
    v_event := case when old.status='leased' then 'retried' else 'lease_recovered' end;
  else
    return new;
  end if;
  insert into private.brain_job_events(job_id,event_type,division_id,worker_id,old_status,new_status,attempts,payload_schema_version)
  values(new.id,v_event,new.division_id,case when tg_op='INSERT' then new.lease_owner else coalesce(new.lease_owner,old.lease_owner) end,case when tg_op='INSERT' then null else old.status end,
    new.status,new.attempts,new.payload_schema_version);
  return new;
end;
$;
drop trigger if exists brain_jobs_audit_after_change on private.brain_jobs;
create trigger brain_jobs_audit_after_change
after insert or update on private.brain_jobs
for each row execute function private.brain_jobs_audit_event();

create or replace function private.brain_job_events_immutable()
returns trigger
language plpgsql
set search_path = pg_catalog, private
as $
begin
  raise exception 'brain_job_events_are_append_only' using errcode='55000';
end;
$;
drop trigger if exists brain_job_events_no_mutation on private.brain_job_events;
create trigger brain_job_events_no_mutation
before update or delete or truncate on private.brain_job_events
for each row execute function private.brain_job_events_immutable();

alter table private.brain_worker_registry enable row level security;
alter table private.brain_division_limits enable row level security;
alter table private.brain_dispatch_cursor enable row level security;
alter table private.brain_job_events enable row level security;
revoke all on private.brain_worker_registry,private.brain_division_limits,private.brain_dispatch_cursor,private.brain_job_events from public,anon,authenticated;
revoke all on function private.brain_jobs_audit_event() from public,anon,authenticated;
revoke all on function private.brain_job_events_immutable() from public,anon,authenticated;

alter table private.brain_jobs enable row level security;
revoke all on private.brain_jobs from public, anon, authenticated;
grant select,insert,update on private.brain_jobs to service_role;

create or replace function public.cashup_brain_enqueue_job(
  p_idempotency_key text,
  p_division_id smallint,
  p_task_type text,
  p_payload jsonb default '{}'::jsonb,
  p_priority smallint default 100
) returns uuid
language plpgsql security definer
set search_path = pg_catalog, public, private
as $$
declare
  v_id uuid;
begin
  if auth.uid() is null or not exists (
    select 1 from public.brain_founders f
    where f.user_id=auth.uid() and f.active=true
  ) then
    raise exception 'active_founder_required' using errcode='42501';
  end if;

  if coalesce((
    select (setting_value #>> '{}')::boolean
    from public.brain_settings where setting_key='emergency_stop'
  ), true) then
    raise exception 'brain_emergency_stop_enabled' using errcode='55000';
  end if;

  if p_idempotency_key is null or char_length(p_idempotency_key) not between 8 and 180
     or p_division_id is null or p_division_id not between 1 and 33
     or p_task_type is null or p_task_type !~ '^[a-z][a-z0-9_.-]{1,79}$'
     or jsonb_typeof(coalesce(p_payload,'{}'::jsonb)) <> 'object'
     or octet_length(coalesce(p_payload,'{}'::jsonb)::text)>64000
     or p_priority is null or p_priority not between 0 and 1000 then
    raise exception 'invalid_job_input' using errcode='22023';
  end if;

  insert into private.brain_jobs(idempotency_key,division_id,task_type,payload,priority)
  values(p_idempotency_key,p_division_id,p_task_type,coalesce(p_payload,'{}'::jsonb),p_priority)
  on conflict(idempotency_key) do update set idempotency_key=excluded.idempotency_key
  returning id into v_id;

  return v_id;
end;
$$;

create or replace function public.cashup_brain_claim_jobs(
  p_worker_id text,
  p_limit integer default 1,
  p_lease_seconds integer default 120
) returns table (
  id uuid,
  division_id smallint,
  task_type text,
  payload jsonb,
  priority smallint,
  attempts integer,
  lease_token uuid,
  lease_expires_at timestamptz
)
language plpgsql security definer
set search_path = pg_catalog, public, private
as $$
begin
  if coalesce(current_setting('request.jwt.claim.role',true),'') <> 'service_role' then
    raise exception 'worker_service_role_required' using errcode='42501';
  end if;

  -- Emergency stop must block claims for already-enqueued jobs as well.
  if coalesce((
    select (setting_value #>> '{}')::boolean
    from public.brain_settings where setting_key='emergency_stop'
  ), true) then
    raise exception 'brain_emergency_stop_enabled' using errcode='55000';
  end if;

  if p_worker_id is null or p_worker_id !~ '^[A-Za-z0-9_.:-]{3,120}$'
     or p_limit not between 1 and 20
     or p_lease_seconds not between 15 and 900 then
    raise exception 'invalid_worker_claim' using errcode='22023';
  end if;

  return query
  with candidates as (
    select j.id
    from private.brain_jobs j
    where j.status in ('queued','retry_wait')
      and j.available_at<=now()
      and j.attempts<j.max_attempts
    order by j.priority asc,j.available_at asc,j.created_at asc,j.id asc
    for update skip locked
    limit p_limit
  )
  update private.brain_jobs j
  set status='leased',
      attempts=j.attempts+1,
      lease_owner=p_worker_id,
      lease_token=gen_random_uuid(),
      lease_expires_at=now()+make_interval(secs=>p_lease_seconds),
      heartbeat_at=now(),
      updated_at=now()
  from candidates c
  where j.id=c.id
  returning j.id,j.division_id,j.task_type,j.payload,j.priority,j.attempts,j.lease_token,j.lease_expires_at;
end;
$$;

create or replace function public.cashup_brain_heartbeat_job(
  p_job_id uuid,
  p_worker_id text,
  p_lease_token uuid,
  p_lease_seconds integer default 120
) returns boolean
language plpgsql security definer
set search_path = pg_catalog, public, private
as $$
declare
  v_count integer;
begin
  if coalesce(current_setting('request.jwt.claim.role',true),'') <> 'service_role' then
    raise exception 'worker_service_role_required' using errcode='42501';
  end if;
  if p_lease_seconds not between 15 and 900 then
    raise exception 'invalid_lease_duration' using errcode='22023';
  end if;

  update private.brain_jobs
  set heartbeat_at=now(),
      lease_expires_at=now()+make_interval(secs=>p_lease_seconds),
      updated_at=now()
  where id=p_job_id
    and status='leased'
    and lease_owner=p_worker_id
    and lease_token=p_lease_token
    and lease_expires_at>now();

  get diagnostics v_count=row_count;
  return v_count=1;
end;
$$;

create or replace function public.cashup_brain_complete_job(
  p_job_id uuid,
  p_worker_id text,
  p_lease_token uuid,
  p_result jsonb default '{}'::jsonb
) returns boolean
language plpgsql security definer
set search_path = pg_catalog, public, private
as $$
declare
  v_count integer;
begin
  if coalesce(current_setting('request.jwt.claim.role',true),'') <> 'service_role' then
    raise exception 'worker_service_role_required' using errcode='42501';
  end if;
  if jsonb_typeof(coalesce(p_result,'{}'::jsonb))<>'object'
     or octet_length(coalesce(p_result,'{}'::jsonb)::text)>64000 then
    raise exception 'invalid_job_result' using errcode='22023';
  end if;

  update private.brain_jobs
  set status='succeeded',
      result=coalesce(p_result,'{}'::jsonb),
      completed_at=now(),
      lease_owner=null,
      lease_token=null,
      lease_expires_at=null,
      updated_at=now()
  where id=p_job_id
    and status='leased'
    and lease_owner=p_worker_id
    and lease_token=p_lease_token
    and lease_expires_at>now();

  get diagnostics v_count=row_count;
  return v_count=1;
end;
$$;

create or replace function public.cashup_brain_fail_job(
  p_job_id uuid,
  p_worker_id text,
  p_lease_token uuid,
  p_error text,
  p_retry_seconds integer default 30
) returns text
language plpgsql security definer
set search_path = pg_catalog, public, private
as $$
declare
  v_status text;
begin
  if coalesce(current_setting('request.jwt.claim.role',true),'') <> 'service_role' then
    raise exception 'worker_service_role_required' using errcode='42501';
  end if;
  if p_retry_seconds not between 1 and 86400 then
    raise exception 'invalid_retry_delay' using errcode='22023';
  end if;

  update private.brain_jobs
  set status=case when attempts>=max_attempts then 'dead_letter' else 'retry_wait' end,
      available_at=case when attempts>=max_attempts then available_at else now()+make_interval(secs=>p_retry_seconds) end,
      last_error=left(coalesce(p_error,'worker_failure'),4000),
      lease_owner=null,
      lease_token=null,
      lease_expires_at=null,
      updated_at=now()
  where id=p_job_id
    and status='leased'
    and lease_owner=p_worker_id
    and lease_token=p_lease_token
    and lease_expires_at>now()
  returning status into v_status;

  return v_status;
end;
$$;

-- Expired leases are requeued or dead-lettered by an explicitly invoked service-role worker.
create or replace function public.cashup_brain_reap_expired_jobs(
  p_limit integer default 100
) returns integer
language plpgsql security definer
set search_path = pg_catalog, public, private
as $$
declare
  v_count integer;
begin
  if coalesce(current_setting('request.jwt.claim.role',true),'') <> 'service_role' then
    raise exception 'worker_service_role_required' using errcode='42501';
  end if;
  if p_limit not between 1 and 500 then
    raise exception 'invalid_reap_limit' using errcode='22023';
  end if;

  with expired as (
    select id
    from private.brain_jobs
    where status='leased' and lease_expires_at<=now()
    order by lease_expires_at,id
    for update skip locked
    limit p_limit
  )
  update private.brain_jobs j
  set status=case when j.attempts>=j.max_attempts then 'dead_letter' else 'retry_wait' end,
      available_at=case when j.attempts>=j.max_attempts then j.available_at else now()+interval '30 seconds' end,
      last_error='worker_lease_expired',
      lease_owner=null,
      lease_token=null,
      lease_expires_at=null,
      updated_at=now()
  from expired e
  where j.id=e.id;

  get diagnostics v_count=row_count;
  return v_count;
end;
$$;

revoke all on function public.cashup_brain_enqueue_job(text,smallint,text,jsonb,smallint) from public,anon;
revoke all on function public.cashup_brain_claim_jobs(text,integer,integer) from public,anon,authenticated;
revoke all on function public.cashup_brain_heartbeat_job(uuid,text,uuid,integer) from public,anon,authenticated;
revoke all on function public.cashup_brain_complete_job(uuid,text,uuid,jsonb) from public,anon,authenticated;
revoke all on function public.cashup_brain_fail_job(uuid,text,uuid,text,integer) from public,anon,authenticated;
revoke all on function public.cashup_brain_reap_expired_jobs(integer) from public,anon,authenticated;

grant execute on function public.cashup_brain_enqueue_job(text,smallint,text,jsonb,smallint) to authenticated;
grant execute on function public.cashup_brain_claim_jobs(text,integer,integer) to service_role;
grant execute on function public.cashup_brain_heartbeat_job(uuid,text,uuid,integer) to service_role;
grant execute on function public.cashup_brain_complete_job(uuid,text,uuid,jsonb) to service_role;
grant execute on function public.cashup_brain_fail_job(uuid,text,uuid,text,integer) to service_role;
grant execute on function public.cashup_brain_reap_expired_jobs(integer) to service_role;

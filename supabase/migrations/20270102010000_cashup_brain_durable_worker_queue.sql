-- CASHUP BRAIN durable worker queue.
-- Branch-only migration proposal. Do not apply to production without explicit approval.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists private.brain_jobs (
  id uuid primary key default gen_random_uuid(),
  idempotency_key text not null unique check (char_length(idempotency_key) between 8 and 180),
  division_id smallint not null check (division_id between 1 and 33),
  task_type text not null check (task_type ~ '^[a-z][a-z0-9_.-]{1,79}$'),
  payload jsonb not null default '{}'::jsonb check (jsonb_typeof(payload)='object' and octet_length(payload::text)<=64000),
  status text not null default 'queued' check (status in ('queued','leased','succeeded','retry_wait','dead_letter','cancelled')),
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
  on private.brain_jobs(priority asc, available_at asc, created_at asc)
  where status in ('queued','retry_wait');
create index if not exists brain_jobs_lease_expiry_idx
  on private.brain_jobs(lease_expires_at) where status='leased';
create index if not exists brain_jobs_division_status_idx
  on private.brain_jobs(division_id,status,created_at desc);

alter table private.brain_jobs enable row level security;
revoke all on private.brain_jobs from public, anon, authenticated;
grant select,insert,update on private.brain_jobs to service_role;

create or replace function public.cashup_brain_enqueue_job(
  p_idempotency_key text, p_division_id smallint, p_task_type text,
  p_payload jsonb default '{}'::jsonb, p_priority smallint default 100
) returns uuid
language plpgsql security definer
set search_path = pg_catalog, public, private
as $$
declare v_id uuid;
begin
  if auth.uid() is null or not exists (
    select 1 from public.brain_founders f where f.user_id=auth.uid() and f.active=true
  ) then raise exception 'active_founder_required' using errcode='42501'; end if;
  if coalesce((select (setting_value #>> '{}')::boolean from public.brain_settings where setting_key='emergency_stop'),true) then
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
  p_worker_id text, p_limit integer default 1, p_lease_seconds integer default 120
) returns table (
  id uuid, division_id smallint, task_type text, payload jsonb,
  priority smallint, attempts integer, lease_token uuid, lease_expires_at timestamptz
)
language plpgsql security definer
set search_path = pg_catalog, private
as $$
begin
  if coalesce(auth.role(),'') <> 'service_role' then raise exception 'worker_service_role_required' using errcode='42501'; end if;
  if coalesce((select (setting_value #>> '{}')::boolean from public.brain_settings where setting_key='emergency_stop'),true) then
    raise exception 'brain_emergency_stop_enabled' using errcode='55000';
  end if;
  if p_worker_id is null or p_worker_id !~ '^[A-Za-z0-9_.:-]{3,120}
     or p_limit not between 1 and 20 or p_lease_seconds not between 15 and 900 then
    raise exception 'invalid_worker_claim' using errcode='22023';
  end if;
  return query
  with candidates as (
    select j.id from private.brain_jobs j
    where j.status in ('queued','retry_wait') and j.available_at<=now() and j.attempts<j.max_attempts
    order by j.priority asc,j.available_at asc,j.created_at asc
    for update skip locked limit p_limit
  )
  update private.brain_jobs j set
    status='leased', attempts=j.attempts+1, lease_owner=p_worker_id,
    lease_token=gen_random_uuid(), lease_expires_at=now()+make_interval(secs=>p_lease_seconds),
    heartbeat_at=now(), updated_at=now()
  from candidates c where j.id=c.id
  returning j.id,j.division_id,j.task_type,j.payload,j.priority,j.attempts,j.lease_token,j.lease_expires_at;
end;
$$;

create or replace function public.cashup_brain_heartbeat_job(
  p_job_id uuid,p_worker_id text,p_lease_token uuid,p_lease_seconds integer default 120
) returns boolean language plpgsql security definer
set search_path=pg_catalog,private
as $$
declare v_count integer;
begin
  if coalesce(auth.role(),'')<>'service_role' then raise exception 'worker_service_role_required' using errcode='42501'; end if;
  if p_lease_seconds not between 15 and 900 then raise exception 'invalid_lease_duration' using errcode='22023'; end if;
  update private.brain_jobs set heartbeat_at=now(),lease_expires_at=now()+make_interval(secs=>p_lease_seconds),updated_at=now()
  where id=p_job_id and status='leased' and lease_owner=p_worker_id and lease_token=p_lease_token and lease_expires_at>now();
  get diagnostics v_count=row_count;
  return v_count=1;
end;
$$;

create or replace function public.cashup_brain_complete_job(
  p_job_id uuid,p_worker_id text,p_lease_token uuid,p_result jsonb default '{}'::jsonb
) returns boolean language plpgsql security definer
set search_path=pg_catalog,private
as $$
declare v_count integer;
begin
  if coalesce(auth.role(),'')<>'service_role' then raise exception 'worker_service_role_required' using errcode='42501'; end if;
  if jsonb_typeof(coalesce(p_result,'{}'::jsonb))<>'object' or octet_length(coalesce(p_result,'{}'::jsonb)::text)>64000 then
    raise exception 'invalid_job_result' using errcode='22023'; end if;
  update private.brain_jobs set status='succeeded',result=coalesce(p_result,'{}'::jsonb),
    completed_at=now(),lease_owner=null,lease_token=null,lease_expires_at=null,updated_at=now()
  where id=p_job_id and status='leased' and lease_owner=p_worker_id and lease_token=p_lease_token and lease_expires_at>now();
  get diagnostics v_count=row_count;
  return v_count=1;
end;
$$;

create or replace function public.cashup_brain_fail_job(
  p_job_id uuid,p_worker_id text,p_lease_token uuid,p_error text,p_retry_seconds integer default 30
) returns text language plpgsql security definer
set search_path=pg_catalog,private
as $$
declare v_status text;
begin
  if coalesce(auth.role(),'')<>'service_role' then raise exception 'worker_service_role_required' using errcode='42501'; end if;
  if p_retry_seconds not between 1 and 86400 then raise exception 'invalid_retry_delay' using errcode='22023'; end if;
  update private.brain_jobs set
    status=case when attempts>=max_attempts then 'dead_letter' else 'retry_wait' end,
    available_at=case when attempts>=max_attempts then available_at else now()+make_interval(secs=>p_retry_seconds) end,
    last_error=left(coalesce(p_error,'worker_failure'),4000),
    lease_owner=null,lease_token=null,lease_expires_at=null,updated_at=now()
  where id=p_job_id and status='leased' and lease_owner=p_worker_id and lease_token=p_lease_token and lease_expires_at>now()
  returning status into v_status;
  return v_status;
end;
$$;

-- Expired leases are requeued or dead-lettered by an explicitly invoked service-role worker.
create or replace function public.cashup_brain_reap_expired_jobs(p_limit integer default 100)
returns integer language plpgsql security definer
set search_path=pg_catalog,private
as $$
declare v_count integer;
begin
  if coalesce(auth.role(),'')<>'service_role' then raise exception 'worker_service_role_required' using errcode='42501'; end if;
  if p_limit not between 1 and 500 then raise exception 'invalid_reap_limit' using errcode='22023'; end if;
  with expired as (
    select id from private.brain_jobs where status='leased' and lease_expires_at<=now()
    order by lease_expires_at for update skip locked limit p_limit
  )
  update private.brain_jobs j set
    status=case when j.attempts>=j.max_attempts then 'dead_letter' else 'retry_wait' end,
    available_at=case when j.attempts>=j.max_attempts then j.available_at else now()+interval '30 seconds' end,
    last_error='worker_lease_expired',lease_owner=null,lease_token=null,lease_expires_at=null,updated_at=now()
  from expired e where j.id=e.id;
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

     or p_limit not between 1 and 20 or p_lease_seconds not between 15 and 900 then
    raise exception 'invalid_worker_claim' using errcode='22023';
  end if;
  return query
  with candidates as (
    select j.id from private.brain_jobs j
    where j.status in ('queued','retry_wait') and j.available_at<=now() and j.attempts<j.max_attempts
    order by j.priority asc,j.available_at asc,j.created_at asc
    for update skip locked limit p_limit
  )
  update private.brain_jobs j set
    status='leased', attempts=j.attempts+1, lease_owner=p_worker_id,
    lease_token=gen_random_uuid(), lease_expires_at=now()+make_interval(secs=>p_lease_seconds),
    heartbeat_at=now(), updated_at=now()
  from candidates c where j.id=c.id
  returning j.id,j.division_id,j.task_type,j.payload,j.priority,j.attempts,j.lease_token,j.lease_expires_at;
end;
$$;

create or replace function public.cashup_brain_heartbeat_job(
  p_job_id uuid,p_worker_id text,p_lease_token uuid,p_lease_seconds integer default 120
) returns boolean language plpgsql security definer
set search_path=pg_catalog,private
as $$
declare v_count integer;
begin
  if coalesce(auth.role(),'')<>'service_role' then raise exception 'worker_service_role_required' using errcode='42501'; end if;
  if p_lease_seconds not between 15 and 900 then raise exception 'invalid_lease_duration' using errcode='22023'; end if;
  update private.brain_jobs set heartbeat_at=now(),lease_expires_at=now()+make_interval(secs=>p_lease_seconds),updated_at=now()
  where id=p_job_id and status='leased' and lease_owner=p_worker_id and lease_token=p_lease_token and lease_expires_at>now();
  get diagnostics v_count=row_count;
  return v_count=1;
end;
$$;

create or replace function public.cashup_brain_complete_job(
  p_job_id uuid,p_worker_id text,p_lease_token uuid,p_result jsonb default '{}'::jsonb
) returns boolean language plpgsql security definer
set search_path=pg_catalog,private
as $$
declare v_count integer;
begin
  if coalesce(auth.role(),'')<>'service_role' then raise exception 'worker_service_role_required' using errcode='42501'; end if;
  if jsonb_typeof(coalesce(p_result,'{}'::jsonb))<>'object' or octet_length(coalesce(p_result,'{}'::jsonb)::text)>64000 then
    raise exception 'invalid_job_result' using errcode='22023'; end if;
  update private.brain_jobs set status='succeeded',result=coalesce(p_result,'{}'::jsonb),
    completed_at=now(),lease_owner=null,lease_token=null,lease_expires_at=null,updated_at=now()
  where id=p_job_id and status='leased' and lease_owner=p_worker_id and lease_token=p_lease_token and lease_expires_at>now();
  get diagnostics v_count=row_count;
  return v_count=1;
end;
$$;

create or replace function public.cashup_brain_fail_job(
  p_job_id uuid,p_worker_id text,p_lease_token uuid,p_error text,p_retry_seconds integer default 30
) returns text language plpgsql security definer
set search_path=pg_catalog,private
as $$
declare v_status text;
begin
  if coalesce(auth.role(),'')<>'service_role' then raise exception 'worker_service_role_required' using errcode='42501'; end if;
  if p_retry_seconds not between 1 and 86400 then raise exception 'invalid_retry_delay' using errcode='22023'; end if;
  update private.brain_jobs set
    status=case when attempts>=max_attempts then 'dead_letter' else 'retry_wait' end,
    available_at=case when attempts>=max_attempts then available_at else now()+make_interval(secs=>p_retry_seconds) end,
    last_error=left(coalesce(p_error,'worker_failure'),4000),
    lease_owner=null,lease_token=null,lease_expires_at=null,updated_at=now()
  where id=p_job_id and status='leased' and lease_owner=p_worker_id and lease_token=p_lease_token and lease_expires_at>now()
  returning status into v_status;
  return v_status;
end;
$$;

-- Expired leases are requeued or dead-lettered by an explicitly invoked service-role worker.
create or replace function public.cashup_brain_reap_expired_jobs(p_limit integer default 100)
returns integer language plpgsql security definer
set search_path=pg_catalog,private
as $$
declare v_count integer;
begin
  if coalesce(auth.role(),'')<>'service_role' then raise exception 'worker_service_role_required' using errcode='42501'; end if;
  if p_limit not between 1 and 500 then raise exception 'invalid_reap_limit' using errcode='22023'; end if;
  with expired as (
    select id from private.brain_jobs where status='leased' and lease_expires_at<=now()
    order by lease_expires_at for update skip locked limit p_limit
  )
  update private.brain_jobs j set
    status=case when j.attempts>=j.max_attempts then 'dead_letter' else 'retry_wait' end,
    available_at=case when j.attempts>=j.max_attempts then j.available_at else now()+interval '30 seconds' end,
    last_error='worker_lease_expired',lease_owner=null,lease_token=null,lease_expires_at=null,updated_at=now()
  from expired e where j.id=e.id;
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

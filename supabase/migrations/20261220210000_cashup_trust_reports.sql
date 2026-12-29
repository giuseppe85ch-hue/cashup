-- Authenticated, rate-limited user reports. No public moderation or account-action endpoint.
-- Staff review remains service-role-only until a separately audited operator-role system exists.
create table if not exists public.cashup_trust_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_user_id uuid references auth.users(id) on delete set null,
  category text not null check (category in ('abuse','harassment','fraud','scam','spam','unsafe_content','impersonation','privacy','security','accessibility','other')),
  module_key text not null check (module_key ~ '^[a-z0-9][a-z0-9-]{0,63}$'),
  target_reference text check (target_reference is null or length(target_reference) <= 100),
  summary text not null check (length(btrim(summary)) between 4 and 160),
  details text not null check (length(btrim(details)) between 10 and 2000),
  status text not null default 'received' check (status in ('received','triage','investigating','actioned','dismissed','closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists cashup_trust_reports_reporter_created_idx
  on public.cashup_trust_reports(reporter_user_id, created_at desc);
create index if not exists cashup_trust_reports_status_created_idx
  on public.cashup_trust_reports(status, created_at desc);

alter table public.cashup_trust_reports enable row level security;
revoke all on public.cashup_trust_reports from public, anon, authenticated;
grant select on public.cashup_trust_reports to authenticated;
drop policy if exists "Users read own trust reports" on public.cashup_trust_reports;
create policy "Users read own trust reports"
  on public.cashup_trust_reports for select to authenticated
  using (reporter_user_id = (select auth.uid()));
drop policy if exists "Users submit own trust reports" on public.cashup_trust_reports;
create policy "Users submit own trust reports"
  on public.cashup_trust_reports for insert to authenticated
  with check (reporter_user_id = (select auth.uid()));

-- Rate-limit trigger lives outside exposed schemas. The table policy still binds
-- every insert to auth.uid(); the trigger serializes parallel submissions.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
create or replace function private.cashup_enforce_trust_report_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $trigger$
begin
  if new.reporter_user_id is null or new.reporter_user_id <> (select auth.uid()) then
    raise exception 'Reporter identity mismatch';
  end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(new.reporter_user_id::text, 0));
  if (select count(*) from public.cashup_trust_reports
      where reporter_user_id = new.reporter_user_id
        and created_at > pg_catalog.now() - interval '1 hour') >= 10 then
    raise exception 'Hourly report limit reached';
  end if;
  return new;
end;
$trigger$;
drop trigger if exists cashup_trust_report_rate_limit on public.cashup_trust_reports;
create trigger cashup_trust_report_rate_limit
before insert on public.cashup_trust_reports
for each row execute function private.cashup_enforce_trust_report_rate_limit();

create or replace function public.cashup_submit_trust_report(
  p_category text,
  p_module_key text,
  p_summary text,
  p_details text,
  p_target_reference text default null
)
returns jsonb
language plpgsql
security invoker
set search_path = pg_catalog, public, auth, pg_temp
as $function$
declare
  v_user uuid := auth.uid();
  v_report public.cashup_trust_reports%rowtype;
begin
  if v_user is null then raise exception 'Authentication required'; end if;
  if p_category not in ('abuse','harassment','fraud','scam','spam','unsafe_content','impersonation','privacy','security','accessibility','other') then
    raise exception 'Invalid report category';
  end if;
  if p_module_key is null or p_module_key !~ '^[a-z0-9][a-z0-9-]{0,63}$' then
    raise exception 'Invalid module key';
  end if;
  if p_summary is null or length(btrim(p_summary)) not between 4 and 160 then
    raise exception 'Summary must contain 4 to 160 characters';
  end if;
  if p_details is null or length(btrim(p_details)) not between 10 and 2000 then
    raise exception 'Details must contain 10 to 2000 characters';
  end if;
  if p_target_reference is not null and length(p_target_reference) > 100 then
    raise exception 'Target reference is too long';
  end if;

  insert into public.cashup_trust_reports(
    reporter_user_id, category, module_key, target_reference, summary, details
  ) values (
    v_user, p_category, p_module_key, nullif(btrim(p_target_reference), ''),
    btrim(p_summary), btrim(p_details)
  ) returning * into v_report;

  return jsonb_build_object(
    'success', true,
    'report_id', v_report.id,
    'status', v_report.status,
    'created_at', v_report.created_at
  );
end;
$function$;

revoke all on function public.cashup_submit_trust_report(text,text,text,text,text) from public, anon;
grant execute on function public.cashup_submit_trust_report(text,text,text,text,text) to authenticated;

-- Immutable review history. Client roles cannot read or mutate moderator decisions.
create table if not exists public.cashup_trust_report_events (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.cashup_trust_reports(id) on delete restrict,
  actor_user_id uuid references auth.users(id) on delete set null,
  from_status text not null,
  to_status text not null check (to_status in ('triage','investigating','actioned','dismissed','closed')),
  note text check (note is null or length(note) <= 1000),
  created_at timestamptz not null default now()
);
create index if not exists cashup_trust_report_events_report_created_idx
  on public.cashup_trust_report_events(report_id, created_at desc);
alter table public.cashup_trust_report_events enable row level security;
revoke all on public.cashup_trust_report_events from public, anon, authenticated;
grant select, update on public.cashup_trust_reports to service_role;
grant select, insert on public.cashup_trust_report_events to service_role;
grant insert on public.cashup_trust_reports to authenticated;

create or replace function public.cashup_trust_review_report(
  p_report_id uuid,
  p_actor_user_id uuid,
  p_new_status text,
  p_note text default null
)
returns jsonb
language plpgsql
security invoker
set search_path = pg_catalog, public, auth, pg_temp
as $function$
declare
  v_report public.cashup_trust_reports%rowtype;
begin
  if current_user <> 'service_role' then
    raise exception 'Server role required';
  end if;
  if p_actor_user_id is null then raise exception 'Moderator identity required'; end if;
  if p_new_status not in ('triage','investigating','actioned','dismissed','closed') then
    raise exception 'Invalid review status';
  end if;
  if p_note is not null and length(p_note) > 1000 then raise exception 'Review note too long'; end if;

  select * into v_report from public.cashup_trust_reports
    where id = p_report_id for update;
  if not found then raise exception 'Report not found'; end if;
  if not (
    (v_report.status = 'received' and p_new_status in ('triage','dismissed')) or
    (v_report.status = 'triage' and p_new_status in ('investigating','dismissed')) or
    (v_report.status = 'investigating' and p_new_status in ('actioned','dismissed')) or
    (v_report.status = 'actioned' and p_new_status = 'closed') or
    (v_report.status = 'dismissed' and p_new_status = 'closed')
  ) then raise exception 'Invalid report status transition'; end if;

  insert into public.cashup_trust_report_events(report_id,actor_user_id,from_status,to_status,note)
  values (v_report.id,p_actor_user_id,v_report.status,p_new_status,nullif(btrim(p_note),''));
  update public.cashup_trust_reports set status=p_new_status,updated_at=now()
    where id=v_report.id;

  return jsonb_build_object('success',true,'report_id',v_report.id,'status',p_new_status);
end;
$function$;
revoke all on function public.cashup_trust_review_report(uuid,uuid,text,text) from public, anon, authenticated;
grant execute on function public.cashup_trust_review_report(uuid,uuid,text,text) to service_role;

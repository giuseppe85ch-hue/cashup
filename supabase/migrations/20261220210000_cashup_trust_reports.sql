-- Authenticated, rate-limited user reports. No public moderation or account-action endpoint.
-- Staff review remains service-role-only until a separately audited operator-role system exists.
create table if not exists public.cashup_trust_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_user_id uuid not null references auth.users(id) on delete set null,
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

create or replace function public.cashup_submit_trust_report(
  p_category text,
  p_module_key text,
  p_summary text,
  p_details text,
  p_target_reference text default null
)
returns jsonb
language plpgsql
security definer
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

  -- Serialize submissions per reporter so parallel requests cannot bypass the hourly cap.
  perform pg_advisory_xact_lock(hashtextextended(v_user::text, 0));
  if (select count(*) from public.cashup_trust_reports
      where reporter_user_id = v_user and created_at > now() - interval '1 hour') >= 10 then
    raise exception 'Hourly report limit reached';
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

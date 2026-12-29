-- Codify the verified server-side reward/engagement RPCs and least-privilege grants.
-- These SECURITY DEFINER functions are intentionally callable by authenticated users:
-- they enforce auth.uid() ownership, fixed search_path, and server-side eligibility checks.
-- They never grant points for opening the app alone.
create or replace function public.cashup_claim_verified_ad_reward(p_event_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, auth, pg_temp
as $function$
declare
  v_user uuid := auth.uid();
  v_row public.cashup_ad_reward_events%rowtype;
begin
  if v_user is null then raise exception 'Authentication required'; end if;

  select * into v_row
  from public.cashup_ad_reward_events
  where id = p_event_id
    and user_id = v_user
    and status = 'verified'
    and claimed_at is null
  for update;

  if not found then raise exception 'Ad view not verified or reward already claimed'; end if;

  insert into public.points_ledger(user_id, points, reason, reference_id)
  values (v_user, v_row.reward_points, 'ad_reward', v_row.id::text);

  update public.cashup_ad_reward_events set claimed_at = now() where id = v_row.id;
  return jsonb_build_object('success', true, 'points_awarded', v_row.reward_points);
end;
$function$;

create or replace function public.cashup_claim_verified_mission(p_mission_key text)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, auth, pg_temp
as $function$
declare
  v_user uuid := auth.uid();
  v_row public.cashup_mission_verifications%rowtype;
begin
  if v_user is null then raise exception 'Authentication required'; end if;

  select * into v_row
  from public.cashup_mission_verifications
  where user_id = v_user
    and activity_date = (now() at time zone 'utc')::date
    and mission_key = p_mission_key
    and status = 'verified'
    and claimed_at is null
  for update;

  if not found then raise exception 'Mission not verified or already claimed'; end if;

  insert into public.points_ledger(user_id, points, reason, reference_id)
  values (v_user, v_row.points, 'mission_reward', v_row.id::text);

  update public.cashup_mission_verifications set claimed_at = now() where id = v_row.id;
  return jsonb_build_object('success', true, 'points_awarded', v_row.points);
end;
$function$;

create or replace function public.cashup_record_app_visit()
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, auth, pg_temp
as $function$
declare
  v_user uuid := auth.uid();
  v_date date := (now() at time zone 'utc')::date;
  v_row public.cashup_engagement_daily%rowtype;
  v_new boolean := false;
begin
  if v_user is null then raise exception 'Authentication required'; end if;

  insert into public.cashup_engagement_daily(user_id, activity_date, visits_count, last_visit_at)
  values (v_user, v_date, 1, now())
  on conflict (user_id, activity_date) do nothing;

  if found then
    v_new := true;
  else
    select * into v_row from public.cashup_engagement_daily
    where user_id = v_user and activity_date = v_date
    for update;

    if v_row.last_visit_at is null or now() - v_row.last_visit_at >= interval '30 minutes' then
      update public.cashup_engagement_daily
      set visits_count = least(3, visits_count + 1), last_visit_at = now(), updated_at = now()
      where user_id = v_user and activity_date = v_date
      returning * into v_row;
      v_new := true;
    end if;
  end if;

  select * into v_row from public.cashup_engagement_daily
  where user_id = v_user and activity_date = v_date;

  return jsonb_build_object(
    'visits_today', v_row.visits_count,
    'daily_visit_cap', 3,
    'counted_this_open', v_new,
    'points_awarded', 0,
    'message', 'App opens alone do not generate points.'
  );
end;
$function$;

revoke all on function public.cashup_claim_verified_ad_reward(uuid) from public, anon;
revoke all on function public.cashup_claim_verified_mission(text) from public, anon;
revoke all on function public.cashup_record_app_visit() from public, anon;

grant execute on function public.cashup_claim_verified_ad_reward(uuid) to authenticated;
grant execute on function public.cashup_claim_verified_mission(text) to authenticated;
grant execute on function public.cashup_record_app_visit() to authenticated;

-- Regression for exposed SECURITY DEFINER RPC grants and guardrails.
-- Run in a fresh PostgreSQL database with ON_ERROR_STOP=1.
do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'anon') then
    create role anon nologin;
  end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then
    create role authenticated nologin;
  end if;
end $$;
create schema auth;
create or replace function auth.uid() returns uuid language sql stable as $$
  select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
$$;
grant usage on schema auth to authenticated;
grant execute on function auth.uid() to authenticated;

create table public.cashup_ad_reward_events (
  id uuid primary key,
  user_id uuid not null,
  status text not null,
  claimed_at timestamptz,
  reward_points integer not null
);
create table public.cashup_mission_verifications (
  id uuid primary key,
  user_id uuid not null,
  activity_date date not null,
  mission_key text not null,
  status text not null,
  claimed_at timestamptz,
  points integer not null
);
create table public.cashup_engagement_daily (
  user_id uuid not null,
  activity_date date not null,
  visits_count integer not null,
  last_visit_at timestamptz,
  updated_at timestamptz,
  primary key(user_id, activity_date)
);

\ir ../migrations/20261215070000_cashup_reward_claims.sql

do $$
declare
  v_name text;
  v_oid oid;
  v_def text;
  v_config text[];
begin
  foreach v_name in array array[
    'cashup_claim_verified_ad_reward',
    'cashup_claim_verified_mission',
    'cashup_record_app_visit'
  ] loop
    select p.oid, pg_get_functiondef(p.oid), p.proconfig
      into v_oid, v_def, v_config
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname = v_name;

    if v_oid is null then raise exception 'Missing RPC: %', v_name; end if;
    if not (select prosecdef from pg_proc where oid = v_oid) then
      raise exception 'RPC must remain SECURITY DEFINER: %', v_name;
    end if;
    if not exists (
      select 1
      from unnest(coalesce(v_config, array[]::text[])) as cfg
      where regexp_replace(cfg, '\\s+', '', 'g') = 'search_path=pg_catalog,auth,pg_temp'
    ) then
      raise exception 'RPC must pin search_path: %', v_name;
    end if;
    if has_function_privilege('anon', v_oid, 'EXECUTE') then
      raise exception 'Anonymous execution must be revoked: %', v_name;
    end if;
    if not has_function_privilege('authenticated', v_oid, 'EXECUTE') then
      raise exception 'Authenticated execution grant is required: %', v_name;
    end if;
    if position('auth.uid()' in v_def) = 0 or position('Authentication required' in v_def) = 0 then
      raise exception 'RPC must require authenticated user identity: %', v_name;
    end if;
  end loop;

  if position('user_id = v_user' in pg_get_functiondef('public.cashup_claim_verified_ad_reward(uuid)'::regprocedure)) = 0 then
    raise exception 'Ad reward claim must be scoped to auth.uid() owner';
  end if;
  if position('user_id = v_user' in pg_get_functiondef('public.cashup_claim_verified_mission(text)'::regprocedure)) = 0 then
    raise exception 'Mission claim must be scoped to auth.uid() owner';
  end if;
  if position('points_awarded', pg_get_functiondef('public.cashup_record_app_visit()'::regprocedure)) = 0
     or position('App opens alone do not generate points', pg_get_functiondef('public.cashup_record_app_visit()'::regprocedure)) = 0 then
    raise exception 'App visit must not award points';
  end if;
end $$;

select 'PASS: reward RPCs are owner-scoped, pinned-search-path SECURITY DEFINER functions with authenticated-only grants.' as result;

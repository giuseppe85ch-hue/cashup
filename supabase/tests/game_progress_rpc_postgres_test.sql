-- Isolated PostgreSQL integration test for CASHUP's owner-scoped atomic game progress RPC.
-- Run in a disposable PostgreSQL database as its owner/superuser.
\set ON_ERROR_STOP on
create extension if not exists pgcrypto;

do $$ begin
  if not exists(select 1 from pg_roles where rolname='anon') then create role anon nologin; end if;
  if not exists(select 1 from pg_roles where rolname='authenticated') then create role authenticated nologin; end if;
  if not exists(select 1 from pg_roles where rolname='service_role') then create role service_role nologin bypassrls; end if;
end $$;

create schema if not exists auth;
create table auth.users(id uuid primary key);
create or replace function auth.uid() returns uuid
language sql stable
as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
grant usage on schema auth to anon,authenticated,service_role;
grant usage on schema public to authenticated;
grant execute on function auth.uid() to anon,authenticated,service_role;

insert into auth.users(id) values
 ('10000000-0000-4000-8000-000000000001'),
 ('20000000-0000-4000-8000-000000000002')
on conflict do nothing;

create table public.player_game_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  game_id text not null check (game_id ~ '^[a-z0-9][a-z0-9._-]{1,79}$'),
  save_slot smallint not null default 1 check (save_slot between 1 and 10),
  progress jsonb not null default '{}'::jsonb
    check (jsonb_typeof(progress) = 'object' and octet_length(progress::text) <= 65536),
  level integer not null default 0 check (level >= 0),
  score bigint not null default 0 check (score >= 0),
  play_time_seconds bigint not null default 0 check (play_time_seconds >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, game_id, save_slot)
);
alter table public.player_game_progress enable row level security;
alter table public.player_game_progress force row level security;
create policy "Players read own game progress" on public.player_game_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Players insert own game progress" on public.player_game_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Players update own game progress" on public.player_game_progress
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Players delete own game progress" on public.player_game_progress
  for delete to authenticated using ((select auth.uid()) = user_id);
grant select,insert,update,delete on public.player_game_progress to authenticated;

\ir ../migrations/20261222130000_cashup_atomic_game_progress.sql

do $$
begin
  if not has_function_privilege('authenticated',
    'public.cashup_save_game_progress(uuid,text,bigint,bigint,bigint)','EXECUTE') then
    raise exception 'authenticated cannot execute game progress RPC';
  end if;
  if has_function_privilege('anon',
    'public.cashup_save_game_progress(uuid,text,bigint,bigint,bigint)','EXECUTE') then
    raise exception 'anon can execute game progress RPC';
  end if;
  if exists (
    select 1
    from pg_proc p,
         aclexplode(coalesce(p.proacl,acldefault('f',p.proowner))) acl
    where p.oid='public.cashup_save_game_progress(uuid,text,bigint,bigint,bigint)'::regprocedure
      and acl.grantee=0 and acl.privilege_type='EXECUTE'
  ) then
    raise exception 'PUBLIC can execute game progress RPC';
  end if;
  if (select prosecdef from pg_proc where oid='public.cashup_save_game_progress(uuid,text,bigint,bigint,bigint)'::regprocedure) then
    raise exception 'game progress RPC must remain SECURITY INVOKER';
  end if;
end;
$$;

set role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',false);
select public.cashup_save_game_progress(
 '10000000-0000-4000-8000-000000000001','cashup-reflex',10,8,1
);
select public.cashup_save_game_progress(
 '10000000-0000-4000-8000-000000000001','cashup-reflex',5,4,2
);
select public.cashup_save_game_progress(
 '10000000-0000-4000-8000-000000000001','cashup-merge-2048',128,128,1
);

do $$
declare v_row public.player_game_progress%rowtype;
begin
  select * into v_row from public.player_game_progress
  where user_id=auth.uid() and game_id='cashup-reflex' and save_slot=1;
  if not found or v_row.score<>10
     or v_row.progress->>'best_score'<>'10'
     or v_row.progress->>'total_plays'<>'2'
     or v_row.progress->>'last_score'<>'4' then
    raise exception 'atomic merge did not preserve best score and update play metadata';
  end if;
end;
$$;

-- Verify the newly mounted tile-merging prototype is in the server allowlist.
do $$
begin
  if not exists (
    select 1 from public.player_game_progress
    where user_id=auth.uid() and game_id='cashup-merge-2048'
      and progress->>'best_score'='128'
  ) then
    raise exception 'merge-2048 progress was not accepted by the RPC';
  end if;
end;
$$;

-- An authenticated second user cannot see or overwrite the first user's save.
select set_config('request.jwt.claim.sub','20000000-0000-4000-8000-000000000002',false);
do $$
begin
  if (select count(*) from public.player_game_progress)<>0 then
    raise exception 'RLS exposed another player progress row';
  end if;
  begin
    perform public.cashup_save_game_progress(
      '10000000-0000-4000-8000-000000000001','cashup-reflex',99,99,99
    );
    raise exception 'RPC accepted a mismatched expected owner';
  exception when insufficient_privilege then null;
  end;
  begin
    perform public.cashup_save_game_progress(
      '20000000-0000-4000-8000-000000000002','not-a-cashup-game',1,1,1
    );
    raise exception 'RPC accepted an unsupported game identifier';
  exception when sqlstate '22023' then null;
  end;
  begin
    perform public.cashup_save_game_progress(
      '20000000-0000-4000-8000-000000000002','cashup-reflex',-1,1,1
    );
    raise exception 'RPC accepted negative progress values';
  exception when sqlstate '22023' then null;
  end;
end;
$$;

select 'PASS: owner isolation, SECURITY INVOKER, atomic best-score merge and input validation.' as result;

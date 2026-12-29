-- Run in a fresh PostgreSQL database with ON_ERROR_STOP=1.
do $$ begin
  if not exists(select 1 from pg_roles where rolname='anon') then create role anon nologin; end if;
  if not exists(select 1 from pg_roles where rolname='authenticated') then create role authenticated nologin; end if;
  if not exists(select 1 from pg_roles where rolname='service_role') then create role service_role nologin bypassrls; end if;
end $$;
create schema auth;
create table auth.users(id uuid primary key);
create or replace function auth.uid() returns uuid language sql stable as $test$
 select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid
$test$;
create or replace function auth.role() returns text language sql stable as $test$
 select nullif(current_setting('request.jwt.claim.role',true),'')
$test$;
grant usage on schema auth to authenticated;
grant execute on function auth.uid() to authenticated, service_role;
grant execute on function auth.role() to service_role;
insert into auth.users(id) values
 ('00000000-0000-4000-8000-000000000001'),
 ('00000000-0000-4000-8000-000000000002');
\ir ../migrations/20261220210000_cashup_trust_reports.sql

do $$
declare fn oid := 'public.cashup_submit_trust_report(text,text,text,text,text)'::regprocedure;
 review_fn oid := 'public.cashup_trust_review_report(uuid,uuid,text,text)'::regprocedure;
begin
 if has_function_privilege('anon',fn,'EXECUTE') then raise exception 'anon must not submit reports'; end if;
 if not has_function_privilege('authenticated',fn,'EXECUTE') then raise exception 'authenticated submit grant missing'; end if;
 if not has_table_privilege('authenticated','public.cashup_trust_reports','INSERT') then raise exception 'authenticated insert grant missing'; end if;
 if not exists(select 1 from pg_policies where schemaname='public' and tablename='cashup_trust_reports' and policyname='Users submit own trust reports' and cmd='INSERT') then raise exception 'owner-only insert policy missing'; end if;
 if has_table_privilege('authenticated','public.cashup_trust_reports','UPDATE') then raise exception 'client updates must be revoked'; end if;
 if has_table_privilege('authenticated','public.cashup_trust_reports','DELETE') then raise exception 'client deletes must be revoked'; end if;
 if not has_table_privilege('authenticated','public.cashup_trust_reports','SELECT') then raise exception 'owner read grant missing'; end if;
 if (select prosecdef from pg_proc where oid=fn) then raise exception 'public submit RPC must be SECURITY INVOKER'; end if;
 if not (select prosecdef from pg_proc where oid='private.cashup_enforce_trust_report_rate_limit()'::regprocedure) then raise exception 'private rate limit trigger must be SECURITY DEFINER'; end if;
 if has_function_privilege('authenticated',review_fn,'EXECUTE') or has_function_privilege('anon',review_fn,'EXECUTE') then raise exception 'client roles must not review reports'; end if;
 if not has_function_privilege('service_role',review_fn,'EXECUTE') then raise exception 'service role review grant missing'; end if;
 if (select prosecdef from pg_proc where oid=review_fn) then raise exception 'moderator RPC must be SECURITY INVOKER'; end if;
 if has_table_privilege('authenticated','public.cashup_trust_report_events','SELECT') then raise exception 'clients must not read moderator audit'; end if;
end $$;

set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',false);
select public.cashup_submit_trust_report('abuse','social','Contenuto offensivo','Descrizione del contenuto da sottoporre a verifica.');
do $$ begin
 if (select count(*) from public.cashup_trust_reports) <> 1 then raise exception 'reporter must read own report'; end if;
end $$;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000002',false);
do $$ begin
 if (select count(*) from public.cashup_trust_reports) <> 0 then raise exception 'reporter must not read another user report'; end if;
end $$;
do $$ begin
 begin
  perform public.cashup_submit_trust_report('invalid','social','Titolo valido','Dettagli sufficientemente lunghi.');
  raise exception 'invalid category unexpectedly accepted';
 exception when others then
  if sqlerrm='invalid category unexpectedly accepted' then raise; end if;
 end;
end $$;
reset role;

-- Verify the per-user hourly limit in the owner context.
set role authenticated;
select set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',false);
do $$
declare i integer;
begin
 for i in 1..9 loop
  perform public.cashup_submit_trust_report('spam','social','Segnalazione di prova','Dettagli di prova per test automatico.');
 end loop;
 begin
  perform public.cashup_submit_trust_report('spam','social','Undicesima segnalazione','Questa deve superare il limite orario.');
  raise exception 'hourly cap unexpectedly bypassed';
 exception when others then
  if sqlerrm='hourly cap unexpectedly bypassed' then raise; end if;
 end;
end $$;
reset role;
set role service_role;
select set_config('request.jwt.claim.role','service_role',false);
do $$
declare v_report_id uuid;
begin
 select id into v_report_id from public.cashup_trust_reports
 where reporter_user_id='00000000-0000-4000-8000-000000000001'
 order by created_at limit 1;
 perform public.cashup_trust_review_report(v_report_id,'00000000-0000-4000-8000-000000000002','triage','Prima valutazione');
 if (select count(*) from public.cashup_trust_report_events) <> 1 then raise exception 'moderator transition must create an audit event'; end if;
 if (select status from public.cashup_trust_reports where id=v_report_id) <> 'triage' then raise exception 'review status must update'; end if;
end $$;
select 'PASS: authenticated report submission, owner-only reads, no client mutation, hourly cap, service-only review and audit history.' as result;

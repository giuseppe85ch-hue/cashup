\set ON_ERROR_STOP on

-- Minimal Supabase-compatible auth/role fixtures for isolated PostgreSQL integration.
CREATE ROLE anon NOLOGIN;
CREATE ROLE authenticated NOLOGIN;
CREATE ROLE service_role NOLOGIN BYPASSRLS;
CREATE SCHEMA auth;
CREATE FUNCTION auth.uid() RETURNS uuid
LANGUAGE sql STABLE
AS $$ SELECT nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
CREATE TABLE public.brain_founders(user_id uuid PRIMARY KEY, active boolean NOT NULL);
CREATE TABLE public.brain_settings(setting_key text PRIMARY KEY, setting_value jsonb NOT NULL);
INSERT INTO public.brain_founders(user_id,active)
VALUES ('00000000-0000-4000-8000-000000000001',true);
INSERT INTO public.brain_settings(setting_key,setting_value)
VALUES ('emergency_stop','false'::jsonb);

\ir ../supabase/migrations/20270102010000_cashup_brain_durable_worker_queue.sql

INSERT INTO private.brain_worker_registry(worker_id,allowed_divisions,allowed_task_types,max_batch)
VALUES ('worker-test-001',ARRAY[1,2,3]::smallint[],
        ARRAY['cashup.task.review']::text[],2);
UPDATE private.brain_dispatch_cursor SET last_division=33 WHERE singleton=true;

-- Founder-gated enqueue, idempotency and pre-lease cancellation.
SET ROLE authenticated;
SELECT set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000001',false);
SELECT set_config('request.jwt.claim.role','authenticated',false);
DO $$
DECLARE a uuid; b uuid; c uuid;
BEGIN
  a := public.cashup_brain_enqueue_job('queue-test-0001',1::smallint,'cashup.task.review',
       '{"title":"First test","description":"round robin one"}'::jsonb,100::smallint);
  b := public.cashup_brain_enqueue_job('queue-test-0001',1::smallint,'cashup.task.review',
       '{"title":"First test","description":"round robin one"}'::jsonb,100::smallint);
  IF a<>b THEN RAISE EXCEPTION 'idempotency key returned different job IDs'; END IF;
  PERFORM public.cashup_brain_enqueue_job('queue-test-0002',2::smallint,'cashup.task.review',
       '{"title":"Second test","description":"round robin two"}'::jsonb,100::smallint);
  c := public.cashup_brain_enqueue_job('queue-test-cancel',1::smallint,'cashup.task.review',
       '{"title":"Cancel test","description":"cancel before lease"}'::jsonb,100::smallint);
  IF NOT public.cashup_brain_cancel_job(c) THEN RAISE EXCEPTION 'queued cancellation failed'; END IF;
  PERFORM public.cashup_brain_enqueue_job('queue-test-cap-a',3::smallint,'cashup.task.review',
       '{"title":"Cap test A","description":"division cap"}'::jsonb,100::smallint);
  PERFORM public.cashup_brain_enqueue_job('queue-test-cap-b',3::smallint,'cashup.task.review',
       '{"title":"Cap test B","description":"division cap"}'::jsonb,100::smallint);
  PERFORM public.cashup_brain_enqueue_job('queue-test-out-of-scope',4::smallint,'cashup.task.review',
       '{"title":"Out of scope","description":"must not be claimed"}'::jsonb,100::smallint);
END $$;
RESET ROLE;

-- Authenticated users cannot call the service-role claim RPC.
SET ROLE authenticated;
DO $$
BEGIN
  PERFORM * FROM public.cashup_brain_claim_jobs('worker-test-001',1,120);
  RAISE EXCEPTION 'authenticated role unexpectedly claimed jobs';
EXCEPTION WHEN insufficient_privilege THEN NULL;
END $$;
RESET ROLE;

-- Worker claims rotate division 1 -> 2, and stale tokens cannot mutate leases.
DO $
BEGIN
  IF has_function_privilege('authenticated','public.cashup_brain_claim_jobs(text,integer,integer)','EXECUTE') THEN
    RAISE EXCEPTION 'authenticated unexpectedly has worker claim EXECUTE';
  END IF;
  IF NOT has_function_privilege('service_role','public.cashup_brain_claim_jobs(text,integer,integer)','EXECUTE') THEN
    RAISE EXCEPTION 'service_role is missing worker claim EXECUTE';
  END IF;
END $;


UPDATE private.brain_division_limits SET max_active_jobs=1 WHERE division_id=3;
SELECT set_config('request.jwt.claim.role','service_role',false);
DO $$
DECLARE a record; b record; ok boolean; n integer;
BEGIN
  SELECT * INTO a FROM public.cashup_brain_claim_jobs('worker-test-001',1,120);
  IF a.id IS NULL OR a.division_id<>1 THEN RAISE EXCEPTION 'round-robin first division expected 1, got %',a.division_id; END IF;
  ok := public.cashup_brain_heartbeat_job(a.id,'worker-test-001',gen_random_uuid(),120);
  IF ok THEN RAISE EXCEPTION 'stale lease token unexpectedly heartbeated'; END IF;
  IF NOT public.cashup_brain_complete_job(a.id,'worker-test-001',a.lease_token,'{"ok":true}'::jsonb) THEN
    RAISE EXCEPTION 'valid lease completion failed';
  END IF;
  SELECT * INTO b FROM public.cashup_brain_claim_jobs('worker-test-001',1,120);
  IF b.id IS NULL OR b.division_id<>2 THEN RAISE EXCEPTION 'round-robin second division expected 2, got %',b.division_id; END IF;
  IF public.cashup_brain_complete_job(b.id,'worker-test-001',gen_random_uuid(),'{}'::jsonb) THEN
    RAISE EXCEPTION 'stale completion token unexpectedly succeeded';
  END IF;
  IF public.cashup_brain_fail_job(b.id,'worker-test-001',b.lease_token,'integration retry',15)<>'retry_wait' THEN
    RAISE EXCEPTION 'valid failure did not enter retry_wait';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM private.brain_jobs WHERE id=b.id AND available_at>now()+interval '6 seconds' AND available_at<now()+interval '24 seconds') THEN
    RAISE EXCEPTION 'retry backoff+jitter outside expected first-attempt range';
  END IF;
  SELECT * INTO a FROM public.cashup_brain_claim_jobs('worker-test-001',1,120);
  IF a.id IS NULL OR a.division_id<>3 THEN RAISE EXCEPTION 'division 3 first capped job not claimed'; END IF;
  SELECT count(*) INTO n FROM public.cashup_brain_claim_jobs('worker-test-001',1,120);
  IF n<>0 THEN RAISE EXCEPTION 'per-division concurrency cap was exceeded'; END IF;
  IF NOT public.cashup_brain_complete_job(a.id,'worker-test-001',a.lease_token,'{}'::jsonb) THEN
    RAISE EXCEPTION 'division 3 lease completion failed';
  END IF;
  SELECT * INTO a FROM public.cashup_brain_claim_jobs('worker-test-001',1,120);
  IF a.id IS NULL OR a.division_id<>3 THEN RAISE EXCEPTION 'second division 3 job not released after cap slot freed'; END IF;
  PERFORM public.cashup_brain_complete_job(a.id,'worker-test-001',a.lease_token,'{}'::jsonb);
  SELECT count(*) INTO n FROM public.cashup_brain_claim_jobs('worker-test-001',1,120);
  IF n<>0 THEN RAISE EXCEPTION 'worker claimed an out-of-scope division'; END IF;
END $$;

-- Explicit null guards and emergency stop fail closed.
DO $$
BEGIN
  BEGIN
    PERFORM * FROM public.cashup_brain_claim_jobs('worker-test-001',NULL,120);
    RAISE EXCEPTION 'null claim limit was accepted';
  EXCEPTION WHEN invalid_parameter_value THEN NULL;
  END;
  UPDATE public.brain_settings SET setting_value='true'::jsonb WHERE setting_key='emergency_stop';
  BEGIN
    PERFORM * FROM public.cashup_brain_claim_jobs('worker-test-001',1,120);
    RAISE EXCEPTION 'emergency stop did not block claims';
  EXCEPTION WHEN object_not_in_prerequisite_state THEN NULL;
  END;
  UPDATE public.brain_settings SET setting_value='false'::jsonb WHERE setting_key='emergency_stop';
  UPDATE private.brain_worker_registry SET active=false,revoked_at=now() WHERE worker_id='worker-test-001';
  BEGIN
    PERFORM * FROM public.cashup_brain_claim_jobs('worker-test-001',1,120);
    RAISE EXCEPTION 'revoked worker identity was accepted';
  EXCEPTION WHEN insufficient_privilege THEN NULL;
  END;
END $$;
RESET ROLE;

-- Metadata audit must be append-only for row mutation and TRUNCATE.
DO $$
BEGIN
  BEGIN
    UPDATE private.brain_job_events SET new_status=new_status WHERE event_id=(SELECT min(event_id) FROM private.brain_job_events);
    RAISE EXCEPTION 'audit UPDATE unexpectedly succeeded';
  EXCEPTION WHEN SQLSTATE '55000' THEN NULL;
  END;
  BEGIN
    TRUNCATE private.brain_job_events;
    RAISE EXCEPTION 'audit TRUNCATE unexpectedly succeeded';
  EXCEPTION WHEN SQLSTATE '55000' THEN NULL;
  END;
  IF (SELECT count(*) FROM private.brain_job_events)<6 THEN
    RAISE EXCEPTION 'expected lifecycle audit events were not recorded';
  END IF;
  IF EXISTS (SELECT 1 FROM private.brain_jobs WHERE idempotency_key='queue-test-out-of-scope' AND status<>'queued') THEN
    RAISE EXCEPTION 'out-of-scope job was unexpectedly claimed';
  END IF;
  IF EXISTS (SELECT 1 FROM private.brain_jobs WHERE idempotency_key='queue-test-cancel' AND status<>'cancelled') THEN
    RAISE EXCEPTION 'founder cancellation did not persist';
  END IF;
END $$;

\echo 'PASS: durable queue PostgreSQL integration — idempotency, round-robin, worker scope/revocation, caps, leases, retry+jitter, cancellation, emergency stop, grants and append-only audit.'

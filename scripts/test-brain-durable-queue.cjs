const fs = require("node:fs");
const assert = require("node:assert/strict");
const sql = fs.readFileSync("supabase/migrations/20270102010000_cashup_brain_durable_worker_queue.sql", "utf8");
const required = [
  "create table if not exists private.brain_jobs",
  "idempotency_key text not null unique",
  "division_id smallint not null check (division_id between 1 and 33)",
  "attempts integer not null default 0 check (attempts between 0 and 10)",
  "for update skip locked",
  "lease_owner=p_worker_id",
  "lease_token=p_lease_token",
  "lease_expires_at>now()",
  "status='dead_letter'",
  "worker_service_role_required",
  "active_founder_required",
  "brain_emergency_stop_enabled",
  "revoke all on private.brain_jobs from public, anon, authenticated",
  "grant execute on function public.cashup_brain_claim_jobs(text,integer,integer) to service_role",
  "grant execute on function public.cashup_brain_heartbeat_job(uuid,text,uuid,integer) to service_role",
  "grant execute on function public.cashup_brain_complete_job(uuid,text,uuid,jsonb) to service_role",
  "grant execute on function public.cashup_brain_fail_job(uuid,text,uuid,text,integer) to service_role",
  "grant execute on function public.cashup_brain_reap_expired_jobs(integer) to service_role",
];
for (const fragment of required) assert.ok(sql.toLowerCase().includes(fragment.toLowerCase()), `Missing queue invariant: ${fragment}`);
assert.equal((sql.match(/security definer/gi) || []).length, 6, "All six RPCs must be SECURITY DEFINER");
assert.match(sql, /p_limit not between 1 and 20/);
assert.match(sql, /p_lease_seconds not between 15 and 900/);
assert.match(sql, /p_retry_seconds not between 1 and 86400/);
assert.match(sql, /max_attempts integer not null default 10/);
console.log("CASHUP BRAIN durable queue contract: PASS");

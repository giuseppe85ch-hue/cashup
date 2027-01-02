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
  "then 'dead_letter'",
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
const rpcNames = [...sql.matchAll(/create or replace function ([^(]+)/gi)].map((match) => match[1].trim());
assert.equal(rpcNames.length, 6, "Migration must define exactly six queue RPCs");
assert.equal(new Set(rpcNames).size, 6, "Queue RPC definitions must not be duplicated");
assert.match(sql, /p_limit not between 1 and 20/);
assert.match(sql, /p_lease_seconds not between 15 and 900/);
assert.match(sql, /p_retry_seconds not between 1 and 86400/);
const claimStart = sql.indexOf("create or replace function public.cashup_brain_claim_jobs(");
const claimBodyStart = sql.indexOf("as $", claimStart) + "as $".length;
const claimBodyEnd = sql.indexOf("$;", claimBodyStart);
assert.ok(claimStart >= 0 && claimBodyStart >= "as $".length && claimBodyEnd > claimBodyStart, "Claim RPC definition must be present");
const claimBody = sql.slice(claimBodyStart, claimBodyEnd);
assert.ok(claimBody.includes("brain_emergency_stop_enabled"), "Emergency stop must be checked inside the worker claim RPC, not only on enqueue");
assert.ok(claimBody.indexOf("brain_emergency_stop_enabled") < claimBody.indexOf("return query"), "Emergency stop must block before any job is claimed");
assert.match(sql, /max_attempts integer not null default 10/);

const worker = fs.readFileSync("supabase/functions/cashup-brain-worker/index.ts", "utf8");
for (const fragment of [
  "CASHUP_BRAIN_WORKER_SECRET",
  "x-cashup-worker-secret",
  "constantTimeEqual",
  "cashup_brain_claim_jobs",
  "cashup_brain_complete_job",
  "cashup_brain_fail_job",
  "cashup.task.review",
  "cashup.division.review",
  "cashup.supervisor.review",
  "DIVISION_NAMES",
  "invalid_division_review_scope_payload",
  "assigned_module_ids: assignedModuleIds",
  "acceptance_criteria: acceptanceCriteria",
  "rawModuleIds.length > 89",
  "supervisor_review_ready",
  "supervisor_review_blocked",
  "invalid_supervisor_evidence_payload",
  "rawEvidence.every((item) => typeof item === \"string\" && item.trim().length > 0)",
  "rawAcceptance.length === 0",
  "rawAcceptance.every((item) => typeof item === \"string\" && item.trim().length > 0)",
  "human_signoff_required: true",
  "production_change_authorized: false",
  "requested > 5",
  "SUPABASE_SERVICE_ROLE_KEY",
  "external_services_called: false",
  "ai_model_used: false",
]) assert.ok(worker.includes(fragment), `Missing worker safeguard: ${fragment}`);
assert.ok(sql.includes("returning j.id,j.division_id,j.task_type,j.payload,j.priority,j.attempts,j.lease_token,j.lease_expires_at;"), "Claim RPC must return the lease fields");
assert.ok(sql.includes("returning j.id,j.division_id,j.task_type,j.payload,j.priority,j.attempts,j.lease_token,j.lease_expires_at;\nend;\n$$;"), "Claim RPC must close its PL/pgSQL body");
console.log("CASHUP BRAIN durable queue and worker contract: PASS");

const fs = require("node:fs");
const assert = require("node:assert/strict");
const sql = fs.readFileSync("supabase/migrations/20270102010000_cashup_brain_durable_worker_queue.sql", "utf8");
const required = [
  "create table if not exists private.brain_jobs",
  "payload_schema_version smallint not null default 1",
  "create table if not exists private.brain_worker_registry",
  "create table if not exists private.brain_division_limits",
  "create table if not exists private.brain_dispatch_cursor",
  "create table if not exists private.brain_job_events",
  "create trigger brain_jobs_audit_after_change",
  "create trigger brain_job_events_no_row_mutation",
  "create trigger brain_job_events_no_truncate",
  "before update or delete on private.brain_job_events",
  "before truncate on private.brain_job_events",
  "for each statement execute function private.brain_job_events_immutable()",
  "allowed_divisions <@ array[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33]::smallint[]",
  "brain_job_events_are_append_only",
  "worker_identity_not_registered_or_revoked",
  "allowed_divisions",
  "allowed_task_types",
  "max_active_jobs",
  "order by mod(j.division_id-v_last_division+33,33)",
  "create or replace function public.cashup_brain_cancel_job",
  "set status='cancelled'",
  "power(2,least(attempts-1,8))",
  "(0.5+random())",
  "p_limit is null",
  "p_lease_seconds is null",
  "p_retry_seconds is null",
  "current_setting('request.jwt.claim.role',true)",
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
assert.equal((sql.match(/security definer/gi) || []).length, 8, "Seven public RPCs plus the private audit trigger must be SECURITY DEFINER");
assert.doesNotMatch(sql, /as \$(?:\r?\n)/, "PL/pgSQL functions must use valid dollar-quote delimiters");
const rpcNames = [...sql.matchAll(/create or replace function public[.]([^(]+)/gi)].map((match) => `public.${match[1].trim()}`);
assert.equal(rpcNames.length, 7, "Migration must define exactly seven public queue RPCs");
assert.equal(new Set(rpcNames).size, 7, "Public queue RPC definitions must not be duplicated");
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
  "CASHUP_BRAIN_WORKER_ID",
  "worker_identity_configuration_missing",
  "x-cashup-worker-secret",
  "constantTimeEqual",
  "cashup_brain_claim_jobs",
  "cashup_brain_complete_job",
  "cashup_brain_fail_job",
  "cashup_brain_reap_expired_jobs",
  "lease_recovery_failed",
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
assert.match(sql, /returning j\.id,j\.division_id,j\.task_type,j\.payload,j\.priority,j\.attempts,j\.lease_token,j\.lease_expires_at;\s*end;\s*\$brain_claim\$;/);

const auditStart = sql.indexOf("create or replace function private.brain_jobs_audit_event()");
const immutableStart = sql.indexOf("create or replace function private.brain_job_events_immutable()");
assert.ok(auditStart >= 0 && immutableStart > auditStart, "Append-only metadata audit functions must exist");
const claim = sql.slice(sql.indexOf("create or replace function public.cashup_brain_claim_jobs("), sql.indexOf("create or replace function public.cashup_brain_heartbeat_job("));
assert.ok(claim.includes("private.brain_worker_registry"), "Claim must require a registered worker");
assert.ok(claim.includes("private.brain_division_limits"), "Claim must enforce per-division concurrency caps");
assert.ok(claim.includes("for update"), "Claim must serialize round-robin dispatch cursor");
assert.ok(claim.indexOf("brain_emergency_stop_enabled") < claim.indexOf("select last_division"), "Emergency stop must block before dispatch/claim");
console.log("CASHUP BRAIN durable queue and worker contract: PASS");

import assert from "node:assert/strict";
import { buildPlanFromRepository, buildDivisionTaskPlan } from "./brain-division-task-planner.mjs";

const plan = buildPlanFromRepository();
assert.equal(plan.plan_type, "dry_run_only");
assert.deepEqual(plan.source_counts, { modules: 89, divisions: 33, traceability_mappings: 89 });
assert.equal(plan.specialist_jobs.length, 33);
assert.equal(plan.supervisor_templates.length, 33);
assert.deepEqual(plan.specialist_jobs.map((job) => job.division_id), Array.from({ length: 33 }, (_, i) => i + 1));
assert.ok(plan.specialist_jobs.every((job) => job.task_type === "cashup.division.review"));
assert.ok(plan.specialist_jobs.every((job) => job.idempotency_key.length >= 8));
assert.ok(plan.specialist_jobs.every((job) => Array.isArray(job.payload.module_ids) && Array.isArray(job.payload.acceptance_criteria)));
assert.ok(plan.supervisor_templates.every((job) => job.task_type === "cashup.supervisor.review"));
assert.ok(plan.supervisor_templates.every((job) => job.enqueue_condition.includes("only_after_specialist_review_result")));
const allAssigned = plan.specialist_jobs.flatMap((job) => job.payload.module_ids);
assert.equal(allAssigned.length, 89);
assert.equal(new Set(allAssigned).size, 89);
assert.equal(plan.specialist_jobs.reduce((sum, job) => sum + job.payload.module_ids.length, 0), 89);
assert.deepEqual(plan.safeguards, {
  database_writes: false, queue_enqueue_performed: false, workers_started: false,
  ai_provider_calls: false, external_services_called: false,
  production_changes_authorized: false, spend_eur: 0
});
const changedRegistry = { modules: { moduleCount: 1, modules: [] }, traceability: {}, costMatrix: {} };
assert.throws(() => buildDivisionTaskPlan(changedRegistry), /module_registry_count_mismatch/);
console.log("PASS: 89 canonical modules mapped once into 33 specialist review jobs and 33 gated supervisor templates; dry-run only, no enqueue or side effects.");

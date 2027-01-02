import assert from "node:assert/strict";
import fs from "node:fs";
import { buildPlan, validateRegistry } from "../scripts/brain-orchestrator-plan.mjs";

const registry = JSON.parse(fs.readFileSync("agents/registry-550.json", "utf8"));
const before = JSON.stringify(registry);
assert.deepEqual(validateRegistry(registry), { count: 550, unique: 550 });
const result = buildPlan({ registry, jobs: [
  { id: "core-product-001", requiredRoles: ["product-research", "requirements-analysis"] },
  { id: "core-engineering-001", requiredRoles: ["backend-engineering", "quality-assurance"] },
  { id: "missing-001", requiredRoles: ["role-that-does-not-exist"] },
  { id: "missing-roles-001", requiredRoles: [] }
], maxAssignmentsPerJob: 2 });
assert.equal(result.mode, "dry_run_only");
assert.equal(result.jobsReceived, 4);
assert.ok(result.assignments.length > 0);
assert.ok(result.assignments.every(x => x.executed === false));
assert.deepEqual(result.unassigned.map(x => x.reason), ["no_matching_profile", "requiredRoles_missing"]);
assert.deepEqual(result.safeguards, {
  modelCalls: false, databaseWrites: false, externalActions: false,
  spendEUR: 0, autonomyChanged: false, emergencyStopChanged: false
});
assert.equal(JSON.stringify(registry), before);
assert.throws(() => buildPlan({ registry, jobs: [{ id: "x", requiredRoles: ["a"] }, { id: "x", requiredRoles: ["b"] }] }), /duplicate_job_id/);
const unsafe = structuredClone(registry);
unsafe.agents[0].enabled = true;
assert.throws(() => validateRegistry(unsafe), /enabled_or_tooled/);
const paid = structuredClone(registry);
paid.agents[0].budget.monthlyLimit = 1;
assert.throws(() => validateRegistry(paid), /unapproved_budget/);
console.log("PASS: deterministic BRAIN planning, duplicate guards, lifecycle/budget safeguards and zero side effects.");

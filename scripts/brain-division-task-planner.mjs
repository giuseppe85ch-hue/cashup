import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const readJson = (relativePath) => JSON.parse(fs.readFileSync(path.join(process.cwd(), relativePath), "utf8"));
const sha256 = (value) => createHash("sha256").update(value).digest("hex");

export function buildDivisionTaskPlan({ modules, traceability, costMatrix }) {
  if (!modules || !traceability || !costMatrix) throw new Error("missing_canonical_registry");
  if (modules.moduleCount !== 89 || modules.modules?.length !== 89) throw new Error("module_registry_count_mismatch");
  if (traceability.module_count !== 89 || traceability.mappings?.length !== 89) throw new Error("traceability_count_mismatch");
  if (costMatrix.divisions?.length !== 33) throw new Error("division_registry_count_mismatch");

  const moduleIds = modules.modules.map((item) => item.id);
  if (new Set(moduleIds).size !== moduleIds.length) throw new Error("duplicate_module_registry_id");
  const mappedIds = traceability.mappings.map((item) => item.module_id);
  if (new Set(mappedIds).size !== mappedIds.length) throw new Error("duplicate_module_mapping");
  if (moduleIds.some((id) => !mappedIds.includes(id)) || mappedIds.some((id) => !moduleIds.includes(id))) {
    throw new Error("module_traceability_incomplete");
  }

  const moduleById = new Map(modules.modules.map((item) => [item.id, item]));
  const divisionById = new Map(costMatrix.divisions.map((item) => [item.id, item]));
  const traceByDivision = new Map(costMatrix.divisions.map((item) => [item.id, []]));
  for (const mapping of traceability.mappings) {
    if (!divisionById.has(mapping.economic_division_id)) throw new Error("unknown_economic_division");
    traceByDivision.get(mapping.economic_division_id).push(mapping);
  }

  const sourceDigest = sha256(JSON.stringify({ modules, traceability, costMatrix }));
  const specialistJobs = [];
  const supervisorTemplates = [];
  for (let index = 0; index < 33; index += 1) {
    const divisionId = `division-${String(index + 1).padStart(2, "0")}`;
    const division = divisionById.get(divisionId);
    if (!division) throw new Error("missing_economic_division");
    const mappings = traceByDivision.get(divisionId);
    const assignedModules = mappings.map((mapping) => moduleById.get(mapping.module_id));
    const criteria = [
      "all_assigned_modules_have_verified_scope_and_current_status",
      "implementation_and_test_evidence_are_attached_for_each_claimed_completion",
      "security_privacy_accessibility_and_localization_gates_are_reviewed",
      "costs_dependencies_licences_and_external_services_are_recorded",
      "no_production_or_financial_action_is_claimed_without_explicit_approval"
    ];
    const moduleList = assignedModules.map((module) => `${module.id} (${module.name}; status=${module.status})`).join(", ");
    const description = [
      `Division: ${division.name}.`,
      `Canonical scope: ${division.scope}.`,
      `Registry status: ${division.status}.`,
      `Activation gates: ${division.activation_gates}.`,
      `Assigned modules (${assignedModules.length}): ${moduleList || "none"}.`,
      "Prepare an evidence-based review only. Do not claim implementation, execute external actions, deploy, spend, or change production."
    ].join(" ");
    const key = `cashup-div-review-v1-${String(index + 1).padStart(2, "0")}-${sourceDigest.slice(0, 16)}`;
    const payload = {
      title: `Division ${String(index + 1).padStart(2, "0")} — ${division.name}`,
      description,
      module_ids: assignedModules.map((module) => module.id),
      acceptance_criteria: criteria,
      source_registry_digest: sourceDigest
    };
    specialistJobs.push({
      idempotency_key: key,
      division_id: index + 1,
      task_type: "cashup.division.review",
      priority: 10,
      payload
    });
    supervisorTemplates.push({
      division_id: index + 1,
      task_type: "cashup.supervisor.review",
      enqueue_condition: "only_after_specialist_review_result_and_evidence_are_available",
      payload: {
        title: `Supervisor review — ${division.name}`,
        description: "Independently verify the specialist review evidence against every acceptance criterion. Human sign-off remains mandatory.",
        acceptance_criteria: criteria,
        evidence: [],
        source_registry_digest: sourceDigest
      }
    });
  }

  return {
    schema_version: 1,
    plan_type: "dry_run_only",
    source_registry_digest: sourceDigest,
    source_counts: { modules: moduleIds.length, divisions: divisionById.size, traceability_mappings: mappedIds.length },
    specialist_jobs: specialistJobs,
    supervisor_templates: supervisorTemplates,
    safeguards: {
      database_writes: false,
      queue_enqueue_performed: false,
      workers_started: false,
      ai_provider_calls: false,
      external_services_called: false,
      production_changes_authorized: false,
      spend_eur: 0
    }
  };
}

export function buildPlanFromRepository() {
  return buildDivisionTaskPlan({
    modules: readJson("ecosystem/modules.json"),
    traceability: readJson("ecosystem/module-economic-traceability.json"),
    costMatrix: readJson("ecosystem/cost-funding-matrix.json")
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve("scripts/brain-division-task-planner.mjs")) {
  const plan = buildPlanFromRepository();
  process.stdout.write(JSON.stringify(plan, null, 2) + "\n");
}

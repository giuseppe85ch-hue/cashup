const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
const registry = read("ecosystem/modules.json");
const matrix = read("ecosystem/cost-funding-matrix.json");
const trace = read("ecosystem/module-economic-traceability.json");
const fail = [];
const modules = registry.modules || [];
const divisions = matrix.divisions || [];
const mappings = trace.mappings || [];
const moduleIds = new Set(modules.map((m) => m.id));
const divisionById = new Map(divisions.map((d) => [d.id, d]));
const seen = new Set();
if (trace.schema_version !== 1) fail.push("trace schema version");
if (trace.source_registry !== "ecosystem/modules.json") fail.push("registry source");
if (trace.source_economic_matrix !== "ecosystem/cost-funding-matrix.json") fail.push("economic matrix source");
if (trace.module_count !== modules.length || mappings.length !== modules.length) fail.push("module count must match registry exactly");
if (trace.economic_division_count !== divisions.length) fail.push("economic division count");
if (trace.controls?.all_registry_modules_mapped_once !== true) fail.push("one-to-one mapping control");
if (trace.controls?.missing_costs_are_not_assumed_zero !== true) fail.push("unknown cost guardrail");
if (trace.controls?.revenue_models_are_hypotheses_until_cash_received !== true) fail.push("revenue evidence guardrail");
if (trace.controls?.no_spend_or_live_activation_authorized !== true) fail.push("no-activation guardrail");
if (trace.controls?.scope_reduction !== "prohibited") fail.push("scope preservation");
for (const item of mappings) {
  if (!moduleIds.has(item.module_id)) fail.push("unknown module: " + item.module_id);
  if (seen.has(item.module_id)) fail.push("duplicate module: " + item.module_id);
  seen.add(item.module_id);
  const sourceModule = modules.find((m) => m.id === item.module_id);
  const division = divisionById.get(item.economic_division_id);
  if (!division) { fail.push(item.module_id + " has unknown economic division"); continue; }
  for (const [field, expected] of [["module_name", sourceModule.name], ["category", sourceModule.category], ["registry_status", sourceModule.status], ["economic_division_name", division.name], ["scope", division.scope], ["revenue_models", division.revenue_models], ["setup_cost_status", division.setup_cost_status], ["recurring_cost_status", division.recurring_cost_status], ["variable_cost_note", division.variable_cost_note], ["activation_gates", division.activation_gates]]) {
    if (JSON.stringify(item[field]) !== JSON.stringify(expected)) fail.push(item.module_id + " stale or mismatched " + field);
  }
}
for (const moduleId of moduleIds) if (!seen.has(moduleId)) fail.push("unmapped module: " + moduleId);
if (seen.size !== moduleIds.size) fail.push("coverage mismatch");
if (fail.length) { console.error(fail.join("\n")); process.exit(1); }
console.log(JSON.stringify({ result: "PASS", mappedModules: seen.size, registryModules: modules.length, economicDivisions: divisions.length, noSpendAuthorized: true, commercialRevenueVerified: false }, null, 2));

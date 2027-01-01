"use strict";

const fs = require("node:fs");
const assert = require("node:assert/strict");

const readJson = (path) => JSON.parse(fs.readFileSync(path, "utf8"));
const registry = readJson("ecosystem/modules.json");
const specifications = readJson("ecosystem/module-specifications.json");
const traceability = readJson("ecosystem/module-economic-traceability.json");
const funding = readJson("ecosystem/cost-funding-matrix.json");
const html = fs.readFileSync("ecosystem/readiness.html", "utf8");
const index = fs.readFileSync("ecosystem/index.html", "utf8");

const unique = (values) => new Set(values).size;
const registryModules = registry.modules;
const specModules = specifications.modules;
const mappings = traceability.mappings;
const divisions = funding.divisions;
const workspaces = specModules.flatMap((module) => module.completionContract.workspaces);

assert.equal(registry.moduleCount, registryModules.length, "registry moduleCount mismatch");
assert.equal(specifications.moduleCount, specModules.length, "specification moduleCount mismatch");
assert.equal(traceability.module_count, mappings.length, "traceability module_count mismatch");
assert.equal(traceability.economic_division_count, divisions.length, "economic division count mismatch");
assert.equal(divisions.length, 33, "all 33 economic divisions must remain registered");
assert.equal(registryModules.length, 89, "unexpected module registry size; review the intentional expansion");
assert.equal(specModules.length, registryModules.length, "every module needs one acceptance specification");
assert.equal(mappings.length, registryModules.length, "every module needs one economic mapping");

const registryIds = registryModules.map((module) => module.id);
const specIds = specModules.map((module) => module.moduleId);
const mappingIds = mappings.map((mapping) => mapping.module_id);
const divisionIds = divisions.map((division) => division.id);

assert.equal(unique(registryIds), registryIds.length, "duplicate registry module id");
assert.equal(unique(specIds), specIds.length, "duplicate specification module id");
assert.equal(unique(mappingIds), mappingIds.length, "duplicate economic mapping module id");
assert.equal(unique(divisionIds), divisionIds.length, "duplicate economic division id");
assert.equal(unique(workspaces.map((workspace) => workspace.workspaceId)), workspaces.length, "duplicate workspace id");
assert.equal(workspaces.length, 445, "unexpected workspace count; review the intentional expansion");

const registryById = new Map(registryModules.map((module) => [module.id, module]));
const specById = new Map(specModules.map((module) => [module.moduleId, module]));
const divisionById = new Map(divisions.map((division) => [division.id, division]));

for (const module of registryModules) {
  const spec = specById.get(module.id);
  assert.ok(spec, "missing acceptance specification for " + module.id);
  assert.equal(spec.displayName, module.name, "module display name mismatch: " + module.id);
  assert.ok(typeof spec.route === "string" && spec.route.length > 0, "missing specification route: " + module.id);
  assert.equal(spec.readiness, module.status, "module readiness mismatch: " + module.id);
  assert.ok(typeof module.path === "string" && module.path.length > 0, "missing registry path: " + module.id);
  assert.equal(spec.readiness, module.status, "module readiness mismatch: " + module.id);
  assert.ok(Array.isArray(spec.qualityGates) && spec.qualityGates.length > 0, "missing quality gates: " + module.id);
  assert.ok(Array.isArray(spec.completionContract.moduleAcceptanceCriteria) && spec.completionContract.moduleAcceptanceCriteria.length >= 5, "incomplete module acceptance contract: " + module.id);
  assert.ok(Array.isArray(spec.completionContract.requiredEvidence) && spec.completionContract.requiredEvidence.length >= 5, "missing release evidence requirements: " + module.id);
  assert.equal(spec.completionContract.workspaceCount, spec.completionContract.workspaces.length, "workspace count mismatch: " + module.id);
  assert.equal(spec.workspaces.length, spec.completionContract.workspaces.length, "workspace index mismatch: " + module.id);

  for (let i = 0; i < spec.completionContract.workspaces.length; i += 1) {
    const workspace = spec.completionContract.workspaces[i];
    assert.ok(workspace.workspaceId && workspace.name, "workspace identity incomplete: " + module.id);
    assert.equal(workspace.workspaceId, spec.workspaces[i].id, "workspace index id mismatch: " + module.id);
    assert.equal(workspace.order, i + 1, "workspace order mismatch: " + module.id);
    assert.ok(Array.isArray(workspace.acceptanceCriteria) && workspace.acceptanceCriteria.length >= 5, "workspace acceptance criteria incomplete: " + workspace.workspaceId);
  }
}

for (const mapping of mappings) {
  assert.ok(registryById.has(mapping.module_id), "economic mapping references unknown module: " + mapping.module_id);
  const division = divisionById.get(mapping.economic_division_id);
  assert.ok(division, "economic mapping references unknown division: " + mapping.economic_division_id);
  assert.equal(mapping.module_name, registryById.get(mapping.module_id).name, "economic mapping module name mismatch: " + mapping.module_id);
  assert.equal(mapping.registry_status, registryById.get(mapping.module_id).status, "economic mapping readiness mismatch: " + mapping.module_id);
  assert.equal(mapping.economic_division_name, division.name, "economic mapping division name mismatch: " + mapping.module_id);
  assert.ok(mapping.activation_gates && mapping.setup_cost_status && mapping.recurring_cost_status, "economic mapping missing cost/gate controls: " + mapping.module_id);
}

const mappedDivisions = new Set(mappings.map((mapping) => mapping.economic_division_id));
const unmappedDivisions = divisionIds.filter((id) => !mappedDivisions.has(id));
assert.deepEqual(unmappedDivisions, [], "every economic division must map to at least one module");

for (const token of ["modules.json", "module-specifications.json", "api-contracts.json", "renderMetrics", "renderList", "showDetail", "visibility", "nessun modulo", "Registri verificati"]) {
  assert.ok(html.includes(token), "readiness dashboard missing " + token);
}
const scriptStart = html.indexOf("<script>");
const scriptEnd = html.indexOf("</script>", scriptStart + 8);
assert.ok(scriptStart >= 0 && scriptEnd > scriptStart, "readiness dashboard script missing");
new Function(html.slice(scriptStart + 8, scriptEnd));
assert.ok(index.includes("readiness.html"), "readiness link missing");

console.log(JSON.stringify({
  result: "PASS",
  divisions: divisions.length,
  modules: registryModules.length,
  economicMappings: mappings.length,
  workspaces: workspaces.length,
  uniqueModuleIds: unique(registryIds),
  uniqueDivisionIds: unique(divisionIds),
  uniqueWorkspaceIds: unique(workspaces.map((workspace) => workspace.workspaceId)),
  unmappedDivisions
}, null, 2));

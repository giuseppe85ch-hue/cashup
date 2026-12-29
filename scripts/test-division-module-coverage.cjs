"use strict";
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = (file) => JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
const registry = read("ecosystem/modules.json");
const matrix = read("ecosystem/cost-funding-matrix.json");
const trace = read("ecosystem/module-economic-traceability.json");
const crosswalk = read("ecosystem/commercial-crosswalk-candidates-2026-12-25.json");
const expectedUnmapped = [];
const expectedNewModules = [
  { id: "mini-games-catalogue", division: "division-05", route: "/mini-games" },
  { id: "competition-network", division: "division-06", route: "/competition" },
  { id: "machines-mobility-world", division: "division-25", route: "/machines" },
  { id: "electric-motors-powertrain", division: "division-27", route: "/electric-mobility" },
  { id: "universal-customization-workshop", division: "division-32", route: "/customize" }
];
const fail = [];
const modules = registry.modules || [];
const divisions = matrix.divisions || [];
const mappings = trace.mappings || [];
const moduleIds = new Set(modules.map((item) => item.id));
const divisionIds = new Set(divisions.map((item) => item.id));
const mappedModules = new Set();
const mappedDivisions = new Set();
for (const mapping of mappings) {
  if (!moduleIds.has(mapping.module_id)) fail.push("mapping references unknown module: " + mapping.module_id);
  if (!divisionIds.has(mapping.economic_division_id)) fail.push("mapping references unknown division: " + mapping.economic_division_id);
  if (mappedModules.has(mapping.module_id)) fail.push("module mapped more than once: " + mapping.module_id);
  mappedModules.add(mapping.module_id);
  mappedDivisions.add(mapping.economic_division_id);
}
for (const id of moduleIds) if (!mappedModules.has(id)) fail.push("registry module has no economic mapping: " + id);
const actualUnmapped = divisions.filter((division) => !mappedDivisions.has(division.id)).map((division) => division.id).sort();
const expected = [...expectedUnmapped].sort();
if (JSON.stringify(actualUnmapped) !== JSON.stringify(expected)) {
  fail.push("unmapped division baseline changed; review architecture and update this guard intentionally");
}
if (modules.length !== 89 || mappings.length !== 89 || registry.moduleCount !== 89) fail.push("expected 89 registry modules and 89 one-to-one mappings");
if (divisions.length !== 33) fail.push("expected 33 economic divisions");
const commercialById = new Map((crosswalk.economic || []).map((item) => [item.id, item]));
const specifications = read("ecosystem/module-specifications.json");
if (specifications.moduleCount !== 89 || specifications.modules.length !== 89) fail.push("expected 89 module specifications");
const specById = new Map(specifications.modules.map((item) => [item.moduleId, item]));
for (const expectedModule of expectedNewModules) {
  const registryModule = modules.find((item) => item.id === expectedModule.id);
  const specification = specById.get(expectedModule.id);
  const mapping = mappings.find((item) => item.module_id === expectedModule.id);
  const commercial = commercialById.get(expectedModule.division);
  if (!registryModule || registryModule.status !== "planned" || registryModule.path !== expectedModule.route) fail.push("new registry module mismatch: " + expectedModule.id);
  if (!specification || specification.readiness !== "planned" || specification.route !== expectedModule.route || specification.workspaces.length < 5) fail.push("new module specification incomplete: " + expectedModule.id);
  if (!mapping || mapping.economic_division_id !== expectedModule.division) fail.push("new module economic mapping mismatch: " + expectedModule.id);
  if (!commercial?.module_ids?.includes(expectedModule.id)) fail.push("commercial crosswalk missing module: " + expectedModule.id);
}
const educationMapping = mappings.find((item) => item.module_id === "education-courses");
const division17 = (crosswalk.economic || []).find((item) => item.id === "division-17");
const division23 = (crosswalk.economic || []).find((item) => item.id === "division-23");
if (educationMapping?.economic_division_id !== "division-23") fail.push("CASHUP Education must map to Education & skills (division-23)");
if (division17?.module_ids?.includes("education-courses")) fail.push("CASHUP Education must not remain mapped to division-17");
if (!division23?.module_ids?.includes("education-courses")) fail.push("division-23 crosswalk must include CASHUP Education");
for (const id of expectedUnmapped) {
  const item = commercialById.get(id);
  if (!item) fail.push("commercial crosswalk lacks economic division: " + id);
  else if (!Array.isArray(item.candidate_commercial_ids) || item.candidate_commercial_ids.length === 0) {
    fail.push("unmapped division lacks a candidate commercial route: " + id);
  }
  if (item && Array.isArray(item.module_ids) && item.module_ids.length !== 0) {
    fail.push("candidate crosswalk module_ids disagree with current traceability gap: " + id);
  }
}
if (fail.length) {
  console.error(fail.join("\n"));
  process.exit(1);
}
console.log(JSON.stringify({
  result: "PASS",
  registryModules: modules.length,
  oneToOneModuleMappings: mappedModules.size,
  economicDivisions: divisions.length,
  divisionsWithModules: mappedDivisions.size,
  documentedUnmappedDivisions: actualUnmapped,\n  newDedicatedModules: expectedNewModules.map((item) => item.id),
  candidateCommercialRoutesPresent: true,
  implementationOrActivationClaimed: false
}, null, 2));

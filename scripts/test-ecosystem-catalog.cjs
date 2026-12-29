const fs = require("node:fs");
const assert = require("node:assert/strict");

const catalog = JSON.parse(fs.readFileSync("ecosystem/modules.json", "utf8"));
const specs = JSON.parse(fs.readFileSync("ecosystem/module-specifications.json", "utf8"));
const modules = catalog.modules;

assert.ok(Array.isArray(modules) && modules.length > 0, "catalogue must contain modules");
assert.equal(catalog.moduleCount, modules.length, "moduleCount must match actual modules");
assert.equal(specs.moduleCount, modules.length, "specification count must match catalogue");
assert.equal(new Set(modules.map(m => m.id)).size, modules.length, "module IDs must be unique");
assert.equal(new Set(modules.map(m => m.path)).size, modules.length, "module routes must be unique");

const specIds = new Set(specs.modules.map(m => m.moduleId));
for (const module of modules) {
  assert.ok(module.id && module.name && module.description && module.path, "module fields are required");
  assert.ok(["active", "beta", "planned"].includes(module.status), module.id + ": invalid status");
  assert.ok(catalog.categories.includes(module.category), module.id + ": unknown category");
  assert.ok(specIds.has(module.id), module.id + ": missing module specification");
}
for (const spec of specs.modules) {
  assert.ok(modules.some(m => m.id === spec.moduleId), spec.moduleId + ": orphan specification");
  assert.ok(Array.isArray(spec.workspaces) && spec.workspaces.length > 0, spec.moduleId + ": workspaces required");
  assert.ok(Array.isArray(spec.qualityGates) && spec.qualityGates.length > 0, spec.moduleId + ": quality gates required");
}
const counts = Object.fromEntries(["active", "beta", "planned"].map(status => [status, modules.filter(m => m.status === status).length]));
console.log("CASHUP ecosystem catalogue: PASS");
console.log(JSON.stringify({ modules: modules.length, categories: catalog.categories.length, statuses: counts }, null, 2));

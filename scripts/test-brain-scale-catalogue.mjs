import assert from "node:assert/strict";
import { buildSyntheticCatalogue, createSyntheticCatalogueManifest, iterateSyntheticCatalogue, validateSyntheticCatalogue } from "./brain-scale-catalogue.mjs";
const profiles = buildSyntheticCatalogue(100_000);
const report100k = validateSyntheticCatalogue(profiles);
assert.deepEqual(report100k, { profiles: 100_000, divisions: 33, minPerDivision: 3_030, maxPerDivision: 3_031, enabledProfiles: 0, toolEnabledProfiles: 0, budgetedProfiles: 0 });
assert.throws(() => validateSyntheticCatalogue([...profiles.slice(0, -1), profiles[0]], 100_000), /duplicate_or_missing_profile_id/);
assert.throws(() => validateSyntheticCatalogue([{ ...profiles[0], enabled: true }], 1), /unsafe_synthetic_profile/);
assert.throws(() => validateSyntheticCatalogue([{ ...profiles[0], maxSpendEur: 1 }], 1), /unsafe_synthetic_profile/);
assert.throws(() => buildSyntheticCatalogue(32), /invalid_synthetic_catalogue_size/);
const report1m = validateSyntheticCatalogue(iterateSyntheticCatalogue(1_000_000), 1_000_000);
assert.deepEqual(report1m, { profiles: 1_000_000, divisions: 33, minPerDivision: 30_303, maxPerDivision: 30_304, enabledProfiles: 0, toolEnabledProfiles: 0, budgetedProfiles: 0 });
const manifest100m = createSyntheticCatalogueManifest(100_000_000);
assert.equal(manifest100m.targetProfiles, 100_000_000);
assert.equal(manifest100m.distribution.reduce((sum, item) => sum + item.profiles, 0), 100_000_000);
assert.equal(Math.min(...manifest100m.distribution.map(item => item.profiles)), 3_030_303);
assert.equal(Math.max(...manifest100m.distribution.map(item => item.profiles)), 3_030_304);
const manifest1b = createSyntheticCatalogueManifest(1_000_000_000);
assert.equal(manifest1b.targetProfiles, 1_000_000_000);
assert.equal(manifest1b.divisions, 33);
assert.equal(manifest1b.distribution.reduce((sum, item) => sum + item.profiles, 0), 1_000_000_000);
assert.equal(Math.min(...manifest1b.distribution.map(item => item.profiles)), 30_303_030);
assert.equal(Math.max(...manifest1b.distribution.map(item => item.profiles)), 30_303_031);
assert.equal(manifest1b.enabled, false); assert.deepEqual(manifest1b.allowedTools, []); assert.equal(manifest1b.maxSpendEur, 0); assert.equal(manifest1b.materialized, false);
const manifest990b = createSyntheticCatalogueManifest(990_000_000_000);
assert.equal(manifest990b.targetProfiles, 990_000_000_000);
assert.equal(manifest990b.divisions, 33);
assert.equal(manifest990b.distribution.reduce((sum, item) => sum + item.profiles, 0), 990_000_000_000);
assert.equal(Math.min(...manifest990b.distribution.map(item => item.profiles)), 30_000_000_000);
assert.equal(Math.max(...manifest990b.distribution.map(item => item.profiles)), 30_000_000_000);
assert.equal(manifest990b.enabled, false); assert.deepEqual(manifest990b.allowedTools, []); assert.equal(manifest990b.maxSpendEur, 0); assert.equal(manifest990b.materialized, false);
const sample = [...iterateSyntheticCatalogue(33)];
assert.equal(sample[0].id, "synthetic-agent-000000000001");
assert.equal(sample[32].id, "synthetic-agent-000000000033");
console.log("PASS: 100k and 1M streaming validation plus 100M, 1B and 990B lazy manifests across 33 divisions; zero enabled agents, tools or spend.");
console.log(JSON.stringify({ report100k, report1m, target100m: { profiles: manifest100m.targetProfiles }, target1b: { profiles: manifest1b.targetProfiles }, target990b: { profiles: manifest990b.targetProfiles, divisions: manifest990b.divisions, profilesPerDivision: 30_000_000_000, materialized: false } }));

import { createSyntheticSupervisorManifest, iterateSyntheticSupervisors } from "./brain-scale-catalogue.mjs";
const supervisorManifest = createSyntheticSupervisorManifest();
assert.equal(supervisorManifest.targetSupervisors, 1_000_010);
assert.equal(supervisorManifest.divisions, 33);
assert.equal(supervisorManifest.distribution.reduce((sum, item) => sum + item.supervisors, 0), 1_000_010);
assert.equal(Math.min(...supervisorManifest.distribution.map(item => item.supervisors)), 30_303);
assert.equal(Math.max(...supervisorManifest.distribution.map(item => item.supervisors)), 30_304);
assert.equal(supervisorManifest.enabled, false);
assert.deepEqual(supervisorManifest.allowedTools, []);
assert.equal(supervisorManifest.maxSpendEur, 0);
assert.equal(supervisorManifest.materialized, false);
const supervisorSamples = [...iterateSyntheticSupervisors(33)];
assert.equal(supervisorSamples[0].id, "synthetic-supervisor-0000001");
assert.equal(supervisorSamples[32].divisionId, "division-33");
assert.ok(supervisorSamples.every(item => item.enabled === false && item.allowedTools.length === 0 && item.maxSpendEur === 0 && item.supervisesSyntheticProfilesOnly));
assert.throws(() => [...iterateSyntheticSupervisors(32)], /invalid_synthetic_supervisor_size/);
console.log("PASS: 1,000,010 virtual supervisor manifest, 33-division distribution and disabled/no-tool/zero-spend safeguards.");

import {
  EXPANDED_SYNTHETIC_AGENT_TARGET,
  EXPANDED_SYNTHETIC_SUPERVISOR_TARGET,
  createExpandedSyntheticCatalogueManifest,
  createExpandedSyntheticSupervisorManifest,
  iterateExpandedSyntheticSupervisors
} from "./brain-scale-catalogue.mjs";
const expectedTarget = "9e100000000000";
assert.equal(EXPANDED_SYNTHETIC_AGENT_TARGET, expectedTarget);
assert.equal(EXPANDED_SYNTHETIC_SUPERVISOR_TARGET, expectedTarget);
assert.equal(EXPANDED_SYNTHETIC_AGENT_TARGET, EXPANDED_SYNTHETIC_SUPERVISOR_TARGET);
const expandedAgents = createExpandedSyntheticCatalogueManifest();
const expandedSupervisors = createExpandedSyntheticSupervisorManifest();
assert.equal(expandedAgents.targetProfiles, expectedTarget);
assert.equal(expandedSupervisors.targetSupervisors, expectedTarget);
assert.equal(expandedAgents.targetExpression, "9*10^100000000000");
assert.equal(expandedSupervisors.targetExpression, expandedAgents.targetExpression);
assert.equal(expandedAgents.divisions, 33);
assert.equal(expandedSupervisors.divisions, 33);
assert.equal(expandedAgents.distribution.length, 33);
assert.equal(expandedSupervisors.distribution.length, 33);
const baseAllocation = "(3*(10^100000000000-1))/11";
for (let index = 0; index < 33; index += 1) {
  const expectedAllocation = index < 9 ? `(${baseAllocation})+1` : baseAllocation;
  assert.equal(expandedAgents.distribution[index].profiles, expectedAllocation);
  assert.equal(expandedSupervisors.distribution[index].supervisors, expectedAllocation);
}
for (const manifest of [expandedAgents, expandedSupervisors]) {
  assert.equal(manifest.enabled, false);
  assert.deepEqual(manifest.allowedTools, []);
  assert.equal(manifest.maxSpendEur, 0);
  assert.equal(manifest.materialized, false);
  assert.equal(manifest.generation, "symbolic-exact-bigint-scale");
}
assert.equal(expandedSupervisors.supervisesSyntheticProfilesOnly, true);
const supervisorSamplesBig = [...iterateExpandedSyntheticSupervisors(33)];
assert.equal(supervisorSamplesBig.length, 33);
assert.equal(supervisorSamplesBig[0].id, "synthetic-supervisor-0000000000000000001");
assert.ok(supervisorSamplesBig.every(item => item.enabled === false && item.allowedTools.length === 0 && item.maxSpendEur === 0));
console.log("PASS: equal symbolic 9*10^100000000000 targets, exact 33-division allocation expressions and disabled/no-tool/zero-spend safeguards.");

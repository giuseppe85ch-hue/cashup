import assert from "node:assert/strict";
import { buildSyntheticCatalogue, validateSyntheticCatalogue } from "./brain-scale-catalogue.mjs";

const profiles = buildSyntheticCatalogue(100_000);
const report = validateSyntheticCatalogue(profiles);
assert.deepEqual(report, {
  profiles: 100_000,
  divisions: 33,
  minPerDivision: 3_030,
  maxPerDivision: 3_031,
  enabledProfiles: 0,
  toolEnabledProfiles: 0,
  budgetedProfiles: 0
});
assert.throws(() => validateSyntheticCatalogue([...profiles.slice(0, -1), profiles[0]], 100_000), /duplicate_or_missing_profile_id/);
assert.throws(() => validateSyntheticCatalogue([{ ...profiles[0], enabled: true }], 1), /unsafe_synthetic_profile/);
assert.throws(() => validateSyntheticCatalogue([{ ...profiles[0], maxSpendEur: 1 }], 1), /unsafe_synthetic_profile/);
assert.throws(() => buildSyntheticCatalogue(32), /invalid_synthetic_catalogue_size/);
console.log("PASS: synthetic 100,000-profile catalogue; 33 balanced divisions; zero enabled agents, tools or spend.");
console.log(JSON.stringify(report));

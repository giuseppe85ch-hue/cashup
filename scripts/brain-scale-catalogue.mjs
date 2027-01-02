export const DIVISION_IDS = Object.freeze(Array.from({ length: 33 }, (_, index) => `division-${String(index + 1).padStart(2, "0")}`));
const ROLES = Object.freeze(["product_analyst", "qa_engineer", "security_reviewer", "integration_engineer", "documentation"]);
export const MAX_SYNTHETIC_CATALOGUE_SIZE = 100_000_000;
function validateCount(count, minimum = 1) { if (!Number.isSafeInteger(count) || count < minimum || count > MAX_SYNTHETIC_CATALOGUE_SIZE) throw new Error("invalid_synthetic_catalogue_size"); }
function profileAt(index) { return { id: `synthetic-agent-${String(index + 1).padStart(9, "0")}`, divisionId: DIVISION_IDS[index % 33], role: ROLES[index % ROLES.length], lifecycleState: "designed", enabled: false, allowedTools: [], maxSpendEur: 0 }; }
export function* iterateSyntheticCatalogue(count = MAX_SYNTHETIC_CATALOGUE_SIZE) { validateCount(count, 33); for (let index = 0; index < count; index += 1) yield profileAt(index); }
export function buildSyntheticCatalogue(count = 100_000) { return [...iterateSyntheticCatalogue(count)]; }
export function createSyntheticCatalogueManifest(count = MAX_SYNTHETIC_CATALOGUE_SIZE) {
  validateCount(count, 33);
  const base = Math.floor(count / 33), remainder = count % 33;
  return { targetProfiles: count, divisions: 33, distribution: DIVISION_IDS.map((divisionId, index) => ({ divisionId, profiles: base + (index < remainder ? 1 : 0) })), lifecycleState: "designed", enabled: false, allowedTools: [], maxSpendEur: 0, materialized: false, generation: "lazy" };
}
export function validateSyntheticCatalogue(profiles, expectedCount = 100_000) {
  validateCount(expectedCount);
  if (!profiles || typeof profiles[Symbol.iterator] !== "function") throw new Error("catalogue_not_iterable");
  const counts = Array(33).fill(0); let total = 0;
  for (const profile of profiles) {
    if (total >= expectedCount) throw new Error("catalogue_count_mismatch");
    const index = total; const expected = profileAt(index);
    if (!profile?.id || profile.id !== expected.id) throw new Error("duplicate_or_missing_profile_id");
    if (profile.divisionId !== expected.divisionId) throw new Error("unknown_or_misassigned_division");
    if (profile.role !== expected.role || profile.enabled !== false || profile.lifecycleState !== "designed" || !Array.isArray(profile.allowedTools) || profile.allowedTools.length !== 0 || Number(profile.maxSpendEur) !== 0) throw new Error("unsafe_synthetic_profile");
    counts[index % 33] += 1; total += 1;
  }
  if (total !== expectedCount) throw new Error("catalogue_count_mismatch");
  return { profiles: total, divisions: 33, minPerDivision: Math.min(...counts), maxPerDivision: Math.max(...counts), enabledProfiles: 0, toolEnabledProfiles: 0, budgetedProfiles: 0 };
}

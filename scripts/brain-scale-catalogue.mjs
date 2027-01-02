export const DIVISION_IDS = Object.freeze(Array.from({ length: 33 }, (_, index) => `division-${String(index + 1).padStart(2, "0")}`));
const ROLES = Object.freeze(["product_analyst", "qa_engineer", "security_reviewer", "integration_engineer", "documentation"]);
export const MAX_SYNTHETIC_CATALOGUE_SIZE = 1_000_000;
function validateCount(count) { if (!Number.isSafeInteger(count) || count < DIVISION_IDS.length || count > MAX_SYNTHETIC_CATALOGUE_SIZE) throw new Error("invalid_synthetic_catalogue_size"); }
export function* iterateSyntheticCatalogue(count = MAX_SYNTHETIC_CATALOGUE_SIZE) {
  validateCount(count);
  for (let index = 0; index < count; index += 1) yield { id: `synthetic-agent-${String(index + 1).padStart(7, "0")}`, divisionId: DIVISION_IDS[index % DIVISION_IDS.length], role: ROLES[index % ROLES.length], lifecycleState: "designed", enabled: false, allowedTools: [], maxSpendEur: 0 };
}
export function buildSyntheticCatalogue(count = 100_000) { return [...iterateSyntheticCatalogue(count)]; }
export function validateSyntheticCatalogue(profiles, expectedCount = 100_000) {
  validateCount(expectedCount);
  if (!profiles || typeof profiles[Symbol.iterator] !== "function") throw new Error("catalogue_not_iterable");
  const ids = new Set(), divisionCounts = new Map(DIVISION_IDS.map(id => [id, 0]));
  let total = 0;
  for (const profile of profiles) {
    total += 1; if (total > expectedCount) throw new Error("catalogue_count_mismatch");
    if (!profile?.id || ids.has(profile.id)) throw new Error("duplicate_or_missing_profile_id");
    ids.add(profile.id);
    if (!divisionCounts.has(profile.divisionId)) throw new Error("unknown_division");
    divisionCounts.set(profile.divisionId, divisionCounts.get(profile.divisionId) + 1);
    if (profile.enabled !== false || profile.lifecycleState !== "designed" || !Array.isArray(profile.allowedTools) || profile.allowedTools.length !== 0 || Number(profile.maxSpendEur) !== 0) throw new Error("unsafe_synthetic_profile");
  }
  if (total !== expectedCount) throw new Error("catalogue_count_mismatch");
  const counts = [...divisionCounts.values()];
  if (counts.some(count => count === 0) || Math.max(...counts) - Math.min(...counts) > 1) throw new Error("division_distribution_unbalanced");
  return { profiles: total, divisions: divisionCounts.size, minPerDivision: Math.min(...counts), maxPerDivision: Math.max(...counts), enabledProfiles: 0, toolEnabledProfiles: 0, budgetedProfiles: 0 };
}

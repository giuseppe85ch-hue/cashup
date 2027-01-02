export const DIVISION_IDS = Object.freeze(Array.from({ length: 33 }, (_, index) => `division-${String(index + 1).padStart(2, "0")}`));
const ROLES = Object.freeze(["product_analyst", "qa_engineer", "security_reviewer", "integration_engineer", "documentation"]);

export function buildSyntheticCatalogue(count = 100_000) {
  if (!Number.isSafeInteger(count) || count < DIVISION_IDS.length || count > 100_000) {
    throw new Error("invalid_synthetic_catalogue_size");
  }
  return Array.from({ length: count }, (_, index) => ({
    id: `synthetic-agent-${String(index + 1).padStart(6, "0")}`,
    divisionId: DIVISION_IDS[index % DIVISION_IDS.length],
    role: ROLES[index % ROLES.length],
    lifecycleState: "designed",
    enabled: false,
    allowedTools: [],
    maxSpendEur: 0
  }));
}

export function validateSyntheticCatalogue(profiles, expectedCount = 100_000) {
  if (!Array.isArray(profiles) || profiles.length !== expectedCount) throw new Error("catalogue_count_mismatch");
  const ids = new Set();
  const divisionCounts = new Map(DIVISION_IDS.map(id => [id, 0]));
  for (const profile of profiles) {
    if (!profile?.id || ids.has(profile.id)) throw new Error("duplicate_or_missing_profile_id");
    ids.add(profile.id);
    if (!divisionCounts.has(profile.divisionId)) throw new Error("unknown_division");
    divisionCounts.set(profile.divisionId, divisionCounts.get(profile.divisionId) + 1);
    if (profile.enabled !== false || profile.lifecycleState !== "designed" ||
        !Array.isArray(profile.allowedTools) || profile.allowedTools.length !== 0 ||
        Number(profile.maxSpendEur) !== 0) {
      throw new Error("unsafe_synthetic_profile");
    }
  }
  const counts = [...divisionCounts.values()];
  if (counts.some(count => count === 0) || Math.max(...counts) - Math.min(...counts) > 1) {
    throw new Error("division_distribution_unbalanced");
  }
  return {
    profiles: ids.size,
    divisions: divisionCounts.size,
    minPerDivision: Math.min(...counts),
    maxPerDivision: Math.max(...counts),
    enabledProfiles: 0,
    toolEnabledProfiles: 0,
    budgetedProfiles: 0
  };
}

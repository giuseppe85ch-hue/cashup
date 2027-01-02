export const DIVISION_IDS = Object.freeze(Array.from({ length: 33 }, (_, index) => `division-${String(index + 1).padStart(2, "0")}`));
const ROLES = Object.freeze(["product_analyst", "qa_engineer", "security_reviewer", "integration_engineer", "documentation"]);
export const MAX_SYNTHETIC_CATALOGUE_SIZE = 990_000_000_000;
function validateCount(count, minimum = 1) { if (!Number.isSafeInteger(count) || count < minimum || count > MAX_SYNTHETIC_CATALOGUE_SIZE) throw new Error("invalid_synthetic_catalogue_size"); }
function profileAt(index) { return { id: `synthetic-agent-${String(index + 1).padStart(12, "0")}`, divisionId: DIVISION_IDS[index % 33], role: ROLES[index % ROLES.length], lifecycleState: "designed", enabled: false, allowedTools: [], maxSpendEur: 0 }; }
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
    const expected = profileAt(total);
    if (!profile?.id || profile.id !== expected.id) throw new Error("duplicate_or_missing_profile_id");
    if (profile.divisionId !== expected.divisionId) throw new Error("unknown_or_misassigned_division");
    if (profile.role !== expected.role || profile.enabled !== false || profile.lifecycleState !== "designed" || !Array.isArray(profile.allowedTools) || profile.allowedTools.length !== 0 || Number(profile.maxSpendEur) !== 0) throw new Error("unsafe_synthetic_profile");
    counts[total % 33] += 1; total += 1;
  }
  if (total !== expectedCount) throw new Error("catalogue_count_mismatch");
  return { profiles: total, divisions: 33, minPerDivision: Math.min(...counts), maxPerDivision: Math.max(...counts), enabledProfiles: 0, toolEnabledProfiles: 0, budgetedProfiles: 0 };
}

export const MAX_SYNTHETIC_SUPERVISOR_SIZE = 1_000_010;
const SUPERVISOR_ROLES = Object.freeze(["division_supervisor","cross_division_coordinator","quality_supervisor","security_supervisor","integration_supervisor","compliance_supervisor","release_supervisor","reliability_supervisor","audit_supervisor","risk_supervisor","performance_supervisor"]);
export function* iterateSyntheticSupervisors(count = MAX_SYNTHETIC_SUPERVISOR_SIZE) {
  if (!Number.isSafeInteger(count) || count < 33 || count > MAX_SYNTHETIC_SUPERVISOR_SIZE) throw new Error("invalid_synthetic_supervisor_size");
  for (let index = 0; index < count; index += 1) yield { id: `synthetic-supervisor-${String(index + 1).padStart(7, "0")}`, divisionId: DIVISION_IDS[index % 33], role: SUPERVISOR_ROLES[index % SUPERVISOR_ROLES.length], lifecycleState: "designed", enabled: false, allowedTools: [], maxSpendEur: 0, supervisesSyntheticProfilesOnly: true };
}
export function createSyntheticSupervisorManifest(count = MAX_SYNTHETIC_SUPERVISOR_SIZE) {
  if (!Number.isSafeInteger(count) || count < 33 || count > MAX_SYNTHETIC_SUPERVISOR_SIZE) throw new Error("invalid_synthetic_supervisor_size");
  const base = Math.floor(count / 33), remainder = count % 33;
  return { targetSupervisors: count, divisions: 33, distribution: DIVISION_IDS.map((divisionId, index) => ({ divisionId, supervisors: base + (index < remainder ? 1 : 0) })), roles: [...SUPERVISOR_ROLES], lifecycleState: "designed", enabled: false, allowedTools: [], maxSpendEur: 0, supervisesSyntheticProfilesOnly: true, materialized: false, generation: "lazy" };
}

export const EXPANDED_SYNTHETIC_AGENT_TARGET = "900000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000";
export const EXPANDED_SYNTHETIC_SUPERVISOR_TARGET = "900000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000";
function exactBigIntCount(value, maximum, code) {
  let parsed;
  try { parsed = typeof value === "bigint" ? value : BigInt(value); } catch { throw new Error(code); }
  if (parsed < 33n || parsed > BigInt(maximum)) throw new Error(code);
  return parsed;
}
export function createExpandedSyntheticCatalogueManifest() {
  const total = BigInt(EXPANDED_SYNTHETIC_AGENT_TARGET), base = total / 33n, remainder = total % 33n;
  return { targetProfiles: total.toString(), divisions: 33, distribution: DIVISION_IDS.map((divisionId, index) => ({ divisionId, profiles: (base + (BigInt(index) < remainder ? 1n : 0n)).toString() })), lifecycleState: "designed", enabled: false, allowedTools: [], maxSpendEur: 0, materialized: false, generation: "lazy-bigint-manifest" };
}
export function createExpandedSyntheticSupervisorManifest() {
  const total = BigInt(EXPANDED_SYNTHETIC_SUPERVISOR_TARGET), base = total / 33n, remainder = total % 33n;
  return { targetSupervisors: total.toString(), divisions: 33, distribution: DIVISION_IDS.map((divisionId, index) => ({ divisionId, supervisors: (base + (BigInt(index) < remainder ? 1n : 0n)).toString() })), roles: [...SUPERVISOR_ROLES], lifecycleState: "designed", enabled: false, allowedTools: [], maxSpendEur: 0, supervisesSyntheticProfilesOnly: true, materialized: false, generation: "lazy-bigint-manifest" };
}
export function* iterateExpandedSyntheticSupervisors(count = 33) {
  const total = exactBigIntCount(count, Number.MAX_SAFE_INTEGER, "invalid_expanded_supervisor_sample_size");
  for (let index = 0n; index < total; index += 1n) yield { id: `synthetic-supervisor-${(index + 1n).toString().padStart(19, "0")}`, divisionId: DIVISION_IDS[Number(index % 33n)], role: SUPERVISOR_ROLES[Number(index % BigInt(SUPERVISOR_ROLES.length))], lifecycleState: "designed", enabled: false, allowedTools: [], maxSpendEur: 0, supervisesSyntheticProfilesOnly: true };
}

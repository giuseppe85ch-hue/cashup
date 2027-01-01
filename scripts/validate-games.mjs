import fs from "node:fs";
import path from "node:path";

// The authoritative 20,000-concept catalogue is the 19-file list in games/catalog-index.json.
// The unindexed catalog-1000.json is retained as a legacy source and is not added to current totals.
const root = process.cwd();
const files = [
  "catalog.json",
  "catalog-2001-3000.json",
  "catalog-3001-4000.json",
  "catalog-4001-5000.json",
  "catalog-5001-6000.json",
  "catalog-6001-7000.json",
  "catalog-7001-8000.json",
  "catalog-8001-9000.json",
  "catalog-9001-10000.json",
  ...Array.from({ length: 10 }, (_, i) => `catalog-${10001 + i * 1000}-${11000 + i * 1000}.json`)
];
const ids = new Set();
const titles = new Set();
let total = 0;
const categoryCounts = new Map();
for (const file of files) {
  const fullPath = path.join(root, "games", file);
  const data = JSON.parse(fs.readFileSync(fullPath, "utf8"));
  if (!Array.isArray(data.games)) throw new Error(file + ": games array missing");
  for (const game of data.games) {
    if (!game.id || !game.title || !game.category || !game.description) {
      throw new Error(file + ": incomplete game entry");
    }
    const id = String(game.id);
    if (ids.has(id)) throw new Error("Duplicate game ID: " + id);
    ids.add(id);
    const title = String(game.title).trim().toLocaleLowerCase("it");
    if (titles.has(title)) throw new Error("Duplicate game title: " + game.title);
    titles.add(title);
    categoryCounts.set(String(game.category), (categoryCounts.get(String(game.category)) || 0) + 1);
    total++;
  }
}
if (total !== 20000) throw new Error("Expected 20000 catalog concepts, found " + total);
const index = JSON.parse(fs.readFileSync(path.join(root, "games", "catalog-index.json"), "utf8"));
if (index.total_concepts !== total) {
  throw new Error("Catalog index total_concepts mismatch: expected " + total + ", found " + index.total_concepts);
}
const categoryAudit = JSON.parse(fs.readFileSync(path.join(root, "docs", "CASHUP_GAME_CATEGORY_DISTRIBUTION_AUDIT_2026-12-25.json"), "utf8"));
const normalizedCategoryCounts = Object.fromEntries([...categoryCounts.entries()].sort((a, b) => a[0].localeCompare(b[0], "it")));
const normalizedAuditCounts = Object.fromEntries(Object.entries(categoryAudit.categoryCounts).sort((a, b) => a[0].localeCompare(b[0], "it")));
if (categoryAudit.recordCount !== total ||
    categoryAudit.uniqueIdCount !== ids.size ||
    categoryAudit.comparison?.actualRecordCount !== total ||
    categoryAudit.comparison?.actualDistinctCategoryLabels !== categoryCounts.size ||
    JSON.stringify(normalizedCategoryCounts) !== JSON.stringify(normalizedAuditCounts)) {
  throw new Error("Source-derived game category distribution audit is stale or inconsistent with the 19 catalogue shards");
}
const missingCategoryLabels = [...categoryCounts.keys()].filter((name) => !index.categories.some((category) => category.name === name)).sort((a, b) => a.localeCompare(b, "it"));
const auditedMissingLabels = [...(categoryAudit.comparison?.missingFromIndex || [])].sort((a, b) => a.localeCompare(b, "it"));
if (JSON.stringify(missingCategoryLabels) !== JSON.stringify(auditedMissingLabels)) {
  throw new Error("Game category labels missing from the discovery index differ from the audited source data");
}
const categoryCountMismatches = index.categories.flatMap((category) => {
  const actual = categoryCounts.get(category.name) || 0;
  return actual !== category.count ? [{ id: String(category.category_id), name: category.name, status: category.status, indexCount: category.count, actual }] : [];
}).sort((a, b) => a.id.localeCompare(b.id));
const auditedMismatches = [...(categoryAudit.comparison?.categoryCountMismatches || [])].sort((a, b) => String(a.id).localeCompare(String(b.id)));
if (JSON.stringify(categoryCountMismatches) !== JSON.stringify(auditedMismatches)) {
  throw new Error("Game category count mismatches differ from the audited source data");
}
const policy = JSON.parse(fs.readFileSync(path.join(root, "games", "catalog-policy.json"), "utf8"));
const progressionStandard = fs.readFileSync(path.join(root, "games", "UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md"), "utf8");
const miniCatalog = JSON.parse(fs.readFileSync(path.join(root, "games", "mini-games", "catalog.json"), "utf8"));
if (policy.mainCatalog.progressionTargetPerGame !== 100000000000 ||
    policy.miniGames.progressionTargetPerGame !== 100000000000 ||
    miniCatalog.progressionTargetPerGame !== 100000000000 ||
    !progressionStandard.includes("100,000,000,000") ||
    progressionStandard.includes("500,000,000")) {
  throw new Error("Every main game and mini-game must use the current 100-billion meaningful progression-unit standard");
}
if (miniCatalog.targetCount !== policy.miniGames.targetCount ||
    miniCatalog.count !== policy.miniGames.currentIndexedConceptCount ||
    miniCatalog.requiredLaunchReadyCount !== policy.miniGames.requiredLaunchReadyCount ||
    miniCatalog.currentReleaseVerifiedCount !== policy.miniGames.currentReleaseVerifiedCount ||
    miniCatalog.excludedFromMainGamesTarget !== true) {
  throw new Error("Separate mini-game catalog counts or release status drifted from the authoritative policy");
}
if (index.target_concepts !== null ||
    index.target_categories !== policy.taxonomy.catalogDiscovery.approvedPlanTotalCategories ||
    index.planned_categories !== policy.taxonomy.catalogDiscovery.plannedAdditionalCategories ||
    index.launch_target_complete_games !== policy.mainCatalog.minimumCompleteGames ||
    index.targets?.mainCatalogMinimumCompleteGames !== policy.mainCatalog.minimumCompleteGames ||
    index.targets?.mainCatalogLaunchReadyGames !== policy.mainCatalog.currentReleaseVerifiedCount ||
    index.targets?.miniGamesLaunchReady !== policy.miniGames.currentReleaseVerifiedCount ||
    index.targets?.requiredMainGamesByDeadline !== policy.mainCatalog.requiredReleaseVerifiedByDeadline ||
    index.targets?.requiredMiniGamesByDeadline !== policy.miniGames.requiredLaunchReadyCount ||
    index.targets?.catalogExpandable !== true ||
    index.targets?.totalIndexedCategoryRecords !== policy.taxonomy.catalogDiscovery.indexedCategoryRecords) {
  throw new Error("Catalog index targets do not match the authoritative game catalog policy");
}
if (!Array.isArray(index.files) || index.files.length !== files.length) {
  throw new Error("Catalog index file list mismatch: expected " + files.length + " files");
}
const indexedPaths = new Set();
const expectedPaths = new Set(files.map((file) => "games/" + file));
let indexedTotal = 0;
for (const entry of index.files) {
  if (!entry.path || indexedPaths.has(entry.path)) throw new Error("Missing or duplicate catalog index path: " + entry.path);
  if (!expectedPaths.has(entry.path)) throw new Error("Unexpected catalog index path: " + entry.path);
  indexedPaths.add(entry.path);
  const data = JSON.parse(fs.readFileSync(path.join(root, "games", path.basename(entry.path)), "utf8"));
  const games = data.games;
  if (!Array.isArray(games) || entry.count !== games.length) {
    throw new Error("Catalog index count mismatch for " + entry.path);
  }
  // Catalog batches may use prefixed IDs (CU-8001, CU2-00001); trust the
  // explicit range stored with the batch, falling back to numeric endpoints
  // only for legacy files that do not declare a range.
  const expectedIds = typeof data.range === "string"
    ? data.range
    : (Array.isArray(data.range) && data.batch
      ? data.batch + "-" + String(data.range[0]).padStart(5, "0") + "–" + data.batch + "-" + String(data.range[1]).padStart(5, "0")
      : (games[0].id + "–" + games[games.length - 1].id));
  if (entry.ids !== expectedIds) throw new Error("Catalog index ID range mismatch for " + entry.path + ": expected " + expectedIds + ", found " + entry.ids);
  indexedTotal += entry.count;
}
if (indexedPaths.size !== expectedPaths.size) throw new Error("Catalog index is missing one or more source files");
if (indexedTotal !== total) throw new Error("Catalog index file counts sum to " + indexedTotal + ", expected " + total);
const plan = JSON.parse(fs.readFileSync(path.join(root, "games", "catalog-350-categories-plan.json"), "utf8"));
if (plan.status !== "historical_superseded_600_category_plan_snapshot") {
  throw new Error("Legacy 600-category plan must remain explicitly historical");
}
if (plan.target_concepts !== null || plan.target_per_category !== null || plan.launch_target_complete_games !== null ||
    !String(plan.category_target_distribution).startsWith("Retired historical allocation:")) {
  throw new Error("Retired historical concept allocation and launch-game targets must not be active");
}
if (plan.categories?.length !== 600) throw new Error("Historical snapshot must preserve its 600 category records");
if (policy.taxonomy?.currentCategoryCount !== 100 || policy.taxonomy?.categoryTarget !== 100) {
  throw new Error("Broad family taxonomy must remain at 100 categories");
}
if (policy.taxonomy?.catalogDiscovery?.indexedCategoryRecords !== 1100) {
  throw new Error("Discovery taxonomy must declare 1,100 indexed records");
}
if (policy.taxonomy.catalogDiscovery.approvedPlanTotalCategories !== 600 ||
    policy.taxonomy.catalogDiscovery.plannedAdditionalCategories !== 500 ||
    policy.taxonomy.catalogDiscovery.additionalProposedCategories !== 500) {
  throw new Error("Discovery taxonomy must distinguish the approved 600-category plan from 500 indexed unapproved proposals");
}
const categoryStatusCounts = index.categories.reduce((counts, item) => {
  counts[item.status] = (counts[item.status] || 0) + 1;
  return counts;
}, {});
if (index.categories.length !== 1100 ||
    categoryStatusCounts.existing_category !== 100 ||
    categoryStatusCounts.planned_category !== 500 ||
    categoryStatusCounts.proposed_category !== 500) {
  throw new Error("Discovery index must contain 100 authored, 500 planned and 500 proposed records");
}
const discoveryIds = new Set();
const discoveryNames = new Set();
for (const category of index.categories) {
  if (!/^\d{3,4}$/.test(String(category.category_id)) ||
      discoveryIds.has(String(category.category_id)) ||
      discoveryNames.has(String(category.name).trim().toLocaleLowerCase("it"))) {
    throw new Error("Missing or duplicate discovery category ID/name: " + category.category_id);
  }
  discoveryIds.add(String(category.category_id));
  discoveryNames.add(String(category.name).trim().toLocaleLowerCase("it"));
}
if (index.targets?.totalIndexedCategoryRecords !== 1100 ||
    index.targets?.totalApprovedPlanCategories !== 600 ||
    index.targets?.plannedAdditionalCategories !== 500 ||
    index.targets?.additionalProposedCategories !== 500) {
  throw new Error("Discovery index summary does not match category records");
}
console.log("CASHUP GAMES catalog OK:", total, "unique concepts;", categoryCounts.size, "source category labels;", missingCategoryLabels.length, "labels missing from discovery taxonomy;", categoryCountMismatches.length, "taxonomy usage-count mismatches; source audit matches all 19 shards.");

const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const families = JSON.parse(fs.readFileSync(path.join(root, "games/families.json"), "utf8"));
const policy = JSON.parse(fs.readFileSync(path.join(root, "games/catalog-policy.json"), "utf8"));
const catalogIndex = JSON.parse(fs.readFileSync(path.join(root, "games/catalog-index.json"), "utf8"));
const ids = families.families.map((x) => x.id);
const required = ["board-games","cards","dice-games","bocce","hunting","animal-training","arcade-cabinet"];
const categories = new Set(families.families.map((x) => x.category));
const hunting = families.families.filter((x) => ["hunting","animal-training","animal-care"].includes(x.category));
const failures = [];
const levelPolicy = policy.universalLevelProgression;
const indexLevelPolicy = catalogIndex.universalLevelProgression;
if (!fs.existsSync(path.join(root, "games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md"))) failures.push("universal level progression standard document missing");
if (!levelPolicy || levelPolicy.standardPath !== "games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md" || levelPolicy.minimumPlayableProgressionUnitsPerGame !== 100000000000 || levelPolicy.appliesTo !== "every-individual-game-including-mini-games" || levelPolicy.continuousExpansion !== true || levelPolicy.fixedFinalLevel !== false || levelPolicy.proceduralContentRequiresValidation !== true) failures.push("universal per-game 100-billion progression policy missing or stale");
if (!indexLevelPolicy || JSON.stringify(indexLevelPolicy) !== JSON.stringify(levelPolicy)) failures.push("catalogue index progression policy does not match the canonical policy");

const productsRoot = path.join(root, "games/products");
function findGameManifests(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return findGameManifests(fullPath);
    return entry.isFile() && entry.name === "game.json" ? [fullPath] : [];
  });
}
const productGameManifests = findGameManifests(productsRoot);
if (productGameManifests.length === 0) failures.push("no product game manifests found for per-title progression validation");
for (const manifestPath of productGameManifests) {
  try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    const progression = manifest.progressionPlan;
    if (!progression || progression.standardPath !== "games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md" || progression.minimumPlayableProgressionUnitsPerGame !== 100000000000 || progression.continuousExpansion !== true || progression.fixedFinalLevel !== false) {
      failures.push("per-game 100-billion progression declaration missing or stale: " + path.relative(root, manifestPath));
    }
    const counts = progression?.counts;
    if (!counts || ["designed","generated","validated","playable","releaseApproved","live"].some((key) => !Number.isInteger(counts[key]) || counts[key] < 0)) {
      failures.push("per-game progression evidence counters missing or invalid: " + path.relative(root, manifestPath));
    }
  } catch (error) {
    failures.push("invalid game manifest " + path.relative(root, manifestPath) + ": " + error.message);
  }
}

const evolutionPolicy = policy.continuousEvolutionStandard;
const indexEvolutionPolicy = catalogIndex.continuousEvolutionStandard;
if (!evolutionPolicy || evolutionPolicy.standardPath !== "ecosystem/CONTINUOUS_PRODUCT_EVOLUTION_STANDARD.md" || evolutionPolicy.weeklyBacklogReview !== true || evolutionPolicy.monthlyReleaseReadinessReview !== true || evolutionPolicy.quarterlyProductHealthReview !== true || evolutionPolicy.criticalFixesOutOfCycle !== true || evolutionPolicy.productionReleaseRequiresQualityGatesAndApproval !== true) failures.push("continuous product evolution policy missing or stale");
if (!fs.existsSync(path.join(root, "ecosystem/CONTINUOUS_PRODUCT_EVOLUTION_STANDARD.md"))) failures.push("continuous product evolution standard document missing");
if (!indexEvolutionPolicy || JSON.stringify(indexEvolutionPolicy) !== JSON.stringify(evolutionPolicy)) failures.push("catalogue index continuous evolution policy does not match canonical policy");
if (families.count !== families.families.length) failures.push("family count mismatch");
if (families.count !== 345) failures.push("taxonomy must contain 345 game families");
if (families.expansionProposal?.newUnapprovedProposals !== 100 || families.expansionProposal?.totalUnapprovedProposals !== 500 || families.expansionProposal?.indexedCategoryRecords !== 1100) failures.push("new 100-category expansion proposal register metadata missing or stale");
if (categories.size !== 100) failures.push("taxonomy must contain 100 unique categories");
if (policy.taxonomy.currentCategoryCount !== categories.size) failures.push("taxonomy category count mismatch");
const categoryStatusCounts = catalogIndex.categories.reduce((counts, item) => { counts[item.status] = (counts[item.status] || 0) + 1; return counts; }, {});
if (catalogIndex.categories.length !== 1100 || new Set(catalogIndex.categories.map((x) => x.category_id)).size !== 1100) failures.push("discovery index must contain 1100 unique category records");
if (catalogIndex.target_concepts !== null || catalogIndex.targets.totalIndexedCategoryRecords !== 1100 || catalogIndex.targets.totalApprovedPlanCategories !== 600 || catalogIndex.targets.additionalProposedCategories !== 500) failures.push("catalogue concept ceiling or category target metadata is stale");
if (categoryStatusCounts.existing_category !== 100 || categoryStatusCounts.planned_category !== 500 || categoryStatusCounts.proposed_category !== 500) failures.push("discovery category status counts must be 100 authored, 500 planned and 500 proposed");
if (policy.taxonomy.catalogDiscovery?.indexedCategoryRecords !== 1100 || policy.taxonomy.catalogDiscovery?.approvedPlanTotalCategories !== 600 || policy.taxonomy.catalogDiscovery?.plannedAdditionalCategories !== 500 || policy.taxonomy.catalogDiscovery?.additionalProposedCategories !== 500) failures.push("catalogue discovery taxonomy policy does not match the index");
if (catalogIndex.target_categories !== 600 || catalogIndex.planned_categories !== 500 || catalogIndex.launch_target_complete_games !== policy.mainCatalog.minimumCompleteGames || catalogIndex.targets?.mainCatalogMinimumCompleteGames !== policy.mainCatalog.minimumCompleteGames || catalogIndex.targets?.mainCatalogLaunchReadyGames !== policy.mainCatalog.currentReleaseVerifiedCount || catalogIndex.targets?.miniGamesLaunchReady !== policy.miniGames.currentReleaseVerifiedCount || catalogIndex.targets?.mainCatalogHasUpperLimit !== false || catalogIndex.targets?.requiredMainGamesByDeadline !== policy.mainCatalog.requiredReleaseVerifiedByDeadline || catalogIndex.targets?.requiredMiniGamesByDeadline !== policy.miniGames.requiredLaunchReadyCount || catalogIndex.targets?.catalogExpandable !== true) failures.push("catalogue index contains stale category or launch targets");
if (new Set(ids).size !== ids.length) failures.push("duplicate family IDs");
for (const category of required) if (!categories.has(category)) failures.push("missing category: " + category);
for (const id of ["chess-variants","international-checkers","backgammon-suite","go-strategy","shogi-arena","xiangqi-palace","briscola-italiana","scopa-italiana","tressette-table","dice-yacht","bocce-volo","petanque-world","hunting-waterfowl","hunting-upland-birds","hunting-big-game","hunting-small-game","hunting-wild-boar","hunting-dog-pointers","hunting-dog-retrievers","search-rescue-dogs","horse-training-academy","falconry-and-raptors","water-polo-arena","open-water-swimming","sea-swimming-crossings","ocean-kayak-racing","canoe-sprint","canoe-slalom","rowing-regatta","dragon-boat-racing","surfing-world-tour","powerboat-circuit","jet-ski-racing","wakeboard-park","underwater-hockey","lifesaving-sport","equestrian-palio-siena","horse-racing-gallop","horse-racing-trot","horse-racing-sulky","equestrian-polo","equestrian-show-jumping","equestrian-dressage","equestrian-eventing","equestrian-carriage-driving","target-sport-clay-pigeon","target-sport-sporting-clays","archery-olympic-target","archery-field-course","archery-3d-course"]) {
  if (!ids.includes(id)) failures.push("missing family: " + id);
}
if (policy.mainCatalog.targetFullGames !== 90000000 || policy.mainCatalog.minimumCompleteGames !== 90000000 || policy.mainCatalog.hasUpperLimit !== false || policy.mainCatalog.requiredReleaseVerifiedByDeadline !== 90000000 || policy.mainCatalog.releaseDeadline !== "2027-01-07" || policy.mainCatalog.currentReleaseVerifiedCount !== 0) failures.push("main catalogue must enforce the 90,000,000 January 7 milestone while preserving zero current verified games and unlimited expansion");
if (policy.miniGames.maximum !== null || policy.miniGames.targetCount !== 500000 || policy.miniGames.requiredLaunchReadyCount !== 500000 || policy.miniGames.releaseDeadline !== "2027-01-07" || policy.miniGames.currentIndexedConceptCount !== 20000 || policy.miniGames.currentPlayableCount !== 0 || policy.miniGames.currentPlayablePrototypeCount !== 5 || policy.miniGames.currentReleaseVerifiedCount !== 0 || policy.miniGames.catalogExpandable !== true || !policy.miniGames.excludedFromMainGamesTarget) failures.push("mini-game 500,000 January 7 milestone, unlimited expansion, current evidence and separation mismatch");
if (!policy.aquaticAndMarineSports.disciplines.includes("water-polo")) failures.push("water polo missing");
if (!policy.aquaticAndMarineSports.disciplines.includes("offshore-sailing")) failures.push("offshore sea sports missing");
if (policy.taxonomy.currentFamilyCount !== families.count) failures.push("taxonomy family count mismatch");
if (policy.miniGames.catalogPath !== "games/mini-games/catalog.json") failures.push("mini-game section path missing");
const miniCatalog = JSON.parse(fs.readFileSync(path.join(root, policy.miniGames.catalogPath), "utf8"));
const miniShards = miniCatalog.shards.map((file) => JSON.parse(fs.readFileSync(path.join(root, file), "utf8")));
const miniGames = miniShards.flatMap((shard) => shard.games);
if (miniCatalog.count !== 20000 || miniCatalog.targetCount !== 500000 || miniCatalog.requiredLaunchReadyCount !== 500000 || miniCatalog.currentReleaseVerifiedCount !== 0 || miniCatalog.catalogExpandable !== true || miniCatalog.releaseDeadline !== "2027-01-07" || miniGames.length !== 20000) failures.push("mini-game catalogue must preserve 20,000 actual indexed concepts while enforcing the separate 500,000 release-verified milestone");
if (new Set(miniGames.map((x) => x.id)).size !== 20000) failures.push("mini-game IDs must be unique");
if (miniGames.some((x) => x.playable !== false || x.status !== "concept")) failures.push("mini-game implementation status must remain explicit");
if (policy.mainCatalog.countIncludesMiniGames !== false) failures.push("mini-games must be excluded from main count");
if (policy.mainCatalog.generationPolicy.includes("never count") === false) failures.push("procedural variants must not count as complete games");
if (hunting.length < 25) failures.push("hunting and animal-training coverage too small");
if (!policy.boardAndTableGames.tournamentFormats.includes("double-elimination")) failures.push("board tournament formats missing");
if (!policy.huntingAndAnimalWelfare.teamModes.includes("simulated-battue-team-event")) failures.push("hunting team formats missing");
if (failures.length) {
  console.error(failures.join("\\n"));
  process.exit(1);
}
console.log(JSON.stringify({perGameMinimumProgressionUnits: levelPolicy.minimumPlayableProgressionUnitsPerGame, productGameManifestsValidated: productGameManifests.length, progressionAppliesToMiniGames: true, progressionStandard: levelPolicy.standardPath, families: families.count, familyTaxonomyCategories: categories.size, discoveryCategoryRecords: catalogIndex.categories.length, discoveryCategoryStatusCounts: categoryStatusCounts, huntingAndAnimalTrainingFamilies: hunting.length, mainMinimumCompleteGames: policy.mainCatalog.minimumCompleteGames, mainReleaseVerifiedTargetByDeadline: policy.mainCatalog.requiredReleaseVerifiedByDeadline,
  currentReleaseVerifiedMainGames: policy.mainCatalog.currentReleaseVerifiedCount, mainHasUpperLimit: policy.mainCatalog.hasUpperLimit, miniGameReleaseVerifiedTargetByDeadline: policy.miniGames.requiredLaunchReadyCount, currentPlayableMiniGamePrototypes: policy.miniGames.currentPlayablePrototypeCount, releaseVerifiedMiniGames: policy.miniGames.currentReleaseVerifiedCount, miniGamesSeparate: true, result: "PASS"}, null, 2));

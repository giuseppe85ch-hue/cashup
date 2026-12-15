const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const families = JSON.parse(fs.readFileSync(path.join(root, "games/families.json"), "utf8"));
const policy = JSON.parse(fs.readFileSync(path.join(root, "games/catalog-policy.json"), "utf8"));
const ids = families.families.map((x) => x.id);
const required = ["board-games","cards","dice-games","bocce","hunting","animal-training"];
const categories = new Set(families.families.map((x) => x.category));
const hunting = families.families.filter((x) => ["hunting","animal-training","animal-care"].includes(x.category));
const failures = [];
if (families.count !== families.families.length) failures.push("family count mismatch");
if (new Set(ids).size !== ids.length) failures.push("duplicate family IDs");
for (const category of required) if (!categories.has(category)) failures.push("missing category: " + category);
for (const id of ["chess-variants","international-checkers","backgammon-suite","go-strategy","shogi-arena","xiangqi-palace","briscola-italiana","scopa-italiana","tressette-table","dice-yacht","bocce-volo","petanque-world","hunting-waterfowl","hunting-upland-birds","hunting-big-game","hunting-small-game","hunting-wild-boar","hunting-dog-pointers","hunting-dog-retrievers","search-rescue-dogs","horse-training-academy","falconry-and-raptors"]) {
  if (!ids.includes(id)) failures.push("missing family: " + id);
}
if (policy.mainCatalog.targetFullGames !== 20000000) failures.push("main catalog target must be 20 million");
if (policy.miniGames.maximum !== 30 || !policy.miniGames.excludedFromMainGamesTarget) failures.push("mini-game separation/cap incorrect");
if (policy.mainCatalog.countIncludesMiniGames !== false) failures.push("mini-games must be excluded from main count");
if (policy.mainCatalog.generationPolicy.includes("never count") === false) failures.push("procedural variants must not count as complete games");
if (hunting.length < 15) failures.push("hunting and animal-training coverage too small");
if (failures.length) {
  console.error(failures.join("\\n"));
  process.exit(1);
}
console.log(JSON.stringify({families: families.count, categories: categories.size, huntingAndAnimalTrainingFamilies: hunting.length, mainFullGameTarget: policy.mainCatalog.targetFullGames, miniGameMaximum: policy.miniGames.maximum, miniGamesSeparate: true, result: "PASS"}, null, 2));

import fs from "node:fs";
import path from "node:path";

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
    total++;
  }
}
if (total !== 20000) throw new Error("Expected 20000 catalog concepts, found " + total);
const index = JSON.parse(fs.readFileSync(path.join(root, "games", "catalog-index.json"), "utf8"));
if (index.total_concepts !== total) {
  throw new Error("Catalog index total_concepts mismatch: expected " + total + ", found " + index.total_concepts);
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
if (plan.currently_authored_concepts !== total) {
  throw new Error("Category plan concept count mismatch: expected " + total + ", found " + plan.currently_authored_concepts);
}
if (plan.categories?.length !== 600) throw new Error("Expected 600 planned categories");
const existing = plan.categories.filter((item) => item.status === "existing_category").length;
const planned = plan.categories.filter((item) => item.status === "planned_category").length;
if (existing !== 100 || planned !== 500) {
  throw new Error("Unexpected category status counts: " + existing + " existing, " + planned + " planned");
}
if (plan.target_concepts !== 2000000) {
  throw new Error("Expected strategic target of 2,000,000 concepts");
}
if (plan.launch_target_complete_games !== 1000) {
  throw new Error("Expected launch target of 1,000 complete games");
}
if (plan.currently_playable_prototypes !== 10 || plan.currently_complete_games !== 0) {
  throw new Error("Prototype and production-ready game counts must remain separate and explicit");
}
if (index.target_concepts !== plan.target_concepts || index.target_categories !== 600) {
  throw new Error("Catalog index strategic target does not match the category plan");
}
const categoryIds = new Set();
let categoryTargetTotal = 0;
for (const category of plan.categories) {
  if (!/^\d{3}$/.test(String(category.category_id)) || categoryIds.has(String(category.category_id))) {
    throw new Error("Missing or duplicate category ID: " + category.category_id);
  }
  categoryIds.add(String(category.category_id));
  if (!Number.isInteger(category.target_concepts) || category.target_concepts < 1) {
    throw new Error("Invalid concept target for category " + category.category_id);
  }
  categoryTargetTotal += category.target_concepts;
}
for (let id = 1; id <= 600; id++) {
  if (!categoryIds.has(String(id).padStart(3, "0"))) {
    throw new Error("Missing category ID: " + String(id).padStart(3, "0"));
  }
}
const target3334 = plan.categories.filter((item) => item.target_concepts === 3334).length;
const target3333 = plan.categories.filter((item) => item.target_concepts === 3333).length;
if (categoryTargetTotal !== 2000000 || target3334 !== 200 || target3333 !== 400) {
  throw new Error("Category targets must sum to 2,000,000 (200 x 3,334 and 400 x 3,333); found " + categoryTargetTotal);
}
console.log("CASHUP GAMES catalog OK:", total, "unique concepts;", existing, "categories populated;", planned, "planned;", categoryTargetTotal, "concept target across 600 categories.");

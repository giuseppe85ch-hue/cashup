const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const file = path.join(root, "games/machines-mobility-catalog.json");
const catalog = JSON.parse(fs.readFileSync(file, "utf8"));
const failures = [];
const ids = catalog.concepts.map((item) => item.id);
const divisionIds = catalog.divisions.map((item) => item.id);
if (catalog.schemaVersion !== 1) failures.push("unsupported schema version");
if (catalog.catalogId !== "cashup-machines-mobility-world") failures.push("catalog ID mismatch");
if (catalog.status !== "approved-product-direction-and-concept-backlog") failures.push("approval status missing");
if (catalog.implementationStatus !== "catalogue-concepts-only-no-games-in-this-file-are-implemented") failures.push("implementation status must remain explicit");
if (catalog.divisionCount !== 16 || catalog.divisions.length !== 16) failures.push("expected 16 divisions");
if (catalog.conceptCount !== catalog.concepts.length || catalog.concepts.length < 326) failures.push("concept count mismatch");
if (new Set(divisionIds).size !== divisionIds.length) failures.push("duplicate division IDs");
if (new Set(ids).size !== ids.length) failures.push("duplicate concept IDs");
if (!catalog.racingExpansion || catalog.racingExpansion.addedConcepts < 1) failures.push("racing expansion metadata missing");
for (const name of ["CASHUP NASCAR", "CASHUP ELECTRIC", "CASHUP DAKAR"]) if (!catalog.namedProgrammes?.[name]) failures.push("missing named programme: " + name);
if (!catalog.concepts.some((item) => item.title.includes("NASCAR"))) failures.push("NASCAR concepts missing");
if (!catalog.concepts.some((item) => item.title.includes("Quarter-Mile"))) failures.push("quarter-mile drag racing concept missing");
if (!catalog.concepts.some((item) => item.title.includes("Rally"))) failures.push("rally concept missing");
for (const division of catalog.divisions) {
  const count = catalog.concepts.filter((item) => item.domainId === division.id).length;
  if (count !== division.conceptCount) failures.push("division count mismatch: " + division.id);
}
for (const item of catalog.concepts) {
  if (!item.id || !item.title || !divisionIds.includes(item.domainId)) failures.push("missing identity or unknown division");
  if (item.status !== "idea-backlog" || item.implementationStatus !== "not-implemented") failures.push("concept status must remain not-implemented: " + item.id);
  if (item.originalIpRequired !== true) failures.push("original IP requirement missing: " + item.id);
  if (!Array.isArray(item.modes) || !item.modes.length) failures.push("game modes missing: " + item.id);
  if (!Array.isArray(item.monetizationHypotheses)) failures.push("monetization hypothesis list missing: " + item.id);
}
if (!catalog.policy.counting.includes("not a playable")) failures.push("concept counting guard missing");
if (!catalog.policy.development.includes("Internal CASHUP")) failures.push("internal development policy missing");
if (!catalog.policy.realWorldVehicles.includes("rights clearance")) failures.push("real-world rights guard missing");
if (failures.length) {
  console.error(failures.join("\\n"));
  process.exit(1);
}
console.log(JSON.stringify({ divisions: catalog.divisionCount, concepts: catalog.conceptCount, uniqueConceptIds: new Set(ids).size, allConceptsExplicitlyNotImplemented: true, result: "PASS" }, null, 2));

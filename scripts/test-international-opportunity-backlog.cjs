const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const data = JSON.parse(fs.readFileSync(path.join(__dirname, "../ecosystem/international-opportunity-backlog-2026-12-21.json"), "utf8"));
assert.equal(data.product, "CASHUP");
assert.equal(data.status, "international-opportunity-backlog-not-implemented");
assert.equal(data.ideaCount, 160);
assert.equal(data.ideas.length, 160);
assert.equal(data.categoryCount, 16);
assert.equal(new Set(data.ideas.map(x => x.id)).size, 160);
assert.equal(new Set(data.ideas.map(x => x.title.toLowerCase())).size, 160);
assert.equal(new Set(data.ideas.map(x => x.category)).size, 16);
assert.ok(data.markets.includes("United Arab Emirates") && data.markets.includes("China") && data.markets.includes("Brazil"));
for (const x of data.ideas) {
  assert.match(x.id, /^intl-\d{3}$/);
  assert.ok(x.title.trim().length >= 5);
  assert.equal(x.status, "idea-backlog");
  assert.equal(x.readiness, "not-implemented");
  assert.equal(x.geography, "market-validation-required");
  assert.equal(typeof x.humanApprovalRequired, "boolean");
  assert.ok(["subscription","b2b-saas","affiliate","lead-fee","commission","sponsored-placement","licensing","partner-funded"].includes(x.monetization));
}
console.log("CASHUP international opportunity backlog PASS: 160 ideas, 16 categories, market validation and monetization metadata.");

const fs = require("node:fs");
const assert = require("node:assert/strict");

const file = require("node:path").join(__dirname, "../ecosystem/opportunity-backlog-2026-12-21.json");
const data = JSON.parse(fs.readFileSync(file, "utf8"));
assert.equal(data.product, "CASHUP");
assert.equal(data.status, "opportunity-backlog-not-implemented");
assert.equal(data.ideaCount, 200);
assert.equal(data.ideas.length, 200);
assert.equal(data.categoryCount, 20);
assert.equal(new Set(data.ideas.map((x) => x.id)).size, 200, "Idea IDs must be unique");
assert.equal(new Set(data.ideas.map((x) => x.title.trim().toLocaleLowerCase("it"))).size, 200, "Idea titles must be unique");
assert.equal(new Set(data.ideas.map((x) => x.category)).size, 20, "Expected 20 opportunity categories");
for (const idea of data.ideas) {
  assert.match(idea.id, /^idea-\d{3}$/);
  assert.ok(idea.title.trim().length >= 5);
  assert.equal(idea.status, "idea-backlog");
  assert.equal(idea.readiness, "not-implemented");
  assert.ok(["affiliate", "sponsorship", "b2b-saas", "commission", "premium", "partner-funded", "licensing"].includes(idea.monetization));
  assert.equal(typeof idea.requiresHumanApproval, "boolean");
}
console.log("CASHUP opportunity backlog PASS: 200 unique ideas across 20 categories; all correctly marked not implemented.");

const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '..', 'ecosystem', 'frontier-expansion-200-2026-12-21.json');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const assert = require('node:assert/strict');
assert.equal(data.product, 'CASHUP');
assert.equal(data.status, 'frontier-ecosystem-opportunity-hypotheses-not-implemented');
assert.equal(data.ideaCount, 200);
assert.equal(data.categoryCount, 20);
assert.equal(data.ideasPerCategory, 10);
assert.equal(data.ideas.length, 200);
const ids = new Set(), titles = new Set(), perCategory = new Map();
for (const idea of data.ideas) {
  assert.match(idea.id, /^frontier-\d{4}$/);
  assert.ok(!ids.has(idea.id), 'duplicate ID: '+idea.id); ids.add(idea.id);
  assert.ok(!titles.has(idea.title), 'duplicate title: '+idea.title); titles.add(idea.title);
  perCategory.set(idea.category, (perCategory.get(idea.category)||0)+1);
  for (const key of ['buyer','problem','proposedProduct','differentiationHypothesis','revenueArchitecture','validation','risk']) assert.ok(typeof idea[key]==='string' && idea[key].trim().length>12, idea.id+' missing '+key);\n  for (const key of ['monetization','geography']) assert.ok(typeof idea[key]==='string' && idea[key].trim().length>0, idea.id+' missing '+key);
  assert.equal(idea.status,'idea-backlog');
  assert.equal(idea.readiness,'not-implemented');
  assert.equal(idea.humanApprovalRequired,true);
  assert.equal(idea.legalAndDataReviewRequired,true);
  assert.equal(idea.noGuaranteedRevenue,true);
  assert.equal(idea.noThirdPartyDevelopmentSpendWithoutApproval,true);
  assert.ok(Array.isArray(idea.ecosystemConnections) && idea.ecosystemConnections.length>=2);
}
assert.equal(perCategory.size,20);
for (const count of perCategory.values()) assert.equal(count,10);
console.log('CASHUP frontier expansion verified: 200 unique hypotheses, 20 product lines, 10 each, with buyer, integration, monetization, validation and approval gates.');

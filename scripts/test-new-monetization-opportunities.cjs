'use strict';
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const file = path.join(__dirname, '..', 'ecosystem', 'new-monetization-opportunities-120-2026-12-21.json');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
assert.strictEqual(data.counts.opportunities, 120);
assert.strictEqual(data.counts.sectors, 12);
assert.strictEqual(data.records.length, 120);
assert.strictEqual(new Set(data.records.map(x => x.id)).size, 120);
assert.strictEqual(new Set(data.records.map(x => x.sector)).size, 12);
for (const r of data.records) { assert.ok(r.id && r.opportunity && r.buyer && r.description && r.cashupRevenue); assert.strictEqual(r.status, 'idea-backlog'); assert.strictEqual(r.implementation, 'not-implemented'); assert.strictEqual(r.spendApprovalRequired, true); }
assert.ok(data.partnerCandidates.length >= 8);
assert.ok(data.partnerCandidates.every(p => p.status === 'candidate-not-applied' && /^https:\/\//.test(p.source)));
console.log('PASS: 120 opportunities, 12 sectors, unique IDs and partner-candidate safeguards');

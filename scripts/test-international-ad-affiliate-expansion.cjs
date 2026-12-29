const fs=require('node:fs');const path=require('node:path');const assert=require('node:assert/strict');
const d=JSON.parse(fs.readFileSync(path.join(__dirname,'..','ecosystem','international-ad-affiliate-expansion-300-2026-12-21.json'),'utf8'));
assert.equal(d.product,'CASHUP');assert.equal(d.status,'international-advertising-affiliate-expansion-hypotheses-not-implemented');assert.equal(d.ideaCount,300);assert.equal(d.categoryCount,30);assert.equal(d.ideasPerCategory,10);assert.equal(d.ideas.length,300);
const ids=new Set(),titles=new Set(),counts=new Map();
for(const x of d.ideas){assert.match(x.id,/^adgrowth-\d{4}$/);assert.ok(!ids.has(x.id));ids.add(x.id);assert.ok(!titles.has(x.title));titles.add(x.title);counts.set(x.category,(counts.get(x.category)||0)+1);
for(const k of ['buyer','problem','proposedProduct','monetization','revenueArchitecture','geography','differentiationHypothesis','validation'])assert.ok(typeof x[k]==='string'&&x[k].trim().length>0,`${x.id}: missing ${k}`);
for(const k of ['buyer','problem','proposedProduct','revenueArchitecture','differentiationHypothesis','validation'])assert.ok(x[k].length>12,`${x.id}: insufficient ${k} detail`);
assert.equal(x.status,'idea-backlog');assert.equal(x.readiness,'not-implemented');assert.equal(x.humanApprovalRequired,true);assert.equal(x.legalAndDataReviewRequired,true);assert.equal(x.noGuaranteedRevenue,true);assert.equal(x.noPaidProviderWithoutApproval,true);
assert.ok(x.guardrails.includes('No sale of personal data'));assert.ok(x.ecosystemConnections.length>=5);}
assert.equal(counts.size,30);for(const n of counts.values())assert.equal(n,10);
console.log('CASHUP ad and affiliate expansion verified: 300 unique hypotheses across 30 categories, with revenue, validation, privacy and approval controls.');

'use strict';
const fs=require('fs');const path=require('path');const assert=require('assert');
const p=path.join(__dirname,'..','ecosystem','direct-brand-sponsorship-prospects-2026-12-21.json');const d=JSON.parse(fs.readFileSync(p,'utf8'));
assert.strictEqual(d.prospects.length,12);assert.strictEqual(new Set(d.prospects.map(x=>x.id)).size,12);
assert.ok(d.prospects.every(x=>x.url.startsWith('https://')&&x.publicEvidence&&x.cashupPitch&&x.readiness&&x.status===undefined));
assert.ok(d.requiredSalesPack.length>=7&&d.salesRules.length>=5);
assert.ok(d.disclaimer.includes('not confirmed advertisers'));
console.log('PASS: 12 brand sponsorship prospects, official routes and readiness gates');

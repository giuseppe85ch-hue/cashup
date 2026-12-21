'use strict';
const fs=require('fs');const path=require('path');const assert=require('assert');
const p=path.join(__dirname,'..','ecosystem','affiliate-prospect-priorities-2026-12-21.json');const d=JSON.parse(fs.readFileSync(p,'utf8'));
assert.strictEqual(d.prospects.length,14);assert.strictEqual(new Set(d.prospects.map(x=>x.name)).size,14);
assert.ok(d.prospects.every(x=>x.status==='candidate-not-applied'&&x.source.startsWith('https://')&&x.nextAction));
assert.ok(d.operationalRules.length>=7);assert.strictEqual(d.statusDefinitions.active,'link/tracking testati e campagna effettivamente pubblicata');
console.log('PASS: 14 affiliate prospects, unique names, official URLs and activation safeguards');

'use strict';
const fs=require('fs');const path=require('path');const assert=require('assert');
const p=path.join(__dirname,'..','ecosystem','direct-sponsorship-sales-pipeline-2026-12-21.json');const d=JSON.parse(fs.readFileSync(p,'utf8'));
assert.strictEqual(d.leads.length,12);assert.strictEqual(new Set(d.leads.map(x=>x.leadId)).size,12);
assert.ok(d.leads.every(x=>x.contactStatus==='not-contacted'&&x.pipelineStage==='research'&&x.officialIntakeUrl.startsWith('https://')));
assert.ok(d.guardrails.length>=6&&d.stages.includes('proposal-submitted'));
console.log('PASS: 12 sponsorship leads, no-contact defaults and guarded sales stages');

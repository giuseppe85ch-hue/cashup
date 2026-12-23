const fs=require('node:fs');
const assert=require('node:assert/strict');
const r=JSON.parse(fs.readFileSync('governance/service-cost-register.json','utf8'));
assert.equal(r.project,'CASHUP');
assert.equal(r.controls.new_spend_authorized_eur,0);
assert.equal(r.controls.recurring_spend_authorized_eur,0);
assert.equal(r.controls.never_assume_free_from_public_price,true);
assert.equal(r.controls.never_assume_paid_from_public_price,true);
assert.equal(r.services.length,8);
const ids=new Set();
for(const s of r.services){assert.ok(s.id&&!ids.has(s.id));ids.add(s.id);for(const k of ['service','purpose','account_plan','public_price_snapshot','billing_status','risk','action'])assert.ok(s[k],s.id+' missing '+k);}
assert.ok(r.services.some(s=>s.id==='apple-developer-program'&&s.public_price_snapshot.annual));
assert.ok(r.services.some(s=>s.id==='google-play-console'&&s.public_price_snapshot.registration));
console.log('CASHUP service cost register: '+r.services.length+' services validated; no spend authorized.');

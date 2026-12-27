"use strict";
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict");
const root=path.join(__dirname,"..");
const c=JSON.parse(fs.readFileSync(path.join(root,"ecosystem/vertical-business-suite-catalog.json"),"utf8"));
const registry=JSON.parse(fs.readFileSync(path.join(root,"ecosystem/modules.json"),"utf8"));
const profile=fs.readFileSync(path.join(root,"shared/business-profile.js"),"utf8");
const onboarding=fs.readFileSync(path.join(root,"shared/business-onboarding.js"),"utf8");
assert.equal(c.status,"design-catalog-not-published-not-priced");
assert.equal(c.verticals.length,5);
assert.equal(new Set(c.verticals.map(v=>v.id)).size,5);
const ids=new Set(registry.modules.map(m=>m.id));
for(const v of c.verticals){
 assert.ok(v.id&&v.name&&v.sector&&v.description);
 assert.ok(v.registeredModules.includes("business-suite"),v.id+" must use the shared business suite module");
 for(const id of v.registeredModules) assert.ok(ids.has(id),v.id+" references unknown module "+id);
 assert.ok(Array.isArray(v.capabilities)&&v.capabilities.length>=5);
 assert.equal(v.commercial.priceStatus,"unset");
 assert.equal(v.commercial.setupFeeMinor,null);
 assert.equal(v.commercial.recurringFeeMinor,null);
 assert.equal(v.readiness.status,"productization_required");
 assert.equal(v.readiness.rights,"not_verified_by_catalog");
 assert.equal(v.readiness.billing,"not_activated");
}
assert.match(profile,/industry/);assert.match(profile,/enterprise/);assert.match(profile,/group/);
assert.match(onboarding,/data-biz-save/);
assert.equal(c.eligibility.industry,"open-text; no closed industry allowlist");
for(const x of c.universalFoundation.sharedCapabilities) assert.ok(x);
console.log("CASHUP vertical business suite catalog verified: 5 vertical packages, open industry eligibility, universal shared foundation, valid registered-module mappings, unpriced offers and non-live readiness gates.");

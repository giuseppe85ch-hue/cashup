'use strict';
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const b=JSON.parse(fs.readFileSync(path.join(root,'ecosystem/commercial-offer-blueprints.json'),'utf8'));
const c=JSON.parse(fs.readFileSync(path.join(root,'ecosystem/unified-product-commercial-catalog.json'),'utf8'));
const p=JSON.parse(fs.readFileSync(path.join(root,'ecosystem/revenue-rights-licensing-policy.json'),'utf8'));
assert.equal(b.blueprintId,'cashup-commercial-offer-blueprints');
assert.equal(b.status,'template-only-not-published-not-priced');
assert.equal(b.offerTemplates.length,7);
assert.equal(new Set(b.offerTemplates.map(x=>x.id)).size,b.offerTemplates.length);
for(const offer of b.offerTemplates){
 assert.equal(offer.price,null,`${offer.id} must not contain a price`);
 assert.equal(offer.currency,null,`${offer.id} must not contain a currency`);
 assert.equal(offer.rate,null,`${offer.id} must not contain an unapproved rate`);
 assert.ok(offer.billingModels.length>0);
 assert.ok(offer.pricingComponents.length>0);
 assert.ok(offer.requiresRightsReview);
 assert.notEqual(offer.availabilityStatus,'active');
}
const reseller=b.offerTemplates.find(x=>x.id==='platform_reseller');
for(const right of ['reseller_rights','white_label_rights','sublicensing'])assert.ok(reseller.requiresSeparateApprovalFor.includes(right));
assert.ok(b.requiredOfferApproval.includes('unit_economics_and_cost_floor_approved'));
assert.ok(b.forbiddenImplicitGrants.includes('ownership_assignment'));
assert.ok(b.activationBoundary.includes('do not create'));
assert.equal(c.products.length,84);
assert.ok(p.licenseGrant.optionalGrantOnlyBySeparateApproval.includes('sublicensing'));
console.log(JSON.stringify({result:'PASS',offerTemplates:b.offerTemplates.length,pricedTemplates:b.offerTemplates.filter(x=>x.price!==null||x.rate!==null).length,productsCoveredByCatalog:c.products.length,activeOffers:0},null,2));

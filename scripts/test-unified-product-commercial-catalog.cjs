'use strict';
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const catalog=read('ecosystem/unified-product-commercial-catalog.json');
const modules=read('ecosystem/modules.json');
const trace=read('ecosystem/module-economic-traceability.json');
const policy=read('ecosystem/revenue-rights-licensing-policy.json');
assert.equal(catalog.catalogId,'cashup-unified-product-commercial-catalog');
assert.equal(catalog.products.length,modules.modules.length);
assert.equal(catalog.products.length,modules.modules.length);
assert.equal(new Set(catalog.products.map(x=>x.moduleId)).size,modules.modules.length);
assert.equal(trace.mappings.length,modules.modules.length);
assert.equal(catalog.sourceRegistries.productModules.moduleCount,modules.modules.length);
assert.equal(catalog.sourceRegistries.moduleEconomicTraceability.mappingCount,trace.mappings.length);
for(const module of modules.modules){
 const item=catalog.products.find(x=>x.moduleId===module.id);
 const mapping=trace.mappings.find(x=>x.module_id===module.id);
 assert.ok(item,`missing product ${module.id}`);
 assert.equal(item.name,module.name);
 assert.equal(item.economicDivisionId,mapping.economic_division_id);
 assert.equal(item.economicDivisionName,mapping.economic_division_name);
 assert.equal(item.productRegistryStatus,module.status);
 assert.equal(item.offerStatus,'draft');
 assert.equal(item.priceStatus,'unset');
 assert.equal(item.rightsVerification,'not_verified_by_catalog');
 assert.ok(Array.isArray(item.proposedOfferConfigurations));
}
assert.equal(catalog.sourceRegistries.divisionMonetizationMap.divisionCount,26);
assert.ok(catalog.standardCommercialDimensions.licenseDefaults.includes('non-sublicensable'));
assert.ok(catalog.commercialPrinciples.some(x=>x.includes('No prices, percentages')));
assert.ok(policy.licenseGrant.requiredCommercialTerms.includes('price_and_currency'));
assert.ok(policy.controls.ownerApprovalRequiredFor.includes('customer_contract_signature'));
assert.equal(catalog.products.filter(x=>x.commercializationRole==='shared_platform_enabler').length,
 catalog.products.filter(x=>x.candidateRevenueFamilies.includes('platform_enabler_no_direct_revenue')).length);
console.log(JSON.stringify({result:'PASS',products:catalog.products.length,economicMappings:trace.mappings.length,divisions:catalog.sourceRegistries.divisionMonetizationMap.divisionCount,pricedOffers:catalog.products.reduce((n,x)=>n+x.proposedOfferConfigurations.length,0),liveActivation:false},null,2));

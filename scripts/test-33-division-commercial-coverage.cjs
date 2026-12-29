const fs=require("node:fs");
const assert=require("node:assert/strict");
const matrix=JSON.parse(fs.readFileSync("ecosystem/cost-funding-matrix.json","utf8"));
const monetization=JSON.parse(fs.readFileSync("ecosystem/division-monetization-map.json","utf8"));
const rows=monetization.economicDivisionCoverage;
assert.equal(matrix.divisions.length,33,"all economic divisions must remain registered");
assert.equal(rows.length,33,"each economic division needs an explicit commercial crosswalk");
assert.equal(monetization.coverageControls.expectedEconomicDivisions,33);
assert.equal(monetization.coverageControls.allEconomicDivisionsMappedExactlyOnce,true);
assert.equal(monetization.coverageControls.doesNotActivateLiveMonetization,true);
assert.equal(monetization.coverageControls.commercialModelsRemainHypothesesUntilRevenueReceived,true);
const source=new Map(matrix.divisions.map(d=>[d.id,d]));
const seen=new Set();
const validRefs=new Set(monetization.divisions.map(d=>d.id));
for(const row of rows){
 assert.ok(source.has(row.economicDivisionId),"unknown economic division: "+row.economicDivisionId);
 assert.ok(!seen.has(row.economicDivisionId),"duplicate economic division: "+row.economicDivisionId);
 seen.add(row.economicDivisionId);
 assert.equal(row.name,source.get(row.economicDivisionId).name,"stale division name: "+row.economicDivisionId);
 assert.equal(row.classificationOnly,true,"crosswalk must remain classification-only");
 assert.ok(Array.isArray(row.monetizationRefs)&&row.monetizationRefs.length>0,"missing route refs: "+row.economicDivisionId);
 for(const ref of row.monetizationRefs)assert.ok(validRefs.has(ref),"unknown commercial route "+ref+" for "+row.economicDivisionId);
}
for(const id of source.keys())assert.ok(seen.has(id),"unmapped economic division: "+id);
console.log(JSON.stringify({result:"PASS",economicDivisions:seen.size,commercialRouteDefinitions:validRefs.size,liveMonetizationActivated:false},null,2));

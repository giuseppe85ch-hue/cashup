const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const helper=fs.readFileSync(path.join(__dirname,"../shared/business-onboarding.js"),"utf8");
assert.match(helper,/CashupBusinessOnboarding/);
assert.match(helper,/data-biz-save/);
assert.match(helper,/localStorage\.setItem\(key,JSON\.stringify\(profile\)\)/);
assert.match(helper,/industry:field\("industry"\)\.value/);
assert.match(helper,/locations:lines\.map/);
assert.match(helper,/departments:field\("departments"\)\.value/);
for(const product of ["reputai","localpost","autocare"]){
 const html=fs.readFileSync(path.join(__dirname,"../",product,"index.html"),"utf8");
 assert.match(html,/shared\/business-profile\.js/);
 assert.match(html,/shared\/business-onboarding\.js/);
 assert.match(html,/CashupBusinessOnboarding\.mount/);
}
const profile=require("../shared/business-profile.js");
const p=profile.create({name:"Impresa di esempio",industry:"Settore non predefinito: ricerca oceanografica",size:"group",operatingModel:"mixed",locations:[{name:"Sede Italia"},{name:"Sede Giappone"}],departments:["Ricerca","Commerciale"]});
assert.equal(p.industry,"Settore non predefinito: ricerca oceanografica");
assert.equal(profile.capabilities(p).multiLocation,true);
assert.deepEqual(p.departments,["Ricerca","Commerciale"]);
console.log("Shared business onboarding integration checks passed.");

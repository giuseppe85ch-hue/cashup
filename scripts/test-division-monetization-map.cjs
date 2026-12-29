const fs=require("node:fs");
const path=require("node:path");
const root=path.resolve(__dirname,"..");
const map=JSON.parse(fs.readFileSync(path.join(root,"ecosystem/division-monetization-map.json"),"utf8"));
const policy=JSON.parse(fs.readFileSync(path.join(root,"games/flexible-monetization-policy.json"),"utf8"));
const fail=[];
const ids=new Set();
const required=["free","paid","advertising","affiliate","partner"];
if(map.policyId!=="cashup-division-level-monetization-map")fail.push("policy identity");
if(map.implementationStatus!=="commercial-classification-specification-only-no-live-billing-ad-serving-affiliate-tracking-or-partner-campaigns")fail.push("inactive status");
if(map.policyRef!=="games/flexible-monetization-policy.json")fail.push("base policy reference");
if(!Array.isArray(map.divisions)||map.divisions.length<20)fail.push("division coverage");
for(const d of map.divisions||[]){
 if(!d.id||ids.has(d.id))fail.push("missing or duplicate division id: "+d.id); ids.add(d.id);
 for(const k of required)if(!Array.isArray(d[k])||d[k].length===0)fail.push(d.id+" missing "+k+" classification");
 if(!Array.isArray(d.guardrails)||d.guardrails.length===0)fail.push(d.id+" missing guardrails");
}
for(const phrase of ["children","pay-to-win","cashback","owner-approval"])if(!map.globalExclusions.join(" ").toLowerCase().includes(phrase))fail.push("global exclusion: "+phrase);
if(!map.explicitNonActivation.includes("does not activate"))fail.push("non-activation notice");
if(!policy.divisionMonetizationMapRef||policy.divisionMonetizationMapRef!=="ecosystem/division-monetization-map.json")fail.push("base policy link");
if(policy.commercialControls?.ownerApprovalRequired!==true||policy.commercialControls?.noUnapprovedSpendOrCommitments!==true)fail.push("commercial approval guardrails");
if(fail.length){console.error(fail.join("\n"));process.exit(1);}
console.log(JSON.stringify({divisionCount:map.divisions.length,models:required,guardrails:true,liveMonetizationActivated:false,result:"PASS"},null,2));

const fs=require("node:fs");
const path=require("node:path");
const root=path.resolve(__dirname,"..");
const p=JSON.parse(fs.readFileSync(path.join(root,"games/flexible-monetization-policy.json"),"utf8"));
const fail=[];
const required=["free","paid","advertising-supported","affiliate","partner-funded"];
if(p.policyId!=="cashup-flexible-free-paid-advertising-affiliate-monetization"||p.approvedByFounder!==true)fail.push("policy identity/approval");
for(const id of required)if(!p.accessModels.some(x=>x.id===id))fail.push("missing access model: "+id);
if(p.competitionRules?.noPayToWin!==true)fail.push("no-pay-to-win");
if(!p.competitionRules?.freeParticipation)fail.push("free competition access");
if(!p.commercialControls?.ownerApprovalRequired||!p.commercialControls?.noUnapprovedSpendOrCommitments)fail.push("owner approval and spend guardrails");
if(!p.monetizationNotActivated?.includes("does not activate"))fail.push("inactive integrations guard");
const u=JSON.parse(fs.readFileSync(path.join(root,"games/universal-customization-calibration-policy.json"),"utf8"));
const c=JSON.parse(fs.readFileSync(path.join(root,"games/competition-network-policy.json"),"utf8"));
if(u.monetizationPolicyRef!=="games/flexible-monetization-policy.json"||c.monetizationPolicyRef!=="games/flexible-monetization-policy.json")fail.push("cross-system policy links");
if(c.competitionMonetization?.livePaymentsOrCampaignsActivated!==false)fail.push("competition activation state");
if(fail.length){console.error(fail.join("\\n"));process.exit(1);}
console.log(JSON.stringify({accessModels:p.accessModels.map(x=>x.id),noPayToWin:true,freeParticipation:true,liveMonetizationActivated:false,result:"PASS"},null,2));

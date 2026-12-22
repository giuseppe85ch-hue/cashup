const fs=require("node:fs");
const path=require("node:path");
const root=path.resolve(__dirname,"..");
const p=JSON.parse(fs.readFileSync(path.join(root,"games/universal-customization-calibration-policy.json"),"utf8"));
const files=["games/machines-mobility-catalog.json","games/electronics-technology-catalog.json","games/electric-motors-mobility-catalog.json"];
const fail=[];
if(p.policyId!=="cashup-universal-customization-calibration-and-test-system"||p.approvedByFounder!==true)fail.push("policy identity/approval");
if(p.profiles.length<8||p.universalTools.length<8)fail.push("tool/profile coverage");
for(const x of p.universalTools)if(!x.id||!Array.isArray(x.capabilities)||x.capabilities.length<4)fail.push("incomplete tool "+x.id);
if(!p.competitionRules.noPayToWin)fail.push("no-pay-to-win rule");
if(!p.competitionUsePolicy?.universalEntry?.includes("any competition"))fail.push("universal competition entry");
if(!p.competitionUsePolicy.eventClassOptions.some(x=>x.id==="open-custom-unrestricted"))fail.push("open custom class");
if(!p.competitionUsePolicy.buildPortability.some(x=>x.includes("Never silently overwrite")))fail.push("non-destructive build portability");
if(!p.safetyAndRights.realWorld||!p.safetyAndRights.intellectualProperty)fail.push("safety/IP guardrails");
for(const file of files){const c=JSON.parse(fs.readFileSync(path.join(root,file),"utf8"));if(c.universalCustomization?.policyRef!=="games/universal-customization-calibration-policy.json")fail.push("missing policy link "+file);for(const item of c.concepts){if(item.supportsUserCustomization!==true)fail.push("customization missing "+file+":"+item.id);if(!p.profiles.some(x=>x.id===item.customizationProfileId))fail.push("unknown profile "+file+":"+item.id);if(item.requiresPreviewAndTestBeforeApply!==true)fail.push("preview/test gate missing "+file+":"+item.id);}}
const competition=JSON.parse(fs.readFileSync(path.join(root,"games/competition-network-policy.json"),"utf8"));
if(competition.customizationAndCalibrationPolicy!=="games/universal-customization-calibration-policy.json"||competition.customizationRules?.noPayToWin!==true)fail.push("competition integration");
const factory=fs.readFileSync(path.join(root,"games/FACTORY.md"),"utf8");if(!factory.includes("Universal customization, calibration and test benches"))fail.push("factory integration");
if(fail.length){console.error(fail.join("\n"));process.exit(1);}console.log(JSON.stringify({profiles:p.profiles.length,tools:p.universalTools.length,catalogues:files.length,concepts:files.reduce((n,f)=>n+JSON.parse(fs.readFileSync(path.join(root,f),"utf8")).concepts.length,0),allConceptsCustomizationLinked:true,noPayToWin:true,result:"PASS"},null,2));
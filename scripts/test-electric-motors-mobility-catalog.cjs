const fs=require("node:fs");
const path=require("node:path");
const c=JSON.parse(fs.readFileSync(path.join(__dirname,"../games/electric-motors-mobility-catalog.json"),"utf8"));
const fail=[];const ids=c.concepts.map(x=>x.id),domains=c.domains.map(x=>x.id);
if(c.schemaVersion!==1||c.catalogId!=="cashup-electric-motors-and-powertrain-world")fail.push("schema/catalog identity");
if(c.approvedByFounder!==true||c.openEnded!==true)fail.push("approval/open-ended policy");
if(c.domainCount!==24||c.domains.length!==24)fail.push("expected 24 electric application domains");
if(c.conceptCount!==120||c.concepts.length!==120)fail.push("expected 120 concepts");
if(new Set(ids).size!==ids.length)fail.push("duplicate concept IDs");
for(const d of c.domains)if(c.concepts.filter(x=>x.domainId===d.id).length!==d.conceptCount)fail.push("domain count mismatch "+d.id);
for(const x of c.concepts){if(!domains.includes(x.domainId))fail.push("unknown domain "+x.id);if(x.status!=="idea-backlog"||x.implementationStatus!=="not-implemented")fail.push("concept must remain unimplemented "+x.id);if(x.originalIpRequired!==true)fail.push("original IP gate "+x.id);if(!Array.isArray(x.modes)||x.modes.length<3)fail.push("modes missing "+x.id);}
for(const required of ["passenger-ev","electric-motorsport","marine-electric","rail-traction","aviation-electric","agricultural-electric","construction-electric","industrial-drives","robotics-actuators","home-appliances","charging-energy","space-electric"]){if(!domains.includes(required))fail.push("coverage missing "+required);}
if(!c.policy.safety||!c.policy.development.includes("Internal CASHUP"))fail.push("safety/internal IP policy");
if(fail.length){console.error(fail.join("\n"));process.exit(1);}console.log(JSON.stringify({domains:c.domainCount,concepts:c.conceptCount,uniqueIds:new Set(ids).size,conceptOnly:true,result:"PASS"},null,2));
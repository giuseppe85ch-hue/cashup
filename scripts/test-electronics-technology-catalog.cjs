const fs=require("node:fs");
const path=require("node:path");
const c=JSON.parse(fs.readFileSync(path.join(__dirname,"../games/electronics-technology-catalog.json"),"utf8"));
const fail=[];const ids=c.concepts.map(x=>x.id),areas=c.areas.map(x=>x.id);
if(c.schemaVersion!==1)fail.push("schema");if(c.catalogId!=="cashup-electronics-technology-world")fail.push("catalog id");
if(c.areaCount!==16||c.areas.length!==16)fail.push("expected 16 technology areas");if(c.conceptCount!==64||c.concepts.length!==64)fail.push("expected 64 technology concepts");
if(new Set(ids).size!==ids.length)fail.push("duplicate concept IDs");for(const a of c.areas)if(c.concepts.filter(x=>x.domainId===a.id).length!==a.conceptCount)fail.push("area count mismatch "+a.id);
for(const x of c.concepts){if(!areas.includes(x.domainId))fail.push("unknown area "+x.id);if(x.status!=="idea-backlog"||x.implementationStatus!=="not-implemented")fail.push("must remain concept-only "+x.id);if(x.originalIpRequired!==true)fail.push("original IP gate "+x.id);}
if(!c.competitionNetwork||c.competitionNetwork.formats.length<15)fail.push("competition coverage");
for(const family of ["CASHUP ELECTRIC DRIVES","CASHUP POWERTRAIN","CASHUP BATTERY & CHARGING"])if(!c.productFamilies.includes(family))fail.push("missing electric product family "+family);if(!c.policy.safety||!c.policy.development.includes("Internal CASHUP"))fail.push("safety/internal development policy");
if(fail.length){console.error(fail.join("\n"));process.exit(1);}console.log(JSON.stringify({areas:c.areaCount,concepts:c.conceptCount,uniqueIds:new Set(ids).size,conceptOnly:true,result:"PASS"},null,2));

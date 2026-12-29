const fs=require("node:fs"),path=require("node:path");
const p=path.join(__dirname,"..","ecosystem","international-vertical-opportunity-atlas-2026-12-21.json");
const data=JSON.parse(fs.readFileSync(p,"utf8"));
if(data.status!=="research_backlog_not_implemented")throw Error("Catalog status must be non-live");
if(data.total_ideas!==200||data.ideas.length!==200)throw Error("Expected exactly 200 curated ideas");
if(data.sector_count!==25||new Set(data.ideas.map(x=>x.sector)).size!==25)throw Error("Expected 25 vertical sectors");
const ids=new Set();
for(const idea of data.ideas){
 if(ids.has(idea.id))throw Error("Duplicate idea ID: "+idea.id);ids.add(idea.id);
 for(const key of ["sector","idea","target_regions","cashup_revenue_model","commercial_logic","validation"])if(!idea[key])throw Error("Missing "+key+" in "+idea.id);
 if(!Array.isArray(idea.target_regions)||!idea.target_regions.length)throw Error("Missing target regions");
}
for(const s of ["Energy transition & electrification","Cybersecurity & digital trust for SMEs","Accessibility & inclusive living","Cross-border trade & logistics","Agritech & precision farming"])if(!data.ideas.some(x=>x.sector===s))throw Error("Missing strategic vertical "+s);
console.log("CASHUP International Vertical Opportunity Atlas verified: 200 unique opportunities across 25 verticals, with regional fit, revenue model and validation gates.");

const fs=require("node:fs");
const path=require("node:path");
const file=path.join(__dirname,"..","ecosystem","new-opportunity-wave-2026-12-21.json");
const data=JSON.parse(fs.readFileSync(file,"utf8"));
if(data.status!=="new-ecosystem-opportunity-wave-not-implemented")throw new Error("Unexpected implementation status");
if(data.ideaCount!==250||data.ideas.length!==250)throw new Error("Expected exactly 250 new ideas");
if(data.categoryCount!==25||new Set(data.ideas.map(x=>x.category)).size!==25)throw new Error("Expected 25 distinct categories");
const ids=data.ideas.map(x=>x.id),titles=data.ideas.map(x=>x.title);
if(new Set(ids).size!==250||new Set(titles).size!==250)throw new Error("Duplicate idea IDs or titles");
for(const x of data.ideas){if(!x.title||x.status!=="idea-backlog"||x.readiness!=="not-implemented"||x.humanApprovalRequired!==true||x.geography!=="market-validation-required")throw new Error("Invalid idea record: "+x.id);}
console.log("CASHUP new opportunity wave: 250 unique ideas, 25 categories, monetization metadata and non-implemented status verified.");

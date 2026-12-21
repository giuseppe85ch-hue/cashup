const fs=require("node:fs");
const path=require("node:path");
const data=JSON.parse(fs.readFileSync(path.join(__dirname,"..","ecosystem","global-sector-expansion-2026-12-21.json"),"utf8"));
if(data.status!=="global-sector-expansion-not-implemented")throw new Error("Incorrect status");
if(data.ideaCount!==400||data.ideas.length!==400)throw new Error("Expected 400 ideas");
if(data.categoryCount!==40||new Set(data.ideas.map(x=>x.category)).size!==40)throw new Error("Expected 40 categories");
const ids=data.ideas.map(x=>x.id),titles=data.ideas.map(x=>x.title);
if(new Set(ids).size!==400||new Set(titles).size!==400)throw new Error("Duplicate IDs or titles");
for(const x of data.ideas){if(!x.title||x.status!=="idea-backlog"||x.readiness!=="not-implemented"||x.humanApprovalRequired!==true||x.geography!=="market-validation-required")throw new Error("Invalid record "+x.id);}
console.log("CASHUP global sector expansion: 400 unique ideas across 40 domains; metadata and non-implemented status verified.");

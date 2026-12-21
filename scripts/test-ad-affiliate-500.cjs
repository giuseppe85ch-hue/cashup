const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const index = JSON.parse(fs.readFileSync(path.join(root, "ecosystem/ad-affiliate-opportunities-500-2026-12-21.json"), "utf8"));
if (index.totalIdeas !== 500 || index.categoryCount !== 50 || index.ideasPerCategory !== 10 || index.shards.length !== 10) throw new Error("Index totals invalid");
const all=[];
for (const rel of index.shards) { const rows=JSON.parse(fs.readFileSync(path.join(root, rel), "utf8")); if (!Array.isArray(rows) || rows.length!==50) throw new Error("Shard must contain 50 ideas: "+rel); all.push(...rows); }
const ids=new Set(), titles=new Set(), counts=new Map();
for (const x of all) {
 for (const k of ["id","category","title","buyer","proposedProduct","monetization","revenueModel","geography","validation"]) if(typeof x[k]!=="string"||!x[k].trim()) throw new Error("Missing "+k);
 if(ids.has(x.id)||titles.has(x.title)) throw new Error("Duplicate id/title"); ids.add(x.id); titles.add(x.title);
 counts.set(x.category,(counts.get(x.category)||0)+1);
 if(x.status!=="idea-backlog"||x.readiness!=="not-implemented"||x.humanApprovalRequired!==true||x.legalAndDataReviewRequired!==true||x.noGuaranteedRevenue!==true) throw new Error("Unsafe readiness metadata: "+x.id);
}
if(ids.size!==500||titles.size!==500||counts.size!==50||[...counts.values()].some(n=>n!==10)) throw new Error("Category distribution invalid");
console.log("CASHUP advertising/affiliate expansion verified: 500 ideas, 50 categories, 10 each, unique IDs/titles and not-implemented approval gates.");

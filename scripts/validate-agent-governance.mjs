import fs from "node:fs";
import assert from "node:assert/strict";
const registry=JSON.parse(fs.readFileSync("agents/registry-550.json","utf8"));
assert.equal(registry.agents.length,550);
assert.equal(registry.activeCount,0);
assert.equal(registry.designedCount,550);
assert.equal(new Set(registry.agents.map(a=>a.id)).size,550);
for(const a of registry.agents){
 assert.equal(a.status,"designed");
 assert.equal(a.enabled,false);
 assert.equal(a.model,null);
 assert.deepEqual(a.tools,[]);
 assert.deepEqual(a.permissions,[]);
 assert.equal(a.budget.monthlyLimit,0);
 assert.equal(a.budget.approved,false);
 assert.equal(a.requiresHumanApproval,true);
}
console.log("PASS: 550 CASHUP BRAIN agent profiles are designed, inactive, untooled and have zero approved budget.");

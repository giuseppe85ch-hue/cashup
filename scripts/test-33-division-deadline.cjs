const fs=require("node:fs");
const assert=require("node:assert/strict");
const board=JSON.parse(fs.readFileSync("ecosystem/33-division-execution-board-2027-01-31.json","utf8"));
const matrix=JSON.parse(fs.readFileSync("ecosystem/cost-funding-matrix.json","utf8"));
assert.equal(board.deadline,"2027-01-07");
assert.equal(board.executionMode,"parallel-all-33-divisions");
assert.equal(board.noFalseCompletionClaims,true);
assert.equal(matrix.divisions.length,33);
assert.equal(board.divisions.length,33);
assert.ok(board.checkpoints.some(c=>c.date==="2026-12-31"&&c.gate.includes("TUTTE LE 33 DIVISIONI")),"missing Dec 31 vertical-slice checkpoint");
const expected=new Set(matrix.divisions.map(d=>d.id));
const seen=new Set();
for(const d of board.divisions){
 assert.ok(expected.has(d.divisionId),"unknown division "+d.divisionId);
 assert.ok(!seen.has(d.divisionId),"duplicate division "+d.divisionId);
 seen.add(d.divisionId);
 assert.equal(d.deliveryDeadline,board.deadline);
 assert.equal(d.verticalSliceDeadline,"2026-12-31");
 assert.equal(d.integrationDeadline,"2027-01-05");
 assert.equal(d.featureFreezeDeadline,"2027-01-06");
 assert.ok(d.workPackage.length>30,"missing work package "+d.divisionId);
 assert.ok(d.acceptanceGate.length>30,"missing acceptance gate "+d.divisionId);
 assert.ok(d.evidenceRequired.length>=5,"missing evidence controls "+d.divisionId);
}
for(const id of expected)assert.ok(seen.has(id),"missing division "+id);
console.log(JSON.stringify({result:"PASS",deadline:board.deadline,executionMode:board.executionMode,divisions:seen.size,scopeReduced:false},null,2));

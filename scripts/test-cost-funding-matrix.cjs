const fs = require('node:fs');
const assert = require('node:assert/strict');
const p = 'ecosystem/cost-funding-matrix.json';
const m = JSON.parse(fs.readFileSync(p, 'utf8'));
assert.equal(m.schema_version, 1);
assert.equal(m.project, 'CASHUP');
assert.equal(m.global_controls.new_spend_authorized_eur, 0);
assert.equal(m.global_controls.recurring_spend_authorized_eur, 0);
assert.equal(m.global_controls.scope_reduction, 'prohibited-by-this-matrix');
assert.equal(m.divisions.length, 33, 'Expected all 33 ecosystem divisions');
const ids = new Set();
for (const d of m.divisions) {
  assert.ok(d.id && !ids.has(d.id), 'Division IDs must be unique'); ids.add(d.id);
  for (const k of ['name','scope','status','setup_cost_status','setup_cost_note','recurring_cost_status','recurring_cost_note','variable_cost_note','revenue_models','preferred_funding_path','activation_gates']) assert.ok(d[k], d.id + ' missing ' + k);
  assert.equal(d.setup_cost_status, 'not-quoted-no-approved-spend');
  assert.equal(d.recurring_cost_status, 'not-audited-not-assumed-free');
  assert.ok(d.activation_gates.length > 10);
}
const split = m.global_controls.profit_allocation_after_costs_taxes_and_mandatory_reserves;
assert.equal(Object.values(split).reduce((a,b)=>a+b,0),100);
assert.ok(m.lifecycle.includes('approved_pilot') && m.lifecycle.includes('production'));
console.log('CASHUP cost/funding matrix: ' + m.divisions.length + ' divisions validated; scope preserved; no spend authorized.');

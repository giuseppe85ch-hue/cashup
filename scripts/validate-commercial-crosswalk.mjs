import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const read = p => JSON.parse(readFileSync(p, 'utf8'));
const c = read('ecosystem/commercial-crosswalk-candidates-2026-12-25.json');
const t = read('ecosystem/transversal-commercial-gaps-2026-12-25.json');
const e = read('ecosystem/cost-funding-matrix.json');
const m = read('ecosystem/module-economic-traceability.json');
const p = read('ecosystem/division-monetization-map.json');
const unique = xs => new Set(xs).size === xs.length;
assert(unique(c.commercial.map(x => x.commercial_id)));
assert(unique(c.economic.map(x => x.id)));
assert.deepEqual(new Set(c.commercial.map(x => x.commercial_id)), new Set(p.divisions.map(x => x.id)));
assert.deepEqual(new Set(c.economic.map(x => x.id)), new Set(e.divisions.map(x => x.id)));
assert.deepEqual(new Set(c.economic.flatMap(x => x.module_ids)), new Set(m.mappings.map(x => x.module_id)));
assert.equal(c.economic.flatMap(x => x.module_ids).length, m.mappings.length);
for (const x of c.commercial) for (const id of x.candidate_economic_ids) {
  const d = c.economic.find(y => y.id === id);
  assert(d && d.candidate_commercial_ids.includes(x.commercial_id));
}
for (const d of c.economic) for (const id of d.candidate_commercial_ids) {
  assert(c.commercial.some(x => x.commercial_id === id && x.candidate_economic_ids.includes(d.id)));
}
assert.deepEqual(new Set(t.rows.map(x => x.id)), new Set(c.economic.filter(x => !x.candidate_commercial_ids.length).map(x => x.id)));
console.log('Crosswalk structure valid; candidate links are not commercial approvals.');

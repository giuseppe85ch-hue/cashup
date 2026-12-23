'use strict';
const fs=require('fs');const path=require('path');const assert=require('assert');
const p=path.join(__dirname,'..','ecosystem','advertising-revenue-estimator.html');const h=fs.readFileSync(p,'utf8');
for(const id of ['impressions','cpm','clicks','cpc','leads','cpl','fixed','costs','reversals','gross','net','margin'])assert.ok(h.includes('id="'+id+'"'),'missing '+id);
assert.ok(h.includes('Ricavo netto operativo'));assert.ok(h.includes('non vengono inviati a CASHUP'));assert.ok(h.includes('Non è un preventivo'));
assert.ok(h.includes('Intl.NumberFormat'));console.log('PASS: local advertising estimator fields, outputs and non-persistence disclosures');

'use strict';
const fs=require('node:fs');const assert=require('node:assert/strict');
const html=fs.readFileSync('ecosystem/orders-returns-desk.html','utf8');
for(const [name,pattern] of Object.entries({
'form ordine':/id="form"/,
'numero ordine':/id="code"/,
'ricerca e filtro':/id="search".*id="filter"/s,
'avanzamento stato':/data-next/,
'apertura reso':/data-return/,
'backup export/import':/id="export".*id="import"/s,
'persistenza locale':/localStorage\.setItem/,
'anti-duplicato ordine':/orders\.some\(x=>x\.code\.toLowerCase\(\)===o\.code\.toLowerCase\(\)\)/,
'avviso nessun pagamento reale':/non incassa né rimborsa denaro/
}))assert.match(html,pattern, name);
console.log('CASHUP Orders & Returns Desk: 9 controlli statici superati.');

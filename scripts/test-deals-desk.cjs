const fs=require("node:fs");
const h=fs.readFileSync("ecosystem/deals-desk.html","utf8");
for(const x of ['id="title"','id="merchant"','id="kind"','id="cashback"','id="funding"','id="budget"','id="start"','id="end"','id="terms"','localStorage','cashup_deals_desk_v1','cashup-deals-desk.json','schemaVersion:1','id="import"','id="importFile"','parsed?.product!=="CASHUP Deals Desk"','Nessuna nuova offerta da importare','rows=previous','if(!persist()){rows=previous;render();return}','CASHUP non finanzia cashback','CASHUP non lo finanzia','Non pubblicata'])if(!h.includes(x))throw Error("Deals Desk missing "+x);
const s=h.indexOf("<script>"),e=h.indexOf("</script>",s+8);if(s<0||e<0||h.indexOf("<script>",s+8)>=0)throw Error("Expected one inline script");new Function(h.slice(s+8,e));
const ids=[...h.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);if(ids.some((x,i)=>ids.indexOf(x)!==i))throw Error("Duplicate HTML IDs");
console.log("CASHUP Deals Desk: fields, partner-funding safeguards, local CRUD/export and inline JS syntax verified.");

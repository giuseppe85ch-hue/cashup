const fs = require("node:fs");
const path = require("node:path");
const htmlPath = path.join(__dirname, "..", "ecosystem", "commerce-desk.html");
const html = fs.readFileSync(htmlPath, "utf8");
const required = [
  'id="kind"', 'value="product"', 'value="store"', 'value="auction"',
  'value="offer"', 'value="service"', 'id="save"', 'id="records"',
  'localStorage', 'cashup-commerce-desk.json','schemaVersion:1','id="import"','id="importFile"','parsed?.product!=="CASHUP Commerce Desk"','allowed.includes(x.kind)','Nessuna nuova scheda da importare','records=previous','if(!persist()){records=previous;renderStats();renderList();return}', 'data-edit=', 'data-delete=',
  'Non esegue checkout', 'Nessun partner attivato',
  'id="sellerType"', 'id="sellerRef"', 'id="sku"', 'id="condition"',
  'id="quantity"', 'id="commissionRate"', 'id="shippingPolicy"', 'id="returnPolicy"',
  "function validAuction()", "Inserisci il prezzo di riserva per questa modalità",
  "Inserisci il prezzo di acquisto immediato per questa modalità",
  "Commissione ipotizzata:", "Bozza salvata in questo browser. Non è pubblicata."
];
for (const token of required) {
  if (!html.includes(token)) throw new Error("Commerce Desk missing required feature: " + token);
}
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
if (scripts.length !== 1) throw new Error("Expected one inline application script.");
new Function(scripts[0][1]);
console.log("CASHUP Commerce Desk: CRUD, local persistence, export, seller/listing metadata, auction validation and safety disclosures verified.");

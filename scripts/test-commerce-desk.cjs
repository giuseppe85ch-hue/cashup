const fs = require("node:fs");
const path = require("node:path");
const htmlPath = path.join(__dirname, "..", "ecosystem", "commerce-desk.html");
const html = fs.readFileSync(htmlPath, "utf8");
const required = [
  'id="kind"', 'value="product"', 'value="store"', 'value="auction"',
  'value="offer"', 'value="service"', 'id="save"', 'id="records"',
  'localStorage', 'cashup-commerce-desk.json', 'data-edit=', 'data-delete=',
  'Non esegue checkout', 'Nessun partner attivato'
];
for (const token of required) {
  if (!html.includes(token)) throw new Error("Commerce Desk missing required feature: " + token);
}
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
if (scripts.length !== 1) throw new Error("Expected one inline application script.");
new Function(scripts[0][1]);
console.log("CASHUP Commerce Desk: structure, CRUD controls, local persistence, export and safety disclosures verified.");

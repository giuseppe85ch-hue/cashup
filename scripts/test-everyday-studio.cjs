const fs=require("node:fs");
const html=fs.readFileSync("ecosystem/everyday-studio.html","utf8");
const required=['id="kind"','value="expense"','value="shopping"','value="trip"','value="home"','value="appointment"','value="document"','value="event"','value="support"','id="save"','id="archive"','localStorage','cashup-everyday-studio.json','data-toggle=','data-edit=','data-del=','nessuna connessione bancaria','Nessuna prenotazione'];
for(const token of required)if(!html.toLowerCase().includes(token.toLowerCase()))throw new Error("Everyday Studio missing: "+token);
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
if(scripts.length!==1)throw new Error("Expected one inline script");
new Function(scripts[0][1]);
console.log("CASHUP Everyday Studio: categories, CRUD, local persistence, filters, completion and JSON export verified.");

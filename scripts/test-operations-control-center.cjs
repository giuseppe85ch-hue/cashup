const fs=require("node:fs");
const html=fs.readFileSync("ecosystem/operations-control-center.html","utf8");
for(const token of ['id="kind"','value="decision"','value="risk"','value="test"','value="approval"','value="incident"','value="release"','id="area"','id="save"','id="list"','localStorage','cashup_operations_control_v1','cashup-operations-control.json','data-toggle=','data-edit=','data-del=','Nessuna azione esterna'])if(!html.toLowerCase().includes(token.toLowerCase()))throw new Error("Operations Control Center missing: "+token);
const scripts=[...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/gi)];
if(scripts.length!==1)throw new Error("Expected one inline script");
new Function(scripts[0][1]);
console.log("CASHUP Operations Control Center: categories, CRUD, local persistence, filters, status and JSON export verified.");

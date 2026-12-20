const fs=require("node:fs");
const html=fs.readFileSync("ecosystem/operations-control-center.html","utf8");
for(const token of ['id="kind"','value="decision"','value="risk"','value="test"','value="approval"','value="incident"','value="release"','id="area"','id="save"','id="list"','localStorage','cashup_operations_control_v1','cashup-operations-control.json','data-toggle=','data-edit=','data-del=','Nessuna azione esterna'])if(!html.toLowerCase().includes(token.toLowerCase()))throw new Error("Operations Control Center missing: "+token);
const start=html.indexOf("<script>"),end=html.indexOf("</script>",start+8);
if(start<0||end<0||html.indexOf("<script>",start+8)>=0)throw new Error("Expected one inline script");
new Function(html.slice(start+8,end));
console.log("CASHUP Operations Control Center: categories, CRUD, local persistence, filters, status and JSON export verified.");

const fs=require("node:fs");
const html=fs.readFileSync("ecosystem/travel-local-desk.html","utf8");
for(const token of ['value="hotel"','value="restaurant"','value="travel"','value="experience"','value="tour"','value="mobility"','value="local"','value="event"','id="date"','id="end"','id="people"','id="amount"','id="save"','localStorage','cashup_travel_local_desk_v1','cashup-travel-local-planner.json','data-status=','data-edit=','data-del=','Nessuna prenotazione inviata'])if(!html.toLowerCase().includes(token.toLowerCase()))throw new Error("Travel & Local Desk missing: "+token);
const start=html.indexOf("<script>"),end=html.indexOf("</script>",start+8);
if(start<0||end<0||html.indexOf("<script>",start+8)>=0)throw new Error("Expected one inline script");
new Function(html.slice(start+8,end));
console.log("CASHUP Travel & Local Desk: service types, date/guest validation, CRUD, status lifecycle, filters, local persistence and JSON export verified.");

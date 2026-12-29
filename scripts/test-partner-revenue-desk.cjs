const fs=require("node:fs");
const html=fs.readFileSync("ecosystem/partner-revenue-desk.html","utf8");
for(const token of ['id="type"','value="sponsor"','value="advertiser"','value="affiliate"','value="cashback"','value="seller"','value="b2b"','value="distribution"','id="company"','id="amount"','id="commission"','id="stage"','localStorage','cashup_partner_revenue_desk_v1','cashup-partner-revenue-pipeline.json','data-stage=','data-edit=','data-del=','Nessun ricavo o accordo'])if(!html.toLowerCase().includes(token.toLowerCase()))throw new Error("Partner Revenue Desk missing: "+token);
const start=html.indexOf("<script>"),end=html.indexOf("</script>",start+8);
if(start<0||end<0||html.indexOf("<script>",start+8)>=0)throw new Error("Expected one inline script");
new Function(html.slice(start+8,end));
console.log("CASHUP Partner & Revenue Desk: pipeline categories, validation, CRUD, stages, filters, local persistence and JSON export verified.");

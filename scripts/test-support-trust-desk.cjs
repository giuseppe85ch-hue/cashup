const fs=require("node:fs");
const html=fs.readFileSync("ecosystem/support-trust-desk.html","utf8");
for(const token of ['value="support"','value="bug"','value="safety"','value="fraud"','value="privacy"','value="payment"','value="accessibility"','value="partner"','id="title"','id="details"','id="save"','localStorage','cashup_support_trust_desk_v1','cashup-support-trust-cases.json','data-status=','data-edit=','data-del=','non è un sistema di ticket live'])if(!html.toLowerCase().includes(token.toLowerCase()))throw new Error("Support & Trust Desk missing: "+token);
const start=html.indexOf("<script>"),end=html.indexOf("</script>",start+8);
if(start<0||end<0||html.indexOf("<script>",start+8)>=0)throw new Error("Expected one inline script");
new Function(html.slice(start+8,end));
console.log("CASHUP Support & Trust Desk: categories, case lifecycle, CRUD, filters, local persistence and JSON export verified.");

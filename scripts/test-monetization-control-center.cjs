const fs=require("node:fs");const path=require("node:path");
const root=path.resolve(__dirname,"..");
const html=fs.readFileSync(path.join(root,"ecosystem/monetization-control-center.html"),"utf8");
const map=JSON.parse(fs.readFileSync(path.join(root,"ecosystem/division-monetization-map.json"),"utf8"));
const fail=[];
for(const s of ["Monetization Control Center","cashup_monetization_control_center_v1","free","paid","advertising","affiliate","partner","localStorage","exportJson","exportCsv","importJson","data-delete","data-status","/ecosystem/division-monetization-map.json","nessun invio dati"])if(!html.includes(s))fail.push("missing UI capability: "+s);
if(!html.includes("file.size>2*1024*1024"))fail.push("backup size limit");
if(!html.includes("known.has(x.id)"))fail.push("duplicate-safe import");
if(!html.includes("items.push({...x"))fail.push("append-only import");
if(!html.includes("status=\"approved\"")&&!html.includes("value=\"approved\""))fail.push("approval state");
if(map.divisions.length!==26)fail.push("expected 26 mapped divisions");
if(/fetch\(["']https?:\/\//i.test(html)||/XMLHttpRequest|sendBeacon\(/.test(html))fail.push("unexpected external network capability");
if(fail.length){console.error(fail.join("\n"));process.exit(1)}
console.log(JSON.stringify({result:"PASS",mappedDivisions:map.divisions.length,localOnly:true,featureLevelClassification:true,backupImportExport:true,commercialActivation:false},null,2));

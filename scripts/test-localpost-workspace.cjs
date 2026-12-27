const fs=require("node:fs");const vm=require("node:vm");const core=require("../localpost/core.js");
const html=fs.readFileSync("localpost/index.html","utf8");
for(const token of ['id="generate"','id="save"','id="drafts"','localStorage','data-edit=','data-delete=','Esporta archivio JSON','Nessun collegamento social attivo','LocalPostCore.generate'])if(!html.includes(token))throw new Error("LocalPost workspace missing "+token);
const generated=core.generate({business:"Officina Rossi",sector:"officina",city:"Roma",tone:"professionale",offer:"Check-up su appuntamento",goal:"prenotazioni"});
if(!generated.text.includes("Officina Rossi")||!generated.text.includes("Roma")||!generated.text.includes("Check-up su appuntamento"))throw new Error("Generated content omitted supplied details");
let failed=false;try{core.generate({business:"",sector:"altro"})}catch(e){failed=true}if(!failed)throw new Error("Empty business name should be rejected");
const universal=core.generate({business:"Azienda Beta",sector:"ricerca oceanografica",tone:"professionale",goal:"interazione"});
if(!universal.text.includes("ricerca oceanografica")||!universal.hashtags.includes("#ricercaoceanografica"))throw new Error("Custom industry should be reflected in generated content and hashtags");
if(!html.includes('id="sector" maxlength="120" list="sectorSuggestions"'))throw new Error("LocalPost sector must accept arbitrary user-defined industries");
const draft=core.normalizeDraft({id:"test-1",text:"Contenuto",status:"approvato"});
if(draft.status!=="approvato"||draft.id!=="test-1")throw new Error("Draft normalization failed");
const unsafe=core.generate({business:"<img>",sector:"altro",tone:"amichevole"});if(!unsafe.text.includes("<img>"))throw new Error("Core should preserve user text; HTML layer must escape it");
if(!html.includes("function escapeHtml"))throw new Error("HTML output escaping missing");
if(!html.includes('<script src="../shared/download-json.js"></script>')||!html.includes('CashupJsonDownload.download(read(),"cashup-localpost-drafts.json")'))throw Error("Shared JSON export integration missing");
if(!html.includes('<script src="../shared/html-escape.js"></script>')||!html.includes("CashupHtml.escape(s)"))throw Error("Shared HTML escape integration missing");
if(!html.includes('<script src="../shared/business-profile.js"></script>'))throw Error("Universal business profile integration missing");

console.log("LocalPost workspace checks passed: generation inputs, validation, draft normalization, local CRUD hooks, export and output escaping.");

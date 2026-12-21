const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const html=fs.readFileSync(path.join(__dirname,"..","ecosystem","commerce-control-center.html"),"utf8");
const required=["cashup_merchant_studio_v1","cashup_seller_desk_v1","cashup_deals_desk_v1","cashup_commerce_desk_v1","Commerce Control Center","local-browser-snapshot","cashup-commerce-backup.json","addEventListener(\"click\",refresh)","Nessuna API cloud o transazione reale","read-only","kind:\"seller\"","kind:\"deals\"","kind:\"commerce\"","validRows","ID duplicato","record senza ID valido","Profilo venditore non valido","Checklist o riferimenti documentali non validi","Offerta con campi obbligatori mancanti","Scheda commerciale con tipo o titolo non valido","status:count?\"leggibile\":\"vuoto\"","archivi validi"];
for(const token of required)if(!html.includes(token))throw new Error("Commerce Control Center missing: "+token);
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
if(scripts.length!==1)throw new Error("Expected one inline script");
new Function(scripts[0][1]);
const ids=[...html.matchAll(/(?:^|\s)id="([^"]+)"/g)].map(x=>x[1]);
if(new Set(ids).size!==ids.length)throw new Error("Duplicate static HTML ids");
const refs=[...html.matchAll(/document\.querySelector\("#([^"]+)"\)/g)].map(x=>x[1]);
const missing=[...new Set(refs)].filter(x=>!ids.includes(x));if(missing.length)throw new Error("Missing selector IDs: "+missing.join(","));
function runDashboard(seed){
 const store=new Map(Object.entries(seed||{})),elements=new Map();
 const element=()=>({innerHTML:"",textContent:"",handlers:{},addEventListener(name,fn){this.handlers[name]=fn}});
 const document={querySelector(selector){if(!elements.has(selector))elements.set(selector,element());return elements.get(selector)}};
 const localStorage={getItem(key){return store.has(key)?store.get(key):null}};
 const script=scripts[0][1];
 vm.runInNewContext(script,{document,localStorage,Blob,Date,JSON,Set,Array,Object,String,Number,Error});
 return {elements,store};
}
const valid=runDashboard({
 cashup_merchant_studio_v1:JSON.stringify({products:[{id:"p1"}],leads:[],quotes:[{id:"q1"}],campaigns:[]}),
 cashup_seller_desk_v1:JSON.stringify({profile:{name:"Test"},checks:["legal_identity"],docRefs:"ref"}),
 cashup_deals_desk_v1:JSON.stringify([{id:"d1",title:"Deal",merchant:"Shop",terms:"terms"}]),
 cashup_commerce_desk_v1:JSON.stringify([{id:"c1",title:"Item",kind:"product"}])
});
const health=valid.elements.get("#health").textContent;
if(!health.includes("4 archivi validi")||!health.includes("5 con dati"))throw new Error("Valid archive fixture was not counted correctly: "+health);
const malformed=runDashboard({cashup_deals_desk_v1:JSON.stringify([{id:"dup",title:"A",merchant:"B",terms:"x"},{id:"dup",title:"C",merchant:"D",terms:"y"}])});
if(!malformed.elements.get("#health").textContent.includes("1 archivio/i con formato o record non valido"))throw new Error("Duplicate IDs were not reported as an archive error");
console.log("CASHUP Commerce Control Center: four local stores, read-only snapshot, safe backup, unique IDs and inline JS syntax verified.");

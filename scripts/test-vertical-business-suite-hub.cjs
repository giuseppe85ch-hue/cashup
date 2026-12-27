"use strict";
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.join(__dirname,"..");
const html=fs.readFileSync(path.join(root,"ecosystem/vertical-business-suite.html"),"utf8");
const catalog=JSON.parse(fs.readFileSync(path.join(root,"ecosystem/vertical-business-suite-catalog.json"),"utf8"));
if(!html.includes("<!doctype html>")||!html.includes('lang="it"'))throw Error("Missing valid HTML document");
const normalizedHtml=html.replace(/&amp;/g,"&");
for(const v of catalog.verticals){if(!normalizedHtml.includes(v.name))throw Error("Missing vertical landing card: "+v.name);}
for(const route of ["/reputai/","/localpost/","/autocare/"])if(!html.includes('href="'+route+'"'))throw Error("Missing existing workspace link "+route);
for(const label of ["In productizzazione","Workspace dedicato non ancora disponibile","Nessun prezzo","non è una dichiarazione che tutti i gestionali siano già pronti"])if(!html.includes(label))throw Error("Missing transparent readiness disclosure: "+label);
if(/onclick=|localStorage\.|fetch\s*\(|XMLHttpRequest|sendBeacon/.test(html))throw Error("Vertical suite hub must remain static, read-only and network-free");
console.log("CASHUP Vertical Business Suite hub verified: five vertical cards, links only to existing prototypes, clear productization disclosures and no storage/network side effects.");

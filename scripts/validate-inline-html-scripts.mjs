import fs from "node:fs";
import vm from "node:vm";
const files=["ecosystem/index.html","ecosystem/workspace.html","games/index.html","agents/index.html"];
let count=0;
for(const file of files){
 const html=fs.readFileSync(file,"utf8");
 const scripts=[...html.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/gi)].map(m=>m[1]).filter(s=>s.trim());
 for(let i=0;i<scripts.length;i++){new vm.Script(scripts[i],{filename:file+"#inline-script-"+(i+1)});count++;}
}
console.log("PASS: parsed "+count+" inline JavaScript blocks across "+files.length+" CASHUP web pages.");

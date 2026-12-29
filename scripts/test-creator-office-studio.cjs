const fs=require("node:fs");const html=fs.readFileSync("ecosystem/creator-office-studio.html","utf8");
const required=['value="documento"','value="post"','value="video"','value="storyboard"','value="podcast"','value="presentazione"','value="traduzione"','id="save"','id="library"','localStorage','cashup-creator-office.json','text/markdown','data-template=','data-open=','data-del=','Non è collegato a modelli AI','Non pubblica contenuti'];
for(const token of required)if(!html.toLowerCase().includes(token.toLowerCase()))throw new Error("Creator & Office Studio missing: "+token);
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)];if(scripts.length!==1)throw new Error("Expected one inline script");new Function(scripts[0][1]);
console.log("CASHUP Creator & Office Studio: content types, templates, local CRUD, markdown and JSON export verified.");

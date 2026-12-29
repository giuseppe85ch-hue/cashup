const fs=require("node:fs");
const assert=require("node:assert/strict");
const html=fs.readFileSync("ecosystem/index.html","utf8");
const script=html.match(/<script>([\s\S]*?)<\/script>/i);
assert.ok(script,"ecosystem hub script must exist");
new Function(script[1]);
const requiredLinks=[
"/ecosystem/readiness.html","/ecosystem/shared-commerce-contract.json",
"/ecosystem/workspace.html?module=account","/ecosystem/workspace.html?module=steps",
"/ecosystem/workspace.html?module=games","/ecosystem/workspace.html?module=wallet",
"/ecosystem/workspace.html?module=rewards","/ecosystem/workspace.html?module=brain-ai"
];
for(const link of requiredLinks)assert.ok(html.includes(link),"missing hub link "+link);
const mappings=[
["market","commerce-desk.html"],["luxury","luxury-desk.html"],["deals-auctions","deals-desk.html"],
["seller","seller-desk.html"],["social","social-community-desk.html"],["creator","creator-office-studio.html"],
["live","live-events-desk.html"],["travel","travel-local-desk.html"],["food","everyday-studio.html"],
["motor","motor-mobility-desk.html"],["fishing","fishing-outdoor-desk.html"],["sports","sports-performance-desk.html"],
["kids-family","kids-family-desk.html"],["brain-ai","ai-agents-studio.html"],["partner-revenue","partner-revenue-desk.html"],
["support-trust","support-trust-desk.html"],["events","live-events-desk.html"]
];
for(const [id,file] of mappings){assert.ok(html.includes('"'+id+'":"/ecosystem/'+file+'"'),"missing specialist desk mapping "+id);}
assert.ok(html.includes('id="workspaceLink"')&&html.includes('id="deskLink"'),"module detail must offer workspace and specialist desk");
console.log("CASHUP ecosystem hub: PASS — navigation, module workspace links and specialist desk routing verified.");

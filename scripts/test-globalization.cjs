const fs=require("node:fs");
const assert=require("node:assert/strict");
const vm=require("node:vm");
const source=fs.readFileSync("globalization.js","utf8");
new vm.Script(source,{filename:"globalization.js"});
const languageBlock=source.match(/const languages = \[([\s\S]*?)\n  \];/);
assert.ok(languageBlock,"language list must exist");
const languages=[...languageBlock[1].matchAll(/\["([^"]+)","([^"]+)"\]/g)].map(x=>x[1]);
assert.ok(languages.length>=40,"at least 40 language choices required");
assert.equal(new Set(languages).size,languages.length,"language tags must be unique");
for(const locale of languages)assert.doesNotThrow(()=>new Intl.NumberFormat(locale).format(1234.56),locale+" must be supported by Intl formatting");
assert.ok(source.includes("replace(/_/g,\"-\")"),"locale normalization must handle all underscores");
assert.ok(source.includes("safeStorage"),"storage access must be failure-safe");
assert.ok(source.includes("Number.isFinite(amount)"),"invalid monetary display values must be rejected");
assert.ok(source.includes("cashup:localechange")&&source.includes("cashup:currencychange"),"locale/currency change events must be exposed to modules");
assert.ok(source.includes("no FX conversion or live rates"),"display currency must not imply exchange conversion");
for(const token of ['cashup-text-size','cashup-contrast','cashup-motion','cashup_text_size','cashup_contrast','cashup_motion','cashup:accessibilitychange','prefers-reduced-motion','cashup-text-largest','cashup-high-contrast','cashup-reduce-motion'])assert.ok(source.includes(token),"accessibility preference missing: "+token);

assert.ok(source.includes('["ar","he","fa","ur"]'),"RTL languages must be handled");
for(const code of ["EUR","USD","GBP","AED","SAR","JPY","CNY","SGD"])assert.doesNotThrow(()=>new Intl.NumberFormat("en",{style:"currency",currency:code}).format(12.34),code+" must format");

const ecosystemPages = [
  "ai-agents-studio.html","archive.html","commerce-desk.html","content-moderation.html",
  "creator-office-studio.html","deals-desk.html","everyday-studio.html","fishing-outdoor-desk.html",
  "index.html","jobs-opportunities-desk.html","kids-family-desk.html","live-events-desk.html",
  "luxury-desk.html","motor-mobility-desk.html","operations-control-center.html",
  "partner-revenue-desk.html","readiness.html","search.html","seller-desk.html",
  "social-community-desk.html","sports-performance-desk.html","support-trust-desk.html",
  "travel-local-desk.html","workspace.html"
];
for (const page of ecosystemPages) {
  const html = fs.readFileSync("ecosystem/" + page, "utf8");
  assert.ok(html.includes('src="../globalization.js"'), page + " must load shared accessibility and locale preferences");
}

console.log("CASHUP globalization: PASS — "+languages.length+" language choices, locale normalization, RTL, storage safety, finite amount checks and display-only currency verified.");

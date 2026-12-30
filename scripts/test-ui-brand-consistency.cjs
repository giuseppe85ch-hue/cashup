const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const json = (file) => JSON.parse(read(file));
const modules = json("ecosystem/modules.json");
const app = json("app.json");
const manifest = json("manifest.webmanifest");
const home = read("index.html");
const readiness = read("ecosystem/readiness.html");
const games = read("games/index.html");
const native = read("App.js");

function asset(relative) {
  const clean = String(relative).replace(/^\.\//, "").replace(/^\//, "");
  const full = path.join(root, clean);
  assert.ok(fs.existsSync(full), "Missing branding asset: " + relative);
  return full;
}

assert.equal(modules.moduleCount, modules.modules.length, "Ecosystem registry count mismatch");
const iconPath = asset(app.expo.icon);
const png = fs.readFileSync(iconPath);
assert.equal(png.toString("hex", 0, 8), "89504e470d0a1a0a", "App icon must be a PNG");
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
assert.equal(width, height, "App icon must be square");
assert.equal(manifest.icons[0].src, "/assets/cashup-app-icon.svg", "PWA must use the committed scalable brand source");
assert.equal(manifest.icons[0].sizes, "any", "SVG PWA icon must declare scalable dimensions");
assert.ok(fs.existsSync(path.join(root, "assets/cashup-app-icon.svg")), "PWA SVG icon source missing");
assert.equal(app.expo.splash.image, app.expo.icon, "Splash must use the approved CASHUP brand asset");
assert.equal(app.expo.android.adaptiveIcon.foregroundImage, app.expo.icon, "Android adaptive icon must use the approved brand asset");
assert.ok(home.includes('rel="manifest" href="/manifest.webmanifest"'), "PWA manifest link missing");
assert.ok(home.includes('rel="icon"') && home.includes('rel="apple-touch-icon"'), "Browser and Apple home-screen icons missing");

assert.ok(home.includes("Esplora tutte le " + modules.modules.length + " aree CASHUP"), "Home ecosystem count is stale");
assert.ok(readiness.includes("Vista unica delle " + modules.modules.length + " aree registrate"), "Readiness count is stale");
assert.equal((home.match(/<article class="card" data-ecosystem-card/g) || []).length, 20, "Home preview should show 20 representative areas");
assert.ok(home.includes('data-ecosystem-filter="beta"'), "Home must expose the beta/in-test filter");
for (const [needle, id] of [["data-search=\"arcade", "games"], ["data-search=\"passi", "steps"], ["data-search=\"profilo", "account"]]) {
  const match = home.match(new RegExp('data-status="(active|beta|planned)" ' + needle));
  assert.ok(match, "Missing home preview status for " + id);
  const registered = modules.modules.find((item) => item.id === id);
  assert.equal(match[1], registered.status, "Home status mismatch for " + id);
}
assert.ok(home.includes('fetch("/ecosystem/modules.json")'), "Home preview must read the live module count");
assert.ok(!home.includes("\\n"), "Home contains literal escaped newlines");
assert.ok(!games.includes("\\n"), "Games page contains literal escaped newlines");
assert.ok(home.includes("Sedici prototipi giocabili"), "Home arcade prototype count is stale");
assert.ok(games.includes("Sei nuovi prototipi originali") && games.includes("Altri sette giochi CASHUP") && games.includes("Mini-giochi CASHUP pronti da provare"), "Arcade section labels/counts need review");
assert.ok(native.includes("Pressable") && native.includes("errorOverlay") && native.includes("Riprova"), "Native connection-error retry screen missing");



function collectHtml(dir) {
  return fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((entry) => {
    const relative = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) return collectHtml(relative);
    return entry.isFile() && entry.name.endsWith(".html") ? [relative] : [];
  });
}
const allPrimaryHtml = ["index.html", ...["agents", "ecosystem", "games"].flatMap(collectHtml), "privacy.html", "terms.html"];
const unthemedPages = allPrimaryHtml.filter((file) => !read(file).includes("/assets/cashup-visual-system.css"));
assert.deepEqual(unthemedPages, [], "Every CASHUP HTML page must load the shared visual system");

const visualCss = read("assets/cashup-visual-system.css");
const iconSprite = read("assets/cashup-icons.svg");
assert.ok(visualCss.includes("@media(prefers-reduced-motion:reduce)"), "Reduced-motion accessibility rules missing");
assert.ok(visualCss.includes(":focus-visible"), "Visible keyboard focus rules missing");
assert.ok(visualCss.includes("--cu-green") && visualCss.includes("--cu-gold"), "CASHUP brand tokens missing");
for (const page of [home, games, read("ecosystem/index.html"), readiness]) {
  assert.ok(page.includes("/assets/cashup-visual-system.css"), "Shared visual system is not linked on every primary screen");
}
assert.ok(iconSprite.startsWith('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">'), "External SVG sprite root must remain renderable");
const symbolIds = [...iconSprite.matchAll(/<symbol id="([^"]+)"/g)].map((match) => match[1]);
assert.ok(symbolIds.length >= 20, "Original CASHUP icon library is incomplete");
assert.equal(new Set(symbolIds).size, symbolIds.length, "Duplicate SVG icon identifiers");
const iconUses = [...home.matchAll(/<use href="[^"]*#([^"]+)"/g)].map((match) => match[1]);
assert.ok(iconUses.length >= 20, "Home screen still relies on an incomplete emoji icon set");
for (const id of iconUses) assert.ok(symbolIds.includes(id), "Missing SVG icon symbol: " + id);

console.log("CASHUP UI and brand consistency: PASS");
console.log(JSON.stringify({ modules: modules.modules.length, homePreviewAreas: 20, icon: width + "x" + height, arcadePrototypes: 3 + 6 + 7 }, null, 2));

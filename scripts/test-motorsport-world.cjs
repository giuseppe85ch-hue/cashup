const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const html = fs.readFileSync("games/motorsport/index.html", "utf8");
const hub = fs.readFileSync("games/index.html", "utf8");
const circuitHtml = fs.readFileSync("games/motorsport/circuit.html", "utf8");
const circuitScript = fs.readFileSync("games/motorsport/circuit.js", "utf8");
const start = html.indexOf("<script>");
const end = html.indexOf("</script>", start);
assert.ok(start >= 0 && end > start, "motorsport page must contain its local gameplay script");
const script = html.slice(start + "<script>".length, end);
new vm.Script(script, { filename: "games/motorsport/index.html:inline-script" });
for (const id of ["cars", "upgrades", "startRace", "shift", "online"]) {
  assert.ok(html.includes('id="' + id + '"'), "missing UI contract: " + id);
}
assert.ok(html.includes("CASHUP Motorsport World"));
assert.ok(html.includes("MODULO PIANIFICATO"));
assert.ok(html.toLowerCase().includes("non sono ancora collegate a sessioni online"));
assert.ok(html.includes('href="./circuit.html"'), "Motorsport World must link Circuit Sprint");
assert.ok(hub.includes('href="/games/motorsport/"'), "CASHUP GAMES hub must link Motorsport World");
assert.ok(hub.includes("Circuit Sprint"), "CASHUP GAMES hub must describe the second race mode");
assert.ok(circuitHtml.includes("driving-engine.js"), "Circuit Sprint must load the shared driving engine");
assert.ok(circuitHtml.includes("circuit.js"), "Circuit Sprint must load its gameplay controller");
assert.ok(circuitHtml.includes("data-control"), "Circuit Sprint must expose touch controls");
new vm.Script(circuitScript, { filename: "games/motorsport/circuit.js" });
const vehicleEntries = script.match(/\["(?:Veloce|Aster|Nami|Bravura|Rocca|Velaris|Aureon|Nyx|Eon|Terra|Vortex|Apex|Kairo)[^"]*",/g) || [];
assert.equal(vehicleEntries.length, 61, "expected 61 original vehicle entries");
for (const category of ["Drift", "Rallycross", "Rally Raid", "Formula", "Endurance", "Kart", "Motorcycle", "Motocross", "Enduro", "Truck Racing", "Tractor Pull", "Construction", "Offshore", "Sailing", "Snowmobile"]) {
  assert.ok(script.includes('"'+category+'"'), "missing expanded discipline: " + category);
}
assert.ok(script.includes("cashup_motorsport_v1"), "local garage state must be persisted");
assert.ok(script.includes("localStorage"), "prototype must use local persistence");
assert.ok(script.includes("credits"), "tuning must use virtual credits");
console.log("CASHUP Motorsport World prototype checks passed.");

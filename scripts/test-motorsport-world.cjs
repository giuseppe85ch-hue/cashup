const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const html = fs.readFileSync("games/motorsport/index.html", "utf8");
const start = html.indexOf("<script>");
const end = html.indexOf("</script>", start);
assert.ok(start >= 0 && end > start, "motorsport page must contain its local gameplay script");
const script = html.slice(start + "<script>".length, end);
new vm.Script(script, { filename: "games/motorsport/index.html:inline-script" });
for (const id of ["cars", "upgrades", "startRace", "shift", "online"]) {
  assert.ok(html.includes('id="' + id + '"'), "missing UI contract: " + id);
}
assert.match(html, /CASHUP Motorsport World/);
assert.match(html, /MODULO PIANIFICATO/);
assert.match(html, /non sono ancora collegate a sessioni online/i);
const vehicleEntries = script.match(/\["(?:Veloce|Aster|Nami|Bravura|Rocca|Velaris|Aureon|Nyx|Eon|Terra|Vortex|Apex|Kairo)[^"]*",/g) || [];
assert.equal(vehicleEntries.length, 24, "expected 24 original vehicle entries");
assert.match(script, /cashup_motorsport_v1/, "local garage state must be persisted");
assert.match(script, /localStorage/, "prototype must use local persistence");
assert.match(script, /credits/, "tuning must use virtual credits");
console.log("CASHUP Motorsport World prototype checks passed.");

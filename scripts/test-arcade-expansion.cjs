const assert = require("node:assert/strict");
const fs = require("node:fs");
const source = fs.readFileSync("games/arcade-expansion.js", "utf8");
const page = fs.readFileSync("games/index.html", "utf8");
const register = fs.readFileSync("games/PLAYABLE_GAMES.md", "utf8");
const ids = ["path-memory", "secret-word", "target-sum", "higher-lower", "number-race"];
for (const id of ids) {
  assert.ok(source.includes('"'+id+'"'), "missing score key: "+id);
  assert.ok(register.includes("| "+id+" |"), "missing playable register entry: "+id);
}
for (const id of ["cashup-arcade-expansion", "path-grid", "hang-letters", "sum-grid", "higher-up", "higher-down", "race-question", "race-answer", "race-submit", "race-start"]) {
  assert.ok(source.includes(id), "missing UI contract: "+id);
}
assert.ok(page.includes('id="cashup-arcade-expansion"'), "arcade expansion is not mounted");
assert.ok(page.includes('src="/games/arcade-expansion.js"'), "arcade expansion script is not loaded");
assert.equal((source.match(/NUOVO PROTOTIPO GIOCABILE/g)||[]).length,5,"expected five additional game panels");
process.stdout.write("PASS: five additional CASHUP arcade prototypes are registered and mounted.\n");

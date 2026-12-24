const assert = require("node:assert/strict");
const fs = require("node:fs");
const source = fs.readFileSync("games/favorites.js", "utf8");
const expected = [
  "memory","math","quiz","words","sequence","guess","rps","tic","colors",
  "reflex","path-memory","secret-word","target-sum","higher-lower","number-race","merge-2048"
];
for (const id of expected) assert.ok(source.includes('"'+id+'"'), "missing game mapping: "+id);
assert.match(source, /event\.detail\?\.key/);
assert.match(source, /item\.gameKey === gameKey/);
assert.match(source, /state\.recent = \[game\.id/);
assert.doesNotMatch(source, /document\.activeElement/);
assert.match(source, /cashup_arcade_library_v1/);
assert.match(source, /aria-pressed/);
const sw = fs.readFileSync("sw.js", "utf8");
assert.match(sw, /cashup-v9/);
for (const asset of ["/games/extra-arcade.js","/games/arcade-expansion.js","/games/catalog-browser.js","/games/favorites.js","/games/merge-2048-engine.js","/games/merge-2048.js"]) {
  assert.ok(sw.includes(asset), "service worker missing offline asset: "+asset);
}
const arcade = fs.readFileSync("games/index.html", "utf8");
assert.match(arcade, /id="gameStatus"/);
assert.match(arcade, /status===\x27playable\x27\?g\.playable===true/);
const mergeUi = fs.readFileSync("games/merge-2048.js", "utf8");
assert.match(mergeUi, /root\.append\(game\)/);
assert.match(mergeUi, /key:"merge-2048"/);
console.log("Arcade favorites, catalog filters, recent mapping and offline asset checks passed.");

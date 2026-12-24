const assert = require("node:assert/strict");
const { gameAt, getGamePage, TOTAL_VARIANTS, FAMILIES } = require("../games/procedural-catalog");

assert.equal(TOTAL_VARIANTS, 25_000_000);
assert.ok(FAMILIES.length >= 100);
const first = gameAt(0);
assert.equal(first.id, "CUP-00000001");
assert.deepEqual(first, gameAt(0), "catalogue generation must be deterministic");
assert.equal(gameAt(24_999_999).id, "CUP-10000000");
const page = getGamePage({ offset: 100, limit: 25 });
assert.equal(page.total, 25_000_000);
assert.equal(page.items.length, 25);
assert.equal(page.items[0].id, "CUP-00000101");
assert.equal(page.items[24].id, "CUP-00000125");
assert.ok(page.items.every(item => item.playable === false));
assert.throws(() => gameAt(25_000_000), RangeError);
assert.throws(() => getGamePage({ offset: 0, limit: 501 }), RangeError);
process.stdout.write("PASS: deterministic 25,000,000-entry variant catalogue boundaries and paging.\n");

const assert = require("node:assert/strict");
const { gameAt, getGamePage, TOTAL_VARIANTS } = require("../games/procedural-catalog");

assert.equal(TOTAL_VARIANTS, 2_000_000);
const first = gameAt(0);
assert.equal(first.id, "CUP-0000001");
assert.deepEqual(first, gameAt(0), "catalogue generation must be deterministic");
assert.equal(gameAt(1_999_999).id, "CUP-2000000");
const page = getGamePage({ offset: 100, limit: 25 });
assert.equal(page.total, 2_000_000);
assert.equal(page.items.length, 25);
assert.equal(page.items[0].id, "CUP-0000101");
assert.equal(page.items[24].id, "CUP-0000125");
assert.ok(page.items.every(item => item.playable === false));
assert.throws(() => gameAt(2_000_000), RangeError);
assert.throws(() => getGamePage({ offset: 0, limit: 501 }), RangeError);
process.stdout.write("PASS: deterministic 2,000,000-entry variant catalogue boundaries and paging.\n");

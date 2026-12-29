const assert = require("node:assert/strict");
const helper = require("../shared/download-json.js");
let savedBlob, clicked = false, revoked = null;
const env = {
  Blob: class { constructor(parts, options) { this.parts = parts; this.options = options; savedBlob = this; } },
  URL: { createObjectURL(blob) { assert.equal(blob, savedBlob); return "blob:cashup-test"; }, revokeObjectURL(url) { revoked = url; } },
  document: { createElement(tag) { assert.equal(tag, "a"); return { click() { clicked = true; } }; } }
};
assert.equal(helper.download([{ id: 1 }], "test.json", env), true);
assert.equal(savedBlob.options.type, "application/json");
assert.deepEqual(JSON.parse(savedBlob.parts[0]), [{ id: 1 }]);
assert.equal(clicked, true);
assert.equal(revoked, "blob:cashup-test");
assert.throws(() => helper.download([], "x.json", {}), /non disponibile/i);
console.log("Shared JSON download checks passed: JSON formatting, MIME type, click, URL cleanup and unavailable context.");

const assert = require("node:assert/strict");
const helper = require("../shared/html-escape.js");
assert.equal(helper.escape('&<>"\''), "&amp;&lt;&gt;&quot;&#39;");
assert.equal(helper.escape("CASHUP & partner"), "CASHUP &amp; partner");
assert.equal(helper.escape(null), "null");
assert.equal(helper.escape(42), "42");
console.log("Shared HTML escape checks passed: ampersand, angle brackets, quotes, apostrophe and scalar inputs.");

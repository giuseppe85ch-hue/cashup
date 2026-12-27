const assert = require("node:assert/strict");
const fs = require("node:fs");
const helper = require("../shared/business-name.js");
const reputaCore = require("../reputai/core.js");
const localPostCore = require("../localpost/core.js");

assert.equal(helper.normalize("  Hotel Aurora  "), "Hotel Aurora");
assert.equal(helper.normalize(null), "");
assert.equal(helper.normalize(0), "");
assert.equal(helper.requireName("  Officina Rossi "), "Officina Rossi");
assert.throws(() => helper.requireName("   "), /nome dell'attività/i);
assert.match(reputaCore.reply({ business: "  Hotel Aurora ", rating: 5, review: "Ottimo" }), /Hotel Aurora/);
assert.match(localPostCore.generate({ business: "  Bar Centrale ", sector: "barbiere", city: "Ancona", tone: "professionale", goal: "visite" }).text, /Bar Centrale/);
for (const path of ["reputai/index.html", "localpost/index.html"]) {
  const html = fs.readFileSync(path, "utf8");
  assert.match(html, /<script src="\.\.\/shared\/business-name\.js"><\/script>/, path + " must load the shared helper before its core");
}
console.log("Shared business-name checks passed: normalization, required values, both product integrations and browser loading.");

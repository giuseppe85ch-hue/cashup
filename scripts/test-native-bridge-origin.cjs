const assert = require("node:assert/strict");
const fs = require("node:fs");
const { isTrustedHttpsUrl } = require("../security/trusted-origin.cjs");

const trusted = "https://cashup-859.pages.dev";
const cases = [
  ["https://cashup-859.pages.dev/", true],
  ["https://cashup-859.pages.dev/profile?tab=security", true],
  ["https://cashup-859.pages.dev.evil.example/", false],
  ["https://evil.example/?next=https://cashup-859.pages.dev", false],
  ["http://cashup-859.pages.dev/", false],
  ["javascript:alert(1)", false],
  ["not a URL", false],
  ["", false]
];
for (const [candidate, expected] of cases) {
  assert.equal(isTrustedHttpsUrl(candidate, trusted), expected, "Unexpected origin decision for " + candidate);
}

const app = fs.readFileSync("App.js", "utf8");
assert.match(app, /isTrustedHttpsUrl\(event\.nativeEvent\?\.url, TRUSTED_ORIGIN\)/, "Native messages must be rejected outside the trusted origin");
assert.match(app, /isTrustedHttpsUrl\(request\.url, TRUSTED_ORIGIN\)/, "WebView navigation must use exact HTTPS origin matching");
assert.match(app, /originWhitelist=\{\[TRUSTED_ORIGIN\]\}/, "WebView origin whitelist must remain restricted");

console.log("PASS: native WebView navigation and bridge messages require the exact trusted HTTPS origin.");

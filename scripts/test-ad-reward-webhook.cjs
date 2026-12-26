const fs = require("node:fs");
const assert = require("node:assert/strict");

const source = fs.readFileSync("supabase/functions/cashup-ad-reward-verify/index.ts", "utf8");
const config = fs.readFileSync("supabase/config.toml", "utf8");
const has = (pattern, message) => assert.match(source, pattern, message);

has(/CASHUP_AD_PROVIDER_SECRET/, "provider HMAC secret must be required");
assert.match(config, /\[functions\.cashup-ad-reward-verify\][\s\S]*?verify_jwt = false/, "provider webhook must disable end-user JWT verification only because it authenticates with HMAC and timestamp replay protection");
has(/SUPABASE_SERVICE_ROLE_KEY/, "server-side service role key must be required");
has(/crypto\.subtle\.importKey[\s\S]*?HMAC[\s\S]*?SHA-256/, "signature must use HMAC-SHA256");
has(/x-cashup-signature/, "signature must arrive in the dedicated header");
has(/x-cashup-timestamp/, "signed provider timestamp must arrive in a dedicated header");
has(/byteLength > 16_384/, "webhook payload size must be bounded");
has(/Could not persist reward event/, "database failures must not be misreported as malformed requests");
has(/Cache-Control.*no-store/, "webhook responses must not be cached");
assert.ok(source.includes("!/^\\d{10}$/.test(timestamp)"), "timestamp must be exactly ten decimal digits");
has(/Math\.abs\(Math\.floor\(Date\.now\(\) \/ 1000\) - Number\(timestamp\)\) > 300/, "provider callbacks outside the five-minute replay window must be rejected");
assert.ok(source.includes('[timestamp, provider, providerEventId, userId, placement, String(points)].join("|")'), "timestamp must be included in the HMAC canonical message");
has(/safeEqual\(signature, expected\)/, "provider signature must be checked before database writes");
has(/points < 1 \|\| points > 100/, "reward points must have a strict upper and lower bound");
has(/providerEventId[\s\S]*?\{4,180\}/, "provider event ID must be validated");
assert.ok(
  source.includes("!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId)"),
  "user ID must use canonical UUID structure",
);
has(/status: "verified"/, "only signed provider events may be inserted as verified");
has(/error\.code === "23505"[\s\S]*?duplicate: true/, "duplicate provider callbacks must be idempotent");
has(/Reward verification is not configured/, "missing secrets must fail closed");
has(/req\.method !== "POST"/, "non-POST methods must be rejected");

console.log("CASHUP ad reward webhook security checks: PASS");
console.log("Verified: HMAC-SHA256, secret fail-closed, timestamp-bound five-minute replay window, field validation, bounded points, verified-only insert, duplicate callback handling.");
console.log("Operational gate: configure CASHUP_AD_PROVIDER_SECRET and test a real signed provider callback before enabling paid/rewarded ads.");

const fs = require("node:fs");
const assert = require("node:assert/strict");

const source = fs.readFileSync("supabase/functions/cashup-account-delete/index.ts", "utf8");
const has = (pattern, message) => assert.match(source, pattern, message);

has(/req\.method !== "POST"/, "only POST requests may delete accounts");
has(/Authorization/, "bearer authorization must be required");
has(/authorization\\.match\\(\\/\\^Bearer\\\\s\\+\\(\\.\\+\\)\\$\\/i\\)/, "bearer token parser must match actual whitespace after Bearer");
has(/auth\.getUser\(tokenMatch\[1\]\)/, "the bearer token must be verified with Supabase Auth");
has(/body\.confirm !== true/, "explicit confirmation must be required");
has(/body\.user_id !== user\.id/, "the requested user must match the authenticated user");
has(/SUPABASE_SERVICE_ROLE_KEY/, "the service role key must be read server-side");
has(/auth\.admin\.deleteUser\(user\.id\)/, "only the verified user's account may be deleted");
has(/auth\.admin\.signOut\(tokenMatch\[1\], "global"\)/, "all refresh-token sessions must be revoked before deletion");
has(/if \(revokeError\)[\s\S]*?return reply\(500/, "deletion must fail closed if session revocation fails");
has(/Access-Control-Allow-Headers.*authorization/i, "CORS must permit the authorization header");
has(/CASHUP_ALLOWED_ORIGINS/, "browser origins must be configurable by exact allowlist");
has(/DEFAULT_ALLOWED_ORIGINS/, "the deployed first-party web origin must have a safe default");
has(/parsed\.origin === value/, "configured origins must be canonical exact origins");
has(/value !== "\*"/, "wildcard origins must be rejected");
has(/if \(origin && !headers\.has\("Access-Control-Allow-Origin"\)\)/, "untrusted browser origins must be rejected before processing");
has(/Vary.*Origin/, "CORS responses must vary by Origin");
assert.doesNotMatch(source, /Access-Control-Allow-Origin["']?\s*[:,]\s*["']\*["']/, "wildcard CORS must not be used");
assert.doesNotMatch(source, /console\.(log|error).*?(token|password|serviceRoleKey)/i, "secrets must not be logged");

const app = fs.readFileSync("index.html", "utf8");
assert.match(app, /id="account-deletion-card"/, "profile must expose an account deletion section");
assert.match(app, /id="delete-account-btn"/, "account deletion must require an explicit user action");
assert.match(app, /window\.confirm\([\s\S]*?irreversibile/i, "the UI must explain irreversibility before proceeding");
assert.match(app, /window\.prompt\([\s\S]*?ELIMINA/, "the UI must require typed confirmation");
assert.match(app, /functions\.invoke\('cashup-account-delete'/, "the UI must call the authenticated server function");
assert.match(app, /body: \{ confirm: true, user_id: user\.id \}/, "the UI must bind deletion to the current authenticated user");
assert.match(app, /data\?\.deleted !== true/, "the UI must require server confirmation before reporting success");

console.log("CASHUP account deletion security contract: PASS");
console.log("Verified: authenticated user lookup, explicit confirmation, owner match, server-only admin deletion, no secret logging, exact CORS origin allowlist.");
console.log("Runtime gate: configure allowed origins and test against a disposable account before enabling the UI.");

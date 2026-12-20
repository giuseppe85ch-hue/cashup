const fs = require("node:fs");
const assert = require("node:assert/strict");

const source = fs.readFileSync("supabase/functions/cashup-account-delete/index.ts", "utf8");
const has = (pattern, message) => assert.match(source, pattern, message);

has(/req\.method !== "POST"/, "only POST requests may delete accounts");
has(/Authorization/, "bearer authorization must be required");
has(/auth\.getUser\(tokenMatch\[1\]\)/, "the bearer token must be verified with Supabase Auth");
has(/body\.confirm !== true/, "explicit confirmation must be required");
has(/body\.user_id !== user\.id/, "the requested user must match the authenticated user");
has(/SUPABASE_SERVICE_ROLE_KEY/, "the service role key must be read server-side");
has(/auth\.admin\.deleteUser\(user\.id\)/, "only the verified user's account may be deleted");
has(/auth\.admin\.signOut\(tokenMatch\[1\], "global"\)/, "all refresh-token sessions must be revoked before deletion");
has(/if \(revokeError\)[\s\S]*?return reply\(500/, "deletion must fail closed if session revocation fails");
has(/Access-Control-Allow-Headers.*authorization/i, "CORS must permit the authorization header");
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
console.log("Verified: authenticated user lookup, explicit confirmation, owner match, server-only admin deletion, no secret logging.");
console.log("Runtime gate: deploy the function and test against a disposable account before enabling the UI.");

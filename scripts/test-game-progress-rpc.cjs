const assert = require("node:assert/strict");
const fs = require("node:fs");

const migration = fs.readFileSync("supabase/migrations/20261222130000_cashup_atomic_game_progress.sql", "utf8");
const cloud = fs.readFileSync("games/cloud-progress.js", "utf8");

assert.match(migration, /security invoker/i, "RPC must run with caller privileges");
assert.match(migration, /auth\.uid\(\)/, "RPC must derive identity from the authenticated JWT");
assert.match(migration, /p_expected_user_id is distinct from v_user_id/, "RPC must prevent session/account mix-ups");
assert.match(migration, /on conflict \(user_id, game_id, save_slot\)\s+do update/i, "RPC must merge rows atomically");
assert.match(migration, /greatest\([\s\S]*excluded\.score/i, "RPC must never lower a stored best score");
assert.match(migration, /revoke all on function[\s\S]*from public/i, "RPC execute must be revoked from PUBLIC");
assert.match(migration, /revoke all on function[\s\S]*from anon/i, "RPC must not be callable by anon");
assert.match(migration, /grant execute on function[\s\S]*to authenticated/i, "RPC must be callable by authenticated users");
assert.match(migration, /p_game_id is null or p_game_id not in \\([\\s\\S]*cashup-number-race[\\s\\S]*cashup-merge-2048/i, "RPC must enforce the supported game allowlist including merge-2048");
assert.match(cloud, /supabase\.rpc\("cashup_save_game_progress"/, "client must use the atomic RPC");
assert.match(cloud, /p_expected_user_id: userId/, "client must pass the expected session identity");
assert.doesNotMatch(cloud, /\.from\("player_game_progress"\)/, "client must not directly upsert progress rows");

console.log("PASS: atomic game progress RPC contract and client integration checks.");

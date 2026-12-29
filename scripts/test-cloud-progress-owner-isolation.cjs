const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "games", "cloud-progress.js"), "utf8");
const start = source.indexOf("const LOCAL_OWNER_KEY =");
const end = source.indexOf("async function saveProgress");
assert.ok(start >= 0 && end > start, "local progress ownership block must exist");

const values = new Map([
  ["cashup_game_best_reflex", "12"],
  ["cashup_game_plays_reflex", "1"],
  ["cashup_game_best_merge-2048", "2048"],
  ["cashup_game_plays_merge-2048", "2"],
  ["cashup_games_played", "3"]
]);
const localStorage = {
  getItem(key) { return values.has(key) ? values.get(key) : null; },
  setItem(key, value) { values.set(key, String(value)); },
  removeItem(key) { values.delete(key); }
};
const played = { textContent: "" };
const document = { getElementById(id) { return id === "playedCount" ? played : null; } };
const sandbox = { localStorage, document, Math, Number, JSON, String };
vm.runInNewContext(
  source.slice(start, end) + "\nthis.switchLocalProgressOwner = switchLocalProgressOwner;",
  sandbox
);
const switchOwner = sandbox.switchLocalProgressOwner;

switchOwner("user-A");
assert.equal(localStorage.getItem("cashup_game_best_reflex"), null, "guest progress must not enter the first account");
assert.equal(localStorage.getItem("cashup_game_best_merge-2048"), null, "guest game variants must remain isolated");
assert.equal(localStorage.getItem("cashup_game_progress_owner_v1"), "user-A");

localStorage.setItem("cashup_game_best_reflex", "50");
localStorage.setItem("cashup_game_plays_reflex", "5");
localStorage.setItem("cashup_games_played", "5");
switchOwner("user-B");
assert.equal(localStorage.getItem("cashup_game_best_reflex"), null, "account A progress must not enter account B");

localStorage.setItem("cashup_game_best_reflex", "20");
localStorage.setItem("cashup_games_played", "2");
switchOwner("guest");
assert.equal(localStorage.getItem("cashup_game_best_reflex"), "12", "guest progress must be restored");
assert.equal(localStorage.getItem("cashup_game_best_merge-2048"), "2048", "guest game variant progress must be restored");
switchOwner("user-A");
assert.equal(localStorage.getItem("cashup_game_best_reflex"), "50", "account A progress must be restored");
switchOwner("user-B");
assert.equal(localStorage.getItem("cashup_game_best_reflex"), "20", "account B progress must be restored");
assert.equal(played.textContent, "2", "played counter must follow the active owner");

console.log("CASHUP local game progress owner isolation: PASS");


// Queue ownership must be reset before an auth identity transition is applied.
const authHandlerStart = source.indexOf("supabase.auth.onAuthStateChange");
assert.ok(authHandlerStart >= 0, "auth identity handler must exist");
const authHandler = source.slice(authHandlerStart);
const identityGuard = authHandler.indexOf("if (currentUserId !== nextUserId)");
const queueReset = authHandler.indexOf("pendingEvents.length = 0", identityGuard);
const identityAssignment = authHandler.indexOf("currentUserId = nextUserId");
assert.ok(identityGuard >= 0 && queueReset > identityGuard, "queued game events must be cleared on account change");
assert.ok(identityAssignment > queueReset, "queue must be cleared before assigning the new account");
assert.ok(authHandler.includes('switchLocalProgressOwner(nextUserId || "guest")'), "guest and account snapshots must switch with auth identity");
assert.ok(source.includes("while (pendingEvents.length && currentUserId === userId)"), "queued writes must stop when the authenticated owner changes");
assert.ok(source.includes("cashup_save_game_progress"), "cloud progress must use the server-authoritative save RPC");

console.log("CASHUP auth queue ownership guards: PASS");

const assert = require("node:assert/strict");
const fs = require("node:fs");
const source = fs.readFileSync("games/arcade-expansion.js", "utf8");
const page = fs.readFileSync("games/index.html", "utf8");
const arcade = fs.readFileSync("games/arcade.js", "utf8");
const extra = fs.readFileSync("games/extra-arcade.js", "utf8");
const register = fs.readFileSync("games/PLAYABLE_GAMES.md", "utf8");
const cloud = fs.readFileSync("games/cloud-progress.js", "utf8");
const merge = fs.readFileSync("games/merge-2048.js", "utf8");
const mergeEngine = fs.readFileSync("games/merge-2048-engine.js", "utf8");
const mergeChallenges = fs.readFileSync("games/merge-2048-challenges.js", "utf8");
const ids = ["reflex", "memory", "math", "quiz", "words", "sequence", "guess", "rps", "tic", "colors", "path-memory", "secret-word", "target-sum", "higher-lower", "number-race", "merge-2048"];
for (const id of ids) {
  assert.ok(register.includes("| "+id+" |"), "missing playable register entry: "+id);
}
assert.match(extra, /if\(!guess\)\{\$\("word-status"\)\.textContent="Scrivi una parola prima di controllare\."/ , "word game must reject empty submissions without consuming a round");
assert.match(extra, /event\.key==="Enter"\)\$\("word-submit"\)\.click\(\)/, "word game must support keyboard submission");
assert.ok(extra.includes(String.raw`const sequenceGuess=$("sequence-answer").value.trim();if(!/^\d+$/.test(sequenceGuess))`), "sequence game must reject empty or non-numeric submissions without consuming a round");
assert.ok(extra.includes('$("sequence-answer").addEventListener("keydown",event=>{if(event.key==="Enter")$("sequence-submit").click();});'), "sequence game must support keyboard submission");
assert.ok(extra.includes('if(scrambled.join("")===wa)scrambled.push(scrambled.shift())'), "word scramble must not reveal the answer in its original order");
for (const id of ["reflex", "path-memory", "secret-word", "target-sum", "higher-lower", "number-race"]) {
  assert.ok(source.includes('"'+id+'"'), "missing score key: "+id);
}
assert.match(source, /available\.splice\(Math\.floor\(Math\.random\(\)\s*\*\s*available\.length\),\s*1\)/, "path-memory sequence must use unique cells so every shown cell can be selected once");
assert.match(source, /if\(token===pathToken\)b\.classList\.remove\("matched"\)/, "path-memory flash cleanup must not modify a newer round");
assert.match(source, /const completedToken=token;setTimeout\(\(\)=>\{if\(completedToken===pathToken\)showPath\(\);\},500\)/, "path-memory delayed next level must be cancelled by restart or newer round");
assert.match(source, /sumResolving=false/, "sum challenge must track the round-transition lock");
assert.match(source, /const completedToken=sumToken;setTimeout\(\(\)=>\{if\(sumActive&&completedToken===sumToken\)nextSum\(\);\},350\)/, "sum challenge must cancel stale round transitions after restart");
assert.match(source, /if\(!sumActive\|\|sumResolving\|\|btn\.disabled\)return/, "sum challenge must ignore extra selections while resolving a round");
assert.match(source, /querySelectorAll\("button"\)\.forEach\(x=>x\.disabled=true\)/, "sum challenge must disable remaining cells after two selections");
assert.match(source, /function submitRace\(\)\{if\(!raceActive\)return;if\(Date\.now\(\)>=raceDeadline\)\{finishRace\(\);return;\}/, "number race must reject answers submitted after its deadline");
assert.match(arcade, /for\(let i=deck\.length-1;i>0;i--\)/, "memory deck must use unbiased Fisher-Yates shuffle");
assert.match(arcade, /function submitMath\(\)\{if\(!mathActive\)return;if\(Date\.now\(\)>=mathDeadline\)\{endMath\(\);return;\}/, "math challenge must reject answers submitted after its deadline");
assert.match(arcade, /mathDeadline=Date\.now\(\)\+30000/, "math challenge must establish a 30-second deadline");
for (const id of ["cashup-arcade-expansion", "reflex-grid", "reflex-status", "reflex-start", "path-grid", "hang-letters", "sum-grid", "higher-up", "higher-down", "race-question", "race-answer", "race-submit", "race-start"]) {
  assert.ok(source.includes(id), "missing UI contract: "+id);
}
assert.ok(page.includes('id="cashup-arcade-expansion"'), "arcade expansion is not mounted");
assert.ok(!page.includes('id="target"') && !page.includes('id="start"'), "standalone duplicate Reflex game must not be mounted; Reflex exists in the seven-game expansion only");
assert.ok(page.includes("fetch('/games/catalog-index.json')"), "arcade browser must use the authoritative category index");
assert.match(page, /status===\x27proposed_category\x27/, "proposed categories must remain distinct from authored categories");
assert.ok(page.includes("1.000</b><span>record categoria indicizzati</span>"), "category counter must describe indexed records, not approved categories");
assert.ok(page.includes('src="/games/arcade-expansion.js"'), "arcade expansion script is not loaded");
assert.ok(page.includes('id="cashup-arcade-lab"') && page.includes("Mini-giochi CASHUP pronti da provare"), "standalone mini-game section must remain mounted and discoverable");
assert.ok(page.includes("Altri sette giochi CASHUP"), "second expansion heading must report seven games");
assert.ok(page.includes("Sette prototipi aggiuntivi"), "second expansion description must report seven games");
assert.ok(arcade.includes("Memory CASHUP") && arcade.includes("Sfida matematica") && arcade.includes("Quiz rapido"), "the first arcade section must contain three games");
assert.equal((extra.match(/NUOVO PROTOTIPO/g)||[]).length,6,"expected six games in the first expansion");
assert.equal((source.match(/NUOVO PROTOTIPO GIOCABILE/g)||[]).length,6,"expected six legacy games in the second expansion");
assert.ok(merge.includes("Fondi le tessere"), "the seventh merge-2048 game must be mounted in the second expansion");
assert.ok(merge.includes("Sfide guidate (5)") && merge.includes("challengePack.validateChallengePack()"), "merge-2048 must expose the authored guided challenge pack");
assert.ok(merge.includes("activeChallenge.maxMoves") && merge.includes("activeChallenge.targetTile"), "guided challenges must enforce move limits and target objectives");
assert.ok(mergeChallenges.includes("CU2048-C05"), "the fifth authored challenge must be present");
assert.ok(page.includes('src="/games/merge-2048-engine.js"') && page.includes('src="/games/merge-2048-challenges.js"') && page.includes('src="/games/merge-2048.js"'), "merge-2048 engine, challenge pack and UI must be loaded in dependency order after the six legacy expansion games");
assert.match(source,/function finishReflex\(\)\{if\(!reflexActive\)return;reflexActive=false;clearInterval\(reflexTimer\)/,"reflex game must finish once and clear its timer");
assert.match(source,/reflexDeadline=Date\.now\(\)\+30000/,"reflex game must use a 30-second deadline");
assert.match(cloud,/\^\(reflex\|memory\|math\|quiz\|words\|sequence\|guess\|rps\|tic\|colors\|path-memory\|secret-word\|target-sum\|higher-lower\|number-race\|merge-2048\)\$/,"cloud progress must allow all sixteen playable game IDs");
assert.match(cloud,/supabase\.auth\.onAuthStateChange\(\(event, session\)/,"cloud progress must react to auth sessions");
assert.match(cloud,/if\s*\(pendingEvents\.length\) void flushPending\(currentUserId\)/,"queued pre-session game events must flush after sign-in");
assert.match(cloud,/pendingEvents\.length = 0/,"queued events must be cleared on sign-out to prevent cross-account writes");
assert.match(cloud,/supabase\.rpc\("cashup_save_game_progress"/,"game progress must use the atomic database RPC");
assert.match(cloud,/p_expected_user_id: userId/,"game progress RPC must bind writes to the expected authenticated session");
assert.doesNotMatch(cloud,/\.from\("player_game_progress"\)/,"client must not perform non-atomic direct progress upserts");


assert.match(cloud,/const detail = pendingEvents\[0\]/,"cloud sync must retain the queued event until its save succeeds");
assert.match(cloud,/pendingEvents\.shift\(\)/,"cloud sync must dequeue only after a successful save");
assert.match(cloud,/if\s*\(pendingEvents\[0\] === detail\) pendingEvents\.shift\(\)/,"an old account flush must not dequeue a new account event after sign-out/sign-in");
assert.match(cloud,/Riproverò/,"failed cloud writes must be retained for retry");
assert.match(cloud,/while \(pendingEvents\.length && currentUserId === userId\)/,"cloud sync must stop when the authenticated account changes");
assert.match(cloud,/currentUserId !== userId\) \{\s*void flushPending\(currentUserId\)/,"queued events must resume under the new session after an old flush exits");


assert.match(merge, /const bestKey = "cashup_game_best_merge-2048"/, "merge-2048 must persist a local best score");
assert.match(merge, /boardEl\.addEventListener\("keydown"/, "merge-2048 must support keyboard arrow controls");
assert.match(merge, /if\s*\(!result\.changed\)\s*return/, "merge-2048 must ignore moves that do not change the board");
assert.match(mergeEngine, /changed: next\.some\(/, "merge engine must report whether a move changed the board");
assert.equal(ids.length,16,"expected sixteen unique playable game IDs");
assert.match(register, /Status: 16 playable arcade prototypes/);
process.stdout.write("PASS: sixteen unique playable prototypes are registered; page section counts match the mounted game modules.\n");

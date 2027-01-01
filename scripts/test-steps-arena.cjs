const fs=require("node:fs");const assert=require("node:assert/strict");
const html=fs.readFileSync("index.html","utf8");
for(const id of ["steps-arena","step-goal-fill","step-goal-bar","step-goal-percent","step-remaining","step-distance","step-streak","step-best","step-week-total","step-rank","step-mission-1","step-mission-5","step-mission-10","step-session-start","step-session-state"])assert.ok(html.includes('id="'+id+'"'),"Missing Steps Arena element: "+id);
for(const token of ["data-step-goal","cashup_steps_goal_v1","cashup_steps_history_v1","function streakDays()","function renderArena()","Object.values(history)","weekTotal","challengeStart=steps","gained>=1000","},30000)","Math.min(steps,target)","0.00075","pointsEl.textContent='SOSPESI'","Do not sync or reward unverified totals"])assert.ok(html.includes(token),"Missing Steps Arena behaviour/safety guard: "+token);
assert.ok(html.includes("Nessun punto, cashback o premio viene assegnato"),"Must disclose local-only/unrewarded status");
assert.ok(html.includes("qualità del conteggio hardware"),"Must not claim hardware accuracy is validated");
console.log("CASHUP Steps Arena UI, goals, missions, local streaks, challenge and reward guardrails passed.");

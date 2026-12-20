const fs=require("node:fs");
const assert=require("node:assert/strict");
const html=fs.readFileSync("index.html","utf8");
for(const id of ["notification-time-1","notification-time-2","notification-time-3","notifications-enabled","save-notifications-btn"])assert.ok(html.includes('id="'+id+'"'),"missing notification control "+id);
assert.equal((html.match(/id="notification-time-[123]"/g)||[]).length,3,"exactly three reminder time controls");
assert.ok((html.match(/step="900"/g)||[]).length>=3,"time controls must use 15-minute increments");
assert.ok(html.includes("new Set(times).size !== times.length"),"duplicate reminder times must be rejected");
assert.ok(html.includes("00|15|30|45"),"reminder times must match the database's quarter-hour constraint");
assert.ok(html.includes("local_times,timezone"),"preferences must load timezone and saved times");
assert.ok(html.includes("daily_count:enabled?times.length:0"),"daily count must match selected reminders");
assert.ok(html.includes(".upsert(payload,{onConflict:'user_id'})"),"preferences must upsert by authenticated owner");
const callback=html.slice(html.indexOf("supabase.auth.onAuthStateChange"),html.indexOf("refreshSession();"));
assert.ok(callback.includes("loadNotificationPreferences(session.user)"),"sign-in/session changes must refresh cloud preferences");
assert.ok(callback.includes("loadNotificationPreferences(null)"),"sign-out must clear the account preference view");
const modules=[...html.matchAll(/<script type="module">([\s\S]*?)<\/script>/gi)];
assert.ok(modules.length>=1,"Supabase module script missing");
for(const m of modules){const source=m[1].replace(/^\s*import\s+[\s\S]*?;\s*/m,"");new Function(source);}
console.log("CASHUP notification preferences: PASS — 3 quarter-hour slots, duplicate validation, owner upsert and auth-session refresh.");

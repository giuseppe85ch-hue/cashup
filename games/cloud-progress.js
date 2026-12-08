import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const status = document.getElementById("cloud-progress-status");
const supabase = createClient(
  "https://fzcricigqqpzcujrenkf.supabase.co",
  "sb_publishable_uy1xJ_55eYnmne1K8UrBQg_lV3LEyae"
);

let currentUser = null;
let sessionReady = false;
let restoredUserId = null;
const pendingEvents = [];
const LOCAL_OWNER_KEY = "cashup_game_progress_owner_v1";
const LOCAL_BACKUP_PREFIX = "cashup_game_progress_backup_v1_";
const LOCAL_PROGRESS_KEYS = [
  "cashup_game_best_reflex", "cashup_game_plays_reflex",
  "cashup_game_best_memory", "cashup_game_plays_memory",
  "cashup_game_best_math", "cashup_game_plays_math",
  "cashup_game_best_quiz", "cashup_game_plays_quiz",
  "cashup_games_played"
];

// Keep the shared arcade.js localStorage keys isolated between signed-in accounts and guest play.
function switchLocalProgressOwner(nextOwner) {
  const owner = String(nextOwner || "guest");
  const currentOwner = localStorage.getItem(LOCAL_OWNER_KEY);
  if (!currentOwner) {
    // Preserve existing local-only progress for the first active owner.
    localStorage.setItem(LOCAL_OWNER_KEY, owner);
    return;
  }
  if (currentOwner === owner) return;

  const snapshot = {};
  for (const key of LOCAL_PROGRESS_KEYS) snapshot[key] = localStorage.getItem(key);
  localStorage.setItem(LOCAL_BACKUP_PREFIX + currentOwner, JSON.stringify(snapshot));

  let nextSnapshot = {};
  try {
    nextSnapshot = JSON.parse(localStorage.getItem(LOCAL_BACKUP_PREFIX + owner) || "{}") || {};
  } catch (_) {
    nextSnapshot = {};
  }
  for (const key of LOCAL_PROGRESS_KEYS) {
    if (typeof nextSnapshot[key] === "string") localStorage.setItem(key, nextSnapshot[key]);
    else localStorage.removeItem(key);
  }
  localStorage.setItem(LOCAL_OWNER_KEY, owner);
  const played = document.getElementById("playedCount");
  if (played) played.textContent = String(Math.max(0, Math.floor(Number(localStorage.getItem("cashup_games_played")) || 0)));
}

async function restoreProgress(user) {
  if (!user || restoredUserId === user.id) return;
  switchLocalProgressOwner(user.id);
  restoredUserId = user.id;
  if (status) status.textContent = "Ripristino dei progressi online…";
  const gameKeys = ["reflex", "memory", "math", "quiz"];
  const { data, error } = await supabase.from("player_game_progress")
    .select("game_id,progress,score")
    .eq("user_id", user.id)
    .in("game_id", gameKeys.map(key => "cashup-" + key));
  // A logout or account switch can happen while the request is in flight.
  // Never apply one account's cloud data to another account's local storage.
  if (currentUser?.id !== user.id || restoredUserId !== user.id) return;
  if (error) {
    restoredUserId = null;
    if (status) status.textContent = "Progressi online non disponibili; restano quelli su questo dispositivo.";
    return;
  }
  let cloudPlayCount = 0;
  for (const row of data || []) {
    const key = String(row.game_id || "").replace(/^cashup-/, "");
    if (!gameKeys.includes(key)) continue;
    const progress = row.progress && typeof row.progress === "object" ? row.progress : {};
    const best = Math.max(0, Math.floor(Number(progress.best_score ?? row.score) || 0));
    const plays = Math.max(0, Math.floor(Number(progress.total_plays) || 0));
    const localBest = Math.max(0, Math.floor(Number(localStorage.getItem("cashup_game_best_" + key)) || 0));
    const localPlays = Math.max(0, Math.floor(Number(localStorage.getItem("cashup_game_plays_" + key)) || 0));
    localStorage.setItem("cashup_game_best_" + key, String(Math.max(localBest, best)));
    localStorage.setItem("cashup_game_plays_" + key, String(Math.max(localPlays, plays)));
    cloudPlayCount += Math.max(localPlays, plays);
  }
  const localCount = Math.max(0, Math.floor(Number(localStorage.getItem("cashup_games_played")) || 0));
  const restoredCount = Math.max(localCount, cloudPlayCount);
  localStorage.setItem("cashup_games_played", String(restoredCount));
  const played = document.getElementById("playedCount");
  if (played) played.textContent = String(restoredCount);
  if (status) status.textContent = "Progressi ripristinati e collegati al tuo account CASHUP.";
}

async function saveProgress(detail) {
  const gameId = String(detail.key || "");
  if (!/^(reflex|memory|math|quiz)$/.test(gameId) || !currentUser) return;
  const best = Math.max(0, Math.floor(Number(detail.best ?? detail.score) || 0));
  const score = Math.max(0, Math.floor(Number(detail.score) || 0));
  const plays = Math.max(1, Math.floor(Number(detail.plays) || 1));
  const { error } = await supabase.from("player_game_progress").upsert({
    user_id: currentUser.id,
    game_id: "cashup-" + gameId,
    save_slot: 1,
    progress: { best_score: best, total_plays: plays, last_score: score },
    level: 1,
    score: best,
    play_time_seconds: 0,
    updated_at: new Date().toISOString()
  }, { onConflict: "user_id,game_id,save_slot" });
  if (status) status.textContent = error
    ? "Partita salvata sul dispositivo; sincronizzazione online non riuscita."
    : "Progressi sincronizzati con il tuo account CASHUP.";
}

window.addEventListener("cashup:game-played", (event) => {
  const detail = event.detail || {};
  if (!sessionReady) pendingEvents.push(detail);
  else if (currentUser) saveProgress(detail).catch(() => {
    if (status) status.textContent = "Partita salvata sul dispositivo; sincronizzazione online non riuscita.";
  });
});

supabase.auth.getSession().then(async ({ data, error }) => {
  if (error) throw error;
  currentUser = data.session?.user || null;
  switchLocalProgressOwner(currentUser?.id || "guest");
  sessionReady = true;
  if (status) status.textContent = currentUser
    ? "Progressi collegati al tuo account CASHUP."
    : "Accedi a CASHUP per sincronizzare i progressi su più dispositivi.";
  if (currentUser) {
    await restoreProgress(currentUser);
    for (const detail of pendingEvents.splice(0)) await saveProgress(detail);
  } else {
    pendingEvents.length = 0;
  }
}).catch(() => {
  sessionReady = true;
  pendingEvents.length = 0;
  if (status) status.textContent = "Sincronizzazione online momentaneamente non disponibile.";
});

supabase.auth.onAuthStateChange((_event, session) => {
  currentUser = session?.user || null;
  if (currentUser) {
    restoreProgress(currentUser).catch(() => {
      if (status) status.textContent = "Progressi online non disponibili; restano quelli su questo dispositivo.";
    });
  } else {
    switchLocalProgressOwner("guest");
    restoredUserId = null;
    if (status) status.textContent = "Progressi salvati solo su questo dispositivo. Accedi per sincronizzarli.";
  }
});

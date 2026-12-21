import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const status = document.getElementById("cloud-progress-status");
const supabase = createClient(
  "https://fzcricigqqpzcujrenkf.supabase.co",
  "sb_publishable_uy1xJ_55eYnmne1K8UrBQg_lV3LEyae"
);

let currentUserId = null;
let sessionReady = false;
const pendingEvents = [];
let flushing = false;

function setStatus(message) {
  if (status) status.textContent = message;
}

async function saveProgress(detail, userId) {
  const gameId = String(detail.key || "");
  if (!/^(reflex|memory|math|quiz|words|sequence|guess|rps|tic|colors|path-memory|secret-word|target-sum|higher-lower|number-race)$/.test(gameId) || !userId) return;

  const best = Math.max(0, Math.floor(Number(detail.best ?? detail.score) || 0));
  const score = Math.max(0, Math.floor(Number(detail.score) || 0));
  const plays = Math.max(1, Math.floor(Number(detail.plays) || 1));
  const gameKey = "cashup-" + gameId;

  // Preserve the best known values when a player uses more than one device.
  // This read/merge is best-effort; exact concurrent aggregation needs a DB RPC.
  const { data: existing, error: readError } = await supabase
    .from("player_game_progress")
    .select("progress, score")
    .eq("user_id", userId)
    .eq("game_id", gameKey)
    .eq("save_slot", 1)
    .maybeSingle();

  if (readError) throw readError;

  const oldProgress = existing?.progress && typeof existing.progress === "object"
    ? existing.progress
    : {};
  const mergedBest = Math.max(best, Math.floor(Number(oldProgress.best_score) || 0), Math.floor(Number(existing?.score) || 0));
  const mergedPlays = Math.max(plays, Math.floor(Number(oldProgress.total_plays) || 0));

  const { error } = await supabase.from("player_game_progress").upsert({
    user_id: userId,
    game_id: gameKey,
    save_slot: 1,
    progress: { ...oldProgress, best_score: mergedBest, total_plays: mergedPlays, last_score: score },
    level: 1,
    score: mergedBest,
    play_time_seconds: 0,
    updated_at: new Date().toISOString()
  }, { onConflict: "user_id,game_id,save_slot" });

  if (error) throw error;
}

async function flushPending(userId) {
  if (flushing || !userId) return;
  flushing = true;
  try {
    while (pendingEvents.length) {
      const detail = pendingEvents.shift();
      try {
        await saveProgress(detail, userId);
        if (currentUserId === userId) setStatus("Progressi sincronizzati con il tuo account CASHUP.");
      } catch {
        setStatus("Partita salvata sul dispositivo; sincronizzazione online non riuscita.");
      }
    }
  } finally {
    flushing = false;
  }
}

window.addEventListener("cashup:game-played", (event) => {
  const detail = event.detail || {};
  if (!sessionReady) {
    pendingEvents.push(detail);
    return;
  }
  if (currentUserId) {
    void saveProgress(detail, currentUserId).then(
      () => { if (currentUserId) setStatus("Progressi sincronizzati con il tuo account CASHUP."); },
      () => setStatus("Partita salvata sul dispositivo; sincronizzazione online non riuscita.")
    );
  }
});

supabase.auth.onAuthStateChange((event, session) => {
  currentUserId = session?.user?.id || null;
  sessionReady = true;

  if (currentUserId) {
    setStatus("Progressi collegati al tuo account CASHUP.");
    if (pendingEvents.length) void flushPending(currentUserId);
  } else {
    // Never carry queued events across a sign-out into another account.
    pendingEvents.length = 0;
    setStatus("Progressi salvati solo su questo dispositivo. Accedi per sincronizzarli.");
  }
});

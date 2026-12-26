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

const LOCAL_OWNER_KEY = "cashup_game_progress_owner_v1";
const LOCAL_BACKUP_PREFIX = "cashup_game_progress_backup_v1_";
const LOCAL_GAME_IDS = [
  "reflex", "memory", "math", "quiz", "words", "sequence", "guess", "rps",
  "tic", "colors", "path-memory", "secret-word", "target-sum", "higher-lower",
  "number-race", "merge-2048"
];
const LOCAL_PROGRESS_KEYS = [
  "cashup_games_played",
  ...LOCAL_GAME_IDS.flatMap((id) => [
    "cashup_game_best_" + id,
    "cashup_game_plays_" + id
  ])
];

// Keep guest and signed-in players' local arcade records isolated on shared devices.
function switchLocalProgressOwner(nextOwner) {
  const owner = String(nextOwner || "guest");
  let previousOwner = localStorage.getItem(LOCAL_OWNER_KEY);
  if (!previousOwner) {
    previousOwner = "guest";
    localStorage.setItem(LOCAL_OWNER_KEY, previousOwner);
  }
  if (previousOwner === owner) return;

  const snapshot = {};
  for (const key of LOCAL_PROGRESS_KEYS) snapshot[key] = localStorage.getItem(key);
  localStorage.setItem(LOCAL_BACKUP_PREFIX + previousOwner, JSON.stringify(snapshot));

  let nextSnapshot = {};
  try {
    nextSnapshot = JSON.parse(localStorage.getItem(LOCAL_BACKUP_PREFIX + owner) || "{}") || {};
  } catch {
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

async function saveProgress(detail, userId) {
  const gameId = String(detail.key || "");
  if (!/^(reflex|memory|math|quiz|words|sequence|guess|rps|tic|colors|path-memory|secret-word|target-sum|higher-lower|number-race|merge-2048)$/.test(gameId) || !userId) return;

  const boundedInteger = (value, maximum) => Math.min(maximum, Math.max(0, Math.floor(Number(value) || 0)));
  const score = boundedInteger(detail.score, 1000000000000);
  const best = Math.max(score, boundedInteger(detail.best, 1000000000000));
  const plays = Math.max(1, boundedInteger(detail.plays, 1000000000));
  const gameKey = "cashup-" + gameId;

  // PostgreSQL merges values atomically and derives ownership from auth.uid().
  // The expected owner is only a session guard; the database verifies it.
  const { error } = await supabase.rpc("cashup_save_game_progress", {
    p_expected_user_id: userId,
    p_game_id: gameKey,
    p_best_score: best,
    p_score: score,
    p_total_plays: plays
  });

  if (error) throw error;
}

async function flushPending(userId) {
  if (flushing || !userId) return;
  flushing = true;
  try {
    while (pendingEvents.length && currentUserId === userId) {
      const detail = pendingEvents[0];
      try {
        await saveProgress(detail, userId);
        if (pendingEvents[0] === detail) pendingEvents.shift();
        if (currentUserId === userId) setStatus("Progressi sincronizzati con il tuo account CASHUP.");
      } catch {
        // Keep the failed event queued; a later game event or auth refresh retries it.
        setStatus("Partita salvata sul dispositivo; sincronizzazione online non riuscita. Riproverò.");
        break;
      }
    }
  } finally {
    flushing = false;
    // If the account changed while a request was in flight, hand the remaining
    // queue to the newly authenticated account only after the old flush ends.
    if (pendingEvents.length && currentUserId && currentUserId !== userId) {
      void flushPending(currentUserId);
    }
  }
}

window.addEventListener("cashup:game-played", (event) => {
  const detail = event.detail || {};
  if (!sessionReady) {
    pendingEvents.push(detail);
    return;
  }
  if (currentUserId) {
    pendingEvents.push(detail);
    void flushPending(currentUserId);
  }
});

supabase.auth.onAuthStateChange((event, session) => {
  const nextUserId = session?.user?.id || null;
  if (currentUserId !== nextUserId) {
    // Events queued before login or under another account must never be reassigned.
    pendingEvents.length = 0;
  }
  switchLocalProgressOwner(nextUserId || "guest");
  currentUserId = nextUserId;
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

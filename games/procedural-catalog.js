/**
 * CASHUP Procedural Game Catalogue
 *
 * Deterministic catalogue paging for large-scale original game variants.
 * A generated entry is a configured variant of a reusable game family, NOT
 * a separately authored, art-complete, QA-approved commercial game.
 */
const FAMILIES = [
  { id: "logic-grid", category: "puzzle", mechanics: ["deduction", "pattern", "sequence"], modes: ["solo", "timed", "daily"], input: "tap" },
  { id: "word-forge", category: "words", mechanics: ["anagram", "word-chain", "vocabulary"], modes: ["solo", "duel", "daily"], input: "keyboard" },
  { id: "number-lab", category: "math", mechanics: ["arithmetic", "equations", "estimation"], modes: ["solo", "timed", "streak"], input: "tap" },
  { id: "memory-orbit", category: "memory", mechanics: ["sequence-recall", "matching", "spatial-recall"], modes: ["solo", "timed", "daily"], input: "tap" },
  { id: "strategy-arena", category: "strategy", mechanics: ["resource-control", "territory", "planning"], modes: ["solo", "duel", "tournament"], input: "tap" },
  { id: "card-table", category: "cards", mechanics: ["draft", "trick-taking", "set-collection"], modes: ["solo", "duel", "multiplayer"], input: "tap" },
  { id: "racing-lab", category: "racing", mechanics: ["time-trial", "lane-control", "checkpoint"], modes: ["solo", "ghost", "tournament"], input: "touch" },
  { id: "fishing-quest", category: "fishing", mechanics: ["casting", "timing", "collection"], modes: ["solo", "season", "challenge"], input: "touch" },
  { id: "sport-season", category: "sports", mechanics: ["precision", "reaction", "career-progression"], modes: ["solo", "duel", "season"], input: "touch" },
  { id: "builder-sim", category: "simulation", mechanics: ["resource-loop", "construction", "optimization"], modes: ["solo", "scenario", "sandbox"], input: "tap" },
  { id: "quiz-world", category: "trivia", mechanics: ["multiple-choice", "true-false", "rapid-fire"], modes: ["solo", "duel", "team"], input: "tap" },
  { id: "rhythm-pulse", category: "music", mechanics: ["beat-match", "sequence", "timing"], modes: ["solo", "score-attack", "duel"], input: "touch" }
];

const THEMES = [
  "cosmic", "ancient-worlds", "future-city", "wild-nature", "deep-ocean",
  "mountain-trails", "royal-kingdoms", "desert-rally", "neon-arcade", "mystery"
];
const DIFFICULTIES = ["easy", "normal", "hard", "expert"];
const RULESETS = ["classic", "precision", "survival", "endurance", "marathon"];

function hash32(value) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function choose(list, seed, salt) {
  return list[(hash32(seed + ":" + salt) % list.length)];
}
function gameAt(index) {
  if (!Number.isSafeInteger(index) || index < 0 || index >= 2_000_000) {
    throw new RangeError("Game index must be between 0 and 1,999,999.");
  }
  const id = "CUP-" + String(index + 1).padStart(7, "0");
  const family = FAMILIES[index % FAMILIES.length];
  const seed = id + ":" + family.id;
  const mechanic = choose(family.mechanics, seed, "mechanic");
  const mode = choose(family.modes, seed, "mode");
  const theme = choose(THEMES, seed, "theme");
  const difficulty = choose(DIFFICULTIES, seed, "difficulty");
  const ruleset = choose(RULESETS, seed, "ruleset");
  const levelCount = 10 + (hash32(seed + ":levels") % 91);
  return {
    id,
    title: theme.split("-").map(x => x[0].toUpperCase() + x.slice(1)).join(" ") +
      " — " + family.category[0].toUpperCase() + family.category.slice(1) + " " + (index + 1),
    familyId: family.id,
    category: family.category,
    mechanic,
    mode,
    theme,
    difficulty,
    ruleset,
    levelCount,
    input: family.input,
    status: "generated-variant",
    playable: false,
    releaseGates: ["implementation", "assets-rights", "accessibility", "device-qa", "anti-cheat-review"]
  };
}
function getGamePage({ offset = 0, limit = 50 } = {}) {
  if (!Number.isSafeInteger(offset) || offset < 0 || offset >= 2_000_000) {
    throw new RangeError("offset must be in [0, 1,999,999].");
  }
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > 500) {
    throw new RangeError("limit must be in [1, 500].");
  }
  const end = Math.min(2_000_000, offset + limit);
  const items = [];
  for (let i = offset; i < end; i++) items.push(gameAt(i));
  return { total: 2_000_000, offset, limit: items.length, items };
}
module.exports = { FAMILIES, gameAt, getGamePage, TOTAL_VARIANTS: 2_000_000 };

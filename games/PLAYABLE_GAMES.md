# CASHUP GAMES — playable prototype register

Status: 17 playable main-game prototypes are implemented and mounted in the feature branch; mini-games are tracked separately. This register does not count catalog concepts as games and does not declare prototypes production-ready.

| ID | Game | Implementation | Required QA before production |
|---|---|---|---|
| reflex | Riflessi CASHUP | 30-second target tapping on a 3×3 grid | deadline enforcement, restart cleanup, single-target selection, touch accuracy, accessibility |
| memory | Memory CASHUP | 8 symbol pairs | matching, mismatch reset, restart during pending mismatch timeout, completion exactly once |
| math | Sfida matematica | 30-second arithmetic | reject empty/non-integer answers (including zero-result questions), negative subtraction answers, timer cleanup, restart, scoring |
| quiz | Quiz rapido | 5 randomized questions | answer correctness, no duplicate scoring, restart |
| words | Parole in disordine | 5 word rounds | case/space handling, round completion, empty input |
| sequence | Sequenza logica | memory sequence rounds | timeout/restart race, digit entry, sequence length |
| guess | Indovina il numero | 1–50, seven distinct attempts | bounds, repeated guesses do not consume attempts, Enter submission, win/loss terminal state |
| rps | Carta, forbice, sasso | 5 rounds against random CPU | all nine outcomes, terminal state, reset |
| tic | Tris contro CASHUP | 3x3 player vs random CPU | all win lines, draw, no double moves, restart |
| colors | Occhio ai colori | 10 color identification rounds | correct option uniqueness, scoring, completion |
| path-memory | Percorso lampo | repeat a growing path on a 3×3 grid | sequence playback, stale flash and delayed-transition cancellation on restart, wrong-cell terminal state, restart |
| secret-word | La parola segreta | letter-by-letter word guessing | repeated letters, win/loss, keyboard accessibility, terminal state |
| target-sum | Somma bersaglio | choose two cells matching a target sum | distinct selections, duplicate values, round transitions, delayed-transition cancellation on restart, terminal state |
| higher-lower | Più alto o più basso | predict next random number direction | ties, round boundaries, state preservation, restart |
| number-race | Corsa numerica | solve ten timed integer arithmetic questions | input validation, deadline, restart, duplicate submission, terminal state |
| merge-2048 | Fondi le tessere | 4×4 tile-merging puzzle with keyboard and touch controls | one merge per move, no-op handling, win/terminal state, score persistence, restart, keyboard focus |\n| circuit-sprint | Circuit Sprint | top-down rally race, three laps, three circuits, AI rival, acceleration/braking/steering/nitro | physics tuning, lap timing, AI fairness, off-track recovery, keyboard/touch, accessibility, device QA, save/resume, performance |

## Shared behavior

- Scores and best scores are stored locally; signed-in progress is merged with the user's existing row by games/cloud-progress.js under the existing RLS model. Cross-device best-score merging is atomic through the cashup_save_game_progress database RPC. The play-count field retains the greatest client-reported cumulative count; it is not an authoritative cross-device sum. The RPC checks auth.uid(), validates the game allowlist and numeric bounds, runs as SECURITY INVOKER, and preserves the existing RLS rules. Failed online writes remain queued for retry on a later game event or auth refresh.
- Scores are not anti-cheat verified and do not award cash, cashback, or redeemable points.
- The six games in the first expansion use stable IDs: words, sequence, guess, rps, tic, colors.
- The six games in the second expansion use stable IDs: reflex, path-memory, secret-word, target-sum, higher-lower, number-race.\n- The seventh game in the second expansion uses stable ID: merge-2048.
- The catalog remains 20,000 concepts, not 20,000 executable builds.
- A game may be counted as launch-ready only after production UX, accessibility, localization, device testing, save/load, security review and regression QA.

## Manual smoke test

For each prototype: open the games page on mobile and desktop; start, complete, restart; refresh the page; verify local best/play counts; sign in and verify progress sync; sign out and verify no cross-account data; test keyboard/screen-reader labels and small screens; confirm no money/reward is awarded.


## Mini-games — separate playable register

The mini-game section is separate from the main-game catalogue and never contributes to the main-game count.

- Indexed mini-game concepts: 20,000 (concepts only).
- Standalone playable implementations: 7 — Memory Grid, Reflex Arena, Number Sprint, Brick Orbit, Word Forge, Parking Puzzle and Pocket Pétanque (see `games/mini-games/README.md`).
- Release-verified mini-games: 0 in the current repository snapshot.
- User-approved separate mini-game target: 20,000 distinct mini-games, excluded from the main-game total. Every mini-game included in launch scope must be complete, playable, tested and approved. No 6,500,000 target is approved; that number came from an assistant-generated summary and is retired.

The four implementations are prototypes/playable builds, not production-approved releases. Do not mark them ready until runtime, device, accessibility, localization, security/privacy where relevant, regression and release QA are evidenced.


Wave 01 implementations: `games/mini-games/word-forge.html`, `parking-puzzle.html` and `pocket-petanque.html`. Their static gameplay checks are wired into `npm run test:game-catalog`; browser runtime/device QA and release approval remain pending. The separate mini-game prototype inventory is 7, with 0 release-verified titles.


## Main-game Wave 01 — Circuit Sprint

- File: `games/main-games/circuit-sprint.html`.
- Original arcade rally loop: three circuits, three-lap race against an AI rival, acceleration, braking, steering, nitro charges, off-road speed penalty, pause/resume and local best-time persistence.
- Controls: keyboard arrows/WASD/space and touch buttons.
- Test: `npm run test:circuit-sprint`, included in `npm run test:game-catalog`.
- Status: playable main-game prototype; browser/device QA, physics tuning, accessibility and release approval pending. It is not counted as release-verified.

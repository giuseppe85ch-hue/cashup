# CASHUP GAMES — playable prototype register

Status: 16 playable arcade prototypes are implemented and mounted in the feature branch (3 + 6 + 7). This register does not count catalog concepts as games and does not declare prototypes production-ready.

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
| merge-2048 | Fondi le tessere | 4×4 tile-merging puzzle with keyboard and touch controls | one merge per move, no-op handling, win/terminal state, score persistence, restart, keyboard focus |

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
- Standalone playable implementations: 5 — Memory Grid, Reflex Arena, Number Sprint, Brick Orbit and Parcel Dash (see `games/mini-games/README.md`).
- Release-verified mini-games: 0 in the current repository snapshot.
- User-approved separate mini-game target: 20,000 distinct mini-games, excluded from the main-game total. Every mini-game included in launch scope must be complete, playable, tested and approved. No 6,500,000 target is approved; that number came from an assistant-generated summary and is retired.

The four implementations are prototypes/playable builds, not production-approved releases. Do not mark them ready until runtime, device, accessibility, localization, security/privacy where relevant, regression and release QA are evidenced.


## Additional product prototype — CASHUP Motorsport World

| ID | Product | Current implementation | Not release-approved / remaining work |
|---|---|---|---|
| motorsport-world | CASHUP Motorsport World | Standalone responsive garage with 24 fictional vehicle entries, search/filter, vehicle selection, local tuning upgrades and virtual credits; includes a local drag timing exercise and a separate 3-lap Circuit Sprint with touch/keyboard driving, bot rival and local best-lap record. Mounted at `/games/motorsport/`. | Production driving physics, complete vehicle assets/audio, further distinct race disciplines, server persistence, real multiplayer/matchmaking/lobbies, friends/clubs/chat, moderation, authoritative results, tournaments, cross-device sync, accessibility/localization/performance and real-device QA. |

This is an additional product prototype and is not included in the 16-prototype arcade count above. Its Online & Club tab is a roadmap description only; it is not connected to online services. Local race results and virtual credits are not cash, cashback, redeemable rewards or verified competitive results. See `games/motorsport/README.md` and `docs/CASHUP-MOTORSPORT-WORLD-PRODUCT-SPEC-2026-12-27.md`.


## Main-catalogue production started — 2026-12-30

CASHUP Rally Frontier is the first active main-catalogue vertical-slice package at games/products/rally-frontier/. It contains an initial deterministic driving engine, responsive canvas presentation and keyboard/touch controls, with a small regression test file. It is not included in the 16 arcade prototype count above, is not yet integrated into the CASHUP Games navigation/cloud progress, and is not release-verified or counted as a complete main game. See its README and game.json for remaining gates.


## Latest catalogue milestone — 2026-12-30

This dated decision supersedes all earlier numeric targets in this register, including the 20,000 mini-game target and the previous 25M+ main-game wording:

- Main games: 30,000,000 distinct complete games, individually release-verified by 2027-01-07.
- Mini-games: 25,000 distinct complete mini-games, individually release-verified by 2027-01-07, in a separate catalogue excluded from the main total.
- Both catalogues have no fixed upper limit and remain continuously expandable beyond the milestone.
- Execution is parallel with all 33 CASHUP divisions, same 2027-01-07 deadline.
- Current counts remain 0 release-verified main games and 0 release-verified mini-games. Concepts and prototypes listed above are not production releases.

No title may be counted until its individual implementation, rights, accessibility, runtime/device QA, regression and release-approval evidence is recorded. The 25,000 mini target requires 5,000 additional concepts to be authored/indexed beyond the current 20,000; no filler records are permitted.

## Universal million-level progression rule — 2026-12-30

Every CASHUP game, including every mini-game, must be designed for at least 1,000,000 meaningful playable progression units per individual title, with continuous extensibility and a long-horizon experience intended to remain engaging for years. Genre-equivalent units (seasons, tournaments, missions, scenarios, contracts, mastery tiers, etc.) are acceptable where numbered levels do not fit the game.

This is a design/acceptance requirement, **not a statement that any currently listed prototype already contains or has verified millions of levels**. Record designed, generated, validated, playable, release-approved and live level counts separately. See `games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md`.

## Superseding progression target — 2026-12-30

The latest user decision raises the minimum from 1,000,000 to **30,000,000 meaningful playable progression units per individual game**, including mini-games. Progression must remain continuously expandable beyond the target. This is a per-title design and acceptance requirement, not evidence that any listed game already meets it. Maintain separate evidence-backed counts for designed, generated, validated, playable, release-approved and live content.

All CASHUP games must also follow the permanent evolution/update lifecycle in `ecosystem/CONTINUOUS_PRODUCT_EVOLUTION_STANDARD.md`.


## Superseding progression target — 2026-12-30 — 500 million

The latest user decision raises the minimum to **500,000,000 meaningful playable progression units per individual game**, including mini-games, for every genre and category. This supersedes the earlier one-million and 30-million targets per title. Progression must remain continuously expandable beyond the milestone. This target does not claim that any current game has implemented or verified the levels; maintain separate evidence-backed counts for designed, generated, validated, playable, release-approved and live content. See `games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md`.


## Current authoritative game inventory — 2027-01-01

This section supersedes earlier dated catalogue and progression targets in this register; the older entries above remain only as decision history. Current requirements are 90,000,000 distinct complete main games and 500,000 distinct complete mini-games in a separate catalogue, excluded from the main total. Every individual main game and mini-game must independently target 100,000,000,000 meaningful playable progression units or genre-equivalent challenges. All targets are milestones with no fixed upper ceiling; none is a completion claim.

Evidence-backed implementation snapshot: 20,000 indexed main-game concepts, 16 playable arcade prototypes, and zero release-verified main games; 20,000 indexed mini-game concepts, five standalone playable mini-game prototypes (Memory Grid, Reflex Arena, Number Sprint, Brick Orbit and Parcel Dash), and zero release-verified mini-games. CASHUP Motorsport World and CASHUP Rally Frontier remain separately documented prototypes/vertical slices and are not added to the 16 arcade prototype count. Concepts, design records, generated variants, prototypes and release-approved games must remain separate counters.

No game is complete or launch-ready until its own gameplay loop, content, controls, progression, save/load, accessibility, localization, rights, security/anti-cheat where applicable, automated and runtime regression, real-device QA and release approval are evidenced. The latest policy source is `games/catalog-policy.json`; the per-title progression source is `games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md`.

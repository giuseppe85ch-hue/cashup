# CASHUP Internal Game Factory

This factory supports CASHUP-owned game development. It does not purchase third-party game production, license external game IP, or turn procedural variations into separate products.

## Approved catalogue targets

- Main catalogue target: 25,000,000 individually distinct, complete CASHUP-owned games. Do not attribute an uncapped-growth rule to the founder without a direct source.
- Launch gate: at least 20,000,000 main games must be individually implemented, playable, tested and quality-approved before launch; the 25,000,000 complete-game target remains in force.
- Mini-games: All mini-games complete and tested in a separate section, never included in the main-game count; 6,500,000 remains the documented provisional numerical planning target pending direct primary-source confirmation.
- Current family taxonomy: 345 game families across 100 broad classification categories.
- Detailed discovery taxonomy: 1,000 indexed records, comprising 100 authored categories, 500 categories in the approved 600-category expansion plan, and 400 additional proposals. The 400 proposals are not approved or authored categories.
- Current main catalogue: 20,000 design concepts, not completed games.
- Current playable register: 16 arcade prototypes, not certified production releases (per `games/PLAYABLE_GAMES.md`); release-verified main games: 0.
- Current mini-game catalogue: 20,000 concepts; current standalone playable implementation count is 4 (Memory Grid, Reflex Arena, Number Sprint, Brick Orbit), not certified production releases; release-verified mini-games: 0. The approved launch target remains 6,500,000 complete mini-games.

## Taxonomy layers

The 100 broad family-taxonomy categories classify game families. The detailed catalogue index contains 1,000 records: 100 authored categories, 500 planned categories in the approved 600-category plan, and 400 proposed expansion entries. The older `games/catalog-350-categories-plan.json` remains a historical planning snapshot for the 600-category target; it does not override the live index or turn proposed records into approved categories.

## Create an internal game package

From the repository root:

```bash
npm run game:scaffold -- --family logic-grid --id cashup-example-puzzle --title "CASHUP Example Puzzle"
```

The command creates `games/products/<id>/game.json`, `README.md`, and `src/index.js`. It links the package to an approved family, carries its mechanics/modes/input model forward, and starts in `design` status. It explicitly sets `playable=false` and `productionReady=false`; a scaffold never counts as a complete main-catalog game.

## Mandatory completion gates

A package can only be promoted after its own implementation and evidence exist for:

1. Original gameplay loop, rules, controls, win/loss states and progression.
2. Complete original CASHUP-owned content and art/audio rights.
3. Save/load, offline behavior and recovery from interrupted sessions.
4. Accessibility, localization, age suitability and device layouts.
5. Multiplayer integrity and server-side anti-cheat where relevant.
6. Privacy, security, moderation and abuse controls where relevant.
7. Automated tests, regression tests and real-device QA.
8. Release review, versioning, support and rollback plan.

Do not set `playable` or `productionReady` to true merely because a scaffold, concept, seed, reskin, map rotation, difficulty preset or procedural variant exists.

## Batch production

Use a family-based queue, not a bulk generator that invents titles. Each game is a separate owned product with a design owner, acceptance criteria, implementation, assets, test evidence and release approval. A batch may be automated for scaffolding, linting and test orchestration; gameplay, content quality and release approval remain individual gates.

## Validation

```bash
npm run test:game-factory
npm run test:arcade-expansion
node scripts/validate-game-catalog-policy.cjs
```

The checks validate factory behavior and catalogue integrity. They do not certify every game as production-ready.

## Machines & Mobility production line

The approved CASHUP Machines & Mobility World is indexed in `games/machines-mobility-catalog.json` and documented in `docs/CASHUP-MACHINES-MOBILITY-WORLD.md`. It currently contains 16 divisions and 326 distinct concepts across automotive, aviation, helicopters, marine craft, motorcycles, agriculture, snow/ice, heavy transport, railways, industrial/construction machines, karting/micromobility, off-road vehicles, emergency fleets, robotics, space exploration and alternative flight. All entries remain `idea-backlog` / `not-implemented`; none count as playable games. Run `npm run test:machines-mobility` to validate IDs, division counts, original-IP safeguards and implementation-state accuracy.


## Universal customization, calibration and test benches

Every suitable game and sector must reference `games/universal-customization-calibration-policy.json`. Provide meaningful user control over appearance, components, setup, tuning, controls, accessibility and workflows as applicable; save named variants; preview and compare; run diagnostics, sandbox simulations and relevant test scenarios; undo and restore. Apply sector-specific compatibility and safety rules. Creative modes may permit broad experimentation, while ranked competition must validate declared classes/configurations and remain no-pay-to-win. Physical-world changes are not instructions or authorization to perform hazardous work; qualified installation and jurisdictional compliance remain mandatory.

Each generated game package must declare its customization profile, adjustable parameters, valid ranges/units, compatible components, preview/test environments, persistence/versioning, comparison/rollback behavior, accessibility options and competition restrictions. A cosmetic-only reskin does not satisfy meaningful customization where the product calls for functional configuration.


## Append-only correction — 2026-12-26 (supersedes stale targets above)

The quantitative bullets in the original "Approved catalogue targets" section above are retained as historical text only and are **not the active policy**. They conflict with the later direct-user decision record and must not be used for planning, counting, launch gates or release decisions.

The active source of truth is, in order:
1. `docs/CASHUP-GAMES-DECISIONS-2026-12-24.md` for the recovered direct-user decisions and provenance.
2. `games/catalog-policy.json` for machine-readable current targets and implementation counts.
3. `games/catalog-index.json` and `games/PLAYABLE_GAMES.md` for current indexed inventory and prototype evidence.

Active requirements:
- Main catalogue: **more than 25,000,000 distinct complete games**; the exact final total and upper ceiling are unspecified. Do not state 25,000,000 as the final target and do not invent an uncapped-growth requirement.
- Main launch: no numeric launch count has been recovered from the user. Every title actually included in launch scope must individually pass the complete-game and QA gates below.
- Mini-games: **20,000 distinct mini-games** in a separate section, excluded from the main catalogue total. The launch requirement is 20,000 complete and QA-approved mini-games.
- The 6,500,000 mini-game target and 20,000,000 main-game launch gate in the historical bullets above are retired assistant-generated values, not approved user decisions.
- Current inventory remains 20,000 main concepts, 16 playable main prototypes, 20,000 mini-game concepts, four playable mini-game prototypes, and zero release-verified games in either catalogue, as recorded in the source-of-truth documents. Never count concepts or prototypes as release-ready games.

This correction is append-only: the earlier wording is preserved for audit history, but the explicit supersession above governs all future work.


## Append-only decision — production starts immediately (2026-12-30)

The user's 2026-12-30 decision supersedes any earlier pause on catalogue expansion. CASHUP-owned main games and mini-games must enter actual production immediately and in parallel with the other divisions. This authorizes internal production work, not external spend, third-party game purchases, paid contractors, release approval or relaxed QA. Keep the main-game target (>25,000,000 distinct complete games) and separate mini-game target (20,000) unchanged. Count each title only after its individual acceptance gates pass. First active vertical-slice package: games/products/rally-frontier/ (CASHUP Rally Frontier, in development; not yet counted or release-approved).



## Immediate production batch addendum — 2026-12-30

The user's instruction on 2026-12-30 authorizes real main-game and mini-game production immediately, in parallel with all 33 CASHUP divisions. This supersedes older statements above that further mini-game development is paused. Active quantitative source of truth is `games/catalog-policy.json`: more than 25,000,000 distinct complete main games, with no fixed upper ceiling; 20,000 distinct mini-games in a separate catalogue. Four existing mini-games remain the initial launch candidates; additional games may be developed now in separate production batches without silently changing that initial launch gate. Current mini-game prototype register: five (Memory Grid, Reflex Arena, Number Sprint, Brick Orbit, Parcel Dash); zero release-verified. Parcel Dash is documented at `games/mini-games/parcel-dash.html`. The original numeric launch gate for main games remains zero; no count of concepts or procedural variants is a completed game. The stale 6,500,000 mini-game text above is historical and not an active target.


## Active milestone supersession — 2026-12-30 (latest user decision)

The quantitative targets in earlier sections and the 2026-12-26/earlier 2026-12-30 corrections above are historical. The latest direct user decision sets the active milestones:

- Main catalogue: **30,000,000 distinct complete, release-verified games by 2027-01-07**.
- Separate mini-game catalogue: **25,000 distinct complete, release-verified mini-games by 2027-01-07**, excluded from the main total.
- Both catalogues are **continuously expandable with no fixed upper limit**. These numbers are milestones, not caps.
- Production and QA proceed in parallel with all 33 CASHUP divisions; shared deadline remains 2027-01-07.
- Current evidence: 20,000 main concepts, 16 main prototypes, 0 verified main games; 20,000 mini concepts, 5 documented mini prototypes, 0 verified mini-games. 5,000 additional mini concepts are not yet indexed. Do not invent placeholders or promote concepts/prototypes to completed games.
- Procedural configurations, reskins, cosmetic variations and generated variants never count as distinct complete games.

Machine-readable authority: `games/catalog-policy.json`, `games/catalog-index.json`, `games/mini-games/catalog.json`; execution deadline: `ecosystem/33-division-execution-board-2027-01-31.json`.

## Append-only universal progression requirement — 2026-12-30

The user's explicit 2026-12-30 instruction establishes a mandatory rule for **every CASHUP game, including mini-games**: each individual title must support millions of meaningful, playable progression levels (minimum design target: 1,000,000 level-equivalent units per game) and long-horizon play over years. This is not a pooled catalogue count and is independent of the 30,000,000 main-game / 25,000 mini-game catalogue milestones.

A level-equivalent must be a real playable objective appropriate to the genre. Sports, board/card, sandbox, management, simulation, creative and educational titles may use seasons, tournaments, scenarios, contracts, expeditions, mastery tiers or learning challenges rather than forced numbered stages. Generated content counts only after solvability, fairness, difficulty, duplication, runtime and regression validation. Seeds, theoretical combinations, cosmetic changes, number increments and unplayable records do not count.

Every game package must document its progression model, per-title target, ID/versioning, generation or authoring pipeline, anti-duplication, difficulty/pacing, milestones, persistence, accessibility, localization, QA evidence and long-term operations. Keep designed/generated/validated/playable/release-approved/live counts separate. A target declaration is not proof of implementation. Full requirements: `games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md`.

## Addendum 2026-12-30 — 30 million progression units per game

The user's latest instruction supersedes the earlier one-million baseline: **every individual CASHUP game, including every mini-game, must target at least 30,000,000 meaningful playable progression units**, with continuous expansion beyond that milestone and no fixed final level. This is not a pooled catalogue count. The canonical acceptance rules and evidence requirements are in `games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md`.

## Addendum 2026-12-30 — permanent product evolution

Every game and every other CASHUP product must be maintained through recurring feature/content development, fixes, security and compatibility work, accessibility, performance and reliability improvements. Apply the ecosystem-wide lifecycle and governance cadence in `ecosystem/CONTINUOUS_PRODUCT_EVOLUTION_STANDARD.md`: continuous monitoring where available, weekly backlog review, monthly release-readiness review, quarterly product-health review and urgent out-of-cycle critical fixes. Production releases remain gated by tests, risk review and explicit approvals.


## Superseding decision — 500 million progression units per game — 2026-12-30

The user's latest decision supersedes both previous per-title targets: **every individual CASHUP game, including each mini-game, must target at least 500,000,000 meaningful playable progression units**, with continuous expansion beyond that milestone and no fixed final level. This is separate from the catalogue counts of 30,000,000 main games and 25,000 mini-games. The 500-million target is not evidence of implementation; all level counts remain evidence-based and separately tracked. Canonical rules: `games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md`.

## Latest superseding decision — 45 million main games, 60,000 mini-games and 2 billion progression units — 2026-12-30

This addendum supersedes every earlier active numerical target in this document; older values above remain only as historical audit text.

- Main catalogue: **45,000,000 distinct, complete, CASHUP-owned, release-verified games by 2027-01-07**.
- Separate mini-game catalogue: **60,000 distinct, complete, CASHUP-owned, release-verified mini-games by 2027-01-07**; excluded from the main total.
- Every individual main game and every individual mini-game: **at least 2,000,000,000 meaningful, genuinely playable progression levels or genre-equivalent units**, continuously expandable beyond that minimum.
- Both catalogues remain expandable without a fixed upper limit.
- Each title must independently pass its own gameplay, content/IP, assets, save/load, accessibility, localization, device QA, security/anti-cheat, regression and release-approval gates.
- Existing evidence remains unchanged unless supported by a fresh inventory: main 20,000 concepts, 16 prototypes, 0 release-verified; mini 20,000 concepts, 5 prototypes documented, 0 release-verified.
- The target is a user requirement, not evidence of feasibility or completion. Never convert concepts, prototypes, generated variants or scaffolds into complete-game counts.
- Canonical machine-readable sources: games/catalog-policy.json, games/catalog-index.json and games/mini-games/catalog.json. Per-title progression standard: games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md.


## Latest superseding decision — 90 million main games, 500,000 mini-games and 100 billion progression units — 2027-01-01

This addendum records the latest user-approved quantitative baseline and supersedes every earlier numerical target in this file, including the 45M/60K/2B addendum above. Historical text is retained for audit chronology only.

- Main catalogue: **90,000,000 distinct, complete, CASHUP-owned main games** as the current milestone; no fixed upper ceiling.
- Separate mini-game catalogue: **500,000 distinct, complete, CASHUP-owned mini-games**, excluded from the main-game count; no fixed upper ceiling.
- Per-title progression: **100,000,000,000 meaningful, genuinely playable progression levels or genre-equivalent units for every individual main game and every individual mini-game**. This is a per-title requirement, not a pooled catalogue total and not a ceiling.
- The 2027-01-07 milestone remains the date recorded by the current policy. It is an objective, not a feasibility guarantee or evidence of completion.
- Existing inventory evidence remains unchanged unless a fresh, reproducible inventory proves otherwise: 20,000 indexed main concepts / 16 playable main prototypes / 0 release-verified main games; 20,000 indexed mini concepts / 5 documented playable mini prototypes / 0 release-verified mini-games.
- No concepts, scaffolds, procedural seeds, reskins, cosmetic variants, unvalidated generated content or index records count as complete games or playable progression units.
- The approved taxonomy baseline remains 345 families and 600 planned categories (100 defined + 500 planned); proposals remain separate and unapproved until explicitly promoted.
- Canonical machine-readable policy: `games/catalog-policy.json`; supporting inventory: `games/catalog-index.json` and `games/mini-games/catalog.json`.
- Each title must independently pass its complete gameplay, content/IP, save/load, accessibility, localization, device QA, security/anti-cheat, regression and release-approval gates. Targets are requirements, not proof of feasibility or implementation.

# CASHUP Internal Game Factory

This factory supports CASHUP-owned game development. It does not purchase third-party game production, license external game IP, or turn procedural variations into separate products.

## Approved catalogue targets

- Main catalogue requirement: **more than 25,000,000 distinct, complete, original CASHUP-owned games** (minimum 25,000,001). No fixed upper ceiling or exact final total was specified. Procedural seeds, reskins, difficulty changes, map rotations and cosmetic variants never count as separate games.
- Launch gate: no numerical minimum launch count has been approved. Every title included in the actual launch scope must be individually implemented, playable, tested, quality-approved and release-authorized. The overall main-catalogue requirement remains greater than 25,000,000 complete games.
- Mini-games: **20,000 distinct mini-games**, in a separate section and excluded from the main-game total. All 20,000 must be complete, playable, tested and approved for the mini-game launch scope. The previously recorded 6,500,000 figure was not an approved user target and is superseded.
- Current family taxonomy: 345 game families across 100 broad classification categories.
- Detailed discovery taxonomy: 1,000 indexed records, comprising 100 authored categories, 500 categories in the approved 600-category expansion plan, and 400 additional proposals. The 400 proposals are not approved or authored categories.
- Current main catalogue: 20,000 indexed design concepts, not completed games.
- Current playable register: 16 arcade playable prototypes, not certified production releases (per `games/PLAYABLE_GAMES.md`); release-verified main games: 0.
- Current mini-game catalogue: 20,000 indexed concepts; 4 standalone playable prototypes (Memory Grid, Reflex Arena, Number Sprint, Brick Orbit); 0 release-verified mini-games. Concepts and prototypes do not satisfy the 20,000 complete-mini-game requirement.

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

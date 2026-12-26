# CASHUP Games — Wave 01 implementation record

Date: 26 December 2026
Branch: `feat/cashup-mini-games-wave-01-2026-12-26`

## Delivered in this wave
Three new standalone playable mini-game prototypes were added:
- Word Forge — Italian word-unscramble time attack, progressive vocabulary, timer, error limit, optional score-cost hint, local best.
- Parking Puzzle — 6×6 vehicle-sliding puzzle with three authored levels, collision/bounds checks, keyboard and touch controls, move counter and local best.
- Pocket Pétanque — precision sports simulation with drag throws, three balls per turn, three turns, distance scoring and local best.

The existing Memory Grid, Reflex Arena, Number Sprint and Brick Orbit remain intact. The prototype inventory is therefore seven; the target remains 20,000 distinct mini-games, separate from the main catalog.

## Automated checks wired into the project
- `npm run test:word-forge`
- `npm run test:parking-puzzle`
- `npm run test:pocket-petanque`
- All three were added to `npm run test:game-catalog`.
- The deterministic non-playable design index and its boundary test were corrected from the obsolete 6,500,000 assistant-generated figure to 20,000. Generated design variants remain explicitly non-playable and never count as completed games.

## Status boundaries
- Seven standalone playable prototypes are listed; this is not seven release-approved games.
- Release-verified mini-games remain 0 pending browser runtime, real-device, accessibility, localization, save/recovery, regression and release review.
- 20,000 concepts remain in the indexed catalog; concepts and scaffolds are not counted as games.
- Main-game target remains more than 25,000,000 distinct complete CASHUP-owned games. No launch-count shortcut is introduced.
- No external IP, purchase, license, provider, payment, deploy or live database change was made.

## Next batch
Continue by implementing more distinct game loops from different families (word, spatial logic, sports, precision, animal care, board/card and arcade), then move each prototype through browser/device QA and release gates. Parallelize independent standalone game files and tests; keep shared catalog, scoring, identity, persistence and server contracts under a single coordinated change.

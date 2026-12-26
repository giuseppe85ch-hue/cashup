# CASHUP Main Games — Wave 01: Circuit Sprint

Date: 26 December 2026
Branch: `feat/cashup-main-game-circuit-sprint-wave-01-2026-12-26`

## Implementation
Added `games/main-games/circuit-sprint.html`, an original top-down arcade rally prototype with:
- Three original circuit configurations: Forest Loop, Desert Rally and Coast Sprint.
- Three-lap race against an AI rival.
- Acceleration, braking, steering, nitro charges and off-road speed penalty.
- Keyboard (arrows/WASD/space) and touch controls.
- Pause/resume, automatic pause when the document becomes inactive, and local best-time persistence.
- Link from the CASHUP GAMES main-game hub.

## Verification
- Added `scripts/test-circuit-sprint.cjs` to check the main gameplay contracts, hub link and JavaScript syntax with `vm.Script`.
- Added `npm run test:circuit-sprint` to the game-catalog suite.
- This is a playable prototype, not a release-approved full game. Browser runtime, real-device handling, physics balance, AI fairness, accessibility, localization, save/recovery, performance and release review remain open.
- Main prototype inventory updated from 16 to 17; release-verified main games remain 0. The main catalogue target remains more than 25,000,000 complete distinct CASHUP-owned games.
- Mini-games remain a separate 20,000-title target and are not included in the main-game count.

No third-party IP, purchases, provider activations, live DB changes, merge or deployment were performed.

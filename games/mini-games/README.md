# CASHUP Mini-Games

## Reflex Arena

- File: `reflex-arena.html`
- Type: original reaction / reflex mini-game
- Play loop: 10 rounds, randomized target delay and position, tap/click or keyboard, reaction-time scoring, early-tap penalty, local best score.
- Accessibility: semantic controls, live status announcement, keyboard support, responsive viewport.
- Persistence: best score stored locally in the browser; no account or network dependency.
- Verification: static source checks are wired into `npm run test:game-catalog` via `test:reflex-arena`. The checks have been added but have not yet been executed in a Node runtime or GitHub Actions.

This is one implemented playable mini-game. Procedural catalog entries and design variants elsewhere in this repository are not counted as completed games.

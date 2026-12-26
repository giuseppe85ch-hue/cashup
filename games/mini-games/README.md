# CASHUP Mini-Games

## Current standalone playable register

Seven standalone mini-games currently have gameplay implementations: Memory Grid, Reflex Arena, Number Sprint, Brick Orbit, Word Forge, Parking Puzzle and Pocket Pétanque. They are not certified production releases; runtime, device, accessibility and regression gates must pass before release.

## Memory Grid

- File: `memory-grid.html`
- Type: original sequence-memory game on a 5×5 grid.
- Play loop: observe a growing random sequence, repeat it in order, gain levels and points, three errors end the session.
- Controls: 25 semantic buttons, touch-friendly input.
- Persistence: best score stored locally; no account or network dependency.
- Verification: static source checks are wired into the game catalog test; real-device and runtime QA remain required.


## Reflex Arena

- File: `reflex-arena.html`
- Type: original reaction / reflex mini-game
- Play loop: 10 rounds, randomized target delay and position, tap/click or keyboard, reaction-time scoring, early-tap penalty, local best score.
- Accessibility: semantic controls, live status announcement, keyboard support, responsive viewport.
- Persistence: best score stored locally in the browser; no account or network dependency.
- Verification: static source checks are wired into `npm run test:game-catalog` via `test:reflex-arena`. The checks have been added but have not yet been executed in a Node runtime or GitHub Actions.

This is one implemented playable mini-game. Procedural catalog entries and design variants elsewhere in this repository are not counted as completed games.

## Number Sprint

- File: `number-sprint.html`
- Type: original arithmetic / time-attack mini-game
- Play loop: 60-second rounds, randomized addition/subtraction/multiplication, rising difficulty, three-error limit, score and local best.
- Accessibility: labeled numeric input, live question and status announcements, mobile numeric keyboard.
- Persistence: best score stored locally; no account or network dependency.
- Verification: static source checks are wired into `npm run test:game-catalog`; execution in Node or GitHub Actions is still pending.

## Verification boundary

The listed prototypes have implemented standalone gameplay. Do not mark them as release-approved until runtime, device, accessibility and regression tests pass. Generated catalog variants remain excluded from completed-game counts.

## Brick Orbit

- File: `brick-orbit.html`
- Type: original brick-breaker arcade game.
- Play loop: paddle and ball physics, destructible bricks, multiple levels, increasing speed, three lives, pause/resume and restart.
- Controls: pointer/touch and keyboard arrows.
- Persistence: best score stored locally; no account or network dependency.
- Verification: static checks are wired into `npm run test:game-catalog`; execution in Node or GitHub Actions remains to be confirmed.



## Wave 01 — new playable prototypes (26/12/2026)

### Word Forge
- File: `word-forge.html`; Italian word-unscramble time attack, 90 seconds, progressive vocabulary, three-error limit, optional hint with score cost, persistent local best.
- Controls: keyboard input, touch-friendly form, live status announcements.
- Verification: `npm run test:word-forge` static gameplay checks; browser/device QA remains pending.

### Parking Puzzle
- File: `parking-puzzle.html`; original 6×6 traffic-sliding puzzle with three authored levels, collision/bounds checks, selected vehicle, keyboard and touch controls, move counter and local progress record.
- Verification: `npm run test:parking-puzzle` static gameplay checks; solvability, browser/device and accessibility QA remain pending.

### Pocket Pétanque
- File: `pocket-petanque.html`; original precision-sport simulation with draggable throws, three balls per turn, three turns, distance-based scoring and local record.
- Controls: pointer/touch drag; live status and responsive canvas.
- Verification: `npm run test:pocket-petanque` static gameplay checks; physics tuning and browser/device QA remain pending.

These three titles raise the standalone playable-prototype inventory from four to seven. They are original first-wave implementations, not release-approved games. No prototype is counted as a complete release until browser runtime, device, accessibility, localization, save/recovery, regression and release review gates pass.

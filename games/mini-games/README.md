# CASHUP Mini-Games

## Current standalone playable register

Four standalone mini-games currently have gameplay implementations: Memory Grid, Reflex Arena, Number Sprint and Brick Orbit. They are not certified production releases; runtime, device, accessibility and regression gates must pass before release.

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

The two mini-games above have implemented standalone gameplay. Do not mark them as release-approved until runtime, device, accessibility and regression tests pass. Generated catalog variants remain excluded from completed-game counts.

## Brick Orbit

- File: `brick-orbit.html`
- Type: original brick-breaker arcade game.
- Play loop: paddle and ball physics, destructible bricks, multiple levels, increasing speed, three lives, pause/resume and restart.
- Controls: pointer/touch and keyboard arrows.
- Persistence: best score stored locally; no account or network dependency.
- Verification: static checks are wired into `npm run test:game-catalog`; execution in Node or GitHub Actions remains to be confirmed.


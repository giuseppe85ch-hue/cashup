# CASHUP Motorsport World

Status: first local playable prototype / not release-approved.

## Current implementation

- 61 original fictional vehicle entries spanning car racing, 4x4, drift, rallycross, rally raid, formula, endurance, oval, hill climb, kart, motorcycles, motocross, enduro, truck racing, tractor pull, construction machinery, offshore, sailing and snowmobile categories.
- Search and category filtering across all 61 catalog entries; catalog inclusion does not imply a discipline-specific driving runtime.
- Vehicle selection and persistent local collection state.
- Five tuning upgrade tracks with virtual-only credits and a reset/refund action.
- Local drag timing exercise with four gear-change windows and local virtual rewards.
- Separate three-lap Circuit Sprint with a reusable 2D driving engine, one local bot rival, keyboard/touch controls, acceleration, braking, steering, off-track slowdown, pause/reset and local best-lap storage.
- Mobile-responsive single-page experience.
- Entry point: `/games/motorsport/`; mounted from `games/index.html`.

## Explicitly not implemented

- Real online multiplayer, matchmaking, presence, public/private lobbies or synchronized races.
- Friends, invitations, clubs, crews, chat, user-generated content or moderation.
- Server-authoritative results, online leaderboards, tournaments, seasons or cross-device garage sync.
- 3D vehicle assets, production physics, licensed manufacturers/tracks/audio or a full set of racing disciplines.
- Production anti-cheat, telemetry, account-linked purchases or cash/cashback rewards.

The Online & Club tab describes planned modules and is intentionally labelled as not connected. Do not present these features as available until backend services, user flows, moderation, tests and operations are implemented.

## Local test checklist

1. Open `/games/motorsport/` on mobile and desktop.
2. Search and filter all 61 vehicle entries and verify each newly added discipline.
3. Select different vehicles and verify selected state and stats.
4. Purchase tuning upgrades, check virtual balance, refresh and verify persistence.
5. Reset tuning and verify refund and persistence.
6. Start the Drag Lab, attempt good and bad shifts, finish and restart.
7. Verify the page does not claim that local results are online results.
8. Test storage unavailable/private browsing behavior and narrow mobile layouts.

## Release status

Prototype only. No runtime, automated, accessibility, localization, device, performance or release QA is claimed by this file. The CASHUP initial launch gate remains governed by the latest direct-user decision record; this prototype does not replace the four existing mini-game launch candidates.


## Circuit Sprint — second playable local mode

- Separate page: `/games/motorsport/circuit.html`, linked from the Motorsport World navigation.
- Reusable 2D driving simulation engine: `driving-engine.js`.
- Top-down closed circuit, three-lap race, one locally simulated rival, acceleration/braking/steering, off-track slowdown, pause/reset and best-lap storage.
- Keyboard: WASD or arrow keys. Touch: on-screen press-and-hold controls.
- The rival is a local bot, not an online player. Results and records are local and unverified; they do not feed a server leaderboard or reward wallet.
- Automated engine checks: `npm run test:motorsport-world` (includes the structure test and physics-engine checks).

This mode is still a prototype. It does not yet provide production vehicle physics, collision modelling, track editor, weather, pit strategy, telemetry, online multiplayer or device QA.


## Social / clubs backend — design gate
La specifica `../../docs/CASHUP-MOTORSPORT-SOCIAL-MEMBERSHIP-SCHEMA-V1.md` e il contratto `../../supabase/contracts/motorsport-social-v1.json` definiscono il futuro schema per profili, blocchi, amicizie, club, membri e inviti. Sono **design-only**: nessun account sociale, invito, chat o club online è attualmente collegato. La suite automatica `npm run test:motorsport-social-contract` verifica il contratto, non l'RLS live.

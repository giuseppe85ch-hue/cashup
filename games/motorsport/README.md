# CASHUP Motorsport World

Status: first local playable prototype / not release-approved.

## Current implementation

- 24 original fictional vehicle entries across Street, JDM-inspired, Muscle, Classic, GT, Super, Electric, Rally, Off-road and Drag families.
- Search and category filtering in the garage.
- Vehicle selection and persistent local collection state.
- Five tuning upgrade tracks with virtual-only credits and a reset/refund action.
- Local drag timing exercise with four gear-change windows and local virtual rewards.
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
2. Search and filter all 24 vehicle entries.
3. Select different vehicles and verify selected state and stats.
4. Purchase tuning upgrades, check virtual balance, refresh and verify persistence.
5. Reset tuning and verify refund and persistence.
6. Start the Drag Lab, attempt good and bad shifts, finish and restart.
7. Verify the page does not claim that local results are online results.
8. Test storage unavailable/private browsing behavior and narrow mobile layouts.

## Release status

Prototype only. No runtime, automated, accessibility, localization, device, performance or release QA is claimed by this file. The CASHUP initial launch gate remains governed by the latest direct-user decision record; this prototype does not replace the four existing mini-game launch candidates.

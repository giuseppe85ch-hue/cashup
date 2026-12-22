# CASHUP Machines & Mobility World

Status: founder-approved permanent product direction; this document and its catalogue are a concept backlog, not implemented games.

## Scope

The division covers 16 families:

1. Automotive & Motorsport
2. Aircraft & Aviation
3. Helicopter & Rescue
4. Marine & Powerboat
5. Motorcycles & Two Wheels
6. Agriculture & Tractors
7. Snow & Ice Machines
8. Trucks & Heavy Transport
9. Railways & Locomotives
10. Construction & Industrial Machines
11. Karting & Micromobility
12. Offroad & Special Vehicles
13. Emergency & Rescue Vehicles
14. Robotics & Autonomous Machines
15. Space & Exploration Vehicles
16. Alternative Flight & Ballooning

The approved concept catalogue contains 253 distinct initial concepts. It is an open backlog, not a fixed ceiling. Further disciplines, vehicle types, occupations, historical periods, technologies and game formats may be added after discovery and deduplication.

## Reusable game-design lenses

A vehicle or machine family can support multiple genuinely distinct products:

- discovery, acquisition and salvage;
- diagnosis, repair and restoration;
- mechanical or systems engineering;
- design, prototyping and manufacturing;
- customization, setup and performance testing;
- piloting, driving or operating careers;
- sport, racing, time trials and judged competitions;
- logistics, fleet, company, port, airport or factory management;
- collection, museums, auctions and historical preservation;
- exploration, rescue, environmental work and cooperative missions;
- creator tools, track/course design and community challenges.

Not every lens is appropriate to every discipline. Each title must have a distinct player promise and gameplay loop; simple reskins, procedural seeds, difficulty presets and map rotations do not count as separate games.

## Production record required for each title

Before a concept enters production, create an individual package using the internal game factory. Record:
- target audience and age suitability;
- core player fantasy and unique gameplay loop;
- platform/input plan and accessibility;
- content scope, progression and replayability;
- offline, save/recovery and multiplayer requirements;
- privacy, security, moderation and anti-cheat requirements;
- original art/audio/code ownership and any required rights clearance;
- monetization hypothesis, unit economics and user-protection rules;
- test plan, device matrix, performance budget and release gates.

## IP and inspiration rules

CASHUP may learn from broad genres, real-world disciplines and publicly observable product patterns. Do not copy another programme's episodes, scripts, branding, set pieces, game code, assets, protected vehicle liveries, proprietary data or trade secrets. Use original fictional vehicle designs by default. Real brands, logos, exact protected designs, licensed tracks, events and likenesses require appropriate rights clearance.

## Commercial guardrails

Advertising, sponsorships, affiliate offers, optional cosmetics, expansions and B2B partnerships are hypotheses only. This catalogue does not activate providers, tracking, paid services, campaigns, contracts, budgets, payments or cash prizes. Partner-funded rewards, if ever introduced, require partner funding, legal review, anti-fraud and explicit operational approval. No pay-to-win advantages in skill-based competitions.

## Current implementation truth

- 16 divisions and 253 concepts are indexed in `games/machines-mobility-catalog.json`.
- Every record is marked `idea-backlog` / `not-implemented`.
- No game in this catalogue is represented as playable, production-ready, licensed or launched.
- The existing 15 arcade prototypes remain a separate set and are not automotive or machine simulators.
- The catalogue does not change the main-game or mini-game launch targets and does not count concepts as completed games.

## Validation

Run:

```bash
npm run test:machines-mobility
```

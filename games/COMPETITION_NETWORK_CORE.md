# CASHUP Competition Network — local domain engine

## Implemented component

games/competition-network-core.js is a deterministic, dependency-free domain module. It is intentionally separate from UI, network, storage and authentication. It provides pure state transformations so that a trusted backend can later reuse the contract and enforce it authoritatively.

### Lifecycle

draft → published → registration-open → roster-lock → check-in → live-or-challenge-window → results-pending-validation → finalized → appeal-window → archived

Transitions cannot be skipped. The module checks publication fields, minimum roster size, schedule boundaries, a 30-minute pre-start check-in window, minimum checked-in participants, review completion and appeal deadline before archive.

### Implemented operations

- createEvent(input, actor, at): creates a draft with timezone-aware ISO timestamps, capacity, age/region eligibility, rules, scoring and tie-breakers.
- transition(event, nextState, actor, at): returns a new event snapshot and audit entry; does not mutate the input.
- registerParticipant(event, input, at): checks registration window, consent flag, age range, region, duplicates and capacity.
- checkInParticipant(event, participantId, at): accepts only locked-roster participants during the pre-start window.
- submitResult(event, input, at): accepts one non-negative finite score per checked-in participant; idempotency keys reject payload reuse.
- reviewResult(event, input, actor, at): permits moderator/administrator decisions in the domain contract, requires rejection reasons and prohibits self-review.
- openAppeal(event, input, actor, at): records one owner-submitted appeal per result inside the appeal window.
- resolveAppeal(event, input, actor, at): a different moderator/administrator upholds or overturns an appeal from the original result reviewer; overturning reverses the result decision and recomputes the leaderboard.

Leaderboard ordering uses the configured higher/lower score direction and the explicitly supported tie-breakers earliest-valid-submission and participant-id-ascending.

## Safety and money boundaries

The engine rejects paid entry, cash prizes and redeemable rewards unless separately redesigned and approved. No payment, reward, sponsor or prize-pool functionality is implemented. No pay-to-win mechanic is introduced.

## Explicit non-claims

This is NOT a live tournament service. It has no database, API, authentication, server clock, anti-cheat evidence verification, team roster/scoring engine, matchmaking or production operations dashboard. Actor roles, ages, consent flags, region and scores are input data and are not trusted merely because this module accepts them. Production must verify identity, age/region, consent, permissions, time, result evidence and idempotency on a trusted server, with persistence, rate limits, privacy controls, moderation and security tests.

The component does not make the /competition route operational and does not authorize launch. All product/service activation gates in games/competition-network-policy.json remain in force.

## Regression

Run:

npm run test:competition-network-core
npm run test:competition-network

The regression covers lifecycle order, paid-entry/prize blocks, timezone validation, age/region/consent/capacity, roster lock, schedule windows, check-in, idempotent submissions, moderator permissions, self-review prevention, score ranking/tie-breaks, appeal deadlines, independent-moderator appeal resolution/overturn and leaderboard recomputation, and audit history.
# CASHUP Motorsport — Social & Club Data Contract v1

**Date:** 27 December 2026  
**Status:** design contract only; no migration or live database change  
**Repository:** `giuseppe85ch-hue/cashup`

## Objective

Define the first safe server-side foundation for player discovery, friendships, blocks, clubs, memberships and invitations. This is not a fake online mode and does not claim that any of these functions are live. The machine-readable source of truth is `supabase/contracts/motorsport-social-v1.json`.

## Existing database reuse

- Identity remains Supabase Auth; the player profile references the existing `public.profiles.id`. Do not create a second authentication/profile identity.
- Do not copy email, phone, legal identity, DOB, exact location or raw Auth metadata into public player records.
- Existing `public.profiles.display_name` remains the account display name. The motor profile may hold a distinct public racing handle/name and optional short bio.
- No current production schema objects are modified by this proposal.

## Entity scope

| Entity | Purpose | Important rules |
|---|---|---|
| `motor_player_profiles` | Racing handle and privacy settings | self-managed; public/friends/private visibility; discoverability switch |
| `motor_user_blocks` | Safety and user control | blocker-owned; block overrides every social surface |
| `motor_friend_requests` | Friend request lifecycle | one canonical pair; recipient accepts/declines; requester withdraws |
| `motor_clubs` | Team/club identity | owner-managed; public/private visibility; active/closed lifecycle |
| `motor_club_members` | Membership and roles | owner authority is anchored to club owner; clients cannot self-promote |
| `motor_club_invites` | Invitation lifecycle | inviter/owner and invitee visibility; expiry checked server-side |

Field lists, states and access rules are defined in the JSON contract.

## RLS and authorization model

1. Default deny. Exposed tables require RLS and narrowly scoped grants.
2. Every authenticated operation also needs an ownership, relationship or membership predicate.
3. UPDATE policies require both `USING` and `WITH CHECK`; immutable ownership identifiers cannot be reassigned.
4. Public profile lookup returns only deliberately public fields. Private/friends-only records are not discoverable by guessing UUIDs.
5. Blocks apply in both directions. A user must not be able to evade a block through a club invite, friend request, presence topic or message.
6. Club roles are not trusted from client payloads. Owner identity comes from the club record; admin/moderator grants need an audited trusted path.
7. No service-role/secret key in any web, Android or iOS bundle.
8. No client can create or edit authoritative race results, standings, tournament outcomes or rewards.

## Realtime and chat gates

Supabase Realtime authorization is based on RLS policies on `realtime.messages`, the topic and the caller JWT. Private-channel mode must be enabled in the project Realtime settings as well as in the client. Supabase locks down object DDL in the `realtime` schema; only carefully scoped RLS policy management on `realtime.messages` is supported. Presence is for slow-changing state, not per-frame vehicle movement.

For that reason this first contract does **not** create Realtime policies, public topics or chat. Persistent chat stays disabled until blocking, reporting, moderation queues, retention, appeals and age-appropriate defaults are implemented and tested.

## Delivery sequence

### Gate A — schema and RLS proof
- Reconcile repo migrations with live applied versions and resolve the existing `cashup_save_game_progress` repository/live discrepancy.
- Implement the six entities in a reviewed migration only after the canonical migration workflow is established.
- Test owner A, owner B, unrelated authenticated user and anonymous access. Include reverse-block and invite bypass attempts.
- Check constraints, unique pair handling, indexes, account deletion and retry-safe invite acceptance.

### Gate B — player and club APIs
- Profile creation/editing, handle availability, discovery, friend request/accept/remove, block/unblock.
- Club creation, invitations, membership, owner transfer/closure and moderation actions.
- Audit role changes and rate-limit all discovery and invite operations.

### Gate C — live coordination
- Private lobby topics only after membership-based Realtime RLS and private-channel project settings are verified.
- Presence only for lobby/club availability; Broadcast for low-frequency ready/invite/lifecycle events.
- Do not stream physics or trust client timing.

### Gate D — competitive runtime
- A separate authoritative race runtime validates sessions, vehicle builds, laps, penalties and results.
- Server-only result writes, immutable ruleset versioning, dispute evidence and anti-cheat checks.
- Chat, leaderboards, tournaments and rewards each require their own moderation, abuse, compliance and security gates.

## Cost and production controls

No Supabase branch was created; the previously quoted development branch rate was USD 0.01344/hour. No migration, policy, Edge Function, Realtime setting, paid server, external service, contract, payment or production deployment is authorized or executed by this design artifact.

## Current decision

The next safe coding step is a reviewed database migration and owner/non-owner RLS test suite. Until that is run against an isolated, cost-approved Postgres environment, the social/club backend must remain marked **not connected**. This document and JSON are design artifacts, not deployed functionality.

## Supabase references

- [Realtime Authorization](https://supabase.com/docs/guides/realtime/authorization)
- [Postgres Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase Changelog](https://supabase.com/changelog.md) — checked 27 December 2026; no breaking change in the reviewed entries alters this schema-only proposal. The 21 December `http` extension schema change is unrelated because this proposal does not install or use that extension.

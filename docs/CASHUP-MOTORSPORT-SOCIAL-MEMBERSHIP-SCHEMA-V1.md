# CASHUP Motorsport — Social & Club Data Contract v1

**Date:** 27 December 2026  
**Status:** design contract only; no migration or live database change  
**Repository:** `giuseppe85ch-hue/cashup`

## Objective

Define the safe first server-side foundation for player discovery, follow/friend relationships, blocks, clubs, memberships and invitations. Reuse the existing CASHUP social foundation already authored in the repository instead of creating parallel player/profile/friend systems. This is not a fake online mode and does not claim that any function is live.

Machine-readable source of truth: `supabase/contracts/motorsport-social-v1.json`.

## Important reuse discovery

The repository already contains a social foundation in `supabase/migrations/20261215030000_cashup_global_ecosystem_foundation.sql`:
- `cashup_social_profiles`: global handle and bio.
- `cashup_social_follows`: directed follow edges with pending/accepted/blocked states.
- `cashup_social_posts`: moderated posts.
- `cashup_social_reports`: user reports.

These migrations are **not applied to the live Supabase project** in the migration inventory checked on 27 December. The tables must therefore not be treated as available in production. Their existing policies also need a hardening review before deployment: in particular, the current `own follows manage FOR ALL` policy allows a user to write the status on their own outgoing relationship, so server-enforced transitions and reciprocal block handling are required.

**No duplicate** `motor_player_profiles`, `motor_friend_requests` or `motor_user_blocks` tables are proposed. Reuse the global social handle, represent friendship as mutual accepted follows, and represent a block as a directed blocked edge whose effect is enforced in both directions by all relevant queries and policies.

## Migration inventory discrepancy

The read-only comparison returned 17 migration files in this repository branch and 16 applied migrations in the live project, with **zero exact version/name matches**. The repository migrations start at 15 December 2026; the live migration inventory contains November and 14 December versions not present in this branch. This means the current repository migration directory is not a safe drop-in representation of live migration history. Do not deploy the directory wholesale or assume the live project matches this branch.

The missing `cashup_save_game_progress` RPC is explained by this discrepancy: the function exists in repository migration `20261222130000_cashup_atomic_game_progress.sql`, but that migration is not listed as applied in the live project. Reconcile the complete migration lineage before any hosted change.

## New Motorsport-specific entities

| Entity | Purpose | Important rules |
|---|---|---|
| `motor_clubs` | Team/club identity | owner-managed; public/private visibility; active/closed lifecycle |
| `motor_club_members` | Membership and roles | owner authority anchored to club owner; clients cannot self-promote |
| `motor_club_invites` | Invitations | inviter/owner and invitee visibility; expiry checked server-side |

The global social tables are reused as described above. Club activity can later reuse the moderated social-post foundation; no club feed is required for the first membership release.

## RLS and authorization model

1. Default deny. Exposed tables require RLS and narrowly scoped grants.
2. Every authenticated operation also needs an ownership, relationship or membership predicate.
3. Every UPDATE policy requires both `USING` and `WITH CHECK`; ownership identifiers and roles cannot be reassigned by clients.
4. Public profile lookup returns only deliberately public fields. Private profiles are not discoverable by guessing UUIDs.
5. Blocks apply in both directions and override profile discovery, follows, friend relationships, club invites, membership invitations, presence and messages.
6. Club roles are not trusted from client payloads. Owner identity comes from the club record; admin/moderator grants need an audited trusted path.
7. No service-role/secret key in any web, Android or iOS bundle.
8. No client can create or edit authoritative race results, standings, tournament outcomes or rewards.
9. Existing `cashup_social_*` broad policies must be reviewed and narrowed before the underlying migrations are deployed.

## Realtime and chat gates

Supabase Realtime authorization is based on RLS policies on `realtime.messages`, the topic and the caller JWT. Private-channel mode must be enabled in the project Realtime settings as well as in the client. Supabase locks down object DDL in the `realtime` schema; only carefully scoped RLS policy management on `realtime.messages` is supported. Presence is for slow-changing state, not per-frame vehicle movement.

For that reason this first contract does **not** create Realtime policies, public topics or chat. Persistent chat stays disabled until blocking, reporting, moderation queues, retention, appeals and age-appropriate defaults are implemented and tested.

## Delivery sequence

### Gate A — migration lineage and RLS proof
- Reconcile the 17 repository migration files against the 16 live applied versions; the current inventories have zero exact matches.
- Resolve the repository/live discrepancy for `cashup_save_game_progress`.
- Review/harden existing `cashup_social_*` policies and status transitions before reuse.
- Add the three Motorsport-specific club entities only after the canonical migration workflow is established.
- Test owner A, owner B, unrelated authenticated user and anonymous access. Include reverse-block and invite-bypass attempts.
- Check duplicate request handling, role escalation, invite expiry, account deletion and retry-safe acceptance.

### Gate B — player and club APIs
- Profile creation/editing, handle availability, discovery, follow request/accept/remove, mutual-friend calculation and block/unblock.
- Club creation, invitations, membership, owner transfer/closure and moderation actions.
- Audit role changes and rate-limit discovery and invite operations.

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

The next safe coding step is migration-lineage reconciliation and a reviewed RLS proof, not another parallel set of profile/friend tables. Until that is run against an isolated, cost-approved Postgres environment, the social/club backend must remain marked **not connected**. This document and JSON are design artifacts, not deployed functionality.

## Supabase references

- [Realtime Authorization](https://supabase.com/docs/guides/realtime/authorization)
- [Postgres Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase Changelog](https://supabase.com/changelog.md) — checked 27 December 2026; the reviewed breaking changes are unrelated to these schema-only contracts.


## Migration lineage correction — 27/12/2026
The repository currently has a shared social foundation in `20261215030000_cashup_global_ecosystem_foundation.sql`, but it is not in the live applied-migration list. Reuse its profile/follow/post/report domain rather than create parallel Motorsport profiles, friend requests or block tables. The current own-follows `FOR ALL` policy and status transitions require a security redesign before deployment. The Motorsport-specific additions are limited to clubs, memberships and invitations.

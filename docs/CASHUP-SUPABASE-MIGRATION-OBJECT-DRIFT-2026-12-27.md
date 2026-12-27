# CASHUP — migration object-drift matrix and social RLS hardening v2

**Date:** 27 December 2026  
**Project:** `fzcricigqqpzcujrenkf`  
**Method:** read-only comparison of every repository migration's authored objects with the current live public schema, function definitions, grants and selected foreign-key definitions.  
**Machine-readable artifacts:**  
- `docs/CASHUP-MIGRATION-OBJECT-DRIFT-2026-12-27.json`
- `supabase/contracts/cashup-social-hardening-v2.json`

## 1. What the migration inventory alone missed

The live history still reports 16 applied migrations and the repository branch has 17 files, with zero exact version/name matches. The Supabase migration inventory tool returns version/name metadata, not the original SQL bodies. Therefore this is an object-level drift audit, not a reconstruction of the original 16 migration scripts.

A concrete example is `20261215070000_cashup_reward_claims.sql`: its three RPCs are present in live `public`, their normalized logic matches the repository definitions, their supporting tables exist, and EXECUTE is granted to `authenticated` but not `anon` or `PUBLIC`. Yet the migration version is absent from the live history. This is a real object/history drift case; do not reapply it blindly.

The opposite case is `20261215040000_cashup_auth_account_deletion_history.sql`: the brain tables exist, but live FK definitions still use default `NO ACTION`; three attribution columns remain NOT NULL. The repository migration's intended nullable `ON DELETE SET NULL` behavior is not present.

## 2. Object-level migration status

| Repository migration | Live evidence | Assessment |
|---|---|---|
| 20261215030000 global ecosystem | Its 22 authored public tables, including all four social tables, are absent | Not present live |
| 20261215030100 registry seed | Prerequisite registry table absent | Blocked |
| 20261215040000 account deletion history | Six inspected FKs remain NO ACTION; three columns remain NOT NULL | Not applied |
| 20261215050000 full domain registry | Registry prerequisite absent | Not present |
| 20261215051000 84-module registry | Registry prerequisite absent | Blocked |
| 20261215060000 unified module records | Table, trigger function and indexes absent | Not present |
| 20261215070000 reward claims | Three RPCs and supporting tables present; normalized function logic/grants match | Objects present, history missing |
| 20261220180000 financial core | Seven authored financial tables absent | Not present |
| 20261220210000 trust reports | Both report tables and RPCs absent | Not present |
| 20261221020000 commerce core | Seller/listing/deal/auction tables absent | Not present |
| 20261221030000 commerce orders | Orders/fulfilment/returns/refunds/settlements absent | Not present |
| 20261221040000 cart/quotes | Cart/tax/shipping/quote tables absent | Not present |
| 20261221050000 atomic checkout | Depends on absent commerce tables and RPCs | Blocked |
| 20261221090000 content governance | Version/moderation tables and functions absent | Not present |
| 20261221100000 local import | Module-record prerequisite absent | Blocked |
| 20261221110000 business operations import | Import RPC absent | Not present |
| 20261222130000 atomic game progress | `player_game_progress` exists but `cashup_save_game_progress` is absent | RPC not present |

Full version/name and evidence inventory is in the JSON file.

## 3. Decision

- Do not apply all repository migrations in one batch.
- Do not insert synthetic rows into `supabase_migrations.schema_migrations` or mark files as applied just because some objects exist.
- Do not rerun the reward-claims migration as a shortcut; first determine the origin and full dependency state of the existing objects.
- Reconcile `20261215040000` and the game-progress RPC independently.
- Treat the remaining post-14-December migrations as not deployed or blocked until each dependency is verified.
- The original SQL bodies for the 16 live versions must be recovered from their authoritative source (historical repository/backup/provider export). They are not available from the migration inventory metadata returned by the current tool.

## 4. Social policy issues and hardening plan

The repository's social foundation is not live yet. Its broad `own follows manage FOR ALL` policy lets the owner of an outgoing edge directly choose `pending`, `accepted` or `blocked`; it does not enforce recipient-only acceptance, immutable edge endpoints, or reciprocal block effects across all surfaces.

The v2 design contract narrows the lifecycle:
- Create only your own outgoing `pending` request.
- Recipient-only acceptance of a pending request; no client rewrite of endpoints.
- Either party can remove a pending/accepted edge under defined rules.
- Blocking is a distinct controlled transition and must take effect in both directions everywhere.
- Public profile and feed reads expose only deliberate fields and approved content.
- Reports are insert/read-only for the reporter; moderator state transitions are trusted and audited.
- Club membership, role changes and invite acceptance use trusted atomic operations; clients cannot self-promote.
- No Realtime/private topics or persistent chat until topic authorization and moderation gates pass.

See `supabase/contracts/cashup-social-hardening-v2.json` for the detailed policy model and 14-case minimum RLS test matrix.

## 5. Verification and governance

The static test validates the object-drift snapshot and hardening contract; it is not a substitute for PostgreSQL RLS integration tests. No SQL migration was created or applied. No live table, function, grant, policy, Auth setting, Realtime setting or data was changed. No Supabase branch or paid infrastructure was created. PR #46 remains draft/open/non-merged.

# CASHUP — Master Completion Blueprint

Status: implementation control document. This file records the complete product scope and the evidence required before release. A documented requirement is not a claim that the feature is implemented.

## Product rule
CASHUP is one account-based ecosystem delivered through a shared backend and coordinated clients: Android, iOS/iPadOS, Huawei/HarmonyOS where supported, web/PWA, tablets and desktop browsers. Platform-specific capabilities must use native adapters; unsupported capabilities must degrade safely and be clearly disclosed. No fake balances, simulated payouts, or claims of verified activity.

## Release principles
- No production merge, deployment, store submission, paid service, contract, subscription, or spend without explicit owner approval.
- Free-tier-first architecture. No paid AI inference or agent activation without approval.
- Rewards and cashback are funded by contracted partners or verified advertising revenue; CASHUP does not promise free cash funded from its own treasury.
- Privacy, consent, account deletion/export, fraud controls, auditability, accessibility, localization and security are release requirements, not post-launch polish.
- Every feature must have an owner, implementation status, automated tests, manual/device evidence where necessary, and a rollback path.

## Shared platform foundation
Identity and profiles; secure sessions/MFA; user settings and consent; localization; currency and locale formatting; notifications; deep links; analytics with consent; feature flags; remote configuration; offline/error states; support/reporting; account export and deletion. One identity and synchronized user state across all supported clients.

## Core CASHUP experience
Movement and step tracking; points, levels and progression; missions and daily/weekly calendar; timed challenges; visits and engagement; friends, teams and community; leaderboards and Hall of Fame; global events; Flash Challenges; mystery boxes with transparent odds and eligibility; wallet ledger; reward claims; notifications; maps and nearby partner discovery with explicit location permission.

## Ecosystem areas
Market and seller tools; luxury and deals; live and media; arcade and games; motor; fishing; kids with age-appropriate safeguards; sports; simulation; social and creator tools; travel; food; home; auto; jobs; AI/Brain/Labs/Studio/Translate/Agents. Sections must not be presented as live marketplaces or services until inventory, providers, moderation, payments and support are operational. Empty sections must be hidden or labelled as coming later.

## Games
Original in-house games first, using reusable engines, templates and content pipelines. Existing catalog counts describe concepts/categories/prototypes only; they must never be represented as completed, QA-approved games. Each published game requires original/licensed assets, attribution and license records, accessibility, device-performance checks, anti-cheat where competitive, crash/error telemetry and gameplay QA. Cash competitions cannot be pay-to-win.

## Revenue architecture
Ad placements and rewarded video with consent, frequency caps, age/region policy and server-side verification; affiliate product links and conversion attribution; sponsored missions/events; paid business listings and campaigns; marketplace/seller commissions; optional subscriptions/VIP and digital cosmetics/packs; B2B tools, licensing and APIs. Before enabling a provider, record its contract, geography, payout terms, minimums, fees, privacy impact, fraud exposure and termination path. Never activate an integration merely because an SDK is available.

## Wallet, rewards and anti-fraud
Use an append-only ledger with idempotent transactions and immutable audit events. Separate points, partner-funded benefits, pending rewards and withdrawable money. A reward claim must be server-authorized, eligibility-checked, rate-limited, replay-protected and reconcilable with provider statements. Webhooks require signature verification, timestamp tolerance, replay protection and idempotency. Payouts remain disabled until legal, tax, payment-provider and fraud reviews pass.

## CASHUP BRAIN and agents
The approved initial design contains 550 agent profiles. Designed profiles are not active agents. Activation requires an explicitly approved model, scoped tools, least-privilege permissions, budget limits, human approval for consequential actions, audit logging, evaluation tests, monitoring and kill switch. No background spending or autonomous external commitments.

## Platform adapters
- Android: native step counter / Health Connect as supported, runtime permissions, foreground/background lifecycle handling and device-specific validation.
- iOS/iPadOS: HealthKit authorization and query semantics; App Store signing and entitlement validation.
- Huawei/HarmonyOS: separate feasibility and SDK/API compatibility gate; do not infer support from Android builds.
- Web/PWA: browser permission constraints, service-worker lifecycle, responsive layouts and graceful fallback when native health data is unavailable.
- Desktop/tablet: responsive web experience, keyboard navigation and appropriate install/deep-link behavior.

## Security and privacy
Threat model; dependency and secret scanning; RLS on every user-owned table; server-side authorization on every privileged operation; fixed search_path for SECURITY DEFINER functions; rate limiting; MFA; secure secrets; data minimization; retention schedule; privacy policy and terms; consent records; data export/deletion; incident response; backup restore test; monitoring and rollback. Do not expose secrets in client bundles or logs.

## International readiness
Locale-aware dates, numbers and currencies; translation workflow; right-to-left layouts; country-specific age, privacy, advertising, consumer, tax and payout restrictions. International ambition does not mean every country/provider is enabled at launch. Maintain a country capability matrix and enable markets only after compliance and operational checks.

## Required evidence before launch
1. Clean Android release build, signed artifact, install/launch smoke test and device QA.
2. iOS archive/build, signing, entitlement checks and physical-device QA.
3. Huawei/HarmonyOS build or a documented unsupported-platform decision and fallback.
4. Web/PWA production smoke tests and cross-browser/device checks.
5. End-to-end auth, MFA, profile, consent, export and deletion tests.
6. Step-count tests for rest, arm movement, walking, stairs, background, reboot, day rollover and battery restrictions.
7. Reward webhook signature/replay/idempotency tests and ledger reconciliation.
8. Full RLS/authorization review, dependency scan, secret scan and penetration-oriented test pass.
9. Legal pages, provider contracts, country restrictions and customer-support process.
10. Game-by-game QA and asset/license audit; no prototype counted as launch-ready.
11. Load/performance tests, observability, backup restore, incident response and rollback rehearsal.
12. Store metadata, screenshots, accessibility review and release approval.

### Account deletion migration update (15 December 2026)
The development branch contains `supabase/migrations/20261215040000_cashup_auth_account_deletion_history.sql`. It converts the BRAIN actor/creator foreign keys to `ON DELETE SET NULL` and relaxes three attribution columns to nullable, so deletion of an Auth identity no longer has to erase historical approvals, task records, memory records or audit events. This is only the database-side dependency fix: the migration has not been applied to the live project; a user-facing authenticated deletion endpoint, personal-data erasure/retention classification, export workflow and end-to-end deletion test remain required. Do not mark account deletion complete until those gates pass.


### Reward RPC security hardening — 15 December 2026

The three live reward/engagement RPCs were inspected directly in Supabase. They are intentionally `SECURITY DEFINER` because clients need a narrow server-authorized path to claim already-verified rewards and record engagement. Each pins `search_path` to `pg_catalog, auth, pg_temp`, derives identity from `auth.uid()`, scopes reward claims to that user, and does not award points for an app open. The live ACLs grant execution to `authenticated` and not to `anon` or `PUBLIC`.

The development branch now codifies these definitions in `20261215070000_cashup_reward_claims.sql` and adds `reward_rpc_security_test.sql` to CI. The Supabase linter's three SECURITY DEFINER warnings are therefore documented, reviewed exceptions rather than blindly suppressed. The separate Auth warning for disabled leaked-password protection remains open; enabling it changes live sign-in policy and must be explicitly approved and tested. The new migration has not been applied to production.

## Current known blockers to close
- Android release build and artifact verification on the current commit.
- iOS project/bundle validation, Apple signing credentials and physical-device test.
- Huawei/HarmonyOS compatibility and build validation.
- Real-device step-counter accuracy and lifecycle recovery; do not award redeemable points until validated.
- Public privacy policy/terms and complete account deletion/export/retention path.
- Supabase deletion strategy for dependent Brain records, tested safely before production use.
- End-to-end reward webhook and ledger verification.
- Actual launch-ready game inventory; prototypes and concepts are not finished titles.
- Full cross-platform QA, operational monitoring, backup/restore and rollback evidence.
- Approved commercial providers/contracts and their country-specific compliance checks.

## Status vocabulary
- Designed: requirements/specification exists.
- Implemented: code/configuration exists in the development branch.
- Automated-tested: named automated test passed on a specific commit.
- Device-verified: tested on named physical hardware/OS version.
- Release-approved: all gates passed and owner explicitly approved release.
Never promote an item to a higher status without evidence.

## Business allocation
Apply only to distributable profit after operating costs, taxes and mandatory reserves: 30% founder compensation, 25% reinvestment/development, 20% company reserve, 15% marketing/acquisition and 10% innovation/technology.

## Change control
All work is developed on feature branches and validated by CI. Production remains unchanged until the owner explicitly approves merge and deployment. This document is a control baseline; implementation and evidence must be tracked separately.


## Game catalogue expansion — 2026-12-15

- Target catalogue: 10,000,000 deterministic game variants, addressable by stable IDs and paginated.
- Current procedural catalogue: 107 game families across puzzle, words, mathematics, memory, strategy, board and card games, racing, motorsport, sports, simulation, fishing, nautical, education, creative, management, adventure, survival and additional categories.
- The generator creates reproducible metadata/configurations; it does not mean ten million separately authored, fully playable, art-complete and quality-assured games exist. Each family/variant still requires actual gameplay implementation, original assets, rights review, accessibility and device QA before it can be represented as playable.

## Domain workflow specification

- `ecosystem/module-specifications.json` defines five workflow workspaces for each of the 76 registered ecosystem modules, including lifecycle, access roles, integration slots and quality gates (380 workspace definitions total).
- These specifications are implementation blueprints; they do not represent completed UI, backend logic or live provider connections.


## Ecosystem implementation wave — 2026-12-15

- `ecosystem/index.html` provides searchable/filterable navigation for the 76 registered domains.
- `ecosystem/workspace.html` provides a reusable interactive workspace for each registered module: private draft creation, listing, editing, deletion and JSON export, with module-specific workflow definitions and integration slots. It now supports owner-scoped Supabase persistence through `cashup_module_records` when the user is authenticated and the migration is installed; otherwise it explicitly falls back to browser-local storage. The live Supabase project was checked on 15 December 2026 and does not yet contain `cashup_module_records`, so cloud persistence is implemented in the development branch but is not active in production. The migration remains unapplied pending approval.
- `ecosystem/api-contracts.json` defines 76 domain record models, shared authenticated API endpoint contracts, commerce lifecycle outlines and security requirements. It is a contract, not a deployed API.
- `games/catalog-browser.js` and `games/families.json` expose the ten-million deterministic variant catalogue in a paginated, searchable UI across 107 game families. Generated entries remain explicitly non-playable until actual game implementations and QA exist.
- `agents/registry-550.json` contains 550 CASHUP BRAIN agent profiles across 58 role families. All are designed and inactive: no model, tools, permissions or approved budget. `agents/index.html` is a read-only registry view. Activation remains subject to explicit approval.
- Automated validators cover ecosystem module/workspace contracts and the agent governance defaults; CI is configured to run them. Passing status must be confirmed from GitHub Actions for the latest commit before treating the checks as green.
- None of these changes has been merged to `main` or deployed to production. Supabase migrations remain unapplied; provider integrations, payments, affiliate tracking, ad serving, live social features, server-side workspace persistence, native store releases and production operations are not active.

## Core commerce and financial ledger — 20 December 2026
- Added `ecosystem/financial-core-contract.json` as the provider-neutral contract for orders, payment intents, append-only double-entry ledger, separate points/partner-funded cashback, seller settlements and partner commissions.
- Added integer minor-unit money representation, per-currency balancing, immutable posted entries, reversal-based corrections, idempotency, signed/replay-protected provider webhooks, server-authoritative amounts and no direct client writes.
- Added shared API endpoints for orders, provider-hosted payment intents, payment webhooks, read-only wallet ledger, reward claims and seller payout approval.
- Added `docs/CASHUP_CORE_COMMERCE_LEDGER_SPEC.md`, regression test `npm run test:financial-core-contract`, and CI integration.
- This is a design/API contract and static regression only. It does not create live tables or process money. No provider has been selected or connected; no cash wallet, checkout, refund or payout is active.
- Live Supabase inspection on 20 December 2026 found 16 applied migrations, 19 public tables with RLS enabled and four active Edge Functions. The live schema has points/ad/mission ledgers and affiliate attribution, but no production money wallet, order/payment-intent ledger or seller-payout system.
- Six ecosystem migrations exist on the feature branch but are not present in the live migration history. Do not apply them to production without a separately reviewed migration reconciliation and explicit release approval.
- Current security warnings: leaked-password protection disabled; three authenticated-executable SECURITY DEFINER RPC warnings. Review bodies, grants and ownership checks; do not revoke blindly. No production security setting or schema was changed by this work.

### SECURITY DEFINER RPC review — live read-only inspection
- Inspected the three flagged live RPC definitions and effective execute privileges. All three deny `anon`, allow `authenticated`, explicitly reject a null `auth.uid()`, bind reads/updates to that caller's own rows, use row locks for one-time reward claims, and pin `search_path` to `pg_catalog, auth, pg_temp`.
- `cashup_claim_verified_ad_reward` and `cashup_claim_verified_mission` only claim verified, unclaimed rows and insert the corresponding points-ledger entry; `cashup_record_app_visit` caps counted visits and explicitly awards zero points.
- The Supabase linter warnings remain because these are SECURITY DEFINER functions executable by authenticated users. This is a deliberate privileged RPC pattern but still requires careful ongoing review; no grants were changed and no functions were revoked.

### Ad reward webhook replay protection — 20 December 2026
- The provider callback now requires `x-cashup-timestamp`, includes the timestamp in the HMAC-SHA256 canonical message, and rejects callbacks more than 300 seconds from server time before any database write.
- Existing provider-event uniqueness remains the idempotency backstop for repeated deliveries. Missing provider secret/configuration continues to fail closed.
- Updated `scripts/test-ad-reward-webhook.cjs`; its static regression was executed against the committed source and passed.
- Provider integration is not active: the timestamp/canonicalization requirement must be implemented by the eventual ad provider adapter, and a real signed sandbox callback plus secret configuration are still required.

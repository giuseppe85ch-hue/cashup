# CASHUP — Execution register and release blockers
Date: 2026-12-25
Base: integration/cashup-main-sync-2026-12-24 @ 5faf61ace37b23a4d2ebd9567060ff7cd4fdc717

This is an append-only execution checkpoint. It does not mark the ecosystem complete and does not authorize production changes, spending, provider activation, contracts, deployment, or merging into main.

## Verified baseline carried forward
- Supabase production project is healthy; 19 public tables have RLS enabled. Four tables do not have FORCE RLS.
- Production ad-reward webhook has JWT verification disabled and signs no timestamp; branch source/tests contain timestamp/replay-window validation, but production deployment is not authorized here.
- Production account-deletion Edge Function is absent. Branch contains candidate function and migration, but production foreign-key baseline is not reconciled.
- Production workspace persistence tables and game-progress RPC are absent; workspace currently falls back to local storage.
- Branch contains 84 module records; registry/specification readiness disagree on 8 modules. 420 workspace definitions are templates, not complete applications.
- Main game catalog has 20,000 structural records; mini-game catalog has 20,000 structural records. These are not verified playable games. Current main-catalog target is more than 25 million distinct complete games; mini-games remain a separate 20,000 target.
- PR #32 remains open/draft and must not be merged without explicit approval.

## Execution order — production-safe gates
1. Freeze and export the exact production schema baseline, including auth.users foreign keys, policies, grants, functions, triggers, and migration history. Compare it to every branch migration; stop on any unexplained drift.
2. Complete ad-reward webhook hardening in source and tests: signed timestamp, strict replay window, canonical payload, provider event idempotency, rate limits, and negative tests. Do not deploy until security review and explicit production approval.
3. Reconcile account deletion: define retention/legal requirements, make dependent records safe, test deletion in an isolated project, and only then prepare a reviewed production migration and Edge Function deployment.
4. Implement and test cloud workspace persistence and game-progress persistence in an isolated database. Include RLS owner-isolation tests using two accounts before any production rollout.
5. Reconcile module registry/spec readiness from a single documented source of truth; retain prior values in history and do not silently relabel planned modules as complete.
6. For every game, require runnable build, start-to-finish play test, originality/IP record, accessibility and age-safety review, anti-cheat/reward review where applicable, and release artifact. Catalog rows alone never count as completed games.
7. Validate CASHUP PAY and commerce end-to-end only after provider selection/approval, sandbox flows, refunds, settlement, reconciliation, fraud controls, and legal/compliance review.
8. Complete platform release gates: signed Android release, signed iOS/App Store build and developer account, Huawei distribution package, privacy disclosures, localization, support/moderation, store assets, and launch checks.

## Current hard blockers
- No reconciled production schema baseline for the pending branch migrations.
- No explicit authorization for production DB migrations, Edge Function deployments, provider activation, spend, external contracts, or PR merge.
- No evidence of end-to-end live payment, payout, refund, settlement, or partner-funded cashback.
- No evidence that the structural game catalogs represent complete, tested, distributable games.
- iOS simulator compilation is not an App Store-signed release; Android artifact generation is not store publication.

## Completion evidence required
A task may be marked DONE only with the exact commit/deployment/build identifier, the relevant automated test result, and a reproducible acceptance check. Production tasks additionally require explicit authorization and a post-deployment health/security check.

## Next engineering action
Resolve production schema drift without changing production: retrieve and archive the complete production schema/migration baseline, then generate a deterministic diff against the branch migrations. This is the prerequisite for safe account-deletion and persistence work.

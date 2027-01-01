# CASHUP — Live security audit (read-only)
Date: 2026-12-30
Supabase project ref: `fzcricigqqpzcujrenkf` (EU West, PostgreSQL 17)
Scope: read-only inspection of Supabase security findings, public schema tables/RLS/policies, selected RPC definitions, Edge Function configuration and source. No database writes, policy changes, function deployments, key rotation, payment actions or production changes were performed.

## Executive status
**NOT security-certified.** The current live project has concrete integrity weaknesses affecting player-controlled progression and step records. These must be corrected and retested before any feature that converts steps, scores, game progress or activity into economically valuable rewards is treated as production-safe. Supabase security linter also reports leaked-password protection disabled and three authenticated-callable SECURITY DEFINER functions.

## Findings

### CRITICAL — Client can directly alter authoritative-looking game progress
- Live table: `public.player_game_progress`.
- RLS is enabled and FORCE RLS was reported enabled; ownership policies restrict rows to `auth.uid() = user_id`.
- However authenticated users have direct INSERT, UPDATE and DELETE policies on their own rows. UPDATE allows changing `level`, `score`, `play_time_seconds` and `progress` (subject only to non-negative/basic shape checks).
- Impact: a user can falsify their own game state/score/progression through the Data API. Ownership RLS does not establish that the submitted gameplay result is legitimate.
- Required remediation: treat client progress as untrusted input; move competitive score, unlock, reward and progression decisions to server-authoritative game endpoints/RPCs; validate legal state transitions and game telemetry; deny direct client writes to authoritative fields; retain client save data only as explicitly untrusted/non-rewarding data. Add audit history and anti-replay/idempotency.

### CRITICAL — Client can directly alter daily step totals
- Live table: `public.cashup_daily_steps`.
- RLS is enabled and FORCE RLS was reported enabled; users can INSERT and UPDATE their own rows.
- The `steps` field has a broad upper-bound check (0–200,000), but no proof of device/health-source authenticity is enforced by that row policy.
- Impact: a logged-in user can submit or change their own daily step total. If any reward/mission/commission flow trusts this value, it can be farmed.
- Required remediation: client submissions must be provisional evidence only; server-side validation, deduplication, source attestation where available, plausibility/rate checks and immutable verified records must gate reward eligibility. Do not award redeemable value from client-controlled counters.

### HIGH — Security linter: leaked-password protection disabled
- Supabase security issue: `auth_leaked_password_protection`.
- Impact: users may choose passwords already known to compromised-password datasets.
- Required remediation: enable Supabase Auth leaked-password protection after checking compatibility and login UX; then verify the setting and test signup/password change. Not changed in this audit.

### HIGH — Three SECURITY DEFINER RPCs executable by authenticated users
- `public.cashup_claim_verified_ad_reward(uuid)`
- `public.cashup_claim_verified_mission(text)`
- `public.cashup_record_app_visit()`
- All are SECURITY DEFINER and executable by authenticated users. Their inspected bodies check `auth.uid()`; reward-claim functions select only the caller's verified, unclaimed event/mission row under row lock and insert ledger entries, which is a useful safeguard.
- Risk: SECURITY DEFINER bypasses ordinary RLS; function exposure must be intentional, narrowly granted and reviewed. Keep fixed safe search_path, explicit identity/ownership checks, strict input validation, idempotency and tests. Consider moving privileged functions to a non-exposed schema and granting EXECUTE only to intended roles. No grants changed.

### HIGH — Ad-reward verification endpoint is public at JWT layer
- Edge Function `cashup-ad-reward-verify` is ACTIVE with `verify_jwt=false`.
- Source requires `CASHUP_AD_PROVIDER_SECRET`, checks an HMAC-SHA256 signature over provider/event/user/placement/points and inserts a `verified` event using the service role; duplicate database insert code `23505` is handled.
- This may be intentional for a provider server-to-server callback, but the endpoint is reachable without a Supabase JWT and its security therefore depends entirely on provider-secret custody and signature correctness.
- The inspected signature format has no signed timestamp/expiry. A unique provider-event constraint appears intended to prevent duplicate processing, but the live unique index/constraint was not verified in this pass.
- Required remediation: verify provider's official server-side callback protocol and signatures; bind event to provider account, placement, user/session and expected reward; validate timestamp/expiry and replay idempotency; enforce unique provider-event IDs in DB; rate-limit and alert; rotate provider secret if exposure is suspected. Never accept a client-generated signature or reward assertion. Do not change `verify_jwt=false` blindly because provider callbacks may not carry Supabase JWTs.

### MEDIUM — Four tables have RLS enabled but FORCE RLS disabled
- `cashup_ad_reward_events`, `cashup_engagement_daily`, `cashup_mission_verifications`, `cashup_notification_preferences`.
- RLS policies observed were owner-scoped SELECT/INSERT/UPDATE as applicable. FORCE RLS is defense-in-depth for table owners, but does not replace correct grants/policies or service-role controls.
- Required remediation: review table ownership, grants, privileged functions and intended service access before enabling FORCE RLS; test owner/service paths. No change made.

### GAP — Payment/subscription entitlement enforcement not yet evidenced in the live public schema
- The inspected public tables include points ledger, commissions, reward events and game progress; this pass did not identify a payment provider transaction, verified purchase, subscription or premium-entitlement ledger in the listed public tables.
- This does not prove that no payment system exists elsewhere (provider console, private schema, another service or uninspected code). It means the live payment/entitlement architecture still needs a dedicated inventory and end-to-end audit.
- Required remediation: server-side provider verification (webhook signature, amount/currency/product/account/environment checks), immutable transaction ledger, unique provider transaction IDs, idempotent fulfillment, refund/chargeback revocation, entitlement checks on every premium API/resource, and reconciliation. Never unlock paid content from a client boolean, local receipt claim or unverified callback.

## Positive controls observed
- `points_ledger` has RLS enabled and FORCE RLS enabled; inspected policy exposes SELECT only to the owner. Reward-claim RPCs write ledger rows server-side.
- Several user-owned tables use `auth.uid() = user_id` predicates and UPDATE policies include matching WITH CHECK.
- Ad-reward event table exposes owner-scoped SELECT only in the inspected RLS policy set.
- These controls do not neutralize the direct-write findings above.

## Required order of remediation
1. Freeze reward eligibility from client-controlled steps/game progress until server validation is in place.
2. Design and test server-authoritative game progression and verified activity pipeline.
3. Review all table grants, RLS policies, SECURITY DEFINER functions and service-role use; restrict direct writes.
4. Harden ad-provider callback with provider-authentic verification, timestamp/expiry and replay controls.
5. Enable leaked-password protection and validate Auth settings.
6. Inventory payment providers, purchases, subscriptions, premium packages and every enforcement point; implement server-verified entitlements/refunds.
7. Run abuse tests, cross-account/IDOR tests, replay/duplicate tests, negative tests and independent penetration testing; preserve evidence per release.

## Audit limitations
- This is a point-in-time read-only audit, not a penetration test or complete source-code audit.
- No live data was modified. No security setting was changed. No provider, payment or production deployment was touched.
- Absence of a critical finding in the Supabase linter is not proof of security.
- Findings must be fixed in a reviewed migration/code change and re-tested. Do not mark the ecosystem or any component as invulnerable/security-ready on the basis of this report alone.

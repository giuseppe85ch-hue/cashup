# CASHUP Supabase live baseline and migration reconciliation

**Captured:** 27 December 2026  
**Project:** `fzcricigqqpzcujrenkf`  
**Method:** read-only Supabase migration inventory, schema introspection, RLS policy inspection, function definition/grant inspection and Supabase security/performance/health advisors.  
**Machine-readable snapshot:** `docs/CASHUP-SUPABASE-LIVE-BASELINE-2026-12-27.json`

## 1. Migration lineage — deployment blocked

| Source | Count | Version range |
|---|---:|---|
| Supabase live applied migrations | 16 | 20261119… to 20261214142151 |
| Repository migration files on feature branch | 17 | 20261215030000… to 20261222130000 |
| Exact version/name matches | **0** | — |

The full inventory is stored in the JSON snapshot. The repository directory is not the live project's migration history. Do not apply it wholesale, mark files as applied, or assume a clean baseline from the repository alone.

### Confirmed examples
- `cashup_save_game_progress` is authored in `20261222130000_cashup_atomic_game_progress.sql`, but the migration is absent from the live applied list.
- The shared social tables `cashup_social_profiles`, `cashup_social_follows`, `cashup_social_posts` and `cashup_social_reports` are authored in `20261215030000_cashup_global_ecosystem_foundation.sql`, but none exists in live `public`.
- Therefore neither the game-save RPC nor the proposed social foundation should be treated as available in production.

## 2. Live schema and RLS

- 19 public tables have RLS enabled.
- 0 public tables without RLS were found in this inventory.
- 33 public RLS policies were returned.
- 0 policies were found in schema `realtime`.
- The four shared social tables and all three Motorsport club tables are absent from live `public`.

The absence of public tables without RLS is positive, but does not by itself prove every policy/grant is correct. The Realtime policy count of zero means private presence/lobby topics must not be enabled until topic authorization is explicitly designed and tested.

## 3. SECURITY DEFINER RPC review

Three exposed RPCs are flagged by the Supabase security advisor:
- `cashup_claim_verified_ad_reward(p_event_id uuid)`
- `cashup_claim_verified_mission(p_mission_key text)`
- `cashup_record_app_visit()`

Read-only inspection confirmed:
- EXECUTE is granted to `authenticated`, not `anon` or `PUBLIC`.
- Each function rejects a null `auth.uid()`.
- Reward claims select only the caller's verified, unclaimed row and lock it `FOR UPDATE` before writing points.
- Visit recording is scoped to the caller, has a daily cap and explicitly awards zero points.

These are plausible intentional authenticated RPCs, not an instruction to blindly revoke execution. Before changing grants, review client call sites and retain atomic claim protections. The advisor warning remains open until the function exposure is formally accepted or narrowed.

## 4. Other advisor findings

- Auth leaked-password protection is disabled (WARN). Review and enable through the Auth security settings when ready; this audit did not change Auth configuration.
- 13 indexes are currently reported unused (INFO). No index was dropped: low traffic and a short observation window can make a needed index appear unused.
- Health advisor returned no lints in this snapshot.

## 5. Safe next sequence

1. Preserve the live migration inventory as the baseline. Obtain the authoritative migration SQL/source for the 16 live versions and compare it with the repository's 17 files, object by object.
2. Determine whether the repository migration chain is a separate additive release, a rebased chain, or contains changes already represented by live migrations. Do not synthesize version history or insert fake migration records.
3. Build a controlled adoption plan for the repository migrations, with dependency ordering and per-object existence/definition checks. Resolve the game-progress RPC discrepancy independently.
4. Harden the existing shared social migration before adoption: in particular, replace the broad `cashup_social_follows` `FOR ALL` policy with explicit safe operations and server-validated relationship status transitions. Add reciprocal block enforcement and profile visibility semantics.
5. Add only Motorsport-specific club, member and invitation entities after the shared social layer is proven.
6. Run owner A / owner B / unrelated authenticated / anonymous RLS tests, reverse-block tests, role-escalation tests, invitation-expiry and race-condition tests in isolated Postgres or a separately cost-approved environment.
7. Only after passing tests and explicit approval, prepare a migration for review. No automatic application to production.

## 6. Governance

This snapshot is an audit record, not a deployment authorization. No DDL, grants, RLS policies, functions, Auth settings or Realtime settings were changed; no Supabase branch or paid service was created; no production deployment or PR merge occurred.

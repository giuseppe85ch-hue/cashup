# CASHUP BRAIN — staged worker rollout

Status: implementation proposal in branch only. No production migration or deployment has been performed.

## Implemented in this branch
- Private durable queue migration with idempotency, atomic claims, leases, heartbeats, retries and dead-letter.
- Edge Function `cashup-brain-worker` with dedicated secret authentication and server-side service-role client.
- Batch cap of five jobs per invocation.
- Three allowlisted deterministic handlers: `cashup.task.review`, `cashup.division.review`, and `cashup.supervisor.review`; no AI provider, external calls or spend.
- Static contract test wired into the BRAIN scale validation workflow.

## Required gates before any live activation
1. Run the static contract test and full CI; resolve all failures.
2. Apply the migration first to an isolated Supabase staging project, never production as a test.
3. Run PostgreSQL integration tests for concurrent claim, duplicate idempotency keys, lease expiry, stale token rejection, retries and dead-letter.
4. Configure `CASHUP_BRAIN_WORKER_SECRET` as a high-entropy secret in the Edge Function environment. Never place it in source, client bundles, logs or GitHub files.
5. Confirm the Edge Function has no public path to expose the service-role key; test wrong/missing secret rejection.
6. Run one canary job in staging, then verify queue row, result, audit trail and no duplicate completion.
7. Only after explicit founder approval, schedule a production migration and deploy. Keep autonomy disabled, emergency stop enabled until an approved operating policy exists, and automated spend at EUR 0.
8. Add worker scheduling only after rate limits, per-division fairness, observability and a human-operated stop procedure are tested.

## Current hard limits
- The worker claims at most 5 jobs per invocation and the SQL claim RPC caps each call at 20.
- Only the three named review handlers are implemented. Unsupported task types fail closed and enter retry/dead-letter handling.
- This is not a general autonomous coding agent and does not complete the CASHUP ecosystem by itself.
- No worker has been deployed or started; no migration has been applied; no AI provider or spending has been enabled.

## Acceptance criteria for the next implementation tranche
- PostgreSQL integration suite passes against staging.
- Worker auth, secret rotation, stale-lease rejection and emergency-stop behavior still require PostgreSQL/staging proof.
- Round-robin division dispatch and per-division concurrency caps are implemented in branch; database concurrency behavior still requires PostgreSQL tests.
- Each business task has a named handler, required inputs, output schema, tests and a human acceptance criterion.


## Queue controls implemented in branch — 2 gennaio 2027
- Worker identity is now stable and must be present in `CASHUP_BRAIN_WORKER_ID`; claim requires an active row in `private.brain_worker_registry`, scoped division/task allowlists and a registered batch cap. Revocation is an update to the registry row; no worker can self-register.
- Claim dispatch rotates divisions using a transaction-locked cursor and enforces per-division active-job caps.
- Metadata-only append-only event table records job lifecycle transitions; payload/result/error content is not copied. UPDATE, DELETE and TRUNCATE are blocked by trigger.
- Payload schema version 1 is explicit; founder-gated cancellation is limited to queued/retry-wait jobs; retries use bounded exponential backoff with jitter.
- The contract test checks source-level invariants only. PostgreSQL integration, privilege-negative tests, race/load tests and staging canary remain required.
- Before staging, provision a least-privilege worker registry row with an explicit worker ID, approved division IDs, approved task types and max batch. Do not copy service-role credentials or worker secrets into the repository. No registry row or secret is provisioned by this commit.
- Migration remains unapplied and worker remains undeployed. NO-GO for live activation until real PostgreSQL verification and independent review.


## Verified CI checkpoint — 2 January 2027
- Isolated PostgreSQL 16 integration job PASS in BRAIN run `53301340783` on head `7c024aaa118f69c3372780eb81d8c8d521a0a4be`. Covered migration application in disposable test DB, idempotency, round-robin, worker scopes/revocation, division caps, lease fencing, retry+jitter, cancellation, emergency stop, grants and immutable audit.
- BRAIN synthetic-catalogue/planner/queue contract job also PASS in the same run. Product-workspaces and ecosystem-expanded-contracts PASS in run `53301340858`; dependency audit PASS in run `53301340795`.
- This is not a Supabase staging deployment or live-worker canary. Production database is unchanged; no worker identity or secret is provisioned; no worker is deployed or scheduled. Next gate: Supabase staging verification, independent security review and measured load tests before any activation.

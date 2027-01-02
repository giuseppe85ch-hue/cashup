# CASHUP BRAIN — 100,000-agent capacity target (2027-01-02)

## Decision and terminology
The planning target is 100,000 specialist agent definitions across CASHUP. A definition is a governed identity/role/policy, not a running process, paid model session, or completed worker. This does not authorize 100,000 simultaneous model calls. Runtime concurrency must be independently capped by measured capacity, provider quotas, latency, and an explicitly approved EUR budget.

Do not create 100,000 empty database rows. Keep the 550 existing profiles as the currently verified seed registry; expand only with validated role specifications, unique responsibilities, acceptance tests, owner, required tools, data classification, risk tier, and cost envelope. Do not mark profiles active until an authorized real task has completed with auditable evidence.

## Scale architecture (required before production activation)
1. Catalogue layer: versioned, partitionable agent specifications; stable agent_id; division_id; capability tags; allowed data/tools; risk tier; model compatibility; owner; version; lifecycle state. Store templates and generated profiles as versioned artifacts, not 100k hand-written copies.
2. Work layer: durable task queue partitioned by division and task class. Tasks have idempotency key, priority, not-before, deadline, attempt count, status, payload reference, and immutable result reference.
3. Dispatch layer: stateless schedulers; weighted fair scheduling across all 33 divisions; dependency DAG; starvation protection; per-division quotas; bounded batch size; back-pressure.
4. Worker layer: elastic worker pools with separate concurrency caps per provider/model and task risk class. Workers claim atomically with lease + heartbeat; expired leases recover; retries use exponential backoff with jitter and bounded attempts; poison tasks go to dead-letter.
5. Execution gateway: provider adapters; allowlisted tools; server-side secrets only; request/response size limits; timeouts; token ceilings; rate limits; circuit breakers; strict cost estimation and post-call reconciliation. No provider is selected or activated by this document.
6. Evidence layer: append-only audit events and immutable artifacts: task/agent/spec version, prompt template version, provider/model, tool calls, sources, result hash, token usage, latency, estimated/actual EUR cost, approvals, errors, and timestamps.
7. Control plane: global and per-division pause/kill switches; human approval for financial, legal, personal-data, security-sensitive, publishing, messaging, and other external actions; autonomy off by default; zero spend ceiling until approved.

## Capacity model and rollout gates
- Phase 0: static catalogue validation and deterministic simulator; zero provider calls, zero database writes, zero external effects.
- Phase 1: local/CI load tests with synthetic catalogue and tasks at 550, 5,000, 15,000, 50,000, and 100,000 definitions. Measure memory, dispatch latency, fairness, queue lag, duplicate claims, recovery, and audit throughput.
- Phase 2: staging with fake provider only; test worker crashes, lease expiry, retry storms, provider throttling, cancellation, kill switch, and budget stop.
- Phase 3: limited live canary only after explicit approval of provider, region/data handling, quotas, maximum concurrency, per-task token ceiling, total EUR budget, and rollback owner.
- Phase 4: increase concurrency in measured steps. The number of catalogue definitions must never be used as a proxy for live concurrency.
- No phase is automatically authorized by reaching a prior phase. Production migrations, provider activation, credentials, spend, deploys, and external actions require separate explicit approval.

## Mandatory acceptance criteria
- Exactly-once effects through idempotent handlers/outbox patterns; queue delivery itself may be at-least-once.
- Atomic claim prevents two workers owning the same live lease.
- Lease expiry and worker crash recovery are deterministic and tested.
- Bounded exponential retry with jitter; dead-letter and replay require audit.
- Fairness across all 33 divisions; per-division isolation and back-pressure.
- Hard global and per-division concurrency, token, rate, and EUR limits.
- Emergency stop blocks new claims and provider calls immediately.
- No secrets or personal data in logs; RLS and tenant/division boundaries tested.
- Reproducible load-test report at each scale gate, with thresholds agreed before execution.
- CI passes; security review and data-protection review pass before staging/live activation.

## Current verified baseline (do not overwrite)
- Supabase contained 550 brain_agents profiles, 0 with status other than planned, and 0 brain_tasks at the last verified read.
- The existing planner is dry-run only.
- The queue implementation on the feature branch is an in-memory reference simulator, not a durable production queue.
- autonomy_enabled=false, emergency_stop=true, max_automated_spend_eur=0.
- No 100,000 agents are currently active. No provider calls, spend, production migration, or deployment are authorized by this scale target.

## Immediate engineering work
1. Inspect and document all current schema, RLS policies, triggers, and SQL functions.
2. Design a normalized, partition-ready schema and atomic claim RPC; submit for review before any migration.
3. Replace in-memory-only assumptions with a durable queue adapter behind an interface; retain deterministic fake-provider tests.
4. Build a synthetic 100k catalogue/load harness and report measured results; do not insert synthetic profiles into production.
5. Add dispatch fairness, provider circuit breakers, quotas, budget enforcement, audit/outbox, and recovery tests.
6. Keep the PR draft until CI and security review provide evidence.
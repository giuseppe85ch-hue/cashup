# CASHUP BRAIN — one-million specialist definition capacity target
Date: 2027-01-02

## Meaning of the target
The scale target is **1,000,000 synthetic specialist profile definitions** across all 33 divisions. These are catalogue specifications for capacity planning and validation. They are NOT one million deployed, active, autonomous, or concurrently executing AI agents. The live Supabase baseline remains 550 planned profiles at the last verified read.

Do not insert synthetic profiles into production Supabase. Do not activate providers, workers, tools, or spending. Current safeguards remain autonomy disabled, emergency stop enabled, and automated spend EUR 0.

## Implementation
- scripts/brain-scale-catalogue.mjs supports up to 1,000,000 synthetic profiles.
- iterateSyntheticCatalogue() generates profiles lazily, avoiding a million-object array allocation.
- All profiles are lifecycle designed, enabled=false, with empty tool allowlists and EUR 0 spend.
- Profiles are distributed evenly across 33 divisions: 30,303 or 30,304 definitions per division at the one-million target.
- The validator checks exact count, unique IDs, division membership/balance, disabled lifecycle, empty tools and zero budget.
- CI test validates both the 100,000 regression baseline and the 1,000,000 target.

## What this does not prove
This does not prove one million live agents, worker concurrency, model capacity, queue throughput, or product completion. The current queue remains a simulator until a durable queue and secured worker runtime are implemented and load-tested.

## Gates before any live scale-up
1. Durable queue and atomic claim/lease/heartbeat/acknowledgement.
2. Worker identity, server-only credentials, per-division fairness and concurrency limits.
3. Fake-provider staging and measured load tests; no production writes.
4. Explicit approval for provider, data region, quota, maximum concurrency, EUR budget and rollback owner.
5. Gradual canary with emergency stop and auditable costs.

No production migration, deployment, provider activation, spending, or autonomy change is authorized by this target.

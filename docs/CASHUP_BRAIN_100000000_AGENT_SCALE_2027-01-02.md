# CASHUP BRAIN — 100,000,000 specialist profile capacity target
Date: 2027-01-02

## Target and precise meaning
The requested target is 100,000,000 specialist profile definitions across the 33 CASHUP divisions. The implementation is a lazy, deterministic catalogue generator and a compact mathematical manifest; it does not allocate 100 million objects or insert 100 million rows into Supabase. It does not represent 100 million deployed, active, autonomous, or concurrent AI workers.

## Distribution
- 100,000,000 total virtual definitions.
- 33 divisions, each assigned 3,030,303 or 3,030,304 definitions.
- IDs are deterministic and unique by sequence; division and role assignments are deterministic.
- All generated profiles are designed, disabled, have no tools and EUR 0 spend.
- A manifest can describe the complete target without materializing the catalogue. The iterator generates individual definitions on demand.

## Validation
- Regression validation streams 100,000 and 1,000,000 generated definitions.
- The 100-million target is checked through exact arithmetic, per-division totals, safety invariants and deterministic sample IDs; no 100-million-object allocation is attempted in CI.
- This is not a throughput or worker-concurrency benchmark.

## Live system boundary
Last verified live Supabase baseline: 550 planned profiles and zero tasks. No synthetic rows are inserted. No migration, deployment, provider activation, worker execution, spend, or autonomy change is authorized. Emergency stop remains enabled; autonomy remains disabled; automated spend ceiling remains EUR 0.

## Required work before real agent execution
1. Durable queue, atomic claim, lease/heartbeat and idempotent completion.
2. Server-side worker identity and isolated credentials.
3. Fair scheduling, per-division/global concurrency caps, rate/token/EUR limits.
4. Fake-provider staging, failure/recovery tests and measured capacity tests.
5. Explicit approval of provider, region, quotas, maximum concurrency, budget and rollback owner.

The one-hundred-million target is a catalogue capacity specification, not a claim that one hundred million AI agents are running.
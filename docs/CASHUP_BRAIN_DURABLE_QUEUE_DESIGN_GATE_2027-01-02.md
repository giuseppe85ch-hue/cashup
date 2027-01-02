# CASHUP BRAIN — durable queue design gate
Date: 2027-01-02
Status: design proposal only; NOT a migration; NOT applied to Supabase.

## Verified live database facts
- `public.brain_agents`: 550 rows at the last audit; all status `planned`.
- `public.brain_tasks`: 0 rows at the last audit.
- Current task RLS: founder-only SELECT and restricted founder INSERT (pending/core); no worker claim/update policy.
- `private.brain_agent_specs`: designed profiles; allowed_tools empty and max_spend_eur=0.
- Existing brain SQL functions: founder task/approval helpers and audit triggers; no worker claim/heartbeat/complete RPC.
- Installed extensions query returned no `pgmq`, `pg_cron`, or `pg_net`.
- Global safeguards remain autonomy off, emergency stop on, automated spend EUR 0.

## Proposed separation
Do not overload `public.brain_tasks` (founder-facing task intake) as a worker queue. Introduce a private execution queue with explicit task lifecycle and an append-only event table. Link optional source task UUID and agent key, but retain immutable snapshots of the accepted task contract.

### Proposed queue record
- UUID primary key; unique idempotency key.
- division key constrained to the canonical 33-division registry.
- task type, priority, payload JSONB, payload schema version.
- status: pending / leased / succeeded / failed / dead_letter / cancelled.
- available_at, created_at, updated_at, started_at, completed_at.
- attempt_count, max_attempts (hard cap 10).
- lease_owner, lease_token UUID, lease_expires_at, heartbeat_at.
- result JSONB and error code/message (bounded, redacted).
- source_task_id nullable; assigned_agent_key nullable.
- no provider, model, tools, or spend authority inferred from a queue row.

### Indexes and concurrency
- Partial FIFO index on (priority, available_at, created_at, id) WHERE status='pending'.
- Lease-expiry index on (lease_expires_at) WHERE status='leased'.
- Unique index on idempotency_key.
- Claim operation must use one transaction and `FOR UPDATE SKIP LOCKED`; it atomically increments attempt_count, issues a fresh lease_token and returns the claimed row. No SELECT-then-UPDATE claim sequence.
- Heartbeat/complete/fail must match both job_id, lease_owner and lease_token, and reject expired leases.
- Expired lease recovery is bounded and deterministic; final exhausted attempt enters dead_letter.
- Retry delay uses bounded exponential backoff with jitter; max_attempts 10.
- Cancellation is allowed only before lease, or via a separately audited cooperative cancellation flag.

### RPC and privilege boundary
- Put worker tables and functions in a non-exposed schema (private or a dedicated internal schema).
- Revoke all table/function privileges from anon, authenticated and PUBLIC.
- Only a server-side worker gateway may call claim/heartbeat/complete/fail. Never put service-role credentials in clients.
- Do not create a SECURITY DEFINER function until its authorization model, fixed search_path, ownership, EXECUTE grants and negative tests are reviewed. If SECURITY DEFINER is necessary, keep it outside exposed schemas and grant EXECUTE only to the dedicated server role.
- Founder UI continues to create/inspect requests through its existing founder-gated surface; workers do not receive direct table access.
- Each worker identity must be registered, division-scoped, revocable and rate-limited. No caller-supplied arbitrary division/tool permission.
- Keep provider secrets in server-side secret storage. Queue payloads must not contain credentials or unnecessary personal data.

### Fair dispatch and 33-division isolation
- Weighted fair scheduling across all 33 divisions; no division may starve.
- Hard global and per-division concurrency caps; per-provider/model rate and token ceilings.
- Back-pressure when a division reaches its cap; never create unbounded fan-out.
- Emergency stop blocks new claims immediately; in-flight work may only finish safe read-only steps or be cancelled cooperatively.
- Financial, legal, personal-data, security-sensitive, publishing and external communications require explicit human approval.

### Required tests before migration review
1. Two concurrent claimers cannot obtain the same lease.
2. Stale lease token cannot heartbeat, complete, fail or overwrite a re-leased job.
3. Expired lease recovery and max-attempt dead-letter behavior.
4. Idempotency key prevents duplicate enqueue.
5. Retry schedule respects max attempts and backoff ceiling.
6. Cancellation races with claim safely.
7. Division fairness and per-division/global caps under load.
8. Emergency stop prevents new claims.
9. RLS/GRANT negative tests for anon/authenticated/PUBLIC and positive test for the worker gateway role.
10. Audit events are append-only and redact payload secrets/PII.
11. Load test at 550, 5k, 15k, 50k and 100k catalogue definitions; report measured throughput, p95 claim latency, queue lag, memory and DB load.

## Migration gate
This proposal must be reconciled against the complete migration history and current live schema, then implemented in a generated Supabase migration, reviewed and tested in a non-production environment. Do NOT apply to production as part of this proposal. No provider activation, worker deployment, spending, or autonomy changes are authorized.


## Append-only implementation review — emergency-stop claim guard (2 gennaio 2027)
- Revisione del branch migration ha rilevato che il controllo emergency-stop era presente nell'enqueue founder ma mancava nel percorso worker claim: un job già accodato avrebbe potuto essere acquisito dopo l'attivazione dello stop.
- Corretto in `supabase/migrations/20270102010000_cashup_brain_durable_worker_queue.sql`: `cashup_brain_claim_jobs` controlla ora `public.brain_settings.emergency_stop` e fallisce chiuso prima del `RETURN QUERY`.
- Aggiunta regressione in `scripts/test-brain-durable-queue.cjs` che verifica il controllo all'interno del corpo della RPC claim, prima di qualsiasi acquisizione.
- La migration resta branch-only e non applicata. Il test statico non sostituisce test PostgreSQL concorrenti/integration.
- Altri gate ancora aperti rispetto alla proposta: fairness pesata e limiti per divisione/provider, audit append-only dedicato, cancellation RPC/semantica cooperativa, registry identità worker revocabile, retry con backoff+jitter, schema version e test negativi GRANT/RLS e carico.
- Non attivare worker, secret, provider, queue o autonomia finché tutti i gate non sono implementati, testati e approvati.


## Append-only SQL reconstruction and CI verification — 2 gennaio 2027
- La revisione del file migration ha trovato frammenti duplicati di quattro RPC e un'espressione regex del worker claim troncata; la migration non era sintatticamente affidabile e il precedente conteggio statico SECURITY DEFINER aveva mascherato il problema.
- Ricostruito il file SQL completo in un'unica sequenza: tabella, indici, sei RPC univoche, revoche e grant; claim regex corretta e ordinamento stabile con `id` come ultimo tie-breaker.
- Il controllo emergency-stop è mantenuto dentro la RPC claim, prima del `RETURN QUERY`.
- Esteso `scripts/test-brain-durable-queue.cjs` per richiedere esattamente sei definizioni RPC univoche e verificare il guard emergency-stop all'interno del corpo claim.
- GitHub Actions `CASHUP BRAIN scale validation`, run 53230368520, job `synthetic-catalogue`: PASS, inclusi catalogue, planner 89→33, queue simulator e durable worker contract.
- La validazione è ancora statica/contract-level: non è un test PostgreSQL reale, non valida concorrenza contro un database e non sostituisce advisor/GRANT negative tests.
- La migration rimane non applicata. Restano aperti i gate già elencati: audit append-only, fairness/caps, cancellation, worker registry/revocation, backoff+jitter, schema version, test PostgreSQL/load e revisione indipendente.

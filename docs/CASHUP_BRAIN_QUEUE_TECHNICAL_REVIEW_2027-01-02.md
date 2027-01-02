# CASHUP BRAIN — review tecnico della coda durevole
Data: 2027-01-02
Riferimento esaminato: PR #71, head `7abdd43663f59171ff6e6436d0cd98980d69e953`.
Stato: audit del codice e dei gate; nessuna modifica al database live, nessun deploy.

## Evidenze verificate
- PR #71 è open, draft, non merged; head branch `feature/brain-15000-agent-expansion-2027-01-02`.
- Sul commit esatto è presente il PASS del workflow `CASHUP dependency security verification`, run `53231306045`, job `audit`.
- Sullo stesso head non risulta un run BRAIN scale validation. I PASS BRAIN citati nei documenti precedenti si riferiscono a commit precedenti e non sono trasferibili automaticamente all'head corrente.
- La migration `20270102010000_cashup_brain_durable_worker_queue.sql` e la Edge Function `cashup-brain-worker` sono presenti nel branch. La migration non è applicata live e la funzione non è distribuita.
- Il test `scripts/test-brain-durable-queue.cjs` è un controllo statico/contract: cerca frammenti nel SQL e nel worker; non esegue PostgreSQL, transazioni concorrenti, RLS o test negativi di privilegi.

## Difetti e gate aperti
1. **Audit durevole:** la migration non definisce una tabella eventi append-only né trigger/RPC che registrino in modo atomico enqueue, claim, heartbeat, retry, completamento, dead-letter e cancellazione.
2. **Fairness e limiti:** il claim ordina globalmente per priorità/tempo; non implementa weighted fair scheduling né limiti globali/per divisione.
3. **Retry:** la RPC fail accetta un ritardo fornito dal chiamante; il worker usa 60 secondi fissi. Non è implementato backoff esponenziale con jitter lato SQL.
4. **Identità worker:** il worker genera un ID casuale per invocazione; non esiste registry persistente di identità, scope divisionale, revoca o rate limit.
5. **Cancellazione:** non esistono RPC o semantica cooperativa di cancellazione nella migration.
6. **Versionamento payload:** manca un campo obbligatorio di versione schema del payload e la relativa validazione.
7. **Verifica PostgreSQL:** mancano test d'integrazione su staging per claim concorrenti, idempotenza, lease scadute, token obsoleti, retry/dead-letter e privilegi/RLS.
8. **Load test:** non ci sono misure di throughput, p95, queue lag, memoria o carico DB ai livelli previsti.
9. **Documentazione worker:** `docs/CASHUP_BRAIN_WORKER_STAGED_ROLLOUT_2027-01-02.md` descrive un solo handler `cashup.task.review`, mentre il codice corrente include anche `cashup.division.review` e `cashup.supervisor.review`.

## Decisione tecnica
**NO-GO per migration live, deploy o enqueue.** Prima occorre implementare i gate mancanti nel branch, allineare la documentazione, aggiungere test PostgreSQL reali e ottenere CI sul nuovo head. Dopo il PASS, il percorso resta: progetto staging isolato, migration staging, test negativi/concorrenti, un solo canary deterministico e verifica dei log. Produzione resta separata e richiede un controllo esplicito finale.

## Limiti di questa verifica
Questo documento registra solo file e metadati letti dal branch e i workflow run restituiti per l'head indicato. Non certifica che il codice sia corretto in ogni scenario e non dichiara agenti o supervisori attivi. Nessun segreto, provider AI, spesa o autonomia è stato configurato o attivato.


## Follow-up implementation tranche — 2 January 2027
The branch now contains an initial implementation for several previously open gates:
- metadata-only lifecycle audit with mutation/truncate guard;
- stable registered worker identity, revocation flag, division/task allowlists and batch cap;
- serialized round-robin division dispatch plus per-division active-job limits;
- explicit payload schema version 1;
- founder cancellation before lease;
- bounded exponential retry with jitter.

These are code-level additions, not verified database behavior. The static contract test was expanded, but no PostgreSQL integration/concurrency/negative-privilege test has yet run. Registry provisioning and worker secret configuration are intentionally absent; no migration/deploy/enqueue has occurred. The technical decision remains **NO-GO** until SQL syntax and behavior are proven against an isolated PostgreSQL/Supabase staging project, security grants are tested, load limits are measured, and the worker rollout document is kept aligned.


## Isolated PostgreSQL integration and exact-head CI — 2 January 2027
- Added `scripts/test-brain-durable-queue-postgres.sql` and a dedicated PostgreSQL 16 service job in `.github/workflows/brain-scale-validation.yml`.
- GitHub Actions BRAIN scale validation run `53301340783` on PR head `7c024aaa118f69c3372780eb81d8c8d521a0a4be`: both `synthetic-catalogue` and `postgres-integration` PASS.
- PostgreSQL integration PASS covers migration execution on an isolated PostgreSQL 16 fixture, idempotency, round-robin division dispatch, worker scope/revocation, per-division cap, lease-token fencing, retry+jitter, founder cancellation, emergency stop, function grants and append-only audit UPDATE/DELETE/TRUNCATE protection.
- Exact-head product workspace checks run `53301340858`: `product-workspaces` and `ecosystem-expanded-contracts` PASS. Dependency security run `53301340795`, job `audit`, PASS.
- These are automated CI results on isolated PostgreSQL and repository contracts; they are not a Supabase staging canary, production rollout, worker runtime or proof of scale/load capacity. Supabase live migration remains unapplied; worker remains undeployed; no identity row/secret/provider is provisioned. NO-GO for live activation remains until Supabase staging, load testing and independent review pass.

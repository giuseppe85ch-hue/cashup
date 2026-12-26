# CASHUP — riconciliazione puntuale registry, specifiche e gate CI
Data: 25 dicembre 2026  
Branch verificato: `integration/cashup-main-sync-2026-12-24`  
Head di partenza: `e381e1c189720611a9a46e251e1dc9f7f5b1e835`  
PR #32: open, draft, non merged; 574 file modificati al momento della verifica.

## 1. Fonti lette direttamente
- `ecosystem/modules.json`
- `ecosystem/module-specifications.json`
- `ecosystem/api-contracts.json`
- `scripts/validate-ecosystem-registry.mjs`
- `scripts/validate-ecosystem-implementation.mjs`
- `scripts/test-ecosystem-readiness.cjs`
- `supabase/migrations/20261215051000_cashup_registry_complete_84_modules.sql`
- `.github/workflows/product-workspaces.yml`
I contenuti sono stati letti dal branch indicato. Questo audit non dichiara che ogni file della PR o ogni modulo sia stato revisionato.

## 2. Conteggi strutturali riconfermati
- Registry applicativo: 84 moduli, ID univoci.
- Specifiche: 84 moduli, nessun ID mancante o extra rispetto al registry.
- Workspaces descritti: 420 (5 per specifica).
- Contratti API/domain model: 84 (controllo del validator di implementazione).
- Stato registry: 1 active, 10 beta, 73 planned.
- Stato readiness delle specifiche: 1 active, 2 beta, 81 planned.
Questi conteggi descrivono registri e template, non 84 prodotti completi né 420 applicazioni operative.

## 3. Otto discrepanze puntuali
Il confronto diretto tra `modules.json` e `module-specifications.json` ha trovato esattamente otto ID presenti in entrambi, ma con `status=beta` nel registry e `readiness=planned` nella specifica. Anche le route differiscono: il registry punta a pagine desk dedicate sotto `/ecosystem/`, mentre la specifica punta a route workspace più brevi.

| moduleId | Registry status | Spec readiness | Registry route | Spec route |
|---|---|---|---|---|
| security-continuity-desk | beta | planned | /ecosystem/security-continuity-desk.html | /security |
| international-compliance-readiness | beta | planned | /ecosystem/international-compliance-desk.html | /compliance |
| notice-appeals-desk | beta | planned | /ecosystem/notice-appeals-desk.html | /appeals |
| anti-fraud-reward-protection | beta | planned | /ecosystem/anti-fraud-reward-protection-desk.html | /anti-fraud |
| monetization-control-center | beta | planned | /ecosystem/monetization-control-center.html | /monetization |
| revenue-settlement-reconciliation | beta | planned | /ecosystem/revenue-settlement-reconciliation.html | /reconciliation |
| pricing-unit-economics | beta | planned | /ecosystem/pricing-unit-economics.html | /unit-economics |
| financial-commerce-reconciliation | beta | planned | /ecosystem/financial-commerce-reconciliation.html | /financial-reconciliation |

### Interpretazione provvisoria, non correzione
La migrazione SQL `20261215051000` inserisce gli otto moduli con stato beta e route desk dedicate; le descrizioni specificano che sono registri/prototipi locali, non enforcement o transazioni live. Il validator `validate-ecosystem-registry.mjs` controlla che SQL e `modules.json` coincidano su ID, titolo, descrizione, route e status, e richiede che gli otto moduli aggiunti dalla migrazione siano beta. La specifica usa invece `readiness` e route workspace: non è dimostrato che questi campi abbiano semantica identica a status/path del registry.

Non modificare arbitrariamente i valori. La decisione corretta richiede una definizione canonica dei campi:
1. `status`: disponibilità/registrazione del modulo nell'app e nella directory;
2. `readiness`: maturità funzionale e qualità del modulo;
3. `path` vs `route`: pagina di accesso/desk vs workspace operativa.
Questa distinzione è un'ipotesi di modello da approvare/verificare con i contratti e le UI; non è una decisione utente già approvata. Fino alla risoluzione, mantenere entrambi i valori e mostrare la discrepanza.

## 4. Lacuna nei controlli automatici osservati
- `validate-ecosystem-registry.mjs` verifica la coerenza SQL ↔ registry.
- `validate-ecosystem-implementation.mjs` verifica quantità, unicità, cinque workspace per modulo, API contracts, requisiti giochi e caratteristiche del workspace; non confronta status/readiness né route tra registry e specifiche.
- `test-ecosystem-readiness.cjs` verifica token/UI e sintassi dello script inline; non confronta la semantica dei campi fra i due registri.
Quindi i controlli citati non chiudono la riconciliazione a tre fonti (SQL, registry, specifiche). Serve un test dedicato dopo aver approvato la semantica canonica; prima si deve evitare un test che codifichi come verità una delle due interpretazioni.

## 5. CI e stato PR fotografati durante questa verifica
- Head branch/PR: `e381e1c189720611a9a46e251e1dc9f7f5b1e835`.
- PR #32: open, draft, non merged, mergeable true; 2.253 commit, 574 file modificati.
- Product workspace checks: completed / success (run 51692933607).
- Dependency security verification: completed / success (run 51692933608).
- Native app validation: in progress (run 51692933618); `expo-check` success, `android-release` ancora in progress.
- Cross-platform checks: pending (run 51692933585); non sono disponibili job completati in quella lettura.
Non dichiarare CI complessiva verde né release certificata.

## 6. Repository e limiti del recupero
- Tree ricorsivo: 663 entry, `truncated=false`; snapshot precedente da 662 entry è superato.
- PR #32: 574 file cambiati; l'elenco completo dei nomi è stato recuperato. Questo non significa che patch e contenuto di tutti i 574 file siano stati revisionati.
- Nessuna modifica a main, nessun merge, deploy, migrazione Supabase live, pagamento, provider, contratto o spesa eseguiti.
- La verifica è read-only salvo la scrittura di questo audit e degli indici documentali sul branch di integrazione.

## 7. Azioni successive
1. Definire e approvare il significato di `status`, `readiness`, `path` e `route`.
2. Aggiornare in modo coordinato registry, specifiche, SQL/migrazioni e test, preservando la storia e senza alterare lo stato live.
3. Aggiungere un controllo CI che confronti i campi secondo la semantica approvata e segnali differenze inattese.
4. Verificare tutte le route reali e i link di directory/workspace.
5. Rieseguire CI sul nuovo head e leggere job/log completi, inclusi Android e cross-platform.
6. Proseguire la revisione per gruppi di file della PR e la revisione contenutistica dei 102 artefatti Library; gli inventari e le ricerche semantiche non sostituiscono la lettura di ogni artefatto.

## 8. Stato
**Salvato come audit di riconciliazione verificabile.** Le otto differenze restano aperte deliberatamente: non sono state “risolte” con una modifica arbitraria. Questo documento registra evidenze e prossime azioni, non certifica il completamento assoluto dell'intero ecosistema.

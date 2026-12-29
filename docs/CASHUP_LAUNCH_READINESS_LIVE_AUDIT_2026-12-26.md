# CASHUP — audit live di prontezza al lancio
**Data verifica:** 26 dicembre 2026  
**Tipo:** sola lettura — Supabase produzione  
**Progetto:** `fzcricigqqpzcujrenkf` · regione `eu-west-1` · PostgreSQL 17.12 · stato `ACTIVE_HEALTHY`  
**Riferimento repository:** branch `integration/cashup-main-sync-2026-12-24`; PR #32 non merged.

## 1. Risultato sintetico
Il progetto Supabase è attivo e le tabelle core osservate hanno RLS abilitata. Tuttavia, l'ambiente live è ancora fermo alla cronologia di 16 migrazioni fino al 14/12/2026; le migrazioni successive presenti nel branch non risultano applicate. L'Edge Function di cancellazione account richiamata dall'interfaccia non è presente fra le funzioni live. Non risultano funzioni di pagamento o wallet monetario attive.

## 2. Database e RLS osservati
- Migrazioni live: 16; ultima versione `20261214142151` (`harden_cashup_definer_search_paths`).
- Tabelle osservate nel catalogo public: tutte quelle restituite dall'audit hanno RLS abilitata.
- Tabelle core presenti: `profiles`, `cashup_daily_steps`, `daily_steps`, `points_ledger`, `cashup_mission_verifications`, `cashup_ad_reward_events`, `cashup_engagement_daily`, `cashup_notification_preferences`.
- `profiles`: policy SELECT/INSERT/UPDATE limitate all'utente proprietario.
- `cashup_daily_steps`: policy SELECT/INSERT/UPDATE limitate all'utente proprietario. La possibilità dell'utente di aggiornare il proprio totale significa che il dato non è prova anti-frode e non deve generare punti riscattabili o denaro.
- `daily_steps`: policy osservata di sola lettura owner-scoped per authenticated.
- `points_ledger`: policy osservata di sola lettura owner-scoped; nessuna policy client di scrittura osservata.
- `cashup_mission_verifications`: policy osservata di sola lettura owner-scoped.
- `cashup_ad_reward_events`: policy osservata di sola lettura owner-scoped.
- Le funzioni SQL `cashup_claim_verified_ad_reward`, `cashup_claim_verified_mission` e `cashup_record_app_visit` risultano SECURITY DEFINER ed eseguibili da authenticated. Il codice branch delle funzioni claim include controlli `auth.uid()`, ownership e stato verified; resta comunque necessario documentare la scelta e verificare grants, invarianti e comportamento live.

## 3. Edge Functions live
Sono risultate ACTIVE quattro funzioni:
- `cashup-brain-status` (versione 4)
- `cashup-ad-reward-verify` (versione 1)
- `cashup-brain-ai-review` (versione 2)
- `cashup-brain-free-planner` (versione 3)

**Blocco P0:** `cashup-account-delete` è presente nel branch ma non compare nell'elenco delle funzioni live. L'interfaccia `index.html` la invoca. Finché non viene distribuita e collaudata su account usa-e-getta, la cancellazione account mostrata nella UI non è da considerare operativa.

## 4. Pagamenti, wallet e premi
- Non è stato osservato alcun provider di pagamento attivo o Edge Function di checkout/payment.
- Le migrazioni del financial core, commerce e orders presenti nel branch non sono nella cronologia live osservata.
- Il wallet attuale dell'interfaccia è dichiaratamente dimostrativo; non esiste prova di saldo monetario o payout operativo.
- Il ledger punti esiste, ma la UI corrente mantiene i punti sospesi e il flusso di verifica missioni/steps non è esposto come percorso utente completo.
- La funzione di verifica rewarded-ad è live, ma l'attivazione commerciale richiede segreto/provider configurato, test callback firmato e gate partner; nessuna ricompensa va presentata come disponibile senza prova.

## 5. Avvisi Supabase
Il controllo issues/security ha restituito:
1. `auth_leaked_password_protection`: protezione password compromesse disabilitata.
2. Avvisi per le tre funzioni SECURITY DEFINER accessibili ad authenticated elencate sopra.

Il controllo security/performance/health risulta completato, ma gli avvisi non sono automaticamente risolti. La protezione password deve essere attivata nelle impostazioni Auth prima del lancio pubblico. Le funzioni SECURITY DEFINER richiedono revisione di grants, necessità e test owner-isolation; non rimuovere i permessi alla cieca perché i flussi possono dipendere da essi.

## 6. Gate prioritari prima del lancio
1. Preparare e collaudare la funzione di cancellazione account, inclusi revoca sessioni, CORS allowlist, retention e test su account usa-e-getta; distribuzione live solo con autorizzazione esplicita.
2. Attivare e verificare leaked-password protection in Auth.
3. Riconciliare le migrazioni branch/live; applicare migrazioni solo dopo backup, revisione, staging e autorizzazione esplicita.
4. Definire un flusso server-side verificabile per passi/missioni e punti; non fidarsi di totali modificabili dal client.
5. Presentare wallet come punti/registro non monetario finché provider, ledger, riconciliazione e autorizzazioni non sono live.
6. CASHUP PAY in sandbox; pagamenti reali disabilitati finché provider e gate non sono approvati.
7. Test E2E di signup, conferma email, login, profilo, recupero account, cancellazione e RLS.

## 7. Limiti della verifica
Audit read-only su metadati, policy, migrazioni, funzioni e issues; nessun record personale è stato letto, nessuna migrazione o impostazione è stata modificata, nessuna Edge Function è stata distribuita. Le informazioni sono uno snapshot del 26/12/2026 e vanno ricontrollate prima del go/no-go.

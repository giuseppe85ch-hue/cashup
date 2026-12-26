# CASHUP — audit Supabase live, RLS, funzioni e cancellazione account
**Data verifica:** 24 dicembre 2026  
**Progetto:** `fzcricigqqpzcujrenkf` — `ACTIVE_HEALTHY`, regione `eu-west-1`, PostgreSQL `17.12.0.000`.  
**Tipo:** lettura e query SELECT; nessuna modifica al database, alle funzioni o alle impostazioni.

## 1. Stato verificato
- 20 tabelle applicative tra `public` e `private`; tutte hanno RLS attivo.
- 16 tabelle hanno anche FORCE RLS. Quattro hanno RLS ma non FORCE RLS: `cashup_ad_reward_events`, `cashup_engagement_daily`, `cashup_mission_verifications`, `cashup_notification_preferences`. Non è stata modificata la configurazione; valutare se FORCE RLS è necessario per il modello di proprietà e i ruoli effettivi.
- 16 migrazioni sono registrate nella migration history, dalla versione `20261119002027` a `20261214142151`.
- La lista comprende hardening BRAIN, MFA AAL2, catalogo 550 agenti, daily steps, `player_progress_saves`, engagement/rewards/notifications e hardening search_path.
- Le migrazioni iniziali BRAIN 0001–0003 non compaiono nella history remota; il registro storico indica che furono applicate manualmente. Non usare `db push`, reset o migrazioni di baseline finché non è stata risolta la divergenza.
- Le tabelle `player_game_progress` e `player_content_progress` esistono live, entrambe con RLS/FORCE RLS e quattro policy owner-scoped ciascuna. Conteggio attuale: 1 salvataggio gioco, 0 progressi contenuto. La migrazione storica `player_progress_saves` risulta registrata: non riapplicare il file SQL della vecchia PR #3.
- Il ramo PR #32 contiene anche `games/cloud-progress.js` e `games/index.html` lo carica; il modulo invoca `public.cashup_save_game_progress(...)`. La funzione NON esiste nel database live al controllo (query su `pg_proc` senza risultati) e la migrazione `20261222130000_cashup_atomic_game_progress` non compare nella migration history live. Quindi la sincronizzazione cloud dei progressi non è ancora operativa: il modulo può mostrare errore di sincronizzazione e mantenere il progresso locale. Non applicare la migrazione live senza approvazione e test.

## 2. CASHUP BRAIN live
- `public.brain_agents`: 550 record, tutti `planned`; 263 `read_only`, 287 `approval_required`; 0 `active`, 0 `testing`.
- `private.brain_agent_specs`: 550 record, tutti `designed`.
- La tabella privata è RLS + FORCE RLS e ha policy `brain_agent_specs_deny_all`; il catalogo pubblico BRAIN è protetto da policy founder e dalla funzione privata `brain_is_founder()`.
- Impostazioni live: `autonomy_enabled=false`; `emergency_stop=true`; `max_automated_spend_eur=0`; approvazione umana per azioni finanziarie e ad alto rischio = true.
- `brain_approvals`: 0 righe; `brain_tasks`: 0 righe.
- Quindi il catalogo dei 550 agenti è presente, ma non è una flotta operativa. Nessuna attivazione è stata effettuata.

## 3. Edge Functions live
Sono presenti quattro funzioni attive:
1. `cashup-brain-status` v4, JWT obbligatorio: GET read-only, sessione AAL2, controllo fondatore attivo, CORS limitato all'origine CASHUP.
2. `cashup-brain-ai-review` v2, JWT obbligatorio: AAL2 e fondatore attivo; il codice ha un percorso opzionale verso un modello Cloudflare Workers AI hard-coded, ma richiede `CASHUP_BRAIN_AI_ENABLED=true` e credenziali Cloudflare. Lo stato di queste variabili/secret non è stato letto. Non è una flotta agenti: è un endpoint consultivo singolo e non dovrebbe essere abilitato senza verifica del flag, controllo budget, rate limit e approvazione.
3. `cashup-brain-free-planner` v3, JWT obbligatorio: pianificatore deterministico dry-run, dichiara di non chiamare modelli o servizi esterni e non modificare database.
4. `cashup-ad-reward-verify` v1, `verify_jwt=false`: webhook pubblico autenticato tramite HMAC-SHA256 con secret server-side, campi validati e idempotenza tramite unique(provider, provider_event_id). Il codice restituisce errore 503 se il secret o le credenziali Supabase mancano.

### Verifiche aggiuntive webhook ads
- CORS del webhook è `*`; per un callback server-to-server non equivale da solo a un bypass HMAC, ma è opportuno restringere gli origin browser se non servono.
- Il payload firmato non include timestamp/finestra di validità; l'unicità `(provider, provider_event_id)` blocca la duplicazione dello stesso evento, ma resta da verificare la protezione contro replay di eventi diversi/riutilizzo di payload e la rotazione del secret.
- Il provider, l'evento e i punti sono firmati insieme; punti limitati a 1–100. Nessun evento live presente nella tabella al momento del controllo.
- Non è stato verificato che `CASHUP_AD_PROVIDER_SECRET` sia configurato, né è stato chiamato il webhook.

## 4. Security Advisor — avvisi correnti
La verifica Supabase restituisce controlli security, performance e health completi e nessun finding critico nella risposta, ma segnala:
- 1 warning: Leaked Password Protection disattivata. Verificare disponibilità sul piano attuale; nessun upgrade è autorizzato.
- 3 warning per funzioni SECURITY DEFINER eseguibili da `authenticated`: `cashup_claim_verified_ad_reward(uuid)`, `cashup_claim_verified_mission(text)`, `cashup_record_app_visit()`.
  - Le definizioni sono state lette: tutte verificano `auth.uid()` non nullo e usano search_path fissato (`pg_catalog, auth, pg_temp`).
  - Le prime due leggono una sola verifica dell'utente autenticato con stato `verified`, bloccano la riga, inseriscono punti nel ledger e segnano `claimed_at`; la terza aggiorna soltanto il contatore visite giornaliere con cap 3 e non assegna punti.
  - Il warning va mantenuto documentato e coperto da test. Non revocare EXECUTE né cambiare SECURITY DEFINER senza sostituire i flussi in modo testato.
- 13 warning informativi per indici non ancora usati. Non eliminarli automaticamente: il volume del progetto è ancora basso e l'uso degli indici può cambiare.
- Il fatto che un controllo sia warning e non critical non equivale a certificazione di sicurezza.

## 5. RLS, grants e accessi
- Le tabelle BRAIN sono tutte RLS + FORCE RLS; la tabella privata `brain_agent_specs` ha policy default-deny per i ruoli API.
- Le policy BRAIN consentono lettura/operazioni soltanto al fondatore verificato; `brain_tasks` limita l'inserimento a task pending/core creati dall'utente autenticato.
- Progressi giochi/media sono owner-scoped su SELECT/INSERT/UPDATE/DELETE.
- Wallet/ledger, commissioni, click affiliate, passi, missioni e ricompense hanno accessi client prevalentemente read-only o limitati; i privilegi client su punti non includono INSERT/UPDATE.
- Nessun grant diretto a `anon` è emerso nella lista dei grants applicativi; `authenticated` ha privilegi per tabella coerenti con le policy esaminate.

## 6. Account deletion — blocco reale confermato
La verifica delle FK verso `auth.users` conferma vincoli `NO ACTION` senza regola di cancellazione su:
- `brain_approvals.requested_by`
- `brain_approvals.decided_by`
- `brain_audit_log.actor_user_id`
- `brain_memory.created_by`
- `brain_settings.updated_by`
- `brain_tasks.created_by`

Altre relazioni hanno CASCADE o SET NULL. Le sei FK sopra possono impedire la cancellazione Auth se riferiscono l'utente. Serve una decisione esplicita di anonimizzazione/retention per audit e storico; non eliminare la storia di sicurezza senza policy. La migrazione proposta nel branch per l'account deletion non compare tra le 16 migrazioni live. La funzione `cashup-account-delete` non compare nell'elenco delle quattro Edge Functions live. Pertanto la cancellazione account non è attiva in produzione.

## 7. Dati presenti — solo conteggi aggregati
- Profili: 1.
- Brain agents/specs: 550/550.
- Brain memory: 5; approvals e tasks: 0.
- Player game progress: 1; player content progress: 0.
- Punti ledger: 0; commissioni: 0; eventi ad reward: 0; verifiche missioni: 0.
- Non è stata letta né riportata alcuna email, nome, ID utente o contenuto personale.

- Nel ramo PR #32 è stato aggiunto `supabase/tests/game_progress_rpc_postgres_test.sql` e il job CI `game-progress-postgres-test`, che verificano RLS owner-scoped, SECURITY INVOKER, idempotent/atomic best-score merge e validazione input. Esito ancora da attendere sul workflow CI.

## 8. Azioni necessarie, senza eseguirle automaticamente
1. Risolvere le FK NO ACTION e la policy di retention/anonymization per account deletion.
2. Aggiungere e collaudare la funzione di cancellazione account in ambiente controllato; verificare Storage, sessioni e audit.
3. Verificare il flag `CASHUP_BRAIN_AI_ENABLED` e la presenza/assenza dei secret senza esporre valori; aggiungere controllo di budget/rate limit prima di qualsiasi uso.
4. Completare test HMAC, idempotenza, replay, secret rotation e provider allowlist prima di attivare rewarded ads.
5. Valutare FORCE RLS sulle quattro tabelle che oggi hanno solo RLS, con test di regressione.
6. Conservare i tre SECURITY DEFINER con accesso authenticated solo se il threat review e i test dimostrano che l'uso è intenzionale e sicuro.
7. Riconciliare la migration history manuale iniziale senza rieseguire DDL.
8. Eseguire backup/restore verificato e test account sacrificabile prima di un rilascio.

## 9. Confini dell'audit
Sono state eseguite soltanto letture di progetto, schema, migration history, Edge Function source, issue/advisors e query SELECT. Nessuna migrazione, modifica SQL, modifica RLS, modifica Auth, deploy Edge Function, lettura di secret, cancellazione account o spesa è stata eseguita.


## Addendum verifica live ripetuta — 24 dicembre 2026, 19:28 UTC
Questa sezione aggiorna la fotografia precedente con chiamate read-only al progetto Supabase live `fzcricigqqpzcujrenkf`. Nessun DDL, DML, deploy, modifica Auth/RLS, lettura di secret o spesa è stata eseguita.

### Stato e migrazioni
- Progetto `ACTIVE_HEALTHY`, regione `eu-west-1`, PostgreSQL `17.12.0.000`.
- Migration history restituisce ancora 16 migrazioni applicate, ultima `20261214142151_harden_cashup_definer_search_paths`. La divergenza storica delle prime migrazioni BRAIN e l'assenza live della migrazione `20261222130000_cashup_atomic_game_progress` restano da risolvere; non fare reset/db push.
- Quattro Edge Functions risultano ACTIVE: `cashup-ad-reward-verify` v1 (JWT off, HMAC nel codice), `cashup-brain-status` v4, `cashup-brain-ai-review` v2, `cashup-brain-free-planner` v3. Non è presente `cashup-account-delete` nell'elenco.

### RLS e tabelle applicative
Query read-only su `pg_class` e `pg_policy`: 20 tabelle applicative tra public/private; tutte con RLS attivo; 16 anche con FORCE RLS; quattro senza FORCE RLS: `cashup_ad_reward_events`, `cashup_engagement_daily`, `cashup_mission_verifications`, `cashup_notification_preferences`. Tutte le 20 tabelle hanno almeno una policy.

### BRAIN e dati aggregati
- 550 `brain_agents`, tutti `planned`; 0 active, 0 testing; 0 approvals, 0 tasks.
- Progressi giochi: 1; progressi contenuto: 0; punti ledger: 0; commissioni: 0.
- Le impostazioni storiche documentate restano `autonomy_enabled=false`, emergency stop true e max automated spend €0; non è stata chiesta né eseguita attivazione.

### Funzioni e sicurezza
- La query a `pg_proc` non trova `public.cashup_save_game_progress`; trova invece tre funzioni SECURITY DEFINER: `cashup_claim_verified_ad_reward(uuid)`, `cashup_claim_verified_mission(text)`, `cashup_record_app_visit()`.
- Supabase Issues API: nessun finding critical restituito; un warning Leaked Password Protection disattivata; tre warning per le funzioni SECURITY DEFINER eseguibili da authenticated; 13 warning informativi per indici non usati. Warning non equivale a certificazione di sicurezza.
- Sei foreign key verso `auth.users` restano `ON DELETE NO ACTION`: brain_approvals (requested_by, decided_by), brain_audit_log.actor_user_id, brain_memory.created_by, brain_settings.updated_by, brain_tasks.created_by. L'account deletion continua a essere un blocco reale e non va implementata senza decisione di retention/anonymization.

### Conclusione operativa
La base dati esiste ed è protetta da RLS, ma non è una piattaforma CASHUP finanziaria o di gioco completamente operativa. La sincronizzazione cloud dei progressi non è attiva; il sistema account deletion non è attivo; gli agenti BRAIN sono solo planned; i flussi premi/commissioni non mostrano eventi/ledger/commissioni. Nessuna modifica live è stata effettuata.

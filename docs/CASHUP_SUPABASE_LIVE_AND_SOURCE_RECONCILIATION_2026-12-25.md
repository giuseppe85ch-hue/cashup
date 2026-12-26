# CASHUP — riconciliazione Supabase live, sorgenti, migrazioni e sicurezza
Data: 25 dicembre 2026  
Branch: `integration/cashup-main-sync-2026-12-24`  
Progetto Supabase: stato ACTIVE_HEALTHY, regione eu-west-1, PostgreSQL 17.12.0.000.  
Verifica esclusivamente read-only sul progetto live; modifiche effettuate soltanto ai sorgenti/documenti del branch GitHub.

## 1. Database live — fotografia verificata
- Tabelle nello schema public: **19**.
- RLS abilitata: **19/19**.
- FORCE ROW LEVEL SECURITY: **15/19**.
- Quattro tabelle con RLS ma senza FORCE RLS: `cashup_ad_reward_events`, `cashup_engagement_daily`, `cashup_mission_verifications`, `cashup_notification_preferences`.
- Le grants client rilevate sono limitate al ruolo authenticated e alle operazioni specifiche; nessuna grant anon è risultata nell'elenco interrogato.
- Le policies esaminate sono per lo più owner-scoped; le tabelle BRAIN sono founder-scoped attraverso `private.brain_is_founder()`.
- Row counts sono bassi e rappresentano solo la fotografia del momento, non test di funzionalità.

## 2. Migration drift — blocco di riproducibilità
Il database live registra 16 migration version:
`20261119002027`, `20261119002108`, `20261119002430`, `20261119002949`, `20261119004219`, `20261119004450`, `20261119005006`, `20261119005321`, `20261119005502`, `20261119010607`, `20261119013429`, `20261119013450`, `20261119033726`, `20261119133641`, `20261119144226`, `20261214142151`.

Il branch contiene **17 migration SQL**, con versioni:
`20261215030000`, `20261215030100`, `20261215040000`, `20261215050000`, `20261215051000`, `20261215060000`, `20261215070000`, `20261220180000`, `20261220210000`, `20261221020000`, `20261221030000`, `20261221040000`, `20261221050000`, `20261221090000`, `20261221100000`, `20261221110000`, `20261222130000`.

**Nessuna versione coincide.** La cronologia live (19/11–14/12) non è rappresentata nella directory migrations del branch; le 17 migrazioni di branch sono successive e non risultano applicate al live. La Git history della directory recuperata mostra 91 commit a partire dal 15/12, senza le versioni di novembre. Il branch quindi non è una rappresentazione riproducibile completa dello schema live. Non applicare le 17 migrazioni finché non è stata ricostruita e verificata una baseline coerente; non ricreare manualmente versioni già registrate.

## 3. Edge Functions — deployed vs repository
### Live
Quattro funzioni risultano ACTIVE:
- `cashup-brain-free-planner` v3, verify_jwt=true.
- `cashup-brain-status` v4, verify_jwt=true.
- `cashup-ad-reward-verify` v1, verify_jwt=false.
- `cashup-brain-ai-review` v2, verify_jwt=true.

Le tre funzioni BRAIN richiedono identità autenticata, MFA AAL2 e accesso founder. Il planner è dry-run deterministico e dichiara di non cambiare database, non chiamare servizi esterni e non usare un modello AI. L'AI review mantiene la chiamata al provider disabilitata salvo flag esplicito e credenziali; nessuna attivazione o spesa è stata fatta.

### Repository
Prima del recupero erano presenti 12 cartelle Edge Function. Tre funzioni live BRAIN non avevano sorgenti tracciati. I sorgenti esatti recuperati dalle versioni live sono stati aggiunti al branch:
- `supabase/functions/cashup-brain-free-planner/index.ts` — live v3, SHA sorgente live `87cd3ebc5376b098cf75250dcc2157e61ccae2f29c5e065ffa807afd47f72e57`, commit recupero `c90acabd59479cd0b8cc9a07aeff4e6b8c9d430a`.
- `supabase/functions/cashup-brain-status/index.ts` — live v4, SHA sorgente live `3a17af66ecd880b03ec28ab8ebd50ca341bf1ec9b273edb453d7f9aeadc2bd11`, commit recupero `aec4f71dfe7293581b19a69b1498714bdb012f26`.
- `supabase/functions/cashup-brain-ai-review/index.ts` — live v2, SHA sorgente live `6863a2b65c8dd46137d8d7c10e2bca4ffaec2f7bd318eecbfcbdac8074dde2b0`, commit recupero `876384698fb7b4c74b3a24030dd3d2491967ea0a`.
Ora il repository contiene 15 cartelle funzione: 4 corrispondono a funzioni live, 11 sono sorgenti non presenti nell'elenco live. I tre sorgenti BRAIN sono stati recuperati senza deploy.

### Webhook rewarded ads — drift di versione e configurazione
La funzione live `cashup-ad-reward-verify` v1 verifica HMAC, ma il sorgente live letto non applica timestamp firmato né finestra anti-replay di 5 minuti. Il sorgente repository include invece `x-cashup-timestamp`, firma HMAC con timestamp canonico, finestra 300 secondi, payload massimo 16 KB, `Cache-Control: no-store` e gestione distinta degli errori. Il database ha indici univoci per l'idempotenza degli eventi.
È quindi un drift reale tra versione live e sorgente desiderato: nessun deploy è stato eseguito.

Il file `supabase/config.toml` prima indicava che solo lo scheduler disabilitava JWT, mentre la funzione live ad-reward è configurata `verify_jwt=false`. Corretto nel branch: sia `cashup-ad-reward-verify` sia `cashup-commerce-expire-reservations` hanno `verify_jwt=false`, perché usano autenticazione propria (HMAC/timestamp o secret header). Aggiornato `scripts/test-ad-reward-webhook.cjs` per controllare anche la configurazione.

## 4. BRAIN — stato live e salvaguardie
- Record agenti: **550**.
- Stato: **550 planned**, zero active/testing.
- Permessi: 263 read_only; 287 approval_required.
- `autonomy_enabled=false`.
- `emergency_stop=true`.
- `max_automated_spend_eur=0`.
- Approvazione umana per azioni finanziarie e ad alto rischio: true.
Nessun agente è stato attivato e nessun provider AI esterno è stato abilitato.

## 5. Sicurezza e advisors live
Risultati Supabase Advisors letti:
- Warning: leaked password protection disabilitata.
- Warning: tre funzioni SECURITY DEFINER eseguibili da authenticated: `cashup_claim_verified_ad_reward(uuid)`, `cashup_claim_verified_mission(text)`, `cashup_record_app_visit()`.
- I tre corpi funzione verificati richiedono `auth.uid()`; reward/mission sono filtrati sul proprietario autenticato e sullo stato verified/non-claimed. Non si presume automaticamente una vulnerabilità, ma serve una decisione documentata sull'esposizione e test cross-user; non modificare grants/definer senza analisi e approvazione.
- 13 indici risultano inutilizzati nella fotografia attuale; non rimuoverli solo sulla base di questo dato.
Tutte le categorie di check (security/performance/health) risultavano complete; i risultati sopra sono warning/info, non certificazione generale di sicurezza.

## 6. Account deletion — implementazione non ancora operativa
- `cashup-account-delete` esiste nel repository ma non è fra le quattro funzioni live.
- La migration branch `20261215040000_cashup_auth_account_deletion_history.sql` modifica i riferimenti storici BRAIN a `ON DELETE SET NULL`, ma non risulta applicata.
- Sul database live sono stati rilevati sei riferimenti BRAIN a `auth.users` con `ON DELETE NO ACTION`: requested_by/decided_by su brain_approvals, actor_user_id su brain_audit_log, created_by su brain_memory, updated_by su brain_settings, created_by su brain_tasks. La cancellazione Auth può quindi essere bloccata da questi riferimenti.
- Durante la lettura del sorgente account-delete è stato trovato un parser Bearer con escape errato (`\\s` letterale invece di whitespace). Corretto nel branch in `\s` e aggiunto un'asserzione dedicata a `scripts/test-account-deletion-function.cjs`.
- La correzione è solo nel repository; test runtime con account usa-e-getta, migrazione e deploy restano da fare. Non eseguire cancellazioni di account reali.

## 7. Game progress e commerce — funzioni assenti dal live
Query read-only sul database:
- `public.cashup_save_game_progress(uuid,text,bigint,bigint,bigint)`: assente dal live, anche se la migration `20261222130000` e i test sono nel branch.
- `player_game_progress` esiste e ha RLS; l'RPC atomica non è attiva.
- Tabelle ordini, trust reports e financial ledger cercate (`orders`, `cashup_commerce_orders`, `cashup_trust_reports`, `cashup_financial_ledger`) non risultano presenti.
- RPC per claim reward, claim mission e app visit sono presenti.
Il backend commerce/financial/trust del branch è quindi preparato come sorgente/migrazioni, ma non è deployato nel progetto live.

## 8. Modifiche branch effettuate in questa tranche
- Recuperati i tre sorgenti BRAIN dalle versioni live e aggiunti al repository (tre commit indicati sopra).
- Corretto il parser Bearer di `cashup-account-delete` e aggiunta asserzione test.
- Allineato `supabase/config.toml` al webhook HMAC e allo scheduler secret-authenticated.
- Aggiunto controllo config a `scripts/test-ad-reward-webhook.cjs`.
- Corretto il titolo dello step cross-platform che citava erroneamente 20M giochi launch e 6,5M mini-games: ora riflette 600 categorie di piano, 400 proposte, nessun launch gate numerico e 20K mini-games separati.
- Nessun deploy, migration apply, modifica database, provider activation o spesa.

## 9. Azioni di recupero successive
1. Cercare nella Library e nelle conversazioni le 16 migration SQL storiche applicate (19/11–14/12); ricostruirle byte-per-byte se disponibili e confrontarle con lo schema live.
2. Ricostruire una baseline versionata senza falsificare la migration history e senza applicare migrations già registrate.
3. Preparare una tabella diff per ciascuna delle 17 migrazioni branch: oggetti creati, dipendenze, conflitti, stato live, test e ordine.
4. Verificare in ambiente isolato l'account deletion, inclusi i sei FK e la revoca sessioni; solo successivamente chiedere autorizzazione per migrazione/deploy.
5. Confrontare il sorgente ad-reward live con quello repository e predisporre una release testata con replay window; nessun deploy senza autorizzazione.
6. Testare i tre SECURITY DEFINER con due utenti, verificando ownership e privilegi; decidere consapevolmente se mantenere warning o ridurre EXECUTE.
7. Attivare leaked-password protection solo con decisione esplicita e verifica UX.
8. Eseguire i test statici e PostgreSQL in ambiente disposable; registrare i log e non confondere test source con test runtime/live.

## 10. Stato
Audit live e sorgenti salvati. Tre sorgenti live BRAIN recuperati nel branch. Il database di produzione non è stato modificato. La divergenza della migration history, l'account deletion non deployata, l'RPC game progress assente e il webhook live non aggiornato sono evidenze aperte che impediscono di considerare Supabase completamente riconciliato.


## 11. Recupero Library e archivio storico — esito negativo documentato
Ricerca Library per le versioni live mancanti e per i nomi delle migrazioni:
- Recuperata e letta `CASHUP_scheda_stato_tecnico_2026-11-19.txt`: inventario tecnico, non backup. Riporta 12 nomi di migrazioni BRAIN, ma non il loro SQL. Dichiara esplicitamente che il dump completo non fu creato e che il backup richiedeva computer/Supabase CLI.
- Recuperato `CASHUP_backend_starter.zip`: contiene README e `schema.sql` del 17/11, schema iniziale dimostrativo (profiles, affiliate clicks, commissions, reward budget, points ledger, daily steps, redemptions), non le migrazioni effettivamente applicate tra 19/11 e 14/12.
- `CASHUP_mobile_supabase_v2.zip` e `CASHUP_mobile_v1.zip` contengono app/client files e non le migrazioni storiche.
- L'inventario Library completo non mostra file SQL autonomi; la ricerca semantica dei nomi/versioni non ha restituito le definizioni SQL mancanti.
- La ricerca nelle conversazioni recuperabili ha trovato la scheda tecnica del 19/11 e la dichiarazione che il backup completo non era stato eseguito; non ha trovato SQL, snippet, commit o riferimenti di file con le 16 definizioni.

Quindi **non è stato trovato un backup né il sorgente SQL originale delle 16 migrazioni live**. Non ricostruire SQL fingendo che sia l'originale. Il passo corretto è un export schema attuale controllato (DDL, funzioni, trigger, policies, grants, indici, constraints, enum e oggetti private) come baseline di ripristino distinta dalla storia delle migrazioni. L'export non potrà ricreare la cronologia originale né sostituire un backup dati.

## 12. Schema BRAIN privato
Il progetto live contiene anche `private.brain_agent_specs`: 550 righe, RLS abilitata, chiave `agent_key`, collegata a `public.brain_agents`. I record includono mission, boundaries, acceptance test, input/output contracts, allowed_tools, lifecycle_state, model/provider metadata. Il vincolo `max_spend_eur=0` è imposto a livello tabella; lifecycle default `designed`, con stati ammessi designed/validated/staged/operational/retired. Questo conferma che i 550 agenti sono schede/specification, non runtime attivi.


## 13. Snapshot DDL/metadata live recuperato
Creato `docs/CASHUP_SUPABASE_LIVE_SCHEMA_SNAPSHOT_2026-12-25.json` da query catalog read-only sul progetto live. Include 20 tabelle (19 public + private.brain_agent_specs), colonne/tipi/default/commenti, constraints, indici, flags RLS/FORCE RLS, policies, 9 funzioni e 5 trigger con definizioni e ACL/config dove disponibili. Non contiene righe applicative o dati utente. È una fotografia strutturale utile alla ricostruzione di una baseline; non è il dump dati e non ricrea le 16 migration storiche mancanti.


### 2.1 Nomi migration live confermati
La lettura diretta di `supabase_migrations.schema_migrations` restituisce le 16 coppie version/name:
| Version | Name |
|---|---|
| 20261119002027 | cashup_brain_least_privilege_hardening |
| 20261119002108 | cashup_rls_and_foreign_key_performance |
| 20261119002430 | cashup_brain_require_mfa_aal2 |
| 20261119002949 | cashup_public_tables_least_privilege |
| 20261119004219 | cashup_brain_atomic_mutations_audit_integrity |
| 20261119004450 | cashup_brain_minimal_client_grants_and_audit_triggers |
| 20261119005006 | cashup_brain_close_direct_write_and_audit_forgery |
| 20261119005321 | cashup_brain_invoker_task_rpc_column_grants |
| 20261119005502 | cashup_profile_and_step_write_lockdown |
| 20261119010607 | cashup_brain_expand_specialist_agent_catalog |
| 20261119013429 | cashup_brain_agent_specifications_catalog_550 |
| 20261119013450 | cashup_brain_agent_catalog_metadata_and_default_deny |
| 20261119033726 | create_cashup_daily_steps |
| 20261119133641 | player_progress_saves |
| 20261119144226 | cashup_engagement_rewards_notifications |
| 20261214142151 | harden_cashup_definer_search_paths |

Le prime 12 sono anche elencate nella scheda tecnica Library del 19/11; le ultime quattro risultano dal catalogo migration live ma non erano riportate in quella scheda. Nessuna delle 16 coppie è presente nella directory migrations del branch.


## 14. Archivi Library completi ispezionati
La revisione si è estesa a tutti i 15 ZIP Library, non soltanto ai tre pacchetti backend/mobile iniziali. Due schemi SQL del 17/11 sono stati recuperati: `CASHUP_backend_starter/schema.sql` e `CASHUP_pacchetto_completo/database/schema_iniziale.sql`. Sono starter schema, non migration baseline live. Gli altri archivi contengono progetti Android/Expo, prototipi e documenti di piano; nessuno contiene le 16 migration SQL applicate al live.
I requisiti e le decisioni storiche iniziali (MVP, soglie STEPS, country-by-country, obiettivo economico ipotetico 25.000 €/mese) sono conservati come storia, non sostituiscono le decisioni più recenti. Dettaglio: `docs/CASHUP_HISTORICAL_LIBRARY_ARCHIVES_AND_EARLY_DECISIONS_2026-12-25.md`.

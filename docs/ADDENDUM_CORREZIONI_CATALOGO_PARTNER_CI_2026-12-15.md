# CASHUP — Addendum correzioni di coerenza e verifica operativa
**Data:** 15 dicembre 2026  
**Branch operativo:** `feature/cashup-200k-games-200-launch`  
**Branch archivio:** `archive/master-history-2026-12-15`

## 1. Correzione del piano catalogo giochi
L'audit del branch operativo ha rilevato una contraddizione nei metadati di `games/catalog-350-categories-plan.json`:
- 600 categorie dichiarate;
- 100 categorie esistenti e 500 pianificate;
- 20.000 concept effettivamente catalogati;
- obiettivo strategico successivo di 2.000.000 concept;
- vecchio target globale 60.000 e schema categoria 001..400;
- in alcune categorie era indicato un target di 20.000, in altre 100.

La contraddizione è stata corretta nel branch `feature/cashup-200k-games-200-launch`:
- `target_concepts = 2.000.000`;
- 600 categorie, ID 001–600;
- categorie 001–200 con obiettivo 3.334 concept ciascuna;
- categorie 201–600 con obiettivo 3.333 concept ciascuna;
- somma verificata esattamente: 2.000.000;
- 20.000 concept effettivamente catalogati restano distinti dal target;
- 100 categorie popolate e 500 pianificate restano distinti;
- obiettivo 1.000 giochi completi al lancio distinto da 10 prototipi giocabili;
- giochi completi attualmente certificati nel registro: 0.

Commit che aggiornano il branch:
- piano categorie: `8ade849a94aa71f7672a41f3f3d27d4897c00672`;
- indice catalogo: `f8021cf56c596591bbcef851d9d644902fc99693`.

Verifica successiva del contenuto:
- categorie nel piano: 600;
- distribuzione: 200 categorie × 3.334 + 400 categorie × 3.333;
- totale obiettivo: 2.000.000 esatto;
- concept effettivi: 20.000;
- categorie popolate: 100;
- categorie pianificate: 500;
- target giochi completi al lancio: 1.000;
- prototipi giocabili riportati: 10.
La verifica strutturale è stata eseguita leggendo nuovamente entrambi i JSON dal branch. La nuova CI è stata avviata e, al momento della redazione, risultava in coda: non anticipare il suo esito.

## 2. Partnership verificate tramite Gmail
È stato creato un registro separato in `ADDENDUM_PARTNERSHIP_EMAIL_CI_AUDIT_2026-12-15.md`. Punti essenziali:
- AirOva: app/PWA/WebView dichiarate eleggibili, commissione 10% base con condizioni e limiti; nessuna registrazione o approvazione attestata.
- PlanJapan: 10% dichiarato, codice sconto 5%, feed JSON e pagamento mensile; approvazione del publisher richiesta, non attestata.
- Nomad: programma Impact, 10% nuovi clienti/5% esistenti dichiarati; CASHUP ha chiesto conferma su PWA/app e condizioni prima di registrarsi.
- NUMU: registrazione publisher dichiarata gratuita, commissione 25% su ordini completati, formati soprattutto editoriali; app/WebView da valutare individualmente quando live.
- Halo: accetta publisher solo dopo lancio e traffico reale.
- JNTO Dubai: fonti ufficiali e media kit; nessuna campagna aggiuntiva disponibile per i periodi indicati.
- Mediawrkz e i contatti DMS, GameDistribution, Everflow, ArabyAds: richieste inviate, nessuna risposta positiva attestata nella ricerca eseguita.

Nessun account partner è stato creato, nessun contratto accettato, nessuna spesa effettuata e nessun link commerciale pubblicato.

## 3. CI esaminata
Sul commit `1a3b69f6b3ff31df36606e0528ebafda7aa06fd0`:
- run native validation `49422490123`: successo; Expo Doctor, dipendenze, APK release, bundle incorporato e avvio su emulatore Android riusciti;
- run cross-platform `49422490139`: job Web/PWA riuscito, job iOS cancellato, workflow complessivo failure. Non è un test iOS completato.
- il test su emulatore non sostituisce la prova sullo Xiaomi Poco M7 fisico.

Dopo le correzioni al catalogo, sono stati avviati i run:
- native: `49430451974`;
- cross-platform: `49430451601`.
Al momento della verifica iniziale entrambi erano queued; il loro esito va recuperato in seguito.

## 4. Stato delle PR
- PR #28: aperta, draft, non merged. Contiene le modifiche applicative e i metadati catalogo corretti.
- PR #29: aperta, draft, non merged. Conserva gli addenda di archivio.
- Nessun merge in `main` e nessun deploy delle modifiche di PR è stato effettuato.

## 5. Prossime verifiche obbligatorie
1. Recuperare esito e log dei due nuovi workflow e correggere eventuali errori.
2. Verificare su dispositivo fisico Android il sensore, i falsi positivi, il conteggio a schermo spento, la persistenza e il riavvio.
3. Verificare la build iOS su runner macOS e, successivamente, su iPhone fisico con HealthKit.
4. Revisionare il codice del plugin nativo e la logica di lettura WebView; non attivare premi basati sui passi prima del test.
5. Verificare termini integrali dei partner prima di qualunque registrazione o pubblicazione.
6. Rivedere i gate di sicurezza, RLS, cancellazione account, wallet ledger, ad webhook, dipendenze e privacy prima di un rilascio commerciale.

## 6. Regola di accuratezza
Un obiettivo non è un risultato. Un concept non è un gioco completo. Una build su emulatore non è un test su dispositivo fisico. Un'email non è un contratto. Una candidatura non è un'approvazione. Una commissione nominale non è un ricavo finché una vendita valida non viene riconosciuta e pagata.

## 7. Deploy preview Cloudflare — distinguere commit pubblicati
Le notifiche Cloudflare Pages via GitHub hanno confermato deploy preview riusciti su commit precedenti:
- PR #28: commit `4f1c46a`, preview `https://feature-cashup-200k-games-20.cashup-859.pages.dev`.
- PR #29: commit `3438b27`, preview `https://archive-master-history-2026.cashup-859.pages.dev`.

Queste notifiche dimostrano che quei commit sono stati compilati e pubblicati come **preview di branch**, non che i commit più recenti siano già deployati e non che la produzione `main` sia stata aggiornata. I branch hanno ricevuto ulteriori commit dopo le notifiche; occorre una nuova conferma Cloudflare riferita all'head corrente prima di dichiarare aggiornate le rispettive preview.

## 8. Verifica diretta Supabase produzione — 15 dicembre 2026
Progetto rilevato: `fzcricigqqpzcujrenkf`, stato `ACTIVE_HEALTHY`, regione `eu-west-1`, PostgreSQL 17.12. Nessuna modifica al database è stata eseguita durante questa verifica.
- 20 tabelle rilevate tra schemi `public` e `private`; RLS risulta abilitato su tutte le 20.
- Nessun grant diretto a `anon` sulle tabelle controllate. I grant `authenticated` sono limitati: in prevalenza SELECT; INSERT/UPDATE soltanto per profilo, passi giornalieri e preferenze; DELETE per progressi di gioco/contenuti.
- 4 Edge Functions attive: `cashup-brain-status` (verify_jwt=true), `cashup-brain-ai-review` (true), `cashup-brain-free-planner` (true), `cashup-ad-reward-verify` (false, firma HMAC prevista nel codice).
- Migrazioni registrate: 16, incluse hardening RLS/least privilege, MFA AAL2, RPC atomiche/audit, lock-down scritture profilo/passi, 550 specifiche agenti e ricerca_path hardening.
- Supabase Issues: leaked-password protection disattivata (warning) e tre RPC SECURITY DEFINER eseguibili da authenticated (warning); 13 indici inutilizzati (info).
- Le tre RPC SECURITY DEFINER sono state ispezionate: `auth.uid()` obbligatorio, ownership limitata alla riga dell'utente, `search_path` fissato a `pg_catalog, auth, pg_temp`; i grant ad authenticated sono intenzionali per claim atomico di premi già verificati e conteggio visite. Non revocare senza sostituire i flussi.
- La leaked-password protection è indicata come non disponibile sul piano Free nel precedente audit; nessun upgrade è stato effettuato.
- Le tabelle hanno RLS, ma questo non equivale a test completo di ogni percorso, funzione, view o endpoint; mantenere i test per ogni nuova feature.

### Cancellazione account — dipendenze DB verificate
La lettura di `pg_constraint` ha rilevato cinque relazioni `NO ACTION` verso `auth.users`:
- `brain_approvals.requested_by` e `brain_approvals.decided_by`;
- `brain_audit_log.actor_user_id`;
- `brain_memory.created_by`;
- `brain_settings.updated_by`;
- `brain_tasks.created_by`.
Queste relazioni possono impedire la cancellazione Auth finché non viene progettata una strategia coerente di anonimizzazione/cancellazione e conservazione dell'audit. Le altre relazioni utente esaminate sono in gran parte CASCADE o SET NULL. Non è stato lanciato alcun DELETE e nessun vincolo è stato modificato.

### Collegamento app nativa ↔ sito web — gate importante
- `App.js` carica in modo fisso `https://cashup-859.pages.dev/` e limita la navigazione a quell'origine.
- La PR #28 modifica sia la bridge nativa `App.js` sia la pagina web `index.html`. La compilazione APK non dimostra che l'app stia caricando il nuovo `index.html`: finché il sito di produzione non contiene la versione corrispondente, l'APK può avviare il sito vecchio.
- Quindi il test d'integrazione deve avvenire solo dopo preview/deploy del commit corrispondente e deve verificare messaggi bridge in entrambe le direzioni. Il deploy preview Cloudflare visto in precedenza apparteneva a un commit più vecchio, non al commit corrente.

### CI — commit `f8021cf56c596591bbcef851d9d644902fc99693`
- Job Web/PWA: success.
- Job Expo checks: success.
- Build APK release: in corso durante la verifica.
- Job iOS project/bundle: queued.
- Nessuna prova fisica su Xiaomi Poco M7 o iPhone.
- Issue di tracking creata: https://github.com/giuseppe85ch-hue/cashup/issues/30

**Nessun deploy di produzione, merge, upgrade Supabase, modifica schema, attivazione partner o spesa eseguita.**

## 9. CASHUP BRAIN — stato vivo verificato nel database
Query read-only eseguite su Supabase il 15 dicembre:
- `public.brain_agents`: 550 righe.
- `private.brain_agent_specs`: 550 righe.
- Lifecycle di tutte le 550 specifiche: `designed`.
- Provider/modello assegnati: 0.
- Agenti con strumenti autorizzati: 0.
- Profili con spesa massima non zero: 0.
- Impostazioni: `autonomy_enabled=false`, `emergency_stop=true`, `max_automated_spend_eur=0`, approvazione umana per azioni finanziarie e ad alto rischio attiva.
Quindi i 550 sono specifiche progettate nel database, non 550 agenti AI attivi. Le funzioni BRAIN live sono consultive e/o dry-run, protette da JWT, MFA AAL2 e accesso founder. Nessuna chiamata a modello esterno va considerata attiva senza flag, credenziali e autorizzazione di spesa.

## 10. Reward ads — vincolo di idempotenza verificato
La funzione live `cashup-ad-reward-verify` è ACTIVE versione 1 con `verify_jwt=false` e codice HMAC-SHA256. La tabella `public.cashup_ad_reward_events` contiene un vincolo univoco su `(provider, provider_event_id)`; il duplicato esatto viene gestito come evento già ricevuto. La RPC di claim blocca la riga, richiede utente autenticato, stato verified e claimed_at nullo, inserisce il ledger e marca l'evento come claimed nella stessa transazione.
Resta da provare end-to-end: segreto configurato senza leggerlo/esporlo, provider reale, firma esatta, evento valido, firma errata, replay identico, ID diverso, claim concorrenti, ledger e riconciliazione. Il vincolo univoco protegge la ripetizione dello stesso event ID, non sostituisce un test completo del provider. Non è stato eseguito alcun test che assegni punti reali.

## 11. Tracciamento operativo
Issue P0 aperta per riunire i gate di rilascio, senza autorizzare merge, deploy, spesa o attivazione di pagamenti:
https://github.com/giuseppe85ch-hue/cashup/issues/30

## 12. Correzione del collegamento WebView e test preview — 15 dicembre
Nel branch applicativo PR #28:
- `App.js` usa `EXPO_PUBLIC_CASHUP_URL` quando fornito; altrimenti mantiene il sito di produzione come default.
- `TRUSTED_ORIGIN`, la navigazione consentita e `originWhitelist` sono derivati dalla stessa origine configurata, evitando che una build QA punti alla preview ma blocchi la navigazione per whitelist hardcoded.
- `index.html` espone il marker `cashup-native-steps-bridge=v2`.
- Il job CI Android imposta la preview di branch e attende che la pagina risponda con il marker v2 prima di compilare il pacchetto QA. Il test di emulatore deve quindi caricare la pagina Web corrispondente al codice nativo, non la produzione vecchia.
- Il default per una build store resta la produzione; la variabile di ambiente è un override di build, non un cambio del dominio di produzione.
- Questo elimina il disallineamento nel test automatico, ma non sostituisce la prova su Xiaomi Poco M7, la verifica dei falsi positivi, il test background/reboot o il controllo di produzione dopo merge autorizzato.

Commit applicativi interessati:
- configurazione URL/bridge e marker: `becb8da`, `18804ae`, `06d0e59`, `b53df3b`.
- Preview Cloudflare del commit `b53df3b`: build in corso nell'ultima lettura.
- Nuovi workflow associati al commit `b53df3b`: Web/PWA in esecuzione, iOS in coda, Android in attesa; non anticipare gli esiti.

## 13. Esito aggiornato CI e preview sul commit `b53df3bb938b0f28a3b206ee3927dcd83ed294c2`
Ultima verifica del 15 dicembre:
- Cloudflare Pages: **success** sul commit esatto; branch preview https://feature-cashup-200k-games-20.cashup-859.pages.dev.
- Web and PWA validation: **success** sul commit esatto.
- Nello stesso job sono riusciti il nuovo validatore giochi (20.000 concept, 600 ID, obiettivo 2 milioni), sintassi Web/JS, sito e manifest.
- Expo check: **success**; installazione dipendenze, validatore giochi, plugin contapassi, JS dei giochi, cloud progress, compatibilità dipendenze e Expo Doctor superati.
- Android release: job creato e in coda, non ancora compilato sul commit b53.
- iOS project/bundle: in coda, non ancora concluso.
- Test fisico Android/iOS: non eseguito.
La build Android QA, quando parte, deve attendere la preview e il marker bridge v2; il suo APK userà la preview. Il default di produzione rimane invariato per build store.

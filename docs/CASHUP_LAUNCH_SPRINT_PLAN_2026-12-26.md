# CASHUP — Piano sprint di lancio entro 30 giorni
**Versione:** 2026-12-26  
**Obiettivo:** release iniziale entro il **26 gennaio 2027** (target, subordinato ai gate go/no-go).  
**Repository:** `giuseppe85ch-hue/cashup`  
**Branch:** `integration/cashup-main-sync-2026-12-24`  
**Baseline verificata:** `2792b9fe10162027eae81bbd64cab5ed56abf426` — PR #32 OPEN / DRAFT / non merged.

## 1. Decisione operativa
La release iniziale non attende il completamento degli 84 moduli. Si completa e collauda soltanto il perimetro indispensabile per un CASHUP iniziale autentico e sicuro. L'intero ecosistema, i moduli, le divisioni, i cataloghi e le idee approvate restano conservati nella roadmap: questa priorità temporanea non è una riduzione del progetto.

**Perimetro congelato per questo sprint:** niente nuove sezioni accessorie, niente espansione giochi, niente nuovi prodotti laterali. CASHUP GAMES resta fuori dal lavoro di questo sprint, secondo l'ultima indicazione dell'utente.

## 2. Perimetro release
### P0 — obbligatorio
1. Account, autenticazione, profilo, recupero accesso e sessione.
2. CASHUP Steps: fonte sensore verificata, permessi, gestione riavvio/azzeramento giornaliero e controlli anti-manomissione; non introdurre correzioni arbitrarie al conteggio già confermato dall'utente.
3. Punti e missioni: regole deterministiche, idempotenza, limiti, storico e separazione tra punti e denaro.
4. Wallet iniziale: registro e storico coerenti; nessun saldo monetario custodito o payout senza gate specifici.
5. Sicurezza, privacy, consenso, cancellazione account, RLS/grants, logging e gestione incidenti.
6. Web/PWA: flusso principale completo, responsive, installabilità e gestione offline/errori.
7. Build Android riproducibile e test installazione/avvio su dispositivo reale, se il canale Android viene incluso nella release.

### P1 — solo se supera i gate entro la finestra
- Rewards e cashback esclusivamente partner-funded, con copertura incassata, regole, attribuzione, antifrode e condizioni chiare.
- CASHUP PAY: integrazione provider in sandbox e test end-to-end. Pagamenti reali soltanto dopo scelta e autorizzazione del provider, verifica legale/tecnica, credenziali, webhook firmati, riconciliazione, rimborsi e approvazione esplicita dell'attivazione.
- Marketplace: vetrina/offerte e catalogo iniziale; checkout e ordini reali soltanto se pagamento, venditori, resi, fiscalità e tutela consumatori sono verificati.
- Monetizzazione: predisposizione di affiliazioni/advertising; nessun contratto, spesa o provider a pagamento non autorizzato.

### Fuori dalla release iniziale
- Gli altri moduli dell'ecosistema, social/community, creator, media, AI agenti, travel, verticali, marketplace esteso, aste/live e ogni funzionalità non necessaria al flusso P0.
- iOS App Store e distribuzione OEM/Huawei: preparazione successiva, salvo prerequisiti e account già disponibili e verificati. Non bloccare la prima release web/PWA per questi canali.
- Nessun gioco nuovo in questo sprint; non riaprire il filone GAMES.

## 3. Sequenza temporale
### 26–29 dicembre — congelamento e triage
- Confermare scope, mappa dipendenze, baseline branch/PR e stato live.
- Separare errori reali di prodotto da test obsoleti o problemi di rete CI.
- Verificare accesso, profilo, Steps, stato backend e migrazioni già live; nessuna migrazione live.
- Definire matrice di test e criteri di accettazione P0.

### 30 dicembre–5 gennaio — core funzionante
- Chiudere account/profilo e flussi Steps.
- Completare punti, missioni e wallet non monetario con persistenza e test.
- Sistemare i blocchi di build e test senza disabilitare controlli utili o indebolire la sicurezza.

### 6–12 gennaio — servizi e integrazioni
- Rewards solo dietro copertura e controlli.
- PAY sandbox/provider-neutral, definizione dei webhook e riconciliazione.
- Marketplace limitato alla vetrina, salvo completamento verificato del checkout.
- Verifica privacy, cancellazione account e antifrode.

### 13–19 gennaio — hardening e prove
- Test end-to-end account → passi → punti → missioni → storico.
- Test RLS, permessi, duplicati, replay, errori di rete, backup/restore e cancellazione account.
- Test web/PWA su browser reali e Android su dispositivo fisico.
- Build release candidate riproducibile.

### 20–23 gennaio — regressione e release candidate
- Correzione bug bloccanti, test regressione e accessibilità.
- Verifica informativa privacy, termini, supporto, contatti e materiali di pubblicazione.
- Congelamento codice della release candidate.

### 24–26 gennaio — go/no-go e pubblicazione
- Pubblicare solo se tutti i criteri P0 sono superati.
- Canale primario: web/PWA. Android incluso solo se build, firma, installazione, policy e canale di distribuzione sono pronti.
- Store review e approvazioni esterne non sono garantibili: se ritardano, la release web/PWA non viene trattenuta, e lo store viene attivato appena approvato.

## 4. Gate go/no-go
Non si pubblica una funzione se:
- mostra dati simulati come reali;
- accredita punti o premi duplicati o non coperti;
- presenta wallet/pagamenti come denaro disponibile senza ledger, provider e autorizzazioni;
- non protegge dati e operazioni per proprietario/ruolo;
- non consente gestione degli errori, supporto e cancellazione account nei casi richiesti;
- fallisce i test critici o non è possibile riprodurre la build.

**Nessun lancio parziale ingannevole:** le funzioni non pronte restano nascoste/disabilitate con stato esplicito, non simulate.

## 5. Baseline CI osservata il 26/12/2026
Commit `2792b9fe10162027eae81bbd64cab5ed56abf426`, PR #32:
- Dependency security verification: SUCCESS (run 51980614010).
- PostgreSQL account deletion, shared commerce, trust report, orders/returns/settlements, game-progress isolation e financial ledger: i job esposti nella run 51980614034 risultano SUCCESS.
- Web/PWA validation: FAILURE nel test `scripts/test-game-taxonomy-expansion.cjs`; asserzione attende `null`, output effettivo `0` per `mainLaunchReadyGames`. È un controllo relativo al catalogo giochi, fuori scope sprint; va triagiato senza riaprire sviluppo GAMES e senza falsificare il test.
- Android release: FAILURE nella risoluzione di `com.google.code.gson:gson:2.9.1` per HTTP 429 Maven Central; il bundle JavaScript è stato generato correttamente, ma APK e test successivi non sono stati prodotti in quella run.
- Cross-platform checks: QUEUED allo snapshot.
- PR #32: 2.379 commit, 594 file modificati; non merged. Richiede revisione mirata del diff e CI sullo stesso head prima del rilascio.

Questi risultati sono uno snapshot, non uno stato permanente: ricontrollare le run prima del go/no-go.

## 6. Vincoli permanenti
- Nessuna spesa, abbonamento, provider a pagamento, contratto o contatto commerciale senza autorizzazione esplicita.
- Nessun merge su main, deploy di produzione, migrazione Supabase live, pagamento reale, payout, cashback o attivazione provider senza autorizzazione esplicita.
- Cashback e premi solo con copertura partner effettivamente incassata e riconciliata.
- Proprietà intellettuale CASHUP e intero ecosistema preservati.
- Ogni stato dichiarato deve essere supportato da commit, test, log o prova live; prototipo, UI, CI parziale e sandbox non equivalgono a produzione.

## 7. Criterio di successo
Entro il 26 gennaio 2027: un CASHUP iniziale utilizzabile attraverso il canale effettivamente pronto, con account, Steps, punti/missioni e storico affidabili, privacy e sicurezza verificate, build riproducibile e funzioni non pronte disabilitate. L'obiettivo temporale è aggressivo e dipende dai gate tecnici e dalle approvazioni esterne; non è una certificazione anticipata né una promessa di approvazione degli store.

# CASHUP — Addendum tecnico: giochi, BRAIN e STEPS
**Data di confronto:** 15 dicembre 2026  
**Fonti:** PR #28, branch `feature/cashup-200k-games-200-launch`; documenti di audit e registri del repository.  
**Destinazione:** branch archivio `archive/master-history-2026-12-15`.

## 1. Conteggi dei giochi: tre livelli distinti
- **Catalogo presente nel branch PR #28:** `games/catalog-index.json` dichiara 20.000 concept distribuiti in 19 file. Il documento di audit del 14 dicembre indica inoltre 600 categorie previste, delle quali 100 popolate e 500 pianificate. I due conteggi descrivono dimensioni diverse e non vanno confusi.
- **Obiettivo strategico successivo:** 2.000.000 schede/progetti distinti nel catalogo.
- **Obiettivo di lancio:** 1.000 giochi completi, giocabili e collaudati.
- **Prototipi nel branch PR #28:** il registro `games/PLAYABLE_GAMES.md` elenca 10 prototipi giocabili, ma li esclude espressamente dal conteggio dei giochi pronti per la produzione.
- Il documento di audit del 14 dicembre descriveva una fase precedente con quattro prototipi noti. Il registro aggiornato del branch elenca dieci; la differenza è cronologica e non va trattata come contraddizione senza data.
- Il catalogo da 20.000 concept è un artefatto del branch PR #28; non prova che siano già presenti due milioni di concept nel repository. I due milioni sono un obiettivo progressivo.

## 2. I dieci prototipi registrati
1. `reflex` — Riflessi CASHUP: tapping su bersagli in 30 secondi.
2. `memory` — Memory CASHUP: otto coppie di simboli.
3. `math` — Sfida matematica: calcolo aritmetico a tempo.
4. `quiz` — Quiz rapido: cinque domande randomizzate.
5. `words` — Parole in disordine: cinque round.
6. `sequence` — Sequenza logica: memoria di sequenze.
7. `guess` — Indovina il numero: 1–50, sette tentativi.
8. `rps` — Carta, forbice, sasso: cinque round contro CPU casuale.
9. `tic` — Tris contro CASHUP: griglia 3x3 contro CPU casuale.
10. `colors` — Occhio ai colori: dieci round di identificazione colore.

Il registro richiede ancora QA specifico: timer e riavvio, accuratezza input, punteggi duplicati, condizioni terminali, pareggi, linee vincenti, accessibilità e completamento. Punteggi e record sono dati di prototipo/locali; la sincronizzazione cloud usa la riga dell'utente sotto RLS. I punteggi non sono anti-cheat verificati e non assegnano denaro, cashback o punti riscattabili.

## 3. Fabbrica interna dei giochi
Componenti comuni pianificati:
- scheda standard per ID, nome, descrizione, genere, età, durata, piattaforme, lingua, controlli, accessibilità, stato, versione e test;
- runtime comune per avvio, pausa, riavvio, istruzioni, stato partita, punteggio ed errori;
- timer, livelli, griglie, carte, quiz, parole, obiettivi, inventario, progressi, classifiche e salvataggi riutilizzabili;
- grafica e asset originali CASHUP con diritti verificati;
- strumenti di authoring per configurare livelli senza duplicare codice;
- test automatici per regole, punteggi, salvataggi, schermi, input e regressioni.

Il primo lotto di 20 titoli proposto nel piano comprende: Reflex, Memory, Math, Quiz, Parole, Anagrammi, Sudoku, Nonogram, Sequenze, Tangram, Carte, Scacchi, Dama, Labirinti, Pianeta, Geografia, Musica, Cucina, Città e Corse. È un backlog, non una dichiarazione di 20 giochi già completati.

## 4. CASHUP BRAIN: architettura e numeri
Il documento `CASHUP-BRAIN-15M-AGENT-FLEET-ARCHITECTURE.md` chiarisce:
- 15.000.000 = identità logiche/configurazioni specializzate on-demand, non processi AI simultanei.
- 10.000 = prima flotta prioritaria di profili da configurare, istruire, validare e abilitare progressivamente.
- “Istruito” significa missione, istruzioni, conoscenze approvate, limiti, input/output e test; non significa addestrare 10.000 modelli distinti.
- Stato verificato: 550 record in `public.brain_agents`, tutti planned; 550 specifiche in `private.brain_agent_specs`, lifecycle designed; provider/modello nulli, strumenti consentiti vuoti, spesa massima per agente zero.
- Funzioni presenti nel branch: `cashup-brain-status`, `cashup-brain-free-planner`, `cashup-brain-ai-review`. Il planner gratuito è dry-run; il pilota AI consultivo è limitato e condizionato da flag e credenziali.
- Impostazioni: autonomia false, emergency stop true, spesa automatica massima 0 euro, approvazione umana per attività finanziarie e ad alto rischio.

Ripartizione proposta dei 10.000 profili:
- 1.200 prodotto/strategia/ricerca utenti;
- 1.400 ingegneria/architettura/piattaforme;
- 1.000 QA/test/affidabilità/release;
- 900 sicurezza/privacy/trust/antifrode;
- 900 crescita/marketing/contenuti/community;
- 800 vendite/partnership/affiliazioni/advertising;
- 700 finanza/ricavi/pricing/costi;
- 700 internazionalizzazione/localizzazione/mercati;
- 700 giochi/simulazioni/contenuti interattivi;
- 600 supporto/customer success/accessibilità;
- 600 dati/analytics/knowledge/intelligence;
- 500 operations/governance/documentazione.
Totale: 10.000 profili.

Ciclo di vita: progettato → configurato → validato → attivo → produttivo. La roadmap prevede un pilot iniziale di 25 agenti, poi 100, 1.000, 10.000 profili abilitati on-demand e infine 15 milioni di identità logiche. Non saltare i gate e non simulare stati attivi.

## 5. Contapassi: diagnosi e soluzione in corso
Il documento `CASHUP-RECOVERY-AND-INDEPENDENT-STEP-COUNTER-PLAN-2026-12-14.md` precisa:
- Il vecchio totale aggregato Health Connect/HealthKit può includere origini sovrapposte e non è prova antifrode.
- Su Xiaomi Poco M7 4G sono stati osservati falsi passi da movimenti del braccio; causa sorgente non ancora identificata.
- Nel branch PR #28 è stato aggiunto un modulo Android nativo basato su `Sensor.TYPE_STEP_COUNTER`, con `TYPE_STEP_DETECTOR` solo per diagnostica e senza sommare due contatori.
- Il primo evento stabilisce la baseline; non recupera i passi precedenti all'attivazione.
- È stato aggiunto un foreground service con notifica persistente, pulsante di stop, `START_STICKY` e persistenza locale giornaliera.
- Restano limiti: force-stop, riavvio, cambio giorno/fuso, gestione energetica Xiaomi e continuità background non sono validati sul dispositivo reale; il servizio non si riavvia automaticamente dopo riavvio del telefono.
- Nessun APK con il nuovo modulo risultava ancora installato e testato sul Poco M7 alla data del documento.
- Il conteggio non deve bloccare il resto di CASHUP. Finché non supera test, Steps deve risultare non verificato e non generare punti riscattabili.

Piano test fisico: telefono fermo, braccio mosso da sdraiati, camminata reale con riferimento, telefono in tasca/in mano, corsa, scale, foreground/background, processo terminato, risparmio energetico, riavvio, cambio giorno/fuso, permessi revocati e riaccordati. Confrontare sensore hardware e singole origini Health Connect senza sommare campioni sovrapposti.

## 6. Altri gate tecnici riportati dall'audit 14 dicembre
- Web/PWA sul commit audit superato; Expo Doctor e controllo dipendenze superati.
- Build Android release del commit audit annullata durante setup-android; iOS in coda in quella specifica esecuzione. Run successivi riportati nel piano di recupero hanno risultati diversi: ogni CI va riferita a commit e run specifici.
- Mancavano nel tree esaminato privacy policy pubblica, termini e flusso di cancellazione account.
- Le relazioni `NO ACTION` verso utenti nelle tabelle BRAIN richiedono strategia di cancellazione/anonimizzazione.
- Le 19 tabelle public controllate avevano RLS abilitato, ma questo non sostituisce la revisione delle singole policy.
- Il webhook ad reward con `verify_jwt=false` richiede test end-to-end di firma HMAC, segreto, canonicalizzazione e protezione replay.
- Lockfile assente nel tree esaminato; workflow con `npm install`: da rendere riproducibili con lockfile e `npm ci`.
- Nessun saldo wallet dimostrativo deve essere presentato come denaro reale.

## 7. Stato PR e rilascio
Al controllo documentale del 15 dicembre:
- PR #28 è open/draft e non merged; contiene codice, cataloghi e specifiche di questo addendum.
- PR #29 è open/draft e non merged; questo addendum è stato aggiunto al suo branch archivio.
- Nessuna delle due PR equivale a rilascio in produzione.
- Merge, pubblicazione, spesa e accettazione di contratti richiedono verifiche/approvazioni separate.


## 4. Revisione statica aggiuntiva del contapassi e del webhook pubblicitario

### Contapassi Android
File esaminati nel branch operativo `feature/cashup-200k-games-200-launch`: `App.js`, `plugins/native/CashupStepCounterModule.kt`, `plugins/native/CashupStepCounterService.kt`, `plugins/withCashupStepCounter.js`, `app.json`, `index.html`.
- Il bridge WebView accetta messaggi per lettura passi, diagnostica fonti e stop del servizio; la navigazione è limitata all'origine CASHUP.
- Android richiede `ACTIVITY_RECOGNITION` su API 29+ e notifica su API 33+ prima di avviare il tracking.
- Il modulo usa `Sensor.TYPE_STEP_COUNTER`; non somma `TYPE_STEP_DETECTOR`.
- Il plugin dichiara `FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_HEALTH`, `ACTIVITY_RECOGNITION`, `POST_NOTIFICATIONS`, e il servizio foreground type `health`.
- Il servizio mantiene il totale giornaliero e il baseline del contatore hardware in SharedPreferences. La lettura nativa restituisce il totale salvato; la registrazione del listener è asincrona.
- La schermata Web legge il valore su richiesta dell'utente; il valore può essere quello persistito al momento della lettura e aggiornarsi al successivo refresh. Non c'è prova di aggiornamento visivo in tempo reale.
- Non è presente nel plugin un receiver BOOT_COMPLETED che riattivi il servizio dopo riavvio. La ripresa dopo reboot non è quindi dimostrata; il documento di recovery già lo segnala.
- La logica di baseline ignora il valore cumulativo iniziale quando il servizio viene attivato per la prima volta: non recupera i passi precedenti all'attivazione, come dichiarato nel piano.
- Il controllo di plausibilità del delta è un filtro euristico, non prova anti-frode e non corregge falsi positivi prodotti dal sensore stesso.

**Esito revisione statica:** architettura coerente per un prototipo Android con servizio visibile, ma non sufficiente a dichiarare il contapassi accurato o pronto per premi. Restano obbligatori test fisici sullo Xiaomi Poco M7: telefono fermo, oscillazioni del braccio, camminata reale di riferimento, tasca/mano, scale, background, batteria, processo terminato, riavvio e cambio giorno/fuso.

### Webhook premi pubblicitari
File esaminato: `supabase/functions/cashup-ad-reward-verify/index.ts`.
- Richiede `CASHUP_AD_PROVIDER_SECRET`, `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`; senza configurazione restituisce 503.
- Verifica HMAC-SHA256 su stringa canonica provider, event ID, user ID, placement e punti.
- Limita i punti a interi da 1 a 100 e valida gli identificativi.
- Gestisce il conflitto DB 23505 come evento duplicato, quindi l'idempotenza dipende anche da un vincolo univoco sul provider/event ID nella tabella.
- Non include timestamp o nonce esplicito nella firma; la protezione replay dipende dal vincolo univoco e dalla corretta gestione dell'ID evento del provider. Va verificata con test end-to-end.
- La funzione usa service-role key e non deve essere invocabile con segreti esposti nel client. Il provider deve firmare gli eventi; non accettare chiamate client-side come prova di visualizzazione.
- CORS `*` non sostituisce autenticazione: la sicurezza qui dipende dalla firma e dai segreti. La configurazione effettiva del secret e del provider non è provata dal solo codice.
- Il codice crea eventi `verified`; ciò non dimostra che un provider sia integrato, che i punti siano spendibili o che il webhook sia distribuito in produzione.

**Esito revisione statica:** non attivare rewarded ads né attribuire premi finché non siano verificati secret, vincolo univoco, firma del provider, replay, importi, riconciliazione, log, RLS e flusso di ledger end-to-end.

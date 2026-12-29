# CASHUP — Piano di recupero, chiusura e contapassi indipendente
Data controllo: 14 dicembre 2026
Branch: feature/cashup-200k-games-200-launch
Commit di riferimento: d1de27a43290ef417ae17443bcab0673345768b2

## Principio operativo
Il contapassi è un sottosistema separato. Non deve impedire accesso, registrazione, giochi, contenuti, profilo, cataloghi, strumenti, monetizzazione partner o altre funzioni dell'app. Finché il conteggio non supera i test, CASHUP Steps mostra uno stato non verificato e non genera punti spendibili; il resto dell'app continua a funzionare.

## Stato verificato al controllo
### Repository e CI
- PR #28 aperta, in bozza, non unita a main.
- Il commit di riferimento ha due workflow attivi: CASHUP native app validation e CASHUP cross-platform checks.
- Nel run 49341204393: Expo check superato; Android release ancora in compilazione al momento del controllo.
- Nel run 49341204395: Web/PWA superato; validazione iOS in coda.
- Un precedente workflow cross-platform (run 49320671378) è terminato con il job iOS cancellato e Web/PWA riuscito. Non equivale a un errore della PWA. La cronologia email mostra numerosi avvisi di run cancellati/falliti su commit intermedi: controllare il run più recente e non giudicare il branch da un singolo avviso storico.
- Il workflow Android ora usa android-actions/setup-android@v4, esporta un bundle JavaScript autonomo, verifica il bundle nell'APK, salva un APK release e prova a installarlo/avviarlo su emulatore. Questi passaggi erano ancora in corso, quindi non dichiararli superati.
- Catalog validator, sintassi dei giochi e cloud progress, Expo dependency check ed Expo Doctor sono riusciti.
- package.json usa una versione caret per @supabase/supabase-js e nel PR non compare package-lock.json; i workflow usano npm install. Da rendere riproducibili con lockfile committato e npm ci, dopo aver verificato compatibilità e aggiornamenti.

### App e funzionalità
- Versione web pubblicata: https://cashup-859.pages.dev/ .
- La UI stessa distingue funzioni future/dimostrative: wallet senza denaro, cashback non attivo, notifiche solo preferenze, premi non attivi.
- Il catalogo verificato dal validator contiene 20.000 concept in 19 file. Non sono 20.000 giochi giocabili. Il piano mostra 600 categorie, 100 popolate e 500 pianificate. I giochi realmente giocabili presenti nell'app sono quattro prototipi noti. L'obiettivo di 1.000 giochi completi e QA al lancio non è ancora raggiunto.
- Gli obiettivi di catalogo e giochi vanno mantenuti separati da ciò che è effettivamente costruito, testato e pubblicato.

### Supabase
- Il progetto risponde e lo schema public restituisce 19 tabelle; tutte le 19 hanno RLS abilitato.
- Le migrazioni elencate arrivano a 20261214142151_harden_cashup_definer_search_paths.
- Sono attive quattro Edge Functions: cashup-brain-free-planner, cashup-brain-ai-review, cashup-ad-reward-verify e cashup-brain-status. La funzione webhook ad reward ha verify_jwt=false: firma HMAC, segreto configurato, canonicalizzazione del payload e protezione dai replay devono essere testati end-to-end prima di considerare un provider attivo.
- Il linter segnala leaked-password protection disattivata (funzione non disponibile nel piano Free secondo il precedente audit; non fare upgrade senza autorizzazione).
- Il linter segnala tre SECURITY DEFINER eseguibili da authenticated: cashup_claim_verified_ad_reward, cashup_claim_verified_mission, cashup_record_app_visit. Non revocare alla cieca: sono RPC intenzionali; mantenere controlli auth.uid(), ownership, stato verificato, idempotenza e search_path fissato. Richiedono test e revisione.
- 13 indici risultano inutilizzati al traffico attuale; non eliminarli senza misure reali.
- La cancellazione account e la privacy restano bloccanti: non risulta una privacy policy pubblica, termini, pagina/azione di cancellazione account. Le relazioni NO ACTION nelle tabelle BRAIN richiedono una strategia esplicita di cancellazione o anonimizzazione. Non cancellare dati in produzione senza test e approvazione.
- L'elenco delle tabelle con RLS attivo non sostituisce la revisione delle singole policy e dei percorsi di accesso.

## Contapassi: diagnosi e soluzione tecnica da implementare separatamente
### Diagnosi certa
- Il bridge nativo attuale legge il totale giornaliero aggregato tramite @appeeky/expo-healthkit 0.4.2 (Android: Health Connect; iOS: Apple Health/HealthKit).
- Il codice usa queryStatistics con cumulativeSum per il totale giornaliero. La diagnostica aggiunta raggruppa i campioni per sourceId/sourceName, ma il raggruppamento non filtra né corregge automaticamente i dati.
- Il problema riferito sul dispositivo Xiaomi Poco M7 4G (movimenti del braccio da sdraiato conteggiati come passi) non è risolto. Non attribuire la causa a CASHUP o a un'app sorgente specifica finché non è identificata dai dati.
- La diagnostica delle origini HealthKit è disponibile nel bridge; la compatibilità e il comportamento Android sul dispositivo reale devono essere verificati separatamente.

### Architettura raccomandata per Android
1. Aggiungere un modulo nativo Android che legga SensorManager con Sensor.TYPE_STEP_COUNTER come fonte primaria; usare TYPE_STEP_DETECTOR per diagnostica/controllo evento, non sommare due contatori.
2. Verificare in runtime che il dispositivo esponga realmente il sensore hardware. Se assente, non simulare un sensore hardware con accelerometro grezzo e non dichiarare accuratezza equivalente.
3. Richiedere android.permission.ACTIVITY_RECOGNITION secondo la versione Android e spiegare chiaramente il consenso.
4. Registrare il listener con lifecycle/background progettato esplicitamente; il contatore hardware conta mentre è attivato. Verificare process death, riavvio, modalità risparmio energetico, sospensione e riapertura. Non promettere conteggio continuo se non è stato dimostrato.
5. Conservare un baseline robusto per boot e giornata locale, gestire reset del contatore al riavvio, cambi fuso orario, ora legale, letture duplicate e valori regressivi.
6. Usare Health Connect come fonte alternativa/di confronto, non sommare campioni di più app: le origini possono sovrapporsi o duplicare gli stessi passi.
7. Se il sensore hardware non è disponibile o non supera il test, mostrare una modalità di conteggio non verificata o il servizio di salute come semplice riferimento; non bloccare le altre sezioni CASHUP.
8. iOS resta su HealthKit, con prove specifiche per origine, permessi, aggregazione e sovrapposizioni.
9. Il server non deve accettare come prova antifrode un semplice totale inviato dal client. Prima di assegnare punti servono controlli di plausibilità, idempotenza, limiti, tracciabilità e test di manomissione. Nessun premio monetario o riscatto finché il sistema non è validato.

### Piano di test fisico
Sul Poco M7 4G e almeno un secondo Android:
- telefono fermo su tavolo per intervallo definito;
- braccio mosso da sdraiato senza camminare;
- camminata reale con confronto con un riferimento;
- camminata con telefono in tasca e in mano;
- corsa e scale;
- app in primo piano, in background, processo chiuso, risparmio energetico;
- riavvio del telefono, cambio giorno/fuso orario, permesso revocato e riaccordato;
- confronto tra sensore hardware Android e singole origini Health Connect, senza sommare dati sovrapposti.
Criterio: falsi passi a riposo/braccio devono essere assenti o entro una tolleranza predefinita e documentata; differenze sulla camminata reale vanno misurate. Se fallisce, il conteggio non genera punti e il resto dell'app continua.

## Email partner: stato ricavato dalle conversazioni CASHUP in inbox
- AirOva: ammette app/PWA early-stage, WebView e in-app. Ha comunicato 10% commissione su importo pagato, 12% dal mese successivo al raggiungimento di $1.000 vendite mensili, 30 giorni attribuzione, trattenuta commissione 30 giorni per rimborsi, nessun minimo payout, nessun fee/minimo/esclusiva. Da verificare termini completi e registrazione; non iscriversi o pubblicare placement senza revisione dei termini.
- Nomad eSIM: invito a programma Impact.com (Program ID 34279), commissioni baseline 10% nuovi clienti / 5% clienti esistenti, nessun costo iniziale né volume minimo dichiarato. Per procedere chiede registrazione Impact e poi Impact ID. La registrazione/accettazione condizioni resta da valutare; non accettare condizioni non lette.
- NUMU: registrazione publisher gratuita, nessun canone/minimo/esclusiva, commissione 25% solo su ordini completati, pagamento entro 72 ore dall'approvazione dell'ordine. MENA supportato. Le inserzioni devono essere servizi realmente disponibili e consegnabili; inventario app/WebView viene valutato individualmente quando CASHUP è live. Non pubblicare servizi prima del lancio.
- Halo eSIM: commission-only, 10% sul primo ordine di nuovi clienti, 30 giorni attribuzione, pagamento mensile in GBP; niente commissione sui top-up. Rifiuta publisher pre-lancio; ricontattare solo dopo lancio e con dati reali di audience/traffico.
- JNTO Dubai: ha fornito fonti ufficiali e libreria foto/video soggetta a termini; campagne FY corrente e FY2027 già definite, quindi non può aggiungere collaborazioni ora. Usare solo contenuti e immagini con licenza/termini rispettati.
- PlanJapan: contesto precedente riporta 10% commissione, sconto 5%, feed JSON e pagamento mensile senza minimo; approvazione richiesta prima di promuovere.
- Non inviare follow-up duplicati. Prima di nuove email verificare la conversazione completa, la data e l'eventuale risposta più recente. Email commerciali non equivalgono a contratti approvati.

## Sequenza di completamento
P0 — mantenere la web app utilizzabile e isolare il contapassi; completare build Android e test emulatore; avviare verifica iOS; privacy/termini/cancellazione account con revisione qualificata; bloccare wallet/premi/riscatti fino a validazione.
P1 — lockfile e CI riproducibile; verificare le policy RLS tabella per tabella; test RPC e webhook; audit accessibilità, sicurezza e dipendenze; uniformare identificativi Android/iOS/TWA.
P2 — realizzare giochi a lotti con build e QA reali; attivare solo partner approvati e placement consegnabili; testare il primo prodotto B2B con clienti paganti; preparare store assets e supporto.
P3 — rollout progressivo, monitoraggio, backup e rollback.

## Email e decisioni commerciali
- Le ricerche inbox hanno trovato risposte partner rilevanti e thread GitHub CI; non sono stati inviati nuovi messaggi durante questo audit.
- Nessuna registrazione a programmi affiliati, accettazione di termini, pubblicazione di inventario, merge, rilascio o spesa è stata eseguita.
- L'autorizzazione generale a gestire email consente follow-up ordinari e risposte informative, ma non autorizza accettazione di contratti, spese, esclusiva, minimi garantiti o impegni vincolanti.

## Definizione di completato
CASHUP è pronto al lancio solo quando i flussi effettivamente esposti sono funzionanti, accessibili, sicuri, conformi, documentati e testati su dispositivi reali; i premi e il wallet non devono apparire come denaro reale finché non sono attivi; il contapassi non deve bloccare il resto dell'app; nessun concept viene contato come gioco completo senza build QA.


## Verifica email aggiuntiva e avviso infrastruttura
- PlanJapan ha confermato il percorso per siti/app/aziende: 10% per vendita, codice dedicato sconto 5%, feed JSON pubblico aggiornato, pagamento mensile senza minimo, nessun costo d'iscrizione/minimo/esclusiva. App e WebView sono sottoposti a revisione; l'ultimo messaggio CASHUP ha chiesto limiti tecnici, disclosure e valuta/metodo di pagamento. Non è ancora attivato.
- AirOva conferma anche che è venditore ufficiale, gestisce pagamenti, consegna eSIM, rimborsi e supporto; copertura dichiarata 220+ destinazioni; feed JSON/CSV aggiornato ogni ora. Le commissioni sono soggette a cap per alcuni piani a basso margine e a storno in caso di rimborso.
- Halo ha esplicitamente rifiutato la valutazione pre-lancio: riprendere il contatto solo quando CASHUP è live e può fornire audience e traffico misurati.
- Supabase ha inviato il 4 dicembre 2026 un avviso che il progetto Free potrebbe essere messo in pausa se resta inattivo oltre il periodo di inattività previsto. Al momento del controllo il progetto era raggiungibile (query schema e issues riuscite), quindi non risultava in pausa. Nessun upgrade Pro è stato effettuato; non creare automazioni o costi per evitare la pausa senza valutare prima le opzioni.
- La ricerca Gmail di inbox per CASHUP negli ultimi 30 giorni ha restituito otto thread pertinenti: cinque conversazioni partner (AirOva, Nomad, NUMU, Halo, PlanJapan), una risposta JNTO, un avviso Supabase di possibile pausa e un messaggio di approvazione OAuth Supabase. Non risultano altre conversazioni CASHUP in quella ricerca.


## Stato esecuzione aggiornato — 14 dicembre 2026, 17:15 UTC

### Contapassi Android: implementazione iniziale nel branch
- Aggiunto `plugins/withCashupStepCounter.js`, che registra il modulo Kotlin e dichiara `android.permission.ACTIVITY_RECOGNITION` durante Expo prebuild.
- Aggiunti `plugins/native/CashupStepCounterModule.kt` e `CashupStepCounterPackage.kt`, con lettura diretta di `Sensor.TYPE_STEP_COUNTER`, persistenza locale del totale giornaliero e controllo delle variazioni rispetto al timestamp monotono del sensore.
- Aggiornato `App.js`: Android usa il modulo hardware e richiede il permesso al momento della lettura; iOS continua a usare HealthKit. Health Connect non è più la fonte primaria del totale Android.
- Il primo evento stabilisce la base e non importa il totale cumulativo del telefono; il conteggio giornaliero comincia dalla prima attivazione del sensore CASHUP. Il modulo non somma origini diverse.
- Limite noto: il listener resta attivo finché il processo nativo resta vivo; non è stato aggiunto un foreground service persistente. Force-stop, processo terminato, riavvio, cambio di giorno/fuso e gestione energetica Xiaomi richiedono test fisici. Il modulo non è ancora una soluzione dichiarabile come verificata.
- Nessun punto spendibile o premio in denaro può dipendere da questo dato finché non supererà test sul Poco M7 4G e controlli anti-manomissione server-side.

### CI e PR
- PR #28 resta aperta, in bozza, non unita: `https://github.com/giuseppe85ch-hue/cashup/pull/28`.
- Head attuale al momento della nota: `f8fd8802dac9a93c92aa420f63b4a81f3cb8808d`.
- Run `49344310395` (CASHUP native app validation): avviato; job `expo-check` in esecuzione. Il job Android release non è ancora disponibile nei risultati.
- Run `49344328990` (CASHUP cross-platform checks): web/PWA in completamento con i controlli principali già passati; job iOS ancora in coda.
- Run `49341204393` ha completato con successo il build APK Android e l'emulatore, ma usa il vecchio commit `d1de27a43290ef417ae17443bcab0673345768b2` e NON contiene il nuovo modulo hardware.
- Nessun APK con il nuovo modulo è ancora stato prodotto o installato sul telefono.

### Email CASHUP
- Ricerca inbox degli ultimi 90 giorni: 8 conversazioni in entrata pertinenti al progetto, escluse le notifiche automatiche GitHub.
- Inviate risposte di follow-up il 14 dicembre a Nomad, AirOva, NUMU e JNTO. Le risposte chiedono conferme tecniche/contrattuali senza registrare account, accettare termini, acquistare servizi o assumere impegni.
- PlanJapan: ultima risposta già inviata da CASHUP, in attesa di chiarimenti su WebView, disclosure e pagamenti.
- Halo eSIM: ha chiesto di ricontattare il programma dopo il lancio con traffico reale; nessun ulteriore invio necessario ora.
- Avviso Supabase di possibile pausa e notifica OAuth sono automatici; non richiedono risposta email. Il progetto Supabase era raggiungibile nell'ultimo controllo; nessun upgrade attivato.

### Supabase — verifica delle RPC e delle policy
- Le tre RPC `cashup_claim_verified_ad_reward`, `cashup_claim_verified_mission` e `cashup_record_app_visit` hanno `auth.uid()` obbligatorio e `search_path` fissato a `pg_catalog, auth, pg_temp`.
- Le prime due bloccano la riga proprietaria con `FOR UPDATE`, richiedono stato `verified` e `claimed_at IS NULL`, registrano il ledger e impostano la data di claim nella stessa transazione.
- `cashup_record_app_visit` limita a tre visite al giorno, separa le visite di almeno 30 minuti e assegna zero punti.
- Le policy RLS lette limitano i record personali a `auth.uid()`; le tabelle `daily_steps` e `cashup_daily_steps` consentono comunque all'utente di inserire/aggiornare il proprio conteggio. Perciò tali totali client-side non sono una prova anti-frode e non devono sbloccare premi o denaro.
- Nessuna modifica distruttiva o revoca di RPC è stata effettuata.


### Contapassi: estensione background con notifica persistente
- Aggiunta la classe `CashupStepCounterService` come foreground service Android di tipo `health`, con notifica persistente e comando `Ferma` sia nella notifica sia nella pagina CASHUP Steps.
- Il servizio viene avviato soltanto quando l'utente attiva il contapassi e concede il permesso attività fisica; su Android 13+ viene richiesto anche il permesso notifiche per rendere visibile il servizio. Il servizio usa `START_STICKY` e conserva il totale giornaliero localmente.
- Il primo evento del sensore stabilisce la base; non vengono recuperati i passi precedenti all'attivazione. Il servizio non si riavvia automaticamente dopo il riavvio del telefono e non può garantire il conteggio dopo un force-stop. Le restrizioni batteria Xiaomi vanno provate sul Poco M7.
- La notifica persistente è intenzionale e interrompibile dall'utente; il consumo batteria e la continuità del sensore devono essere misurati prima del rilascio.
- Questa estensione è ancora nel branch PR #28; non è inclusa nell'app pubblicata e non è stata ancora compilata/installata/testata sul telefono.

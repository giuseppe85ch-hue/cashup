# CASHUP — Recupero delle fonti di origine e dell'intero ecosistema
Data: 24/12/2026
Repository: giuseppe85ch-hue/cashup
Branch: integration/cashup-main-sync-2026-12-24

## Scopo e perimetro
Questo documento integra il Master Recovery: il recupero richiesto riguarda TUTTO CASHUP, non soltanto ARCADE/GAMES. Include origine, prodotto, marchio, piattaforme, divisioni, cataloghi, commercio, aste, pagamenti, ricavi, tecnologia, proprietà intellettuale, AI, mercati, organizzazione, vincoli del fondatore, stato operativo e cronologia delle decisioni.

È un addendum basato sulle fonti storiche effettivamente individuate in questa sessione. Non è una trascrizione integrale delle chat e non certifica che tutte le fonti siano già state esaminate. Le voci sotto sono registrate come evidenza storica; lo stato attuale va riconciliato con le decisioni successive e con i file di progetto.

## 1. Fonti di origine individuate nella Library
- `index(1).html`, creato 17/11/2026 14:33 UTC: prima interfaccia dimostrativa CASHUP; Home, STEPS, ricompense, negozi/offerte, inviti, wallet, profilo. Contiene saldo e passi demo; dichiara che pagamenti, premi e sensori non sono operativi.
- `CASHUP_piano_economico.xlsx`, creato 17/11/2026 14:37 UTC: simulazione economica con ipotesi modificabili (10.000 utenti mensili, ricavo medio ipotetico 0,50 €/utente/mese, quota premi ipotetica 40%, costi operativi/marketing/altri costi). Il file precisa che sono ipotesi, non ricavi o previsioni garantiti, e che i premi dipendono da fondi effettivamente incassati.
- `index(2).html`, creato 17/11/2026 20:41 UTC: versione dimostrativa successiva; sezioni Home, Steps, Rewards, Wallet, Profile; registrazione/account e sincronizzazione online non ancora integrati in quella versione.
- `index(3).html` e `index(4).html`, creati 17/11/2026 sera: iterazioni della demo; registrazione/accesso email, schermate e integrazione account in evoluzione. Le schermate non provano che pagamenti, premi o contapassi fossero attivi.
- `ISTRUZIONI_CASHUP_ANDROID.txt` e `ISTRUZIONI_CASHUP_ANDROID(1).txt`, 18/11/2026: progetto Android distinto dal sito; Supabase login/registrazione e profilo impostati; STEPS, premi, negozi, wallet e pagamenti ancora demo; Health Connect non integrato/verificato; APK non ancora compilato/testato in quel preciso stato.
- `CASHUP_ECOSYSTEM_BLUEPRINT.md`, 20/11/2026: blueprint dell'ecosistema, con separazione tra Core e verticali, modello affiliate e marketplace venditori, aste/live commerce, wallet con ledger e saldi distinti, ruoli e permessi, moderazione, ricavi e compliance.
- Materiali di identità visiva CASHUP creati 22/11/2026: palette verde smeraldo, verde notte, oro e bianco; slogan “IL MOVIMENTO PREMIA”; posizionamento “Più di un'app, un ecosistema per il tuo mondo”; icone/verticali MARKET, LUXURY, DEALS, ARCADE, TRAVEL, FOOD, HOME, SPORTS, MOTOR, FISHING, KIDS, JOBS, MEDIA, STUDIO, SOCIAL, MUSIC, CONNECT, BRAIN, LIVE e AGENTS.

## 2. Evoluzione del prodotto: dal nucleo alla piattaforma
### Nucleo iniziale (17 novembre)
CASHUP nasce con:
- Home e account/profilo;
- STEPS e attività fisica;
- punti/ricompense e catalogo premi;
- negozi/offerte;
- inviti/referral;
- wallet;
- identità di marchio e promessa “IL MOVIMENTO PREMIA”.

Le prime versioni sono dimostrative. Non attribuire loro transazioni, premi, conteggio sensori o partner reali.

### Architettura Core (blueprint 20 novembre e successive evoluzioni)
Servizi condivisi da più verticali:
- identità, account, login, recupero, sessioni, sicurezza;
- profilo, lingua, paese, valuta, preferenze, consensi;
- wallet, ledger e riconciliazione;
- separazione di punti non monetari, crediti promozionali, cashback pending/confirmed, premi monetari e pagamenti/rimborsi;
- notifiche, referral, reputazione, livelli, preferiti;
- assistenza, segnalazioni, reclami e privacy;
- analytics, attribuzione, audit, antifrode;
- configurazione regionale, contenuti e feature flags.
I verticali devono mantenere confini di dominio e permessi; non trattare un saldo modificabile lato client come denaro.

## 3. Ecosistema e divisioni da preservare
L'inventario iniziale documentato e le successive estensioni comprendono almeno:
- CASHUP CORE;
- STEPS / attività e movimento;
- MARKET / commercio e shopping;
- LUXURY;
- LIVE / eventi, streaming, live commerce e aste;
- DEALS / offerte;
- SELLER / strumenti per venditori;
- ARCADE / GAMES;
- MOTOR e AUTO / mobilità e automotive;
- FISHING;
- KIDS / famiglia;
- SPORTS;
- SIM / simulazione;
- SOCIAL / community;
- CREATOR;
- MEDIA;
- MUSIC / identificazione e servizi musicali;
- STUDIO / strumenti creativi;
- TRAVEL;
- FOOD;
- HOME;
- JOBS;
- CONNECT;
- BRAIN / AI;
- AGENTS / agenti AI.
Le successive fonti ampliano il portafoglio a bellezza/cura, profumi e fragranze, moda, orologi/gioielli, elettronica, libri/conoscenza, animali, salute e benessere, fitness, servizi locali, immobiliare, giardino/outdoor, smart home/energia, educazione/lingue, connettività/eSIM, famiglia/accessibilità, aviazione, elicotteri, nautica/vela/offshore, ferrovia, agricoltura/costruzioni/macchinari, flotte, robotica, spazio, aste, rivendita, noleggio, ingrosso, beni digitali, regali aziendali, product passport, riparazioni/garanzie, ticket/esperienze, creator commerce, finanza, advertising, partner network, BI, developer platform, sicurezza/privacy, supporto, compliance, analytics, B2B SaaS, API, licensing, white-label e reseller.
Questa lista è un indice di copertura, non una dichiarazione che ogni verticale sia già un prodotto implementato. I dettagli delle singole proposte devono essere recuperati dai cataloghi sorgente e mantenuti con il loro stato originario.

## 4. CASHUP MARKET, LIVE, SELLER e commercio
Il blueprint distingue:
1. grande vetrina internazionale affiliata: ricerca prodotti e offerte da feed/API/programmi autorizzati; checkout, stock, consegna, resi e garanzia normalmente gestiti dal merchant;
2. marketplace di venditori terzi: onboarding e verifica, negozi, cataloghi, inserzioni, moderazione, ordini, pagamenti/payout, spedizioni, resi, dispute, reputazione e dashboard;
3. LIVE commerce: dirette, live shopping, aste al rialzo, prezzo fisso, offerte a tempo, lanci prodotto, sponsor e creator;
4. SELLER: strumenti e servizi per commercianti.
Aste, rivendita e modelli di vendita sono parte del perimetro da preservare; non ometterli dai futuri riepiloghi. Ogni asta richiede regole, offerte server-authoritative, tracciabilità, moderazione e verifica legale/paese prima dell'attivazione.

## 5. Economia, monetizzazione e premi
Le fonti iniziali includono un modello di ricavi ipotetico basato su affiliazioni, pubblicità e sponsor. Le successive decisioni e specifiche aggiungono:
- advertising e rewarded ads facoltativi;
- affiliazioni e commissioni per ordini/lead;
- offerwall ove consentito;
- missioni/eventi sponsorizzati;
- visibilità e inserzioni merchant a pagamento;
- strumenti e servizi Seller;
- commissioni transazionali;
- abbonamenti/VIP, cosmetici e pacchetti digitali;
- servizi B2B, SaaS, API, licensing, white-label e reseller.
Regola del fondatore: CASHUP non deve pagare gli utenti in denaro per il mero utilizzo; premi/cashback devono essere coperti da fondi partner o ricavi effettivi, verificati e riconciliati. No pay-to-win nelle competizioni con premi monetari. I pagamenti sono strategici ma non vanno attivati senza readiness, autorizzazioni e compliance. Le ipotesi del foglio economico del 17 novembre non sono risultati finanziari reali.

## 6. Piattaforme, mercati e marchio
La visione si estende oltre la prima pagina web: Android, iOS e web integrati, con preparazione per Huawei AppGallery, OEM e altri canali di distribuzione. L'ambizione è internazionale, multilingua e multivaluta; mercati citati nelle decisioni successive includono Europa, Nord America, Cina, Giappone, Singapore e MENA/Golfo (UAE, Arabia Saudita, Kuwait, Qatar). Ogni paese richiede verifiche di pagamenti, fiscalità, privacy, distribuzione, contenuti e compliance.
Brand: “IL MOVIMENTO PREMIA”; palette emerald/verde notte/oro/bianco; logo completo, varianti orizzontale/verticale e icona app semplificata. Il brand board del 22 novembre documenta anche il posizionamento come ecosistema, non semplice contapassi.

## 7. Proprietà intellettuale, sviluppo e governance
- Software, giochi, servizi, strumenti AI, creatività e know-how originali devono appartenere a CASHUP e svilupparsi internamente.
- Non pagare studi o sviluppatori esterni per creare giochi/software; collaborazioni di distribuzione/promozione/licensing solo con condizioni approvate.
- Nessuna spesa, abbonamento, assunzione o account a pagamento senza autorizzazione esplicita.
- Nessun merge in main, deploy di produzione, migrazione live, pubblicazione store, attivazione di pagamenti/premi/provider o contratto vincolante senza la specifica approvazione.
- Distinguere idea, proposta, approvazione, specifica, scaffold, prototipo, implementazione, test, operatività e rilascio.
- Le decisioni successive del fondatore prevalgono su quelle precedenti soltanto quando è documentata una modifica esplicita; le versioni superate restano nella cronologia.

## 8. Stato tecnico: fotografia storica, non stato attuale
La prima demo web del 17 novembre non leggeva sensori né eseguiva pagamenti. Il documento Android del 18 novembre descriveva un progetto separato con autenticazione/profilo impostati, ma Health Connect e APK non verificati a quella data. Le verifiche tecniche successive devono essere attribuite a commit e run specifici. Consultare il registro di sviluppo e i workflow correnti prima di dichiarare una funzione operativa.

## 9. Lacune di recupero da chiudere con le fonti
Questa sessione ha individuato prove iniziali, ma non ha ancora estratto integralmente:
- il documento roadmap di 9 fasi/172 righe;
- il catalogo delle 56 opportunità e la successiva aggiunta di 44 prodotti/idee;
- tutti i registri e cataloghi verticali, partnership, mercati, opportunità e modelli di ricavo;
- le conversazioni complete e le decisioni intermedie, incluse correzioni e approvazioni;
- ogni specifica di prodotto per ciascuna divisione e il confronto cronologico tra versioni.
Queste lacune non autorizzano a inventare voci mancanti o a dichiarare il recupero concluso. Proseguire la ricerca nei file Library e conversazione, poi riconciliare ogni voce con le fonti e aggiornare questo archivio con addenda datati.

## 10. Regola per i prossimi aggiornamenti
Ogni elemento recuperato deve riportare: data o intervallo, fonte precisa, contenuto, autore/stato (decisione del fondatore, proposta, ricerca, generazione), eventuale decisione successiva, stato di implementazione e prova. Non limitare mai la ricostruzione ai giochi: l'oggetto è l'intero ecosistema CASHUP dall'origine.


---

## 11. Reperimento successivo delle fonti primarie mancanti — 24 dicembre 2026

La ricerca successiva ha individuato nel repository le fonti che il §9 indicava come da recuperare. Questa sezione corregge lo stato di avanzamento: i documenti esistono e sono stati aperti/analizzati in questa tranche; il loro contenuto originale resta conservato nei file sorgente, senza sostituirlo con una sintesi.

### 11.1 Roadmap originale 23 novembre
Fonte primaria: `docs/SECTOR_DELIVERY_ROADMAP.md` (SHA `bd47bb3e18ae1160cc079b6447e7667eb332ee11`).
- Versione 1.0, 23/11/2026; 173 righe fisiche (172 sostanziali).
- Nove fasi: 0 fondazioni; 1 primo motore commerciale; 2 venditori/community/contenuti; 3 live commerce/media/aste; 4 arcade/intrattenimento; 5 verticali specializzate; 6 altri verticali; 7 AI/automazione; 8 crescita internazionale/distribuzione.
- Include gate operativi, registro sintetico per settore, dipendenze e regole di costo/approvazione.
- È una roadmap di consegna, non prova di implementazione o di disponibilità commerciale.

### 11.2 Cataloghi 56 + 44, CONNECT e MEDIA
Fonte primaria: `docs/ADDENDUM_CATALOGHI_56_44_ROADMAP_CONNECT_MEDIA_2026-12-15.md` (SHA `8100f4a7bf00ff4006a745b99d6d4c41015c1eb6`).
- 56 opportunità globali numerate e 44 nuovi prodotti/servizi 2027 numerati, ciascuno con nome e descrizione; sono cataloghi distinti e non 100 prodotti implementati.
- La fonte riporta le priorità iniziali e i modelli SaaS, licenze, commissioni, setup/formazione, API e white-label da validare.
- La fonte include la specifica CONNECT (identità pubblica, amici, inviti, gruppi, chat, presenza, matchmaking, lobby, voce subordinata a costi e moderazione, tornei e anti-cheat).
- La fonte include i prodotti MUSIC ID, Music Rights Desk, Audio Notes, Audio Studio, Video Studio, Image Studio, Office/Document Studio e Media/Publishing, con diritti, cataloghi e licenze come prerequisiti.
- Conservare il file integrale come fonte canonica dei due cataloghi; non riscriverne le 100 voci in un elenco abbreviato.

### 11.3 Mappa 360° delle opportunità
Fonte: `docs/CASHUP-360-OPPORTUNITY-MAP.md` (SHA `b261cafad73bee130ea8077d785277a69cd3e709`).
- Quattordici famiglie: AI/agenti/automazione; Create immagini/video/audio/design; Office/documenti/conoscenza; Business OS; Commerce/marketplace/scambi; Learn/lavoro/competenze; Life/casa/servizi; Mobility/Motor/Travel; Health/Accessibility; Games/Social/Entertainment; Trust/Security/Privacy; Data/Maps/Intelligence; Developer Platform; Media/Publishing.
- Include idee differenzianti da investigare, modelli di ricavo, canali di vendita/distribuzione, motore continuo di ricerca, priorità, protezione IP e piano di lavoro.
- Stato dichiarato dalla fonte: portafoglio di ipotesi e backlog di ricerca, non prova di novità assoluta o prodotti già disponibili.

### 11.4 Specifica maestra dell'intero ecosistema
Fonte: `docs/CASHUP_MASTER_ECOSYSTEM_SPEC_2026-12-24.md` (SHA `7766ee1a51b5414b1255452f89cccc667fd7dd9c`; circa 83 KB).
- È il documento di specifica più ampio reperito: 25 sezioni/verticali principali, funzioni STEPS, giochi, modello economico, strategia internazionale, IP, piattaforme, BRAIN, privacy, stato verificabile e criteri di completamento.
- Appendice tecnica: registro effettivo di 84 moduli, matrice economica di 33 divisioni, catalogo Machines & Mobility di 326 concept, ripartizione per 16 famiglie e criteri IP/release.
- Il file è una specifica di consolidamento: non dichiarare operative le divisioni solo perché presenti nella specifica.

### 11.5 Audit del portafoglio opportunità
Fonte: `docs/CASHUP_OPPORTUNITY_PORTFOLIO_AUDIT_2026-12-24.md` (SHA `05aaa0070410ad85c20a6692fa114f8fda119edf`).
- Analizza dieci shard della matrice di 5.000 opportunità, con 100 settori e dieci modelli ripetuti; registra un portfolio commerciale prioritario di 30 prodotti e cataloghi complementari indicati come 1.230 idee.
- Verifica la struttura e i conteggi documentali, non la domanda reale, i ricavi, la qualità commerciale o l'implementazione.
- Elenca i JSON sorgente in `ecosystem/`; tali shard vanno preservati e normalizzati senza cancellare identificativi.

### 11.6 Ricostruzione storica dettagliata e registri centrali
Fonti da mantenere collegate:
- `docs/RICOSTRUZIONE_STORICA_DETTAGLIATA_CASHUP_2026-12-15.md` (35.944 caratteri; SHA `79f3bd37a9c772708dcf5db21135d3f52723251f`): ricostruzione estesa con cronologia, decisioni, cataloghi, CONNECT, giochi, opportunità e addenda successivi.
- `docs/CASHUP_MASTER_REGISTRY_INDEX_2026-12-15.md` (SHA `0643d2ed127b9f0c368b2ba116898d1444c022d9`): indice dei registri e delle fonti.
- `docs/REGISTRO_STORICO_DECISIONI_CASHUP_2026-12-15.md` (SHA `e6615932f82e23a20892275ef21392e04011061e`): registro decisioni.
- `docs/REGISTRO_LACUNE_E_RICONCILIAZIONE_CASHUP_2026-12-15.md` (SHA `9a15a1baacf607e94164d883b65508c19e424e1a`): lacune e riconciliazione.
- `docs/ARCHIVIO_MAESTRO_CASHUP_2026-12-15.md` (SHA `4667e9d3a7c21703c85ac1564e16dfbe7d8447bf`): archivio maestro precedente.
- `docs/CASHUP_MASTER_ARCHIVE_RECOVERY_2026-12-24.md` (SHA `b31292d5957265b13e9c301e0d9e293b36e3f45e`): registro incrementale 23–24 dicembre.
- `docs/CASHUP_MASTER_RECOVERY_INCEPTION_TO_2026-12-24.md` (SHA `61592d43799a500ac021ce866066913eeae96f4b`): master recovery cronologico e inventario completo delle divisioni, con limiti dichiarati.

### 11.7 Registri economici, partner e opportunità da riconciliare
La directory `docs/` contiene inoltre fonti distinte da non appiattire in un singolo numero:
- `CASHUP_REVENUE_ENGINE_PORTFOLIO_2026-12-11.md`, `CASHUP_REVENUE_INTEGRATION_ARCHITECTURE.md`, `CASHUP_REVENUE_OPPORTUNITIES_AND_PARTNER_PIPELINE_2026-12-20.md`, `CASHUP_ZERO_UPFRONT_REVENUE_PLAN_2026-12-09.md`;
- `CASHUP-500-AD-AFFILIATE-EXPANSION-2026-12-21.md`, `CASHUP-500-AD-AFFILIATE-DETAILED-OPERATIONS-2026-12-21.md`, `CASHUP-ADVERTISING-AFFILIATE-EXPANSION-2026-12-20.md`, `CASHUP-INTERNATIONAL-ADVERTISING-AFFILIATE-EXPANSION-2026-12-21.md`;
- `CASHUP_WORLDWIDE_PARTNER_EXPANSION_2026-12-11.md`, `CASHUP-INTERNATIONAL-SPONSORSHIP-COMMERCIAL-DOSSIER-2026-12-22.md`, `CASHUP-PARTNER-ACQUISITION-EXECUTION-PACK-2026-12-22.md`, `ADDENDUM_PARTNERSHIP_EMAIL_CI_AUDIT_2026-12-15.md`;
- `CASHUP-5000-PROFIT-FOCUSED-GLOBAL-OPPORTUNITIES-2026-12-21.md`, `CASHUP-NEW-MONETIZATION-120-OPPORTUNITIES-2026-12-21.md`, `CASHUP-NEW-OPPORTUNITIES-AND-PRODUCT-BACKLOG-2027.md`, `CASHUP-GLOBAL-OPPORTUNITIES-AND-NEW-MARKETS.md`, `CASHUP-ECOSYSTEM-OPPORTUNITY-EXPANSION-2026-12-21.md`.
Questi file sono registri e ricerche, non prova di partnership concluse o incassi.

### 11.8 Prodotti autonomi e specifiche aggiunte il 24 dicembre
Fonti da integrare nel portfolio, senza confonderle con divisioni già live:
- `CASHUP_AUTOCARE_AI_PRODUCT_SPEC_2026-12-24.md`;
- `LOCALPOST_AI_PRODUCT_SPEC_2026-12-24.md`;
- `REPUTAAI_HOSPITALITY_PRODUCT_SPEC_2026-12-24.md`;
- `CASHUP-FRAGRANCE-AND-GLOBAL-PAYMENTS-ECOSYSTEM.md`;
- `CASHUP-EVERYDAY-ESSENTIAL-PRODUCTS.md`;
- `CASHUP-MACHINES-MOBILITY-WORLD.md`;
- `CASHUP_MARKETPLACE_SELLER_AUCTION_SPEC.md`.
AutoCare AI è stato approvato come prodotto CASHUP AUTO & MOBILITY; la sua specifica e i test vanno distinti da backup cloud, multi-tenant, OBD, dati OEM e AI reale non verificati.

### 11.9 Altri addenda tecnici, economici e di governance
- `CASHUP_FULL_ECOSYSTEM_COMPLETION_PROGRAM_2026-12-24.md`;
- `CASHUP_CUMULATIVE_ECOSYSTEM_AUDIT_2026-12-24.md`;
- `CASHUP_OPPORTUNITY_TO_MODULE_CROSSWALK_2026-12-24.md`;
- `CASHUP_PROGRESS_ADDENDUM_2026-12-24.md`;
- `CASHUP_RECOVERY_2026-12-23_24_MASTER_ADDENDUM.md`;
- `CASHUP_RECOVERY_LEDGER_2026-12-23_24.md`;
- `CASHUP_HISTORICAL_PR_RECONCILIATION_2026-12-24.md`;
- `CASHUP_SUPABASE_LIVE_AUDIT_2026-12-24.md`;
- `CASHUP-EXECUTION-STATUS-2026-12-24.md`;
- `DEVELOPMENT_REGISTER.md`.

### 11.10 Stato del recupero dopo questa tranche
Le fonti sopra sono state individuate e i documenti principali aperti per intestazioni, contenuti e limiti. Il recupero non è ancora una trascrizione integrale di ogni messaggio di chat: questa distinzione resta obbligatoria. Il passo successivo è riconciliare le singole decisioni e i cataloghi JSON con ID, data, fonte, stato, versione e decisione successiva, poi verificare che nessuna voce sia stata persa. Non sommare cataloghi sovrapposti; non cancellare alias; non dichiarare live ciò che è soltanto specificato o pianificato.

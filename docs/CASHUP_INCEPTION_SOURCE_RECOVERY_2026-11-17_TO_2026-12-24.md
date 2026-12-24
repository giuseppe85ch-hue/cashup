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

# CASHUP — Registro di recupero e continuità
Periodo: 23–24 dicembre 2026
Aggiornato: 24/12/2026
Branch di conservazione: integration/cashup-main-sync-2026-12-24

## Scopo e regola di conservazione
Questo registro conserva le decisioni, le attività, gli stati e le discrepanze recuperati dalle conversazioni disponibili e dalle fonti GitHub. È append-only: gli aggiornamenti successivi devono aggiungere una nuova sezione datata, non cancellare la cronologia. Non è una trascrizione integrale di ogni messaggio della chat; non deve essere presentato come tale. Le decisioni e i dati non verificabili sono esplicitamente marcati.

## Direzione e vincoli permanenti confermati
- Completare l'intero ecosistema CASHUP senza ridurne divisioni, funzionalità, ambizioni o IP; l'attivazione può essere sequenziata per sicurezza e risorse, ma lo scope non viene cancellato.
- Sviluppo interno e proprietà intellettuale CASHUP; non comprare giochi o software esterni e non pagare studi/sviluppatori esterni per creare il catalogo.
- Nessuna spesa, abbonamento, assunzione, account a pagamento o consumo a pagamento senza approvazione esplicita.
- Nessun merge in main, deploy di produzione, migrazione Supabase live, pubblicazione su store, attivazione di pagamenti/wallet monetario/cashback/premi/provider senza autorizzazione esplicita.
- Nessun contratto, esclusiva, fee, minimo garantito o impegno commerciale vincolante senza approvazione. Le trattative non vincolanti già autorizzate restano subordinate a readiness e informazioni verificate.
- I giochi devono essere originali CASHUP. Concept, varianti, seed, reskin, documenti e prototipi non contano come giochi completi.
- Cashback e premi solo se finanziati da commissioni o fondi partner effettivamente incassati e verificati; mai a carico di CASHUP. Nessun pay-to-win nelle competizioni con premi monetari.
- BRAIN: 550 profili progettati, ma strumenti/modelli/runtime e spese non autorizzati; agenti inattivi fino a verifiche e approvazione.
- Distinguere sempre idea, proposta, approvata, specificata, prototipo, giocabile, testata, operativa e pubblicata.

## Cronologia recuperata

### 23 dicembre 2026
- 23:34:31 UTC — disposizione utente: procedere e completare tutto il resto, mantenendo l'intero ecosistema e senza spese/pubblicazioni non autorizzate.
- 23:40 UTC — una precedente nota di avanzamento riporta commit 88f65e0 e verifiche dichiarate su Expo, Web/PWA, registro finanziario PostgreSQL, cancellazione account e sicurezza commercio condiviso. La stessa nota segnala come ancora aperti APK aggiornato, ordini/resi/liquidazioni, moderazione e iOS. Non interpretare queste verifiche come certificazione del prodotto completo.
- 23:51:47 UTC — creata PR #32, titolo “CASHUP: integrazione sicura main + ecosistema completo”, branch integration/cashup-main-sync-2026-12-24 verso main. Descrizione PR specifica che il merge commit è nel branch di integrazione e che main non è stato modificato; nessun deploy, migrazione live, pagamento o provider attivato.

### 24 dicembre 2026 — riconciliazione e documentazione
- 02:41 UTC — confronto file PR: #32 copriva 433/434 file della #28; tutti i 13 file della #29 (archivio maestro) e #27 (catalogo giochi) erano rappresentati; PR #26/#25 e altre PR avevano sovrapposizioni da confrontare. #32 restava draft e non unita.
- 02:42 UTC — la PR #28 era antenata diretta del ramo #32 (113 commit avanti, zero indietro secondo la nota); non andava unita separatamente. La sola differenza di percorso inizialmente segnalata era un JSON monetizzazione; in un successivo confronto i due JSON da 120 record risultavano semanticamente identici.
- 02:42–02:47 UTC — note di riconciliazione: PR #29 archivio e #27 catalogo rappresentate nel ramo; PR #8 privacy richiedeva preservare l'inventario; varianti workflow iOS #6/#7 non andavano applicate entrambe; wallet e diagnostica passi richiedevano confronto funzionale. Nessuna chiusura automatica delle PR.
- 02:42–02:43 UTC — gate CI annotati: Web/PWA e cinque gruppi PostgreSQL superati in una run precedente; job iOS ancora queued. Il contapassi fisico non era affidabile; un campione 20 passi→38 era un fallimento. Privacy/termini e cancellazione account end-to-end restavano aperti.
- 02:43 UTC — creato checkpoint operativo docs/CASHUP-EXECUTION-CHECKPOINT-2026-12-24-0245-UTC.md, commit 061289efab1438eb08bcd4ca45d8ab446909d87b.
- 02:46 UTC — aggiunti inventario privacy interno e documento riconciliazione PR, commit citati nelle note come bb50d5f e 83b5b6e.
- 02:47–02:48 UTC — corretto isolamento dei progressi di gioco tra guest e account autenticati, con coda eventi azzerata al cambio identità; salvataggi cloud via RPC server-authoritative, senza reintrodurre upsert diretto client. Simulazioni locali guest/account A/account B dichiarate superate; test aggiunto in scripts/test-cloud-progress-owner-isolation.cjs e workflow. Non equivale a test browser/device né a CI completata sullo stesso head.
- 02:53 UTC — nota su diagnostica nativa passi Android/HealthKit iOS e isolamento progressi; wallet ancora dimostrativo. La CI riportata per un commit di test aveva dependency security SUCCESS ma native e cross-platform CANCELLED senza job; rerun rifiutato.
- 02:54 UTC — preservati otto file unici della PR #10 in docs/archive/pr10-source/ (specifica commerciale, piani, affiliate/ads, discoverability, prospect register, registro storico e prototipo HTML). Materiali storici da verificare; prototipo non pubblicato.
- 02:59 UTC — creato docs/CASHUP_MASTER_ECOSYSTEM_SPEC_2026-12-24.md, commit 117e91e56795f2fbc3639f0c2ee428ec160b654d. Include visione, regole, identità, divisioni, funzioni trasversali, STEPS, giochi, monetizzazione, pagamenti, ripartizione utili, mercati internazionali, IP, infrastruttura, BRAIN, privacy e criteri. È una specifica interna, non certifica operatività.
- 03:02 UTC — master ampliato nel commit e852593d7b693953494f6a8dcf7ba171783fb214: inventario 84 moduli (1 active, 10 beta, 73 planned), 33 divisioni economiche e catalogo Machines & Mobility (16 divisioni, 326 concept, inclusi concept motorsport). Gli 84 moduli non sono l'architettura definitiva approvata dall'utente e i concept non sono implementazioni.
- Successivamente il branch ha ricevuto ulteriori commit documentali e di policy. La cronologia dei commit è conservata da GitHub nel branch indicato.

## Stato GitHub verificato al controllo del 24/12/2026
Repository: giuseppe85ch-hue/cashup
Branch: integration/cashup-main-sync-2026-12-24
Head rilevato: caf6aa065fc9ea157e8ae59a6886f7168fb6f18c
PR #32: aperta, draft, non merged, mergeable=true, 532 file, 1.913 commit, +321.626/-1.606. Il valore mergeable non equivale ad approvazione né a revisione completa.
PR #28: aperta; non deve essere integrata alla cieca o duplicata, dato il rapporto di antenato/sovrapposizione documentato.
Ultimo push branch rilevato: 24/12/2026 15:36:04 UTC.
La PR #32 descrive un merge commit a due genitori nel branch di integrazione; main non risulta modificato dalla PR e la PR non è stata merged.
Preview Cloudflare riportata nei commenti PR: https://integration-cashup-main-sync.cashup-859.pages.dev
Preview commit-specific riportata: https://47bba1ea.cashup-859.pages.dev

## CI osservata sul head caf6aa0
- CASHUP product workspace checks: SUCCESS.
- CASHUP dependency security verification: SUCCESS.
- CASHUP native app validation: SUCCESS.
- CASHUP cross-platform checks: QUEUED al momento del controllo.
Non dichiarare la CI completa finché il job queued non termina. I successi di workflow non certificano test fisici, pubblicazione sugli store o funzionamento completo dell'ecosistema.

## Giochi — conflitto dei target e stato reale
La policy presente nel branch al controllo (games/catalog-policy.json) dichiara:
- 2.000.000 giochi principali completi, distinti e CASHUP-owned richiesti al lancio; i mini-giochi sono esclusi dal conteggio principale.
- 20.000 mini-giochi completi richiesti al lancio in catalogo separato.
- 20.000 concept principali indicizzati e 16 prototipi giocabili censiti; nessuno di questi numeri prova 2 milioni di giochi completi.
- 20.000 concept mini-game indicizzati e 0 mini-game release-verified playable.
- Tassonomia: 345 famiglie; 100 categorie attualmente redatte, 500 ulteriori categorie nel piano approvato (600 complessive), 400 proposte aggiuntive non approvate.
- La policy è stata modificata nei commit del 24 dicembre per uniformare il target approvato di 2 milioni; un commit esplicito è “Validate the approved 2M main-game launch target” (0387845). Non sostituire questo dato con vecchi obiettivi senza una nuova decisione utente verificabile.
- Il catalogo copre giochi da tavolo/carte/dadi/bocce, arcade, caccia simulata e cani, addestramento animali, tiro al piattello/arcieria come simulazioni sportive, equitazione/Palio ispirato, trotto/galoppo/carri/polo, sport acquatici e marini, motorsport, sport, simulazione, avventura, creatività, educazione e multiplayer. Tutte le regole di benessere animale, legalità, sicurezza e IP restano vincolanti.
- Un titolo conta soltanto dopo gameplay loop, controlli, progressione, contenuti, asset originali o licenziati, audio, salvataggi, accessibilità, sicurezza multiplayer dove pertinente, QA dispositivo e approvazione release.

## Altri gate aperti documentati
- STEPS: il contatore sullo Xiaomi Poco M7 ha avuto sovrastima; test fisici ripetibili ancora richiesti. Non abilitare punti riscattabili o premi.
- Account deletion: test end-to-end con account sacrificabile, verifica CORS/origin, FK e pulizia Storage ancora da completare; non applicare migrazioni live senza autorizzazione.
- Privacy/termini: bozze, non pubblicabili come finali finché titolare/contatti, fornitori, retention, basi giuridiche e trasferimenti non siano verificati.
- Pagamenti/wallet/commissioni/rimborsi/payout/settlement: simulazioni e prove end-to-end richieste; nessuna attivazione reale.
- Commerce: ordini, resi, rimborsi e liquidazioni richiedono test end-to-end e verifiche legali/operative.
- iOS: bundle/build validation da completare; una build simulator non equivale a IPA firmato o pubblicazione App Store.
- Android: artifact/build CI non equivale a collaudo sul Poco M7.
- BRAIN: 550 profili specificati, zero agenti validati/staged/operativi; nessun provider/modello/tool/budget autorizzato.
- Partnership, ads e affiliate: prospect e cataloghi sono backlog, non accordi, campagne o ricavi.
- CASHUP SOFTWARE, LICENSING & TECHNOLOGY: divisione approvata e registrata nella issue #35; modelli B2C/B2B e licenze delimitate, senza trasferire IP. Inventario, costi, supporto, compliance e readiness commerciale da completare.

## Regole di aggiornamento di questo archivio
1. Aggiungere checkpoint con data/ora UTC e SHA esatto del branch.
2. Registrare decisioni utente letterali e non reinterpretarle; per ogni correzione conservare anche la versione precedente come storia superata.
3. Ogni voce deve avere fonte: messaggio/ora, file/commit/PR, test/run o nota esplicitamente non verificata.
4. Per ogni funzione indicare stato, prova, ambiente e commit; mai inferire da una build o da una schermata che il flusso sia operativo.
5. Tenere separati cataloghi, concept, prototipi, giochi completi, giochi testati e release.
6. Nessuna azione irreversibile o a pagamento senza approvazione.
7. Non dichiarare l'archivio integrale della chat: questo è il registro di recupero verificato delle fonti accessibili, da integrare con ulteriori messaggi/documenti quando recuperati.

## Prossimo lavoro tecnico non distruttivo
- Recuperare e confrontare tutte le issue/PR sorgenti e i documenti storici ancora non coperti, senza cherry-pick ciechi.
- Verificare il risultato finale della cross-platform CI sullo SHA corrente.
- Produrre una matrice completa per ogni divisione e modulo con codice reale, test, dipendenze, costi, rischi, owner e stato.
- Continuare sviluppo e test nel branch, senza main/produzione, spese o attivazioni.


## Addendum correttivo — target giochi e allineamento policy (24/12/2026)
La prima stesura di questo registro riportava 2.000.000 / 20.000 come target perché erano i valori presenti nella policy del branch al momento della prima lettura. Il recupero mirato della decisione utente precedente ha trovato una disposizione più autorevole e successiva rispetto ai vecchi target da 2 milioni: il 21/12/2026 l'utente ha esplicitamente fissato il catalogo principale a 25.000.000 (ambizione open-ended oltre 25 milioni), almeno 20.000.000 di giochi principali completi, funzionanti e collaudati al lancio, e 6.500.000 mini-giochi completi e funzionanti al lancio in una sezione separata. Il 22/12/2026 ha confermato di mantenere l'ultimo obiettivo concordato e allineare documenti e controlli senza eliminare altre ambizioni. Le categorie dettagliate erano state ampliate a 1.000 record: 100 redatte, 500 pianificate nel piano approvato da 600, 400 proposte non approvate.
Fonte cronologica recuperata: decisione utente 21/12/2026 00:54:18 UTC; conferma 22/12/2026 02:31:26 UTC. Issue GitHub #33 (24/12 04:09 UTC) già segnalava che i valori 2M/20k presenti in una versione del branch erano una regressione da correggere, non la decisione definitiva.
Correzione effettivamente committata nel branch, senza merge su main o deploy:
- `games/catalog-policy.json`: ambizione principale open-ended oltre 25.000.000; minimo 25.000.001 per rappresentare il requisito “oltre 25 milioni”; soglia minima lancio 20.000.000; mini-giochi separati 6.500.000.
- `games/catalog-index.json`: 20.000.000 giochi principali al lancio; 25.000.001 minimo/open-ended; 6.500.000 mini-game al lancio; 1.000 record categoria (100/500/400).
- `games/mini-games/catalog.json`: 20.000 concept indicizzati, 0 giocabili verificati, target 6.500.000.
- `scripts/validate-game-catalog-policy.cjs`: asserzioni riallineate ai target approvati.
- `docs/CASHUP-GAMES-ROADMAP.md`: target e stato riallineati; 16 prototipi riportati come censimento documentale, non release.
Commit di correzione in sequenza: `ca67a90`, `a909e65`, `ea172ba`, `847944f`, `c0d14ae`, `9b10b1c`. Head branch verificato dopo le correzioni: `9b10b1c605fdfa320fef3167796a03016fc353f2`.
Verifica contenuti via GitHub: policy principale targetFullGames=null, minimumCompleteGames=25.000.001, launchReadyGames=20.000.000; mini target/launch=6.500.000; indice 1.000 record (100 existing, 500 planned, 400 proposed); mini catalog 20.000 concept e 0 playable. I workflow per il nuovo head non erano ancora comparsi al momento del controllo: nessun test CI è dichiarato superato su questo head.


## Addendum prodotti approvati e ampliamento ecosistema — 24/12/2026
Le seguenti decisioni risultano registrate in issue GitHub aperte nel repository e devono rimanere parte dell'ecosistema, non essere trattate come proposte da scartare:
- **CASHUP SOFTWARE, LICENSING & TECHNOLOGY** — issue #35: divisione permanente approvata; B2C e B2B internazionali; licenze perpetue/singole/multi-progetto, abbonamenti per servizi realmente erogati, white-label, API a consumo, enterprise, reseller/distributori, servizi professionali, marketplace di estensioni, freemium e pacchetti ibridi. IP resta CASHUP; licenze d'uso delimitate, non cessione automatica. Nessun prezzo/SLA/supporto da promettere senza verifica.
- **Arcadify** — issue #34: integrare in modo originale le funzionalità utili al portale CASHUP GAMES (ricerca istantanea, filtri, scaffali, tendenze, preferiti, cronologia, raccomandazioni, fullscreen/orientamento/accessibilità, XP non monetari, badge/avatar, profili/classifiche, commenti/moderazione, banner/temi/lingue/RTL/SEO/PWA, motore pubblicitario e strumenti admin BRAIN). La pagina Codester è fonte d'ispirazione soltanto: non è stato acquistato codice e non è autorizzata copia o acquisto. Conservare tutte le funzioni CASHUP esistenti, aste incluse. Reti di giochi terze citate come eventuali integrazioni, subordinate a verifica e approvazione; non importare giochi esterni nel catalogo originale CASHUP.
- **ReputaAI Hospitality** — issue #37: prodotto CASHUP autonomo e commercializzabile per hotel, B&B, ristoranti e hospitality. Il prototipo statico attuale non ha ingestione/pubblicazione reale delle recensioni: numeri statici, template e localStorage non sono un servizio funzionante. Necessari multi-tenancy, backend reale, sicurezza XSS, workflow AI con approvazione umana, API ufficiali e permessi provider, audit, privacy, billing e test pubblicazione confermata.
- **AutoCare AI — Manutenzione & Fuel Tracker** — issue #38/#39: prodotto CASHUP AUTO & MOBILITY approvato, B2C/B2B. Ambito: multi-veicolo e flotte, km non regressivi, rifornimenti e consumi con metodo pieno-pieno, manutenzione/scadenze, dati costruttore affidabili, compatibilità additivi verificata, OBD-II solo con dispositivi/protocolli supportati e consenso, officine/preventivi/prenotazioni/ricambi, abbonamenti/licenze/white-label. Il prototipo localStorage non è pronto: da correggere persistenza, validazione, XSS, calcoli, scadenze, backup/export e test multi-tenant.
- **CASHUP LocalPost AI — Business & Marketing** — issue #40: prodotto autonomo approvato. Generazione assistita di post/copy/hashtag/calendari, multi-azienda/multi-sede/workspace agenzie, bozze/approvazioni/versioni/pianificazione, multilingua, studio immagini/video con diritti, analytics reali via API autorizzate, pubblicazione social solo tramite API ufficiali e permessi, piani B2C/B2B/agenzia/crediti/white-label. Il prototipo HTML usa template e localStorage: non è AI reale né multi-tenant né connesso ai social. Pubblicazione con revisione umana predefinita e opt-in esplicito; metriche demo non presentabili come reali.
- **Mandato di completamento accelerato** — issue #36: 15 filoni di lavoro paralleli, scope integrale, matrice 84 moduli, audit dei gap, inventario IP vendibile, consolidamento cataloghi/registri e dashboard read-only. Vincoli economici e di produzione restano invariati.

Questi prodotti sono approvati come direzione e sviluppo, non risultano per ciò solo completi, vendibili, integrati con provider, pubblicati o produttivi. Nessuna spesa, contratto, provider, merge main, deploy o migrazione live è autorizzata da queste issue.


## Addendum operativo — 24/12/2026, commit 30747c01

### AutoCare AI — correzione contabilità rifornimenti
La verifica del codice ha individuato che il prototipo calcolava il consumo usando i litri dell'ultimo singolo rifornimento, anche quando il rifornimento precedente non era un pieno. Questo non rispettava il metodo pieno-pieno previsto nella specifica AutoCare. Correzione committata in `autocare/core.js`, `autocare/index.html` e `scripts/test-autocare-workspace.cjs`:
- registrazione esplicita di pieno completato / rifornimento parziale;
- consumo calcolato solo tra due pieni, includendo i litri di tutti i rifornimenti intermedi;
- chilometraggio non regressivo;
- separazione dei dati per veicolo;
- il primo pieno costituisce il riferimento e non produce un consumo fittizio.

Il test della workspace AutoCare è passato nel workflow GitHub Actions `51623189265` sul commit `30747c01aff2e18df94f8a143adbd30703b86030`. Questo non rende il prodotto completo: persistenza locale soltanto, nessun cloud multi-tenant, OBD-II, catalogo ricambi, dati costruttore, officine o AI/provider collegato.

### Verifiche CI sul commit 30747c01
- Product workspace checks `51623189265`: SUCCESS; include LocalPost, ReputaAI, AutoCare, Auctions, Seller Catalog, Orders & Returns, Customer CRM, Booking e controllo dei target catalogo giochi.
- Dependency security verification `51623189254`: SUCCESS.
- Cross-platform checks `51623189296`: in corso al checkpoint; web/PWA e gruppi PostgreSQL sono in esecuzione, iOS ancora queued. Non dichiarare completato finché tutti i job non terminano.
- Native app validation `51623189251`: in corso; Expo check ancora in esecuzione. Nessun APK aggiornato certificato in questo checkpoint.
- Il commit precedente `1b841437dc5a4c9bf2caad7283757dfd1d1857f0` non è più l'head della PR; i suoi workflow non certificano il commit nuovo.

Tutti i gate live restano invariati: nessun merge, deploy, migrazione Supabase, pubblicazione store, attivazione pagamenti/premi, spesa o contratto.

# CASHUP — Registro maestro di recupero e decisioni
Data di registrazione: 24/12/2026
Repository: giuseppe85ch-hue/cashup
Branch di lavoro: integration/cashup-main-sync-2026-12-24
PR di riferimento: #32
Stato di questo documento: registro di recupero incrementale; NON certifica il completamento dell'ecosistema.

## Nota di aggiornamento successiva — 24/12/2026
La sezione giochi è stata riallineata dopo la stesura di questo registro. Consultare come fonti operative correnti `docs/CASHUP-GAMES-DECISIONS-2026-12-24.md`, `games/catalog-policy.json`, `games/FACTORY.md`, `games/PLAYABLE_GAMES.md` e `docs/CASHUP_MASTER_ECOSYSTEM_SPEC_2026-12-24.md`. Il target principale utente recuperato è 25.000.000 (correzione esplicita di 2.000.000); il requisito di lancio è almeno 20.000.000 completi e collaudati. L'utente richiede tutti i mini-giochi completi al lancio, ma la cifra 6.500.000 proviene da una ricostruzione precedente dell'assistente e non è stata trovata come conferma primaria diretta: resta provvisoria. Le righe più sotto che riportano 2.000.000 come stato della policy descrivono una fotografia storica precedente e sono superate dagli aggiornamenti successivi.

## 1. Regola di autorità e conservazione
Questo registro integra, non cancella né sovrascrive, i documenti e le decisioni precedenti. In caso di conflitto prevale la decisione esplicita dell'utente più recente, mantenendo le versioni precedenti nella cronologia. Ogni voce deve distinguere:
- decisione esplicita dell'utente;
- proposta dell'assistente;
- documentazione o codice presente nel repository;
- implementazione verificata con test;
- elemento non verificato o ancora bloccato.

Non trasformare mai un concept, una scheda, un record di catalogo, un prototipo, una roadmap o un test non eseguito in un prodotto completato.

## 2. Decisioni utente recuperate per il 23–24 dicembre 2026
Le seguenti decisioni sono state recuperate dal contesto delle conversazioni e devono essere considerate vincolanti:
- 23–24 dicembre: richiesta di recuperare integralmente e cronologicamente tutto CASHUP dall'inizio, senza perdere decisioni, approvazioni, requisiti, correzioni, idee, vincoli e stato dei lavori.
- 24 dicembre: richiesta di accelerare, procedere su più filoni insieme e completare/verificare tutto ciò che resta, mantenendo l'intero ecosistema e senza ridurre la portata.
- 24 dicembre: l'utente ha respinto esplicitamente la riduzione del progetto a 84 moduli; gli 84 moduli non sono l'architettura definitiva né il limite dell'ecosistema.
- 24 dicembre, 15:17 UTC: l'utente ha richiesto 25 milioni di giochi, più tutti i mini-giochi, e ha specificato che devono essere già creati e completi entro il tempo indicato. Alle 15:39 UTC ha corretto espressamente il precedente target: «quale 2 milioni? Sono 25 milioni». Il target principale esplicitamente confermato dall'utente è quindi 25.000.000 giochi, non 2.000.000. L'espressione «25.000.000+ senza limite massimo» compare nella ricostruzione dell'assistente, non come citazione diretta dell'utente recuperata: non va attribuita all'utente senza una fonte primaria ulteriore. L'utente ha richiesto «tutti i mini-giochi»; la quantità 6.500.000 è riportata in una precedente risposta dell'assistente ma non è stata ritrovata come citazione diretta dell'utente in questa ricerca. Va mantenuta come dato storico da verificare, non come approvazione primaria certa.
- La richiesta di giochi completi significa prodotti originali realmente implementati, giocabili, testati e approvati; concept, varianti procedurali, prototipi e record catalogo non contano come giochi completi.
- CASHUP BRAIN: 550 profili/ruoli progettati, 263 consultivi e 287 soggetti ad approvazione; zero agenti attivi, spesa automatica pari a zero ed emergency stop attivo. I profili non sono agenti operativi.
- Vincoli di sicurezza e spesa: nessun costo, upgrade, abbonamento, acquisto, assunzione o impegno economico senza approvazione esplicita; nessuna attivazione automatica BRAIN.
- Nessun merge su main, deploy di produzione, migrazione Supabase live, attivazione di pagamenti, wallet monetario, cashback o premi reali senza autorizzazione esplicita.
- Proprietà intellettuale CASHUP: sviluppo interno dei giochi e dei prodotti software, senza affidare lo sviluppo a studi o sviluppatori esterni a pagamento.
- L'intero ecosistema, tutte le divisioni e le idee approvate devono essere preservati; la prudenza economica può regolare la sequenza e le condizioni di attivazione, non cancellare lo scope.
- Il 24 dicembre l'utente ha chiesto di non essere interrotto continuamente con riepiloghi e di proseguire il lavoro in modo continuativo.

## 3. Correzione del catalogo giochi — conflitto da risolvere nel codice
I file correnti nel branch contengono ancora il target storico di 2.000.000 giochi principali e 20.000 mini-giochi. Questo è in conflitto con la correzione utente più recente recuperata il 24/12/2026: 25.000.000 giochi principali e tutti i mini-giochi.
Conseguenze:
- Il valore nei file JSON non rappresenta più la decisione utente aggiornata.
- Non dichiarare 2.000.000 come target corrente: la richiesta utente esplicita è 25.000.000 giochi principali.
- La richiesta utente esplicita è «tutti i mini-giochi». La quantità 6.500.000 è apparsa in una ricostruzione dell'assistente, ma la ricerca cronologica disponibile non ha trovato una citazione primaria diretta che la confermi. Il vecchio valore 20.000 nei file è comunque superato e non va presentato come decisione corrente.
- Aggiornare in modo coordinato policy, index, manifest, validator, documentazione e test solo dopo aver raccolto tutte le istruzioni più recenti sul numero e sulla separazione dei mini-giochi. Non effettuare aggiornamenti parziali che creino altri conflitti.
- La qualità resta individuale: ogni gioco deve avere gameplay proprio, controlli, progressione, contenuti, asset originali o licenziati, audio, salvataggi, accessibilità, sicurezza/multiplayer ove applicabile e QA su runtime/dispositivi pertinenti.

## 4. Stato repository verificato durante il recupero
Verifica GitHub eseguita il 24/12/2026:
- Repository: giuseppe85ch-hue/cashup.
- PR #32: aperta, draft, non merged, mergeable=true.
- Branch head: integration/cashup-main-sync-2026-12-24.
- Head SHA osservato: 30ab02825c25c58310dbef448396ba1281561699.
- Base: main.
- PR riporta 533 file modificati e 1.914 commit.
- Documento docs/CASHUP_FULL_ECOSYSTEM_COMPLETION_PROGRAM_2026-12-24.md presente nel branch: è un programma/roadmap, non prova che i lavori siano completati.
- La roadmap presente contiene filoni tecnici, sicurezza/privacy, Core/Connect, Games, Steps/Rewards, Commerce, pagamenti, advertising/affiliate, licensing, BRAIN/AI, Creator/Media/Social, verticali, accessibilità/localizzazione, legal/fiscale e crescita/analytics.
- La roadmap riporta ancora target di catalogo obsoleti e un head precedente; va aggiornata senza perdere la cronologia.

## 5. Stato dei cataloghi giochi letto nel branch
- games/catalog-policy.json: targetFullGames=2.000.000; minimumCompleteGames=2.000.000; launchReadyGames=2.000.000; miniGames.targetCount=20.000; requiredLaunchReadyCount=20.000.
- games/catalog-index.json: dichiara 20.000 concetti principali, 16 prototipi giocabili e 0 giochi completi; include tassonomia/famiglie e record di scoperta, ma non costituisce giochi completi.
- games/mini-games/catalog.json: 20.000 record indicizzati come concetti e 0 mini-giochi release-verified giocabili.
- I dati del repository devono essere allineati alla decisione più recente; fino ad allora vanno considerati storici/in conflitto, non autorevoli per il target attuale.

## 6. Stato tecnico e blocchi riportati dalla documentazione del branch
La roadmap e i registri del branch riportano, da verificare sui sistemi effettivi prima di ogni dichiarazione:
- 84 moduli registrati: non costituiscono il limite dell'ecosistema e l'utente ha respinto la riduzione a 84.
- 16 prototipi di gioco riportati in documentazione; non equivalgono a giochi completi e release-ready.
- 550 profili BRAIN progettati, zero attivi.
- Supabase: la roadmap riporta 20 tabelle applicative, RLS su tutte, 16 configurazioni FORCE RLS, 16 migrazioni e 4 Edge Functions; la stessa roadmap indica incomplete la cancellazione account e la sincronizzazione cloud dei giochi. Questi numeri non sono qui ricertificati tramite interrogazione live.
- Sincronizzazione cloud progressi gioco: RPC cashup_save_game_progress segnalata come assente dal database live nella documentazione; migrazione non applicata senza autorizzazione.
- Contapassi: sovrastima/falsi passi da movimento del braccio sul dispositivo dell'utente ancora da risolvere con test fisici ripetibili.
- Pagamenti, wallet monetario, cashback, premi reali e payout non devono essere considerati attivi senza prove e autorizzazione.
- Backup completo Supabase non attestato; la scheda tecnica precedente specifica che un inventario testuale non equivale a un dump ripristinabile.

## 7. Vincoli economici e commerciali persistenti
- Nessuna spesa o costo ricorrente senza approvazione esplicita.
- Cashback e premi solo se finanziati da commissioni/partner effettivamente incassate e riconciliate; CASHUP non anticipa premi non coperti.
- Monetizzazione da sviluppare: pubblicità, affiliazioni, offerwall, missioni sponsorizzate, visibilità/listing a pagamento, abbonamenti, cosmetici/boosters non pay-to-win, licensing e servizi B2B/B2C.
- Nessun pay-to-win nelle competizioni con premi monetari.
- Le trattative commerciali non vincolanti precedentemente autorizzate restano possibili solo quando CASHUP è sufficientemente pronto e le informazioni sono verificate; nessun contratto, firma o impegno vincolante senza approvazione.
- Allocazione degli utili indicata dall'utente: 30% compenso fondatore, 25% sviluppo, 20% riserva, 15% marketing/acquisizione, 10% innovazione/tecnologia, applicata al profitto distribuibile dopo costi, imposte e riserve obbligatorie.

## 8. Divisioni e ambito da preservare
L'elenco seguente è una mappa di aree già emerse, non un inventario completo né un limite numerico: Market, Luxury, Live, Deals, Seller, Auctions, Arcade/Games, Motor, Fishing, Kids, Sports, Sim, Social, Creator, Media, Music, Travel, Food, Home, Auto/Mobility, Jobs, Education, Connect, Brain, AI, Labs, Studio, Translate, Agents, Software/Licensing/Technology, prodotti quotidiani e profumeria/fragrance, strumenti per musica, immagini, video e documenti. Devono essere recuperate anche tutte le altre divisioni e idee storiche, comprese quelle non elencate qui.
Sono inoltre requisiti di ambito già emersi: mercati globali, multilingua e multi-valuta; Android, iOS e web integrati; compatibilità e distribuzione per gli ecosistemi mobili pertinenti; giochi brevi e profondi per bambini, adolescenti, adulti e persone con disabilità; aste, sport, simulazioni, pesca, caccia simulata con tutela animale, cani e addestramento, sport equestri e acquatici.

## 9. Attività di recupero ancora necessarie
Questo registro non si dichiara completo. Restano da recuperare e riconciliare:
1. Tutte le conversazioni e i messaggi del 23 e 24 dicembre, dall'inizio alla fine, comprese correzioni successive e allegati.
2. Tutti i documenti, gli addendum, i registri, i file e i commit citati nelle conversazioni, con fonti e date.
3. Tutte le decisioni storiche su giochi principali e mini-giochi, categorie, famiglie, generi, contenuti e requisiti; conservare ogni versione e marcare chiaramente quella superata.
4. L'inventario completo delle divisioni, dei prodotti, dei moduli e delle funzionalità, senza ridurlo a 84 voci.
5. La matrice codice → requisito → test → prova → stato per l'intero repository e per le integrazioni esterne.
6. La verifica corrente di PR, branch, CI, workflow, Supabase e deploy, senza eseguire azioni live non autorizzate.
7. La creazione di un indice storico con riferimenti a ogni fonte e un changelog append-only delle decisioni.

## 10. Regola per gli aggiornamenti successivi
Ogni nuova sessione deve prima consultare questo registro, la cronologia delle decisioni e il repository. A ogni nuova decisione:
- aggiungere una voce datata senza cancellare la precedente;
- riportare la fonte e il contesto;
- marcare se è approvata, proposta, superata o in conflitto;
- aggiornare in modo coordinato i documenti e i test interessati;
- non annunciare avanzamenti senza commit, test e prove osservabili.


## 11. Recupero esteso delle fonti di progetto — 24/12/2026
La ricognizione non si limita ai giochi e ha ora individuato/aperto le fonti primarie seguenti:
- Documento maestro dell'ecosistema: `CASHUP_MASTER_ECOSYSTEM_SPEC_2026-12-24.md` (83 KB; 25 aree/verticali principali; appendice 84 moduli, 33 divisioni economiche e 326 concept Machines & Mobility).
- Recupero delle fonti di origine: `CASHUP_INCEPTION_SOURCE_RECOVERY_2026-11-17_TO_2026-12-24.md`.
- Cataloghi 56 + 44, CONNECT, MEDIA e MUSIC: `ADDENDUM_CATALOGHI_56_44_ROADMAP_CONNECT_MEDIA_2026-12-15.md`.
- Roadmap 23/11: `SECTOR_DELIVERY_ROADMAP.md`, 172 righe sostanziali, nove fasi 0–8.
- Mappa 360°: `CASHUP-360-OPPORTUNITY-MAP.md`.
- Audit portafoglio: `CASHUP_OPPORTUNITY_PORTFOLIO_AUDIT_2026-12-24.md`, che verifica struttura e conteggi documentali, non ricavi o domanda.
- Ricostruzione storica estesa: `RICOSTRUZIONE_STORICA_DETTAGLIATA_CASHUP_2026-12-15.md`.
- Registri: `CASHUP_MASTER_REGISTRY_INDEX_2026-12-15.md`, `REGISTRO_STORICO_DECISIONI_CASHUP_2026-12-15.md`, `REGISTRO_LACUNE_E_RICONCILIAZIONE_CASHUP_2026-12-15.md`.

I cataloghi 56 e 44 sono distinti; altri cataloghi (54, 35, 120, 500, 5.000 e ulteriori shard) si sovrappongono in parte. Non vanno sommati come prodotti unici senza riconciliazione degli ID. Le fonti restano conservate separatamente e devono essere collegate senza cancellare alias o provenienza.


## Dossier approfondito dell'intero ecosistema — 24/12/2026
- Documento cumulativo: [CASHUP_DEEP_ECOSYSTEM_DOSSIER_2026-12-24.md](CASHUP_DEEP_ECOSYSTEM_DOSSIER_2026-12-24.md).
- Copre origine e cronologia, 33 divisioni, 84 moduli, Core, commerce/aste, STEPS/wallet, games, CONNECT, media, 56+44 cataloghi, 5.000 opportunità, 1.230 cataloghi complementari, portfolio 30 prodotti, 500 operations advertising/affiliate, revenue engine, partner, AutoCare AI, LocalPost AI, ReputaAI, Fragrance/Pay Network, Everyday, Machines & Mobility, audit Supabase, PR/CI e release gates.
- Versione dossier aggiornata nel branch con commit 13eb7d0f3e2b0369e0d746191f48db27453808d; SHA contenuto 5b95349e016a56ea3fd870a70f264e99238b2e34.
- Classificazione: dossier di consolidamento basato sulle fonti citate; non trascrizione integrale di tutte le conversazioni e non dichiarazione di ecosistema completato.


## Update 24 December 2026 — Deep revenue/opportunity reconciliation

The deep dossier was extended with Appendix D, covering seven source documents on the revenue pipeline, 500 advertising/affiliate hypotheses, 5,000 profit-focused opportunities, 120 monetization ideas, 300 international advertising concepts and the wider twelve-domain ecosystem expansion.

- Dossier: `docs/CASHUP_DEEP_ECOSYSTEM_DOSSIER_2026-12-24.md`
- Commit: `4facd0a596d509f34209454771535598e46dc9d6`
- Content blob SHA: `eacd7ef0145b1807ed3c4408e5f787a4e577dc86`
- Dossier size after append: 82,422 characters.
- Appendix D distinguishes idea/concept counts from implemented products, deduplicates unlike catalogue units, records dated partner email terms/status, and preserves legal, technical, reward-liability and founder-approval gates.
- This remains a branch documentation update only: no merge to main, deployment, paid account, partner integration, contract, campaign, customer payment or live database change.


## Update 24 December 2026 — Portfolio integrity and historical PR reconciliation

The deep dossier now includes Appendix E, based on the opportunity-to-module crosswalk, the 24 December opportunity portfolio audit and the historical PR reconciliation.

- Latest dossier commit: `b8875775aefd601953476af4c40accfb7ef2b5f8`
- Dossier content blob SHA: `47d64704a620f00783115e28e08e2a5b106b590c`
- Verified dossier size: 89,458 characters.
- Appendix E preserves the 5,000-record shard verification, 1,230 complementary records / 1,229 normalized titles, the 84-module registry state labels, and missing historical PR paths without treating any as production-ready.
- The dossier also explicitly rejects describing 7,230 document-level catalogue entries as 7,230 unique implemented products.

Branch documentation only; PR #32 remains unmerged per the latest source audit. No merge, deploy, paid integration, spend, contract or live database change was performed.


## Update 24 December 2026 — Inception blueprint and development-register reconciliation

Appendix F was added to the deep dossier after fetching and reviewing the full 328-line Development Register, 299-line Master Plan, 528-line Ecosystem Blueprint and 116-line opportunity/module crosswalk.

- Latest dossier commit: `670714a45fa75b786eaa3710fa93e4f9a2a61f30`
- Dossier content blob SHA: `a06ea2c90d001fd43640ac407b84b52b142d38dd`
- Verified size: 113,126 characters.
- Appendix F reconstructs the original product nucleus, CASHUP Core, three commerce models, LIVE/auctions, vertical portfolio, STEPS/rewards, ARCADE/game truth, CONNECT, revenue, internationalization, development status and Definition of Done.
- It preserves the dated discrepancy between 76 modules (20 Dec) and 84 modules (later 24 Dec audit), and distinguishes earlier game targets from the 21 Dec updated targets.
- It records that successful CI/build evidence is not equivalent to physical-device, iOS store or production certification.

Documentation-only branch update. No merge, deploy, paid service, partner activation, spending, contract, wallet/payment/reward activation or live database change.


## Update 24 December 2026 — Product portfolio and commercial evidence (Appendix G)

Appendix G added to `docs/CASHUP_DEEP_ECOSYSTEM_DOSSIER_2026-12-24.md` after source-fetching eight further product/commercial specifications:
- Everyday essential products — `2fc27e8bd4c284f73068dcd46e840dc8b4c30bbf`
- Machines & Mobility World — `5769fe3a76fe93ef07fc16380c98857ec2e423c0`
- Fragrance & Global Payments — `a6d680c1235a4683501cd967ec2485e115e0199a`
- AutoCare AI — `d886595d5373b85bdc51b59c58b0f25104da897e`
- LocalPost AI — `a26e47d6aa4ad4dfc3df7e36ca37e94a3f21e6c9`
- ReputaAI Hospitality — `07567cfa32a3bf656b15c0fed9dea01565890ab8`
- Marketplace/Seller/Auctions — `ec734ed101f738475be10983bf6485dd5ca3aac6`
- Worldwide partner expansion — `7f5d93f5072f2f6ecf00fe6fe77cc683999b685b`
- Partnership email/CI audit — `0d5181e3147d03a63a09d326b7466c0ed0ee3ef7`
- New 2027 product backlog — `ec7ccf241543b2c6550fe70f20071d3cca31b6be`
- Global opportunities/new markets — `19433072598de8f01d18da9687a43964f22c3858`

Appendix G documents the 16 Machines & Mobility families and 326 unimplemented concepts, explicit product acceptance gates and prototype limitations, the distinction between local-browser seller/auction preparation and a live marketplace, payment/fragrance regulatory/provider gates, partner response vs actual acceptance, and the difference between gross publisher commission and platform fees. It also flags a 15-vs-16 arcade prototype count discrepancy for source/test reconciliation.

- Dossier commit: `98a198102640983908bc623563382bb4ad1d2b11`
- Dossier content blob SHA: `308628f4cd054e019307811585d6b82ec4e16331`
- Verified dossier size after append: 125,629 characters.
- Live GitHub read in this tranche: PR #32 open, unmerged, base main, head branch `integration/cashup-main-sync-2026-12-24`, head SHA `43c4412287eb1e5a6c59c23df1c92bc70bdebce4`; no merge/deploy/live migration/spend/provider activation was performed.

This remains an append-only recovery checkpoint. It does not declare total historical recovery or technical completion. Remaining tasks are the full game/mini-game JSON audit, complete repository/specification inventory, source-to-test-to-database-to-deployment traceability, remaining conversation/library transcript recovery and final discrepancy closure.


## Update 24 December 2026 — Game catalogue and CI target reconciliation (Appendix H)

Appendix H records the recursive branch inventory (587 blobs; 177 docs paths; 136 JSON/CSV/YAML files), the 20,000-concept main catalogue's 19 authoritative shards, the separate 20,000-concept mini-game index across ten shards, 16 arcade prototypes and four standalone mini-game implementations (none certified as production releases). It distinguishes the extra legacy `games/catalog-1000.json` from the 19-file authoritative index and preserves the 100 broad categories / 345 families / 1,000 discovery records (100 existing, 500 planned, 400 proposed).

A live CI audit exposed stale 2M/20K checks against the latest policy (25M complete main-game portfolio, 20M complete launch gate, 6.5M separate complete mini-games). The dependent catalogue index, mini-game manifest, policy tests and workflow labels were aligned to that policy on the integration branch. This does not claim CI success: exact-head runs were still pending/in progress when recorded. Earlier exact-head runs failed at the catalogue validation step and stale target gate; the run IDs and URLs are recorded in Appendix H.

- Dossier commit: `e6749d2dc047dc8735e51178d518786528c87819`
- Dossier content blob SHA: `35bd403514af746f6c036a4291789be063930948`
- Verified dossier size after append: 136,026 characters.
- Latest observed pre-index-update branch head: `207014b9eedca82644925571601ac1458a72d52a`; subsequent dossier/index writes advance it again.
- No merge to main, production deployment, live migration, spend or partner/provider activation.

Historical source registers from 15 Dec still explicitly list unclosed recovery gaps. Appendix H preserves those requirements and does not declare total recovery complete.


## Update 24 December 2026 — Historical Library and live Supabase evidence (Appendix I)

A recursive Library inventory found 102 files: 15 ZIPs, 7 HTMLs, 2 XLSX, 2 PDFs, 36 JPGs, 3 TXTs, 1 JSON, 32 PNGs and 4 APKs. Exact SHA-256 comparison identified six duplicate ZIP pairs and one duplicate XLSX pair. The initial prototype, mobile scaffolds, backend starter, Android wrappers, economic workbook, debug APKs and historical 19 Nov technical status were inspected. The early economic workbook has row-offset formula errors and is not a valid financial model without repair. The latest debug APK contains an embedded JS bundle with a native Health Connect and notification bridge, but remains a debug build and not store-release evidence.

A read-only Supabase refresh confirms ACTIVE_HEALTHY, 20 public application tables plus one private BRAIN specs table, 16/20 public tables with FORCE RLS and four RLS-only tables, 16 migrations, four active Edge Functions, 550 planned agents (263 read_only, 287 approval_required), autonomy disabled, emergency stop enabled, zero automated spend and human approval gates. The current issue report flags leaked-password protection disabled, three authenticated-callable SECURITY DEFINER functions and 13 unused indexes. The deployed ad-reward verification function's HMAC canonicalization lacks the timestamp freshness check described by a later branch specification; this mismatch is explicitly recorded for reconciliation before activation.

- Dossier commit: `fcd6d4a690660f21de610ed0d5a14183d84d4b8b`
- Dossier content blob SHA: `7dc78a87266d1251cdc7dcac420729912c79f39f`
- Verified dossier size after append: 148,646 characters.
- Read-only Supabase inspection only: no DDL, migration, RLS/Auth changes, Edge Function deployment, secret read, account deletion, data mutation, provider activation or spend.

Appendix I also records remaining image visual classification, HTML snapshot comparison, APK signing/source correspondence, MFA factor-state verification and deployed ad-reward mismatch review. This is another recovery checkpoint, not a declaration that all historical or technical work is complete.


## Update 24 December 2026 — Conversation decisions and verified Android preview release (Appendix J)

Appendix J adds recovered dated conversation evidence:
- 17 Nov zero-cost constraint and first web prototype/repository history;
- 20 Nov 26-product Web/Android/iOS roadmap and detailed MOTOR/offshore/sailing game scope;
- 22 Nov approved CLUB, PRICE, MISSIONS, SOCIAL, AI ASSISTANT, VIP and BRAIN, premium brand direction, plus separately classified Shazam-like music search request;
- 23 Nov approval for 20 genuinely functioning launch games;
- 14 Dec daily-use product and CASHUP-owned IP expansion;
- 20 Dec historical 2M/20K game-count snapshot, explicitly superseded by later 25M/20M/6.5M policy;
- 23 Dec prohibition on asking the user to install incomplete/test APKs.
It also records the 23 Dec CI success on commit `ff7cf8ec5ef2b6d605b0b3c9a87466fef7ef1b7d`: native validation and cross-platform runs succeeded; the Android release job built and emulator-installed/launched the preview APK. Artifact `cashup-android-release` contained a 60,159,908-byte APK with verified SHA-256 `09462c9e0146a11abebedf603e2a51f203d5a0126713b42a0da2829c2c918d78`. It targets the PR preview, not production, and is not the final physical-device/iOS/store release.
Current PR states rechecked: #32 open/draft/unmerged/mergeable (538 files, +323,874/-1,605; head `bf5946ec6cbc810351eda6cd798f8b90f714b2dc`); #28 open/draft/unmerged/not mergeable (434 files, +315,345/-1,564; head `88f65e06988d605034080e9d9ef9416afc43528a`).

- Dossier commit: `533ecb3be39ef031ace67feaf048471c6dcc2327`
- Dossier content blob SHA: `de9aa1d5e2a602503ef7a68e4fa6dd04783665c4`
- Verified dossier size after append: 159,054 characters.

Appendix J preserves the early no-cost instruction alongside later dated budgets for reconciliation by scope, and keeps approved feature scope separate from implementation/release evidence. No PR was merged and no production deployment or live migration was performed.


## Update 24 December 2026 — Security, step-counter and game-factory source audit (Appendix K)

Appendix K adds source-level reconciliation for the 22 Dec security/privacy/continuity requirements, privacy data inventory, independent step-counter plan, 15 Dec technical addendum, current Android/iOS bridge source and test script, 25M/20M/6.5M game factory policy, open-ended >25M strategic ambition, Arcadify gap register and PR reconciliation.
The current Android implementation uses a single hardware `Sensor.TYPE_STEP_COUNTER` as its step total, with `TYPE_STEP_DETECTOR` and accelerometer as diagnostics only; iOS uses HealthKit aggregate queries and per-source diagnostics. It does not use Health Connect as the Android fallback in the current branch implementation. A plausibility bound filters large deltas but does not establish that small arm-movement false positives are eliminated. Static tests passed on 23 Dec, but the physical Poco M7 4G accuracy matrix remains a separate release gate.
The game policy review preserves 25M complete main-game portfolio, 20M complete QA-ready launch gate, 6.5M separate mini-games and the later open-ended >25M ambition. It also flags the need to reconcile a 1,000-game batch section with the newer 20M gate, without treating any concept/prototype as complete.
- Dossier commit: `29823cca327f112bd8e588cb02ff3c713b55baee`
- Dossier content blob SHA: `4accef0a6e79aadb6a64558d53ee7ebc45032585`
- Verified dossier size after append: 168,644 characters.

No physical-device sensor test, live RLS change, migration, production deployment, paid provider activation or PR merge was performed.


## Update 24 December 2026 — Financial, commerce and launch-gate reconciliation (Appendix L)

Appendix L records the branch-only financial ledger, checkout/quote, stock reservation, return/refund and seller settlement foundations; the gaps in provider-event/payment-intent linkage, bank evidence, refunds, payouts and statutory accounting; the browser-local revenue reconciliation and pricing planners; service-cost billing verification limits; privacy/account-deletion blockers; and the commercial/legal activation gates.
A read-only comparison with the live Supabase table inventory confirms that the financial-commerce tables, seller/listing/auction tables and shared-commerce migrations described in the branch are not live. The current live points ledger is not a real-money wallet. No PSP, production credentials, payout account, customer funds, cashback liability, seller payout, migration, contract or spend was activated.
The review also preserves historical 15 Dec discrepancies: 2M/20K game target and 14 prototypes versus later 25M/20M/6.5M policy and 16 prototypes; 24+52 domain registry expansion while its document says 50 seeded entries.

- Dossier commit: `1e53a9316af5883c569feac2181bfeea1c634c06`
- Dossier content blob SHA: `449e12244483fd0fd6e6e4d1885e1117fb5d8f1c`
- Verified dossier size after append: 177,643 characters.

No live migrations, payment integrations, provider activations, contracts, account upgrades, or production release actions were performed.


## Update 24 December 2026 — Original Library artefacts and economic workbook audit (Appendix M)

Appendix M records the recursive Library inventory of 102 objects (15 ZIP, 7 HTML, 2 XLSX, 2 PDF, 36 JPG, 3 TXT, 1 JSON, 32 PNG, 4 APK), and reads the first-generation 17 Nov web prototypes, mobile scaffolds, Android source and WebView wrapper, backend starter SQL, launch packages, and `tap-rush.html`.
The original web/mobile builds clearly mark steps, points, rewards, wallet and partners as demo/not active; the early Supabase mobile scaffold has no real sensor integration, and the Android WebView package only wraps the live website. `tap-rush.html` is one playable local browser game with local high score, not a released tournament/monetized service.
A material financial defect was found in the original `CASHUP_piano_economico.xlsx`: five key formula cells in `Simulazione` (B9–B14, six cells) use incorrect row references, making the main simulation invalid for financial decisions. The scenario sheet has internally consistent formula references but still uses hypothetical assumptions. The workbook must be corrected and validated before use.
- Dossier commit: `440408a5fdea5a0a99a985cc7a1606dcb70a2f9d`
- Dossier content blob SHA: `55f5ba395fc5400f2c804992432014c091672b87`
- Verified dossier size after append: 188,406 characters.

The Appendix M Library tranche is a material source recovery step; it does not certify every visual asset, every APK, every later ZIP/workbook or every conversation transcript as individually reviewed. No source was deleted, no SQL was run, no live database was modified, and no APK was offered as a final release.


## Update 24 December 2026 — Full visual Library and 19 Nov baseline audit (Appendix N)

Appendix N adds a visual review of all 68 Library image objects (36 JPG, 32 PNG), SHA-256 deduplication (five exact duplicate pairs; 63 byte-distinct images), and a distinction between brand/design proposals and implementation evidence. It also reviews the fourth 17 Nov HTML revision, original Expo package metadata, duplicate Android instruction files and the 19 Nov technical baseline.
The 19 Nov snapshot confirms historical RLS/FORCE RLS checks, 550 planned BRAIN role/spec rows with autonomy off, emergency stop on, spend ceiling €0 and human approval requirements. It also documents that MFA TOTP was not yet registered then, automatic Free-plan backups were unavailable, and no full database dump existed. Those are historical facts, not present-state claims.
- Dossier commit: `251a5a59516dafa654f63de7cd9dcba62c156379`
- Dossier content blob SHA: `d7aa08ff15b20cfb14af389607e61ce776ee91f9`
- Verified dossier size after append: 193,254 characters.

All 68 image objects were reviewed as contact sheets and hashed. The four historical APK binaries are inventoried but not yet audited for signing, embedded commit, permissions, endpoints or runtime; the personal INPS PDF is excluded from CASHUP scope.


## Update 24 December 2026 — Forensic Android APK audit (Appendix O)

Appendix O examines all four historical APK binaries. Four names correspond to three unique byte contents; `app-debug.apk` and `cashup-steps-debug.apk` are exact duplicates. All manifests identify `com.cashup.mobile` v1.0.0, minSdk 26/targetSdk 36, and mark the app debuggable, backup-enabled and cleartext-traffic-enabled: these are debug builds, not production release packages.
The 20 Nov `app-debug(1).apk` includes a 1.27MB React Native bundle containing a WebView to the live CASHUP site and a Health Connect bridge that requests stepCount read permission and queries the cumulative daily sum. This supersedes the earlier 18 Nov instruction snapshot saying Health Connect was not integrated, but does not prove physical-device accuracy or correct operation on the user's phone. The later hardware STEP_COUNTER design is a separate architecture.
- Dossier commit: `67ed4a430a9daca491b9c940565c8544cf5bdf0f`
- Dossier content blob SHA: `df0231850c5861c6363abfd4656a5ecaa3a3a491`
- Verified dossier size after append: 197,696 characters.

APK signature provenance, build-to-commit correspondence, release signing and physical-device health accuracy remain unverified. No APK was rebuilt, signed or published.


## Update 24 December 2026 — Full main/mini game catalogue reconciliation (Appendix P)

Appendix P records the full parse of the 19 canonical main-catalogue shards (20,000 records), the additional unindexed 1,000-record shard (21,000 raw records total), the 10 mini-game shards (20,000 concepts), the 1,000 taxonomy records, 345 family records, 16 arcade prototypes and four separate mini-game implementations.
The canonical 20,000 main records all have unique IDs but are all `planned`, `playable=false`, `test_status=not_tested`. The unindexed extra 1,000-record shard yields 260 duplicate-title groups against the indexed catalogue; the full raw parse found 450 repeated-description groups. The mini-game records all have unique IDs but are `concept`, `playable=false`, with no per-record test status/category. These are catalogue concepts, not finished products.
Taxonomy status: 100 existing/authored categories, 500 planned, 400 proposed. The 345 family templates are not games. The 16 arcade and four mini-game local implementations remain prototypes, not production releases.
- Dossier commit: `37c4dfa9b77ae63b034306e92d3ecdd9d4a9771b`
- Dossier content blob SHA: `4a550abbc43eda322a15d7ce1758a1145c34230f`
- Verified dossier size after append: 204,057 characters.


## Update 24 December 2026 — Exhaustive game-catalogue JSON audit (Appendix P)

Appendix P records the parsed audit of all 42 `games/*.json` files in the recursive branch tree. The 20 main-catalog record files contain 21,000 physical records, all with unique IDs and status `planned`; 260 normalized duplicate-title groups exist. One extra 1,000-record file (`catalog-1000.json`) is not referenced by the 20,000-record catalogue index. The official index records 20,000 authored concepts, zero complete games and 16 playable prototypes; the extra file is an unresolved integrity discrepancy, not an authorized count increase.
The 10 mini-game shards contain exactly 20,000 unique concept records; all are `playable:false`, with zero playable mini-games. The 100-category family taxonomy, 345 families, 1,000 discovery records (100 existing / 500 planned / 400 proposed) and 600-category approved plan are separate layers. Machines & Mobility (326), Electric Motors & Powertrain (120) and Electronics & Technology (64) add 510 sector-specific backlog concepts, not completed games.
Competition Network, Flexible Access & Monetization, and Universal Customization policies are specifications only; no live tournaments, billing/ads/affiliate activations or universal customization tool are live.
- Dossier commit: `f95727c71bea2a808ff3d8149fa2b7b979cb901b`
- Dossier content blob SHA: `8973e66c75ae889c34f6f60514ff734435367047`
- Verified dossier size after append: 212,017 characters.

The audit is branch-specific. The discrepancy and duplicate titles require canonicalization and semantic review before catalogue cleanup; no records were deleted or altered.


## Update 24 December 2026 — Repository, module registry, CI and live Supabase reconciliation (Appendix Q)

Appendix Q records the complete recursive repository snapshot (587 files) and the current PR #32 snapshot: open, draft, unmerged, base main, 2,038 commits and 538 changed files. At head `b585c002e9a39df2fae507a8f05e4167de61de4f`, product-workspace CI was pending, cross-platform and native checks queued, dependency security verification in progress; no final workflow result yet.
A concrete module-readiness mismatch was found: `modules.json` says 1 active / 10 beta / 73 planned, while `module-specifications.json` says 1 active / 2 beta / 81 planned, despite both containing 84 modules and 84 API contracts. The SQL registry matches modules.json, not the specification readiness labels.
A concrete stale validator was found: `validate-ecosystem-implementation.mjs` still expects a 2M main-game launch target and 20K mini-game launch target, while the authoritative policy requires 20M complete main games at launch and 6.5M complete mini-games separately. The cross-platform CI workflow includes this stale validator; update and rerun before treating CI as release evidence.
The live Supabase audit remains read-only: 20 application tables (all RLS, 16 FORCE RLS), 16 recorded migrations, 550 BRAIN agents planned/inactive, 4 live Edge Functions, no real-money ledger/commission/ad reward records, missing live game-progress RPC/migration, account deletion blocked by unresolved NO ACTION FKs, and no active cloud progress migration. No live changes were made.
- Dossier commit: `eb14a032c49b10042b6f50e60333810213c8e467`
- Dossier content blob SHA: `4d9143d02a24220ad319ac06ff11dac4f4a4c9c8`
- Verified dossier size after append: 218,829 characters.


## Update 24 December 2026 — Main app and 84-module workspace surface (Appendix R)

Appendix R distinguishes the legacy main PWA home from the separate 84-module ecosystem directory. The main page exposes a high-level subset; `ecosystem/index.html` dynamically loads all 84 registry modules; `ecosystem/workspace.html` supplies 420 named generic workspaces (five per module), local/private drafts, optional owner-scoped cloud records and export, with provider/payment/analytics/notification slots explicitly not active. The 33 specialized-desk mapping entries all point to existing files but include duplicate IDs/aliases and some modules use only the generic workspace.
A correction is also recorded: the repository has 127 files under `scripts/` (120 CJS and 7 MJS); only two MJS files are test scripts, while other MJS files are validators/utilities. Do not describe all nine repository MJS files as tests.
- Dossier commit: `9b72a82fbb905b187dcb6dc1898048a44618f7d7`
- Dossier content blob SHA: `3ea4f0169e5d082d4bf28c4212f55d7b8104f816`
- Verified dossier size after append: 223,665 characters.


## Update 24 December 2026 — Playable game implementation audit (Appendix S)

Appendix S enumerates the 16 implemented main arcade prototypes (3 + 6 + 7) and the four separate standalone mini-game implementations (Memory Grid, Reflex Arena, Number Sprint, Brick Orbit). These have actual gameplay code and are mounted in the game index, but remain prototypes requiring per-game runtime, device, accessibility, localization, save/load, security and regression QA.
The main game cloud-progress source calls `cashup_save_game_progress`, but the live Supabase audit found that RPC/migration absent; cross-device game progress is therefore not live. Scores are not anti-cheat verified and do not award money or redeemable rewards. The separate mini-game concepts remain 20,000 with zero playable entries in their concept catalogue.
- Dossier commit: `fda9758a463b80721e7eefddf513ecc034ebe7c0`
- Dossier content blob SHA: `e7a33b5c773f31f90fb054fe9c9cbd4a986098b2`
- Verified dossier size after append: 227,369 characters.


## Update 24 December 2026 — Supabase implementation and CI reconciliation (Appendix T)

Appendix T records the PR #32 changed-file perimeter (538 paths), inventories 12 Supabase Edge Function entrypoints plus the shared payment-provider contract, and summarizes the SQL migration families for the ecosystem registry, account deletion, unified module records, rewards, financial core, trust, commerce, checkout, content governance, imports and game progress. It distinguishes branch SQL from live database deployment and provider activation.

At PR head `90cc99203f46ef9689a3012651a05d334c57f3d6`, all four GitHub Actions workflow runs completed successfully: product workspace checks, dependency security verification, cross-platform checks (including PostgreSQL/web/iOS jobs), and native app validation (Expo and Android). PR #32 remains open, draft and unmerged; CI success is not a production release or proof of live migrations/payments.

- Dossier commit: `c9790155984b2b833f4e91766465060ee30921de`
- Dossier content blob SHA: `4e4e64fd8ad2850ba557c186003666186bb71f30`
- Dossier Appendix T records source boundaries, migration/function inventory, CI results and remaining live verification work.


## Update 24 December 2026 — 84-module registry/specification/API crosswalk (Appendix U)

The branch's three canonical ecosystem files were parsed and reconciled: 84 unique module IDs in the registry, 84 specifications, and 84 API domain models; all ID sets match. The registry has 22 categories and readiness 1 active / 10 beta / 73 planned. Specifications contain 420 named workspace definitions and readiness 1 active / 2 beta / 81 planned. Eight governance/business desks have beta-vs-planned readiness discrepancies and specialized HTML paths that differ from their short conceptual specification routes. API domain models are contracts, not proof of 84 deployed APIs. Appendix U records the exact crosswalk and remaining per-module verification gates.

- Dossier commit: `7a7ab7b6910702052991fbde7984f80927bb00b7`
- Dossier content blob SHA: `b5bd39012aef45eaf2533140d93367f4280dd6ac`


## Provenance correction — quantitative game targets (24/12/2026)

The current direct-user decision recovered from 21 December 2026 23:34 UTC is **more than 25 million** main-catalogue games; the user explicitly said that 25 million is no longer sufficient. Do not interpret the 25,000,000 procedural variant index in `games/procedural-catalog.js` as 25 million distinct complete games. Exact final total and upper ceiling remain unspecified. No direct user-defined numerical main-game launch gate has been recovered; every game actually included in launch scope must be complete, playable, tested and approved.

The separate mini-game section target is **20,000**, excluded from the main total. The previously documented 6,500,000 mini-game target and 20,000,000 main-game launch gate were assistant-generated reconstructions, not primary user decisions; they have been retired from active policy. Current repository evidence remains 20,000 indexed mini-game concepts, four playable prototypes and zero release-verified mini-games.

Historical statements below that report exactly 25M, 20M at launch or 6.5M mini-games are retained as dated prior snapshots and are superseded by this correction. They must not be used as current policy.

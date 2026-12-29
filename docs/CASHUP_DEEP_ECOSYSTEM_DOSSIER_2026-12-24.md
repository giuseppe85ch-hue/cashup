# CASHUP — Dossier approfondito dell'intero ecosistema
Data: 24 dicembre 2026
Repository: giuseppe85ch-hue/cashup
Branch: integration/cashup-main-sync-2026-12-24
Natura: consolidamento analitico basato su fonti repository e Library. Non è trascrizione integrale di tutte le chat, non è certificazione tecnica e non valida la domanda commerciale.

## 0. Metodo e livelli di evidenza
Ogni elemento va classificato come: idea/visione; richiesta del fondatore; approvazione; proposta dell'assistente; specifica/catalogo; codice presente; prototipo; test verificato; operativo; rilasciato. Un record in un catalogo non è un prodotto, un prototipo non è un gioco completo, un workflow verde non certifica un altro commit, una bozza email non prova l'invio, un prospect non è un partner e una commissione pending non è un incasso.
Il perimetro è cumulativo: non eliminare divisioni o idee approvate per ragioni di budget. Le risorse decidono la sequenza e i gate, non cancellano la visione.

## 1. Origine e trasformazione
### 17 novembre 2026
I primi file Library sono index(1).html (demo Home, STEPS, rewards, shops/offers, invites, wallet, profile), CASHUP_piano_economico.xlsx (simulazione ipotetica con 10.000 utenti mensili, ricavo medio ipotetico €0,50 per utente/mese, quota premi ipotetica 40% e costi), index(2).html, index(3).html e index(4).html. Le prime demo contenevano valori simulati; non provavano pagamenti, premi o sensori attivi.
### 18 novembre
Il prodotto passa da app di movimento a ecosistema: finanza, viaggi, fitness, musica/audio, foto/video, educazione, animali, immobiliare, ristorazione, moda, tecnologia, produttività, servizi locali, mobilità, ambiente e intrattenimento. Vengono esplicitati marketplace, Luxury, Live, Deals, Seller, affiliate e aste. Identità verde smeraldo, verde notte, oro e bianco.
### 19–23 novembre
Blueprint con Core, marketplace affiliate e seller distinti, LIVE/aste, LUXURY, DEALS, SELLER, STEPS, wallet, punti, giochi e CONNECT. Wallet con ledger e saldi distinti. Aste con offerte server-authoritative, seller verification e moderazione. Roadmap di nove fasi, 172 righe sostanziali.
### 9–15 dicembre
Si espandono ricavi, partner, advertising, affiliate, sponsor, prodotti proprietari, AI, Business OS, opportunità globali, prodotti quotidiani, documenti, musica, immagini, video e cataloghi 56+44.
### 21–24 dicembre
Il repository registra 84 moduli, 33 divisioni economiche, 326 concept Machines & Mobility, 30 priorità commerciali, cataloghi opportunity su più shard, programmi di completamento e recupero. Sono dati di inventario/backlog, non 84 servizi live o ricavi.

## 2. Architettura unitaria e Core
CASHUP è un ecosistema internazionale, non una semplice app contapassi. Un account e un'identità comuni collegano verticali specializzati e prodotti autonomi.
Servizi trasversali: account/login/recupero/sessioni; profilo e preferenze; lingua/paese/valuta/consensi; wallet/ledger; punti e livelli; missioni, streak e sfide; amici, referral, gruppi e team; notifiche, calendario, eventi, classifiche e Hall of Fame; ricerca/cataloghi/filtri/preferiti; localizzazione facoltativa; pannelli utente/partner/seller/creator/admin; assistenza, reclami e moderazione; antifrode, audit, analytics e attribuzione; accessibilità; AI governata con approvazione umana.
L'app deve essere utile anche a chi non usa STEPS: commerce, games, contenuti, strumenti, servizi e community hanno valore autonomo.

## 3. Matrice delle 33 divisioni
Fonte: ecosystem/cost-funding-matrix.json. La matrice indica €0 di nuove spese autorizzate e €0 di spese ricorrenti autorizzate. Costi non quotati e non verificati restano sconosciuti, non zero.

| # | Divisione | Perimetro e ricavi potenziali | Gate essenziale |
|---:|---|---|---|
| 01 | Core platform, accounts & identity | PWA/native/web, autenticazione, profili; abilita le altre | Release, sicurezza, privacy, QA dispositivi |
| 02 | Steps, movement & health | Passi, sensori, engagement; missioni partner e sponsor | Accuratezza fisica, antifrode, accessibilità |
| 03 | Rewards, wallet & loyalty | Punti, premi, cashback; campagne finanziate | Fondi segregati, ledger, KYC/AML applicabile, payout |
| 04 | Games main catalogue | Giochi originali; ads, subscription, cosmetici, sponsor, licensing | Titolo giocabile, QA, IP, minori, accessibilità |
| 05 | Mini-games | Catalogo separato; ads e challenge sponsor | Conteggio separato e QA per titolo |
| 06 | Arcade, tournaments & competition | Solo/team/club/eventi; sponsor e premium cosmetics | Fairness, anti-cheat, fondi premi, dispute |
| 07 | Market, Seller, Deals & Auctions | Marketplace, listing, offerte, aste; commissioni e seller tools | Verifica seller, moderazione, checkout, resi, settlement |
| 08 | Luxury & collectibles | Lusso e annunci verificati; commissioni e premium placement | Autenticità, consumer rights, frodi |
| 09 | Live, events & experiences | Streaming, eventi, ticket e sponsor | Diritti, moderazione, sicurezza, rimborsi |
| 10 | Social, Community & messaging | Profili, amici, team, UGC; premium e sponsor | Privacy, moderazione, minori |
| 11 | Creator, Media & publishing | Creator tools, media, documenti, audio/video | Diritti, consenso, safety, compute economics |
| 12 | AI, Brain, Labs, Studio, Translate & Agents | AI, agenti, creazione, traduzione; SaaS/licenze | Privacy, model evaluation, human oversight, margine |
| 13 | Motor, Auto & Motorsports | Veicoli, marketplace, giochi, motorsport | Marchi, safety, dati veicolo, assicurazione |
| 14 | Fishing & Outdoor | Pesca, outdoor, attrezzature, guide, tornei | Regole locali, sicurezza, specie protette |
| 15 | Kids & Family | Esperienze e giochi famiglia | Age assurance, privacy minori, parental controls |
| 16 | Sports & Performance | Sport, training, community, gare | Diritti, claim salute, fairness, safeguarding |
| 17 | Simulation & education | Simulatori, formazione, skill | Accuratezza, accessibilità, età, IP |
| 18 | Travel & Local services | Discovery e booking referral | Consumer law, ruolo intermediario, disponibilità |
| 19 | Food & restaurants | Ristorazione, offerte, delivery referral | Allergeni, sicurezza alimentare, responsabilità |
| 20 | Home, living & energy | Casa, prodotti, servizi, energia | Claim verificabili, consenso lead |
| 21 | Jobs & opportunities | Annunci, matching, career services | Diritto lavoro, discriminazione, truffe |
| 22 | Finance & payments | Opzioni pagamento e utilities | Licenze, AML/KYC, no custody senza approvazione |
| 23 | Education & skills | Corsi, tutor, learning paths | Diritti, qualifiche, minori |
| 24 | Fragrance & daily-use products | Profumi, essenziali, discovery | Sicurezza, etichette, normativa cosmetici |
| 25 | Machines & Mobility World | 16 famiglie di macchine e veicoli | Safety, IP, export/sanzioni |
| 26 | Electronics & Technology | Device, elettronica, componenti, software | Conformità, garanzie, cybersecurity |
| 27 | Electric Motors & Powertrain | EV, batterie, motori, ricarica | Sicurezza batterie e standard |
| 28 | Advertising & publisher network | Ads, publisher tools, misurazione | Consenso, disclosure, invalid traffic, minori |
| 29 | Affiliate & partner commerce | Affiliate, lead, offerwall, referral | Termini, geo, attribuzione, reversal, pagamento |
| 30 | Internationalization & localization | Lingue, valute, RTL, adattamento paese | Compliance per singolo paese |
| 31 | Trust, safety, legal & operations | Moderazione, privacy, sicurezza, supporto | Obbligatorio prima del lancio interessato |
| 32 | Universal customization & creator workshop | Personalizzazione, calibrazione, sandbox | Safety, interoperabilità, IP, test |
| 33 | Maps, discovery & recommendations | Negozi vicini, mappe, ricerca | Consenso posizione, ranking trasparente, API caps |

## 4. Registro degli 84 moduli
Il registro ecosystem/modules.json contiene 84 voci in 22 categorie; stati dichiarati 1 active, 10 beta, 73 planned. Questo non certifica che i moduli siano pubblici o integrati end-to-end.
Le aree comprendono Core/account; STEPS; rewards/wallet; games/mini-games/tornei; Market/Seller/Deals/Auctions/Luxury/Live; Social/Community/messaging; Creator/Media/publishing; AI/Brain/Labs/Studio/Translate/Agents; Motor/Auto/Motorsports; Fishing/Outdoor; Kids/Family; Sports/Simulation/Education; Travel/Local/Food/Restaurants/Home/Energy/Jobs; Finance/Payments/eSIM; Business Suite/Procurement; Fragrance/Daily Products; Electronics/Technology/Electric Motors/Machines & Mobility; Advertising/Partner Network/BI/Maps; Security & Privacy, Support, Rewards Business, Security Continuity, International Compliance, Notice & Appeals, Anti-Fraud, Monetization Control, Revenue Settlement, Pricing & Unit Economics, Financial & Commerce Reconciliation.
Il registro originale conserva ID, stato e descrizione di tutte le voci e resta fonte canonica.

## 5. Commerce: non confondere i modelli
1. Affiliate-first Market: discovery e comparazione da feed/API autorizzati; checkout e spedizione restano al merchant; CASHUP attribuisce conversioni e commissioni.
2. Marketplace Seller: onboarding, verifica, catalogo, prezzi, stock, ordini, pagamenti, payout, spedizione, resi, rimborsi, dispute, reputazione e dashboard.
3. Deals/Deal VIP: coupon, sconti, offerte flash, campagne locali/globali e visibilità premium con disclosure.
4. LIVE commerce: host, dirette, chat moderata, schede prodotto, sponsor e replay.
5. Aste: offerte server-authoritative, atomiche e idempotenti; timer, anti-sniping, pagamento, cancellazioni e dispute. Le aste fanno parte del perimetro e non vanno omesse.
6. Luxury: autenticità, verifica seller, tracciabilità e standard premium.
7. Seller tools: cataloghi, ordini, campagne, coupon, analytics, clienti, commissioni e settlement.
Nessuno di questi flussi è live per il solo fatto che sia specificato.

## 6. STEPS, punti, premi e wallet
Funzioni: passi/attività, obiettivi, livelli, missioni, streak, sfide individuali e di gruppo, visite partner con consenso posizione, classifiche ed eventi sponsorizzati. Difetto storico: falsi passi da oscillazioni del braccio sul dispositivo di prova. Separare raw steps, validated steps, punti, rewards pending e redeemable. Nessun premio fino a test fisici ripetibili, antifrode e finanziamento.
Ledger distinto per punti non monetari, crediti promozionali, cashback pending/confirmed, premi, denaro e rimborsi. No cashback a carico CASHUP; soltanto fondi partner verificati. Non pagare denaro per il mero uso dell'app.

## 7. ARCADE e giochi
Le fonti conservano target storici differenti: 100/200/600/1.000 giochi al lancio; cataloghi 1,5M/2M/10M/25M e oltre; mini-games separati. La specifica più recente consultata nel master ecosystem indica 25M catalogo, 20M release-ready target e 6,5M mini-games, mentre altre decisioni recenti hanno espresso target diversi. Per il target corrente prevale il file catalog-policy sul commit aggiornato, non un riepilogo storico. Concept, varianti, prototipi, titoli completi, QA e release sono conteggi separati.
Requisiti: IP originale e sviluppo interno; giochi brevi e profondi; bambini, adolescenti, adulti e persone con disabilità; carte/tavolo/dadi, arcade, puzzle, strategia, simulazione, sport, motori, caccia simulata, cani/addestramento, tiro a volo simulato, arco, equitazione/Palio/trotto/galoppo/polo, pallanuoto, gare acqua/mare, pesca, tornei e team. No pay-to-win nelle competizioni monetarie.
Machines & Mobility: 326 concept in 16 famiglie, tutti backlog/non implementati; il file conserva i titoli completi e 73 espansioni motorsport. Non sono giochi finiti.

## 8. CONNECT, SOCIAL e CREATOR
CONNECT include nickname e identità pubblica controllata, privacy, profilo, amici, inviti, gruppi, chat testuale, presenza, matchmaking, lobby, rematch, squadre, tornei e anti-cheat. Voce solo dopo stima costi, moderazione e sicurezza. CONNECT, SOCIAL e CREATOR sono integrati ma mantengono ruoli e permessi distinti. Necessari blocco, segnalazione, ricorso, anti-spam e tutela minori.

## 9. MEDIA, MUSIC ID, STUDIO e Office
Music ID: riconoscimento da campione, titolo/artista/album/metadati, cronologia e preferiti; fingerprinting e cataloghi autorizzati. Provider candidati non sono integrazioni approvate. Distinguere identificazione dalla riproduzione, che richiede diritti.
Music Rights Desk: metadati, licenze e attribuzioni. Audio Notes: trascrizione/riassunto/ricerca su registrazioni autorizzate. Audio Studio: pulizia, trascrizione, sottotitoli, doppiaggio, sintesi vocale e voice-over con consenso. Video Studio: creazione, editing, personalizzazione, animazioni, sottotitoli, voice-over, clip social, presentazioni e video aziendali. Image Studio: immagini, illustrazioni, loghi, grafiche, immagini prodotto, ritocco, sfondi e brand kit. Office/Document Studio: PDF, DOCX, XLSX, PPTX, CSV, moduli, OCR, scansione, conversione, firme tramite provider autorizzati, riassunti e traduzione. Media/Publishing: newsletter, podcast, audiolibri, libri digitali, contenuti formativi, fact-checking, sottotitoli e diritti. Translate: testi, documenti e interfacce; distinguere automatico da certificato.

## 10. Machines & Mobility World: 16 famiglie e 326 concept
Conteggi del catalogo:
- Automotive & Motorsport 110
- Aircraft & Aviation 22
- Helicopter & Rescue 10
- Marine & Powerboat 23
- Motorcycles & Two Wheels 24
- Agriculture & Tractors 16
- Snow & Ice Machines 16
- Trucks & Heavy Transport 15
- Railways & Locomotives 11
- Construction & Industrial Machines 13
- Karting & Micromobility 11
- Offroad & Special Vehicles 11
- Emergency & Rescue Vehicles 11
- Robotics & Autonomous Machines 11
- Space & Exploration Vehicles 11
- Alternative Flight & Ballooning 11
I concept coprono restauro, progettazione, tuning, gestione, simulazione, competizione e ingegneria. Espansione aggiuntiva di 73 concept: rally, drag racing a più distanze, motorsport americano, NASCAR-style, CASHUP ELECTRIC e CASHUP DAKAR. Marchi ufficiali e nomi di campionati richiedono diritti; in assenza si usano equivalenti originali. Personalizzazione entro compatibilità, sicurezza e fair play.

## 11. Mappa 360° e prodotti quotidiani
14 famiglie: AI/agenti/automazione; Create immagini/video/audio/design; Office/documenti/conoscenza; Business OS; Commerce/marketplace/scambi; Learn/lavoro/competenze; Life/casa/servizi quotidiani; Mobility/Motor/Travel; Health/Accessibility; Games/Social/Entertainment; Trust/Security/Privacy; Data/Maps/Intelligence; Developer Platform; Media/Publishing.
15 ipotesi differenzianti: Intent-to-Outcome; Life Admin Vault; Universal File Rescue; Accessibility Twin; Small Business Autopilot; Skill-to-Work Simulator; Product Passport; Local Capacity Exchange; Universal Meeting Memory; Price & Contract Clarity; Repair Before Replace; Personal Data Portability; Creator-to-Commerce Kit; Offline-First Community; Verified Opportunity Radar.
Prodotti quotidiani storici: Home Ledger, Utility Watch, Appliance Passport, Home Repair Planner, Shared Household, Pantry & Expiry, Smart Basket, Meal Planner, Food Waste Saver, Household Refill, Daily Desk, Subscription Radar, Returns & Warranty, Package Hub, Errand Optimizer, Personal Vault, Family & Care Organizer, Pet Passport, Accessibility Companion, Senior Simple, Vehicle Wallet, Mobility Cost, Repair Match, Home Hub, Smart Labels, Accessibility Kit.
Nuove linee includono profumi/fragranze e beni essenziali. Non inventare nomi di brand o fornitori non presenti nelle fonti.

## 12. Le 56 opportunità globali
Fonte canonica: docs/ADDENDUM_CATALOGHI_56_44_ROADMAP_CONNECT_MEDIA_2026-12-15.md. Sono backlog, non prodotti implementati.
1 INBOX ZERO; 2 QUOTE TO CASH; 3 MEETING TO ACTION; 4 FORM PILOT; 5 POLICY TRANSLATOR; 6 AGENT CONTROL ROOM; 7 DATA CLEAN ROOM; 8 DOCUMENT DIFF; 9 FAMILY SCAM CHECK; 10 DOMAIN WATCH; 11 PRIVACY DASHBOARD; 12 INCIDENT KIT; 13 SELLER TRUST; 14 CONSENT MANAGER; 15 BACKUP PROOF; 16 SUBSCRIPTION EXIT; 17 FEE FINDER; 18 REPAIR OR REPLACE; 19 SHARED BUY; 20 PRICE ALERT NETWORK; 21 FOOD RESCUE; 22 TOOL LIBRARY; 23 SKILL PROOF; 24 MICRO APPRENTICE; 25 SHIFT SWAP; 26 FREELANCE DESK; 27 RETURN TO WORK; 28 LOCAL EXPERT; 29 JOB MATCH ACCESSIBLE; 30 RETURN DESK; 31 STOCK RESCUE; 32 DELIVERY EXCEPTION; 33 PACK OPTIMIZER; 34 RECALL ALERT; 35 REUSE SUPPLY; 36 CATALOG LOCALIZER; 37 NEIGHBOR HELP; 38 BUILDING DESK; 39 ACCESS MAP; 40 COMMUNITY ASSETS; 41 PUBLIC SERVICE GUIDE; 42 DISASTER CHECK-IN; 43 CREATOR RIGHTS; 44 AUDIO NOTES; 45 KNOWLEDGE CARDS; 46 LANGUAGE EXCHANGE; 47 ACCESS MEDIA; 48 MUSIC RIGHTS DESK; 49 CLINIC ADMIN; 50 CARE HOME OPS; 51 CONSTRUCTION LOG; 52 INSPECTION TRAIL; 53 MARINA DESK; 54 TOUR OPERATOR KIT; 55 VENUE ENERGY; 56 EQUIPMENT RENTAL.
Modelli: SaaS per utente/sede/dispositivo/volume; licenze; piani famiglia/pro; commissioni; setup, formazione, assistenza e migrazione; API/white-label; hardware solo dopo validazione; consulenza/audit con qualifiche e ambito espliciti. Priorità proposte: Quote to Cash, Return Desk, Agent Control Room, Subscription Exit, Building Desk, Construction Log, Recall Alert, Skill Proof, Food Rescue.

## 13. I 44 prodotti/servizi 2027
Fonte canonica: stesso addendum. Backlog non implementato.
1 AI BILLING GUARD; 2 AI PERMISSION VAULT; 3 AI OUTPUT REVIEW; 4 AI TRACE; 5 AI MODEL ROUTER; 6 AI FALLBACK; 7 AI KNOWLEDGE SYNC; 8 AI CONTRACT MONITOR; 9 CASHFLOW RADAR; 10 PAYMENT MATCH; 11 EXPENSE EVIDENCE; 12 CUSTOMER DEPOSIT; 13 LATE PAYMENT DESK; 14 MICRO ERP CONNECT; 15 PROFIT PER JOB; 16 TENDER RADAR; 17 ACCESS REVIEW; 18 VENDOR RISK FILE; 19 PHISHING DRILL; 20 RECOVERY DRILL; 21 DEVICE LIFECYCLE; 22 INCIDENT COMMUNICATOR; 23 DATA RETENTION MAP; 24 SERVICE STATUS PAGE; 25 PRODUCT DATA HUB; 26 MARKETPLACE SYNC; 27 TRADE DOCUMENT KIT; 28 LANDED COST ESTIMATOR; 29 SUPPLIER ONBOARDING; 30 WARRANTY NETWORK; 31 PRODUCT REPAIR PASSPORT; 32 RESELLER PORTAL; 33 BUILDING METER; 34 SOLAR RETURN; 35 LEAK RESPONSE; 36 HOME MAINTENANCE SCORE; 37 WASTE PICKUP; 38 SHARED FACILITY; 39 PLAIN LANGUAGE; 40 FORM ACCESSIBILITY; 41 SKILL PATH BUILDER; 42 CARE VISIT LOG; 43 INTERPRETER DESK; 44 PUBLIC FORM GUIDE.
Mercati citati: Golfo/UAE, Giappone, Singapore, UE/UK, USA/Canada, Cina e altri mercati asiatici. Priorità proposte: AI Billing Guard, Payment Match, Access Review, Product Data Hub, Warranty Network, Plain Language, Building Meter, Tender Radar.

## 14. Matrice delle 5.000 opportunità
Audit dei dieci shard: 500 record ciascuno, 5.000 totali, 100 settori e 50 record per settore. Dieci archetipi ripetuti: digital workflow register; customer/supplier portal; controlled process automation; deadline/anomaly monitor; offer/total-cost comparator; verified provider marketplace; quote/order/approval manager; KPI/margin analytics; professional training/certification; software/digital IP licensing.
Cinque gruppi buyer: microbusiness/professionisti; PMI con team; multi-site/franchise; operatori specializzati/fornitori; associazioni/reti/consorzi.
Geografie: Italia/UE 1.000; UE/UK 1.000; Golfo/Singapore 1.000; Nord America 1.000; Giappone/Corea/Australia 1.000. Score: 3=1.000, 4=2.500, 5=1.500; priorità high=1.500, medium=3.500. Revenue model: subscription 3.000; lead-fee, commission, premium e licensing 500 ciascuno. Tutti status idea-backlog e readiness not-implemented.
Questa matrice non rappresenta 5.000 opportunità validate individualmente: ogni settore riusa gli stessi dieci modelli. La validazione richiede 10 colloqui buyer, 5 alternative concorrenti, willingness to pay, CAC, margine lordo, churn e compliance locale.

## 15. Portfolio prioritario di 30 prodotti
Tutti not-implemented; prioritizzazione dichiarata ipotesi non validata:
1 Campaign Measurement Studio; 2 Affiliate Operations Hub; 3 Partner Directory & Leads; 4 Creator Commerce Kit; 5 Sponsored Placement Manager; 6 Merchant Feed Optimizer; 7 Incrementality Test Planner; 8 Local Business Growth; 9 Deal & Coupon Attribution; 10 Newsletter Affiliate Desk; 11 B2B RFQ Exchange; 12 Subscription Referral Manager; 13 Post-Purchase Discovery; 14 Publisher Revenue Dashboard; 15 Creator Rights Licensing; 16 Retail Media Campaign Desk; 17 Affiliate Quality Monitor; 18 Global Campaign Localizer; 19 Event Sponsor Exchange; 20 Energy Upgrade Leads; 21 Home Services Marketplace; 22 Travel Experience Affiliates; 23 Food & Hospitality Media; 24 Sports Club Sponsor Manager; 25 Repair & Reuse Referrals; 26 SaaS Affiliate Marketplace; 27 API Partner Exchange; 28 Creative Testing Desk; 29 Consent Preference Manager; 30 Affiliate Settlement Reconciliation.
Business Engine proposto: partner registry, offerte/campagne, workflow approvazione, attribution, lead/order event ledger, commission/reversal ledger, settlement reconciliation, billing/provider integration, consent/disclosure, fraud/risk, analytics e audit. Click, lead, ordini non pagati, commissioni pending e budget annunciato non sono incassi.

## 16. Altri cataloghi e deduplicazione
Sei registri complementari: 160 idee/16 categorie; 200/25; 200/20; 250/25; 300/30; 120/12 settori e 32 partner candidati. Totale 1.230 record; 1.229 titoli normalizzati distinti e un duplicato esatto noto (“Promemoria filtri e consumabili”) mantenendo due ID. 500 record advertising/affiliate e 500 detailed-ops sono stati controllati separatamente senza duplicati esatti interni. Deduplicazione semantica e scansione incrociata completa non concluse. 7.230 è il totale documentale aggregato dei cataloghi considerati, non il numero di prodotti unici verificati.

## 17. Roadmap originale in nove fasi
Fonte docs/SECTOR_DELIVERY_ROADMAP.md, versione 1.0, 23 novembre 2026, 173 righe fisiche/172 sostanziali.
- Fase 0: stabilità e fondazioni — Android/iOS/web, account, RLS, sessioni, privacy, accessibilità, QA.
- Fase 1: primo motore commerciale — MARKET affiliate, DEALS, missioni, STEPS validato, wallet/ledger/referral.
- Fase 2: SELLER, marketplace, community, CLUB, PRICE, CONNECT, SOCIAL, CREATOR.
- Fase 3: LIVE, streaming, aste, MEDIA, MUSIC, PHOTO/STUDIO.
- Fase 4: ARCADE e intrattenimento, giochi classici e profondi, progressione, cloud save, multiplayer, QA.
- Fase 5: verticali specializzate — Motor, Rally, 4x4, Electric, Dakar, NASCAR-style, moto, motocross, enduro, offshore, sailing, sports, sim, fishing.
- Fase 6: Luxury, Travel, Food, Home, Auto, Jobs, Kids, Education, Pets, Real Estate, Beauty, Tech, Productivity, Local, Mobility, Green, Finance.
- Fase 7: BRAIN, LABS, TRANSLATE, AGENTS, STUDIO con controllo costi, privacy e approvazione umana.
- Fase 8: crescita internazionale, lingue, valute, RTL, store e marketing localizzato.
Gate di operatività: flusso implementato; dati leciti/aggiornati; backend e permessi testati; privacy/sicurezza/moderazione/accessibilità; casi limite; supporto/costi/monetizzazione; partner/licenze dove necessari.

## 18. Economia e monetizzazione
Canali: advertising, rewarded ads facoltativi, affiliate, offerwall solo con autorizzazione, missioni sponsorizzate, eventi, paid placement merchant, commissioni marketplace, seller tools, subscription/VIP, cosmetici e game packs non pay-to-win, ticket/experience affiliate, travel/eSIM, B2B SaaS, API, licensing, white-label, reseller, consulenza e formazione. Non vendere dati personali. Cashback e premi solo partner-funded e riconciliati. No denaro per mero uso.
Per ogni divisione distinguere ricavo lordo, commissioni pending/approved/reversed/paid, costi variabili, imposte, rimborsi, frodi, supporto, margine e liquidità.

## 19. Partner, mercati e distribuzione
Prospect nominati nelle fonti: Awin, Rakuten, Airalo, Ubigi, Saily, Gigago, Roambee, Vynk, Nomad, World Mobile, SimAbove, Horizon eSIM, DMS/Choueiri, Fluct, Dormknight, ShowHeroes, Halo eSIM, NUMU, PlanJapan, JNTO Dubai. Sono prospect/candidati, non accordi attivi o ricavi.
Mercati: Italia/Europa, UK, USA/Canada, UAE, Arabia Saudita, Kuwait, Qatar, Giappone, Singapore, Cina; ricerca estesa a India, Sud-est asiatico, America Latina e Africa. La Cina è un ingresso separato. Canali: web, Android, iOS, Huawei AppGallery, store regionali, marketplace software, plugin/API e B2B. Serve compliance paese per paese.

## 20. IP e governance
Sviluppo interno di giochi e software proprietari; proprietà CASHUP di codice, asset, gameplay, design, marchi e know-how originali. Nessun pagamento a studi/sviluppatori esterni per creare giochi. Nessuna spesa, canone, assunzione, account a pagamento, API/SDK a pagamento, campagna, contratto, esclusiva o minimo garantito senza approvazione. Nessun merge main, deploy produzione, migrazione live o attivazione pagamenti/premi/provider senza approvazione specifica.
Il fondatore vuole controllo e proprietà unica; nessun dipendente come presupposto. Budget indicato per gennaio 2027: €2.000 totali inclusa costituzione, non autorizzazione generica a spenderli. Utili distribuibili dopo costi, imposte e riserve: 30% compenso fondatore, 25% sviluppo, 20% riserva, 15% marketing, 10% innovazione. Possibilità di lasciare/reinvestire utili fino a circa due anni.

## 21. CASHUP BRAIN
Scelta più recente: 550 profili/ruoli progettati, non agenti runtime attivi. Stato riportato: provider/model null, tool allowlist vuota, autonomia disabilitata, emergency stop attivo, spesa automatica massima €0; approvazione umana per azioni finanziarie/ad alto rischio. Le ambizioni storiche 10.000 e 15 milioni sono obiettivi architetturali, non processi attivi. Prima di attivare: MFA, sandbox, permessi minimi, audit, budget, test avversariali, rollback e autorizzazioni per categoria.

## 22. Stato tecnico e prove
Sito cashup-859.pages.dev; repository GitHub; Supabase Auth/profiles con RLS, tabelle BRAIN, PWA e TWA in fasi precedenti. Piano Supabase Free. Migrazioni SQL nel branch non equivalgono a migrazioni live. PR #32 risultava draft/non merged nell'ultimo stato verificato precedente. Non dichiarare deploy, CI, app store, pagamenti, ads, premi, affiliate, payout o iOS release senza verifica puntuale di commit/run/ambiente.
STEPS ha falsi positivi da movimento del braccio; nessun premio finché accuratezza non è provata. Cataloghi e prototipi giochi non equivalgono a titoli completi; nel registro di release più recente, zero titoli certificati al gate. BRAIN non attivo. Wallet e provider non live. AutoCare AI approvato come direzione/prodotto autonomo AUTO & MOBILITY, ma backup cloud certificato, multi-tenant, OBD, dati OEM e AI reale richiedono prove separate.

## 23. Lacune reali da chiudere
1. Trascrizioni integrali e cronologia messaggio per messaggio di tutte le conversazioni.
2. Ogni decisione, approvazione e correzione con timestamp, fonte e versione.
3. Cataloghi giochi/mini-games: ID, categorie, concept, prototipi, build, QA, diritti e stato.
4. Inventario UI/UX schermata per schermata, icone, animazioni e correzioni.
5. Profumi: famiglie, prodotti, fornitori, brand, private label, margini, conformità e specifiche.
6. Prodotti quotidiani e verticali con ID e fonti.
7. Email partner: messaggio, invio verificato, risposta, stato e prossima azione.
8. Tutti i JSON e shard con deduplicazione semantica e crosswalk a moduli/divisioni.
9. Stato tecnico attuale per commit: test, CI, PR, deploy, Supabase live, APK/IPA e store.
10. Documenti legali, costi provider, mercati e compliance aggiornati.
11. Decisioni del fondatore successive al 24 dicembre e aggiornamenti target.

## 24. Fonti canoniche
- docs/CASHUP_MASTER_ECOSYSTEM_SPEC_2026-12-24.md
- docs/ADDENDUM_CATALOGHI_56_44_ROADMAP_CONNECT_MEDIA_2026-12-15.md
- docs/SECTOR_DELIVERY_ROADMAP.md
- docs/CASHUP-360-OPPORTUNITY-MAP.md
- docs/CASHUP_OPPORTUNITY_PORTFOLIO_AUDIT_2026-12-24.md
- docs/RICOSTRUZIONE_STORICA_DETTAGLIATA_CASHUP_2026-12-15.md
- docs/REGISTRO_STORICO_DECISIONI_CASHUP_2026-12-15.md
- docs/REGISTRO_LACUNE_E_RICONCILIAZIONE_CASHUP_2026-12-15.md
- docs/CASHUP_INCEPTION_SOURCE_RECOVERY_2026-11-17_TO_2026-12-24.md
- docs/CASHUP_MASTER_RECOVERY_INCEPTION_TO_2026-12-24.md
- docs/CASHUP_MASTER_ARCHIVE_RECOVERY_2026-12-24.md
- ecosystem/modules.json, ecosystem/cost-funding-matrix.json e tutti i JSON opportunity
- games/machines-mobility-catalog.json, games/electric-motors-mobility-catalog.json, games/catalog-policy.json e cataloghi games/mini-games.

## 25. Metodo per completare il recupero
Ogni elemento deve avere ID stabile, titolo, descrizione originale, data, fonte, autore, approvazione, stato, dipendenze, modello ricavo, costi noti/ignoti, gate, decisioni successive e prova/commit. Non sovrascrivere record precedenti. Se due voci sembrano duplicate, mantenere entrambi gli ID e collegarli come possibili duplicati fino a revisione umana. Nessun totale aggregato va chiamato “prodotti unici” senza deduplicazione documentata.


# APPENDICE A — Motore ricavi, architettura tecnica e disciplina commerciale
Aggiornamento: 24 dicembre 2026. Questa appendice conserva le distinzioni delle fonti economiche e non converte piani in ricavi.

## A1. Fonti economiche primarie e integrità
- `CASHUP_REVENUE_ENGINE_PORTFOLIO_2026-12-11.md`, blob SHA `b2a06445be17fbe5bfcab0bd8b4166c949068466`, 207 righe: strategic operating draft; esplicitamente non forecast, contratto o ricavo attivato.
- `CASHUP_REVENUE_INTEGRATION_ARCHITECTURE.md`, blob SHA `e08b2bf97ff7fa6a7c4fbe2af91b9fdad068afe5`, 78 righe: proposed implementation contract; nessuna credenziale provider o integrazione commerciale live.
- `CASHUP_ZERO_UPFRONT_REVENUE_PLAN_2026-12-09.md`, blob SHA `259f878922ca171eecbbab09cb1337cf2a31a435`, 67 righe: canali senza anticipo, ma non senza lavoro, compliance, approvazione o rischio.
- `CASHUP-500-AD-AFFILIATE-DETAILED-OPERATIONS-2026-12-21.md`, blob SHA `3d04d8d873ce535ebba0780cd63b3a8fc77bd63b`, 120 righe: 500 schede in 50 linee verticali, 10 varianti per linea; catalogo operativo da validare, non pipeline commerciale attiva.
- `CASHUP-INTERNATIONAL-SPONSORSHIP-COMMERCIAL-DOSSIER-2026-12-22.md`, blob SHA `3fe8ccb9bfde040220826350ea8fe228270a03f1`, 119 righe: due prospect aggiuntivi DHL Group e Advantest; nessun contatto, candidatura o proposta inviata; €0 spesa autorizzata.
- `CASHUP-PARTNER-ACQUISITION-EXECUTION-PACK-2026-12-22.md`, blob SHA `c541408cb06b2d86bfe1c708b4b4f7ed4e9eb658`, 178 righe: manuale di qualifica e negoziazione; nessun outreach o application inviato.
- `CASHUP_REVENUE_OPPORTUNITIES_AND_PARTNER_PIPELINE_2026-12-20.md`: il percorso non è presente sul branch consultato (404). Non dichiararne contenuti recuperati; cercare il nome esatto in Library e nella lista repository prima di ricostruirlo.

## A2. Catalogo dei flussi di ricavo (non esclusivo)
Le fonti economiche elencano queste superfici:
1. Sponsorship diretta di brand, divisioni e categorie.
2. Missioni sponsorizzate, con campaign fee e budget premio finanziato.
3. Challenge sponsorizzate, tornei e stagioni.
4. Listing merchant e paid placement con etichetta pubblicitaria.
5. Affiliate commerce (CPS/CPA) con vendite validate.
6. Coupon e codici promozionali confermati dal merchant.
7. Cashback derivato solo da commissione approvata, al netto di fee e riserva.
8. Luxury/premium deal placement.
9. Travel, hotel, trasporti, attività, ticket ed esperienze affiliate.
10. Sponsorship di turismo, destinazioni, città, aeroporti ed eventi.
11. Automotive, mobility, telecom, elettronica, energia e food campaigns.
12. App advertising: display, native, CPM/CPC/CPA o revenue share.
13. Rewarded ads opzionali, con callback firmata lato server e limite abusi.
14. Offerwall solo se provider e advertiser autorizzano traffico incentivato.
15. Qualified lead referral/CPL con consenso e definizione scritta di lead valido.
16. Install/trial referral solo se traffico incentivato è consentito e il postback è validato.
17. Seller subscriptions, listing fee e marketplace commission.
18. Live auctions e transaction fees solo dopo seller verification, pagamenti, dispute e compliance.
19. Premium subscription e VIP per valore reale, cancellazione e supporto.
20. Cosmetic purchases, avatar, temi e personalizzazione non competitiva.
21. Game packs e contenuti opzionali, con diritti e age rating.
22. Creator/UGC campaign coordination e licensing dei diritti.
23. Newsletter/editorial sponsorship con audience consentita e misurata.
24. B2B insights aggregati privacy-safe, senza vendita di dati personali.
25. B2B SaaS, merchant tools, software referral ricorrenti.
26. Licensing, white-label, API, reseller e licenze di moduli proprietari.
27. Branded mini-game licensing, workforce learning ed education licensing.
28. Commerce media, offline-to-online/QR/NFC, destination marketing.
29. Recurring partner-funded loyalty per merchant.
30. Eventi, ticket, esperienze e servizi professionali/di formazione quando CASHUP possiede requisiti e capacità.

Le fonti non autorizzano a considerare questi flussi equivalenti per readiness: ciascuno ha un proprio gate, rischio, ciclo vendita e modello di cassa.

## A3. Architettura tecnica condivisa obbligatoria
Web, Android e iOS devono condividere catalogo, regole di campagna, disclosure, attribuzione e ledger. Gli SDK possono differire, ma decisioni economiche e accrediti restano server-authoritative.
Componenti previsti:
- Revenue catalog: provider, programmi, merchant, offerte, placement, campagne, paesi, valute, verticali, commissioni, restrizioni, date e stato revisione.
- Approval workflow: provider, merchant, offerta, coupon, creatività e missione iniziano draft/pending; niente auto-publishing.
- Offer delivery: inviare al client solo offerte attive, approvate, country-eligible e age-appropriate; segreti API mai nei client.
- Attribution: ID click/evento first-party, campagna, timestamp e stato consenso; soltanto tracking ammesso dal partner; vietati fingerprinting e tracking occulto.
- Postbacks: verifica server-side di firma/segreti; idempotenza per evitare doppie conversioni o doppi accrediti.
- Commission ledger immutabile con stati pending, approved, reversed, paid; importo lordo, valuta, fee e trattamento fiscale.
- Cashback liabilities separato: credito solo dopo approvazione e finestra di validazione; importo non superiore alla commissione effettivamente disponibile meno fee e riserva.
- Sponsor campaign budget: fondi confermati prima della campagna; registrare credito sponsor, fondi ricevuti, allocazione premi, prova delivery e riconciliazione.
- Reporting: impression, click, lead, install, ordini, GMV, commissioni pending/approved, storni, ricavi CASHUP, passività cashback, imposte e utile netto separati.
- API comune cross-platform; wallet, campaign rules e attribution mai affidati al client.

## A4. Modello dati minimo specificato
La proposta elenca: `revenue_providers`, `revenue_programs`, `revenue_offers`, `revenue_clicks`, `revenue_conversions`, `revenue_commission_ledger`, `cashback_liabilities`, `sponsor_campaigns`, `merchant_profiles`, `merchant_placements`, `lead_submissions`, `revenue_audit_log`.
Requisiti: RLS su tutte le tabelle; least privilege; segreti provider server-only; service-role isolato; ownership checks; retention/deletion; audit. Utenti pubblici non possono inserire conversioni, approvare offerte, modificare commissioni o accreditare wallet. La lista è specifica proposta per migrazioni revisionate, non attestazione che tutte le tabelle siano state create o siano live.

## A5. Gate di attivazione per classe
- G0 Readiness: privacy/terms/support, consent manager, retention/export/deletion, RLS, sicurezza e monitoraggio.
- G1 Affiliate: account publisher approvato, programma merchant approvato, attribuzione testata, disclosure e geo-eligibility.
- G2 Sponsorship/listing: ordine firmato, identità sponsor/merchant, billing/tax e delivery evidence.
- G3 Ads/rewarded: approvazione network, policy piattaforme, consenso, SDK, callback server-side firmata e frequency cap.
- G4 CPL/install: informativa e base giuridica/consenso appropriati, invio sicuro, antifrode e criteri qualità partner.
- G5 Cashback/premi: commissione approvata o fondi sponsor, riserva, storni, termini e riconciliazione indipendente.
- G6 Aste/transaction fee: seller verification, obblighi marketplace/consumer, partner pagamenti/escrow, chargeback/dispute e revisione giurisdizionale.
La preparazione del codice non equivale ad abilitazione: fino al superamento del gate la funzione resta disabilitata e non raccoglie dati, non promette premi e non mostra disponibilità live.

## A6. Qualificazione e negoziazione commerciale
Il Revenue Engine propone score 0–5: budget/capacità di pagamento 20%; fit prodotto 15%; fattibilità near-term 15%; margine contributivo 15%; rinnovo 10%; valore territorio 10%; misurabilità 10%; reputazione/privacy/compliance 5%. Lo score non scavalca hard gates.
Il Partner Acquisition Pack usa una seconda scorecard da 100 punti: strategic/audience fit 15; economic potential 20; payment protection 20; eligibility/access 10; repeatability 10; operational simplicity 10; compliance/brand safety 10; IP/exclusivity safety 5. Bande: 80–100 review fondatore; 65–79 nurture; 50–64 ricerca bassa priorità; sotto 50 non perseguire attivamente. Valori ignoti = zero finché non provati.
Hard stop: anticipo CASHUP non approvato, deposito o membership, prestiti/garanzie personali, inventory risk, dati o audience inventati, trasferimento IP/codice/brand/database, esclusiva illimitata, dati personali senza base/consenso, pubblicità comportamentale ai minori, premi unfunded, attribuzione opaca, storni illimitati o commissioni modificabili unilateralmente.
Strutture da chiedere: fee fissa prepagata; minimo garantito contrattuale; fisso + CPA/CPL validato; revenue share ricorrente con coda definita; budget missione/evento prefinanziato; sponsorship annuale con prepagamenti; licenza limitata con anticipo + royalty e audit. Minimo garantito solo se obbligo esigibile nel contratto firmato e condizioni soddisfatte.
Pipeline CRM: new → screened → qualified → contact identified → contacted → meeting → proposal → negotiation → signed → prepaid → live → reported → renewal/closed-lost. Stati economici separati: earned, approved, invoiced, received, available. Un click, lead non accettato, ordine non pagato, commissione pending o budget promesso non è incasso.
SLA interno: ogni prospect ha owner, fonte ufficiale, data verifica, territorio, score e next action; follow-up dopo 7–10 giorni lavorativi e secondo follow-up dopo altri 10–15, poi stop; review pipeline settimanale e riconciliazione mensile. No mass email o scraping.

## A7. Prospect e opportunità sponsorship documentate
- DHL Group: fit ipotetico con Games, Motors, Machines & Mobility, Travel, Live; partnership pubbliche esistenti in sport, moda/cultura e motorsport, incluso ESL FACEIT Group. Non prova programma aperto o budget per CASHUP.
- Advantest: fit ipotetico con Games/Arcade/esports/Electronics/APAC; sponsorship documentata con PGL per Counter-Strike 2 Major Singapore 2026. Non prova budget o accesso per CASHUP.
- Esports Foundation Club Program 2027: dossier riporta fino a USD 1M per ciascuno dei 32 Club Program Partners e fino a USD 100k per 100 Club Program Members; scadenza riportata 31/12/2026, ma requisiti club esports privato costituito, storia competitiva e seguito consolidato non dimostrati per CASHUP. Non contabilizzare come ricavo e non candidarsi senza eleggibilità provata.
- Pacchetti proposti, non listino: Division Founding Partner; Global Category Partner; Official Event Partner; Performance Partner; Technology Partner; IP License Partner. Prezzi non fissati perché audience, impression, conversioni e inventory non sono misurati.
- Media kit non pronto finché mancano soggetto legale, metriche attive con fonte/periodo, audience per paese/piattaforma, inventory realmente erogabile, eventi confermati, casi studio, politiche safety e poteri di firma.

## A8. Catalogo 500 advertising/affiliate operations
Il documento del 21 dicembre dichiara 500 schede: 50 linee verticali × 10 varianti. Ogni scheda dovrebbe contenere buyer, definizione prodotto, monetizzazione, canale vendita, problema da risolvere, requisiti e modalità operative. È un inventario di ipotesi e procedure, non 500 clienti, contratti o opportunità validate. La selezione richiede: 10 buyer interviews, 5 alternative concorrenti, willingness-to-pay, CAC, gross margin, churn, compliance e proof of delivery.
Non aggregare questo catalogo con il 500-entry ad/affiliate expansion o con i 5.000 opportunity shards senza identificare ID, origine, sovrapposizioni e definizione del record.

## A9. No-upfront non significa gratis o immediato
Canali candidati: Awin, Tradedoubler, Amazon Associates Italia, AdMob, AdSense. Le fonti descrivono registrazione potenzialmente gratuita, ma restano review/approvazione, eligibility sito/app, termini advertiser, payout threshold, compliance e fiscalità. Nessuno è un account CASHUP live sulla base di queste fonti.
Ordine suggerito dalla fonte: (A) preparazione gratuita: directory partner, editorial rules, approval queue, disclosure, tracking e ledger; (B) test piccoli: programmi gratuiti idonei, pochi offer pertinenti, link attribution testati, coupon sponsor; CPL solo dopo privacy/consenso/retention/deletion; (C) in-app ads solo dopo store eligibility, consent, SDK, policy e callback. Non comprare traffico, inventory, lead o premi.
Il “zero upfront” non esclude costi di elaborazione pagamenti, tasse, consulenza, conformità, supporto, integrazione o costo del tempo. Non significa reddito certo.

## A10. Mercati e sequenza commerciale
Wave 1: UAE, Arabia Saudita, Kuwait per sponsor diretti, retail, travel, telecom, automotive, gaming e media regionali. Wave 2: Qatar, Bahrain, Oman, Giappone e Singapore. Cina in workstream separato per piattaforme, distribuzione, dati, advertising, pagamenti e diritto locale. Altri mercati restano nel disegno globale, ma l'espansione avviene solo dopo meeting qualificati, contratti conformi, incassi e campagne consegnabili.
Piano 30 giorni del Revenue Engine: giorni 1–5 media kit veritiero e materiali; 6–10 verificare 25–40 organizzazioni; 11–20 5–10 contatti personalizzati e call; 21–30 proposte solo con inventory reale e possibile piccolo pilot prepagato. Sono target di processo, non promesse e non autorizzazione automatica a contattare.

## A11. Conflitti e risoluzioni
1. Il portafoglio economico è molto più ampio della sola pubblicità: mantenere tutti i canali nel perimetro.
2. I documenti del 9, 11, 20, 21 e 22 dicembre hanno finalità differenti: piano zero-upfront, portfolio ricavi, architettura tecnica, cataloghi operativi, dossier sponsorship e playbook acquisizione. Non sommare i conteggi come clienti o ricavi.
3. I prospetti 30 prodotti prioritari, 56+44, 500 operations, 5.000 opportunity e 1.230 cataloghi sono registri distinti con unità di conteggio diverse.
4. Nessuna fonte consultata documenta account network approvati, SDK live, feed offerte, contratti, campagne, payout o cash receipts. Baseline commerciale verificata nei dossier: 0 outreach, 0 applications, 0 proposals, 0 contracts, 0 campaigns, €0 cash received, €0 new spend authorized.
5. L'eventuale documento pipeline del 20 dicembre è assente dal path esatto sul branch. È una lacuna di recupero, non prova che il documento non esista altrove.



# APPENDICE B — Specifiche prodotto, confini funzionali e criteri di accettazione
Aggiornamento: 24 dicembre 2026. Le specifiche sono fonti di requisiti, non certificati di rilascio. Gli stati approvato/proposto/implementato sono distinti per ogni funzione.

## B1. CASHUP AutoCare AI — AUTO & MOBILITY
Fonte `docs/CASHUP_AUTOCARE_AI_PRODUCT_SPEC_2026-12-24.md`, SHA blob `d886595d5373b85bdc51b59c58b0f25104da897e`, 63 righe. Approvata come direzione/prodotto da sviluppare; non attestata come prodotto commerciale live.
Prodotto autonomo per privati, famiglie, officine, professionisti e flotte. IP, software e marchio originali CASHUP. Ricavi futuri: piani B2C/B2B, SaaS flotte/officine, licenze, white-label e referral/commissioni su servizi realmente conclusi.
- Garage digitale: più veicoli, dati identificativi, proprietario/utente autorizzato, documenti, storico e condivisione controllata.
- Fuel Tracker: data, odometro, litri, prezzo, pieno/parziale, carburante, costo e calcolo consumi/costo per km. Regole: pieno-pieno come base, parziali intermedi accumulati fino al successivo pieno, odometro non decrescente, veicolo corretto, unità e valuta esplicite; correggere record senza cancellare audit.
- Manutenzione: tagliandi, olio/filtri, freni, gomme, batteria, riparazioni, ricambi e scadenze basate su km/data.
- Scadenziario: revisione, assicurazione, bollo ove applicabile, documenti e notifiche configurabili.
- Assistente AI: riepiloghi e spiegazioni su dati e fonti; distinguere fatto, stima e suggerimento; mai presentare una diagnosi remota come certezza o sostituire un professionista.
- OBD-II e dati OEM: integrazioni future, solo con protocolli/dispositivi compatibili, consenso, test e accordi. Un codice errore non è diagnosi.
- Officine/marketplace: ricerca, preventivi, prenotazioni, ricambi, pneumatici, recensioni e commissioni dichiarate; nessuna prenotazione o transazione fittizia.
- Fleet Manager: veicoli, conducenti, manutenzioni, consumi, costi, scadenze e report.
Criteri: test matematici su pieno-pieno e parziali; odometro monotono; import/export; backup/restore; multi-veicolo; ruoli e permessi; privacy e cancellazione; offline/error handling; unit test e regressioni. Il prototipo locale non dimostra sincronizzazione cloud certificata, OBD, OEM o AI connessa.

## B2. CASHUP LocalPost AI — Business & Marketing
Fonte `docs/LOCALPOST_AI_PRODUCT_SPEC_2026-12-24.md`, SHA `a26e47d6aa4ad4dfc3df7e36ca37e94a3f21e6c9`, 94 righe. Approvata come prodotto da sviluppare, non operativa.
SaaS autonomo per negozi, professionisti, ristoranti, bar, officine, hospitality, PMI, multi-sede, franchising e agenzie. Il cliente acquista un diritto d'uso; CASHUP conserva IP e codice.
- Tenant/workspace: aziende, brand, sedi, utenti, ruoli, permessi, isolamento rigoroso dei dati.
- Brand kit: logo, colori, tono, lingua, target, offerte, catalogo prodotti/servizi e linee guida.
- Content calendar: campagne, canali, calendario, bozze, versioni, commenti, approvazioni e storico.
- AI copy studio: post, titoli, CTA, hashtag, descrizioni, email, offerte, localizzazione e adattamento del tono.
- Visual studio: immagini, video, template, varianti, sottotitoli e brand kit; provenienza e licenze degli asset.
- Industry packs: modelli specifici per ristorazione, retail, automotive, hospitality, servizi e professionisti.
- Social connectors: OAuth e API ufficiali; autorizzazioni minime, token protetti server-side, rate limits e revoca.
- Analytics: contenuti programmati/pubblicati, engagement, click e conversioni soltanto dove i provider consentono accesso.
Gate: tenant isolation, credenziali protette, approvazione umana prima della pubblicazione, policy piattaforme, diritti asset, audit log, controllo costo per generazione, consenso e retention. Bozza generata ≠ contenuto pubblicato; connettore progettato ≠ API collegata.

## B3. CASHUP ReputaAI Hospitality
Fonte `docs/REPUTAAI_HOSPITALITY_PRODUCT_SPEC_2026-12-24.md`, SHA `07567cfa32a3bf656b15c0fed9dea01565890ab8`, 48 righe. Direzione approvata; non production-ready.
Prodotto SaaS autonomo per hotel, B&B, ristoranti e hospitality. La baseline prototipale descritta è una dashboard HTML con record recensioni demo, viste pending/history, template IT/EN/FR, persistenza localStorage e azione locale “mark as published”. I dati sono statici/demo: non è connesso a provider di recensioni e il click non pubblica su Google, Booking.com, TripAdvisor o altri. Il generatore è template-based, non un modello AI collegato.
Target funzionale: workspace multi-tenant; connessioni provider autorizzate; ingestione e deduplica; provenienza, timestamp e rating; risposta AI ancorata al testo recensione e al profilo approvato; bozze multilingue modificabili; moderazione/safety; approvazione umana; pubblicazione solo dove API e termini lo consentono; analytics e audit. Divieti: recensioni false, manipolazione rating, astroturfing, pubblicazioni simulate o violazioni policy. Test: isolamento tenant, OAuth/token, rate limits, privacy, accuratezza, audit e fallback manuale.

## B4. CASHUP Fragrance e CASHUP Pay Network
Fonte `docs/CASHUP-FRAGRANCE-AND-GLOBAL-PAYMENTS-ECOSYSTEM.md`, SHA `a6d680c1235a4683501cd967ec2485e115e0199a`, 161 righe. Documento strategico, non integrazione o autorizzazione normativa.
**Fragrance**: discovery e commercio affidabile per designer, luxury, niche, independent/emerging, profumeria araba/Golfo (oud, amber, musk, rose, saffron, incense, gourmand), everyday/value, gift sets, discovery kits, campioni e travel size. Funzioni: profilo olfattivo, famiglie/note, filtri, raccomandazioni, collezioni, regali, riacquisto, contenuti e comparazione. Monetizzazione: affiliate, commissioni seller, placement sponsorizzato, subscription/club, bundle e private label soltanto dopo validazione. Gate: autenticità, provenienza, etichettatura, sicurezza cosmetici, allergeni, trasporto di liquidi/alcolici/infiammabili, import/export, resi e responsabilità seller. Strategia preferita senza stock: affiliate, commissione, dropship solo con partner affidabile; niente inventario o private label senza approvazione.
**Pay Network**: orchestrazione/integrazione di PSP autorizzati per paese, non custodia CASHUP dei fondi né attività regolamentata autonoma. Checkout hosted/tokenized, dati carta non conservati da CASHUP, catalogo provider per paese, settlement, refund e chargeback. Distinguere denaro, punti, crediti promozionali e premi. Ricavi possibili referral/commissioni o servizi merchant solo entro perimetro consentito. Gate: due diligence PSP, paese, KYC/AML se applicabile, PSD2/SCA, PCI scope, chargeback, payout, settlement, contratti e parere legale. Le shortlist provider non sono partnership.
Fasi indicate: diligence gratuita; test a basso rischio; marketplace; solo dopo analisi economics piattaforma. Nessun provider attivato è provato dal documento.

## B5. CASHUP Everyday — prodotti quotidiani
Fonte `docs/CASHUP-EVERYDAY-ESSENTIAL-PRODUCTS.md`, SHA `2fc27e8bd4c284f73068dcd46e840dc8b4c30bbf`, 129 righe. Portfolio di bisogni e idee, non catalogo di prodotti venduti.
Catalogo digitale:
- Casa/bollette: Home Ledger, Utility Watch, Appliance Passport, Home Repair Planner, Shared Household.
- Spesa/cucina: Pantry & Expiry, Smart Basket, Meal Planner, Food Waste Saver, Household Refill.
- Tempo/acquisti: Daily Desk, Subscription Radar, Returns & Warranty, Package Hub, Errand Optimizer.
- Persone/animali/accessibilità: Personal Vault, Family & Care Organizer, Pet Passport, Accessibility Companion, Senior Simple.
- Mobilità/manutenzione: Vehicle Wallet, Mobility Cost, Repair Match, Home Hub, Smart Labels, Accessibility Kit.
La fonte contiene anche opportunità fisiche/hardware e B2B: tenerle nel backlog e recuperare l'elenco completo prima di attribuire loro conteggi o stato. Modelli: SaaS, premium, affiliate, commissioni, licenze, white-label, B2B, bundle e servizi. Priorità basata su frequenza problema, willingness-to-pay, concorrenza, cost-to-serve, compliance, retention e distribuzione. Nessuno stock, hardware, private label o acquisto senza approvazione.

## B6. Machines & Mobility World
Fonte `docs/CASHUP-MACHINES-MOBILITY-WORLD.md`, SHA `5769fe3a76fe93ef07fc16380c98857ec2e423c0`, 155 righe. Direzione di catalogo approvata; non prova giochi finiti.
Le 16 famiglie: Automotive & Motorsport; Aircraft & Aviation; Helicopter & Rescue; Marine & Powerboat; Motorcycles & Two Wheels; Agriculture & Tractors; Snow & Ice Machines; Trucks & Heavy Transport; Railways & Locomotives; Construction & Industrial Machines; Karting & Micromobility; Offroad & Special Vehicles; Emergency & Rescue Vehicles; Robotics & Autonomous Machines; Space & Exploration Vehicles; Alternative Flight & Ballooning.
Lenti di gameplay possibili: discovery/acquisition/salvage; diagnosi/riparazione/restauro; ingegneria; design/prototipazione/produzione; tuning/setup/performance; carriera operatore/pilota; sport/racing/time trial/giudizio; logistica/fleet/port/airport/factory management; collezione/musei/aste/storia; esplorazione/soccorso; gestione team e campionati. Ogni gioco deve avere loop originale, progressione, obiettivi, tutorial, controlli, accessibilità, audio/visual, save, bilanciamento, QA, diritti e monetizzazione etica. Nomi/marchi/campionati reali richiedono licenze o uso di denominazioni originali non confondibili. Nessun acquisto licenza senza approvazione.
La fonte dettaglia anche la direzione “CASHUP ELECTRIC” e “CASHUP DAKAR”, motorsport e veicoli speciali. Conservare il catalogo originale e i relativi ID: questa appendice non lo sostituisce.

## B7. MARKET, SELLER e AUCTIONS — contratto implementativo
Fonte `docs/CASHUP_MARKETPLACE_SELLER_AUCTION_SPEC.md`, SHA `ec734ed101f738475be10983bf6485dd5ca3aac6`, 70 righe. Stato esplicito: specification, not a live marketplace.
Ruolo: discovery e orchestrazione transazioni; il venditore legale e il responsabile fulfilment devono essere espliciti in ogni listing. CASHUP non assume custodia della merce. Identità, forma giuridica, giurisdizione, beneficial ownership, rischio e payout eligibility seller sono verificati server-side; documento caricato o campo browser non equivale a verifica.
Entità canoniche: Seller account; Store; Listing; Auction; Bid; Order; Seller settlement; Moderation case. Campi essenziali includono owner, giurisdizione, stato verifica, SKU, condizione, quantità, valuta, prezzo, spedizione, resi, media, moderazione, modalità asta, server timestamps, incremento, reserve, buy-now, idempotency key, snapshot commissioni, pagamenti, fulfilment, rimborsi, dispute e audit.
State machines:
- Seller: draft → submitted → under_review → verified/rejected/needs_information → suspended/closed.
- Listing: draft → submitted → moderation → approved → scheduled → published → paused/sold_out/expired/removed.
- Auction: draft → scheduled → open → closing → ended/cancelled.
- Bid: received → accepted/rejected.
- Order: draft → awaiting_payment → paid → fulfilment_pending → fulfilled, con cancellazione/rimborso/dispute espliciti.
- Settlement: pending → held → eligible → approved → submitted → reconciled.
Invarianti aste: lock riga asta e serializzazione; server clock; validazione stato e tempo nella transazione; incrementi strettamente crescenti; idempotenza; anti-sniping deterministico e pubblicato prima dell'apertura; reserve privato salvo termini; vincitore calcolato una sola volta; no deposito, escrow, capture o payout prima di provider e modello legale approvati.
Comandi server-only proposti: seller_submit/review, store_publish, listing_submit/moderation/publish, inventory_adjust, auction_schedule/open/place_bid/close/cancel, order_quote/create, checkout_create, webhook_verify, refund_request/confirm, settlement_reconcile e payout_approve. Tutti con autenticazione, autorizzazione, schema validation, rate limit, idempotenza, audit e transazioni sicure. Nessuna scrittura diretta client sullo stato finanziario o sulle offerte.
Gate: revisione legale Italia/UE (marketplace, consumer rights, recesso/resi, DSA, IVA/fatturazione, DAC7 dove applicabile, PSD2/AML, privacy/minori); seller verification; moderazione e prodotti vietati; IP/takedown; sicurezza prodotto; termini aste; sandbox pagamenti/webhook firmati/replay protection/refund/chargeback; test concorrenza, race close, oversell e doppio checkout; accessibilità, localizzazione, valute, tasse, spedizione, supporto e incident response.
Confine implementativo esplicito: Commerce Desk è draft locale browser per campi seller/listing/auction; Seller Desk è strumento locale di preparazione profilo e checklist. Non eseguono KYC/KYB, upload di documenti sensibili, backend seller/listing/auction, pubblicazione, offerte, checkout o movimento fondi.

## B8. Principio comune per i prodotti autonomi
Ogni prodotto deve avere: owner e target; problema misurabile; MVP completo e non simulato; specifica funzionale; architettura e threat model; UX/accessibilità; dati e permessi; dipendenze/partner; costi di sviluppo/servizio; unit economics; modello supporto; compliance; test automatici e manuali; release checklist; rollback; analytics e feedback. Il fatto che una specifica sia approvata non autorizza spesa, contratto, account premium, acquisto API, pubblicazione o attivazione provider.


# APPENDICE C — Audit tecnico, stato reale, sicurezza e release gates
Fonti aggiornate al 24 dicembre 2026. Gli audit sono fotografie a commit differenti: non appiattire gli head storici in un solo “stato attuale”. Verificare sempre commit, workflow, ambiente e timestamp.

## C1. Programma di completamento
Fonte docs/CASHUP_FULL_ECOSYSTEM_COMPLETION_PROGRAM_2026-12-24.md, SHA dc200f05e02d72fe53722df24025c7e4f903ab26, 161 righe. È il programma complessivo, non prova di completamento.
Filoni paralleli: A fondazioni tecniche/release; B sicurezza/identità/privacy; C Core/profili/CONNECT; D Games/Game Studio; E movimento/ricompense; F Commerce/Market/Seller/Deals/Luxury/LIVE; G pagamenti/wallet; H advertising/affiliate/partner; I software proprietario/licensing; J BRAIN/AI; K Creator/Media/Music/Social; L verticali/mobilità; M accessibilità/inclusione/localizzazione; N legal/fiscale/governance; O crescita/analytics/qualità.
Priorità immediate: verificare head PR #32 e CI sullo stesso SHA; matrice unica delle 84 componenti con stato/file/test/dipendenze/blocker; audit Auth/account deletion/game progress/step validation/commerce/checkout/payments/ads/affiliate/licensing; inventario IP e prodotti licenziabili; deduplicazione cataloghi senza cancellare la cronologia; dashboard locale read-only; task paralleli con prove. Non autorizza spese, contatti, contratti, merge, deploy, migrazioni live o attivazioni.

## C2. Snapshot repository e PR
Fonte docs/CASHUP_CUMULATIVE_ECOSYSTEM_AUDIT_2026-12-24.md, SHA 4d3a21f641815a64e0095eedb2fd30445ac843a9. Snapshot su head a875966cdfa3b7989699394e716ee59f937a3cad: 523 file, 31 aree; PR #32 aperta/draft/non merged, mergeable nel momento della verifica, 1.755 commit, 473 file, 318.355 aggiunte e 1.600 cancellazioni. Il diff API superava 300 file: nessun diff unico completo. Workflow associati: security run 51503517702 SUCCESS; cross-platform 51503517797 SUCCESS; native validation 51503517781 in progress, Expo SUCCESS e Android release in corso. Questi esiti valgono solo per quel SHA.
Una fotografia successiva in docs/CASHUP-EXECUTION-STATUS-2026-12-24.md, SHA 128c3842b1de6911bad8860127e2da32c83129a6, riportava head c45d0d9dfab09f1bed9966fd518f6014af88bddb, PR #32 draft/non merged; workflow 51623189265 e 51623189254 SUCCESS; workflow 51623189296 con diversi test SUCCESS ma due job CANCELLED e rilancio respinto 403; workflow 51623189251 Expo SUCCESS ma Android release in progress. Nessun APK/IPA scaricabile verificato. Non presumere che uno dei due head sia l'head corrente senza query live.
PR #28 si sovrapponeva in 433/434 percorsi a PR #32; il restante file 120-opportunities era già presente e confrontato. Non unirla separatamente. PR #27 catalogo giochi, #29 master/addenda, #16 audit generale erano in larga parte rappresentate nell'integrazione; riconciliare prima di chiusura/merge.

## C3. Supabase live — audit read-only
Fonte docs/CASHUP_SUPABASE_LIVE_AUDIT_2026-12-24.md, SHA 828f571066edabe93dab5778606cf7f7d7cc558f. Progetto verificato allora fzcricigqqpzcujrenkf, ACTIVE_HEALTHY, eu-west-1, PostgreSQL 17.12. Nessuna modifica.
- 20 tabelle applicative public/private; RLS attivo su tutte; 16 anche FORCE RLS. Quattro solo RLS: cashup_ad_reward_events, cashup_engagement_daily, cashup_mission_verifications, cashup_notification_preferences.
- 16 migrazioni registrate da 20261119002027 a 20261214142151. Migrazioni iniziali BRAIN 0001–0003 non presenti nella history remota, storicamente applicate manualmente: non usare db push/reset o rieseguire baseline finché la divergenza non è risolta.
- player_game_progress e player_content_progress live con RLS/FORCE RLS e quattro policy owner-scoped ciascuna; conteggi 1 salvataggio gioco e 0 progressi contenuto. Non riapplicare la vecchia migrazione PR #3.
- Il branch conteneva games/cloud-progress.js che invoca public.cashup_save_game_progress(...), ma la funzione non esisteva nel DB live al controllo e la migrazione 20261222130000_cashup_atomic_game_progress non risultava applicata. Cloud sync non operativo; fallback locale.
- BRAIN: 550 record public.brain_agents tutti planned; 263 read_only e 287 approval_required; 0 active, 0 testing. 550 private.brain_agent_specs tutti designed. Autonomy false, emergency stop true, max automated spend €0, human approval per azioni finanziarie/ad alto rischio true; 0 approvals e 0 tasks.
- Quattro Edge Functions: cashup-brain-status v4 JWT; cashup-brain-ai-review v2 JWT/AAL2/founder con percorso AI opzionale non verificato per flag/secret; cashup-brain-free-planner v3 dry-run; cashup-ad-reward-verify v1 webhook pubblico HMAC-SHA256/idempotenza. Il secret provider non è stato letto e il webhook non è stato invocato.
- Webhook ads: CORS *, firma senza timestamp/finestra di validità; unique(provider, provider_event_id) blocca duplicati dello stesso ID, ma restano da testare replay, rotazione secret e allowlist. Nessun evento live al controllo.
- Security Advisor: leaked password protection disattivata (warning); tre funzioni SECURITY DEFINER accessibili ad authenticated (cashup_claim_verified_ad_reward, cashup_claim_verified_mission, cashup_record_app_visit) da mantenere sotto threat review e test; 13 warning informativi per indici non usati. Warning non equivale a certificazione.
- Account deletion: sei FK NO ACTION verso auth.users possono bloccare cancellazione: brain_approvals.requested_by/decided_by, brain_audit_log.actor_user_id, brain_memory.created_by, brain_settings.updated_by, brain_tasks.created_by. Nessuna Edge Function cashup-account-delete live; funzione/migrazione proposta nel branch non live. Serve policy retention/anonimizzazione, storage/session cleanup e test E2E.
- Conteggi aggregati: 1 profilo; 5 brain memory; 0 approvals/tasks; 1 player game progress; 0 content progress; 0 points ledger, commissioni, ad reward events e mission verifications.
Tutto ciò è una fotografia storica del 24/12, non stato live aggiornato oggi. Nessuna informazione personale è inclusa.

## C4. App e distribuzione
Web/PWA: sito pubblicato in passato; branch GitHub non si pubblica automaticamente. Ogni modifica richiede deploy autorizzato e verifica URL/commit.
Android: APK precedente installato su Xiaomi Poco M7 4G; non equivale a APK finale dell'ultimo commit. Verificare artefatto e installazione sul device reale.
iOS: bundle/progetto validati da alcuni workflow, ma IPA firmato, provisioning, dispositivo/TestFlight e App Store release non verificati.
Huawei/OEM/store regionali: inclusi nella visione; build, supporto e review per ciascuno store richiedono evidenza indipendente.
Run precedenti 50954819721 (web/PWA/iOS project/JS bundle e test SQL) e 50954819691 (Expo/Android) non certificano commit successivi e non provano pubblicazione o test fisico.

## C5. STEPS e premi — prove fisiche richieste
Problema storico: oscillazioni del braccio e movimento dispositivo producono passi falsi. Un audit precedente ha misurato 20 passi reali e 38 conteggiati (+90%); altri test storici hanno visto 902 conteggiati contro 970 reali e 984 con movimenti del braccio. Dati non coerenti, da ripetere con protocollo.
Protocollo: telefono fermo 15 minuti; 100 movimenti controllati del braccio senza camminare; 1.000 passi reali su percorso misurato; ripetere con telefono in tasca/mano/borsa; registrare modello OS/sensore/modalità/raw count/validated count/falsi positivi. Nessun fattore fisso per correggere a tavolino. Separare raw steps, validated steps, punti, pending rewards e redeemable rewards. No premi/cashback finché accuratezza, antifrode, riconciliazione e finanziamento partner non siano dimostrati.

## C6. Giochi — conteggio, prototipi e release
Fonte docs/CASHUP_PROGRESS_ADDENDUM_2026-12-24.md, SHA 164b34306c27e73384027d13b9e210ee36140e5f:
- Catalogo principale: 25.000.000 combinazioni deterministiche paginabili, senza materializzare 25M record; ciascuna generated-variant, playable:false. Non sono 25M giochi distinti/completi.
- Mini-games separati: 6.500.000 configurazioni su 25 famiglie; playable:false, countedAsComplete:false. Manifest: 20.000 concept indicizzati e 0 mini-giochi verificati giocabili al gate.
- 16 prototipi giocabili censiti nel ramo, non equivalenti a 16 titoli release-ready. Un prototipo Merge-2048 “Fondi le tessere” aveva controlli touch/pulsanti/tastiera, fine partita e punteggio locale.
- Test determinismo/paginazione/boundary aggiunti ai comandi npm; la fonte dice che Node/CI non furono eseguiti in quella sessione. Non dichiarare quei test superati senza run.
- Target storici 100, 200, 600, 1.000, 1,5M, 2M, 10M, 25M, 60M vanno conservati con data e stato, non fusi. Conteggio release valido solo per titoli completi con build, hash, licenze, QA, accessibilità, localizzazione e compatibilità.
Requisiti: IP originale e sviluppo interno; giochi brevi e profondi; single/multiplayer; cloud save solo con backend verificato; no pay-to-win nelle competizioni cash; tutela minori; accessibilità; gameplay, bilanciamento, tutorial, progressione, test e diritti.

## C7. AutoCare AI — prove limitate
Fonte execution status: commit 30747c01aff2e18df94f8a143adbd30703b86030; test test:autocare superato nel workflow 51623189265 sul commit esatto. Verifica calcolo pieno-pieno, rifornimenti intermedi, odometro non regressivo e isolamento per veicolo. Non certifica cloud backup, multi-tenant, OBD-II, OEM o AI reale. Dati ancora locali browser.

## C8. Gate obbligatori prima del rilascio
1. Repo: review per aree; head SHA immutabile; CI completa sullo stesso SHA; dipendenze e licenze.
2. Identity: signup/login/recovery/session expiry/MFA; autorizzazioni owner-scoped; account deletion end-to-end con storage e retention.
3. Data: backup/restore; migration history reconciled; schema live vs branch; RLS/force RLS; audit.
4. App: install APK su device reale; test sensori; iOS firmato e device/TestFlight; PWA offline/update; Huawei store.
5. Commerce: seller verification, listing moderation, checkout sandbox, webhook signed, idempotency, refunds, disputes, settlement.
6. Rewards: test passi; antifrode; ledger; partner funding; liability reconciliation.
7. Ads/affiliate: account provider approvati, policy incentivized traffic, consent, attribution, postback, reversals, payout.
8. Games: ogni titolo identificato, build, asset/rights, tutorial, controls, save, QA, accessibility, localization, safety rating.
9. AI: provider, data handling, budget, rate limits, human approval, evaluation, logs, emergency stop; 550 agent profiles restano inattivi finché non approvati.
10. Legal: titolare, privacy/terms, DSA/consumer, tax/VAT, marketplace, payments, minors, country-by-country distribution.
11. Operations: support, incident response, abuse reports, moderation, backups, service monitoring, cost ceilings e rollback.
12. Release: approvazione esplicita del fondatore per merge main, deploy, migrazione, store publication, contratti, pagamenti, premi, provider activation o spese.

## C9. Regola di verità operativa
File GitHub ≠ funzione integrata; prototipo locale ≠ servizio backend; CI green ≠ test fisico; progetto iOS ≠ IPA firmato; tabella presente ≠ flusso funzionante; Edge Function deployed ≠ provider configurato; agent profile ≠ agente attivo; click locale “published” ≠ pubblicazione remota; link affiliate ≠ conversione approvata; commissione pending ≠ denaro incassato; budget sponsor annunciato ≠ fondi ricevuti; concept/variant ≠ gioco completo; specifica ≠ prodotto vendibile.


---

## APPENDIX D — Revenue, advertising, affiliate and global opportunity source reconciliation (24 December 2026)

This appendix adds a source-level reconciliation of seven previously catalogued commercial documents. It is an archival consolidation, not evidence that any listed product, partner integration, campaign, customer, or revenue stream is live.

### D1. Sources read from the integration branch

| Source | Blob SHA | Size |
|---|---|---:|
| `CASHUP-REVENUE-OPPORTUNITIES-AND-PARTNER-PIPELINE-2026-12-20.md` | `a921277b16ce77d54ffbc3368cb9e5eabf2f7b49` | 11,064 chars / 97 lines |
| `CASHUP-ADVERTISING-AFFILIATE-EXPANSION-2026-12-20.md` | `52da7b07e5f343f9164c7e769e725a9500c75408` | 22,044 chars / 194 lines |
| `CASHUP-500-AD-AFFILIATE-EXPANSION-2026-12-21.md` | `3fb4fb2566774e138cad2a37c9d6005b87c48f22` | 4,682 chars / 59 lines |
| `CASHUP-5000-PROFIT-FOCUSED-GLOBAL-OPPORTUNITIES-2026-12-21.md` | `e8d962c27f7be4a9963e26a06a052c3a2a1a17d9` | 3,186 chars / 34 lines |
| `CASHUP-NEW-MONETIZATION-120-OPPORTUNITIES-2026-12-21.md` | `c98d8c8168b46f43326b485195927e90060f9e5d` | 7,499 chars / 96 lines |
| `CASHUP-INTERNATIONAL-ADVERTISING-AFFILIATE-EXPANSION-2026-12-21.md` | `2e03b3a1fa0419edcd2b964e29a363d26daa9af5` | 20,121 chars / 219 lines |
| `CASHUP-ECOSYSTEM-OPPORTUNITY-EXPANSION-2026-12-21.md` | `7b48d18b44c6b66ef66d5daa70fe0de750cc9c91` | 16,886 chars / 225 lines |

All seven were fetched from branch `integration/cashup-main-sync-2026-12-24`. The two JSON catalog families and their shard files are referenced by the source documents; this appendix does not claim that every individual JSON record has been independently revalidated in this pass.

### D2. Commercial pipeline: named prospects and exact status boundary

The 20 December revenue/pipeline source distinguishes email-confirmed terms from applications, accounts, integrations and revenue:

- **AirOva:** email-described 10% standard commission on paid new/returning customer orders, lower rates on some low-margin plans, possible 12% tier after USD 1,000 referred sales in a calendar month, 30-day attribution, refund cancellation and 30-day hold; no stated joining fee, minimum, exclusivity or prepaid balance. CASHUP asked whether an Italian individual publisher can participate before incorporation and which tax documents/rates apply. No account created.
- **PlanJapan:** email-described 10% attributed sale commission and dedicated 5% customer code, read-only JSON feed, monthly payout/no minimum, no stated joining fee, minimum or exclusivity. CASHUP asked about settlement currency/method, invoicing, disclosure and app/WebView review. No account created.
- **Saily:** email-described 15% revenue share for a new referred customer, 30-day attribution, repeat purchases excluded, 40-day payment delay, USD 100 payout minimum, wire/PayPal and invoice required. CASHUP asked about eligibility before incorporation and tax documents. No application submitted.
- **NUMU:** email-described free publisher registration/listing, 25% NUMU commission on completed approved orders, payout within 72 hours after order approval, with live/deliverable inventory required; app/WebView placement review applies. CASHUP deferred listing until inventory is live. No account created.
- **Halo eSIM:** email-described 10% first-order commission, 30-day attribution and 5% customer discount; provider declined review until site/app is live and real traffic exists.
- **JNTO Dubai:** provided destination information/media resources and partner directory; stated current/FY2027 campaigns were already fixed. No campaign partnership was assumed.
- **Other outreach:** DMS, GameDistribution/Azerion, Everflow, ArabyAds, Mediawrkz and other ad/game/travel prospects were awaiting replies in the source's inbox review. Silence is not acceptance.

The source's own status section records four non-binding partner replies/inquiries on 20 December (Saily, AirOva, PlanJapan, NUMU); zero activated accounts/integrations, zero confirmed paid pilots/customers and zero guaranteed revenue. The document also states no CASHUP product was implemented from that opportunity paper. These are dated source claims and must be refreshed before any later commercial action.

### D3. The 500-opportunity advertising/affiliate catalogue

The 21 December catalogue defines **500 hypotheses**, grouped as 50 product lines with 10 concepts each, stored as ten 50-record shards under `ecosystem/ad-affiliate-opportunities-500-2026-12-21.json`. Its areas include AI-answer sponsorship and agent-readable feeds, zero-click attribution, creator licensing/storefronts, micro-influencers/live shopping, retail and local media, travel, food, gaming, sport, education, B2B/SaaS, regulated finance, energy, home, automotive, beauty, health, agriculture, procurement, publishers, audio/CTV/newsletters, coupons/loyalty, fraud prevention and incrementality measurement.

The seven new strategic lines explicitly called out are: agentic discovery; influence beyond last click; creator-as-commerce infrastructure; commerce media outside retail; B2B/SaaS demand; publisher monetization; and trust/measurement/compliance. Candidate monetization types are SaaS subscriptions, validated commissions net of reversals, consented qualified-lead fees, disclosed sponsorship, API/enterprise licensing and approved campaign setup. Rewards/missions remain partner-funded only.

### D4. The 5,000-opportunity profit-focused catalogue

The 21 December backlog records exactly **5,000 ideas across 100 sectors, 50 per sector**, indexed in `ecosystem/profit-focused-global-opportunities-2026-12-21.json` with ten data shards. The source prioritizes recurring B2B SaaS, licensing CASHUP-owned software/templates/APIs/IP, marketplace commissions only after seller/refund/settlement readiness, consented qualified leads, clearly disclosed sponsored visibility, and premium analytics/training.

Its go/no-go method requires at least ten buyer interviews, five alternatives mapped, a concrete willingness-to-pay signal, a named acquisition route, unit-economics analysis, support/churn assessment and privacy/licensing/country review. The associated regression command `npm run test:profit-focused-opportunities` validates catalogue integrity/status labels only; it is not evidence of demand, compliance, security, profitability or product readiness.

### D5. The 120 monetization opportunities

The 21 December document labels the 120 items as research/backlog, not active integrations or campaigns. Its twelve verticals cover:
1. commerce media/product comparison;
2. local services and qualified leads;
3. travel/mobility;
4. home/energy/renovation;
5. recurring B2B SaaS/services;
6. education/certifications;
7. administration and non-credit financial services;
8. creator/publishing/media;
9. gaming/opt-in offerwalls;
10. food/beauty/everyday goods;
11. industry/procurement/logistics;
12. repair/reuse/refurbished/sustainability.

The preferred revenue mechanisms are recurring B2B commissions, consented qualified leads, labelled sponsored placement, server-validated opt-in offerwalls, commerce media without CASHUP inventory/fulfilment, and rights-cleared licensing/creator revenue share. The document's required checks include publisher eligibility, geography, prohibited categories, cookies/attribution, payout minimums, written terms, refund/fraud deductions, tax and technical cost. Prospect names and program terms in that document are leads/conditions to verify, not provider approvals or active accounts.

### D6. International advertising and affiliate architecture

The international expansion document defines **300 concepts across 30 product lines** (ten concepts per line), including:
- Commerce Media Network and Affiliate OS;
- Creator Commerce Grid and Neighbourhood Ads;
- Travel Revenue Network and Food Media;
- Play & Sponsor Network and Active Audience Network;
- Career Growth Partners, B2B Demand Exchange and Software Match;
- Global Market Launch Ads, Deal Intelligence and Partner Rewards Media;
- Proof of Impact and Consent-First Marketing;
- Publisher Revenue OS, Audio Partner Network and Video Commerce Media;
- Place-Based Media and Event Revenue Network;
- Auto Partner Network and Home Savings Partners;
- Financial Choice Directory and Wellbeing Service Directory;
- Impact Commerce Media, Agent Discovery Exchange, Partner Integrity, Localized Campaign Studio and Partner API Exchange.

Its revenue architecture separates sponsored placements, qualified leads, eligible affiliate commissions after returns, advertiser/publisher SaaS subscriptions, API/enterprise licensing, and partner-funded missions. It requires clear ad/affiliate disclosure, consent and purpose limitation, no personal-data sale, conversion deduplication, refund/chargeback reconciliation, ranking transparency and country-by-country review. The document explicitly marks all 300 records as `idea-backlog` / `not-implemented`; no network, API, tracking pixel, campaign, budget or payment provider is activated by that catalogue.

### D7. Wider ecosystem opportunity expansion: recovered scope

The 21 December ecosystem expansion is not merely an advertising list. It organizes opportunities into twelve domains:
A. Everyday and recurring purchases;
B. Market, Deals, Luxury and Resale;
C. Seller, Business Suite and B2B;
D. AI, BRAIN and Agents;
E. Creator, Studio and IP;
F. Games, Arcade and community/UGC;
G. Media, music and entertainment;
H. Travel, Local, Food and Experiences;
I. Home, Auto, Mobility and Green;
J. Jobs, Learning and skills;
K. Kids, Family, Accessibility and Inclusion;
L. Finance, Payments, Rewards and Trust.

Concrete Everyday ideas include smart replenishment lists, unit-price comparisons, price/availability alerts, warranty/return/maintenance reminders, receipt/warranty capture, shared household lists, pantry/expiry/food-waste planning, gift/wedding/baby lists, subscription renewal/cancellation reminders and essential-products/consumables directories.

Market/Deals/Luxury/Resale includes normalized multi-merchant catalogues, comparison of price/shipping/returns/warranty, localized storefronts, outlet/open-box/refurbished labels, second-hand/trade-in/repair, auctions with server-authoritative offers and anti-shill controls, group purchasing, rentals/sharing and provenance/authentication for luxury goods. Seller/B2B adds verified seller microsites/catalogues, quotes, RFQs and order workflows. The source also covers creator-owned IP licensing, internal game/UGC ecosystem, music/media, local experiences, mobility/green workflows, skills and inclusion, payments/rewards/trust.

The document identifies cross-cutting engines, no-upfront revenue possibilities, dependencies and measurement requirements. These ideas expand the existing CASHUP scope; they do not prove implementation or authorize paid third-party development, external licenses, inventory purchases or fixed costs.

### D8. Consolidated unit-of-count register — do not add unlike catalogues

| Catalogue | Source-defined count | Unit | Operational meaning |
|---|---:|---|---|
| Advertising/affiliate expansion | 500 | hypotheses | 50 lines × 10; ten JSON shards |
| Profit-focused global opportunities | 5,000 | ideas | 100 sectors × 50; ten JSON shards |
| New monetization opportunities | 120 | opportunities | 12 verticals × 10 |
| International advertising/affiliate expansion | 300 | concepts | 30 product lines × 10 |
| Ecosystem opportunity expansion | not expressed as a single total in this source | opportunity families/features | twelve domains plus cross-cutting engines |

These counts describe different datasets and may overlap semantically. They must not be summed and represented as unique products, unique revenue streams, validated opportunities, or implemented features. Deduplication requires stable record IDs and a crosswalk to the module registry.

### D9. Commercial and product gates reinforced by this source set

1. **Legal entity and invoicing gate:** do not accept paid work, customer funds, commissions or issue commercial invoices until the Italian business/tax setup and eligibility are verified.
2. **Partner-terms gate:** written publisher eligibility, app/web restrictions, disclosure, attribution window, reversals, payout threshold, payment method, tax documents and country coverage must be checked before joining or publishing links.
3. **Product-demand gate:** buyer interviews and credible willingness-to-pay evidence precede full product build; a concept count or market-size statistic is not proof of demand.
4. **Technical gate:** event attribution, deduplication, consent, fraud controls, returns/refunds, settlement ledger, exports and support operations must work before revenue is recognized.
5. **Reward-liability gate:** no user cashback/reward until partner funding is received/secured, campaign terms are clear, and liability/reconciliation is controlled; no CASHUP-funded cashback.
6. **Advertising-trust gate:** clearly labelled sponsored placements, separation from organic ranking, age/minor safeguards, contextual/consent controls and auditable reporting.
7. **International gate:** each market independently reviewed for advertising, privacy, consumer, tax, payment, language, age and sector-specific rules.
8. **Approval boundary:** no paid network/API, fixed fee, minimum guarantee, campaign spend, prepaid balance, exclusivity, external development, contract or production activation without the required explicit approval.

### D10. Reconciliation conclusion

The newly reviewed sources materially broaden the documented commercial opportunity set and add concrete B2B workflow products alongside the advertising/affiliate ecosystem. The most actionable low-capital validation candidates explicitly named in the source material are quote follow-up, digital front desk, CRM rescue, small-hotel desk, field-service workflows, merchant listing/returns/warranty administration and narrow SME AI workflow setup. They remain candidates: the source itself records no paid pilot/customer and no implementation from the opportunity document.

No new contract, partner account, paid campaign, provider integration, customer payment, production deployment or revenue is asserted by this appendix. All original source files and catalogue shards remain the authoritative detail; this appendix is a navigational and reconciliation layer, not a replacement for them.


---

## APPENDIX E — Opportunity portfolio integrity, module crosswalk and historical PR gaps (24 December 2026)

### E1. Additional source files inspected

| Source | Blob SHA | Size |
|---|---|---:|
| `CASHUP_OPPORTUNITY_TO_MODULE_CROSSWALK_2026-12-24.md` | `f01aed9f25ec141d7c0e8c3baf41c02ef29c8d24` | 9,408 chars / 116 lines |
| `CASHUP_HISTORICAL_PR_RECONCILIATION_2026-12-24.md` | `1f9ff00269f25c950f15b79e25e47e65ad541726` | 7,164 chars / 64 lines |
| `CASHUP_OPPORTUNITY_PORTFOLIO_AUDIT_2026-12-24.md` | `05aaa0070410ad85c20a6692fa114f8fda119edf` | 13,985 chars / 163 lines |

Fetched from the integration branch `integration/cashup-main-sync-2026-12-24`. The following records preserve what those source audits assert; they do not upgrade a planned module or historical PR artifact into a live/released feature.

### E2. Portfolio count integrity — important correction to aggregate claims

The portfolio audit reports:
- The ten profit-opportunity JSON shards were all checked: **500 records per shard, 5,000 total, 100 categories, 50 records per category**.
- Every one of those 5,000 records is labelled `idea-backlog` and `not-implemented`.
- The 30-product commercial priority portfolio is explicitly a prioritization hypothesis, not a validated demand ranking; all 30 are marked not implemented.
- Six complementary registers contain **1,230 records**. Their normalized titles yield **1,229 distinct titles plus one exact-duplicate group**.
- The audit warns against claiming that 7,230 records are fully deduplicated unique products. 7,230 is a document-level sum across catalogue datasets, not a verified unique-product count.
- The 500 advertising/affiliate, 120 monetization, 300 international advertising concepts and other registers may overlap in meaning and buyer/problem patterns. A stable-ID crosswalk is required before any unique-opportunity total can be published.

This corrects a common counting hazard: adding catalogues with different scopes and overlapping titles does not create an equivalent count of unique products, unique revenue streams or implemented functionality.

### E3. Module registry and mapping limits

The portfolio audit records a registry of **84 modules in 22 categories**, with declared states of **1 active, 10 beta and 73 planned**. These are registry labels, not independent evidence that a module has passed end-to-end testing, security review, production deployment or user acceptance.

The crosswalk groups commercial products into five shared-service clusters:
A. advertising, measurement and campaign operations;
B. affiliate, attribution and settlement;
C. commerce, local discovery and B2B leads;
D. creator, publisher and intellectual property;
E. vertical, international and trust products.

The crosswalk's explicit rule is to reuse common services without merging product identities or reducing approved scope. A shared partner registry, campaign controls, attribution and settlement components can support multiple distinct products, but product-specific buyer, user journey, data, legal boundary and acceptance criteria remain separate. The mapping is a planning/crosswalk aid, not proof that all mapped dependencies already exist.

### E4. Historical PR reconciliation — missing work must not be assumed integrated

The historical PR audit is intended to distinguish code present, code absent, old migrations and unverified functions. Its findings include:

- **PR #32** is recorded as the current main integration PR, still draft and not merged at the time of the audit.
- **BRAIN:** the `brain/` directory and related files were not present in the PR #32 integration tree examined by the audit. Do not claim BRAIN is integrated into the working repository merely because BRAIN modules appear in ecosystem registers.
- **PR #3 / progress and games:** seven paths were already present in PR #32; `GAME_PROGRESS.md` and `database/player_progress_saves.sql` remained absent in that comparison.
- **PR #25 / pedometer diagnostics:** the historical `.github/workflows/pedometer-diagnostic.yml` was absent from PR #32; some of its purpose was covered by the then-current native workflow, `NATIVE_STEPS.md` and `test:native-steps`.
- **PR #26 / unified release gate:** `.github/workflows/unified-release-gate.yml` was absent from PR #32.
- **PR #7 and #6 / iOS simulator:** the historical `.github/workflows/ios-simulator-build.yml` was absent from PR #32.
- **PR #28:** 433 of 434 changed paths overlapped PR #32; the one non-overlapping 120-monetization register was already in PR #32. PR #28 was not mergeable and should not be merged separately.
- **PR #27:** all 13 changed paths were already present in PR #32; concept records must remain distinguished from complete games.
- **PR #29, #16, #15, #13, #12, #8 and #5:** their changed paths were reported present in PR #32, but the audit says current contents should be checked before closing historical PRs.

These findings are a snapshot of the audit's tree comparison, not a live recheck of every PR head in this appendix. Revalidate exact branch heads and file contents before any merge or PR closure. No cherry-pick or merge is implied.

### E5. Commercial validation remains separate from catalogue integrity

A passing catalogue test can establish record counts, schema or status labels. It cannot establish:
- that a buyer exists or will pay;
- that a partner has accepted CASHUP;
- that commission terms are still current;
- that an integration works in production;
- that unit economics remain positive after refunds, fraud, support, tax and payout fees;
- that legal/privacy obligations are satisfied;
- that a listed module is production-ready.

Each candidate still requires a named buyer, a concrete recurring problem, a measurable outcome, willingness-to-pay evidence, delivery-cost estimate, acquisition channel, compliance review and founder-approved pilot boundary.

### E6. Remaining verification actions preserved

1. Re-fetch the current PR #32 head and compare the exact tree before relying on any historical PR audit.
2. Inspect all six complementary catalogue registers and their record IDs; reproduce the 1,230-record / 1,229-title calculation and locate the exact duplicate group.
3. Build a stable-ID crosswalk from opportunity records to product IDs, module IDs, divisions, buyer segments, revenue model, country gates and implementation state.
4. Reconcile all 84 module records against source code, tests, database migrations, deployment evidence and end-to-end acceptance.
5. For each of the 30 prioritized commercial products, preserve the prioritization hypothesis while separately recording buyer interviews, evidence strength, willingness to pay, legal gates and unit economics.
6. Recheck every historical PR finding against live GitHub state before merging, closing or declaring superseded.

No spending, partner application, commercial outreach, SDK/API activation, contract, merge, deployment or live database migration is authorized by these audit documents or this appendix.


---

## APPENDIX F — Inception product blueprint, master plan and development-register reconciliation (24 December 2026)

### F1. Primary source documents and exact revisions

| Source | Blob SHA | Size |
|---|---|---:|
| `docs/DEVELOPMENT_REGISTER.md` | `ff30d1989fe35e549758016c33ee4d6f23160039` | 29,606 chars / 328 lines |
| `docs/CASHUP_MASTER_PLAN.md` | `51c03529aa3d81165ba7db53abf32320dc278261` | 25,505 chars / 299 lines |
| `docs/CASHUP_ECOSYSTEM_BLUEPRINT.md` | `26af3b4a1aed9da6599991da036149a22e960a0e` | 35,789 chars / 528 lines |
| `docs/CASHUP_OPPORTUNITY_TO_MODULE_CROSSWALK_2026-12-24.md` | `f01aed9f25ec141d7c0e8c3baf41c02ef29c8d24` | 9,408 chars / 116 lines |

All four were fetched from `integration/cashup-main-sync-2026-12-24`. The following synthesis preserves the source wording's intent and the operational distinctions; it is not a claim that every specified module is implemented.

### F2. Original product nucleus and expansion logic

The initial CASHUP web experience is recorded as a compact nucleus:
- STEPS / movement and activity;
- rewards;
- shops and offers;
- invite friends/referrals;
- wallet;
- user profile.

The source explicitly warns that the demo interface does not mean real steps, payments, rewards or cashback are active. This is a foundational product shell, not a fully operational financial/rewards platform.

The vision then expands into an international portfolio of connected applications and services. The architecture is not "one pedometer with extra screens": CASHUP Core provides shared identity, security, preferences and common services, while distinct vertical products retain their own users, workflows, data boundaries, legal roles, revenue logic and acceptance tests.

### F3. CASHUP Core — common platform responsibilities

The Master Plan and Blueprint identify the shared Core responsibilities as:
1. identity, authentication, account recovery, sessions and security;
2. profile, public identity, locale, country, currency, preferences and consent;
3. wallet and immutable/auditable ledger;
4. distinct value classes: non-monetary points, promotional credits, pending cashback, confirmed cashback, monetary prizes where lawful, payments and refunds;
5. notifications and transactional communications;
6. favorites, lists, referral, reputation and levels;
7. support, complaints, reporting and privacy center;
8. analytics, attribution, audit log and anti-fraud;
9. feature flags, regional configuration and content management.

A wallet must not be a client-editable balance. Each value movement needs a reason, source, status, timestamp, idempotency, external reference and auditable record. The source distinguishes user roles (buyer, seller, creator, player, competition participant) and calls for least-privilege permissions. Shared Core does not mean all verticals can mutate every ledger or access all private data.

### F4. Commerce architecture — three separate legal and operational models

**Model A — international affiliate storefront (the low-capital priority).**
CASHUP provides discovery, search, product taxonomy, comparison, favourites, price alerts and localized product pages. The purchase normally completes at the merchant/marketplace. The merchant handles checkout, payment collection, stock, packaging, shipping, delivery, returns, warranty and customer service under its terms. CASHUP earns a commission only when the affiliate partner attributes and approves the transaction. No CASHUP inventory or fulfilment is assumed.

Product records need stable internal and partner IDs, title/brand/category/attributes, permitted image rights, language, merchant/country, price/currency and timestamp, availability timestamp, shipping conditions where supplied, canonical/deep link, feed quality/sync state and territorial/product restrictions. Sources must be official APIs, approved feeds, affiliate tools or direct agreements. Scraping or copying catalogues/images without permission is not allowed.

**Model B — third-party seller marketplace.**
This is a distinct product and legal model: seller onboarding and verification, storefront, listings, inventory, price, buyer messaging, orders, approved payment/payout provider, shipping, tracking, returns, refunds, disputes, verified reviews, moderation and seller dashboard. Professional sellers and private individuals must be distinguished. The Blueprint flags possible EU platform obligations, including trader traceability where applicable; the exact role and legal duties must be reviewed before opening listings.

**Model C — integrated checkout/orders.**
Only where a partner API or approved payment/commerce integration actually permits it. The responsible seller, payment collection, refunds, customer service, consumer obligations and platform role must be defined before activation. It must not be assumed that an embedded checkout automatically removes CASHUP responsibilities.

These models must never be collapsed into one generic "marketplace" label. Their revenue, liability, operational burden and technical requirements differ.

### F5. CASHUP LIVE — streaming, commerce and auctions

The blueprint includes live shopping, ascending auctions, fixed-price purchase, timed offers, product launches, sponsor events, collector presentations and creator/community events.

Auction requirements include a stable auction ID, seller and item, condition, starting price, minimum increment, currency, open/close times, published anti-sniping rules, participant eligibility, state, offer history and winner. Offers must be server-authoritative, timestamped, atomic and idempotent. The mobile device timer cannot be authoritative. Simultaneous bids, latency, reconnects, ties, cancellation, seller default, non-paying winner, fraud and disputes need explicit handling. The rules must explain when an offer becomes binding and when a contract is formed.

Live streaming requirements include verified hosts/sellers, scheduling and reminders, moderated chat/questions, anchored product cards, sponsor/affiliate disclosures, rights-cleared replay/clips, host analytics, minor protection and prohibited-category controls. Revenue candidates include sale commissions, live promotion, sponsorship, ads, seller subscriptions, analytics and events. Streaming/payment providers, moderation, terms and country checks remain dependencies, not existing integrations.

### F6. Product portfolio and vertical boundaries

The primary portfolio in the Master Plan and Blueprint includes:
- MARKET, LUXURY, DEALS and SELLER;
- LIVE, ARCADE/GAMES, MEDIA, SOCIAL and CREATOR;
- MOTOR plus MOTOR CLASSIC, RALLY, 4X4, ELECTRIC, DAKAR, NASCAR, MOTO GP, MOTOCROSS, ENDURO, OFFSHORE and SAILING;
- SPORTS, SIM, FISHING, KIDS, TRAVEL, FOOD, HOME, AUTO and JOBS;
- BRAIN, LABS, STUDIO, TRANSLATE and AGENTS;
- accepted expansion areas: FINANCE, MUSIC, PHOTO, EDUCATION, PETS, REAL ESTATE, BEAUTY, TECH, PRODUCTIVITY, LOCAL, MOBILITY and GREEN.

The source also calls for sector-specific licensing: real vehicle/model/series/event brands require rights; use original/generic alternatives until licensed. Music, audiovisual, creator and digital content require rights and permissions. Regulated finance and real-estate intermediation must use appropriately authorized parties where required. Kids needs age-appropriate design, parental controls and stronger contact protections.

### F7. STEPS and rewards — full dependency chain

The product design distinguishes a real pedometer and supported health integrations (Android Health Connect / Apple HealthKit), daily point caps, partner-funded gift cards/discounts/cashback and sponsored missions. The indicative points scale recorded in the Master Plan is 1,000 steps = 10 points; 3,000 = 30; 5,000 = 50; 8,000 = 80; 10,000+ = 100, with a 100-point daily maximum. This is a design rule, not evidence that the full end-to-end reward system is active.

Required chain: trusted sensor/source -> raw events -> validated steps -> anti-fraud -> points calculation -> server-side ledger -> partner-funded reward inventory -> redemption eligibility -> redemption -> reconciliation. Never equate raw sensor readings, validated steps, points, pending cashback and redeemable monetary value. The Development Register says the end-to-end real step count was still planned, Health Connect/HealthKit bridge in development, real redemption planned, and native notifications in development at the recorded snapshot.

### F8. ARCADE and game-production truth

The Blueprint requires a common game system: player account, progress, levels, goals, missions, local/cloud saves, matchmaking, multiplayer where appropriate, leaderboards, tournaments, seasons/events, rewards, anti-cheat, telemetry/replay, moderation, accessibility, device compatibility, publishing and QA.

The Development Register distinguishes:
- 20,000 catalog concepts in 19 JSON files;
- 100 categories populated, with 500 more planned (600 envisioned);
- 15 arcade prototypes recorded at the snapshot;
- local prototype save support verified;
- cloud progress synchronization still in development;
- internal game factory in development for 345 families, producing design/package scaffolding and gates, not finished games automatically;
- anti-cheat and cash prizes planned.

The 21 December target update states 25 million complete games in the main catalogue, at least 20 million complete/working/QA-tested for launch, and a separate 6.5 million complete/QA-tested mini-game catalogue. The register explicitly says these are unmet requirements and launch blockers. Concept, design packet, prototype, playable game, QA-complete game and released title are different countable states. No target count should be reported as achieved without per-title build manifests, hashes, versions, rights, test results, accessibility and compatibility evidence.

### F9. CASHUP CONNECT, classic games and tournaments

The approved 22 November CONNECT scope is a shared social/multiplayer layer:
- public nickname/profile separate from private contact data;
- friend requests, block/remove/report, revocable expiring invitations and anti-spam;
- configurable presence and opt-in random matchmaking;
- server-authoritative queues/lobbies and reconnect;
- persistent groups/clans, roles, membership and moderation;
- private/group/lobby text chat;
- optional voice with mute/push-to-talk and cost/privacy review;
- games with friends, random or private rooms, teams, rematches, tournaments and verified leaderboards;
- gradual reuse for travel, music, creator, LIVE, group buying and STEPS where useful.

Minor safeguards, granular privacy, discoverability/contact limits, reporting and moderation are mandatory design requirements. Voice is not to be recorded by default. The proposed order is public profile/privacy, friends/invites, groups/text chat, presence/matchmaking, voice, then tournaments/anti-cheat. All remain planned until implemented and tested.

The classic-games catalogue includes chess, regional/international draughts, backgammon, dominoes, Chinese checkers, mahjong variants, Connect Four, tic-tac-toe, battleship, word/puzzle games, billiards (8/9/10-ball, snooker, carom), Italian card games (Scopa, Briscola, Tressette, Burraco, Scala 40, Ramino), international games (Poker free-play, Bridge, Hearts, Spades, Canasta, Whist, Euchre), solitaire variants and tournaments (single/double elimination, groups, round-robin, Swiss, team leagues). Brand/trade dress and protected game content must not be copied; prize competitions require country/legal/funding approval and must not require cash betting.

### F10. Revenue model and financial discipline in the Master Plan

The source lists several distinct revenue engines: affiliate commissions, seller/marketplace services, LIVE/auction commissions, sponsorship and partner-funded campaigns/missions/events, advertising, referral where activity is genuine and verified, AI tools/automation and professional services, subscriptions/VIP, creator/media commerce and APIs/licensing. For each, the model must distinguish gross revenue, third-party fees, reversals/refunds, fraud, support, acquisition, infrastructure, tax and net profit. Seller GMV is not CASHUP revenue.

The Master Plan preserves two ambitions: an earlier €25,000–€30,000 net monthly reference and a later €300,000 first-month-after-launch ambition. The latter is explicitly described as a target, not a forecast or guarantee. Scenario models must state whether a figure means revenue, contribution margin or net profit and disclose users, conversion, average value, partner count and required volume assumptions.

### F11. Internationalization, distribution and accessibility

The Master Plan requires global-first architecture for language, currency, regional formats, accessibility, support, payments and local offers, while explicitly warning that actual availability depends on laws, licences, payment providers, app stores, partners and support. Launch design can be worldwide; operational availability must be verified country by country.

Platforms include web/PWA, Android and iOS, with store distribution and device/browser compatibility independently tested. A generated iOS project/bundle is not an App Store IPA or store release. Accessibility and performance on mid-range/older Android devices and slow networks are part of acceptance, not optional polish.

### F12. Development Register — point-in-time state reconciliation

The register uses four strict labels: Planned, In development, Verified and Operational. Its core snapshot states:

| Area | Register state at recorded snapshot | Evidence boundary |
|---|---|---|
| Public web site | Operational | Cloudflare Pages site exists; each release still needs verification |
| Supabase email auth/profile/RLS | Verified | User test/profile save recorded; full pre-release audit remains |
| Home/Steps/Rewards/Wallet/Profile UI | In development | Prototype and demo balances/rewards |
| Real wallet ledger | Planned | Ledger, reconciliation, provider and controls required |
| Referral payouts | Planned | Anti-fraud, limits, terms and real payments required |
| Affiliate shops/offers | Planned | Partner accounts, agreements and verified feeds required |
| Health Connect/HealthKit bridge | In development | Physical-device permissions/compatibility required |
| Real end-to-end steps | Planned | Android/iOS device tests not complete in this register |
| Daily points cap | In development | Backend rules exist; end-to-end/anti-fraud required |
| Redeemable rewards | Planned | Partner funding, inventory and redemption absent |
| Native notifications | In development | Physical-device tests required |
| Main game catalogue | Planned | Concept inventory only; millions of finished games not present |
| Local game saves | Verified | Prototype persistence only |
| Cloud game progress | In development | Supabase module exists; RLS/integrity/end-to-end tests needed |
| Rewarded ad validation | In development | Edge Function exists but provider identifiers/secrets are not configured; endpoint not operational |
| Ad network / payments / cashback / withdrawals | Planned | Provider, legal, privacy, anti-fraud and end-to-end work required |
| PWA manifest/service worker | Verified | Packaging checks reported ready |
| Standalone PWA | In development | Device/browser verification required |
| Android release APK | Verified by CI at the cited snapshot | Bundle check and emulator install/launch; physical Xiaomi test remains separate |
| iOS build/test and store publication | Planned | Apple environment, native build, HealthKit, signing and store review required |
| Full internationalization | Planned | Translation, currency, payment, support and country compliance |

### F13. Historical module-count discrepancy — preserve the timeline

The Development Register's 20 December section reports **76 modules / 22 categories**, with 1 active, 2 beta and 73 planned. A later 24 December portfolio audit reports **84 modules / 22 categories**, with 1 active, 10 beta and 73 planned. These are different dated registry snapshots, not interchangeable totals. The later count should be used for the later snapshot, but the 8 additional beta entries and the source/version change must be reconciled against the exact JSON revisions before presenting a definitive current module inventory.

The 20 December register identifies Account & Profile as Active, CASHUP STEPS and CASHUP Games as Beta, and all other modules Planned. Beta does not mean a complete commercial release. A module advances only with a functioning route/user flow, coherent data/backend/permissions, automated tests and manual evidence; Active/Operational additionally requires QA, security, accessibility, privacy, localization and commercial dependency checks.

### F14. Backend, Supabase and CI — historical evidence is not current certification

The 22 December register records 19 public tables with RLS enabled; three authenticated SECURITY DEFINER RPCs with auth.uid() checks and intended row locking/idempotent ledger behavior; leaked-password protection disabled; 13 unused-index advisor warnings; unique ad-event key on provider/provider_event_id; and no live ad provider secret/configuration. It also records BRAIN external AI disabled for cost control and a deterministic dry-run planner that does not use a generative model or modify the database. A duplicated notification-preference load was corrected in code.

A 20 December snapshot records 19/19 public tables with RLS, no critical Supabase findings at that time, the leaked-password warning, three reviewed RPCs and 550 agent records that are not active autonomous agents. New ecosystem/ad-webhook tests were added in CI but were awaiting a completed run at that snapshot. These are dated claims; they must not be treated as a fresh live audit of 24 December state.

The register also records historical CI runs and differences: early Android build success did not guarantee emulator availability; emulator ADB timeout was an environment failure, not proof of an app crash; Android physical-device verification remained outstanding; Web/PWA and iOS project/bundle checks did not equal an iOS store-ready IPA. On the later December snapshot, Android release build, bundle verification and emulator launch were reported successful, while the physical Xiaomi test still remained separate.

### F15. Approved modules and historical requirement additions

The 22 November approved module set adds:
- CASHUP CLUB: digital membership card and partner benefits;
- CASHUP PRICE: comparison and price alerts;
- CASHUP MISSIONS: cross-sector missions;
- CASHUP SOCIAL: community and challenges;
- CASHUP AI ASSISTANT: product/offer search and support, with confirmation for actions;
- CASHUP VIP: optional premium membership.

All were recorded as Planned and required integration with Core without merging separate value ledgers.

Earlier recovered requirements include international affiliate storefront, third-party seller marketplace, integrated checkout only with partner APIs, LIVE/social commerce, auctions, global social channels, BRAIN coordination, future proprietary AI, LABS/STUDIO/TRANSLATE/AGENTS, expanded ARCADE, multiplaform UX, visual identity, shared services and complete localized catalogues. These are retained in scope; their presence in the register is not proof of implementation.

### F16. Blueprint roadmap — dependency order, not permission to reduce scope

The Blueprint proposes this dependency sequence:
0. stability and foundations;
1. first commercial engine (affiliate MARKET);
2. conversion and retention;
3. STEPS and rewards;
4. seller and marketplace;
5. LIVE;
6. ARCADE;
7. vertical applications;
8. social, creator and media;
9. AI;
10. global expansion.

This is an implementation dependency proposal, not a deletion of approved scope or permission to launch an incomplete ecosystem. The user's later launch constraint requires the full approved ecosystem to be complete before public launch; sequencing can organize internal work, but must not be used to silently defer or remove requirements.

### F17. Definition of Done and release gates

The Blueprint's app-level completion criteria include:
- functional requirement and accountable owner;
- complete and tested user flows;
- real, authorized data/content;
- backend and security tests;
- privacy and disclosure review;
- errors, edge cases and accessibility;
- actual configured/measurable monetization where applicable;
- compatibility/performance;
- support and operational procedures;
- store/legal/country readiness.

Additional per-game evidence includes build manifest, hash, version, rights, automated tests, manual QA, accessibility and compatibility. Catalogue size alone cannot satisfy Definition of Done.

### F18. Source conflicts and corrections preserved

1. Module registry counts changed from 76 to 84 across dated snapshots. Keep both dated records; reconcile exact JSON revisions before calling one canonical.
2. The 20 November/earlier Master Plan includes 10,000 games/experiences and later aspirational 350 categories / up to 7 million experiences in a historical blueprint passage; the 21 December Development Register later supersedes those game-count targets with 25 million main catalogue, 20 million complete for launch and 6.5 million separate mini-games. Preserve old targets as historical, not current.
3. Earlier game-family/prototype counts vary across documents. Do not combine 15 prototypes, 4 named sample prototypes, 20,000 concepts, 345 families, category counts or game target counts as if they were the same unit.
4. Historical Android/iOS CI evidence is commit- and run-specific. Do not treat a successful build or bundle check as a current physical-device/store release.
5. The register's source timestamps and later append-only sections do not all use monotonically increasing section numbers. Preserve source order and dates; do not infer chronology from heading numbers alone.

### F19. Practical completion ledger extracted from these sources

The following work packages remain independently verifiable:
- Core: audit every module's real route, API, table, RLS, permissions, audit and end-to-end tests.
- Wallet: separate ledgers and implement provider-backed reconciliation only after legal/provider approval.
- MARKET: authorized feed ingestion, freshness, product rights, attribution, conversion and reversal reconciliation.
- Seller: onboarding, trader verification, listings, orders, payments, payouts, returns and disputes.
- LIVE/Auctions: server-authoritative bid engine, stream moderation, seller verification, payment and contract rules.
- STEPS: device-source validation, anti-arm-motion/anti-fraud, daily cap, points ledger and funded redemption.
- ARCADE: per-title build/test/rights manifest; distinguish concepts, prototypes and finished games.
- CONNECT: privacy-safe profiles, invitations, groups, chat, moderation, matchmaking, voice cost and child safeguards.
- Vertical apps: individual buyer/user journey, country rules, rights, support, data and acceptance.
- AI/BRAIN: tool permissions, audit, model cost, privacy and approval controls; no autonomous financial/legal action.
- International: language, currency, payment, support, legal and store availability by country.
- Release: build reproducibility, signing, SBOM/dependency security, store assets, accessibility and actual device tests.

This appendix consolidates historical design and status. It does not activate any service, provider, agent, wallet, payment, reward, commercial account or production deployment.


# APPENDIX G — Product portfolio, mobility, payment, fragrance and partner evidence (24 December 2026)

## G.1 Scope and method
This appendix records a further source-level review of eight product/commercial specifications in the integration branch. It preserves their original classification: concepts and specifications are not implementation, provider approval, commercial availability or revenue. The source files were fetched from the branch and their Git blob SHAs recorded below. This is a documentary reconciliation, not a claim that every source in the repository or every historical conversation has now been recovered.

## G.2 Everyday products and physical-product boundaries
Source: `docs/CASHUP-EVERYDAY-ESSENTIAL-PRODUCTS.md` — blob SHA `2fc27e8bd4c284f73068dcd46e840dc8b4c30bbf`, 10,994 characters.
The catalogue covers recurring consumer/family needs (home ledger, utilities, appliance passport, repairs, shared household, pantry/expiry, smart basket, meal planning, subscriptions, returns/warranty, package tracking, personal vault, family/care, pets, accessibility, senior-simple and vehicle utilities); B2B tools (solo-business kit, booking/queue, stock/reorder, quote builder, customer care, field service, menu/catalog studio, micro-learning, compliance calendar and supplier comparison); plus physical/hardware hypotheses (home hub, QR/NFC labels, accessibility kit, reusable organizers, energy/water monitor and repairable devices).
The document explicitly requires validation before build or stock purchase. Hardware needs supplier qualification, safety testing, certifications, capital and warranty planning. Product ownership of design/firmware/app and manufacturing-partner IP clauses must be contractually specified. Revenue hypotheses include freemium, one-off purchase, SaaS, per-device/site/user licensing, commissions, hardware margin, setup/support, sponsorship and affiliate revenue. All remain hypotheses pending validation.

## G.3 Machines & Mobility World
Source: `docs/CASHUP-MACHINES-MOBILITY-WORLD.md` — blob SHA `5769fe3a76fe93ef07fc16380c98857ec2e423c0`, 13,224 characters.
The specification defines 16 families: automotive/motorsport; aircraft/aviation; helicopter/rescue; marine/powerboat; motorcycles/two wheels; agriculture/tractors; snow/ice machines; trucks/heavy transport; railways/locomotives; construction/industrial machines; karting/micromobility; offroad/special vehicles; emergency/rescue vehicles; robotics/autonomous machines; space/exploration vehicles; alternative flight/ballooning.
It gives reusable game-design lenses (discovery/salvage, diagnosis/repair/restoration, engineering, design/manufacturing, tuning/testing, operator careers, racing, logistics/fleet management, collections/museums/auctions, rescue/environmental work, creator tools). It requires each title to have a distinct player promise and gameplay loop; reskins, procedural seeds, presets and map rotations are not separate games. It requires per-title audience, accessibility, content, save/offline/multiplayer, privacy, anti-cheat, IP, monetization, device matrix and test/release package.
The file records 326 indexed concepts in `games/machines-mobility-catalog.json`, all `idea-backlog` / `not-implemented`; none are playable, production-ready, licensed or launched. It says 15 existing arcade prototypes are a separate set, not machine simulators. This count must be reconciled against the separate later playable-games register that reports 16 prototypes; do not silently choose one count without checking the exact files and test evidence. The competition network is a specification only: event registration, matchmaking, clubs, brackets, validation, spectator services and cross-game rankings still require implementation, tests and release approval.

## G.4 Fragrance and global payments
Source: `docs/CASHUP-FRAGRANCE-AND-GLOBAL-PAYMENTS-ECOSYSTEM.md` — blob SHA `a6d680c1235a4683501cd967ec2485e115e0199a`, 14,322 characters.
The document maps fragrance/perfume discovery, catalogue and retention, supplier qualification, logistics and compliance, alongside a CASHUP Pay Network concept and regional payment-method/provider shortlist. It separates diligence, lower-risk revenue tests, marketplace expansion and platform economics; defines KPIs and go-live gates. It does not certify suppliers, grant payment permissions, approve provider contracts or implement payment integrations. No claims of global availability, instant payouts, savings or earnings may be made without evidence. Fees, minimums, exclusivity, advances, recurring charges and contracts require explicit founder approval. Regulatory boundaries, local methods, PSP terms, cosmetics/fragrance labelling and import compliance remain country-specific diligence items.

## G.5 Product specifications: AutoCare AI, LocalPost AI and ReputaAI Hospitality
- `docs/CASHUP_AUTOCARE_AI_PRODUCT_SPEC_2026-12-24.md` — SHA `d886595d5373b85bdc51b59c58b0f25104da897e`, 4,885 characters. Product plan includes garage/vehicle records, fuel, maintenance, deadlines, account/persistence/sync/backup, AI assistance, workshops/marketplace/fleets and integrations. Acceptance requires calculation/edge-case tests, tenant isolation, XSS/input/output security, backup/restore, export, real-device Android/iOS/web QA and cautious OBD-II validation. Integration approval does not authorize spend, contracts, merge, deploy, live migrations or external activation.
- `docs/LOCALPOST_AI_PRODUCT_SPEC_2026-12-24.md` — SHA `a26e47d6aa4ad4dfc3df7e36ca37e94a3f21e6c9`, 5,996 characters. Product plan covers business social/content operations, drafts/versions/approvals, brand kit, controlled OAuth connectors, analytics, billing and a controlled pilot. Acceptance requires tenant isolation, persistence/recovery, truthful AI output, disabled publishing absent owner authorization, verified analytics and end-to-end privacy/security/accessibility/performance testing. No publication or provider activation is authorized.
- `docs/REPUTAAI_HOSPITALITY_PRODUCT_SPEC_2026-12-24.md` — SHA `07567cfa32a3bf656b15c0fed9dea01565890ab8`, 4,333 characters. Existing prototype defects include template-only response generation, localStorage-only pseudo-publication, local browser storage as unsuitable SaaS system of record, unsafe innerHTML/XSS exposure, unguarded JSON parsing and absent authentication, tenant isolation, backend, audit, consent/retention, provider APIs and billing. Six delivery gates run from requirements/security architecture through backend, provider sandbox, human-approved AI, publication/audit/billing and release QA. A mockup or static inspection does not complete a gate.

## G.6 Marketplace, seller and auction contract
Source: `docs/CASHUP_MARKETPLACE_SELLER_AUCTION_SPEC.md` — SHA `ec734ed101f738475be10983bf6485dd5ca3aac6`, 7,142 characters.
The contract defines product boundaries, core entities, state machines, auction invariants and server-command boundaries. Release gates include seller identity/KYB where applicable, anti-manipulation and reserve/tie/cancellation/dispute rules, PSP sandbox/webhooks/replay protection/idempotency/refunds/chargebacks/settlement reconciliation, concurrency tests for simultaneous bids and auction-close races, overselling and duplicate checkout, plus accessibility/localization/tax/shipping/support.
Current implementation boundary is explicit: Commerce Desk and Seller Desk are local-browser preparation tools only. They do not create backend sellers/listings/auctions, perform KYC/KYB, publish listings, accept bids, calculate legally binding fees, execute checkout or move funds. This preserves the user's auction requirement without misrepresenting an operational auction service.

## G.7 Partner pipeline and commercial evidence
- `docs/CASHUP_WORLDWIDE_PARTNER_EXPANSION_2026-12-11.md` — SHA `7f5d93f5072f2f6ecf00fe6fe77cc683999b685b`, 6,362 characters. Global coverage and partner channels are a prospecting map, not acceptance. Qualification includes eligibility, platform/language rules, data/SDK permissions, brand safety, fees, minimums, exclusivity, termination and revenue reconciliation. No fixed cost, deposit, prepaid inventory, guarantee or contract without approval; no cashback financing without secured external funding.
- `docs/ADDENDUM_PARTNERSHIP_EMAIL_CI_AUDIT_2026-12-15.md` — SHA `0d5181e3147d03a63a09d326b7466c0ed0ee3ef7`, 16,201 characters. It records distinct statuses for AirOva, PlanJapan, Nomad, NUMU, Halo eSIM and JNTO Dubai; a response/invitation is not a live partnership. It also distinguishes publisher commissions from platform fees retained by a platform: NUMU's 25% is treated as a platform charge/cost, not CASHUP revenue. Nominal affiliate rates are potential gross commissions, not matured/net earnings. The document records a 36-thread Gmail reconciliation and historical CI/PR evidence; these statuses must be refreshed before commercial action.

## G.8 New opportunity catalogues
- `docs/CASHUP-NEW-OPPORTUNITIES-AND-PRODUCT-BACKLOG-2027.md` — SHA `ec7ccf241543b2c6550fe70f20071d3cca31b6be`, 10,225 characters. Additional backlog spans AI billing/permissions/output review/trace/model routing, SME cashflow and payment matching, cyber-resilience, product data/trade docs, home/building resources, accessibility, training and regional opportunities. All require a paying segment, customer interviews, competitor analysis, legal data/API access, cost/pricing/margin and concrete demand evidence.
- `docs/CASHUP-GLOBAL-OPPORTUNITIES-AND-NEW-MARKETS.md` — SHA `19433072598de8f01d18da9687a43964f22c3858`, 10,082 characters. Adds AI vertical workflows, digital trust/scam prevention, subscription and repair/reuse tools, work/skills, logistics, community services, education/media and specialized sectors. It explicitly classifies the proposals as hypotheses, not built products or guaranteed revenue.

## G.9 Current repository and PR evidence captured in this tranche
A live GitHub API read during this review returned PR #32 as `open`, base `main`, head `integration/cashup-main-sync-2026-12-24`, head SHA `43c4412287eb1e5a6c59c23df1c92bc70bdebce4`, `merged_at=null`, `closed_at=null`, last updated 2026-12-24T17:17:24Z. Its description says the integration is a draft and requires full CI and diff review before release. The branch endpoint returned the same head SHA. No merge, deploy, live migration, spend, provider activation, payment movement or contract was performed in this tranche.
The games directory listing visibly includes large JSON catalog shards (for example `catalog-1000.json` and ranges such as `catalog-10001-11000.json` through later numbered shards), but a complete recursive inventory, parse, ID/category/duplicate audit and crosswalk to the main/mini-game registers has not yet been completed. Do not treat the mere presence or file size of shards as proof of unique, playable games.

## G.10 Reconciliation consequences and remaining verification
1. Keep concept catalogues, product specifications, prototypes, implemented modules, tested releases and live services as separate states.
2. Keep the 326 Machines & Mobility concepts separate from the main and mini-game totals.
3. Reconcile 15 vs 16 arcade prototypes from source files and test evidence.
4. Parse every game and mini-game JSON shard; verify schema, IDs, title normalization, exact/near duplicates, categories, status fields and broken references; compare counts without adding overlapping datasets.
5. Inspect all product specifications and opportunity catalogues not yet reviewed in this tranche, including related JSON data and source code/tests.
6. Reconcile each product's claims against actual source paths, database migrations, CI runs and deployment/device evidence.
7. Refresh partner/email terms and all time-sensitive commercial statuses before any approach or activation.
8. Recover the remaining historical conversation/library sources from 17 November through 24 December and map each material decision to its source, date, current/superseded status and repository artifact.
9. Complete module/division inventory and requirement → code → test → database → deployment traceability.
10. Preserve all governance gates: no spend, paid accounts, contracts, main merge, production deploy, live migration, payments, cash rewards or external provider activation without the relevant explicit approval.

Appendix G is a source-verified addition, not a declaration that the entire historical or technical recovery is complete.


# APPENDIX H — Game-catalogue evidence audit, historical decision reconciliation and CI correction (24 December 2026)

## H.1 Authoritative source inventory and exact indexed scope
The recursive Git tree for the integration branch was read with `truncated=false`: 587 blobs total, 177 paths under `docs/`, 136 JSON/CSV/YAML files and 86 game-related paths under the search filter. This is a branch inventory, not proof that all historical chat or external sources are represented.
The current main catalogue index is `games/catalog-index.json` (pre-correction blob SHA `f3baf42d7e7a072da5591107266d3fcb3fbc2f78`). It declares 20,000 concepts across 19 authoritative files: `games/catalog.json` (2,000, IDs CU-0001–CU-2000), eight subsequent 1,000-entry CU ranges (CU-2001–CU-10000) and ten 1,000-entry CU2 batches (CU2-00001–CU2-10000). The 19 file counts sum to 20,000. The separate `games/catalog-1000.json` file is not in the authoritative index or `scripts/validate-games.mjs` file list; treat it as a legacy/extra catalogue pending explicit disposition, not as an additional 1,000 to add to the current indexed total.
The main index records 100 broad family categories, 345 game families, and 1,000 detailed discovery records: 100 `existing_category`, 500 `planned_category`, 400 `proposed_category`. The 600-category plan is a historical snapshot; the 400 additional records are proposals, not approved categories.

## H.2 Main catalogue implementation truth
The authoritative indexed catalogue declares `total_concepts=20000`, `currently_complete_games=0`, and `currently_playable_prototypes=16`. `games/PLAYABLE_GAMES.md` lists 16 arcade prototypes and explicitly states that they are not production-ready, scores are not anti-cheat verified, and they award no cash, cashback or redeemable points. All 20,000 concepts are not equivalent to completed titles.
The main batch files sampled in this review expose `planned` status and `playable=false`; the later CU2 batches also expose `test_status=not_tested`. The catalogue-validation script `scripts/validate-games.mjs` is designed to parse all 19 indexed files, enforce required fields, unique IDs and normalized unique titles, check file ranges/counts, verify index totals and taxonomy/policy metadata. Its correctness is not a passed result until a current GitHub Actions run reports success. A historical CI run on commit `ed717e264fdd0cdde7aaf7be4da8e60f5528f22f` failed at the `Validate CASHUP Games catalog` step; see H.5.

## H.3 Mini-game catalogue truth
The mini-game manifest `games/mini-games/catalog.json` lists ten shards of 2,000 each, 20,000 indexed concepts, `currentPlayableCount=0`, and zero release-verified playable mini-games. Each of the ten shard files was parsed in this review; each contained 2,000 entries, with status `concept` and `playable=false`. IDs progress from `mini-0001` through `mini-20000`. The standalone README documents four implemented mini-game workspaces (Memory Grid, Reflex Arena, Number Sprint and Brick Orbit), but explicitly says they are not certified releases. This four-title implementation register and the manifest's zero release-verified count are different measures, not a contradiction.
The latest policy source `games/catalog-policy.json` sets the separate mini-game target at 6,500,000 complete and tested games, with 20,000 concepts currently indexed and zero release-verified playable. The earlier 20,000 mini-game target recorded in the manifest and CI checks was stale and has now been aligned to the latest policy; historical snapshots are not erased.

## H.4 Conflicting numeric targets discovered and correction applied
Before correction, the authoritative policy and its consumers disagreed:
- `games/catalog-policy.json`: main full-game portfolio 25,000,000; minimum/launch-ready complete main games 20,000,000; mini-games 6,500,000.
- `games/catalog-index.json`: launch target fields still said 2,000,000 main and 20,000 mini.
- `games/mini-games/catalog.json`: target fields still said 20,000, although its indexed concept count is 20,000.
- `scripts/test-game-taxonomy-expansion.cjs`, `scripts/validate-game-catalog-policy.cjs`, and workflow labels still encoded the superseded 2M/20K targets.
The correction preserved the latest policy and changed only dependent metadata, tests and labels:
- `games/catalog-index.json`: `launch_target_complete_games=20000000`, `targets.mainCatalogMinimumCompleteGames=20000000`, `targets.mainCatalogLaunchReadyGames=20000000`, `targets.miniGamesLaunchReady=6500000`.
- `games/mini-games/catalog.json`: target and required launch-ready count now 6,500,000; current indexed concept count remains 20,000 and current playable count remains zero.
- `scripts/test-game-taxonomy-expansion.cjs`: updated expectations to 20M main launch gate and 6.5M mini-game target.
- `scripts/validate-game-catalog-policy.cjs`: updated checks to 25M main portfolio, 20M complete main-game launch gate and 6.5M mini-game target; current concept and playable evidence remain separately checked.
- `.github/workflows/product-workspaces.yml` and `.github/workflows/cross-platform-check.yml`: labels now describe the current policy.
The changes are on the integration branch only; they do not merge or deploy to main.

## H.5 CI evidence and current status at the time of this append
Before the correction, GitHub Actions for head `ed717e264fdd0cdde7aaf7be4da8e60f5528f22f` showed:
- Product workspace checks: failed; job `product-workspaces`, step `Check 2M main-game target and 20K separate mini-game target`.
- Native app validation: failed; `expo-check`, step `Validate CASHUP Games catalog`; Android release job skipped as dependent on expo-check.
- Cross-platform checks: web/PWA job failed at `Validate game catalog`; downstream steps in that job were skipped. Other PostgreSQL jobs were still running at the captured time.
After the correction, branch head became `207014b9eedca82644925571601ac1458a72d52a`. New workflow runs were observed:
- dependency security verification run `51633791414`: in progress at the time of the query;
- cross-platform checks `51633791320`: pending;
- product workspace checks `51633791275`: in progress;
- native app validation `51633791263`: in progress.
No success is claimed until these exact-head runs complete and their relevant jobs/steps pass. CI run links: `https://github.com/giuseppe85ch-hue/cashup/actions/runs/51633791320`, `https://github.com/giuseppe85ch-hue/cashup/actions/runs/51633791275`, `https://github.com/giuseppe85ch-hue/cashup/actions/runs/51633791263`, `https://github.com/giuseppe85ch-hue/cashup/actions/runs/51633791414`.

## H.6 Source hashes for the game evidence reviewed
- `games/PLAYABLE_GAMES.md`: `d86e0d8fb01de50a622c7e908df6af610a70da8d`
- `games/FACTORY.md`: `d09a285444209016e703bbe74fa9e87e2cc83741`
- `games/mini-games/README.md`: `22aa65cc021a06fc9c07a1931a88283ef55d16a9`
- `games/catalog-policy.json`: `e8c6e2d8cced4737b92971c3f3fffbca4aa79b20`
- `games/catalog-index.json` before aligned update: `f3baf42d7e7a072da5591107266d3fcb3fbc2f78`
- `games/mini-games/catalog.json` before aligned update: `b559cb89637f195ddfdf68fd0d4ea92ef4313c0a`
- `scripts/validate-games.mjs`: `0624c4e67aa8a8083dd8be4d28594fab3059f70a`
- `scripts/validate-game-catalog-policy.cjs` before aligned update: `3e06e50d1c4555b19ad5e0f32190d45d252f20d7`
- `scripts/test-game-taxonomy-expansion.cjs` before aligned update: `017e101fe748e69370d1f6f42ad139711363c158`
- `games/machines-mobility-catalog.json`: `fa3ca374798acc7a13c79f42b61b8c5200bca990`; 16 divisions, 326 concepts, all backlog/not implemented.
- `games/electric-motors-mobility-catalog.json`: `cf87a0fc13fe56708e94f76e6d37c223b230448f`; 24 domains, 120 concepts.

## H.7 Historical decision records and explicit unresolved recovery register
The following source files were fetched and reviewed:
- `docs/REGISTRO_STORICO_DECISIONI_CASHUP_2026-12-15.md` — `e6615932f82e23a20892275ef21392e04011061e`; append-only decisions, founder economics, internal game ownership, no-spend rules and correction method.
- `docs/REGISTRO_LACUNE_E_RICONCILIAZIONE_CASHUP_2026-12-15.md` — `9a15a1baacf607e94164d883b65508c19e424e1a`; records required source/chat recovery, full docs inventory, games reconciliation, 56+44 opportunity reconciliation, partner/email evidence and exact PR/CI/deploy status.
- `docs/RICOSTRUZIONE_STORICA_DETTAGLIATA_CASHUP_2026-12-15.md` — `79f3bd37a9c772708dcf5db21135d3f52723251f`; detailed chronology from 17 Nov through 15 Dec and a still-open lacuna section.
- `docs/CASHUP_FULL_PROJECT_AUDIT_2026-12-09.md` — `925ab5ebfd257deafb2feb239c288b7dcb33a521`; historical main-branch audit, including explicit limits (no independent penetration test, no all-device physical QA, no legal/fiscal review, no load test and no real provider account validation).

These records explicitly prohibit declaring archive completion while their listed gaps remain unresolved. The current recovery must therefore continue by inventorying and reconciling all 177 docs, the remaining 136 data/config files, code/tests/migrations/workflows, every relevant historical conversation/library source and external connected evidence. Do not equate branch documentation with a finished, deployed, secure or commercially operational ecosystem.

## H.8 Next gates
1. Observe all exact-head GitHub Actions runs after the policy correction; diagnose and fix any remaining failing checks on the integration branch.
2. Run/verify all 19 main catalogue shard validation, uniqueness and range checks plus all ten mini-game shard checks; distinguish concept records from playable implementation evidence.
3. Review all 177 documentation paths, starting with the remaining historical registers, completion/release plans, security/privacy, Supabase live audits, module registries, opportunity catalogues and partner evidence.
4. Review the remaining JSON/YAML/configuration and code/test files, building a source-to-requirement-to-test-to-database-to-release traceability register.
5. Recover every accessible conversation/library source from 17 Nov through 24 Dec; record unavailable/unindexed sources explicitly rather than claiming universal recovery.
6. Reconcile all historical decisions and superseded targets in append-only form.
7. Refresh PR, branch, CI, deployment, Supabase, partner/email and provider status immediately before any completion statement.


# APPENDIX I — Historical Library artefacts, early prototypes, Android packages and refreshed live Supabase evidence (24 December 2026)

## I.1 Library inventory
A recursive Library listing, sorted by original creation time, returned 102 files across the visible Library. File-type inventory: 15 ZIP archives, 7 HTML files, 2 XLSX workbooks, 2 PDFs, 36 JPG files, 3 TXT files, 1 JSON file, 32 PNG files and 4 APK files. The archive list is metadata inventory; not every image was visually inspected and the unrelated INPS PDF is deliberately excluded from CASHUP project scope.
The relevant source artefacts begin on 17 November 2026 and include the first web prototype, successive web snapshots, mobile scaffolds, backend starter, Android wrappers, Android source, debug APKs, economic workbook, initial start package, global launch package, branding and sector visuals, and the 19 November technical status sheet. Duplicate uploads were identified by byte-level SHA-256 comparison, not filename alone.

## I.2 Duplicate and distinct ZIP evidence
Fifteen ZIP uploads resolve to nine distinct byte-level archives:
- `CASHUP_web_prototype.zip` and `CASHUP_web_prototype(1).zip` — exact duplicate SHA-256 `8f6d2c354f6213264b81e4a401e66a8293c1ee868068b4424062daeaf31a6174`.
- `CASHUP_v2_prototipo.zip` and `CASHUP_v2_prototipo(1).zip` — exact duplicate SHA-256 `6f30a401e5dffeb54c1442ea9df6a14720ff1021783ab6431de21a58c6fdb4f3`.
- `CASHUP_mobile_v1.zip` and `CASHUP_mobile_v1(1).zip` — exact duplicate SHA-256 `a8d42b980d0788a909266f05be586860f12944f28a94d46aecaaf8881d1877ce`.
- `CASHUP_backend_starter.zip` and `CASHUP_backend_starter(1).zip` — exact duplicate SHA-256 `395defb59380ce4c78b29310a56fcf7406fb66193813c8ec004aee4ba702762c`.
- `CASHUP_mobile_supabase_v2.zip` and `CASHUP_mobile_supabase_v2(1).zip` — exact duplicate SHA-256 `7081fa8e4951d8191d377213364d91b04d4288aa2e487ce199d85f9706499581`.
- `CASHUP_piano_lancio_globale.zip` and `CASHUP_piano_lancio_globale(1).zip` — exact duplicate SHA-256 `72ff8d2bcfda37894244f4ee5425b9989db8085c0f38c17fb47078f0f559c5b2`.
Distinct archives:
- `CASHUP_pacchetto_completo_avvio.zip` — SHA-256 `f930738e7c7263c05df685b7a1843db1cc697165a6c686dd3d3b03bdb1752cab`; initial roadmap, product decisions and starter schema.
- `CASHUP_Android_Source.zip` — SHA-256 `4f94f73bd8d63eff547cf2e6dcb3f93db4f6a6bd583f03bd800ea0f9a4720de7`; Expo Android source and CI build workflow.
- `CASHUP_Android_Project.zip` — SHA-256 `c1bf308e230b5b47a186483d8abda39825473ee73fcfb79d8cfb18f6eaebae86`; native Android WebView wrapper and debug APK workflow.

## I.3 Chronology and functional boundaries from original web/mobile packages
1. The first web prototype is a responsive front-end dashboard with Home, STEPS, shops, rewards, referrals, wallet and profile; it explicitly uses demo points and simulated steps. Its README states that login, database, HealthKit/Health Connect, affiliate programmes and real payments were not present.
2. Web V2 adds the daily 100-point demonstration cap and a demo conversion rule of 1,000 steps = 10 points, while still declaring sensors, authentication, backend, partners, payment and redeemable rewards inactive.
3. The first mobile V1 is an Expo/React Native front-end with Home, Steps, Shops, Rewards and Profile; steps and points are simulated. Its README says it is source code, not a compiled installable app, and requires native health integration, server-side points, deduplication and anti-tamper controls.
4. The first Supabase mobile V2 scaffold includes email/password auth, profile read, ledger display and a placeholder steps adapter that always returns `steps: null`. It disables persistent sessions for simplicity and requires SecureStore before release. It explicitly says no real health integration, affiliate partnership, payment or cash reward is active.
5. The mobile V2 ledger query expects `points_delta` and `reason`, while the accompanying backend starter schema defines `points`, `entry_type` and `description`. The client/schema contract therefore did not match in this early scaffold. The live project later uses `points` and `reason`; this still does not make the old client query correct.
6. The backend starter SQL is a proposed initial schema, not a live database backup or current migration. It describes server-only financial writes, RLS read policies, paid-only reward budget funding, daily step cap and atomic redemption requirements.
7. The early global launch pack recommends a Global-ready/country-by-country activation strategy, initially suggesting Italy as a pilot; this is preserved as an early risk-control proposal, not a replacement for the founder's later worldwide ecosystem ambition. It also explicitly says the package is planning, not a published app or active payment/partner system.
8. The Android Project ZIP is a native WebView wrapper around the then-live website URL; it does not implement native steps, push notifications or offline rewards.

## I.4 Economic workbook audit
The two uploaded `CASHUP_piano_economico.xlsx` copies are byte-identical (SHA-256 `0426865dee6da623306794a1a8e66fe48d646a732dafb639327c6ed480b06e49`). They contain three sheets: `Simulazione`, `Scenari`, `Assunzioni`.
The workbook inputs are explicitly hypotheses: 10,000 monthly active users, €0.50 average monthly revenue per user, 40% of revenue reserved as maximum prize budget, €500 operating costs, €300 marketing and €100 other costs. Scenario rows also label assumptions as hypotheses, not actual market data.
The formula references in the `Simulazione` sheet are offset by one row relative to the labels (e.g. gross revenue formula uses the header row and user count rather than user count × ARPU; later prize/cost/result formulas likewise reference adjacent wrong rows). The workbook therefore must not be used as a valid financial model without formula repair and independent reconciliation. The original workbook is preserved unchanged; this finding is an audit note, not a modification to the file.
The early global launch model separately mentions an ambitious €25,000 net personal monthly objective, explicitly not guaranteed and not equivalent to revenue. Treat it as a historical aspiration, not a forecast or verified financial target.

## I.5 APK inventory and technical meaning
Four APK artefacts are present in the Library. `app-debug.apk` and `cashup-steps-debug.apk` are byte-identical (114,830,433 bytes; SHA-256 `6ec0c85afa808abf82782f6b9a769d7a978df531881bb592958153332bd02d99`). `CASHUP-Android-debug.apk` is a distinct 115,749,006-byte debug build (SHA-256 `63666cdb15b04ec3b2d92d6ba6a486635a884d031815e2a1777f32491a9c51d5`). `app-debug(1).apk` is a distinct 117,023,151-byte debug build (SHA-256 `9081fdcbb35b9c3576a9d54d0403a0e5c5bb8bba34ebe0bd3c858f70309afb2c`) and contains `assets/index.android.bundle`.
The last bundle includes a WebView bridge to `https://cashup-859.pages.dev/`, a Health Connect step-count query and daily notification scheduling/cancellation bridge. This is stronger evidence than the earlier placeholder mobile scaffold that a native bridge was bundled into that particular debug APK. It is not proof of store release, final production certification, iOS parity, end-to-end anti-fraud, or that the current live website consumes the bridge correctly. The APKs remain debug artefacts, not production release evidence.

## I.6 19 November technical-status sheet versus current live project
The archived `CASHUP_scheda_stato_tecnico_2026-11-19.txt` describes the project at that date as ACTIVE_HEALTHY on Supabase Free, PostgreSQL 17.12, with 550 planned agent profiles/specs, RLS and FORCE RLS on the listed tables, no installed Edge Functions, no registered TOTP MFA factor, autonomy disabled, emergency stop enabled, €0 automated spend and no complete database dump. It explicitly labels the app a prototype and steps/rewards/payments as inactive.
Those facts are date-specific. A read-only live Supabase audit on 24 December now shows a later state:
- Project remains ACTIVE_HEALTHY, region `eu-west-1`, PostgreSQL 17.12.
- 20 public application tables plus private `brain_agent_specs`; 16 public tables have RLS and FORCE RLS, while four have RLS enabled but FORCE RLS disabled: `cashup_ad_reward_events`, `cashup_engagement_daily`, `cashup_mission_verifications`, `cashup_notification_preferences`. The private agent-spec table has RLS + FORCE RLS.
- 550 BRAIN agents all have status `planned`; 263 have `read_only` permission and 287 `approval_required`. One founder record is active. Current settings: `autonomy_enabled=false`, `emergency_stop=true`, `max_automated_spend_eur=0`, and human approval required for financial and high-risk actions.
- 16 live database migrations are registered.
- Four Edge Functions are ACTIVE: `cashup-ad-reward-verify`, `cashup-brain-free-planner`, `cashup-brain-ai-review`, `cashup-brain-status`. This supersedes the 19 Nov statement that no Edge Functions were installed, but does not mean all services are commercially active.
- The free planner is a dry-run/read-only rules planner requiring authenticated founder access and AAL2 MFA; it reports no database changes, no external calls and €0 spend.
- The AI review function is consult-only, with no tools or database writes, and contains a Cloudflare model call behind the `CASHUP_BRAIN_AI_ENABLED=true` environment gate. The environment value and provider billing configuration were not read; do not assume the external model is active or inactive.
- The BRAIN status function is read-only and requires founder/AAL2 access.
- The ad-reward verification function has `verify_jwt=false` and verifies an HMAC signature before inserting a verified event; a separate authenticated SECURITY DEFINER claim function awards points once. The deployed Edge Function source currently signs a canonical event without a timestamp freshness window. This does not match the later branch documentation that describes a 300-second timestamp check. The deployed function therefore needs code/version reconciliation and a signed provider sandbox replay test before activation. No provider activation is established by its presence.
- Current Supabase issue report includes leaked-password protection disabled; three authenticated-callable SECURITY DEFINER functions (`cashup_claim_verified_ad_reward`, `cashup_claim_verified_mission`, `cashup_record_app_visit`); and 13 unused-index notices. These are recorded for review, not automatically changed.
- The three SECURITY DEFINER functions inspected have fixed `search_path` settings and explicit `auth.uid()` ownership checks; the reward/mission functions lock a verified unclaimed row before ledger insert and mark it claimed. Their authenticated execution remains a linter warning requiring intentional access review, not an automatic proof of vulnerability.
- The visit function caps daily visits at three with a 30-minute spacing rule and explicitly awards zero points for app opens.

## I.7 Supabase audit method and boundaries
The 24 December refresh used read-only project, table, migration, Edge Function, issue/advisor metadata and SELECT/catalogue queries. No SQL DDL, migration, RLS change, Auth change, Edge Function deployment, secret read, account deletion, data mutation, provider activation or spend was performed. The current refresh does not establish a full backup/restore test or independently verify the user's current MFA factor state; the functions' AAL2 enforcement is source evidence, not proof of factor enrollment for every account.

## I.8 Remaining Library and cross-source checks
1. Visually classify the 68 image files (36 JPG + 32 PNG) and map each relevant image to branding, UI, product or unrelated content; do not assume filenames establish content.
2. Compare all seven HTML snapshots by exact content hash and record every functional delta; some are repeated snapshots.
3. Inspect the remaining TXT/JSON artefacts and verify the four APKs' signing/package metadata and their source/build correspondence where possible.
4. Preserve duplicate archive uploads as provenance records, but do not count them as separate product versions.
5. Reconcile all Library snapshots with GitHub commits, the live site and current native build evidence.
6. Investigate the deployed ad reward HMAC timestamp mismatch, the three SECURITY DEFINER linter warnings and four non-FORCE-RLS tables through reviewed changes and tests; no live changes are authorized by this audit.
7. Verify current MFA factor enrollment through an authorized Auth-level read path if available; the SQL/table tools used here do not expose that state.


# APPENDIX J — Conversation-source recovery, dated user approvals, historical PRs and verified Android release artifact (24 December 2026)

## J.1 17 November — original product and cost constraints
Conversation retrieval confirms the initial user instruction on 17 November 2026 at 20:19:59Z: CASHUP should remain at zero cost, with no subscriptions, trials that convert to paid, cards or mandatory payments; the user said they did not want to pay even in the future. This is preserved as the original constraint, not silently rewritten. Later budgeting and business-formation discussions must be recorded as dated changes/qualifications and reconciled by scope (cost to use the app vs cost to form/operate the company); do not infer that either statement cancels the other without explicit source evidence.
At 14:29Z the first CASHUP Web Prototype was created as a navigable ZIP/HTML demo with dashboard/wallet, simulated steps, shops/offers, rewards, referrals and profile. At 21:06Z the user had a public GitHub repository `giuseppe85ch-hue/cashup` with README and `index(2).html`; the historical conversation reports zero stars/forks/watchers/releases/packages and one collaborator. The prototype was a front-end demonstration, not a live payments, health-data, partner or reward service.

## J.2 20 November — product portfolio and motor/gaming scope
Conversation retrieval confirms the user's 20 November 2026 01:39:53Z requirement for a 26-product/app roadmap, with each product potentially available on Web, Android and iOS, sharing infrastructure to control costs. This was a portfolio plan, not 26 delivered products.
At 01:53:39Z the user asked for immediate motor-game/ecosystem scope beyond drag racing: cars, motorcycles, offshore boats and sailing; circuits, mountain/road racing, rally, international competitions, career, tournaments, live/friends challenges, restoration and tuning. The assistant proposed labels such as CASHUP MOTOR, MOTOR CLASSIC, RALLY, 4X4, MOTO GP, MOTOCROSS, ENDURO, OFFSHORE and SAILING; those labels are proposals unless separately approved. The conversation explicitly distinguished four mini-games then existing from the much larger motor-game ambition, and recorded that 3D assets, physics, licenses, multiplayer, server work and testing were still required.

## J.3 22 November — design direction and explicit feature approvals
At 16:36:40Z on 22 November the user approved logo direction D as elegant, technological and premium. The assistant's subsequent concept used a C with gold arrow, uppercase CASHUP, emerald/green-night/white/gold and slogan `IL MOVIMENTO PREMIA`; the visual direction was approved, but the exact mark remained a design iteration until final brand sign-off.
At 14:54:05Z the user explicitly approved and instructed proceeding with CLUB, PRICE, MISSIONS, SOCIAL, AI ASSISTANT, VIP and CASHUP BRAIN. The contemporaneous definitions were: CLUB membership/loyalty card and offers; PRICE comparison/alerts/affiliate links; MISSIONS sponsored activities; SOCIAL community/rankings/challenges; AI ASSISTANT discovery of offers/purchases/services; VIP premium subscription; BRAIN ecosystem coordination. These are approved scope items, not evidence that the services were implemented or launched.
At 14:58:40Z the user asked to integrate song search like Shazam and further profitable ideas. Preserve this as a user request/requirement to explore; the conversation retrieval did not find an equally explicit approval of the assistant's separate CASHUP MUSIC proposal. Music identification, licensed playback and music-rights obligations must therefore be distinguished from an approved implementation.
At 15:57:59Z the user reported the installed APK on the Xiaomi displayed `Unable to load script… index.android.bundle`. This was a concrete historical mobile build defect, not evidence that the later release was tested on the same physical phone.

## J.4 23 November — launch game approval
At 00:32:52Z on 23 November the user said to complete the rest of the whole ecosystem. At 00:36:24Z the user accepted the proposal to launch with 20 genuinely functioning games. This is an early dated launch threshold; later game-count requirements superseded it and remain in the history. The assistant's same-day proposal also grouped STEPS (100 points/day), GAMES, MARKET/DEALS, REWARDS/WALLET, CONNECT and BRAIN, with LUXURY, LIVE, MOTOR, TRAVEL, STUDIO and AI described as future developments in that proposal. Preserve the difference between the user's approval of 20 working games and the assistant's proposed sequencing of verticals.

## J.5 14 December — daily-use product expansion
At 15:04:26Z on 14 December the user approved the direction of daily-use products for broad audiences and asked for 360-degree profitable opportunities. At 15:05:31Z and 15:06:09Z the user approved a global product catalogue, separable products with their own brand/site/app/commercial model while CASHUP retains the IP, internal development, no costs/services/investments without approval, and no inventory before validation. The first assistant-produced product catalogue commit was `1a8827ed6d7a0afaec84e6eadb156f715c993cf5`; PR #28 was updated but not integrated. These approvals authorize product exploration/design, not inventory purchase or external development spend.

## J.6 20 December — historical game-count snapshot
A 20 December assistant status snapshot recorded 20,000 game concepts, a 2,000,000 target, 20,000 mini-game concepts, 100/600 categories, ten arcade prototypes, 1,000 complete games required, and 550 planned agent profiles. It also stated Android/iOS incomplete, Huawei still to verify, payments/rewards not ready, and PR #28 draft/unmerged. These are historical snapshot values, not the latest target policy: Appendix H records the later policy of 25M main-game portfolio, 20M complete launch gate and 6.5M separate mini-games. The ten-prototype count is also historical and is superseded by later source registers reporting 16 arcade prototypes; the 15-vs-16 discrepancy remains recorded for reconciliation.

## J.7 23 December — user prohibition on incomplete APK testing and historical branch checks
At 23:46:40Z the user said not to restart from zero and to complete everything remaining. At 23:48:08Z the user explicitly said they would not install test or incomplete APKs, only a complete, verified and definitive package. This remains a hard release/communication constraint: do not ask the user to install a debug, preview or incomplete APK.
The historical branch `feature/cashup-200k-games-200-launch` reached commit `88f65e06988d605034080e9d9ef9416afc43528a` after `ff7cf8ec5ef2b6d605b0b3c9a87466fef7ef1b7d` (`Record current native validation and step-counter release gates`, 23 Dec 23:29:44Z). PR #28 is currently confirmed OPEN, DRAFT, UNMERGED and NOT mergeable; base `main`; head `88f65e06988d605034080e9d9ef9416afc43528a`; 434 changed files, +315,345/-1,564. Do not equate its historical green CI with a merge or production release.
For commit `ff7cf8ec5ef2b6d605b0b3c9a87466fef7ef1b7d`, GitHub Actions run `51463869135` (`CASHUP native app validation`) and `51463869115` (`CASHUP cross-platform checks`) both completed successfully. The native run's `expo-check` job passed catalogue validation, native-step diagnostics/anti-double-counting, Expo dependency compatibility and Expo Doctor. Its `android-release` job successfully generated a release APK, verified the embedded JS bundle, installed and launched the APK on a GitHub-hosted Android emulator.
The exact run artifact `cashup-android-release` (artifact ID `17719156143`) was downloaded for offline inspection only. Its ZIP is 27,436,699 bytes; the contained `app-release.apk` is 60,159,908 bytes with SHA-256 `09462c9e0146a11abebedf603e2a51f203d5a0126713b42a0da2829c2c918d78`, matching the hash recorded in the historical conversation. The APK embeds `assets/index.android.bundle`, Health Connect client metadata, the native step bridge and notification bridge; no service-role key string was found in the embedded bundle. The workflow explicitly targets the matching PR preview URL `https://feature-cashup-200k-games-20.cashup-859.pages.dev/`, not the production URL. Therefore this is a successful preview-branch Android release/emulator smoke test, not a definitive production APK, physical Xiaomi test, iOS build, store submission or complete CASHUP release. It must not be presented to the user as the final installable package.

## J.8 Current PR and branch reconciliation at 24 December 2026
A live GitHub API read after the latest Appendix I write confirms:
- PR #32: OPEN, DRAFT, UNMERGED, mergeable=true; base `main`; head `bf5946ec6cbc810351eda6cd798f8b90f714b2dc`; branch `integration/cashup-main-sync-2026-12-24`; 538 changed files, +323,874/-1,605; updated 17:31:23Z.
- PR #28: OPEN, DRAFT, UNMERGED, mergeable=false; base `main`; head `88f65e06988d605034080e9d9ef9416afc43528a`; branch `feature/cashup-200k-games-200-launch`; 434 changed files, +315,345/-1,564.
Neither PR is merged. No merge, production deployment, live migration or partner activation occurred in this recovery tranche.

## J.9 Scope and chronology reconciliation rules
1. The 17 Nov zero-cost user instruction and later company-formation/operating budget discussions are preserved as dated evidence; resolve by distinguishing consumer cost, project operating spend and legal formation costs rather than silently deleting one.
2. The 20 Nov 26-product roadmap is a planned portfolio, not 26 built apps.
3. The 22 Nov CLUB/PRICE/MISSIONS/SOCIAL/AI ASSISTANT/VIP/BRAIN approvals are scope approvals, not release evidence.
4. The Shazam-like Music ID request is recorded separately from an explicit approval of a full licensed music product.
5. The 23 Nov 20-game launch approval and 20 Dec 2M target are superseded by later numerical policy; retain them in the dated decision log.
6. The 23 Dec emulator-tested preview APK is not the final product and must not be offered as a definitive installable package.
7. PR #28 and PR #32 are separate open drafts with different branches and changed-file counts; do not combine their totals or merge states.
8. User approval to complete the ecosystem does not authorize spend, contracts, account upgrades, live migrations, production deploys, cash rewards or external provider activation without the relevant specific approval.


# APPENDIX K — Security/continuity, step-counter source audit and game-factory policy reconciliation (24 December 2026)

## K.1 Security, privacy and continuity source review
- `docs/CASHUP-SECURITY-PRIVACY-CONTINUITY-2026-12-22.md` — SHA `59f8c2b06373b01d4466db9cc2625464e439e8df`. It distinguishes checklists from implemented controls; requires named accounts/MFA, per-table RLS and authorization review, rate limits, signed webhooks, idempotency, separate test/production credentials, approved migrations/Edge Functions, verified encrypted backups, restore/rollback, incident response, data minimization and agent governance. The included security-continuity desk is a local manual register, not IAM, SIEM, backup or legal certification.
- `docs/PRIVACY_DATA_INVENTORY.md` — SHA `185b4b4597e234fde9fdb1a264626419baf01491`. It maps steps/health data, points ledger, game progress, local notifications and external services; identifies missing public privacy notice inputs, legal basis/consent, retention, deletion, RLS/function review and no cash reward activation before anti-fraud/value flows are verified.
These are control requirements and internal working material, not proof that all controls or a publishable privacy notice are complete.

## K.2 Independent step-counter recovery plan and historical implementation
- `docs/CASHUP-RECOVERY-AND-INDEPENDENT-STEP-COUNTER-PLAN-2026-12-14.md` — SHA `40f6c2ce348b253952f988d30fdeeea02f21a4f0`.
- `docs/ADDENDUM_STATO_TECNICO_GIOCHI_BRAIN_STEPS_2026-12-15.md` — SHA `98bf9cc06718db8c607920cfa86ec7ff0cf9d7d5`.
The plans explicitly say STEPS must not block other CASHUP modules, but until physical accuracy/anti-fraud tests pass it must be visibly unverified and must not generate redeemable points. Health Connect/HealthKit aggregated totals may include overlapping origins and must not be summed. The proposed Android primary is a single hardware `Sensor.TYPE_STEP_COUNTER`; `TYPE_STEP_DETECTOR` and accelerometer are diagnostic only. iOS remains HealthKit with per-source diagnostic grouping; source-group sums are not added to the daily aggregate.
The current integration-branch code was read:
- `App.js` SHA `5916cf96248661074b9c3e1063b21f92bd57497c`: Android requests `ACTIVITY_RECOGNITION` and, on Android 13+, notification permission; requires the native module; reads the hardware counter; starts the foreground service through the module; returns the single hardware total. iOS requests HealthKit read permission and queries the daily aggregate. The Android branch does not fall back to Health Connect in the current `readTodaySteps` implementation, despite an old error string mentioning Health Connect; do not describe Health Connect as the active Android fallback.
- `plugins/withCashupStepCounter.js` SHA `ea35423973656a18beb7463513f3e42e5387caed`: adds activity recognition, foreground-service, health service and notification permissions, registers the non-exported health foreground service and copies the native Kotlin files.
- `plugins/native/CashupStepCounterModule.kt` SHA `d036d1a1cca2835e036f3b8d185447e6e0f63758`: exposes hardware counter values and diagnostics, checks permission and sensor availability, and starts the foreground service.
- `plugins/native/CashupStepCounterService.kt` SHA `502f60439a2b14a23e3bbfa25d5aa27dd406586d`: registers STEP_COUNTER as the only value source, STEP_DETECTOR/accelerometer for diagnostics, persists daily totals, exposes a persistent notification and stop action, and applies a plausibility bound of roughly 4 steps/second plus 30 steps per interval. A delta above that bound is discarded while the raw baseline advances; this conservative filter still does not prove that smaller false positives (including arm movement) are removed.
- `scripts/test-native-step-diagnostics.cjs` SHA `ec2aad7bf0947ed0c1b1c7599259b4b3ca5a8cff`: static assertions cover the single-source/non-double-counting contract, diagnostic fields and iOS per-source grouping. The CI run on 23 Dec passed this test, but static tests and an emulator without the user's physical sensor do not prove step-count accuracy on the Poco M7 4G.
The physical-device matrix remains mandatory: stationary baseline; arm movement while lying down; real measured walk; pocket/hand placement; running/stairs; foreground/background; process termination; battery saver; reboot; day/timezone boundary; permission revoke/restore; comparison with a trusted reference. No result from this matrix is claimed in this audit.

## K.3 Game policy, internal factory and Arcadify source reconciliation
- `docs/CASHUP-200K-GAMES-AND-200-LAUNCH-PLAN.md` — SHA `435d6ad63aef724840bacf922a7325d4487e3b11`. Despite its historical filename, its body now specifies 25M complete main games, at least 20M QA-ready at launch and 6.5M separate complete mini-games. It says concepts, reskins, generated records and prototypes do not count; only `ready`/`published` with QA evidence count. It also contains a section for a 1,000-game production batch and an older two-million-scale section; the relation between that first batch and the newer 20M launch gate must remain explicit rather than conflated.
- `docs/CASHUP-GAMES-ROADMAP.md` — SHA `95bc4679e607dd61820557d3aee5fa622aa21150`. States 20,000 indexed main concepts, 16 playable prototypes, 20,000 mini-game concepts, zero verified playable mini-games; explicitly retires the old 2M target and 1,000-game launch threshold in favour of 20M complete games and 6.5M mini-games.
- `docs/CASHUP-INTERNAL-GAME-FACTORY-ROADMAP.md` — SHA `3790818d320cb508a98bf690970ed855e9744089`. Reaffirms internal design/programming/testing/maintenance and no paid studios/freelancers/creator production; no asset pack, service, recurring contract or spend without founder approval. A game only counts when installable/executable, playable end-to-end, saved as specified, tested and approved.
- `docs/CASHUP-GLOBAL-GAME-INTELLIGENCE-AND-EXPANDING-CATALOG-2026-12-22.md` — SHA `f90b8b1848b0712cbd03ee710040ff8183594dfb`. Records a founder-approved open-ended catalogue ambition beyond 25M with no fixed upper cap, permanent internal Game Intelligence & Innovation function, worldwide competitive research and original CASHUP IP. It prohibits copying proprietary source, artwork, characters, music, dialogue, maps, branding, protected assets, confidential information or trade secrets. This expands the strategic ambition beyond the 25M base threshold; it does not lower the 20M/6.5M launch gates.
- `docs/ARCADIFY_CASHUP_GAP_REGISTER_2026-12-24.md` — SHA `95e699a30e22e335533bfb4c729550a0fd93de0d`. Confirms 20,000 concepts, 16 prototypes, no production-ready title, no live global tournaments, and no external distributor accounts/SDK/API/licence. Game progress, rankings and monetization remain gated by backend, anti-abuse, privacy, QA and explicit provider approval.

## K.4 PR reconciliation and release-gate evidence
- `docs/CASHUP-PR-RECONCILIATION-2026-12-24.md` — SHA `e8f28adc69d56fb3b9f60f3cf115c828c29ca99d`. It records 433/434 PR #28 changed paths overlapping PR #32, with the remaining monetization JSON already present and semantically equivalent (120 records). It preserves unique PR #8 privacy inventory, PR #10 historical partner/playbook sources, and rejects copying old workflows or wallet/step implementations that would overwrite newer native/RPC paths. It confirms no merge/close/deploy/provider activation.
The same reconciliation records that the current integration branch uses server-authoritative `cashup_save_game_progress` rather than direct client upserts, and that wallet remains demonstrative. The exact branch and commit must still be checked for each claim; a static diff does not prove runtime correctness.

## K.5 CI and release interpretation
The 23 Dec run for `ff7cf8ec5ef2b6d605b0b3c9a87466fef7ef1b7d` passed native catalogue validation, native step static tests, Expo dependency check, Expo Doctor, Android release build, bundle embedding, and Android emulator install/launch. The APK used a PR preview URL. It is valid evidence of a successful preview build/emulator smoke test at that commit, not a physical-device step-accuracy test, production deployment, iOS signed archive, store submission or complete launch.
On the later corrected catalogue head `207014b9eedca82644925571601ac1458a72d52a`, the product-workspace workflow passed and the native `expo-check` job passed, but the Android release and cross-platform jobs were cancelled before a full exact-head release validation. Subsequent commits to the dossier/archive and workflow comments do not convert the earlier results into CI evidence for every latest file. Fresh exact-head checks must be observed before any current release certification.

## K.6 Remaining specific gates from these sources
1. Physical Xiaomi/Poco step-counter test matrix and false-positive closure.
2. Current exact-head CI for cross-platform and Android release after all code changes; exact commit/run references.
3. Reconcile 1,000-game production batch wording against 20M complete-game launch gate and open-ended >25M strategic ambition.
4. Verify 20M main and 6.5M mini-game build manifests, per-title QA, licensing/IP and device evidence; current 20K concept manifests do not meet them.
5. Verify the live ad reward HMAC timestamp/replay discrepancy and provider sandbox end-to-end; no provider is active merely because an Edge Function exists.
6. Close privacy inventory, account deletion, backup/restore, RLS/FORCE RLS exceptions, security-definer review, leaked-password protection and release incident/rollback controls.


# APPENDIX L — Financial, commerce, pricing, service-cost and legal activation evidence (24 December 2026)

## L.1 Financial operations readiness
Source `docs/CASHUP-FINANCIAL-OPERATIONS-READINESS.md` — SHA `8ec360930707ee4c91c2e70cf2ddb32681767558`.
The branch contains financial-ledger and commerce SQL foundations: payment intents, wallet-account records, partner-funding records, orders, stock reservations, returns/refund records and seller settlement calculations. They are branch implementation artefacts, not live production finance. Wallet accounts are disabled by default and are not stored-value accounts. Provider events and partner funding are server-only; owner-scoped reads are designed for selected records.
The order/quote workflow validates quotes, creates unpaid orders, reserves stock atomically, supports idempotency, calculates seller settlements, holds returns and builds refund requests. It does not initiate a payment, send a provider refund or transfer seller funds. A quote is not an order; an unpaid order is not revenue; a payment intent is not a successful payment; an approved commission is not paid; a settlement calculation is not a payout; a refund request is not a completed provider refund.

## L.2 Financial and commerce reconciliation gaps
Source `docs/CASHUP-FINANCIAL-COMMERCE-RECONCILIATION.md` — SHA `2a8bb45d4db1c02d55fd3b618cd8a2a14e8fbb27`.
The provider-event table design does not yet link provider events to a payment intent/order with normalized amount and currency. Refund records do not yet have verified linkage to provider refund events; seller payout references do not prove bank transfer. Affiliate, publisher and campaign records are localStorage declarations, not bank-verified receipts or ad-delivery proof. The static test `npm run test:financial-commerce-reconciliation` checks repository contracts and stated boundaries; it is not a PostgreSQL integration test or a live accounting audit.
Required order before any real-money launch: select a provider and sandbox, link event→payment intent→order, post ledger atomically for payment/refund/funding/reversal, import bank/provider statements with provenance/checksum/review, test duplicates/orphan events/mismatches/refunds/settlement/RLS, and obtain explicit legal/provider/production approval. No provider, production credential, payout account, customer funds, cashback liability or seller payout is active.

## L.3 Revenue & Settlement workspace
Source `docs/CASHUP-REVENUE-SETTLEMENT-RECONCILIATION.md` — SHA `8af64758bdbf81f81e74daa0aca64a8165d0cc68`.
The page is a read-only consolidated view of browser-local affiliate, publisher-revenue and sponsored-placement registers. `approved`, `settlement_recorded`, `documented` and `reconciled` are local operator statuses, not proof of bank receipt or provider settlement. Campaign budget is not CASHUP revenue; publisher gross/cost declarations and approved affiliate commissions are not cash received. The workspace performs no VAT/tax, FX, bank reconciliation, invoicing or statutory accounting, and activates no billing, ad serving, tracking, transfers, contracts or providers.

## L.4 Pricing and founder allocation planner
Source `docs/CASHUP-PRICING-UNIT-ECONOMICS.md` — SHA `bc6c85d84e8508f888ecda5fd546faddabb1ffd1`.
The pricing tool is a browser-local calculator based on manually entered estimates for cost, payment fees, partner percentages, refunds, illustrative VAT, volume and fixed costs. It is not connected to payment, tax, invoice, bank, affiliate, ad or subscription providers and does not provide statutory VAT or accounting advice. Its founder distribution planner applies 30% founder compensation, 25% development/reinvestment, 20% company reserve, 15% marketing/acquisition and 10% innovation/technology only to a distributable amount already determined after costs, taxes and mandatory reserves; it does not decide legal distributability.

## L.5 Service cost and billing evidence
Source `docs/CASHUP-SERVICE-COST-AND-BILLING-AUDIT-2026-12-22.md` — SHA `6cc32d35260ae040cf5839e4b0a5dcdeb749418a`.
The register collects public service-plan/pricing references and defines a procedure to verify actual invoices, paid credits, pending charges and recurring commitments. Public pricing pages do not prove CASHUP's actual billing state. This review did not read private invoices or payment cards, change plans, add payment methods, purchase credits, or upgrade accounts. Actual billed amounts remain to be verified from authorized account invoices/statements, not inferred from list prices.

## L.6 360-degree launch audit
Source `docs/CASHUP-360-AUDIT-AND-LAUNCH-GATES-2026-12-14.md` — SHA `f17b7fd1b169cf4d175e924ce3dbf9927197d721`.
The audit classified STEPS/anti-fraud, rewards/wallet, privacy/account deletion, iOS/Android physical-device QA, and provider/webhook validation as pre-launch blockers. It states the 14 Dec branch build had Web/PWA and Expo checks passing but Android release cancelled during SDK setup and iOS queued; later 23 Dec run results differ and are recorded by exact commit/run in Appendix J. The audit also records that leaked-password protection was unavailable on the Free plan at that time; no plan upgrade was performed.
The audit explicitly says the repository lacked a public privacy policy, terms, support contact and account deletion action in the examined snapshot. It also notes account deletion would be blocked by several NO ACTION foreign keys unless a reviewed deletion/anonymization policy is implemented and tested. These are historical branch findings; later source paths must be checked, but no live deletion migration or legal publication is evidenced by the current Supabase audit.

## L.7 Master blueprint and shared commerce foundation
- `docs/CASHUP-MASTER-BLUEPRINT-AND-RELEASE-CONTROL-2026-12-15.md` — SHA `b7d96d18bb9ad726ecd1b6a8bb803fa3b3d54ebe`. It is a master planning/control document, not certification. It records a 2M main-game/20K mini-game target and 14 arcade prototypes as a dated 15 Dec snapshot, later superseded by the 25M/20M/6.5M policy and later 16-prototype register. It records 24 top-level registry entries plus a 52-domain expansion migration; the same text says 50 entries are seeded, a 50-vs-52 discrepancy requiring SQL/source reconciliation. All expansion rows are planned, not screens/APIs/live services.
- `docs/CASHUP-SHARED-COMMERCE-DATABASE-FOUNDATION.md` — SHA `6dad2493490094bcc08b0c407369bcb5377bf1ce`. It documents branch-only migrations for listings, deals, auctions, partner funding, order/returns/refunds/settlements, cart quotes, tax/shipping snapshots, reservation expiry and provider-neutral payment adapter contracts. It includes PostgreSQL integration-test source and static contract tests. None of these migrations/functions is applied/deployed to the live Supabase project in this audit. No KYC/KYB provider, PSP, carrier, checkout, refund, payout, moderator account or cashback activation is configured. The order model is single-seller and single-currency; cross-seller checkout/split settlement, full jurisdictional tax logic, customs, live carrier rates/labels/tracking and actual transfers remain unimplemented.
- `docs/CASHUP-COMMERCIAL-ADMIN-LEGAL-PACK-2026-12-22.md` — SHA `43a70b083154b15295c2b59df07038f2987d74d7`. Commercial agreement templates and monthly reconciliation procedures are internal drafts. No agreement may be represented as active until entity/account, territory, provider terms, privacy/disclosure, funding, invoicing, refunds and explicit go-live approval are verified.
- `docs/CASHUP-CONTINUOUS-IMPROVEMENT-AND-PRODUCT-EXCELLENCE-2026-12-22.md` — SHA `d96f9c462441d8db5cc89c203039bd271db5ec35`. This is an operating standard, not evidence that telemetry, staff, research loops or dashboards are live. It requires research, measurable tests, privacy/safety/IP/accessibility/financial review, cost ceilings and founder approval; a local HTML tool or generated catalogue record is not a live product.

## L.8 Live-database comparison
The 24 Dec live Supabase inventory contains no `cashup_financial_payment_intents`, `cashup_financial_wallet_accounts`, `cashup_financial_partner_funding`, `cashup_commerce_orders`, `cashup_commerce_refunds`, `cashup_seller_settlements`, `cashup_listings`, `cashup_deals` or `cashup_auction_bid_rate_limits` tables. This confirms that the described shared-commerce and financial migrations remain branch-only. The live `points_ledger` is a points ledger, not proof of a real-money wallet or payment rail.

## L.9 Activation boundary
No provider selected or connected; no production payment credentials, webhook secrets or payout accounts configured by the branch work; no customer funds, stored-value wallet, cashback liability or seller payout active; no migration applied; no provider sandbox test evidenced as complete; no contract or spend authorized by this audit. These boundaries must remain explicit in all commercial materials and completion claims.


# APPENDIX M — Original Library artefacts, inception prototypes, mobile/backend scaffolds and economic workbook audit (24 December 2026)

## M.1 Complete Library inventory checkpoint
A recursive Library listing across all folders returned 102 files, with no remaining pagination cursor: 15 ZIPs, 7 HTML files, 2 XLSX workbooks, 2 PDFs, 36 JPGs, 3 TXT files, 1 JSON file, 32 PNGs and 4 APKs. Six duplicate ZIP pairs and one duplicate XLSX pair had already been identified by exact-byte comparison in the prior inventory. The 102-file listing is a count of Library objects, not 102 independent product specifications: it includes repeated copies, exported previews, visual assets, debug binaries and early scaffold packages.
The earliest source files date to 17 Nov 2026. This appendix reads the core first-generation ZIPs and HTMLs; the remaining image assets, every APK's signing/source correspondence, the second workbook, and remaining later packages still require dedicated per-artifact inspection before claiming every Library asset has been semantically reviewed.

## M.2 17 Nov original web prototype and subsequent HTML iterations
- `CASHUP_web_prototype.zip` SHA-256 `8f6d2c354f6213264b81e4a401e66a8293c1ee868068b4424062daeaf31a6174`, 4,625 bytes. Contains `cashup_web/index.html` (11,460 bytes) and README. README explicitly states simulated steps and no login, database, Apple Health/Health Connect, affiliate programme or real payments.
- `CASHUP_v2_prototipo.zip` SHA-256 `6f30a401e5dffeb54c1442ea9df6a14720ff1021783ab6431de21a58c6fdb4f3`, 4,957 bytes. Contains the 11,484-byte HTML prototype and README. It includes a demo dashboard, simulated 1,000 steps = 10 points, 100-points/day cap, shops, rewards, profile and privacy sections; its README explicitly says no real sensors, Auth, backend, affiliate tracking, payments, redeemable rewards or points/euro conversion.
- The 17 Nov 14:29 `index.html` is the first 11,460-byte web interface. It has Dashboard, STEPS, shops, rewards, referrals, wallet and profile; step counter buttons modify only in-memory demo state; profile saves only within the session; partner brands/categories are examples; rewards are not redeemable; English UI is only a placeholder. It states the web prototype does not read sensors or Apple Health/Health Connect.
- The 17 Nov 20:41 `index(2).html` is a later demo revision with a bottom navigation and a localStorage-only profile. It still states no real step data, account, payments or redeemable rewards.
- The 17 Nov 21:40 `index(3).html` adds email/password Supabase Auth using the public publishable key for project `fzcricigqqpzcujrenkf`, with sign-up/sign-in/sign-out and session status. The remaining wallet, points, steps and rewards remain explicitly demonstrative; profile data is still local-device only in this HTML version. This is the first Library HTML inspected here that contains a direct Auth client; it is not evidence that the whole ecosystem was implemented.
- `tap-rush.html` SHA is recorded in the Library inventory; this is a standalone 30-second tap-target game. It tracks local high score via browser localStorage and has a replay loop. It is an actual playable local HTML mini-game, but has no server persistence, multiplayer, tournaments, prize wallet or monetization. Count it as one verified early standalone playable prototype, not a released CASHUP game service.

## M.3 First mobile scaffold and its exact limits
- `CASHUP_mobile_v1.zip` SHA-256 `a8d42b980d0788a909266f05be586860f12944f28a94d46aecaaf8881d1877ce`. Contains React Native/Expo scaffold (Expo SDK 58, React 19.3, React Native 0.88.1) with Home, STEPS, shops, rewards and profile. Steps and points are local demo state; no Auth, backend, sensors, HealthKit/Health Connect, payments or real rewards. README requires a computer/Node/Android Studio for Android build and macOS/Xcode for local iOS build; it is source, not an installable binary. SDK version compatibility must be revalidated against the exact toolchain at build time.
- `CASHUP_mobile_supabase_v2.zip` SHA-256 `7081fa8e4951d8191d377213364d91b04d4288aa2e487ce199d85f9706499581`. Contains an Expo SDK 54 / React Native 0.81.4 scaffold with Supabase Auth, profile read, points ledger read and a STEPS placeholder. `src/services/steps.js` explicitly returns `steps:null` and `source:'not_connected'`; it has no sensor integration. README says `persistSession=false`, no SecureStore persistence, no step sensor integration, no points awarding, no redemption, no affiliate partnerships, payments or cash rewards. The wallet reads up to 100 ledger entries and sums their `points_delta`; that is a prototype read path, not a complete wallet accounting system.
- The scaffold's `app.json` declares generic iOS/Android app identity but is not evidence of generated native archives, signing, store provisioning or publication.

## M.4 First Android native wrapper and source history
- `CASHUP_Android_Source.zip` SHA-256 `4f94f73bd8d63eff547cf2e6dcb3f93db4f6a6bd583f03bd800ea0f9a4720de7`. Expo SDK 54 Android source with Supabase Auth and local AsyncStorage session persistence, profile read/save, demo Steps/Rewards/Wallet, no real sensor bridge. It embeds the public Supabase publishable key; no service-role key was found in the inspected source excerpt. The Android workflow builds an APK through GitHub Actions; this ZIP alone is not a built APK.
- `CASHUP_Android_Project.zip` SHA-256 `c1bf308e230b5b47a186483d8abda39825473ee73fcfb79d8cfb18f6eaebae86`. Contains a minimal Java Android WebView wrapper that loads `https://cashup-859.pages.dev/`, enables JavaScript/DOM storage and supports back navigation. README says it does not implement native steps, push notifications or offline rewards; requires internet. This is a website container, not the native full ecosystem.
- `ISTRUZIONI_CASHUP_ANDROID.txt` (duplicated exact content in a second file) records that Auth/profile are set up but steps, rewards, shops, wallet and payments are demo; Health Connect was not integrated/verified; APK had not yet been compiled/tested at that historical checkpoint; GitHub write returned 403 at that point. Later CI evidence is recorded separately in Appendix J.
- The original mobile ZIP and Android WebView wrapper are distinct architectures; do not treat them as equivalent implementations.

## M.5 Backend starter SQL — early model and required caution
- `CASHUP_backend_starter.zip` SHA-256 `395defb59380ce4c78b29310a56fcf7406fb66193813c8ec004aee4ba702762c`. Contains a starter schema for profiles, affiliate clicks, commissions, reward budget, points ledger, daily steps and redemptions; RLS read policies; Auth profile trigger; and a points-balance view.
- The README explicitly says the SQL is an initial schema to review, not a live connected backend; it lacks commission imports, automated rewards, payment operations and a deployed mobile connection. It warns that pending/approved commissions are not cash, only paid commissions may fund rewards, and server-side atomic operations, signed webhooks, idempotency, audit, backup, GDPR and legal/tax review are prerequisites.
- The SQL includes user-facing tables with RLS and no client write policies for financial records, but this early starter is not the final schema. It contains a `SECURITY DEFINER` Auth trigger and a convenience view; later least-privilege/security hardening and current live DB review supersede any assumption that this early SQL is production-safe. Do not execute it against the current project as a fresh bootstrap.

## M.6 Startup and global launch packages
- `CASHUP_pacchetto_completo_avvio.zip` SHA-256 `f930738e7c7263c05df685b7a1843db1cc697165a6c686dd3d3b03bdb1752cab`. Contains a starter roadmap, initial SQL and product decisions. It sets Android/iPhone, STEPS max 100 points/day, indicative point thresholds, cashback/gift cards/discounts and affiliate/sponsored/rewarded-ad revenue. It explicitly says no partner, payments, real rewards or health integration are active and point/euro value is undefined.
- `CASHUP_piano_lancio_globale.zip` SHA-256 `72ff8d2bcfda37894244f4ee5425b9989db8085c0f38c17fb47078f0f559c5b2`. Contains MVP requirements, economic model, global launch plan and launch checklist. It recommends global-ready architecture with country-by-country activation; it does not cancel the user's later global ambition. It records an aspirational €25,000 net personal/month objective, but its scenarios are illustrative assumptions, not validated market data or forecasts. Its launch checklist includes account deletion, RLS tests, server-side atomic ledger, health data consent, partner agreements, reward funding, legal rules, support and store QA.

## M.7 Critical defect in the original Excel financial model
- `CASHUP_piano_economico.xlsx` SHA is recorded in the Library inventory; workbook has three sheets: `Simulazione`, `Scenari`, `Assunzioni`.
- In `Simulazione`, the formula cells reference the wrong rows/columns:
  - B9 uses `=B2*B3` although the inputs are B3 (users) and B4 (revenue per user).
  - B10 uses `=B8*B4` instead of revenue B9 × reward share B5.
  - B11 uses `=B8-B9` instead of revenue less rewards.
  - B12 uses `=B5+B6+B7` instead of operating costs B6+B7+B8.
  - B13 uses `=B10-B11` instead of residual after rewards less costs.
  - B14 uses `=IFERROR(B12/B8,0)` instead of pre-tax result divided by revenue.
  These formulas make the main simulation sheet financially invalid. The `Scenari` sheet uses internally consistent formula references for its three illustrative scenarios, but assumptions remain hypothetical. The workbook must not be used to make budget, profit, reward or founder-income decisions until the main formulas are corrected, tested and reconciled with actual cash accounting.
- The workbook is not a connected financial system and contains no bank/provider data. Do not confuse modelled turnover or estimated per-user revenue with cash received.

## M.8 Historical decision and implementation reconciliation
The 17 Nov source artefacts preserve the initial consumer-product frame: a free-to-use app concept, daily steps, points, stores/offers, rewards, referrals and wallet, with no real payment or reward promise. Later expansions into the multi-vertical global ecosystem are dated additions, not evidence that the original prototype contained those features. Later company formation/operating budgets must be reconciled separately from the original user's no-cost-to-consumer principle; neither should be silently erased.
The first actual playable game asset found in this Library tranche is `tap-rush.html`. The many later game catalogue records and prototypes must be counted by their own acceptance criteria, not inferred from the presence of this one HTML game.


# APPENDIX N — Full visual Library inventory, fourth web revision and 19 Nov technical baseline (24 December 2026)

## N.1 Visual asset inventory and duplicate check
All 68 image objects in the Library were materialized and reviewed in six contact sheets:
- 36 JPEG objects, predominantly vertical phone screenshots (709×1536) from early GitHub/Supabase/repository and app workflow sessions.
- 32 PNG objects, predominantly brand, icon, division, KIDS, Deals, dashboard, ecosystem and presentation concepts (mostly 1254×1254 or 1536×1024; one 1774×887 icon comparison).
- Exact SHA-256 comparison identified five duplicate pairs: `72104.jpg` / `72104(1).jpg`; `72708.jpg` / `72708(1).jpg`; `72102.jpg` / `72102(1).jpg`; `72111.jpg` / `72111(1).jpg`; `72103.jpg` / `72103(1).jpg`. Thus the 68 image objects represent 63 byte-distinct images. This does not imply 63 different product designs; several PNGs are successive brand treatments or similar layouts.
- The PNGs establish visual exploration of the CASHUP wordmark, emerald/gold/black/cyan palette, C-arrow globe/coin motifs, Market, Deals, KIDS and multi-division ecosystem grid. They are design proposals/visual references, not proof that all those icons, screens or brand variants were implemented in the app.
- The screenshots show early GitHub/Supabase work and account/project screens. Screenshots are point-in-time visual evidence only; current repository, provider/database state and CI remain authoritative for present status. One image is a personal administrative-document screenshot; no personal/benefit details are reproduced in this project dossier.

## N.2 Fourth web prototype — 17 Nov 23:11
Library artefact `index(4).html` (13,398 bytes; actual text 13,303 chars) is a later Italian web demo with Home, STEPS, rewards, shops, referrals, wallet and profile; Supabase email registration/login/logout is wired in the HTML. The page itself explicitly says:
- account registration/login is available;
- real steps are not yet counted and health data is not connected;
- rewards, cashback and payments are inactive;
- wallet is demonstrative and contains no money or transactions;
- shops/offers and referrals are future work;
- profile is stored locally on the device.
This confirms a real Auth UI integration in that historical HTML snapshot, but no real steps, payments, rewards or commerce.

## N.3 19 Nov technical baseline — historical database and BRAIN security snapshot
Source `CASHUP_scheda_stato_tecnico_2026-11-19.txt` (3,708 bytes) records project `fzcricigqqpzcujrenkf`, region eu-west-1, Free plan, PostgreSQL 17.12 and `ACTIVE_HEALTHY` at that historical check. It listed RLS and FORCE RLS on the checked application tables and 550 planned agent rows plus 550 agent-spec rows. The BRAIN controls were `autonomy_enabled=false`, `emergency_stop=true`, automated spend limit €0, and human approval required for financial and high-risk actions. The 550 rows were explicitly role/spec records, not active agents; no Edge Function/runtime was installed at that time.
The same note records no verified TOTP MFA factor then, leaked-password protection unavailable on the Free plan, no automatic backups on that plan, and no full database dump available from the phone-only workflow. These are historical 19 Nov facts, not current-state claims; later security work/MFA status supersedes where independently verified. The note expressly says it is not a full database backup and cannot restore the project.

## N.4 Package metadata and Android source instructions
The original `package.json` is a 386-byte Expo SDK 54 / React Native 0.81.4 scaffold with `expo start` and `expo run:android` scripts, AsyncStorage and Supabase JS dependencies. It is not a complete lockfile, release configuration or signed app package.
The duplicated `ISTRUZIONI_CASHUP_ANDROID.txt` files (794 bytes each) are byte-identical. They describe the early Android source as Expo with Supabase login/profile, but explicitly state STEPS, rewards, shops, wallet and payments were demo, Health Connect was not integrated/verified, and no APK had yet been compiled/tested at that historical moment. Later build evidence is separate and must be tied to exact commit/run, not retroactively applied to this 18 Nov snapshot.

## N.5 Scope of this visual tranche
The 68 image files were visually inspected in contact sheets and hashed for exact duplicates. The 4 historical APK files remain separate binary artefacts with recorded Library names, sizes and upload dates; this appendix does not claim their signing certificates, package IDs, embedded source commit, API endpoints, permissions, SDK provenance, or runtime behaviour have been independently audited. The 98,834-byte INPS PDF is a personal administrative record rather than a CASHUP product artefact and is excluded from project-scope extraction.


# APPENDIX O — Forensic inventory of four historical Android APKs (24 December 2026)

## O.1 Binary inventory, exact duplicates and package identity
All four APK objects in the Library were materialized, opened as ZIP/APK containers, SHA-256 hashed, and their binary Android manifests parsed. Upload names/dates/sizes:
- `app-debug.apk` — 19 Nov 2026 13:23, 114,830,433 bytes.
- `cashup-steps-debug.apk` — 19 Nov 2026 13:38, 114,830,433 bytes.
- `CASHUP-Android-debug.apk` — 19 Nov 2026 19:55, 115,749,006 bytes.
- `app-debug(1).apk` — 20 Nov 2026 00:02, 117,023,151 bytes.
Exact-byte SHA-256:
- `app-debug.apk` and `cashup-steps-debug.apk` are the same binary: `6ec0c85afa808abf82782f6b9a769d7a978df531881bb592958153332bd02d99`.
- `CASHUP-Android-debug.apk`: `63666cdb15b04ec3b2d92d6ba6a486635a884d031815e2a1777f32491a9c51d5`.
- `app-debug(1).apk`: `9081fdcbb35b9c3576a9d54d0403a0e5c5bb8bba34ebe0bd3c858f70309afb2c`.
Thus four filenames represent three byte-distinct APK builds. All parsed manifests use package `com.cashup.mobile`, versionCode 1, versionName 1.0.0, minSdk 26 and targetSdk 36.

## O.2 Debug-only configuration and release suitability
All four parsed manifests declare the application debuggable, allowBackup enabled and cleartext traffic allowed. They are debug builds, not production release candidates. The manifests include Android health read-step permission; one build also includes notifications, boot, network-state and wake-lock permissions, while the two newest binaries contain the Health Connect rationale/service components. Signing certificate identity, signing lineage, provenance/CI commit, store compliance and actual device behaviour were not verified with Android SDK signing tools in this audit. These APKs must not be presented as production-ready or distributed as final release packages.

## O.3 Health Connect bridge recovered from the 20 Nov JavaScript bundle
The `app-debug(1).apk` contains `assets/index.android.bundle` (1,274,013 bytes). String/source inspection confirms a React Native WebView loading `https://cashup-859.pages.dev/`, with a native JavaScript message bridge for today's steps and notification reminders. The embedded Android health module checks Health Connect availability, requests read authorization for stepCount, queries the cumulative daily sum from local midnight to now, and returns the total to the web page.
This is stronger historical evidence than the 18 Nov instruction file, which said Health Connect was not integrated/verified at that earlier checkpoint. The chronology is therefore:
1. 18 Nov source instructions: Health Connect not integrated/verified.
2. 19 Nov APK snapshots: health permission/dependency components present in manifests, but the two exact duplicate first builds have no embedded JS bundle.
3. 20 Nov APK: explicit Health Connect authorization/query bridge and WebView integration embedded in the bundle.
The APK's presence of a working-looking code path is not a successful physical-device accuracy test, nor proof that the Health Connect app/service was available, authorized or returning correct values on the user's Poco M7. Later native STEP_COUNTER implementation and the physical accuracy matrix are separate development stages.

## O.4 Android architecture reconciliation
The 20 Nov APK is a web wrapper with native Health Connect bridge, not evidence that the full CASHUP ecosystem was implemented natively in Android. The current integration branch later changed the Android step-source design to a single hardware `Sensor.TYPE_STEP_COUNTER` source with diagnostic-only STEP_DETECTOR/accelerometer, as recorded in Appendix K. These are distinct historical architectures and must not be conflated.
The APKs include multi-ABI native libraries (arm64-v8a, armeabi-v7a, x86 and x86_64). ABI coverage does not prove installation or certification on every Android OEM/device, nor support for iOS, Huawei AppGallery or other stores.

## O.5 Security and release checklist arising from the binaries
Before a production build, generate a signed non-debug release with `debuggable=false`, backup policy reviewed/disabled or explicitly scoped, cleartext traffic disabled, only justified permissions retained, release signing provenance recorded, embedded endpoint allowlist verified, Health Connect consent and data handling reviewed, and physical-device tests completed. The current audit did not rebuild, sign, install or publish any APK.


# APPENDIX P — Complete raw game-catalogue, mini-game, taxonomy and prototype reconciliation (24 December 2026)

## P.1 Main catalogue — raw files versus canonical index
The canonical `games/catalog-index.json` (SHA `4eef288aeb449be88357a059d320cbb0fac9637d`) lists 19 shard files:
- `games/catalog.json`: 2,000 records, IDs CU-0001–CU-2000.
- `games/catalog-2001-3000.json` through `games/catalog-9001-10000.json`: 8 shards × 1,000 records.
- `games/catalog-10001-11000.json` through `games/catalog-19001-20000.json`: 10 shards × 1,000 records, using CU2 ID series.
Canonical index total: 20,000 concepts, 20,000 authored concepts, 100 authored categories; zero complete games and 16 playable arcade prototypes. All 19 index paths were fetched and parsed. Every one of the 20,000 records has a unique ID, status `planned`, `playable=false`, and `test_status=not_tested`.
A further `games/catalog-1000.json` (SHA `bc9d1707d8fe597285450bedf023839631ba78ba`) contains 1,000 more records but is not included in the canonical index's 19-file list. Including it produces 21,000 raw records across all files, all with unique IDs, but 260 duplicate-title groups when compared with the indexed catalogue (for example, Neon Dash, Neon Bounce, Neon Runner and Neon Breaker appear under different IDs/categories). This extra shard must be treated as an unindexed historical/overlap layer, not silently added to the canonical count.
The 20,000-record index's canonical file ranges are complete in their stated ID scheme; the unindexed extra 1,000 use a separate `CU-01-xxx` scheme. No duplicate IDs were found across the 21,000 raw records.

## P.2 Concept quality and duplication signals
The full 21,000-record parse found 260 repeated-title groups and 450 repeated-description groups. Many descriptions are reusable generic templates repeated across different titles/categories (e.g. the same one-line genre/level description reused across 100 records). These are validly indexed design concepts but are not evidence of 21,000 individually designed game mechanics, content sets or executable products. The catalogue's own status fields confirm planning only.
Schema also varies between generations: the unindexed 1,000-record shard uses `concept`, `platforms` and camelCase `testStatus`, and omits `playable`; later shards use `description`, `platform`, `test_status` and `playable=false`. A unified schema validation/normalization pass is needed before treating every file as one consistent production database.

## P.3 Mini-game catalogue — full 10-shard parse
`games/mini-games/catalog.json` (SHA `73992e81b906147f1d91e10ffd717dfa2b89ddaf`) declares 10 shards, 20,000 indexed concepts, target 6,500,000 release-ready mini-games, exclusion from the main-games target, and `currentPlayableCount=0`.
All ten files `catalog-01.json` through `catalog-10.json` were fetched and parsed: 2,000 records each, 20,000 total, all status `concept`, all `playable=false`, with no per-record `test_status` and no `category` field. IDs are unique across the 20,000 records; no duplicate normalized titles or descriptions were found. This confirms a concept backlog, not 20,000 built mini-games.
The separate factory/README describes four standalone playable implementations (Memory Grid, Reflex Arena, Number Sprint, Brick Orbit) but explicitly says they are not certified production releases. This is compatible with a manifest count of zero release-verified playable titles: four local implementations do not pass the release gate automatically.

## P.4 Taxonomy and family model
- `games/catalog-index.json` includes 1,000 distinct taxonomy records: 100 `existing_category`, 500 `planned_category`, 400 `proposed_category`. The first 100 have 100 concept records allocated each. Planned and proposed categories are not authored/implemented game categories.
- `games/catalog-expansion-2026-12-21.json` labels the 600-category base-plus-expansion and 400 additional entries as a proposed taxonomy expansion; it does not create games.
- `games/catalog-350-categories-plan.json` identifies itself as a historical/superseded snapshot of the 600-category plan; retain for chronology, not current category count.
- `games/families.json` contains 345 family records. A family is a mechanics/modes/input template, not an individual finished game.
- The strategic policy keeps 25M distinct complete main games as the portfolio target, at least 20M individually implemented, tested and approved at launch, and 6.5M separately complete mini-games. The global catalogue ambition is open-ended above the base target. None of these target values should be confused with the current 20K concept index.

## P.5 Executable prototypes and test boundary
`games/PLAYABLE_GAMES.md` lists 16 playable arcade prototypes: reflex, memory, math, quiz, words, sequence, guess, rps, tic, colors, path-memory, secret-word, target-sum, higher-lower, number-race and merge-2048. They are browser-side prototypes with local best/play counters; the register says scores are not anti-cheat verified and do not award cash, cashback or redeemable points. Cloud progress uses an authenticated server RPC for selected progress fields, but a client-reported cumulative play count is not an authoritative cross-device sum.
`games/mini-games/README.md` lists four separate local playable mini-games. Their scores are local; no account/network dependency is required for play. Runtime/device/accessibility/regression checks remain required.
The game pages/scripts implement local browser gameplay; the catalogue generator creates design configurations and expressly says these variants are not complete playable games. Static tests validate source contracts, not individual game quality, accessibility, device compatibility, multiplayer integrity, anti-cheat, licensing or store readiness.

## P.6 Critical distinctions retained in the master archive
1. 20,000 canonical main concepts ≠ 20,000 completed games.
2. 21,000 raw main records including the unindexed shard ≠ 21,000 canonical unique designs; 260 title groups overlap.
3. 20,000 mini concepts ≠ 20,000 playable mini-games.
4. 345 families ≠ 345 individual titles.
5. 1,000 taxonomy records ≠ 1,000 approved categories; only 100 are existing/authored.
6. 16 arcade prototypes and four mini-game implementations ≠ production releases or the 20M/6.5M launch gates.


# APPENDIX P — Exhaustive JSON audit of main games, mini-games, taxonomy and game-system policies (24 December 2026)

## P.1 Audit method and exact scope
The GitHub recursive tree for branch `integration/cashup-main-sync-2026-12-24` was fetched with `truncated=false`: 587 repository files, 42 JSON files under `games/`. All 20 primary main-catalog JSON files (including the unindexed `catalog-1000.json`), all 10 mini-game shards plus the mini-game manifest, and 11 taxonomy/policy/catalog files were fetched and parsed. Record-level counts, ID uniqueness, title normalization, categories, status, playability and test status were calculated from the parsed JSON, not copied from the catalogue's summary claims.

## P.2 Main games — 21,000 physical records, not 20,000
- The 20 fetched game-record files contain 21,000 JSON records: `catalog.json` (2,000), 18 indexed numbered shards (18,000), and an additional `catalog-1000.json` (1,000).
- All 21,000 records have IDs; all 21,000 IDs are unique. There are zero duplicate-ID groups and zero missing IDs.
- The normalized-title comparison found 260 duplicate-title groups. Examples include Neon Dash, Neon Bounce, Neon Runner, Neon Breaker, Neon Climber, Pixel Dash/Bounce/Runner/Breaker/Climber and Turbo Dash/Bounce. Thus unique IDs do not mean unique game concepts. The 260 duplicate title groups must be reconciled against the indexed 20,000 canonical records; the unindexed `catalog-1000.json` is a likely source of a second concept batch, but the duplicate groups should be checked semantically before automatic deletion.
- The raw 21,000 records span 181 category strings, but this is not the authoritative 100-category family taxonomy or the 1,000-record discovery index; records use inconsistent granularity and labels.
- Every record in the 21,000 parsed set has status `planned`. The 20,000 indexed records carry `playable:false` and `test_status:not_tested`; the extra 1,000 records in `catalog-1000.json` omit the playable/test-status fields. No record in these files is evidence of a complete or release-ready game.
- The catalogue index (version 11) identifies 20,000 authored concepts, 100 authored categories, 500 planned categories within a 600-category plan, and 400 additional proposed categories. It explicitly sets 25,000,000 main-game concepts as a long-range target and 20,000,000 individually complete, playable, tested and quality-approved games as the launch gate. It records zero complete games and 16 playable prototypes. These are separate measures.
- The index lists 19 canonical record files and 20,000 concepts; the tree contains the extra `catalog-1000.json`, which is not listed in the index. This is an unresolved catalogue-integrity defect, not permission to increase the official concept count to 21,000.

## P.3 Mini-games — 20,000 distinct concept records, zero playable
- Ten shards each contain exactly 2,000 records, total 20,000. IDs are complete and unique (20,000 unique IDs, zero missing IDs, zero duplicate-ID groups); normalized titles are also unique in this dataset.
- All 20,000 records have status `concept` and `playable:false`; none has a test status. They are concepts only, not implemented mini-games.
- The manifest explicitly says mini-games are a separate section excluded from the main-games target and sets a 20,000 complete mini-game launch target. Its current indexed concept count is 20,000 and current playable count is zero. The ten shards are the detailed source of truth for these concepts; the manifest is not itself a game record file.

## P.4 Taxonomy and historical target reconciliation
- `games/families.json` contains 345 family records. The authoritative broad taxonomy in `games/catalog-policy.json` distinguishes 100 broad categories of families; these are not the same as the discovery-category index.
- `games/catalog-index.json` includes 1,000 discovery-category records: 100 `existing_category`, 500 `planned_category`, 400 `proposed_category`. The 400 proposals are not approved or active.
- `games/catalog-350-categories-plan.json` is explicitly superseded historical material. It preserves the former 600-category / 2,000,000-concept / 1,000-launch-game plan and directs readers to catalog-index.json and catalog-policy.json. Do not revive the old 2M target as current.
- `games/catalog-expansion-2026-12-21.json` adds 400 proposed discovery categories to the 600 planned categories, for 1,000 total category records. It explicitly says the categories are proposals, not produced games; each title still needs original mechanics/content, rights review, accessibility, safety and individual QA.
- The 100 family taxonomy, 345 game families, 600-category approved-plan layer, 400 proposed categories, 1,000 discovery records and 25M main-game target are different dimensions. They must not be added together or presented as a completed catalogue.

## P.5 Sector-specific game/product concept catalogues
- Machines & Mobility: 16 divisions and 326 concepts; founder-approved direction, but every concept in the file is `idea-backlog` / `not-implemented`; the file itself states no games are implemented.
- Electric Motors & Powertrain: 24 domains and 120 concepts; every concept is `idea-backlog` / `not-implemented`; no games, hardware or industrial systems implemented.
- Electronics & Technology: 16 areas and 64 concepts; `catalogue-concepts-only`, no games or hardware products implemented.
- These 510 cross-sector records (326+120+64) are separate from the 21,000 main game records and 20,000 mini-game records. Their game/engineering/product ideas must not be counted as complete games.

## P.6 Competition, monetization and universal customization policies
- Competition Network is an approved product specification only: no live tournaments or matchmaking activated. It defines 14 participation modes, 25 event formats, 6 competition layers, 43 racing disciplines, fairness and lifecycle controls, and 10 release gates. It requires server-authoritative result validation where possible, published rules and eligibility, age/region checks, identity/consent and event lifecycle controls.
- Flexible Access & Monetization is a founder-approved cross-ecosystem specification, not a live billing/ads/affiliate system. It defines free, paid, ad-supported, affiliate and partner-funded access; explicit prices/renewals/refunds; no pay-to-win in ranked competition; and release gates for unit economics, commercial terms and compliance. It expressly does not activate payments, subscriptions, ad networks, affiliate tracking, campaigns, contracts, cashback, paid entries or expenditure.
- Universal Customization, Calibration & Test System is a founder-approved specification, not an implemented universal tool. It defines 8 customization profiles, 18 sector coverage areas, versioned configurations, preview, calibration and test workflows, and 10 release gates.
- The source policies cover hunting/animal welfare, board/table games, arcade, equestrian sports, precision target sports and aquatic/marine sports; their inclusion in a policy file is a scope and safety rule, not evidence that corresponding games have been built.

## P.7 Canonical counts for the project archive
Use these values unless a future audited commit supersedes them:
- Main catalogue index: 20,000 authored concepts; 0 complete games; 16 playable prototypes stated by index (prototype register reconciliation required).
- Physical main-catalog files: 21,000 records due to one extra unindexed 1,000-record file; 260 normalized duplicate-title groups across the physical set; all records planned.
- Mini-games: 20,000 concepts; 0 playable.
- Broad game taxonomy: 100 categories / 345 families.
- Discovery index: 1,000 category records (100 existing, 500 planned, 400 proposed).
- Cross-sector Machines & Mobility, Electric Motors, Electronics & Technology: 510 idea-backlog concepts, not implemented.
No totals across these layers are additive.


# APPENDIX Q — Repository implementation inventory, module readiness contradictions, CI and live Supabase reconciliation (24 December 2026)

## Q.1 Repository snapshot and change-control status
- The repository `giuseppe85ch-hue/cashup` is public, default branch `main`; audited integration branch is `integration/cashup-main-sync-2026-12-24`.
- Recursive tree is complete (`truncated=false`): 587 tracked files, grouped as 177 docs, 136 ecosystem JSON/data files, 61 games files, 42 Supabase files, 127 scripts, 5 GitHub workflows, and root/app/assets/config files.
- PR #32 remains open, draft, unmerged, mergeable, base `main`; 2,038 commits, 538 changed files, 324,314 additions and 1,605 deletions at this snapshot. No merge or deploy was performed.
- At head `b585c002e9a39df2fae507a8f05e4167de61de4f`, four GitHub Actions workflows were present: product workspace checks (pending), cross-platform checks (queued), dependency security verification (in progress), native app validation (queued). No final CI conclusion is available at this checkpoint; green status must be refreshed against the exact final commit before merge/release.

## Q.2 Module registry — three registries do not agree
- `ecosystem/modules.json`: 84 modules, readiness 1 active / 10 beta / 73 planned.
- `ecosystem/module-specifications.json`: 84 module specifications, readiness 1 active / 2 beta / 81 planned.
- `ecosystem/api-contracts.json`: 84 domain models/contracts, one for each module.
- `scripts/validate-ecosystem-registry.mjs` validates 84 SQL registry rows (24 + 52 + 8) against `ecosystem/modules.json`, including readiness. It does not reconcile `module-specifications.json` readiness.
- `scripts/validate-ecosystem-implementation.mjs` checks the 84 module counts, 420 workspaces, 84 API contracts and workspace patterns, but contains stale game-target assertions (see Q.3).
- Therefore 84 is a consistent count of registered modules/specifications/contracts, but the readiness status is inconsistent: 8 additional control modules are beta in modules.json and SQL registry but planned in module-specifications.json. The 10-vs-2 beta mismatch must be resolved. Neither registry status proves every module has a complete backend or user-facing end-to-end implementation.

## Q.3 Stale validation script contradicts current game policy
- Authoritative `games/catalog-policy.json` now requires 25,000,000 distinct complete main games overall, at least 20,000,000 complete/playable/tested/quality-approved main games at launch, and a separate 6,500,000 complete mini-game target.
- `games/catalog-index.json` records 20,000 main concepts, zero complete games, and 16 playable prototypes; the mini-game manifest records 20,000 concepts and zero playable.
- `scripts/validate-ecosystem-implementation.mjs` still asserts a 2,000,000 main-game target and 20,000 mini-game launch target, contradicting the authoritative policy and current catalogue index. Its assertion of a 25M procedural variant index must not be interpreted as 25M complete games.
- The CI cross-platform workflow includes this implementation validator and also includes the dedicated 20M/6.5M taxonomy validator. Until the stale validator is updated and the exact workflow result is green, the CI pipeline may fail despite the canonical game validator being correct. Do not silently downgrade the approved 20M/6.5M launch gates to satisfy stale tests.

## Q.4 Canonical main catalogue versus legacy extra shard
- `scripts/validate-games.mjs` explicitly defines the 19 canonical files in `catalog-index.json`, excludes the extra `games/catalog-1000.json` as a legacy source, and validates 20,000 unique IDs and titles. This explains the 260 normalized duplicate-title groups in Appendix P: they arise in the physical 21,000-record set that includes the unindexed legacy shard; they are not the canonical indexed count.
- The extra shard is still tracked in the repository and must be retained for provenance until its lineage is understood. Do not include it in current catalogue totals or delete it without a documented source/duplicate comparison.
- A separate inconsistency remains: `scripts/validate-ecosystem-implementation.mjs` contains old target values, so the two validators do not currently express the same approved product requirements.

## Q.5 Live Supabase state versus branch-only code
The read-only live audit document `docs/CASHUP_SUPABASE_LIVE_AUDIT_2026-12-24.md` records the following verified 24 Dec state:
- 20 live application tables, all RLS enabled; 16 also FORCE RLS, four not FORCE.
- 16 remote migrations registered; the initial BRAIN migrations 0001–0003 are absent from remote history but historically applied manually. No reset/db push is safe until reconciled.
- 550 BRAIN agents all planned; 550 specs designed; 263 read_only / 287 approval_required; zero active/testing; autonomy disabled, emergency stop enabled, automated spend ceiling €0, human approval required.
- Four live Edge Functions only: BRAIN status, optional AI review, dry-run planner, ad reward verification. The 550 agents are not an operational autonomous fleet.
- One game progress row, zero content progress; `cashup_save_game_progress(...)` and its migration are absent live, although branch code calls it. Cloud game progress is therefore not live.
- Account deletion is not live; six BRAIN FK constraints with NO ACTION can block Auth deletion pending a retention/anonymization decision. Proposed deletion function/migration are branch-only.
- No points ledger rows, commissions, ad reward events or mission verification rows. The live points ledger is not a real-money wallet.
- Security Advisor warnings: leaked password protection off; three SECURITY DEFINER functions executable by authenticated (definitions include auth.uid checks and fixed search_path, still require threat review); 13 informational unused-index warnings. Four tables have RLS but not FORCE RLS. These are findings to resolve/test, not automatic grounds for risky DDL.
- The branch adds game-progress Postgres tests and CI but the live migration is not applied. No live migration, function deploy, secret read, provider activation or account deletion occurred.

## Q.6 What repository test coverage means — and does not mean
The branch contains 120 CJS test scripts, 9 MJS test scripts, 2 MJS validators, 11 SQL Postgres test files and 5 workflows. These test local contracts, policy files, mock/local workspaces and selected SQL definitions. They do not prove that all 84 modules are end-to-end complete, that all external providers are connected, that every payment flow has settled real funds, or that all mobile devices/store builds are certified. The package scripts must be run on the exact branch head; the final Actions results must be captured after all jobs finish.


# APPENDIX R — User-facing app, 84-module navigation and operational workspace audit (24 December 2026)

## R.1 Main application surface versus full ecosystem registry
- The main `index.html` is an Italian web/PWA entrypoint with Home, STEPS, rewards, shops, referrals, wallet, profile, Supabase email authentication, local profile caching, daily-step sync hooks and native-step bridge calls.
- Its visible home ecosystem card list is a legacy/high-level subset: Account, Steps, Arcade, Market, Luxury, Deals/Auctions, Seller, Social, Creator/Live, Media, Travel, Food, Home, Auto/Motor, Fishing, Sports, Kids/Family, Jobs/Learning, BRAIN/AI and Global/Translate. It does not enumerate every one of the 84 modules on that home screen.
- The separate `ecosystem/index.html` fetches `ecosystem/modules.json` and dynamically lists all 84 modules, filters by readiness/category and opens a generic workspace. The 84-module directory therefore exists in the repository as a separate surface; the old home page should not be treated as the complete 84-module directory.
- `ecosystem/workspace.html` fetches both module registry and module specification. It exposes overview, generic workspace, records and settings; the generic workspace provides five workspaces per module (420 total), local draft persistence, optional cloud records under authenticated owner scope, export, and placeholders for provider/payment/analytics/notification integration slots. Its own UI says integrations are merely prepared and external services are not active. The presence of 420 named workspaces does not mean 420 finished business workflows.

## R.2 Specialized desks and route mapping
- The dynamic ecosystem directory has 33 specialized-desk mapping entries, with repeated IDs/aliases (for example advertising-network and partner-revenue map to multiple candidate desks). All 33 mapped target files exist in the repository.
- The map includes commerce, luxury, deals/auctions, seller, social, creator, live events, travel/local, everyday/food, motor/mobility, fishing/outdoor, sports, kids/family, BRAIN/AI, support/trust, compliance, anti-fraud, campaign measurement, advertising placements, affiliate operations, publisher revenue, merchant feed and creator-rights workspaces.
- Some module IDs do not have a dedicated specialized desk mapping and instead open the generic workspace. A specialized HTML file existing is not by itself proof of a complete backend, connected provider, secure public workflow or production-ready feature.
- The specialized route map has duplicate object keys in its source literal (e.g. `advertising-network`, `partner-revenue`); JavaScript retains only the last value for duplicate keys. This should be normalized so the intended desk is unambiguous.

## R.3 What the generic workspace actually persists
- The workspace can create, edit, delete, export and list private draft records locally in the browser; when the signed-in user and server tables are available, it can read/write owner-scoped records in Supabase.
- Cloud operations reference `cashup_module_records`, `cashup_module_record_versions`, and `cashup_module_moderation_events`; governance history and moderation depend on the corresponding live schema/functions. The live audit records the unified module-record migration/table set as part of the 16 remote migrations; this is a generic record layer, not a fully modeled domain backend for each of the 84 modules.
- The workspace deliberately keeps publishing, payments, orders and external integrations disabled until their dedicated gates pass. This is a safe preparation environment and private draft tool, not a live marketplace/social/streaming/travel/health/payment service.

## R.4 Correction to Appendix Q test-file counts
The repository tree shows 127 files under `scripts/`, of which 120 have the `.cjs` extension and 7 have the `.mjs` extension; the global tree also contains two further root/non-script MJS files, giving 9 MJS files repository-wide. The two MJS test scripts are `test-content-service.mjs` and `test-content-archive.mjs`; the remaining MJS files include validators/utility scripts. Therefore Appendix Q's phrase "9 MJS test scripts, 2 MJS validators" was too broad and is corrected here: do not infer all 9 MJS files are tests. The 120 CJS test scripts are the large CJS test set, but a full execution report is still required.

## R.5 Current product truth
The main app visibly describes only account/profile as active, STEPS and games as beta, and other high-level divisions as planned; its own copy says step rewards remain suspended and the ecosystem divisions are still to be integrated. This is consistent with the registry's broad distinction between one active module, beta modules and planned modules, not with a claim that the entire 84-module ecosystem is complete.


# APPENDIX S — Concrete game implementations and quality boundary (24 December 2026)

## S.1 Main arcade prototype register: 16
`games/PLAYABLE_GAMES.md` lists 16 implemented, mounted arcade prototypes, split 3 + 6 + 7:
1. Riflessi CASHUP (`reflex`) — 30-second 3×3 target tapping.
2. Memory CASHUP (`memory`) — eight symbol pairs.
3. Sfida matematica (`math`) — timed arithmetic.
4. Quiz rapido (`quiz`) — five randomized questions.
5. Parole in disordine (`words`) — five word rounds.
6. Sequenza logica (`sequence`) — memory sequence rounds.
7. Indovina il numero (`guess`) — 1–50, seven distinct attempts.
8. Carta, forbice, sasso (`rps`) — five rounds versus random CPU.
9. Tris contro CASHUP (`tic`) — 3×3 player versus random CPU.
10. Occhio ai colori (`colors`) — ten color-identification rounds.
11. Percorso lampo (`path-memory`) — growing path on 3×3 grid.
12. La parola segreta (`secret-word`) — letter-by-letter word guessing.
13. Somma bersaglio (`target-sum`) — choose two cells matching a sum.
14. Più alto o più basso (`higher-lower`) — predict number direction.
15. Corsa numerica (`number-race`) — ten timed arithmetic questions.
16. Fondi le tessere (`merge-2048`) — 4×4 tile-merging puzzle.

The files contain actual gameplay code and the game index mounts the prototypes. They are local/browser prototypes, not a fully certified game service. The register itself lists per-game unresolved QA such as restart/timer races, input validation, tie/terminal states, accessibility, keyboard/screen-reader labels, mobile touch accuracy, localization, save/load, security and regression coverage.

## S.2 Separate mini-game section: four implemented
The mini-game README and games index identify four standalone gameplay implementations:
- Memory Grid (`memory-grid.html`): sequence-memory on 5×5 grid.
- Reflex Arena (`reflex-arena.html`): ten reaction rounds, keyboard/touch.
- Number Sprint (`number-sprint.html`): 60-second arithmetic rounds.
- Brick Orbit (`brick-orbit.html`): brick-breaker with paddle/ball, levels, lives, pause and restart.

They are separate from the 20,000 mini-game concept records. The README says they are not certified production releases; some source checks are wired into the game test script but their execution in Node or GitHub Actions was still pending at the source-document checkpoint. No mini-game awards cash, cashback or redeemable points.

## S.3 Progress and anti-cheat limitations
- Main arcade scores and best scores are stored locally. The source register describes a cloud best-score merge through `cashup_save_game_progress`, with server allowlist, numeric bounds, SECURITY INVOKER and existing RLS.
- The live Supabase audit found that this RPC and its migration are absent from the live database. Thus cloud cross-device game progress is not currently operational despite branch code calling the function.
- The play-count merge is a maximum of client-reported cumulative counts, not a trustworthy cross-device sum. Scores are not anti-cheat verified.
- No cash, cashback or redeemable points are awarded by these prototypes.
- The separate mini-game implementations store best scores locally and do not depend on account/network.

## S.4 Verified scope versus launch gate
The 16 main arcade prototypes and four mini-game implementations are concrete playable code, unlike the 20,000 main concepts and 20,000 mini-game concepts. They are still prototypes and must not be reported as production-ready. The current policy launch gates remain 20,000,000 complete main games and 6,500,000 complete mini-games separately; current indexed counts are zero complete main games and zero playable entries in the 20,000 mini-game concept catalogue.


# Appendix T — Supabase branch implementation and CI reconciliation (24 December 2026)

## T.1 Scope and evidence boundary
This appendix records a targeted source audit of the Supabase SQL migrations, Edge Function entrypoints and GitHub Actions for PR #32 at head `90cc99203f46ef9689a3012651a05d334c57f3d6`. It is a branch-source and CI audit. It does not claim that branch migrations were applied to the live Supabase project, that secrets/providers are configured, or that money is being processed.

## T.2 Changed-file perimeter
The paginated PR filename inventory returned 538 changed paths:
- 147 under `docs/`
- 135 under `ecosystem/`
- 51 under `games/`
- 127 under `scripts/`
- 28 SQL files under `supabase/`
- 13 Supabase function files (12 function entrypoints plus one shared payment-provider contract)
These are PR changed paths, not the complete repository inventory. The broader repository snapshot previously recorded 587 tracked files; the two counts have different scopes.

## T.3 Edge Function source inventory
The branch contains these function entrypoints:
- `cashup-account-delete`
- `cashup-ad-reward-verify`
- `cashup-auction-bid`
- `cashup-commerce-cart`
- `cashup-commerce-expire-reservations`
- `cashup-commerce-orders`
- `cashup-commerce-return-review`
- `cashup-commerce-review`
- `cashup-content-moderate`
- `cashup-content-moderation-queue`
- `cashup-seller-settlement-review`
- `cashup-trust-review`
- shared `_shared/payment-provider.ts`

The reviewed source uses Supabase Auth user verification in user-facing functions and service-role clients for privileged server-side operations. The ad-reward verifier checks a provider signature and timestamp/replay window; the reservation-expiry scheduler is the sole function configured with `verify_jwt = false` and uses a dedicated cron secret. These are source observations, not a penetration-test result. Provider secrets, production deployment, webhook delivery, payout certification and operational monitoring remain separately unverified.

## T.4 Migration families observed
The changed migration set includes the global ecosystem foundation and seed, account-deletion history, expanded domain registry and 84-module registry, unified module records, reward claims, financial-core schema, trust reports, shared commerce, orders/returns/settlements, cart/tax/shipping quotes, atomic quote-to-order checkout, content governance, local-content import, business-operations import and atomic game progress. The branch also contains PostgreSQL regression tests for account deletion, commerce, financial ledger, game progress, rewards, trust reports, module-record RLS and import/governance workflows.

The financial and commerce SQL is substantial schema and server-side workflow preparation, including order/payment-intent/provider-event/wallet/ledger concepts, seller/listing, checkout, reservation, return/refund and settlement paths. Its presence does not mean an external PSP, bank, tax, shipping, KYC/KYB or payout provider is connected. No live migration or provider activation was performed during this audit.

## T.5 CI result after validator correction
For PR #32 at head `90cc99203f46ef9689a3012651a05d334c57f3d6`, four workflow runs were retrieved and all completed successfully:
- CASHUP product workspace checks — success.
- CASHUP dependency security verification — success.
- CASHUP cross-platform checks — success; its jobs included PostgreSQL account-deletion regression, shared-commerce security, orders/returns/settlements, web/PWA, financial ledger, tile-game undo, iOS project/bundle, game-progress owner isolation/RPC and trust-report security.
- CASHUP native app validation — success; `expo-check` and `android-release` jobs completed successfully.

This resolves the previously observed failing workspace-contract validator on the earlier commit after its stale game-target assertions were corrected to match the policy file: 25,000,000 full main-catalog target, 20,000,000 main launch gate, and 6,500,000 separate mini-game target/launch gate.

CI success is bounded to the jobs and code at this commit. It is not proof of a production Android release distributed to stores, an iOS App Store release, a live database migration, live payments, anti-fraud effectiveness, or end-to-end certification of all 84 modules.

## T.6 PR state and release boundary
At the same head, PR #32 remains open, draft, unmerged, with 538 changed files and 2,046 commits. No merge to `main`, production deployment, live migration, external-provider activation, payout, or binding commercial commitment was performed. The branch remains a proposed integration, not the production release.

## T.7 Remaining verification work
The following remain distinct workstreams: reconcile every branch migration against live migration history and schema; enumerate all policies, grants, triggers, RPCs and FK actions; inspect every Edge Function authorization/role boundary and negative-path test; confirm deployed function versions and secret configuration without exposing secret values; map all 84 modules to specialized UI, server routes, tables, policies, tests and live status; and verify store-distribution/release artifacts on actual target devices.


# Appendix U — 84-module registry/specification/API crosswalk (24 December 2026)

## U.1 Exact identity reconciliation
The current branch files `ecosystem/modules.json`, `ecosystem/module-specifications.json` and `ecosystem/api-contracts.json` were fetched and parsed. Results:
- Registry: 84 modules, 22 categories; readiness 1 active, 10 beta, 73 planned.
- Module specifications: 84 entries, 420 named workspace definitions (five per module); readiness 1 active, 2 beta, 81 planned.
- API contract: 84 domain models, 19 shared endpoints, and named commerce flows for marketplace, auctions, affiliate, ads and rewards.
- All 84 module IDs are unique in each corresponding list; the three ID sets match exactly. No missing or extra module IDs were found.
- Each API domain model has a generic shape with module ID, entity name, fields, operations, authorization and audit metadata. This is a declared contract, not proof of a deployed API implementation.

## U.2 Eight readiness discrepancies
The registry marks eight governance/business desk modules as beta, while their module specifications mark them planned:
`security-continuity-desk`, `international-compliance-readiness`, `notice-appeals-desk`, `anti-fraud-reward-protection`, `monetization-control-center`, `revenue-settlement-reconciliation`, `pricing-unit-economics`, `financial-commerce-reconciliation`.
This is a source-of-truth discrepancy between two registries. It must be reconciled deliberately; neither label alone demonstrates production readiness.

## U.3 Eight route discrepancies
The same eight modules use specialized HTML paths in `modules.json` (for example `/ecosystem/security-continuity-desk.html`) but shorter conceptual routes in their module specifications (for example `/security`). The other 76 module routes align. The specialized paths are the explicit registry paths; the shorter specification routes should be treated as aliases/intent until routing is confirmed. No automatic rewrite is implied by this audit.

## U.4 What the 84-module inventory proves and does not prove
The 84 IDs are consistently represented across registry, specifications and API domain-model inventory. The 420 workspaces are named workspace definitions, not 420 separately completed applications. The 84 domain models are contract records, not 84 fully implemented server APIs. Readiness counts are planning metadata, not end-to-end certification. The separate UI, business logic, persistence, authorization, moderation, provider integration, localization, accessibility, security, operations and release gates still require module-by-module evidence.

## U.5 Next crosswalk gates
For each of the 84 modules, map: registry entry; specification; API model and operations; UI route/file; specialized desk mapping; SQL tables and migration; RLS policies/grants; RPC/Edge Functions; tests; live deployment state; provider dependencies; localization/accessibility; monetization; release evidence. Record explicit `not implemented` or `not deployed` where no evidence exists rather than inferring readiness.


## Appendice D — riconciliazione 24/12
Fonti: CASHUP_OPPORTUNITY_TO_MODULE_CROSSWALK_2026-12-24.md (f01aed9f25ec141d7c0e8c3baf41c02ef29c8d24); CASHUP_HISTORICAL_PR_RECONCILIATION_2026-12-24.md (1f9ff00269f25c950f15b79e25e47e65ad541726).

I 30 prodotti restano distinti, tutti proposti/non validati: Campaign Measurement Studio, Affiliate Operations Hub, Partner Directory & Leads, Creator Commerce Kit, Sponsored Placement Manager, Merchant Feed Optimizer, Incrementality Test Planner, Local Business Growth, Deal & Coupon Attribution, Newsletter Affiliate Desk, B2B RFQ Exchange, Subscription Referral Manager, Post-Purchase Discovery, Publisher Revenue Dashboard, Creator Rights Licensing, Retail Media Campaign Desk, Affiliate Quality Monitor, Global Campaign Localizer, Event Sponsor Exchange, Energy Upgrade Leads, Home Services Marketplace, Travel Experience Affiliates, Food & Hospitality Media, Sports Club Sponsor Manager, Repair & Reuse Referrals, SaaS Affiliate Marketplace, API Partner Exchange, Creative Testing Desk, Consent Preference Manager, Affiliate Settlement Reconciliation. Cinque cluster: advertising; affiliate/settlement; commerce/local/B2B; creator/IP; verticali/internazionale/trust. Servizi condivisi proposti: registry partner/campagne, attribuzione, ledger, consenso, qualità, settlement. Nessuna validazione commerciale implicita. Test proposti su dati sintetici per measurement, placement, directory, newsletter, sponsor sport; evidenze buyer e pricing necessarie prima di pilot.

PR #1: brain/ assente dal ramo di integrazione secondo audit; 550 profili non agenti attivi. PR #3: mancano GAME_PROGRESS.md e database/player_progress_saves.sql; storico DB da riconciliare prima di modifiche. PR #25: workflow diagnostico storico parzialmente sostituito; campione 20 passi reali / 38 contati, non certificato. PR #26/#19: workflow storico non copiato, controlli da confrontare. PR #7/#6: prebuild iOS non equivale a build nativa simulator; nessuna prova di IPA firmato. PR #10: fonti archiviate, non contratti. PR #28: un file unico già presente; #27 percorsi presenti; #29/#16/#15/#13/#12/#8/#5 percorsi presenti, equivalenza contenuti da verificare. PR #32 draft non merged nello snapshot.

Ricerca Library/conversazioni: trovata scheda tecnica 19/11 e guida primo passaggio; non prova recupero integrale delle chat. Restano da confrontare fonti economiche e cataloghi originali e verificare copertura delle conversazioni. Non certificare recupero assoluto senza inventario delle fonti e verifica di copertura.


## Appendice E — fonti master e opportunità (24 dicembre)
Fonti lette: docs/CASHUP_MASTER_PLAN.md (51c03529aa3d81165ba7db53abf32320dc278261), docs/CASHUP_ECOSYSTEM_BLUEPRINT.md (26af3b4a1aed9da6599991da036149a22e960a0e), docs/DEVELOPMENT_REGISTER.md (ff30d1989fe35e549758016c33ee4d6f23160039), docs/CASHUP-NEW-MONETIZATION-120-OPPORTUNITIES-2026-12-21.md (c98d8c8168b46f43326b485195927e90060f9e5d), docs/CASHUP-5000-PROFIT-FOCUSED-GLOBAL-OPPORTUNITIES-2026-12-21.md (e8d962c27f7be4a9963e26a06a052c3a2a1a17d9).

Master Plan: obiettivo storico 25–30k euro netti/mese, poi 300k primo mese come ambizione non previsione, distinguere fatturato/margine/utile. Scenari con utenti, conversioni, valore medio, partner, volumi. Core separa punti, crediti promozionali, cashback pending/confermato, premi e pagamenti; ledger con causale, fonte, stato, timestamp, idempotenza e riferimento esterno. MARKET affiliato senza stock/spedizioni distinto da SELLER; ruoli acquirente, venditore, creator, giocatore. Moduli condivisi: sessioni, profili, consensi, notifiche, referral, reputazione, supporto, privacy, analytics, attribuzione, antifrode, audit, configurazione regionale. Non confondere demo con operatività.

Registro: target documentato 25M giochi catalogo principale, almeno 20M completi e testati al lancio, 6,5M mini separati completi; concept non giochi. 20k concept, 100 categorie con voci e 500 pianificate, 15 prototipi nello snapshot del registro (confrontare aggiornamenti successivi). STEPS 100 punti giornalieri come regola in sviluppo; wallet reale, referral monetario, redemption e offerte non operativi nello snapshot.

Opportunità: 120 idee in 12 verticali (commerce media, servizi locali, travel/mobilità, casa/energia, SaaS B2B, formazione, amministrazione, creator/editoria, gaming, food/beauty, industria/logistica, riparazione/riuso). Candidati da verificare: Teleport Affiliate, Keeper/Norton/AdGuard via Admitad, Eviqo, Adscend, RevU, Offerwall.GG, Unity Tapjoy, Google Ad Manager Offerwall. Non sono partnership attive. Condizioni e paesi da verificare prima di qualsiasi uso.

Catalogo distinto 5.000 ipotesi in 100 settori, 50 ciascuno, dieci shard in ecosystem/profit-opportunities/ e indice ecosystem/profit-focused-global-opportunities-2026-12-21.json. Priorità SaaS ricorrente, licensing IP, commissioni marketplace, lead con consenso, sponsored visibility, analytics/formazione. Per ogni idea buyer, pattern, monetizzazione, punteggio qualitativo, cluster geografico e metodo di validazione. Non sommare automaticamente con altri cataloghi. Gate: 10 buyer, 5 alternative, disponibilità a pagare, canale acquisizione, margine/CAC/supporto/churn, privacy e norme locali. Test npm run test:profit-focused-opportunities verifica integrità, non domanda o redditività. Fonti master e blueprint sono storiche; non sovrascrivono decisioni più recenti. Nessun contatto, spesa o deploy da questa appendice.


## Appendice V — Audit integrale dei 5.000 record opportunità

Letti e analizzati tutti i dieci shard dell'indice, non solo il riepilogo. Conteggi strutturali (non validazione commerciale):

```json
{
  "records": 5000,
  "uniqueIds": 5000,
  "categories": 100,
  "uniqueTitles": 5000,
  "models": {
    "subscription": 3000,
    "lead-fee": 500,
    "commission": 500,
    "premium": 500,
    "licensing": 500
  },
  "monetization": {
    "b2b-saas": 1000,
    "automation": 500,
    "monitoring": 500,
    "comparison": 500,
    "marketplace": 500,
    "workflow": 500,
    "analytics": 500,
    "training": 500,
    "licensing": 500
  },
  "fields": [
    "id",
    "category",
    "title",
    "customer",
    "proposedProduct",
    "monetization",
    "revenueModel",
    "revenuePotentialScore",
    "priority",
    "geography",
    "validation",
    "status",
    "readiness",
    "humanApprovalRequired",
    "legalAndDataReviewRequired",
    "noGuaranteedRevenue"
  ],
  "shards": [
    {
      "path": "ecosystem/profit-opportunities/sector-opportunities-01.json",
      "sha": "b1679cd20a2ab48e4267ee2fcf334ddca1759696",
      "records": 500
    },
    {
      "path": "ecosystem/profit-opportunities/sector-opportunities-02.json",
      "sha": "df1df56233750a4a6dbb6e83e4c7abb36a7a7cfd",
      "records": 500
    },
    {
      "path": "ecosystem/profit-opportunities/sector-opportunities-03.json",
      "sha": "66445e0ec5f0c66c42582cbc1a481a889648a50c",
      "records": 500
    },
    {
      "path": "ecosystem/profit-opportunities/sector-opportunities-04.json",
      "sha": "55025b56b7e9d9f3f353fd0cf475c57b5914ca63",
      "records": 500
    },
    {
      "path": "ecosystem/profit-opportunities/sector-opportunities-05.json",
      "sha": "bd0785e1b1afc80d811f2a9c2fffb70b59811644",
      "records": 500
    },
    {
      "path": "ecosystem/profit-opportunities/sector-opportunities-06.json",
      "sha": "aa6802706361c17884e300a2891d5c00f28d98a2",
      "records": 500
    },
    {
      "path": "ecosystem/profit-opportunities/sector-opportunities-07.json",
      "sha": "ffe8c2b57b3c9da6d1c51371e89d84f3dc9bcb15",
      "records": 500
    },
    {
      "path": "ecosystem/profit-opportunities/sector-opportunities-08.json",
      "sha": "bbb0321300c590b44b050e6eb91a6c0956e2d3f7",
      "records": 500
    },
    {
      "path": "ecosystem/profit-opportunities/sector-opportunities-09.json",
      "sha": "7184a7e03fdaa2690c45d418122c7db24f46019d",
      "records": 500
    },
    {
      "path": "ecosystem/profit-opportunities/sector-opportunities-10.json",
      "sha": "a45368bfe5f921b04834bb161f1b84e885d65fd9",
      "records": 500
    }
  ]
}
```

Il catalogo è un backlog di ipotesi, non un portafoglio di prodotti già implementati o di ricavi. Le categorie e i titoli unici non dimostrano unicità semantica. Per ogni opportunità restano da verificare domanda, concorrenza, costi, compliance e collegamento ai moduli; nessuna attivazione o spesa autorizzata. I blob SHA identificano le fonti effettivamente lette.


## Appendice W — Recupero conversazioni storiche: universo motoristico e roadmap iniziale

Fonti: conversazioni CASHUP del 17 e 20 novembre 2026 recuperate tramite ricerca storica. Il 17/11 repository pubblico giuseppe85ch-hue/cashup, commit 7c57868, index(2).html da rinominare index.html e pubblicare via Cloudflare Pages senza alterare il codice: decisione storica, non istruzione di ripetere il deploy.

Il 20/11 richiesta di universo motoristico immediato CASHUP MOTOR, MOTOR CLASSIC, RALLY, 4X4; auto storiche e moderne, restauro e tuning; moto MotoGP, motocross, enduro; offshore e vela. Campionati regionali/nazionali/continentali/mondiali, carriera, tornei, sfide live e amici, circuiti, montagna, strada e rally. Proposta storica di denominazioni MOTOR CLASSIC, RALLY, 4X4, MOTO GP, MOTOCROSS, ENDURO, OFFSHORE, SAILING; eventuali marchi e contenuti di terzi richiedono diritti. Da confrontare con implementazioni effettive: non prova di giochi pronti.

Roadmap storica 26 prodotti (20 specializzati, 5 AI, piattaforma centrale), web/Android/iOS. Non sostituisce la successiva tassonomia di 84 moduli: conservare entrambi i livelli e riconciliare le corrispondenze. Stato del 20/11: web/PWA verificati allora, Android in verifica, iOS in preparazione; accessi, contapassi, giochi, ricompense, wallet e integrazioni da completare. Stato storico non equivalente allo stato attuale.

Decisioni 14/12: prodotti quotidiani utili e profittevoli, ricerca a 360 gradi, espansione globale e prodotti separabili con IP CASHUP; nessun investimento o servizio a pagamento senza approvazione specifica. La ricerca storica è parziale e non certifica l'intero archivio delle conversazioni.


## Appendice X — Inventario ricorsivo aggiornato del repository e verifica dei master (24 dicembre 2026)

### X.1 Snapshot Git verificato
Snapshot ricorsivo GitHub del commit `2ef9ed4b2360be513a0c1f7e9b326367ac2a56f7` sul ramo `integration/cashup-main-sync-2026-12-24`: 627 oggetti totali, 40 directory e 587 file; risposta API `truncated=false`. Sono presenti 177 file sotto `docs/` per 2.009.086 byte complessivi. Distribuzione dei 587 file per estensione: 181 Markdown, 131 JSON, 120 CJS, 71 HTML, 21 JS, 13 TS, 9 MJS, 28 SQL, 5 YAML, 3 Kotlin, un SVG, un CSS, un PNG, un webmanifest e un TOML. Directory di primo livello e principali aree: agents, assets, autocare, docs/archive/pr10-source, ecosystem (inclusi 10 shard profit-opportunities e aree ad-affiliate), games/mini-games, governance, localpost, monetization, plugins/native, reputai, scripts, security, supabase (functions, migrations, tests). Il conteggio 523 file riportato da un audit cumulativo precedente è una fotografia storica più vecchia, non il conteggio di questo head.

### X.2 Master documenti aperti e verificati in questa tranche
Sono stati aperti e analizzati contenuti e intestazioni di: `CASHUP_MASTER_ECOSYSTEM_SPEC_2026-12-24.md` (83.073 caratteri); `CASHUP_COMPLETION_BLUEPRINT.md`; `CASHUP_CUMULATIVE_ECOSYSTEM_AUDIT_2026-12-24.md`; `CASHUP-EXECUTION-STATUS-2026-12-24.md`; `CASHUP_OPPORTUNITY_PORTFOLIO_AUDIT_2026-12-24.md`; `CASHUP-360-AUDIT-AND-LAUNCH-GATES-2026-12-14.md`; `CASHUP-EVERYDAY-ESSENTIAL-PRODUCTS.md`; `CASHUP-FRAGRANCE-AND-GLOBAL-PAYMENTS-ECOSYSTEM.md`; `CASHUP-INTERNAL-GAME-FACTORY-ROADMAP.md`; `CASHUP_MASTER_REGISTRY_INDEX_2026-12-15.md`; `CASHUP_INCEPTION_SOURCE_RECOVERY_2026-11-17_TO_2026-12-24.md`; `CASHUP_RECOVERY_LEDGER_2026-12-23_24.md`. Questo elenco indica lettura effettiva di questi documenti, non di ogni singolo file nei 177 documenti.

### X.3 Perimetro integrato e dettagli che non devono perdersi
Il master spec articola 33 divisioni economiche, fra cui MARKET, LUXURY, DEALS/DEAL VIP, SELLER, LIVE, ARCADE/GAMES, MOTOR, FISHING, KIDS, SPORTS, SIM, SOCIAL, CREATOR, MEDIA, MUSIC, TRAVEL, FOOD, HOME, JOBS, CONNECT, STUDIO, TRANSLATE, AI/BRAIN/LABS/AGENTS, MACHINES & MOBILITY, Fragrance, Electronics & Technology, Electric Motors & Powertrain, Advertising & publisher network, Affiliate & partner commerce, Internationalization & localization, Trust/safety/legal/operations, Universal customization, Maps/discovery/recommendations. Il registry API e la specifica restano 84 moduli, un livello diverso dalle 33 divisioni.

Il catalogo Machines & Mobility elenca 326 concept in 16 famiglie e registra 73 ulteriori concept motorsport (rally, motorsport USA, drag racing 1/8, 1/4, 1/2 e 1 miglio, famiglie NASCAR/ELECTRIC/DAKAR e propulsione elettrica trasversale). Sono marcati backlog/non implementati; marchi, loghi, veicoli, circuiti, eventi e likeness richiedono diritti. Personalizzazione universale non trasforma concept in giochi.

I prodotti CASHUP Everyday comprendono strumenti digitali per casa/bollette/risparmio, spesa e dispensa, organizzazione, accessibilità, animali e mobilità; hardware e prodotti fisici restano da investigare, con gate su domanda, fornitori, logistica, sicurezza e compliance. Fragrance è una linea discovery/commercio/marketplace e possibile private label futuro; Pay Network è un livello checkout con provider autorizzati, senza custodia fondi né prestazione autonoma di servizi regolamentati. Non sono servizi live né contratti attivi.

### X.4 Stato giochi e fabbrica interna
La roadmap della fabbrica interna impone progettazione, codice, test e manutenzione CASHUP; vieta acquisto di sviluppo esterno a pagamento. Una voce conta come gioco solo se eseguibile, giocabile end-to-end, con salvataggi ove previsti, test e approvazione. La roadmap in quel documento menziona 2.000.000 schede/progetti e 1.000 giochi completi al lancio; registri più recenti documentano target diversi (25M catalogo principale, 20M completi/testati e 6,5M mini completi separati). Non fondere target storici: conservare data e autorità di ciascuna decisione. Audit corrente già registrato: 20.000 concept canonici principali non giocabili, 20.000 mini concept non giocabili, 16 prototipi arcade e quattro mini implementazioni prototipali, non produzioni certificate.

### X.5 Blocchi e limiti confermati dai master
L'audit cumulativo e lo stato operativo indicano che: PR #32 resta aperta, draft e non merged; CI e test statici non provano rilascio; iOS non è IPA firmato/TestFlight/store; Android richiede artefatto e verifica fisica; cancellazione account necessita test E2E e pulizia Storage/relazioni; privacy/termini sono bozze con dati titolare, retention, vendor, basi giuridiche e revisione mancanti; migrazioni branch non sono deploy live; ads, affiliate, cashback, payout e pagamenti non sono attivi; giochi non raggiungono i target di completezza; BRAIN 550 profili pianificati, zero agenti validati/operativi. Nessuna spesa autorizzata, nessun contatto/contratto/merge/deploy da questa tranche.

### X.6 Riconciliazione cataloghi opportunità
Il portfolio audit conteggia 5.000 opportunità profit + 1.230 cataloghi complementari e distingue separatamente due cataloghi ad/affiliate da 500 record ciascuno, per un totale documentale aggregato di 7.230 nel confronto descritto. Non è un conteggio di prodotti unici: deduplicazione semantica completa e confronto incrociato integrale non conclusi. La precedente appendice V ha analizzato direttamente i 5.000 record profit, trovando 5.000 ID e titoli distinti e 100 settori.

### X.7 Stato della PR al commit snapshot
La PR #32 è stata letta tramite GitHub: stato open, non merged, head `2ef9ed4b2360be513a0c1f7e9b326367ac2a56f7`, base `main`, titolo “CASHUP: integrazione sicura main + ecosistema completo”. La descrizione ribadisce nessun deploy, migrazione Supabase live, pagamento, pubblicazione o attivazione provider. La branch è dunque un'integrazione in revisione, non il rilascio del prodotto.

### X.8 Limite di copertura di questa tranche
Il recupero è più ampio ma non ancora un inventario decisionale uno-a-uno di tutti i 177 documenti, tutti i 587 file, tutti i record JSON, tutti i thread PR e tutte le conversazioni. Le fonti storiche recuperate nella Library sono solo parziali; il master stesso distingue recupero documentale da trascrizione integrale delle chat. Il completamento assoluto non può essere attestato sulla base di una fotografia Git o di un dossier, finché ogni fonte e requisito non sia riconciliato e ogni implementazione verificata.


## Provenance correction — quantitative game targets (24/12/2026)

The current direct-user decision recovered from 21 December 2026 23:34 UTC is **more than 25 million** main-catalogue games; the user explicitly said that 25 million is no longer sufficient. Do not interpret the 25,000,000 procedural variant index in `games/procedural-catalog.js` as 25 million distinct complete games. Exact final total and upper ceiling remain unspecified. No direct user-defined numerical main-game launch gate has been recovered; every game actually included in launch scope must be complete, playable, tested and approved.

The separate mini-game section target is **20,000**, excluded from the main total. The previously documented 6,500,000 mini-game target and 20,000,000 main-game launch gate were assistant-generated reconstructions, not primary user decisions; they have been retired from active policy. Current repository evidence remains 20,000 indexed mini-game concepts, four playable prototypes and zero release-verified mini-games.

Historical statements below that report exactly 25M, 20M at launch or 6.5M mini-games are retained as dated prior snapshots and are superseded by this correction. They must not be used as current policy.

# CASHUP — Archivio Maestro del progetto
**Versione:** 1.0  
**Data di consolidamento:** 15 dicembre 2026  
**Periodo ricostruito:** 17 novembre – 15 dicembre 2026  
**Repository:** https://github.com/giuseppe85ch-hue/cashup  
**Ramo archivio:** archive/master-history-2026-12-15

> Questo è l'indice ufficiale dell'archivio di progetto. Non sostituisce le specifiche già esistenti: le collega, ne conserva le decisioni e segnala le incongruenze. Le informazioni recuperate da estratti storici sono marcate come tali; non si dichiara una trascrizione integrale delle chat quando non è disponibile.

## 1. Regola fondamentale dell'archivio

CASHUP deve avere un archivio permanente esterno alla memoria riassuntiva della chat. La memoria di ChatGPT può aiutare a richiamare preferenze e contesto, ma non è un registro documentale completo e non garantisce la conservazione parola per parola delle conversazioni.

**Archivio di riferimento:** cartella `docs/` di questo repository GitHub.  
**Regola:** aggiungere, non cancellare. Le decisioni superate restano nella cronologia e vengono marcate come superate dalla decisione successiva. Non sovrascrivere una specifica storica senza conservare versione e motivazione.

Ogni nuova idea o decisione deve generare una registrazione con:
1. data della conversazione;
2. descrizione fedele dell'idea o richiesta;
3. autore: fondatore / proposta assistente / fonte esterna;
4. stato: proposta, approvata, modificata, respinta, sospesa;
5. divisione e prodotti coinvolti;
6. dipendenze, costi e rischi;
7. stato tecnico: idea, specificata, in sviluppo, testata, pubblicata, operativa;
8. fonte: messaggio storico, documento, commit, PR o verifica;
9. eventuale decisione successiva che la modifica.

Non trasformare mai un'idea in una funzione dichiarata operativa senza evidenza di codice, test e rilascio.

## 2. Documenti già presenti da preservare

Questi documenti esistevano già nel repository al momento del consolidamento e costituiscono fonti primarie del progetto:

- [Master Plan](CASHUP_MASTER_PLAN.md) — visione, principi, portafoglio prodotti e modello generale.
- [Blueprint dell'ecosistema](CASHUP_ECOSYSTEM_BLUEPRINT.md) — architettura e specifiche di dominio.
- [Registro di sviluppo](DEVELOPMENT_REGISTER.md) — stati tecnici e lavoro residuo.
- [Roadmap di consegna settoriale](SECTOR_DELIVERY_ROADMAP.md) — divisioni e sequenza di consegna.
- [Piano di completamento e rilascio](CASHUP_MASTER_COMPLETION_RELEASE_PLAN_2026-12-11.md) — verifiche e blocchi di lancio.
- [Ordine di esecuzione senza eliminare idee](CASHUP_EXECUTION_ORDER_NO_IDEA_DROPPED_2026-12-11.md) — priorità ricavi e preservazione della roadmap.
- [Opportunità di ricavo globali](CASHUP_EASY_START_GLOBAL_REVENUE_OPPORTUNITIES_2026-12-11.md).
- [Scansione nuove opportunità](CASHUP_NEW_REVENUE_OPPORTUNITIES_SCAN_2026-12-11.md).
- [Portafoglio motori di ricavo](CASHUP_REVENUE_ENGINE_PORTFOLIO_2026-12-11.md).
- [Architettura integrazione ricavi](CASHUP_REVENUE_INTEGRATION_ARCHITECTURE.md).
- [Espansione globale e partner](CASHUP_GLOBAL_ECOSYSTEM_GROWTH_BLUEPRINT_2026-12-11.md), [mercati e partner](CASHUP_GLOBAL_MARKET_PARTNER_EXPANSION_2026-12-11.md), [espansione worldwide](CASHUP_WORLDWIDE_PARTNER_EXPANSION_2026-12-11.md).
- [Sistema di crescita virale](CASHUP_VIRAL_GROWTH_SYSTEM_2026-12-11.md).
- [Media kit partner](CASHUP_PARTNER_MEDIA_KIT_DRAFT_2026-12-11.md).
- Le wave di contatto partner 1–11, da conservare come storico operativo e non come prova automatica di invio o accordo.

I documenti precedenti non vanno cancellati o sostituiti. Se una decisione nuova li aggiorna, creare una nuova versione o un addendum.

## 3. Origine e cronologia sintetica

### 17 novembre 2026 — avvio
- Nasce il primo prototipo web CASHUP con slogan “IL MOVIMENTO PREMIA”.
- Nucleo: Home, STEPS, ricompense, negozi/offerte, inviti, wallet e profilo.
- Repository pubblico creato: `giuseppe85ch-hue/cashup`.
- Primi file storici: README e `index(2).html`; successive varianti HTML.
- Il prototipo mostrava schermate dimostrative. Saldo, pagamenti, premi e conteggio passi non erano ancora operativi.
- Impostazione tecnica iniziale: creare lo spazio online e il backend Supabase, mantenendo costi bassi.

### 18 novembre 2026 — ampliamento settoriale e identità
- La visione si amplia a finanza, viaggi, fitness, musica/audio, foto/video, educazione, animali, immobiliare, ristorazione, moda, tecnologia, produttività, servizi locali, mobilità, ambiente e intrattenimento.
- Si delineano MARKET, LUXURY, LIVE, DEALS, SELLER, ARCADE, MOTOR, FISHING, KIDS, SPORTS, SIM, SOCIAL, CREATOR, MEDIA, TRAVEL, FOOD, HOME, AUTO, JOBS e aree AI.
- Si sviluppano idee di marketplace, offerte, vendite private, aste e affiliazioni.
- Identità grafica: verde smeraldo, verde notte, oro, bianco; logo completo e icona app distinti.
- Principio: CASHUP è un ecosistema, non una sola app di passi.

### 19–20 novembre 2026 — blueprint e verticali
- Viene redatto il blueprint dell'ecosistema.
- La piattaforma centrale deve condividere account, profilo, wallet, notifiche, preferenze, sicurezza, audit e servizi comuni.
- MARKET deve poter partire come scoperta e affiliazione di prodotti di terzi, senza stock o spedizioni gestite da CASHUP nel modello iniziale.
- SELLER e marketplace transazionale sono distinti dal semplice referral affiliato.
- LIVE deve includere eventi, live shopping e aste, con offerte lato server, regole, tracciabilità e moderazione.
- LUXURY deve curare autenticità, provenienza e venditori verificati.
- STEPS deve usare fonti salute/attività autorizzate, deduplicazione e antifrode.
- Il 20 novembre vengono richieste le divisioni motoristiche: auto storiche e moderne, circuito, salita, strada, rally, 4x4, tuning, restauro, carriera, tornei, campionati e sfide live/amici; moto, MotoGP, motocross, enduro; offshore e vela.
- Vengono elencate le 26 voci storiche della roadmap: CASHUP STEPS, MARKET, LUXURY, LIVE, DEALS, SELLER, ARCADE, MOTOR, FISHING, KIDS, SPORTS, SIM, SOCIAL, CREATOR, MEDIA, TRAVEL, FOOD, HOME, AUTO, JOBS, BRAIN, LABS, STUDIO, TRANSLATE, AGENTS, oltre alla piattaforma CASHUP centrale secondo il conteggio riportato. Il conteggio storico e il numero delle etichette vanno riconciliati senza inventare moduli mancanti.

### 21–23 novembre 2026 — espansione e documentazione
- Si sviluppano ulteriori idee musicali e contenuti digitali, compreso il riconoscimento dei brani.
- Sono conservati asset e tavole grafiche del brand del 18 e 22 novembre.
- Compare CASHUP CONNECT nella roadmap e nella rappresentazione del brand: va mantenuto come modulo storico; descrizione funzionale da recuperare.
- La roadmap del 23 novembre viene descritta come documento di 172 righe.
- Una prima proposta di 20 giochi al lancio era una fase intermedia; è stata poi superata da obiettivi di lancio più ampi.
- In una fase storica viene indicato un tetto di 100 punti giornalieri; la scala e le regole devono essere verificate rispetto alle successive specifiche.
- Le idee approvate si aggiungono alle precedenti: non devono sostituirle.

### Fine novembre – inizio dicembre 2026
- Il lavoro tecnico prosegue su web, Android/PWA, Supabase, autenticazione, profili, progressi, notifiche, sicurezza, sensori e cataloghi.
- Il contapassi presenta letture anomale da movimenti del braccio. Il fondatore chiede di basarsi su contapassi affidabili e stabilisce che il difetto non deve bloccare il resto del progetto.
- Si lavora su monetizzazione, affiliazioni, partner, mercati internazionali, sicurezza, release e catalogo giochi.
- I documenti di stato tecnico devono essere letti con la loro data: non usare una verifica di novembre come fotografia dello stato attuale di dicembre.

### 9–11 dicembre 2026 — ricavi e piano di completamento
- Vengono creati piani per ricavi a basso costo iniziale, pubblicità, affiliazioni, eSIM, partner, sponsor, merchant listing e B2B.
- Si definisce una strategia globale, con mercati per fasce e ingresso paese per paese.
- Viene approvata la regola “nessuna idea approvata viene eliminata”: si cambia l'ordine di esecuzione, non la visione.
- Si definiscono workstream paralleli: prodotto, sicurezza, giochi, passi, wallet, pubblicità, partnership, internazionalizzazione.
- Vengono creati media kit, pipeline partner e wave di outreach. Ogni invio o risposta va verificato singolarmente.
- Le proposte commerciali non sono contratti, e le commissioni pendenti non sono ricavi incassati.

### 12–15 dicembre 2026 — espansione ulteriore
- Il catalogo giochi viene ampliato attraverso più revisioni; la decisione più recente riportata dal fondatore è obiettivo di 2.000.000 di giochi/concept e 1.000 giochi completi al lancio.
- Il 14 dicembre il fondatore chiede di creare software proprietari, giochi, Music ID, strumenti immagini e video personalizzati, strumenti PDF/Word/Office, marchi, invenzioni, codice e know-how da proteggere e commercializzare.
- Viene richiesta analisi di Google Play, Apple App Store, Huawei AppGallery e altri portali per identificare bisogni, carenze e opportunità.
- Vengono ampliate le aree quotidiane, i software B2B, l'AI aziendale, pagamenti, sicurezza, accessibilità, formazione, procurement, edifici, energia e servizi.
- Si registrano un catalogo di 56 opportunità e una successiva aggiunta di 44; l'elenco completo delle singole 100 voci deve essere recuperato e riconciliato. Non inventare le voci mancanti.
- Il fondatore ribadisce che CASHUP deve essere concepito in prospettiva internazionale e di grande crescita, ma con spese controllate.

## 4. Portafoglio prodotti e divisioni da preservare

### Core e engagement
CASHUP Core, STEPS, Rewards, Points, Levels, Wallet, Missions, Club, Price, Connect, Referrals, Events, Mystery Box, Calendar, Hall of Fame, nearby stores/map, notifications, profile, account, privacy, support, audit e anti-fraud.

### Commerce
MARKET, LUXURY, LIVE, DEALS, SELLER, Auctions, affiliate shopping, price comparison, coupon/deal discovery, private sales, merchant listings, seller tools, product catalog, local offers, wholesale, procurement, resale, rent, digital goods, corporate gifts, product passport, repair network.

### Entertainment
ARCADE, GAMES, MOTOR, MOTOR CLASSIC, RALLY, 4X4, MOTO GP, MOTOCROSS, ENDURO, OFFSHORE, SAILING, FISHING, KIDS, SPORTS, SIM. Preservare sia giochi rapidi sia esperienze lunghe, single player e multiplayer, carriera, tornei, campionati, sfide con amici e live, matchmaking, gruppi e modalità accessibili.

### Social e creator
SOCIAL, CONNECT, CREATOR, community, amici, squadre, gruppi, condivisione, creator pages, live, contenuti, campagne e commercio creator.

### Media e creatività
MEDIA, MUSIC, MUSIC ID, podcast, video, video musicali, audiolibri, libri digitali, enciclopedie, IMAGE STUDIO, VIDEO STUDIO e strumenti di creazione. Riconoscimento musicale da distinguere da riproduzione/distribuzione, che richiede licenze.

### Vita quotidiana e servizi
TRAVEL, FOOD, HOME, AUTO, JOBS, finance, fitness/wellness, beauty, perfumes, pets, real estate, restaurants, fashion, technology, productivity, local services, mobility, environment, education, tickets/events, home energy, family organizer, pantry, shopping list, subscription management, warranty/repair e strumenti per professionisti.

### Produttività e software
OFFICE, PDF, Word, spreadsheets, presentations, universal file rescue, file conversion, document tools, Life Admin, Intent-to-Outcome, Meeting Memory, Price & Contract Clarity, Data Portability, Repair Before Replace, Accessibility Twin, Product Passport.

### Business e AI
Business OS, B2B software, Agent Control Room, Payment Reconciler, Payment Match, Field Crew, Knowledge Handover, Returns Router, Accessible Commerce, Care Shift, Quote to Cash, Cashflow Radar, Expense Evidence, Customer Deposit, Late Payment Desk, Micro ERP Connect, Profit per Job, Tender Radar, AI Billing Guard, AI Permission Vault, AI Output Review, AI Trace, AI Model Router, AI Fallback, AI Knowledge Sync, AI Contract Monitor, Access Review, Vendor Risk File, Phishing Drill, Recovery Drill, Device Lifecycle, Incident Communicator, Data Retention Map, Service Status Page, Product Data Hub, Marketplace Sync, Trade Document Kit, Landed Cost Estimator, Supplier Onboarding, Warranty Network, Product Repair Passport, Reseller Portal, Building Desk, Building Meter, Solar Return, Leak Response, Home Maintenance Score, Waste Pickup, Shared Facility, Construction Log, Plain Language, Form Accessibility, Skill Path Builder, Care Visit Log, Interpreter Desk, Public Form Guide.

### AI ecosystem
AI, BRAIN, LABS, STUDIO / AI STUDIO, TRANSLATE, AGENTS. La visione espressa include 15 milioni di agenti come obiettivo architetturale e 10.000 inizialmente attivi/istruiti come obiettivo richiesto; non dichiarare questi numeri come agenti realmente operativi. Nei controlli tecnici risultavano 550 schede/ruoli pianificati, non runtime attivi.

## 5. Decisioni economiche e vincoli non negoziabili

- CASHUP deve generare ricavi; non distribuire denaro senza una fonte.
- Nessun regalo in denaro agli utenti senza finanziamento verificato.
- Nessun cashback a carico di CASHUP: eventuali benefici economici devono essere finanziati dal partner e regolati da accordi.
- Monetizzazione: pubblicità, affiliazioni, offerwall solo se ammesso, rewarded video facoltativi e verificati, missioni sponsorizzate, eventi, paid listings, seller tools, commissioni, B2B SaaS, licenze, API, VIP, abbonamenti, cosmetici e pacchetti digitali.
- Preferire opzioni gratuite o variabili, ricavi senza inventario/spedizione e pilot prepagati; verificare costi, soglie, commissioni, storni, requisiti e vincoli.
- Nessuna spesa, deposito, canone, esclusiva, minimo garantito, pubblicità a pagamento o contratto senza approvazione esplicita.
- Budget indicato per gennaio 2027: 2.000 euro complessivi, comprese spese di costituzione.
- Ripartizione approvata degli utili distribuibili dopo costi, imposte e riserve obbligatorie: 30% compenso fondatore, 25% sviluppo, 20% riserva aziendale, 15% marketing/acquisizione, 10% innovazione.
- Non confondere fatturato, incasso, commissioni pendenti, margine e utile netto.

## 6. Mercati e internazionalizzazione

Mercati nominati con particolare interesse: UAE, Arabia Saudita, Kuwait, Qatar, Giappone, Singapore, Cina, Stati Uniti, Regno Unito ed Europa. La strategia globale include anche altri paesi di Europa, MENA, Asia, Nord America, America Latina, Africa e Oceania.

Requisiti: lingue, valute, formati locali, RTL, pagamenti locali, partner locali, assistenza, privacy, fiscalità, store policy e licenze. La Cina richiede un percorso di ingresso separato. Architettura internazionale non equivale a disponibilità legale o commerciale immediata in ogni paese.

## 7. Stato tecnico: fotografia storica, non certificazione odierna

Riferimenti tecnici disponibili:
- sito pubblicato: https://cashup-859.pages.dev/
- repository: https://github.com/giuseppe85ch-hue/cashup
- PR #28: https://github.com/giuseppe85ch-hue/cashup/pull/28

Nei documenti e nei controlli storici risultano web/PWA, Supabase Auth e profili, tabelle RLS, cataloghi giochi e prototipi, notifiche e bridge nativo in varie fasi. Il livello di verifica cambia per data e ramo.

Problemi e blocchi da non occultare:
- contapassi: falsi positivi da movimenti del braccio; non deve bloccare il resto ma non deve generare premi finché non è affidabile;
- wallet, premi, cashback, prelievi e pagamenti non sono da considerare operativi senza provider, ledger, verifica e test;
- provider pubblicitari e callback non devono essere considerati attivi senza credenziali/configurazione e test;
- giochi catalogati/concept non equivalgono a giochi completi; punteggi client non equivalgono a risultati antifrode;
- privacy policy, termini, cancellazione/esportazione dati, moderazione, minori, sicurezza e localizzazione sono prerequisiti di rilascio;
- Android e iOS richiedono test su dispositivi reali e procedure di distribuzione;
- non attivare runtime agenti o spese automatiche senza controlli e approvazioni.

**Incongruenze storiche da riconciliare:** README del ramo main consultato durante il consolidamento descriveva 10.000 concept, 600 categorie previste e quattro prototipi giocabili; la decisione più recente del fondatore è 2.000.000 concept e 1.000 giochi completi al lancio. I numeri di catalogo devono essere versionati per data e stato, non mescolati. Analogamente, le vecchie schede tecniche di novembre non vanno usate per descrivere lo stato MFA o backend di dicembre senza un controllo aggiornato.

## 8. Registro delle lacune da recuperare

Questa ricostruzione NON è una trascrizione integrale di tutte le chat. Restano da recuperare e verificare:
- tutte le singole idee delle conversazioni non presenti nei frammenti storici disponibili;
- elenco completo e originale delle 56 opportunità e delle successive 44;
- tutte le idee musicali e relative conversazioni originali;
- elenco dettagliato di giochi, categorie, meccaniche e concept;
- tutte le richieste su brand, prodotti, profumi, moda, lusso e beni quotidiani;
- roadmap storiche complete (inclusa quella descritta come 172 righe);
- significato funzionale originario di CONNECT e di ogni modulo con sola etichetta;
- email effettivamente inviate, destinatari, risposte, candidature, contratti e stato di ogni partner;
- ogni singola modifica UI/UX, schermata, bug e approvazione;
- differenze tra main, rami, PR e deploy.

Le lacune devono essere colmate solo con fonti storiche o documenti verificabili. Non inventare contenuti per far apparire completo il registro.

## 9. Procedura obbligatoria di aggiornamento

A ogni nuova sessione CASHUP:
1. leggere questo Archivio Maestro e i registri specifici pertinenti;
2. acquisire le nuove idee e decisioni emerse nella conversazione;
3. aggiungere una voce datata al registro append-only;
4. aggiornare l'indice solo con collegamenti e stato, senza cancellare la storia;
5. aggiornare il registro tecnico solo dopo verifica di codice/test/deploy;
6. conservare le decisioni superate come storico e indicare la decisione sostitutiva;
7. comunicare al fondatore il commit e il collegamento al documento aggiornato.

Se non è stato effettuato un commit, non dichiarare che l'archivio è stato aggiornato.

## 10. Stato di questo consolidamento

Questo documento è il primo indice maestro ricostruito il 15 dicembre 2026 sul ramo `archive/master-history-2026-12-15`. Contiene il perimetro e le decisioni verificabili recuperate dai documenti del repository, dai frammenti storici e dal contesto disponibile. È un archivio consolidato iniziale, non ancora il recupero integrale parola per parola di tutte le conversazioni.


## 8. Aggiornamento master — recupero dall'origine del progetto al 24 dicembre 2026

È stato aggiunto il registro consolidato `docs/CASHUP_MASTER_RECOVERY_INCEPTION_TO_2026-12-24.md`. Copre la storia ricostruita dal 17 novembre 2026, l'intero inventario ecosistema, i vincoli economici/IP, lo stato tecnico, i workstream e la precedenza delle decisioni. Non sostituisce questo archivio né i documenti sorgente: li collega e conserva le discrepanze. La decisione giochi più recente è normalizzata in 25.000.000 giochi principali complessivi, gate di lancio 20.000.000 completi e 6.500.000 mini-giochi separati; `games/catalog-policy.json` è stato aggiornato di conseguenza. Questo è un registro ricostruito dalle fonti disponibili, non una trascrizione integrale di ogni messaggio.

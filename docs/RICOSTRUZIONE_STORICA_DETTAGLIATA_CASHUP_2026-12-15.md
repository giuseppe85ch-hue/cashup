# CASHUP — Ricostruzione storica dettagliata, volume II
**Periodo:** 17 novembre – 15 dicembre 2026  
**Data redazione:** 15 dicembre 2026  
**Riferimento:** Archivio Maestro CASHUP del 15 dicembre 2026  
**Scopo:** ricostruire cronologicamente il progetto, integrando documenti di repository, specifiche e frammenti di conversazioni storiche.

> Questo documento è una ricostruzione documentale basata sulle fonti recuperabili. Non è la trascrizione integrale di tutte le chat. Le informazioni non documentate sono segnalate come lacune. I numeri e gli obiettivi sono storicizzati: una decisione successiva non cancella la precedente, ma la supera.

## 0. Come leggere il documento
- **Richiesta/decisione utente:** requisito espresso dal fondatore.
- **Proposta progettuale:** dettaglio proposto dall'assistente e poi eventualmente accettato.
- **Stato tecnico:** ciò che risulta da codice, documentazione, test o rilascio; non equivale a una richiesta.
- **Obiettivo:** traguardo futuro, non risultato raggiunto.
- **Da recuperare:** informazione non disponibile nelle fonti recuperate.

## 1. 17 novembre 2026 — nascita di CASHUP

### 1.1 Idea e nucleo iniziale
CASHUP nasce come piattaforma digitale con il claim **“IL MOVIMENTO PREMIA”**. Il primo nucleo di esperienza è:
- Home;
- CASHUP Steps / contapassi;
- Ricompense;
- Negozi e offerte;
- Invita amici;
- Wallet;
- Profilo.

La prima demo prevedeva saldo dimostrativo pari a zero, premi/pagamenti/account non attivi e profilo salvato localmente. La presenza delle schermate non significava che pagamenti, premi, contapassi reale o account cloud fossero già funzionanti.

### 1.2 Repository e prima pubblicazione
- Repository GitHub pubblico: `giuseppe85ch-hue/cashup`.
- File iniziali: `README.md` e `index(2).html`.
- La procedura indicata era rinominare il file HTML in `index.html`, eseguire il commit e collegare il repository a Cloudflare Pages.
- L'URL pubblicato che compare nella documentazione successiva è https://cashup-859.pages.dev/.
- Prima idea Android separata: wrapper WebView con login/navigazione e tasto Indietro, nome CASHUP e package iniziale riportato come `com.cashup.app`. In seguito la configurazione TWA/Expo e il package sono cambiati: non confondere i package delle fasi diverse.

## 2. 18 novembre 2026 — da app di passi a ecosistema

### 2.1 Approvazione dell'espansione
Il fondatore approva l'aggiunta ufficiale di nuovi settori e chiede sviluppo progressivo senza perdere le funzioni già previste. Le aree riportate:
- finanza;
- viaggi;
- fitness;
- musica;
- fotografia e video;
- educazione;
- animali;
- immobiliare;
- ristorazione;
- moda e bellezza;
- tecnologia;
- produttività;
- servizi locali;
- mobilità;
- ambiente;
- intrattenimento.

### 2.2 Nomi delle divisioni emersi nella prima roadmap
- CASHUP centrale;
- MARKET;
- LUXURY;
- LIVE;
- DEALS;
- SELLER;
- ARCADE;
- MOTOR;
- FISHING;
- KIDS;
- SPORTS;
- SIM;
- SOCIAL;
- CREATOR;
- MEDIA;
- TRAVEL;
- FOOD;
- HOME;
- AUTO;
- JOBS;
- BRAIN;
- LABS;
- STUDIO / AI STUDIO;
- TRANSLATE;
- AGENTS.

La roadmap è stata descritta in una fase come 26 prodotti/app (20 verticali, 5 AI e CASHUP centrale). Il conteggio esatto delle etichette va riconciliato: non aggiungere una divisione mancante per far tornare il totale.

### 2.3 Branding
Il fondatore chiede un'icona più accattivante. Emergono direzioni visive Emerald Power e Neon Energy. Nei giorni successivi viene approvata una direzione più premium, elegante e tecnologica. Palette consolidata: verde smeraldo/verde notte, oro, bianco e accenti luminosi. Icona launcher semplice e riconoscibile, senza obbligo di inserire il logo completo; logo esteso all'interno dell'app. Claim: “IL MOVIMENTO PREMIA”.

## 3. 19–20 novembre 2026 — Master Plan e blueprint dell'ecosistema

### 3.1 Visione non negoziabile
Il Master Plan del 20 novembre formalizza CASHUP come ecosistema digitale internazionale, modulare ed espandibile: piattaforma centrale, app specializzate, commercio, intrattenimento, servizi, contenuti e AI.

Principi:
- progettazione internazionale fin dall'inizio;
- lingue, valute, accessibilità e adattamento regionale;
- cataloghi ampi e ordinati, niente sezioni vuote;
- distinzione fra idee, cataloghi, prodotti realmente acquistabili, giochi giocabili, servizi attivi e offerte verificate;
- non dichiarare partnership, sconti, cashback, prezzi, premi o disponibilità senza conferma;
- preferire ricavi a basso costo marginale, infrastrutture condivise e automazione;
- massimizzare margine e utile netto sostenibili;
- aggiungere idee senza cancellare decisioni precedenti.

### 3.2 Obiettivi economici storici
Nel Master Plan compaiono due riferimenti, da trattare come obiettivi ambiziosi e non previsioni:
- primo riferimento storico: 25.000–30.000 euro netti mensili;
- ambizione successiva di pianificazione: 300.000 euro nel primo mese dopo il lancio.
È obbligatorio distinguere fatturato, margine, incassi e utile netto. Nessuno di questi importi è un risultato conseguito o garantito.

### 3.3 CASHUP Core
Servizi comuni:
- identità, account, login, recupero e sicurezza;
- profilo, lingua, paese, valuta, preferenze e consensi;
- wallet e ledger;
- punti, crediti promozionali, cashback e premi monetari separati;
- notifiche, email transazionali, preferiti e liste;
- referral, reputazione e livelli;
- supporto, reclami e centro privacy;
- analytics, attribuzione, audit e antifrode;
- feature flags, configurazione regionale e gestione contenuti.

Ogni verticale può avere UX e dati di dominio propri, riutilizzando i servizi centrali. L'account unico non deve diventare un database monolitico privo di confini.

### 3.4 MARKET: modello affiliato
Requisito di una vetrina internazionale molto ampia, simile per assortimento a un grande marketplace, ma con modello iniziale affiliate-first:
- CASHUP presenta e confronta prodotti di terzi;
- il checkout, incasso, stock, magazzino, spedizione, resi, garanzia e assistenza restano al venditore/partner;
- CASHUP riceve commissioni solo per conversioni attribuite e convalidate;
- niente acquisto di stock o gestione di magazzino/spedizione nel modello affiliato iniziale;
- API o checkout integrato si valutano solo se autorizzati e con responsabilità chiarite.

Categorie iniziali: elettronica, computer, telefoni, accessori, gaming, TV/audio, fotografia, elettrodomestici, casa, cucina, arredamento, bricolage, giardino, moda, scarpe, borse, orologi, gioielli, bellezza/cura personale, sport, outdoor, pesca, giocattoli, libri/media, auto, moto, ricambi, animali, viaggi e tempo libero.

Funzioni previste: ricerca, categorie, filtri, confronto, pagine brand/negozio, preferiti, liste, cronologia, avvisi prezzo, link affiliati tracciati, data aggiornamento prezzo/disponibilità, disclosure e ranking che distingua risultati sponsorizzati da organici.

### 3.5 MARKET venditori, SELLER e LIVE
Da non confondere con il semplice referral:
- onboarding e verifica venditori;
- profili negozio e documenti;
- catalogo, varianti, prezzi, immagini, quantità;
- inserzioni e moderazione;
- messaggistica e domande;
- ordini, pagamenti/payout tramite provider approvati;
- spedizione e tracking;
- resi, rimborsi e dispute;
- recensioni verificate;
- commissioni, abbonamenti, promozione, analytics e assistenza.

LIVE prevede:
- live shopping;
- aste al rialzo;
- prezzo fisso/acquisto immediato;
- offerte a tempo;
- lanci prodotto;
- eventi sponsor;
- collezionismo;
- eventi creator/community.

Le aste richiedono offerte autorevoli lato server, timestamp, atomicità, idempotenza, regole anti-sniping, gestione parità/latenza/disconnessioni, vincitore inadempiente, frodi e contestazioni. Nessuna asta a pagamento prima di verifiche legali e tecniche.

### 3.6 LUXURY
Orologi, gioielli, borse, moda premium, auto di lusso e collezionismo. Requisiti: autenticità, provenienza, venditori verificati, anti-contraffazione e contestazioni. Non dichiarare autentico un bene senza verifica.

### 3.7 DEALS e SELLER
DEALS: coupon, flash sale, codici, promozioni stagionali, offerte locali, missioni sponsor e cashback solo se confermato e finanziato. Ogni offerta deve avere paese, validità, condizioni, esclusioni, merchant, fonte, ultimo controllo e stato.
SELLER: strumenti SaaS per cataloghi, campagne, analytics, lead, live, promozioni e assistenza; piani gratuiti/premium da valutare in base a costi e valore.

## 4. 20 novembre — richiesta esplicita sul mondo motoristico

Il fondatore chiede che CASHUP ARCADE includa da subito un universo motoristico ampio:
- auto storiche e moderne e tutti i marchi/modelli desiderati;
- campionati nazionali, continentali e mondiali;
- carriera, tornei, sfide live e con amici;
- circuiti, montagna, strada, rally;
- cronometro, eliminazione e altre modalità;
- restauro, tuning, upgrade e personalizzazione.

Divisioni nominate:
- CASHUP MOTOR;
- MOTOR CLASSIC / restauro;
- RALLY;
- 4X4;
- MOTO GP;
- MOTOCROSS;
- ENDURO;
- OFFSHORE;
- SAILING.

Il Master Plan amplia poi la tassonomia con:
- ELECTRIC, auto elettriche;
- DAKAR / rally raid con auto, moto, furgoni, camion, quad, buggy, SSV, navigazione, tappe, assistenza e squadre;
- NASCAR / stock car, ovali, superspeedway, circuiti misti, qualifiche, pit stop, carriera e multiplayer;
- Superbike e Supersport in MOTO GP;
- motocross, supercross e freestyle;
- enduro, hard enduro, trial e rally raid;
- offshore e vela competitiva, foiling, catamarani, regate, equipaggi e tattiche.

Personalizzazione tecnica prevista: motore, turbo, aspirazione/scarico, trasmissione, trazione, differenziale, freni, sospensioni, pneumatici, aerodinamica, peso, carrozzeria, livree e interni. Ispirazione di profondità da giochi di corse noti, senza copiarne codice, grafica o contenuti. Marchi, modelli, loghi, circuiti, campionati e serie reali richiedono licenze: in attesa usare asset originali/generici autorizzati.

## 5. 20–23 novembre — STEPS, punti, giochi e CONNECT

### 5.1 STEPS e rewards
Obiettivo massimo riportato nel Master Plan: 100 punti al giorno. Scala indicativa:
- 1.000 passi = 10 punti;
- 3.000 = 30;
- 5.000 = 50;
- 8.000 = 80;
- 10.000 o più = 100.

La scala è storica e indicativa, da riconciliare con la versione finale delle regole. Fonti: Android Health Connect, Apple HealthKit e sensori compatibili. Requisiti: permessi trasparenti, deduplicazione, controllo delle origini, anomalie, dispositivi multipli, modifiche manuali, fusi orari e reset. Non attribuire punti per aprire l'app. Premi: gift card, sconti, cashback e missioni sponsor, ma solo con finanziamento e partner verificati.

### 5.2 Giochi iniziali e revisioni numeriche
Le fonti mostrano obiettivi diversi in date diverse:
- prima ARCADE con quattro prototipi: Reflexes, Memory, Math Challenge, Quick Quiz;
- proposta intermedia di 20 giochi iniziali;
- Master Plan del 20 novembre: obiettivo concettuale 10.000 esperienze e 100 categorie iniziali, con ambizioni ulteriori di 350 categorie e fino a 7 milioni di esperienze;
- documento successivo Games Roadmap: 10.000 concept preesistenti + altri 10.000 CU2, totale 20.000 concept e 100 giochi completi al lancio;
- richieste successive del fondatore: 60.000, 200.000, 800.000, 1,5 milioni e infine **2.000.000 concept/catalogo e 1.000 giochi completi al lancio**. L'ultima decisione è quella da seguire; le precedenti restano nello storico.
- il README del ramo main consultato a dicembre indicava ancora 10.000 concept, 600 categorie previste (100 popolate e 500 pianificate) e quattro prototipi. Questo è uno stato del ramo main, non l'obiettivo finale approvato.

Generi recuperati: arcade, abilità, riflessi, puzzle, logica, memoria, quiz, matematica, parole, strategia, casual, giochi da tavolo, carte, scacchi, dama, sale giochi, party/social, bambini/famiglie, motori e veicoli, ippica, pesca, sport, animali/fattorie/scuderie, gestionali, avventura, esplorazione, fantasy, mistero, fantascienza, sopravvivenza, costruzione, creatività, simulazione e multiplayer.

Esempi specifici di giochi/aree storicamente nominati:
- ippica: trotto, galoppo, ostacoli, salto ostacoli, dressage, completo, corse cavalli, gestione/allevamento cavalli e Palio di Siena;
- sport: calcio, basket NBA e italiano (anche campionati e serie minori), baseball, pallavolo, tennis, golf, nuoto, pallanuoto, atletica, ciclismo su strada/pista, Giro d'Italia, Tour de France, sci, snowboard, sport invernali, estremi e olimpici;
- veicoli: auto, moto, kart, rally, fuoristrada, camion, autobus, aerei, elicotteri, mezzi agricoli e simulatori;
- gestionali: pizzerie, bar, ristoranti, piscine, parchi divertimento, montagne russe, città, imprese e attività commerciali;
- pesca e attività acquatiche;
- avventura, survival, costruzione, esplorazione e mondi ampi.

Modalità: sessioni brevi e giochi capaci di coinvolgere a lungo; carriera, progressione, campionati, stagioni, tornei, classifiche, multiplayer, amici, squadre, gruppi, modalità libera, controlli smartphone/tablet/web e, dove opportuno, PC/controller/volante/pedaliera. Accessibilità per bambini, ragazzi, adulti e persone con disabilità. Il fondatore ha richiesto sviluppo interno: non pagare studi, freelance o creator esterni per produrre i giochi.

### 5.3 CASHUP CONNECT
CONNECT compare nelle roadmap e nei blueprint. La specifica successiva lo descrive come servizio condiviso per:
- amici, nickname, profili pubblici separati dai dati privati;
- inviti, lobby, rematch, squadre, gruppi;
- matchmaking e tornei;
- chat testuale e voce;
- presenza e riconnessione;
- anti-cheat e audit risultati;
- blocco, segnalazione, rate limit e moderazione;
- privacy granulare per visibilità, inviti, messaggi, voce e ricerca;
- protezioni minori e impostazioni conservative.

Architettura: social graph, presence, invitations, groups, matchmaking, chat, voice signaling, moderation e notifications. Costi realtime/voce da stimare; approccio proposto: MVP testuale/inviti, poi presenza/matchmaking, poi voce e tornei.

### 5.4 Giochi classici e carte (requisito documentato 22 novembre)
- scacchi, dama, backgammon, domino, dama cinese, mahjong (varianti distinte), forza 4, tris, battaglia navale, parole e puzzle competitivi;
- biliardo: 8-ball, 9-ball, 10-ball, snooker, carambola;
- poker Texas Hold'em e Omaha in modalità gratuite e tornei senza puntate in denaro nella fase iniziale;
- briscola, tressette, scopa, Scala 40, burraco, ramino e varianti regionali;
- pinnacola, canasta, Hearts, Spades, Whist, Bridge, Euchre;
- solitario, Klondike, Spider, FreeCell;
- Uno e giochi simili solo con contenuti/regole originali o licenze necessarie.
Tornei: giornalieri, settimanali, stagionali; eliminazione diretta, doppia eliminazione, gironi, round-robin, campionato a punti, Swiss system e squadre. Matchmaking per livello, lingua e latenza. Nessuna puntata in denaro come requisito; premi monetari solo dopo finanziamento, legge, regole e approvazione.

## 6. 21–23 novembre — ulteriori divisioni, roadmap e brand
- Compare una roadmap descritta come documento di 172 righe.
- CASHUP CONNECT è un nome di modulo da preservare.
- La direzione logo premium viene approvata il 22 novembre: stile D, elegante, tecnologico e premium; il fondatore lascia all'assistente la scelta esecutiva.
- Le tavole e icone brand successive includono Market, Luxury, Deals, Arcade, Travel, Food, Home, Sports, Motor, Fishing, Kids, Jobs, Media, Studio, Social, Music, Connect, Brain, Live e Agents.
- Il 23 novembre viene registrato un tetto storico di 100 punti giornalieri e la proposta intermedia di 20 giochi. Non sono numeri da confondere con i successivi obiettivi di catalogo.

## 7. Musica, media, creatività e documenti — recupero storico
Le conversazioni del 14 dicembre chiedono esplicitamente di non fermarsi al marketplace di prodotti altrui: CASHUP deve creare, possedere, proteggere e vendere software, giochi, Music ID, strumenti immagini, video personalizzati, PDF/Word, marchi, invenzioni, codice e know-how.

### 7.1 Music ID
CASHUP Music ID: identificazione di brani da un breve campione audio, titolo, artista, album e metadati; cronologia personale, preferiti, identificazione di musica ambientale e possibilità offline se tecnicamente e legalmente possibile. Fingerprinting e cataloghi autorizzati; servizi considerati in passato ShazamKit, AudD e ACRCloud, ma non risultano provider definitivamente scelti. Distinguere riconoscimento brani da riproduzione/distribuzione musicale: quest'ultima richiede diritti e licenze.

### 7.2 Audio e musica
Altre aree progettate:
- pulizia audio;
- trascrizione;
- sottotitoli;
- doppiaggio;
- sintesi vocale con consenso;
- studio audio;
- musica originale e contenuti creativi, inclusi percorsi per bambini;
- metadati, proprietà, licenze e rendicontazione diritti musicali.
Non distribuire musica non autorizzata. La lista integrale delle conversazioni musicali precedenti non è recuperata: queste sono le specifiche presenti nei documenti disponibili.

### 7.3 Immagini e video
CASHUP Image Studio: generazione/modifica immagini, illustrazioni, loghi, grafiche, promozionali, immagini prodotto, personalizzazioni, ritocco, rimozione/sostituzione sfondo, ridimensionamento, variazioni e brand kit.
CASHUP Video Studio: creazione, montaggio, personalizzazione video, animazioni, sottotitoli, voice-over, clip social, presentazioni e video aziendali. Gestire diritti di musica, immagini, voci e filmati; controlli su contenuti sintetici/manipolati e provenienza.

### 7.4 Office e documenti
PDF, Word/DOCX, Excel/XLSX, PowerPoint/PPTX, CSV, moduli, OCR, conversioni, firme tramite provider autorizzati, scansione, riassunti, traduzione, modelli e collaborazione. Requisiti: fedeltà conversione, interoperabilità, accessibilità, sicurezza e possibilità di esportare senza lock-in.

### 7.5 Media e publishing
Libri digitali, audiolibri, podcast, newsletter, contenuti formativi, enciclopedie e strumenti editoriali; calendari, fact-checking, traduzione, sottotitoli e gestione diritti. Solo contenuti posseduti o autorizzati.

## 8. 9–11 dicembre — ricavi, partner e crescita

### 8.1 Principio economico
CASHUP deve guadagnare, non regalare denaro senza copertura. Nessun cashback finanziato da CASHUP; eventuali premi o sconti devono essere finanziati dal partner e coperti da accordi. Nessun utente deve ricevere denaro per il semplice fatto di esistere o senza attività/condizioni reali.

### 8.2 Motori di ricavo
- affiliazioni e commissioni su vendite/leads convalidate;
- pubblicità display/native, interstitial in transizioni naturali e rewarded video facoltativi;
- offerwall solo se provider autorizza esplicitamente il modello incentivato;
- missioni ed eventi sponsorizzati;
- profili merchant e posizionamenti a pagamento, chiaramente etichettati;
- sponsorship dirette;
- travel/eSIM/ticket/esperienze affiliate;
- strumenti e abbonamenti SELLER;
- VIP e abbonamenti utenti con valore concreto;
- cosmetici, pacchetti e contenuti digitali non pay-to-win;
- commissioni marketplace e aste dopo conformità;
- campagne creator;
- licenze B2B/white-label, loyalty e gamification;
- SaaS, AI tools, API, servizi e licenze software.

Regole: nessun traffico o pubblico inventato; no click artificiali; no pubblicità ingannevole; non vendere dati personali; distinguere ricavo lordo, incasso, commissioni pending/approved/reversed/paid, costi, imposte e utile.

### 8.3 Ricavi a bassa frizione
Piste studiate nei documenti:
- Awin e Rakuten (approvazione, termini, eventuale deposito Awin da verificare);
- Airalo (documentazione citava programma gratuito, commissione standard pubblicizzata 10%, payout minimo $15; condizioni soggette ad approvazione);
- altre eSIM: Gigago, Roambee, Vynk, Nomad, World Mobile, SimAbove, Horizon eSIM, My eSIM Global;
- travel, hotel, mobilità, software referral;
- offerwall solo dopo approvazione scritta e controlli;
- campagne sponsor e profili merchant prepagati;
- monetizzazione pubblicitaria tramite AdMob, Unity Ads/LevelPlay o partner gestiti, da valutare su compatibilità, policy, traffico, consenso e payout.
Nessuno di questi nomi significa che CASHUP abbia un accordo attivo o ricavi già maturati.

### 8.4 Contatti partner
Nei documenti e frammenti risultano prospect o contatti relativi a DMS/Choueiri, Fluct, Dormknight, ShowHeroes, Airalo, Ubigi, Saily, Halo eSIM, Nomad eSIM, NUMU, PlanJapan, JNTO Dubai e SimAbove. Le wave 1–11 sono documenti di outreach/proposte. Non confondere bozze, email inviate, risposte, candidature e contratti. SimAbove è documentata con Gmail message ID `1a265bb7cc9e25b3`; il testo chiedeva ammissibilità per publisher nuovo, requisiti traffico, commissioni, attribuzione, top-up, payout e assenza di fee/minimi/esclusiva. Altri stati vanno verificati in Gmail prima di dire che un contatto è stato effettivamente inviato o ha risposto.

### 8.5 Crescita e marketing
Crescita organica, referral verificati, creator/community, social e contenuti localizzati; misurare attivazione, retention D1/D7/D30, uso utile, conversioni approvate, rimborsi, sponsor renewal, costo acquisizione e margine. Non ottimizzare solo installazioni o vanity metrics. Canali elencati: TikTok, YouTube, Instagram, Facebook, X, Pinterest, Snapchat, Twitch, LinkedIn e reti regionali, nel rispetto delle policy.

## 9. 14 dicembre — ampliamento a prodotti quotidiani, IP e ricerca mondiale

### 9.1 Direzione del fondatore
Il fondatore approva l'espansione verso prodotti quotidiani realmente utili, vendibili a tutti e profittevoli; chiede ulteriori idee a 360° e una prospettiva globale. Vuole che CASHUP crei e possieda software, giochi, marchi, invenzioni, codice e know-how, non soltanto promuova prodotti terzi.

Richiesta esplicita di analizzare Google Play, Apple App Store, Huawei AppGallery e altri portali per trovare problemi ricorrenti, recensioni negative, funzioni mancanti e bisogni non serviti. Questa ricerca sistematica non è ancora completata.

### 9.2 Prodotti quotidiani
Elenco recuperato:
- Home Ledger;
- Utility Watch;
- Appliance Passport;
- Home Repair Planner;
- Shared Household;
- Pantry & Expiry;
- Smart Basket;
- Meal Planner;
- Food Waste Saver;
- Household Refill;
- Daily Desk;
- Subscription Radar;
- Returns & Warranty;
- Package Hub;
- Errand Optimizer;
- Personal Vault;
- Family & Care Organizer;
- Pet Passport;
- Accessibility Companion;
- Senior Simple;
- Vehicle Wallet;
- Mobility Cost;
- Repair Match;
- Home Hub;
- Smart Labels;
- Accessibility Kit.
Priorità iniziali indicate in una proposta: Subscription Radar, Home Ledger, Office, Solo Business Kit, Pantry/Smart Basket. La priorità è proposta progettuale, non un'approvazione di sviluppo completato.

### 9.3 Mappa delle opportunità 360°
Le aree della mappa comprendono:
A. AI, agenti e automazione;
B. Create: immagini, video, audio e design;
C. Office, documenti e conoscenza;
D. Business OS;
E. Commerce, marketplace e scambi;
F. Learn, lavoro e competenze;
G. Life, casa e servizi quotidiani;
H. Mobility, Motor e Travel;
I. Health & Accessibility;
J. Games, Social ed Entertainment;
K. Trust, Security e Privacy;
L. Data, Maps e Intelligence;
M. Developer Platform;
N. Media e Publishing.

15 idee differenzianti elencate:
1. Intent-to-Outcome;
2. Life Admin Vault;
3. Universal File Rescue;
4. Accessibility Twin;
5. Small Business Autopilot;
6. Skill-to-Work Simulator;
7. Product Passport;
8. Local Capacity Exchange;
9. Universal Meeting Memory;
10. Price & Contract Clarity;
11. Repair Before Replace;
12. Personal Data Portability;
13. Creator-to-Commerce Kit;
14. Offline-First Community;
15. Verified Opportunity Radar.

### 9.4 Business OS e prodotti B2B
Business OS: CRM leggero, preventivi, fatture e flussi amministrativi con strumenti conformi; clienti, appuntamenti, turni, attività, magazzino, ordini, resi, assistenza; portale fornitori, richieste d'offerta, confronto preventivi, consegne; reputazione senza recensioni false; margini e flussi di cassa.

Il backlog 2027 include:
- AI Billing Guard;
- AI Permission Vault;
- AI Output Review;
- AI Trace;
- AI Model Router;
- AI Fallback;
- AI Knowledge Sync;
- AI Contract Monitor;
- Cashflow Radar;
- Payment Match;
- Expense Evidence;
- Customer Deposit;
- Late Payment Desk;
- Micro ERP Connect;
- Profit per Job;
- Tender Radar;
- Access Review;
- Vendor Risk File;
- Phishing Drill;
- Recovery Drill;
- Device Lifecycle;
- Incident Communicator;
- Data Retention Map;
- Service Status Page;
- Product Data Hub;
- Marketplace Sync;
- Trade Document Kit;
- Landed Cost Estimator;
- Supplier Onboarding;
- Warranty Network;
- Product Repair Passport;
- Reseller Portal;
- Building Meter;
- Solar Return;
- Leak Response;
- Home Maintenance Score;
- Waste Pickup;
- Shared Facility;
- Plain Language;
- Form Accessibility;
- Skill Path Builder;
- Care Visit Log;
- Interpreter Desk;
- Public Form Guide.

Altre opportunità 2026:
- Care Shift;
- Safe Visit;
- Medical Appointment Pack;
- Accessible Commerce;
- Voice First;
- Care Translate;
- Memory Book;
- Skill Proof;
- Micro-Apprentice;
- Shift Exchange;
- Field Crew;
- Knowledge Handover;
- Multilingual Front Desk;
- Verified Local;
- Community Procurement;
- Service Warranty;
- Event Operations;
- Tourism Host Desk;
- Audio Rights;
- Creator Localizer;
- Video Repurpose;
- Story Engine;
- Design System Factory;
- Knowledge Publisher;
- Heat Ready;
- Flood File;
- Water Leak Network;
- Solar Share Desk;
- Repair Parts Finder;
- Material Exchange;
- E-Waste Trace;
- Farm Water Planner.

### 9.5 56 + 44 opportunità
Nei frammenti del 14 dicembre risultano un catalogo di 56 opportunità e una successiva aggiunta di 44, per un totale dichiarato di 100 voci. Le aree: AI aziendale e controllo costi; pagamenti, fatture e finanza PMI; cybersecurity e protezione dati; commercio internazionale e fornitori; edifici, energia e manutenzione; accessibilità, formazione e multilingue. La lista nominativa integrale va confrontata con i file del ramo di lavoro; non ricostruirla a memoria e non chiamare ogni idea una funzione pronta.

### 9.6 Mercati
Mercati nominati dal fondatore con particolare interesse: UAE, Arabia Saudita, Kuwait, Qatar, Giappone, Singapore, Cina, Stati Uniti ed Europa. La mappa allarga lo studio a Canada, Regno Unito, India, Sud-est asiatico, America Latina e Africa. La Cina è un progetto di ingresso distinto. Requisiti: lingue, valute, RTL, pagamenti locali, hosting, dati, licenze, supporto e compliance per paese.

## 10. CASHUP BRAIN e agenti — 14 dicembre
Ambizione espressa: fino a 15 milioni di identità logiche specializzate e una prima flotta di 10.000 profili istruiti/configurati da abilitare progressivamente. Non significa 15 milioni di processi AI simultanei.

Verifica tecnica del documento BRAIN del 14 dicembre:
- progetto Supabase ACTIVE_HEALTHY;
- `public.brain_agents`: 550 record, tutti planned;
- `private.brain_agent_specs`: 550 specifiche, tutte designed;
- provider/model ID null, strumenti autorizzati vuoti, spesa massima 0;
- nessun agente AI operativo collegato a provider;
- planner gratuito in dry-run, senza chiamate modello né modifiche database;
- autonomy_enabled false;
- emergency_stop true;
- max_automated_spend_eur 0;
- approvazione umana per azioni finanziarie e ad alto rischio.

La prima flotta di 10.000 è stata suddivisa come proposta in 100 squadre da 100 profili, con ruoli in prodotto/ricerca, engineering, QA, sicurezza, crescita, vendite/partner, finanza, internazionalizzazione, giochi, supporto/accessibilità, dati e operations. La proposta non equivale a 10.000 agenti runtime attivi.

## 11. Decisioni economiche, budget e struttura del fondatore

### 11.1 Regole di monetizzazione
- CASHUP deve guadagnare, non regalare denaro.
- Nessun regalo in denaro agli utenti per il semplice fatto di utilizzare l'app.
- Nessun cashback a carico di CASHUP; solo benefici partner-finanziati, con accordo e copertura.
- Ads e affiliazioni devono essere importanti fonti iniziali, ma attivate solo con approvazione provider, policy, privacy e test.
- Offerwall e rewarded video non devono essere usati se il provider non consente esattamente il modello incentivato.
- VIP, abbonamenti, cosmetici e pacchetti possono arrivare dopo, con valore reale e senza pay-to-win.
- Nessuna spesa, canone, deposito, SDK a pagamento, contratto, esclusiva, minimo garantito, assunzione o campagna a pagamento senza consenso esplicito.

### 11.2 Budget e utili
Budget indicato dal fondatore per gennaio 2027: 2.000 euro complessivi, comprese tutte le spese di costituzione. Non è un budget libero per servizi ricorrenti o spese non approvate.
Ripartizione approvata degli utili distribuibili, dopo costi, imposte e riserve obbligatorie:
- 30% compenso fondatore;
- 25% sviluppo;
- 20% riserva aziendale;
- 15% marketing/acquisizione;
- 10% innovazione.

### 11.3 Struttura
Il fondatore ha riferito di non avere ancora partita IVA né attività registrata e ha chiesto informazioni su impresa individuale, partita IVA, SRL, amministratore/non amministratore, proprietà unica, compensi e compatibilità con la propria situazione previdenziale. Queste questioni richiedono analisi legale/fiscale aggiornata e non sono decisioni societarie formalizzate nel repository. Non assumere che CASHUP sia già una società costituita.

## 12. Stato tecnico recuperato fino al 15 dicembre

### 12.1 Web e backend
- sito pubblico https://cashup-859.pages.dev/;
- repository pubblico https://github.com/giuseppe85ch-hue/cashup;
- Supabase Auth email e tabella profiles con RLS; test login e salvataggio profilo riusciti;
- tabelle CASHUP BRAIN per tasks, agents, memory, founders, settings, approvals, audit_log;
- PWA manifest/service worker e packaging;
- build Android/Expo/TWA in varie fasi; due icone CASHUP osservate sul dispositivo dall'utente;
- dispositivo fisico: Xiaomi Poco M7 4G;
- iOS non ancora pubblicato e iscrizione Apple Developer non completata nella memoria disponibile.

### 12.2 Contapassi
Difetto ripetuto: movimenti del braccio contati come passi. Esempi storici: 15 passi da movimento del braccio; successivamente 902 passi mostrati all'apertura, 970 dopo camminata, 984 dopo movimento del braccio; 10–15 oscillazioni del braccio da sdraiato contate come passi. Health Connect risultava collegato ma la lettura non era ancora affidabile. Il fondatore ha chiesto di basarsi su contapassi funzionanti e affidabili e ha chiarito che il problema non deve bloccare il resto di CASHUP. Punti e premi devono restare sospesi per dati non verificati.

### 12.3 Giochi e cataloghi nel codice
README main consultato:
- 10.000 concept in nove file JSON;
- 600 categorie pianificate, 100 con voci e 500 pianificate;
- quattro prototipi: Reflexes, Memory, Math Challenge, Quick Quiz;
- punteggi/progressi in locale e sincronizzazione Supabase per account;
- non sono premi cash e non sono anti-cheat verificati.
Il ramo feature successivo include cataloghi fino a 20.000 concept, ma questo non raggiunge l'obiettivo più recente di 2.000.000 concept e 1.000 giochi completi al lancio. Nessun conteggio deve confondere concept, prototipo, gioco completo, QA e pubblicato.

### 12.4 Wallet, premi e pubblicità
Wallet e premi sono demo/non live. Affiliate shops e withdrawals non sono live nel README. Provider pubblicitario, app/placement ID e segreto callback non configurati; reward verifier non attivo. Pagamenti, cashback e prelievi richiedono provider conforme, ledger, KYC/AML ove applicabile, riconciliazione, antifrode, compliance e test.

### 12.5 Android/iOS e release
Il README e il piano release indicano test fisici Android e iOS da completare; iOS release non confermata. Un workflow ha registrato build Android e smoke test emulator in una fase, ma non equivale a test fisico completo. Il sito web/PWA non prova da solo il rilascio completo delle app store.

### 12.6 PR e documentazione
- PR #28: cataloghi e nuove opportunità; bozza non integrata al momento dei riferimenti recuperati; branch con nome storico `feature/cashup-200k-games-200-launch`, nome ormai superato rispetto all'obiettivo finale.
- PR #29: Archivio Maestro e registri creati il 15 dicembre sul branch `archive/master-history-2026-12-15`; 3 documenti, 297 righe aggiunte; aperta in bozza, non unita a main.
- Non dichiarare CI verde o deploy aggiornato senza controllo specifico.

## 13. Inventario delle fonti già esistenti in GitHub
Nel repository main sono stati individuati:
- `README.md`;
- `docs/CASHUP_MASTER_PLAN.md`;
- `docs/CASHUP_ECOSYSTEM_BLUEPRINT.md`;
- `docs/DEVELOPMENT_REGISTER.md`;
- `docs/SECTOR_DELIVERY_ROADMAP.md`;
- `docs/CASHUP_MASTER_COMPLETION_RELEASE_PLAN_2026-12-11.md`;
- `docs/CASHUP_EXECUTION_ORDER_NO_IDEA_DROPPED_2026-12-11.md`;
- `docs/CASHUP_EASY_START_GLOBAL_REVENUE_OPPORTUNITIES_2026-12-11.md`;
- `docs/CASHUP_NEW_REVENUE_OPPORTUNITIES_SCAN_2026-12-11.md`;
- `docs/CASHUP_REVENUE_ENGINE_PORTFOLIO_2026-12-11.md`;
- `docs/CASHUP_REVENUE_INTEGRATION_ARCHITECTURE.md`;
- `docs/CASHUP_VIRAL_GROWTH_SYSTEM_2026-12-11.md`;
- `docs/CASHUP_GLOBAL_ECOSYSTEM_GROWTH_BLUEPRINT_2026-12-11.md`;
- `docs/CASHUP_GLOBAL_MARKET_PARTNER_EXPANSION_2026-12-11.md`;
- `docs/CASHUP_WORLDWIDE_PARTNER_EXPANSION_2026-12-11.md`;
- `docs/CASHUP_PARTNER_MEDIA_KIT_DRAFT_2026-12-11.md`;
- `docs/CASHUP_MOBILE_ADVERTISING_ZERO_UPFRONT_PLAN.md`;
- `docs/CASHUP_ZERO_UPFRONT_REVENUE_PLAN_2026-12-09.md`;
- `docs/CASHUP_FAST_CASH_LOW_FRICTION_PLAN_2026-12-11.md`;
- `docs/CASHUP_GLOBAL_ESIM_PARTNER_OPPORTUNITIES_2026-12-11.md`;
- wave di outreach partner 1–11.
Nel branch feature sono stati individuati inoltre:
- `docs/CASHUP-360-OPPORTUNITY-MAP.md`;
- `docs/CASHUP-ECOSYSTEM-OPPORTUNITIES-USER-LAB.md`;
- `docs/CASHUP-EVERYDAY-ESSENTIAL-PRODUCTS.md`;
- `docs/CASHUP-GLOBAL-ECOSYSTEM-OPPORTUNITY-AND-IP-STRATEGY.md`;
- `docs/CASHUP-GLOBAL-OPPORTUNITIES-AND-NEW-MARKETS.md`;
- `docs/CASHUP-GLOBAL-OPPORTUNITY-EXPANSION-2026.md`;
- `docs/CASHUP-NEW-OPPORTUNITIES-AND-PRODUCT-BACKLOG-2027.md`;
- `docs/CASHUP-GAMES-ROADMAP.md`;
- `docs/CASHUP-INTERNAL-GAME-FACTORY-ROADMAP.md`;
- `docs/CASHUP-BRAIN-15M-AGENT-FLEET-ARCHITECTURE.md`;
- `games/PLAYABLE_GAMES.md), cataloghi JSON e script di validazione.

## 14. Lacune ancora aperte — non dichiarare il recupero completo
1. Trascrizioni integrali di tutte le conversazioni dal 17 novembre al 15 dicembre: non disponibili nella ricerca storica corrente.
2. Elenco nominativo completo delle 56 opportunità iniziali e delle 44 successive, riconciliato con i documenti/commit corretti.
3. Tutte le conversazioni originali sulla musica e ogni idea musicale specifica.
4. Elenco integrale di tutti i concept gioco e di tutte le categorie, con revisioni cronologiche.
5. Tutte le idee relative a profumi, prodotti di consumo, moda, lusso e marchi non presenti nei documenti consultati.
6. Dettaglio originale delle 172 righe di roadmap citate in conversazione.
7. Stato effettivo di ogni singola email e risposta: verificare messaggi Gmail, non inferire da una bozza.
8. Stato aggiornato di ogni PR, workflow, deploy, branch e test.
9. Specifiche di ogni schermata, icona, animazione e dettaglio UX non presenti nel blueprint.
10. Ulteriori idee di sessioni non indicizzate dalla memoria o non caricate nel repository.

## 15. Regola permanente di conservazione
Ogni nuova sessione deve:
1. consultare Archivio Maestro, questa ricostruzione e i registri settoriali;
2. aggiungere ogni nuova idea con data, autore, approvazione e stato;
3. mantenere append-only la storia;
4. collegare fonte primaria, chat, documento, commit o PR;
5. non promuovere una proposta a decisione approvata senza evidenza;
6. non promuovere codice a funzione operativa senza test e release;
7. comunicare il commit e il collegamento effettivamente creato;
8. non dire “archivio completo” finché le lacune della sezione 14 non sono state riconciliate.

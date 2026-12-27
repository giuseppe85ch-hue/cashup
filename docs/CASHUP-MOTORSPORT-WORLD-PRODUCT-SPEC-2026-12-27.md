# CASHUP MOTORSPORT WORLD — specifica prodotto e piano di completamento

**Data:** 27 dicembre 2026  
**Stato:** direzione di prodotto approvata dall'utente; specifica e piano di lavoro iniziali. Non è una dichiarazione di implementazione o di release readiness.  
**Repository:** `giuseppe85ch-hue/cashup`  
**Branch:** `feature/cashup-motorsport-world-foundation-2026-12-27`

## 1. Decisione e perimetro

L'utente ha richiesto di integrare e trasformare profondamente il prototipo drag racing in un ecosistema motoristico CASHUP molto più ampio, includendo un parco veicoli esteso, tutte le funzionalità tipiche dei giochi di corse moderni, multiplayer online, ricerca di avversari, amici, gruppi/club, chat, tornei, campionati, progressione, garage, tuning, eventi e community.

Questa decisione riapre lo sviluppo del prodotto **CASHUP MOTORSPORT WORLD**, precedentemente mantenuto in backlog durante la priorità al completamento del resto dell'ecosistema. Non modifica automaticamente i gate di pubblicazione di CASHUP, non rende giocabili i concept già catalogati e non autorizza spese, abbonamenti, acquisti di asset, contratti, licenze o attivazioni di servizi a pagamento.

Il prodotto deve essere un'opera originale CASHUP. I giochi esistenti sono benchmark funzionali e non fonti da cui copiare codice, asset, piste, nomi, interfacce distintive, veicoli protetti o contenuti.

## 2. Visione di prodotto

Non un singolo drag racer, ma un mondo motoristico modulare con:
- gare arcade e simulazione regolabile;
- discipline automobilistiche e, in moduli dedicati, moto, kart, camion, mezzi off-road e altri veicoli;
- garage e collezione, concessionarie e mercato virtuale;
- costruzione, restauro, tuning, setup e test;
- carriera, team, sponsor e reputazione;
- matchmaking e multiplayer competitivo/cooperativo;
- social network interno, club, crew, chat e contenuti condivisi;
- tornei, stagioni, eventi live e classifiche;
- modalità offline, accessibilità, localizzazione e progressione sincronizzata.

Il sistema deve essere progettato per crescere per moduli, senza bloccare CASHUP o obbligare a pubblicare funzioni non completate.

## 3. Discipline e modalità

### 3.1 Automobilismo
1. Drag racing: distanze configurabili, reaction time, launch, cambi marcia, tuning, bracket e testa-a-testa.
2. Street/sprint racing in ambienti di gioco controllati e originali.
3. Circuit racing: sprint, gare a giri, qualifiche, prove libere e time attack.
4. Drift: punteggio tecnico, linee, zone, tandem e campionati.
5. Rally e rallycross: prove speciali, superfici, meteo simulato, copilota e tappe.
6. Off-road e 4x4: percorsi, ostacoli, trial, endurance e recupero.
7. Formula e monoposto: categorie, qualifiche, pit strategy e campionati.
8. GT, touring e endurance: stint, pit stop, consumo e gestione pneumatici.
9. Stock car e oval racing: scie, sorpassi, strategie e gare a durata.
10. Hill climb e time attack: cronoscalate, record e classifiche.
11. Karting: categorie, piste, gare brevi e campionati.
12. E-motorsport: gestione energia, recupero, temperature simulate e categorie elettriche.

### 3.2 Altri mondi di mobilità
Moduli separati e autonomi per motociclette, motocross, camion, trattori, mezzi agricoli, macchine da costruzione, motoslitte, imbarcazioni e veicoli speciali. Ogni disciplina richiede un proprio modello di guida, controlli, contenuti, UX e QA: non basta riutilizzare il modello auto cambiando la grafica.

### 3.3 Modalità trasversali
Carriera, gara rapida, allenamento, prova a tempo, sfida Ghost, sfida amico, lobby privata, lobby pubblica, campionato, torneo, evento stagionale, cooperativa, spettatore, replay e contenuti creati dagli utenti con moderazione.

## 4. Garage e catalogo veicoli

Il garage deve essere un catalogo di veicoli originali CASHUP con identità, silhouette, statistiche, handling, suono, componenti compatibili, progressione e requisiti di sblocco distinti.

Famiglie automobilistiche da coprire:
- city car e compatte sportive;
- berline, wagon e shooting brake;
- coupé, roadster e cabrio;
- sportive leggere e hot hatch;
- JDM-inspired e tuner;
- muscle e pony car;
- classiche, storiche e youngtimer;
- GT, touring e supercar;
- hypercar e prototipi;
- auto da drag, drift, rally, rallycross, endurance, formula, oval e hill climb;
- SUV, pickup, 4x4 e off-road;
- elettriche, ibride e concept a propulsione alternativa.

Funzioni: scheda tecnica, filtri, confronto, preferiti, collezioni, cronologia, acquisto/sblocco simulato, vendita/permuta virtuale, concessionarie tematiche, rarità, restauro, livree e fotografia. Le quantità di catalogo saranno pianificate e tracciate separando concept, asset prodotti, veicoli implementati e veicoli QA-approved.

## 5. Tuning, costruzione e restauro

- Motore: aspirazione, distribuzione, componenti interni, raffreddamento e scarico.
- Sovralimentazione: turbo, compressore, risposta e gestione termica simulata.
- Elettronica: ECU, mappature e profili selezionabili.
- Trasmissione: rapporti, differenziale, frizione e cambio.
- Telaio: rigidità e alleggerimento simulato.
- Sospensioni: molle, ammortizzatori, altezza e geometrie.
- Freni: impianto e bilanciamento.
- Pneumatici: mescole, dimensioni, temperatura e usura simulata.
- Aerodinamica: appendici, carico e resistenza.
- Propulsione elettrica: motori, inverter, batterie e recupero energia.
- Estetica: carrozzeria originale, cerchi, vernici, wrap, livree, adesivi e interni.
- Restauro: diagnosi ludica, recupero componenti, ripristino e valorizzazione.

Ogni setup deve avere anteprima, compatibilità, costi virtuali, confronto prima/dopo, salvataggio di preset, cronologia e ripristino. Le competizioni classificate devono applicare classi, limiti e regole trasparenti; niente pay-to-win.

## 6. Multiplayer e matchmaking

### 6.1 Esperienza giocatore
- ricerca rapida di avversari;
- filtri per disciplina, modalità, classe, rating, regione/lingua e disponibilità;
- matchmaking basato su abilità, latenza e compatibilità di gara;
- lobby pubbliche/private, codice invito e lista partecipanti;
- inviti, accettazione, rifiuto, blocco e segnalazione;
- sfida diretta, rivincita, spettatore e replay;
- riconnessione e gestione di disconnessioni;
- gare asincrone e Ghost quando la modalità live non è disponibile.

### 6.2 Integrità della competizione
Il client non deve essere fonte autorevole per tempi, premi, valuta, risultati classificati o rating. Le sessioni competitive richiedono validazione lato server, regole di gara versionate, limiti di configurazione, controlli di plausibilità, gestione delle disconnessioni, audit degli esiti e strumenti di contestazione. Nessun premio monetario o cashback basato su punteggi non verificati.

### 6.3 Architettura logica
Servizi separati e sostituibili: profilo/presenza, matchmaking, lobby/sessioni, orchestrazione gara, risultati/rating, classifiche, notifiche e replay. Realtime serve per presenza e messaggistica di sessione, ma non sostituisce un'autorità server-side per la simulazione e i risultati. La tecnologia concreta e i limiti di scala devono essere verificati prima dell'implementazione.

## 7. Social, club e community

- amici, richieste, follower e presenza online;
- club/crew con nome, stemma, colori, descrizione e regole;
- ruoli: proprietario, amministratore, moderatore, membro;
- reclutamento, candidature, inviti e gestione membri;
- chat privata, chat di club e chat di lobby;
- bacheca, annunci, calendario, eventi e risultati;
- rivalità tra club, campionati interni e obiettivi cooperativi;
- profilo pubblico, statistiche, collezione e reputazione;
- strumenti di privacy, blocco, silenziamento, segnalazione e moderazione.

Chat e social devono prevedere protezioni specifiche per minori, impostazioni privacy, limiti anti-spam, moderazione, segnalazioni e processi di appello. Le funzioni social non vanno esposte finché i relativi strumenti operativi non sono pronti.

## 8. Carriera, progressione ed economia virtuale

Carriera a capitoli, licenze, categorie, prove di abilità, reputazione, sponsor simulati, obiettivi, team, premi virtuali, collezioni, missioni giornaliere/settimanali, stagioni e traguardi. Le valute di gioco sono distinte da denaro, cashback, wallet reale e pagamenti CASHUP. Nessuna scommessa in denaro reale; nessun vantaggio competitivo acquistabile nelle classifiche.

## 9. Competizioni ed eventi

Tornei a eliminazione, gironi, campionati a punti, qualifiche/finali, eventi a tempo, eventi regionali/globali, gare tra club, classifiche per disciplina e classe, stagioni, record, sfide community e tornei privati. Ogni evento deve dichiarare regole, requisiti, durata, idoneità, premi virtuali, tie-break, disconnessioni e procedura di contestazione.

## 10. Esperienza, accessibilità e piattaforme

- controlli touch configurabili, inclinazione e controller compatibili;
- assistenze di guida e livelli di difficoltà;
- HUD personalizzabile e opzioni di leggibilità;
- rimappatura controlli e alternative ai gesti rapidi;
- audio, sottotitoli e feedback visivi;
- modalità low-end e gestione termica/performance mobile;
- interfaccia responsive e localizzazione;
- salvataggi cloud, conflitti e ripristino;
- modalità offline contro avversari simulati;
- compatibilità Android, iOS e web secondo test reali e capacità tecniche dimostrate.

## 11. Monetizzazione e vincoli economici

Ipotesi ammissibili da valutare: cosmetici, livree, personalizzazione, contenuti premium non competitivi, sponsorizzazioni, eventi brandizzati e pubblicità facoltativa. Nessuna attivazione, acquisto, contratto, licenza, servizio cloud a pagamento o spesa senza specifica approvazione dell'utente. Gli sponsor non possono influenzare i risultati competitivi. La sostenibilità economica deve essere verificata prima di attivare servizi persistenti costosi.

## 12. Architettura applicativa prevista

Moduli di prodotto:
1. `motorsport-shell`: navigazione e identità del mondo;
2. `vehicle-catalog`: modelli, classi, specifiche e asset;
3. `garage-workshop`: collezione, tuning, restauro e preset;
4. `driving-runtime`: input, fisica, veicolo, pista, gara e replay;
5. `race-modes`: discipline e regole specifiche;
6. `career-progression`: carriera, missioni, ricompense virtuali;
7. `multiplayer-presence`: presenza, lobby, inviti e matchmaking;
8. `clubs-community`: amici, gruppi, chat e moderazione;
9. `competition-events`: tornei, stagioni e classifiche;
10. `telemetry-quality`: prestazioni, diagnostica e qualità.

Non introdurre dipendenze a pagamento o migrazioni live senza verifica e approvazione. Riutilizzare account, profilo, progressi, notifiche, componenti UI e infrastruttura CASHUP esistenti dove i contratti attuali lo consentono; evitare duplicazioni e tabelle parallele non necessarie.

## 13. Fasi di implementazione e criteri di completamento

### Fase A — Inventario e fondamenta
- individuare il prototipo drag effettivo e le dipendenze;
- inventariare asset e diritti;
- definire contratti dati e interfacce dei moduli;
- stabilire test e criteri di accettazione;
- realizzare shell e prima esperienza verticale giocabile.

**Gate:** build avviabile, flusso di gara end-to-end, controlli mobile, salvataggio e test automatici.

### Fase B — Garage e guida
- catalogo originale e classi;
- garage, acquisto/sblocco virtuale e schede veicolo;
- tuning e preset;
- drag racing completo e almeno una modalità aggiuntiva distinta;
- replay/Ghost e progressione locale/cloud dove supportata.

**Gate:** veicoli realmente differenziati, setup applicati alla simulazione, risultati riproducibili e test su dispositivi.

### Fase C — Online
- presenza, inviti, lobby;
- matchmaking e sessioni live;
- gare multiplayer con risultati autorevoli;
- riconnessione, disconnessione e gestione errori.

**Gate:** test concorrenti, test di latenza, prove di integrità, risultati persistenti e monitoraggio operativo. Non simulare il multiplayer con bot o dati locali spacciandolo per online.

### Fase D — Community e competizioni
- amici, club, ruoli e chat;
- moderazione e protezioni minori;
- tornei, campionati, eventi e classifiche.

**Gate:** test di autorizzazione, privacy, moderazione, carico, contestazioni e strumenti amministrativi.

### Fase E — Espansione e release
- discipline aggiuntive e veicoli;
- localizzazione, accessibilità e performance;
- monetizzazione autorizzata;
- QA completo, beta controllata, supporto e rollback.

**Gate:** nessuna funzione dichiarata pronta senza evidenze verificabili. Le funzioni non completate restano disattivate o chiaramente indicate come non disponibili.

## 14. Definition of Done

Un modulo è completato soltanto quando:
1. codice e contenuti originali sono presenti nel branch;
2. il modulo è integrato con i contratti CASHUP esistenti;
3. test automatici e regressione sono eseguiti e superati;
4. flussi principali e casi limite sono provati;
5. UX, accessibilità e localizzazione sono verificate;
6. prestazioni e comportamento mobile sono misurati;
7. dati e progressi sono coerenti tra dispositivi dove previsto;
8. funzionalità online sono realmente collegate ai servizi e non simulate;
9. privacy, moderazione e regole competitive sono operative dove pertinenti;
10. QA su dispositivi reali e approvazione release sono documentati.

## 15. Stato al momento della specifica

- Direzione e perimetro di prodotto: approvati dall'utente.
- Specifica architetturale e piano: documentati in questo file.
- Codice di un ecosistema Motorsport World: non ancora implementato da questa modifica.
- Multiplayer reale, club, chat, matchmaking e tornei: non dichiarati disponibili.
- Catalogo veicoli e discipline: direzione e famiglie definite; contenuti da implementare e verificare.
- Costi/servizi esterni: nessuna nuova spesa autorizzata.
- Release readiness: non raggiunta da questa specifica.

## 16. Collegamenti di governance

- Decisioni quantitative e di catalogo: `docs/CASHUP-GAMES-DECISIONS-2026-12-24.md`.
- Regole di fabbrica e criteri per contare giochi completi: `games/FACTORY.md`.
- Stato prototipi giocabili: `games/PLAYABLE_GAMES.md`.
- Catalogo macchine e mobilità: `games/machines-mobility-catalog.json`.
- Policy di personalizzazione: `games/universal-customization-calibration-policy.json`.
- Policy competizioni: `games/competition-network-policy.json`.

---
**Registro append-only:** questa specifica registra la nuova direzione approvata il 27 dicembre 2026. Non sovrascrive le decisioni storiche; chiarisce che lo sviluppo di CASHUP MOTORSPORT WORLD è ora autorizzato come iniziativa di prodotto, pur mantenendo i gate di qualità, pubblicazione e spesa.


## Implementation update — 27 December 2026, phase B

Following the user's explicit continuation request, the first two local driving experiences are now present on the feature branch:

- **Drag Lab:** the existing local gear-timing exercise; no online opponent.
- **Circuit Sprint:** separate three-lap top-down circuit prototype with a local bot rival, keyboard and touch controls, acceleration/braking/steering, off-track slowdown, pause/reset and local best-lap storage.
- **Shared driving engine:** games/motorsport/driving-engine.js, with deterministic state-update functions and Node checks.
- **Automated checks:** npm run test:motorsport-world, isolated in .github/workflows/motorsport-world-checks.yml.

This advances the first playable driving slice but does not complete phase B. Vehicle tuning is not yet a full component-level calibration system, vehicle visuals are placeholders, and production physics, replay/Ghost, further disciplines, cloud save and all real online/community functions remain open. The local rival is explicitly a bot; no online player, server result or verified leaderboard is claimed.


## Implementation update — 27 December 2026, catalogue expansion

- Garage catalogue expanded from 24 to **61 fictional CASHUP vehicle entries**; the UI count, README and automated structure test are aligned to 61.
- Added distinct catalog families for drift, rallycross, rally raid, formula, endurance, oval, hill climb, kart, motorcycle, motocross, enduro, truck racing, tractor pull, construction machinery, offshore, sailing and snowmobile, alongside the existing street, classic, GT, super, electric, rally, 4x4 and drag families.
- Search and category filters expose the expanded families. Test assertions verify the exact 61-entry count and presence of the new disciplines; JavaScript parse checks were run against the inline garage script, driving engine, circuit controller and test scripts in the current repository snapshot.
- Scope limitation: these are catalog records and UI filters, not 61 completed vehicles with unique physics, 3D assets, career modes or discipline-specific runtimes. Boat/sailing, motorcycle, heavy vehicle and construction categories must not be sent through the car-only race model until dedicated controls and physics exist.
- CI on the latest feature head still reports cross-platform workflow failure without exposed job records; no CI PASS is claimed from static parsing. Native app validation was queued at the last query. Motorsport checks had a prior success on the preceding head; rerun evidence on this expanded head is still required.
- No multiplayer, matchmaking, clubs, chat, real players, server-authoritative results or online rewards are represented as active. No production deploy, merge, live Supabase change or paid service activation.

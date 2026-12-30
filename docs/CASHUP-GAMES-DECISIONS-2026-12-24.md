# CASHUP GAMES — registro decisioni consolidato
Data di correzione della provenienza: 24 dicembre 2026
Ambito: requisiti di catalogo, lancio, mini-giochi, tassonomia, proprietà intellettuale e criteri di conteggio.

## 1. Decisioni quantitative dell'utente recuperate
- **Catalogo principale:** l'utente ha detto **«più di 25 milioni»** e ha specificato **«25 milioni non lo consideriamo più»** (21 dicembre 2026, 23:34 UTC). Pertanto 25.000.000 esatti non è il target finale: il requisito è superare 25.000.000 di giochi distinti e completi. Il numero totale definitivo e un eventuale tetto superiore non sono specificati.
- **Mini-giochi:** l'utente ha richiesto **20.000 mini-giochi** in una sezione separata, non conteggiata nel totale principale. Tutti quelli inclusi nel lancio devono essere completi e collaudati.
- **Numero di giochi completi al lancio nel catalogo principale:** nessuna soglia numerica primaria dell'utente è stata recuperata. Il requisito generale è non lanciare contenuti incompleti: ogni gioco incluso nel lancio deve essere completo, funzionante, testato e approvato. Non attribuire all'utente la cifra di 20.000.000.
- **6.500.000 mini-giochi:** valore comparso in precedenti riepiloghi dell'assistente; non è una decisione numerica approvata dall'utente. È stato ritirato dalla policy attiva.
- **20.000.000 giochi completi al lancio:** valore comparso in precedenti riepiloghi dell'assistente; non è una decisione numerica primaria recuperata. È stato ritirato dalla policy attiva.

## 2. Cronologia e conflitti
Le quantità storiche (100, 200, 600, 1.000 giochi al lancio; cataloghi da 1,5M, 2M, 10M, 25M, 60M e altre cifre; mini-giochi 1.500, 3.000, 20.000 e 6,5M) restano conservate come storia. Non sono tutte contemporaneamente vigenti.
Il 21 dicembre l'utente ha esplicitamente detto che 25 milioni non bastano più e che il catalogo deve superare 25 milioni. Le ricostruzioni dell'assistente che hanno trasformato questo in 25M esatti, in 20M giochi al lancio o 6,5M mini-giochi non devono prevalere sulle parole dell'utente.
Il valore di 20.000 mini-giochi separati è la decisione quantitativa utente recuperata più recente per quella sezione.

## 3. Stato effettivo rilevato nel repository
- Catalogo principale indicizzato: 20.000 concept; non sono 20.000 giochi completi.
- Registro arcade: 16 prototipi giocabili documentati; non sono release certificate.
- Mini-giochi indicizzati: 20.000 concept.
- Mini-giochi autonomi implementati: 4 (Memory Grid, Reflex Arena, Number Sprint, Brick Orbit); non sono release certificate.
- Giochi principali release-verified: 0 nel registro consultato.
- Mini-giochi release-verified: 0 nel registro consultato.
Questi conteggi sono una fotografia del branch e devono essere aggiornati solo con prove di codice, test e QA.

## 4. Tassonomia
- 345 famiglie di giochi censite.
- 100 categorie generali redatte.
- Piano di espansione approvato fino a 600 categorie: 100 redatte + 500 pianificate.
- 400 ulteriori voci sono proposte non approvate.
- L'indice di scoperta da 1.000 record è un insieme di livelli diversi (100 esistenti, 500 pianificate, 400 proposte), non 1.000 categorie approvate.
- La vecchia fotografia di 350 categorie è storica.

## 5. Cosa conta come gioco completo
Un prodotto conta soltanto se possiede un'identità ludica e un'esperienza sostanzialmente distinta, con loop implementato, regole, controlli, obiettivi e stati terminali; contenuti e asset originali CASHUP o diritti documentati; progressione e salvataggi dove pertinenti; UX completa, accessibilità e localizzazione; compatibilità e QA su dispositivi reali; sicurezza/anti-cheat/moderazione dove pertinenti; test automatici, regressione, prova manuale e approvazione release.
Concept, schede, scaffold, prototipi, seed, reskin, cambio di colore/nome, difficoltà, rotazioni mappa e variazioni procedurali non contano come giochi completi distinti.

## 6. Proprietà intellettuale e sviluppo
CASHUP progetta, programma, realizza, testa e mantiene internamente i propri giochi. Non acquistare produzione da studi, freelance o creator esterni. Non usare IP di terzi senza licenza. Strumenti, servizi, asset pack, abbonamenti, cloud a pagamento, licenze, contratti o spese richiedono approvazione esplicita. Le automazioni possono assistere scaffolding e test, ma non trasformano automaticamente una variazione generata in un gioco distinto.

## 7. Pubblico e varietà
Progettare per bambini, adolescenti, giovani adulti, adulti, anziani e persone con disabilità, con protezioni per minori e accessibilità verificata. Il catalogo deve includere giochi brevi e sessioni profonde/di lunga durata; single-player, cooperativi, competitivi, gestionali, simulativi, educativi, creativi, offline e online dove sostenibile. Nessun premio in denaro o cashback basato su punteggi non verificati; nessun pay-to-win nelle competizioni cash.

## 8. Famiglie e contenuti da preservare
Preservare giochi da tavolo e carte (dama, bocce, dadi, scacchi, domino, mahjong e giochi regionali); arcade e sale giochi; tornei e sfide; caccia esclusivamente simulata con cani, gruppi e prove; addestramento e cura responsabile degli animali; tiro al piattello e tiro con arco simulati; equitazione, Palio di Siena, salto, trotto, galoppo, carri e polo; pallanuoto, nuoto, gare in mare, vela, canoa e sport acquatici; motorsport, pesca, avventura, strategia, RPG, creatività, educazione, scienza, simulatori, gestionali, social e multiplayer. Conservare tutte le famiglie e categorie registrate nel catalogo, senza restringere il perimetro a questo elenco esemplificativo.

## 9. Governance
- Policy quantitativa: `games/catalog-policy.json`.
- Indice catalogo e categorie: `games/catalog-index.json`.
- Mini-giochi: `games/mini-games/catalog.json`.
- Registro prototipi: `games/PLAYABLE_GAMES.md`.
- Regole e fabbrica interna: `games/FACTORY.md`.
- Ogni aggiornamento numerico deve essere accompagnato dalla fonte utente, dalla data, dallo stato e dai test che ne verificano la coerenza.


## Addendum — decisione utente 26 dicembre 2026: chiusura del perimetro giochi per il primo lancio

- La decisione più recente dell'utente sostituisce ogni precedente gate di lancio numerico: per la prima release si usano esclusivamente i **quattro mini-giochi già implementati** — Memory Grid, Reflex Arena, Number Sprint e Brick Orbit.
- Non sviluppare altri giochi, non aggiungere varianti e non investire altro tempo nell'espansione del catalogo finché non sarà completato il resto dell'ecosistema CASHUP.
- La modifica riguarda il perimetro del lancio e la priorità temporale; non cancella la visione di lungo periodo dei cataloghi. I precedenti target restano nella cronologia, ma non sono gate attivi del lancio corrente.
- Stato tecnico: i quattro HTML sono stati rifiniti con fallback per storage locale e correzioni di input/tastiera. Restano necessari test automatici eseguiti, prova runtime, verifica su dispositivi reali, accessibilità e regressione. Non dichiarare i giochi release-verified prima delle evidenze.


## Addendum — expanded 2027-01-07 milestones and continuous growth (2026-12-30)

- **Source:** explicit latest user decision in conversation on 2026-12-30.
- **Main games:** at least **30,000,000 distinct complete games** release-verified by 2027-01-07.
- **Mini-games:** at least **25,000 distinct complete mini-games** release-verified by 2027-01-07, in a separate catalogue excluded from the main-game total.
- **Expansion:** both catalogues remain continuously expandable without a fixed upper limit. The 30M and 25K values are milestones, not ceilings.
- **Parallel execution:** game production and QA run in parallel with all 33 CASHUP divisions; the shared acceptance deadline remains 2027-01-07.
- **Counting rule:** only independently implemented, distinct, complete and release-approved games count. Concepts, prototypes, procedural variants, reskins and index entries do not count.
- **Current evidence at decision time:** main catalogue 20,000 concepts, 16 prototypes, 0 release-verified; mini catalogue 20,000 concepts, 5 documented prototypes, 0 release-verified. The mini catalogue remains indexed at 20,000 until 5,000 additional distinct concepts are actually authored and validated; no placeholder records are to be fabricated.
- **Status:** requirement approved; targets unmet; feasibility not guaranteed; all QA and release gates remain mandatory.

## Decision addendum — millions of levels in every game — 2026-12-30

The user explicitly requires every CASHUP game of every genre and category, including mini-games, to provide **millions of levels** and progression designed to sustain play for years. This is a per-title requirement, not a combined catalogue total. The engineering acceptance baseline is at least 1,000,000 meaningful playable level-equivalent units per individual game, continuously expandable without a fixed final level.

For genres without conventional levels, meaningful equivalents include seasons, tournaments, missions, scenarios, contracts, expeditions, mastery tiers, leagues and learning challenges. Content must add genuine gameplay variation and progression; simple number increments, reskins, cosmetic changes, unvalidated random combinations or theoretical seeds do not count. The generator/content pipeline must validate solvability, fairness, difficulty, duplication, persistence, accessibility and runtime quality.

This requirement is independent of catalogue milestones (30,000,000 main games and 25,000 mini-games by 2027-01-07). It is a design and release-acceptance requirement, not evidence that current games already meet it. Canonical technical standard: `games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md`.

## Superseding decision addendum — 30 million levels per game and continuous evolution — 2026-12-30

The user's latest explicit instruction supersedes the earlier one-million-per-title baseline: every individual CASHUP game of every genre and category, including each mini-game, must target **at least 30,000,000 meaningful playable progression units**. This is per title, not a catalogue aggregate, and remains continuously expandable beyond 30 million. The full technical definition, genre-equivalent units, validation and evidence rules are in `games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md`.

The user also requires permanent periodic evolution for every CASHUP game, app, product, service, platform and division: new features and content, implementations, corrections, security/privacy, compatibility, accessibility, performance and maintenance. Governance and release cadence are defined in `ecosystem/CONTINUOUS_PRODUCT_EVOLUTION_STANDARD.md`. Planned work must be distinguished from implemented, tested, approved and released work; production releases require their applicable gates and approvals.


## Superseding decision addendum — 500 million levels per game — 2026-12-30

The user's latest explicit instruction raises the target to **500,000,000 meaningful playable progression units for every individual CASHUP game**, across every genre and category, including every mini-game. This supersedes the earlier per-title targets of 1,000,000 and 30,000,000. It is not a pooled total and is not an upper ceiling: progression remains continuously expandable beyond 500 million. The target is independent of catalogue milestones (30,000,000 main games and 25,000 mini-games). No title is considered compliant until actual content or a validated generation pipeline demonstrates the required playable progression. Canonical standard: `games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md`.

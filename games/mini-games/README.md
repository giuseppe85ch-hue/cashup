# CASHUP Mini-Games

## Current standalone playable register

Five standalone mini-games currently have gameplay implementations: Memory Grid, Reflex Arena, Number Sprint, Brick Orbit and Parcel Dash. They are not certified production releases; runtime, device, accessibility and regression gates must pass before release.

## Memory Grid

- File: `memory-grid.html`
- Type: original sequence-memory game on a 5×5 grid.
- Play loop: observe a growing random sequence, repeat it in order, gain levels and points, three errors end the session.
- Controls: 25 semantic buttons, touch-friendly input.
- Persistence: best score stored locally; no account or network dependency.
- Verification: static source checks are wired into the game catalog test; real-device and runtime QA remain required.


## Reflex Arena

- File: `reflex-arena.html`
- Type: original reaction / reflex mini-game
- Play loop: 10 rounds, randomized target delay and position, tap/click or keyboard, reaction-time scoring, early-tap penalty, local best score.
- Accessibility: semantic controls, live status announcement, keyboard support, responsive viewport.
- Persistence: best score stored locally in the browser; no account or network dependency.
- Verification: static source checks are wired into `npm run test:game-catalog` via `test:reflex-arena`. The checks are registered in the repository test suite and CI workflow. Consult the run associated with the exact commit before treating them as passed.

This is one implemented playable mini-game. Procedural catalog entries and design variants elsewhere in this repository are not counted as completed games.

## Number Sprint

- File: `number-sprint.html`
- Type: original arithmetic / time-attack mini-game
- Play loop: 60-second rounds, randomized addition/subtraction/multiplication, rising difficulty, three-error limit, score and local best.
- Accessibility: labeled numeric input, live question and status announcements, mobile numeric keyboard.
- Persistence: best score stored locally; no account or network dependency.
- Verification: static source checks are wired into `npm run test:game-catalog`; execution status must be read from the CI run for the exact commit; this document does not assert a pass.

## Verification boundary

The five standalone mini-games documented in this register have implemented gameplay: Memory Grid, Reflex Arena, Number Sprint, Brick Orbit and Parcel Dash. Do not mark them as release-approved until runtime, device, accessibility and regression tests pass. Generated catalog variants remain excluded from completed-game counts.

## Brick Orbit

- File: `brick-orbit.html`
- Type: original brick-breaker arcade game.
- Play loop: paddle and ball physics, destructible bricks, multiple levels, increasing speed, three lives, pause/resume and restart.
- Controls: pointer/touch and keyboard arrows.
- Persistence: best score stored locally; no account or network dependency.
- Verification: static checks are wired into `npm run test:game-catalog`; execution status must be read from the CI run for the exact commit; this document does not assert a pass.



## Initial release scope — user decision 2026-12-26

The initial CASHUP release is limited to these four existing standalone mini-games: **Memory Grid, Reflex Arena, Number Sprint and Brick Orbit**. No additional games, variants or catalogue expansion are in scope until the rest of the CASHUP ecosystem is completed. This supersedes the previous 20-mini-game launch gate without deleting the long-term 20,000-entry catalogue ambition. The four games remain prototypes until automated tests, browser runtime checks, real-device checks, accessibility review and regression QA are recorded as passed. The repository changes improve local-storage resilience and keyboard/input handling; they do not by themselves certify release readiness.


## Append-only decision — immediate production resumes (2026-12-30)

The 2026-12-26 pause on additional mini-game development is superseded by the user's explicit 2026-12-30 instruction to accelerate CASHUP and begin real game production immediately, in parallel with all 33 divisions. Mini-game production may now proceed in separate verified batches. The 20,000 mini-game target remains separate from the main-game count. The four existing standalone implementations remain prototypes until all runtime, device, accessibility and regression gates pass. No concept or generated variant counts as a completed mini-game.



## Immediate production batch — Parcel Dash (2026-12-30)

- File: `parcel-dash.html`.
- Original lane-switching courier game: 45-second rounds, three lanes, collectible parcels, obstacle avoidance, score and local best record. Added a pause/resume control (also Spacebar) and a delivery-combo multiplier that rises to 5× after consecutive parcel pickups and resets on obstacle collisions.
- Controls: accessible touch buttons and keyboard arrows/A/D.
- Verification: `npm run test:parcel-dash` checks the gameplay structure, controls, persistence and accessibility markers. This is a source-level regression check, not a substitute for browser runtime, real-device or release QA.
- Status: additional fifth playable prototype in the ongoing production batch; the original four remain the initial launch candidates. It is not release-verified and is not included in the initial four-game launch gate.


## Decision superseding previous catalogue milestones — 2026-12-30

The user's latest decision raises the CASHUP Mini-Games milestone to **25,000 distinct complete mini-games by 2027-01-07**. The target is a milestone, not a maximum: the catalogue must remain continuously expandable beyond 25,000 without a fixed upper limit. Mini-games remain a separate catalogue and are excluded from the main-game total.

Current evidence remains unchanged: 20,000 indexed concepts, five documented playable prototypes, and zero release-verified mini-games. The 5,000-record difference is not filled with placeholder entries. Each mini-game must have its own implemented gameplay and pass automated, runtime, device, accessibility, regression and release-approval checks before it counts.

The main catalogue has a separate milestone of **30,000,000 distinct complete games by 2027-01-07**, also with no fixed upper limit. All game production remains parallel to all 33 CASHUP divisions. The 2026-12-26 four-game launch scope and 2026-12-30 20,000-mini milestone are historical decisions superseded by this dated update; they are retained above for chronology and are no longer the active targets.

## Universal progression requirement — 2026-12-30

The user requires the same long-horizon progression standard for **all mini-games** as for every other CASHUP game: millions of meaningful playable progression units per individual mini-game (minimum design target 1,000,000), or suitable genre-equivalent challenges, with continuous expansion and replay value over years. Short one-day experiences or a few fixed stages do not comply.

Mini-game brevity refers to session length, not a small total content supply. A mini-game can offer short rounds while retaining deep, varied, persistent long-term progression. Procedural levels count only after validation; theoretical combinations and cosmetic variants do not. This requirement does not change mini-game catalogue counts or release status. Full standard: `games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md`.

## Superseding target — 2026-12-30

The latest user decision supersedes the earlier one-million baseline: **each individual mini-game must target at least 30,000,000 meaningful playable progression units or genre-equivalent challenges**, continuously expandable beyond the target. Short session length is compatible with a very deep long-term progression system. This does not change the separate mini-game catalogue count of 25,000, nor does it mean any current mini-game has implemented or verified this progression. Count only evidence-backed playable content. See `games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md`.

Mini-games also follow the permanent update lifecycle required of every CASHUP product: recurring content/features, bug fixes, security, compatibility, accessibility and performance updates under `ecosystem/CONTINUOUS_PRODUCT_EVOLUTION_STANDARD.md`.


## Superseding mini-game progression target — 2026-12-30 — 500 million

Each individual CASHUP mini-game must target at least **500,000,000 meaningful playable progression units or genre-equivalent challenges**, continuously expandable beyond that milestone. This supersedes the earlier one-million and 30-million targets per mini-game. Short play sessions remain compatible with deep, varied, persistent progression over years. This does not change the separate catalogue count of 25,000 mini-games and does not mean any current mini-game has implemented or verified this progression. Count only evidence-backed playable content. See `games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md`.

## Latest superseding mini-game decision — 60,000 titles and 2 billion progression units — 2026-12-30

The latest direct user decision supersedes the earlier 25,000 mini-game milestone: **60,000 distinct, complete, genuinely playable and independently release-verified mini-games are required by 2027-01-07**. The mini-game catalogue remains separate from and excluded from the main-game count, and continues expanding without a fixed upper limit.

Every individual mini-game must also support at least **2,000,000,000 meaningful playable progression levels or genre-equivalent units**. This is a per-title requirement, not a combined catalogue total.

Current evidence remains 20,000 indexed concepts, five documented playable prototypes and zero release-verified mini-games, unless a newer evidence-backed inventory is recorded. Do not invent the additional 40,000 concepts, inflate completion counters or count scaffolds, variants, reskins or prototypes as complete releases. Apply the full per-title QA, accessibility, security, anti-cheat, runtime, device and release-approval gates.


## Latest superseding mini-game milestone — 500,000 titles and 100 billion progression units — 2026-12-30

The user's latest direct decision supersedes the earlier 60,000 mini-game milestone: **500,000 distinct, complete, genuinely playable and independently release-verified mini-games are required by 2027-01-07**. The mini-game catalogue remains separate from and excluded from the main-game count, and continues expanding without a fixed upper limit.

Every individual mini-game must support at least **100,000,000,000 (100 billion) meaningful playable progression levels or genre-equivalent units**. This is a per-title requirement, not a pooled total. The same target applies to each main-catalogue title.

The main catalogue has a separate milestone of **90,000,000 distinct complete games by 2027-01-07**, also with no fixed upper limit. Current evidence remains 20,000 indexed mini-game concepts, five documented playable prototypes and zero release-verified mini-games unless a newer reproducible inventory proves otherwise. Do not invent missing concepts, inflate completion counters or count scaffolds, variants, reskins or prototypes as complete games. All titles require automated, runtime, device, accessibility, regression, security, anti-cheat and release-approval evidence.

The 100 newly proposed category ideas and 20 proposed umbrella sections are registered in `games/CASHUP_GAMES_EXPANSION_REGISTER_2026-12-30.md`; they are proposals pending taxonomy approval and do not alter the approved 600-category plan.


## Stato normativo corrente — riconciliazione 2027-01-01

Le decisioni datate riportate sopra sono conservate integralmente come cronologia. Per evitare che i vecchi valori presenti nei blocchi storici vengano letti come target attivi, lo standard corrente è quello registrato in `games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md` e nel registro giochi aggiornato: **90.000.000 giochi principali completi**, **500.000 mini-giochi completi distinti** (catalogo separato) e **100.000.000.000 unità di progressione significative per ciascun titolo**. Nessun tetto massimo oltre questi traguardi. I valori 25.000, 60.000, 30 milioni, 2 miliardi e altri numeri precedenti in questo documento sono decisioni storiche superate, non obiettivi correnti. Evidenza attuale invariata: 20.000 concept mini-game indicizzati, cinque prototipi giocabili documentati, zero mini-game release-verified. Il superamento dei test CI automatici non equivale a QA runtime/device o approvazione release.


## Merge 2048 — validazione difensiva stato sfide — 2027-01-01

Il ripristino delle sessioni ora rifiuta anche snapshot di annullamento incoerenti: un salvataggio standard non può contenere contatori di mosse da sfida e uno snapshot di undo non può superare il limite della sfida attiva né introdurre contatori in una partita standard. I vecchi salvataggi validi restano compatibili. Controlli di regressione statici aggiunti; esito CI/runtime da verificare sul commit esatto. Merge 2048 resta un prototipo, non release-verified.

### Parcel Dash — background and assistive pause
- L'app mette automaticamente in pausa una partita attiva quando la pagina passa in background, evitando che il tempo e gli ostacoli continuino mentre l'utente cambia app o blocca lo schermo. Il rientro non riavvia da solo la partita: l'utente sceglie Riprendi.
- Il pulsante Pausa espone lo stato tramite `aria-pressed`. Test di regressione aggiunti per entrambe le condizioni; il superamento CI sul commit esatto resta da verificare.
- Il controllo Pausa/Riprendi ha ora un nome accessibile descrittivo e dichiara lo stato iniziale `aria-pressed=false`; la regressione è coperta da `scripts/test-parcel-dash.cjs`.


## 2027-01-01 — CASHUP-20270101-PARCEL-DASH-WALL-CLOCK-TIMER-136
- Corretto il timer di Parcel Dash: il conto alla rovescia dei 45 secondi usa ora il tempo realmente trascorso tra i frame, mentre il delta fisico resta limitato per mantenere stabile il movimento. In precedenza, frame lenti o saltati riducevano anche il tempo sottratto al timer, allungando la durata reale della partita.
- Aggiunta un'asserzione di regressione in `scripts/test-parcel-dash.cjs` per il countdown basato su `elapsed`. Codice e test aggiornati nel branch; verifica CI sul nuovo head da acquisire. Il gioco resta un prototipo, non release-verified.
- Nessun deploy, merge, attivazione premi/pagamenti, spesa o impegno commerciale.


## 2027-01-01 — CASHUP-20270101-MEMORY-GRID-RESTART-RACE-137
- Corretta una race condition in Memory Grid: i timeout di avanzamento, replay e pulizia degli indicatori visivi creati da una partita precedente potevano intervenire dopo un riavvio e interferire con la nuova sessione. Ora ogni callback differita verifica il token della sessione prima di modificare il gioco.
- Esteso `scripts/test-memory-grid-mini-game.cjs` con regressioni per i callback di successo/errore e la pulizia delle evidenziazioni. Verifica CI sul nuovo head ancora da acquisire; Memory Grid resta prototipo, non release-verified.
- Nessun deploy, merge, attivazione premi/pagamenti, spesa o impegno commerciale.


## 2027-01-02 — CASHUP-20270102-NUMBER-SPRINT-TIMER-138
- Corretto il cronometro di Number Sprint: non sottrae più un secondo per ogni callback di `setInterval`, comportamento soggetto a ritardi/throttling del browser. Il tempo residuo è calcolato dalla deadline assoluta (`Date.now()`), aggiornato con tick frequenti e termina correttamente anche dopo sospensione o rallentamento della scheda.
- Aggiunte asserzioni di regressione per deadline e calcolo wall-clock in `scripts/test-number-sprint.cjs`. Verifica CI sul nuovo head ancora da acquisire; Number Sprint resta prototipo, non release-verified.
- Nessun deploy, merge, attivazione premi/pagamenti, spesa o impegno commerciale.


## 2027-01-02 — CASHUP-20270102-REFLEX-ARENA-RESTART-RACE-139
- Corretta una race condition in Reflex Arena: il timeout che avvia il round successivo dopo un colpo poteva sopravvivere a un riavvio e interferire con la nuova partita. Introdotto un token progressivo di sessione; i timeout del bersaglio e delle transizioni verificano il token, e il riavvio invalida e cancella entrambi i timer precedenti.
- Estesi `scripts/test-reflex-arena.cjs` con controlli per token, invalidazione al riavvio e transizioni legate alla sessione. Verifica CI sul nuovo head ancora da acquisire; Reflex Arena resta prototipo, non release-verified.
- Brick Orbit è stato ispezionato: i controlli touch/mouse/tastiera, collisioni, vite, livelli e pausa sono presenti; in questa sessione non sono state modificate le sue meccaniche. Nessun deploy, merge, attivazione premi/pagamenti, spesa o impegno commerciale.


## 2027-01-02 — CASHUP-20270102-BRICK-ORBIT-FRAME-RATE-140
- Corretto il movimento di Brick Orbit: prima la fisica avanzava di una quantità fissa per callback `requestAnimationFrame`, rendendo la velocità dipendente dal refresh rate del dispositivo. Ora posizione e traiettoria sono scalate dal delta temporale normalizzato a 60 Hz, con delta limitato per evitare salti eccessivi dopo frame lenti; il riferimento temporale viene azzerato all'avvio e alla ripresa dalla pausa.
- Aggiunti controlli statici in `scripts/test-brick-orbit.cjs` per normalizzazione, limite del delta e ripresa. Verifica CI sul nuovo head ancora da acquisire; Brick Orbit resta prototipo, non release-verified.
- Nessun deploy, merge, attivazione premi/pagamenti, spesa o impegno commerciale.


## 2027-01-02 — CASHUP-20270102-MEMORY-GRID-FLASH-CLEANUP-141
- Verifica approfondita di Memory Grid: individuata una protezione incompleta nella funzione asincrona `flash()`. Il token veniva controllato prima di aggiungere l'evidenziazione, ma non dopo l'attesa di 430 ms; una callback della vecchia partita poteva quindi rimuovere l'evidenziazione della nuova sessione sulla stessa casella. Aggiunto il controllo `token===run` anche dopo l'attesa e prima della rimozione della classe.
- Aggiunta asserzione di regressione in `scripts/test-memory-grid-mini-game.cjs`. Verifica CI sul nuovo head ancora da acquisire; Memory Grid resta prototipo, non release-verified.
- Parcel Dash: revisione del flusso timer/pause completata a livello di codice; il countdown usa tempo trascorso reale e il delta fisico resta limitato. Nessuna modifica in questa sessione. Nessun deploy, merge, attivazione premi/pagamenti, spesa o impegno commerciale.


## 2027-01-02 — CASHUP-20270102-NUMBER-SPRINT-TEST-SYNTAX-142
- Durante la verifica coordinata dei mini-giochi è emerso che `scripts/test-number-sprint.cjs` conteneva sequenze `\\n` letterali nel mezzo dell'oggetto dei controlli e pattern regex eccessivamente escapati: il file non era JavaScript valido, quindi il test non poteva essere eseguito correttamente. Riscritto il test con righe reali e regex corrette per cronometro, deadline wall-clock a 60 secondi, progressione, input e record.
- Correzione del test registrata nel branch. L'esecuzione CI sul nuovo head è da acquisire; non si dichiara il test superato. Number Sprint resta prototipo, non release-verified.
- Nessuna modifica al gameplay, nessun incremento dei conteggi di giochi completi. Nessun deploy, merge, attivazione premi/pagamenti, spesa o impegno commerciale.


## 2027-01-02 — CASHUP-20270102-MEMORY-GRID-STALE-HIGHLIGHTS-143
- Ulteriore controllo sul riavvio di Memory Grid: dopo aver invalidato le callback asincrone della sessione precedente, le classi visive `flash`, `good` e `bad` potevano restare sulle celle perché le callback obsolete, correttamente bloccate dal token, non le avrebbero più rimosse. Aggiunta `clearHighlights()` e richiamata in modo sincrono all'avvio di una nuova sessione e alla fine della partita.
- Aggiunte due regressioni statiche per pulizia immediata al restart e rimozione di tutti e tre gli stati temporanei. CI sul nuovo head da verificare; nessuna certificazione runtime/device. Memory Grid resta prototipo.
- Nessun deploy, merge, spesa o attivazione di pagamenti/premi.


## 2027-01-02 — CASHUP-20270102-REFLEX-ARENA-STORAGE-RESILIENCE-144
- Corretto un problema di resilienza in Reflex Arena: l'accesso diretto a `localStorage` durante il caricamento e il salvataggio del record poteva interrompere il gioco quando lo storage è bloccato o non disponibile (ad esempio in alcune modalità privacy). Aggiunti helper protetti `readBest()` e `saveBest()` con fallback sicuro: la partita continua anche senza persistenza locale.
- Aggiunte due regressioni statiche per lettura e scrittura in caso di eccezione. Esecuzione CI sul nuovo head da verificare; nessuna prova runtime/device in questa tranche. Reflex Arena resta prototipo.
- Nessun deploy, merge, spesa o attivazione di pagamenti/premi.


## 2027-01-02 — Brick Orbit: collisioni ai bordi
- La pallina viene ora riportata dentro il campo prima del rimbalzo sui bordi laterali e superiore; la velocità cambia direzione solo se il movimento è diretto verso l'esterno.
- Aggiunti due controlli statici per il clamp e il rimbalzo direzionale. CI sul nuovo head e QA runtime/device ancora da verificare. Il gioco resta un prototipo, non release-verified.


## 2027-01-02 — CI verificata sul commit corrente
- Sul commit `2d0f04107d493bed4b992a0296253797ed3475b` della PR #50 risultano superati i workflow `CASHUP dependency security verification` (run 53215472615) e `CASHUP product workspace checks` (run 53215472619). Entrambi i job `ecosystem-expanded-contracts` e `product-workspaces` sono conclusi con successo; la suite include `test:brick-orbit`.
- CI superata sul commit indicato; non equivale a QA fisica su dispositivi né a certificazione release del gioco.

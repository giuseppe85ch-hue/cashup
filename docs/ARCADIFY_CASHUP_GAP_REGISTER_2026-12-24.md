# CASHUP Arcade — registro integrazione e lacune Arcadify
Data: 24/12/2026
Riferimento funzionale: https://www.codester.com/items/74380/arcadify-laravel-html5-game-portal
Ramo di lavoro: integration/cashup-main-sync-2026-12-24
PR: https://github.com/giuseppe85ch-hue/cashup/pull/32
Issue: https://github.com/giuseppe85ch-hue/cashup/issues/34

## Decisione
Integrare in CASHUP le funzioni utili osservate nel portale Arcadify, realizzando implementazioni originali e coerenti con l'architettura CASHUP. Non copiare codice, interfacce, marchi, grafiche, contenuti o giochi. Non acquistare lo script. Conservare tutto lo scope preesistente CASHUP, incluse aste, giochi proprietari, CONNECT, BRAIN, wallet e divisioni dell'ecosistema.

## Inventario verificato nel ramo PR #32

| Area | Stato verificato | Limite da non nascondere |
|---|---|---|
| Catalogo giochi | 20.000 concept indicizzati; catalogo principale con ricerca e categorie | Concept e varianti generate non sono giochi giocabili |
| Prototipi | 16 prototipi giocabili censiti | Non equivalgono a giochi completi collaudati per il lancio |
| Preferiti e recenti | Implementati in games/favorites.js | Memorizzazione locale sul dispositivo, non sincronizzata tra dispositivi |
| Filtri | Tutti / giocabili / concept nel catalogo | Mancano filtri completi per dispositivo, accessibilità e modalità |
| Progressi | Client cloud progress e migrazione RPC presenti nel ramo | RPC assente dal database live; migrazione non applicata |
| XP, livelli e badge | Requisiti e parti di progressione presenti nella documentazione/progetto | Non dichiarare una progressione globale completa e operativa senza verifica end-to-end |
| Classifiche e tornei | Specifiche e policy competizioni presenti | Classifiche globali e tornei reali non vanno considerati attivi senza backend, antifrode e test |
| CONNECT e community | Moduli e specifiche CASHUP esistenti | Moderazione, privacy, minori e chat richiedono verifica operativa separata |
| Monetizzazione | Desk commerciali, advertising e affiliate registrati nel ramo | Nessun network pubblicitario o affiliate attivo; nessun ricavo provato |
| Gestione editoriale | BRAIN e desk amministrativi documentati | Non autorizzare upload arbitrari di codice eseguibile o pubblicazione automatica |
| Distribuzione esterna | Sei reti identificate come possibili canali da valutare | Nessun account, accordo, SDK, catalogo importato o licenza verificata |

## Funzioni da integrare nel prodotto CASHUP

### A. Scoperta e catalogo
- Ricerca rapida e suggerimenti di ricerca, categorie e sottocategorie.
- Filtri per giocabilità, dispositivo, orientamento, input, accessibilità, durata, modalità single-player/multiplayer e lingua.
- Scaffali editoriali: novità verificate, giochi più giocati, consigliati, preferiti, riprendi partita, tornei ed eventi.
- Ordinamento e paginazione efficienti; caricamento progressivo senza scaricare tutto il catalogo.
- Scheda gioco con stato verificabile: concept, prototipo, QA, pubblicato, sospeso o ritirato.
- Etichette chiare per età, contenuti, accessibilità, connessione richiesta e acquisti/annunci.
- Nessun contatore di popolarità inventato: le classifiche editoriali devono derivare da metriche reali e verificabili.

### B. Esperienza giocatore
- Profilo giocatore, preferiti, cronologia e ripresa della partita.
- Progressi e salvataggi multi-dispositivo con account, sincronizzazione idempotente e gestione conflitti.
- XP non monetari, livelli, obiettivi, badge e statistiche.
- Classifiche opt-in, stagionali e per categoria; protezione anti-cheat e anti-collusione.
- Amici, squadre, inviti, sfide, rematch, lobby e tornei tramite CASHUP CONNECT.
- Accessibilità: controlli touch/tastiera/controller dove supportati, alternative ai gesti, contrasto, testi leggibili, riduzione animazioni e opzioni di difficoltà.
- Separazione rigorosa tra XP, punti promozionali, wallet e premi monetari. Nessun pay-to-win nelle competizioni con premi.

### C. Produzione e pubblicazione giochi CASHUP
- Scheda editoriale e tecnica per ogni gioco: proprietario IP, versione, build, piattaforme, requisiti, asset, lingua, età, accessibilità e dipendenze.
- Pipeline interna: sviluppo, revisione IP, test automatici, QA dispositivo, sicurezza, approvazione e pubblicazione.
- Firma/versionamento delle build, changelog, rollout controllato, rollback e sospensione d'emergenza.
- Nessun caricamento pubblico di script eseguibili; nessuna pubblicazione o aggiornamento automatico senza controlli e approvazione.
- Strumenti e template riutilizzabili per sviluppare internamente i giochi CASHUP.

### D. Distributori esterni e diritti
Valutare, senza attivare account o importazioni, i canali indicati nella scheda Arcadify: GameMonetize, GameDistribution, GamePix, Famobi, Gamezop e HTMLGames.com.
- Priorità: proporre e distribuire giochi CASHUP originali, se i contratti lo consentono.
- Per ogni distributore verificare: titolarità e licenza, esclusività, territori, piattaforme, revenue share, soglie e tempi di pagamento, report, dati personali, pubblicità, responsabilità, rimozione e durata.
- Importare giochi di terzi nel catalogo CASHUP solo con licenza esplicita compatibile con redistribuzione, monetizzazione, piattaforme e territori interessati.
- Nessun scraping, hotlinking, copia di file o aggiramento delle API.
- Nessun account, SDK, API, contratto o spesa attivato con questa decisione.

### E. Monetizzazione e controllo
- Pubblicità configurabile, sponsorizzazioni, affiliate e campagne, con disclosure e consenso dove richiesti.
- Separare ricavi stimati, dichiarati, documentati, riconciliati e realmente incassati.
- XP e progressi non possono essere comprati per falsare classifiche; nessuna penalità per chi rifiuta pubblicità.
- Premi e cashback soltanto con fondi partner effettivamente incassati e verificati, con antifrode e regole pubbliche.
- Dashboard BRAIN con ruoli minimi, audit, metriche aggregate, moderazione, salute dei servizi e controlli di emergenza.

## Ordine di lavoro non distruttivo
1. Chiudere la mappa delle funzioni già esistenti e impedire duplicazioni tra Arcade, CONNECT, BRAIN, progressi, competizioni e AD ENGINE.
2. Completare il catalogo discovery: suggerimenti, filtri accessibilità/dispositivo, scaffali alimentati da dati reali e paginazione.
3. Rendere robusti i progressi: test PostgreSQL isolati, sincronizzazione, conflitti, isolamento proprietari e poi QA su dispositivi; la migrazione live resta separata e soggetta ad autorizzazione.
4. Completare profili, XP, badge, classifiche e tornei con test antiabuso e privacy.
5. Realizzare la pipeline di pubblicazione dei giochi CASHUP con approvazioni e rollback.
6. Valutare contrattualmente i distributori per la distribuzione dei giochi CASHUP; nessun gioco esterno importato prima della verifica dei diritti.
7. Collegare monetizzazione e reporting solo dopo consenso, verifiche legali, provider approvati e test contabili.

## Gate e vincoli
- Tutto il lavoro qui descritto resta nel ramo di integrazione finché non revisionato.
- Nessun merge in main, deploy, migrazione Supabase live, spesa, account provider, contratto, pubblicazione, pagamento o premio monetario senza autorizzazione esplicita.
- I test statici non equivalgono a test runtime; CI non equivale a QA fisico; una scheda catalogo non equivale a gioco completo.
- Lo scope CASHUP resta integrale: i gate determinano la sicurezza dell'attivazione, non cancellano o riducono le funzionalità previste.

## Stato
Questo registro è una mappa di integrazione e gap basata sui file consultati nel ramo al 24/12/2026. Non dichiara operative funzioni che non risultano verificate end-to-end.

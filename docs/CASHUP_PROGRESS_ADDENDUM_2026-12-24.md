# CASHUP — avanzamento integrato e verifiche
Data: 24/12/2026
Branch: integration/cashup-main-sync-2026-12-24
PR: https://github.com/giuseppe85ch-hue/cashup/pull/32
Head al momento della redazione: a0d583d885873717877efd9f96c2338359e69a86
Stato PR: aperta, draft, non merged; nessuna modifica a main o produzione.

## Tranche completata: Arcade e ispirazione Arcadify
- Raccolta locale Arcade: preferiti e cronologia ultimi 10 giochi completati.
- Cronologia agganciata agli ID stabili degli eventi di gioco, non a document.activeElement.
- Filtri del catalogo per tutti i titoli, soli giochi giocabili e soli concept in sviluppo.
- Sedicesimo prototipo originale CASHUP “Fondi le tessere”: motore 4×4 separato e puro; merge singolo per mossa; controlli tastiera, pulsanti e swipe; punteggio e record locali; evento progressi merge-2048.
- Integrazione merge-2048 nella mappa preferiti, nella allowlist client e nella migrazione RPC del branch.
- Test PostgreSQL isolato esteso per verificare che la RPC accetti cashup-merge-2048.
- Cache service worker aggiornata a cashup-v9 e arricchita con gli script Arcade.
- Aggiunti test: test-arcade-favorites e test-merge-2048; aggiornato test-arcade-expansion; aggiunti controlli nei workflow native e cross-platform.
- Aggiornato il registro Arcadify con implementazione e limiti attuali.

## Verifiche svolte
- Revisione statica dei collegamenti: 10 controlli su 10 superati per mapping dei 16 ID, montaggio del gioco, filtro catalogo, PWA cache, allowlist client/migrazione, motore e raccolta.
- La suite Node e i test PostgreSQL sono stati aggiunti ai workflow ma non risultano ancora eseguiti con esito positivo sul head a0d583d.
- Il workflow dependency security ha completato con SUCCESS sul commit precedente d937516; non equivale a verifica sul head corrente.
- Gli ultimi workflow native/cross-platform disponibili sul commit d937516 risultavano cancellati. Sul head a0d583d non era ancora disponibile un run associato al momento del controllo.
- QA fisico Android/iOS non eseguito in questa tranche.

## Stato che non deve essere dichiarato completato
- PR #32 non unita, draft e non pubblicata.
- Il database Supabase live non contiene ancora la RPC cashup_save_game_progress; la migrazione è soltanto nel branch. La sincronizzazione cloud non è quindi operativa nel backend live.
- 84 moduli registrati: 1 active, 10 beta, 73 planned; il registro non prova che tutti i prodotti siano implementati.
- 550 agenti BRAIN sono profili progettati, non agenti attivi o operativi.
- Il contapassi richiede ancora test fisici sul Poco M7; i premi restano disattivati.
- Privacy/termini, cancellazione account E2E, pagamenti, payout, ads live, contratti partner e verifica store restano gate separati.
- Concept, varianti generative e prototipi non vanno contati come giochi completi pronti al lancio.

## Sicurezza e autorizzazioni
Nessun acquisto, spesa, contratto, account partner, attivazione di pagamenti/premi, migrazione Supabase live, deploy produzione o merge su main è stato eseguito. Le modifiche sono limitate al branch di integrazione. Le operazioni irreversibili richiedono approvazione esplicita.


## Aggiornamento workspace operativi — 24/12/2026, tranche CRM e Booking

- Aggiunto `ecosystem/customer-crm-loyalty-desk.html`: anagrafica locale di contatti, lead, clienti e partner, follow-up, ricerca, consenso marketing esplicito, CSV e backup JSON.
- Aggiunto `ecosystem/booking-appointments-desk.html`: agenda locale per servizi/strutture/operatori, prenotazioni con data/ora/durata, controllo sovrapposizioni per operatore, ciclo richiesta/confermata/completata/annullata, ricerca, CSV e backup JSON.
- I due desk sono collegati a `ecosystem/index.html`; entrambi sono prototipi browser-local e non sono CRM cloud, sistema di invio marketing, calendario sincronizzato, servizio di conferma o incasso.
- Test statici dedicati: `scripts/test-customer-crm-loyalty-desk.cjs` e `scripts/test-booking-appointments-desk.cjs`; comandi `npm run test:customer-crm` e `npm run test:booking`.
- Corretto il test Booking per verificare correttamente `localStorage.setItem`.
- Corretto il workflow `.github/workflows/product-workspaces.yml`: aggiunti i percorsi CRM, Ordini/Resi e Booking ai trigger push del branch `integration/**`, oltre ai test associati. Prima della correzione, questi percorsi non erano tutti inclusi nei trigger push.
- Verifica via GitHub Contents: file, comandi, percorsi e step workflow presenti. Per il commit `5a5d84c79b7b88f83bad7605eac32cc242d40c47` non risultano workflow run push restituiti al controllo; quindi nessun test CI è dichiarato superato. Tentativo di clone per esecuzione Node locale non riuscito per assenza di risoluzione DNS nel runtime.
- Nessun merge in `main`, deploy, modifica Supabase, spesa, provider, pagamento, pubblicazione o attivazione commerciale.


## Tranche catalogo giochi — target 25 milioni + mini-giochi separati — 24/12/2026

- Esteso `games/procedural-catalog.js` da 10.000.000 a 25.000.000 configurazioni deterministiche consultabili a pagine, senza materializzare 25 milioni di record statici.
- Ogni elemento è marcato `status: generated-variant` e `playable: false`; la generazione combina famiglie, meccaniche, modalità, temi, difficoltà e regole. Queste varianti NON sono 25 milioni di giochi completi e non aumentano il conteggio dei prodotti distinti approvati.
- Aggiunto `games/mini-games/procedural-catalog.js`: indice separato di 6.500.000 configurazioni di mini-game, basato su 25 famiglie. Ogni voce è `playable: false` e `countedAsComplete: false`; il catalogo mini resta separato dal totale giochi principali.
- Aggiunti test di confine, determinismo, paginazione e salvaguardie anti-conteggio: `scripts/test-procedural-game-catalog.cjs` e `scripts/test-mini-game-procedural-catalog.cjs`.
- Comandi: `npm run test:game-catalog` e `npm run test:mini-game-variants`. Il comando `test:game-catalog` include anche il controllo dei mini-game.
- Workflow aggiornato per includere sorgenti e test nei trigger push `integration/**` e pull request verso `main`, con step `npm run test:game-catalog`.
- Il manifest `games/mini-games/catalog.json` mantiene il target approvato di 6.500.000 mini-giochi completi al lancio; i dati correnti del manifest restano 20.000 concept indicizzati e 0 mini-giochi verificati giocabili. La policy principale mantiene separati i concept e le varianti dai giochi completi.
- Verificati via GitHub Contents: limiti finali, comandi, test, filtri push/PR e step CI presenti. Non è stato possibile eseguire Node/CI nel runtime di questa sessione; nessun test è dichiarato superato. Nessun merge, deploy, spesa o modifica live.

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

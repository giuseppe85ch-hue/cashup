# CASHUP — audit di acquisizione pacchetto giochi del 26/12/2026

**Fonte:** archivio caricato dall'utente `pacchetto_giochi_completo (1).zip` e pacchetto revisionato `pacchetto_giochi_cashup_revisionato.zip`.
**Branch di riferimento all'avvio:** `4e7df46d56943bc95074f39e52a91c92c5626007`.
**Ambito:** sola verifica statica dei due HTML e dei relativi script inline. Nessun test browser/device, nessuna integrazione runtime, nessun deploy.

## Inventario verificato
- `pacchetto_unico_3_giochi.html`: 20.939 byte nella copia revisionata; un blocco script inline; 26 attributi/event handler onclick; persistenza locale tramite localStorage.
- `catalogo_15x100_hub.html`: 10.185 byte nella copia revisionata; un blocco script inline; catalogo dichiarato di 15 sezioni × 100 = 1.500 concept.
- I tre prototipi sono: Atelier Chef Express, Orbital Lab e Studio & Loft.

## Test eseguiti
- Estrazione dei due script inline e controllo sintattico con `node --check` (Node.js v22.16.0).
- Archivio originale: script di `pacchetto_unico_3_giochi.html` PASS; script di `catalogo_15x100_hub.html` FAIL per stringa JavaScript spezzata nell'alert di `copyBrief`.
- Archivio revisionato: entrambi gli script PASS. La correzione è effettivamente presente: `alert('Brief copiato:\\n' + txt);`.
- Nessun test end-to-end o prova di esecuzione su browser/mobile è stato eseguito.

## Classificazione corretta
- I tre titoli sono prototipi HTML interattivi, non giochi release-certified.
- Le 1.500 voci sono concept/schede del catalogo, non 1.500 giochi completi distinti.
- I dati del pacchetto sono conservati in localStorage; non è presente una chiamata fetch o un collegamento verificato al backend CASHUP nel codice esaminato.
- Punteggi e progressi del pacchetto non sono collegati a profilo autenticato, ledger, anti-cheat o sincronizzazione cloud.
- Non conteggiare questi elementi come incremento del totale dei giochi completi o dei mini-giochi QA approvati.

## Esito e prossimi gate
1. Conservare il pacchetto come fonte di intake e non sovrascrivere gli asset storici.
2. Confrontare i tre prototipi con i giochi già presenti in `games/` per evitare duplicazioni e scegliere eventuali componenti riutilizzabili.
3. Per ogni prototipo selezionato: definire contratto di integrazione, isolare stato e rendering, introdurre test deterministici, accessibilità, gestione errori/storage, telemetria privacy-conscious e QA browser/dispositivo.
4. Collegare progressi e identità solo tramite API/RPC e policy server-side verificate; non fidarsi di punti calcolati o scritti dal client.
5. Il catalogo 1.500 resta un backlog da deduplicare e classificare; non trasformare automaticamente i brief in giochi generati.

## Limiti
Questo audit certifica soltanto l'inventario e il controllo sintattico dei due script nella copia revisionata. Non certifica qualità ludica, correttezza funzionale, sicurezza completa, compatibilità, integrazione CASHUP o prontezza alla pubblicazione.

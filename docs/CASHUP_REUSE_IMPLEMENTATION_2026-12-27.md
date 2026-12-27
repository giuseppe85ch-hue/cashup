# CASHUP — riuso implementato 27/12/2026
Stato: modifica sul branch di integrazione, non deployata. Test non eseguiti in questo intervento.
- Creato shared/business-name.js: normalizzazione nome attività condivisa; API normalize e requireName.
- ReputaAI e LocalPost importano il helper in Node e lo caricano prima del core nelle pagine HTML. Restano distinti i messaggi di validazione e i dati locali.
- AutoCare mantiene la logica veicoli separata: nessuna modifica.
- Aggiunto `scripts/test-shared-business-name.cjs` e comando `npm run test:shared-business-name`: copre normalize/requireName, integrazione Node ReputaAI/LocalPost e caricamento del helper nelle due pagine HTML.
- `product-workspaces.yml` esegue il test condiviso prima delle tre suite prodotto; `shared/**` è incluso nei filtri push e pull_request.
- **Limite:** il test è stato aggiunto ma non ancora eseguito da CI al momento dell'aggiornamento; la verifica browser reale resta da fare.
- Successivi candidati: esportazione JSON, modelli di bozza, gestione aziende; estrarre solo dopo confronto dei comportamenti e test. Nessun dato o archivio locale migrato.
- Nessun deploy, merge, spesa o attivazione commerciale. L'intero ecosistema rimane da completare e validare.

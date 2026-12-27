# CASHUP — riuso implementato 27/12/2026
Stato: modifica sul branch di integrazione, non deployata. Test non eseguiti in questo intervento.
- Creato shared/business-name.js: normalizzazione nome attività condivisa; API normalize e requireName.
- ReputaAI e LocalPost importano il helper in Node e lo caricano prima del core nelle pagine HTML. Restano distinti i messaggi di validazione e i dati locali.
- AutoCare mantiene la logica veicoli separata: nessuna modifica.
- Prossimo gate: eseguire test workspace e verifica browser dei due prodotti, inclusi percorsi relativi in hosting. Verificare che il workflow includa il nuovo file.
- Successivi candidati: esportazione JSON, modelli di bozza, gestione aziende; estrarre solo dopo confronto dei comportamenti e test. Nessun dato o archivio locale migrato.
- Nessun deploy, merge, spesa o attivazione commerciale. L'intero ecosistema rimane da completare e validare.

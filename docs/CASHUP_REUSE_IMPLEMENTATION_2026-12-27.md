# CASHUP — riuso implementato 27/12/2026
Stato: modifica sul branch di integrazione, non deployata. Test non eseguiti in questo intervento.
- Creato shared/business-name.js: normalizzazione nome attività condivisa; API normalize e requireName.
- ReputaAI e LocalPost importano il helper in Node e lo caricano prima del core nelle pagine HTML. Restano distinti i messaggi di validazione e i dati locali.
- AutoCare mantiene la logica veicoli separata: nessuna modifica.
- Aggiunto `scripts/test-shared-business-name.cjs` e comando `npm run test:shared-business-name`: copre normalize/requireName, integrazione Node ReputaAI/LocalPost e caricamento del helper nelle due pagine HTML.
- `product-workspaces.yml` esegue il test condiviso prima delle tre suite prodotto; `shared/**` è incluso nei filtri push e pull_request.
- **Limite:** il test è stato aggiunto ma non ancora eseguito da CI al momento dell'aggiornamento; la verifica browser reale resta da fare.
- Successivi candidati: esportazione JSON, modelli di bozza, gestione aziende; estrarre solo dopo confronto dei comportamenti e test. Nessun dato o archivio locale migrato.
- Creato `shared/download-json.js` e integrato in ReputaAI, LocalPost e AutoCare: i tre export JSON riutilizzano la stessa funzione, mantenendo nomi file e contenuti specifici per prodotto.
- Aggiunto `scripts/test-shared-json-download.cjs` con ambiente browser simulato; `npm run test:shared-json-download` verifica JSON, MIME type, click e rilascio URL. Le tre suite prodotto verificano anche il collegamento al helper.
- **Stato test:** i workflow GitHub sono stati creati/aggiornati, ma le run associate risultano `failure` e il connettore non espone job/log (array vuoti); non è possibile attribuire la causa né dichiarare i test superati. Esecuzione locale non disponibile in questa sessione.
- Creato `shared/html-escape.js` e integrato in ReputaAI, LocalPost e AutoCare: le tre interfacce delegano ora l'escape HTML alla stessa funzione, preservando i nomi wrapper locali.
- Aggiunto `scripts/test-shared-html-escape.cjs` e comando `npm run test:shared-html-escape`; step CI dedicato e asserzioni di integrazione nelle tre suite workspace.
- Verifica statica dei file e dei collegamenti completata; **esecuzione dei test non confermata** perché le run Actions precedenti non espongono job/log nel connettore. Nessun risultato runtime dichiarato.
- Creato `shared/business-profile.js`, modello configurabile comune ai workspace: settore libero (non limitato a un elenco chiuso), sottosettore, dimensione da autonomo a gruppo/enterprise, modello B2B/B2C/ibrido/pubblico/non profit, sedi, reparti, canali, segmenti clienti, prodotti abilitati e campi personalizzati.
- Caricato il modello nei workspace ReputaAI, LocalPost e AutoCare; aggiunto test unitario, comando npm, step CI e asserzioni nelle tre suite per verificare il caricamento.
- **Limite esplicito:** questa è la base dati/configurazione condivisa; i moduli sono caricati ma le schermate di onboarding, i controlli per piano/dimensione e l'adattamento completo delle funzioni a ogni settore devono ancora essere implementati e verificati. Non dichiarare ancora le app universali o pronte per ogni azienda.
- Verifica statica dei collegamenti effettuata; esecuzione dei test runtime non confermata.
- Nessun deploy, merge, spesa o attivazione commerciale. L'intero ecosistema rimane da completare e validare.


## Onboarding aziendale universale — 27/12/2026
`shared/business-onboarding.js` trasforma il profilo condiviso in un modulo di configurazione utilizzabile nelle tre workspace. ReputaAI, LocalPost AI e AutoCare AI caricano il modulo e montano il form con chiavi localStorage distinte per prodotto. Campi inclusi: nome, settore libero, dimensione (autonomo → gruppo/enterprise), modello operativo, paese, valuta, sedi, reparti e descrizione. I dati restano locali al browser; non esiste ancora account multi-tenant, sincronizzazione cloud o gestione utenti/ruoli. Test statici e di modello aggiunti in `scripts/test-shared-business-onboarding.cjs`; comando npm e workflow aggiunti. Esito runtime/CI non ancora confermato.


## LocalPost — settori aziendali senza catalogo chiuso
Il campo Settore è ora testo libero con suggerimenti facoltativi. `LocalPostCore.generate` conserva i template per i settori già supportati e genera un testo introduttivo generico per qualsiasi settore aggiuntivo; l'hashtag di settore deriva dal valore inserito. La suite `scripts/test-localpost-workspace.cjs` include controlli per un settore non predefinito. Test Node/CI non eseguiti in questo passaggio.

# CASHUP — Notice, Action & Appeals Workflow

Data: 22 dicembre 2026. Stato: modello operativo interno e prototipo locale; non è un servizio attivo né una valutazione legale definitiva.

## Perché serve
CASHUP prevede marketplace, social, creator, seller e contenuti. Prima di attivare queste funzioni occorre valutare il ruolo di ciascun servizio ai sensi del Digital Services Act (DSA). Non tutte le funzionalità hanno automaticamente lo stesso inquadramento o gli stessi obblighi.

Fonti ufficiali:
- Regolamento (UE) 2022/2065, in particolare artt. 16, 17, 20 e 21: https://eur-lex.europa.eu/eli/reg/2022/2065
- Commissione europea, DSA: https://digital-strategy.ec.europa.eu/en/policies/digital-services-act
- Commissione europea, notice & action: https://digital-strategy.ec.europa.eu/en/policies/dsa-notice-and-action-mechanism
- Commissione europea, diritti utenti e ricorsi: https://digital-strategy.ec.europa.eu/en/factpages/user-rights-under-digital-services-act

## Flusso A — Segnalazione (notice)
1. Rendere il meccanismo facilmente reperibile nel contesto del contenuto, prodotto, servizio o profilo, se applicabile.
2. Richiedere elementi sufficientemente precisi e motivati, evitando raccolta eccessiva di dati personali.
3. Registrare ricezione, categoria, riferimento, timestamp e stato; fornire conferma quando previsto e possibile.
4. Valutare con diligenza, imparzialità e tempestività; preservare evidenze con accesso ristretto.
5. Comunicare l'esito e le ragioni, inclusi i rimedi pertinenti quando richiesto.

## Flusso B — Decisione e motivazione
- Conservare la regola/condizione applicata, i fatti rilevanti e il tipo di misura (rimozione, limitazione visibilità, sospensione account/servizio o monetizzazione).
- Fornire una motivazione chiara quando richiesta dall'art. 17 DSA; evitare motivazioni generiche.
- Registrare se strumenti automatizzati hanno avuto un ruolo, quando l'obbligo si applica.
- Non trattare una decisione provvisoria o un semplice flag come decisione finale.

## Flusso C — Reclamo / appello interno
- Valutare l'applicabilità dell'art. 20 DSA al singolo servizio e l'eventuale esenzione per micro/piccole imprese; non presumere l'esenzione senza verifica, e considerare le eccezioni previste per VLOP.
- Dove richiesto, il sistema deve essere gratuito, facilmente accessibile, elettronico e user-friendly.
- Le decisioni impugnabili includono, tra l'altro, rimozione/restrizione contenuti, sospensione servizio/account e limitazione monetizzazione per ragioni di illegalità o incompatibilità con i termini.
- La finestra minima di accesso al sistema interno di reclamo prevista dall'art. 20 è di sei mesi dalla comunicazione della decisione pertinente. Allineare il periodo con minimizzazione, basi giuridiche e retention privacy.
- Gestire i reclami tempestivamente, senza discriminazioni o arbitrarietà; decisioni sottoposte a revisione umana, sotto supervisione di personale qualificato e non esclusivamente automatizzate.
- Comunicare una decisione motivata e le possibilità di risoluzione extragiudiziale pertinenti.

## Flusso D — Revisione e qualità
- Revisore umano distinto quando possibile dal decisore originario.
- Esito documentato: conferma, annullamento, modifica o ritiro.
- Campionamento qualità, metriche aggregate, controllo bias e audit trail.
- Escalation per minori, minacce, frodi, prodotti contraffatti e rischi immediati secondo procedure dedicate.

## Protezione dati ed evidenze
Il prototipo non deve contenere nomi, email, account ID, documenti, dati sanitari, credenziali, contenuti illegali o prove sensibili. In un sistema reale: separare il fascicolo evidenze dal registro di workflow; cifrare, limitare accessi, registrare gli accessi, definire retention, cancellazione e richieste degli interessati. Conservare i reclami per il periodo minimo previsto dall'art. 20 quando applicabile, documentando la base giuridica e le regole privacy.

## Gate di attivazione
1. Parere scritto su classificazione dei servizi e obblighi DSA per ruolo/dimensione.
2. Canale pubblico accessibile e testato, non questo desk locale.
3. Procedure, modelli di decisione e motivazioni approvati.
4. Ruoli, personale qualificato, formazione e copertura operativa.
5. Sistema sicuro per evidenze, accessi, audit, retention e cancellazione.
6. Processo reclami gratuito e supervisione umana ove richiesti.
7. Test end-to-end, metriche e approvazione esplicita prima del lancio.

## Implementazione presente
- UI locale: `ecosystem/notice-appeals-desk.html`.
- Contratto: `ecosystem/notice-appeals-contract.json`.
- Test: `npm run test:notice-appeals-desk`.

Non riceve segnalazioni dal pubblico, non invia notifiche, non archivia prove, non applica misure e non dimostra conformità DSA.

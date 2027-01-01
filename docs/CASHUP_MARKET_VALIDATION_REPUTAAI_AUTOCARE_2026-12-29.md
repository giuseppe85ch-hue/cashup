# CASHUP — dossier preliminare di mercato: ReputaAI Hospitality e AutoCare AI — 2026-12-29

## Scopo
Confronto preliminare con prezzi pubblici e vincoli tecnici verificati. Non è una decisione definitiva di prezzo, non prova domanda per CASHUP e non autorizza spese, contatti, contratti o pubblicazioni. Obiettivo: capire se esiste una via B2B a basso costo e con incasso anticipato, da confrontare con il resto delle 33 divisioni.

# A. ReputaAI Hospitality

## Benchmark pubblico osservato
I prezzi sotto sono quelli pubblicati dai fornitori consultati, con valute e unità differenti; non sono perfettamente comparabili e vanno ricontrollati prima di ogni scelta.

| Prodotto | Prezzo pubblico osservato | Perimetro/nota |
|---|---:|---|
| Respondelligent | CHF 39/mese per location, annuale, IVA esclusa | review monitoring/analytics, AI replies disponibili nell'offerta; prezzo d'ingresso pubblicato |
| Voxtya | €29/mese per servizio; €44/mese per collection + replies | per location; extra location a pagamento; fonte aggiornata 13/12/2026 |
| Praising.ai | $19/$29/$49 al mese | tier small business, multi-location/volumi progressivi |
| GuestRevu | $34.99/mese Core; $93–348/mese Pro+ | per property; hospitality, copertura e analisi più ampie |
| Reva | $69/mese minimo Reviews; $149 Intelligence; $199 bundle | prezzo per unità + minimo mensile; focus hotel/property |

## Implicazioni
- Il solo "scrive risposte AI alle recensioni" è già una funzione competitiva e price-sensitive: non è una differenziazione sufficiente.
- Il mercato mostra fasce pubbliche da entry low-cost a piattaforme hospitality più complete; la valuta, il numero di sedi, il volume e le integrazioni cambiano il prezzo.
- Non partire con un prodotto che richieda costosi connettori multi-portale o SMS. Primo perimetro dimostrativo: import/manual paste di recensioni, bozza multilingue, tono per brand, approvazione umana, storico e report esportabile.
- Il posizionamento da testare: workflow hospitality (hotel/B&B/ristoranti), risposte coerenti col brand, traduzione/tono, gestione multi-sede, analisi temi ricorrenti e supervisione umana; non promettere aumento di ranking o prenotazioni.
- Non generare, comprare o filtrare recensioni positive; nessun incentivo condizionato al voto. Richiedere feedback autentico senza manipolare la valutazione.

## Blocco tecnico da verificare prima di automatizzare Google
- La documentazione Google Business Profile indica che l'accesso API va richiesto; il richiedente deve gestire un profilo business verificato e attivo da oltre 60 giorni e avere un sito che rappresenti il business indicato sul profilo.
- La nuova Business Profile Reviews API è indicata come v1alpha nelle guide consultate (aggiornamento Google del 08/12/2026). Consente lettura recensioni, summary e gestione risposte; le recensioni sono disponibili solo per location verificate. L'API può richiedere approvazione del progetto e quota.
- Le risposte passano moderazione Google e possono essere pending/approved/rejected; non trattare l'invio API come pubblicazione garantita.
- Di conseguenza: la prima demo deve funzionare senza dipendere dall'approvazione API. Automazione e multi-location restano feature bloccate fino a prova di accesso, policy, permessi OAuth, sicurezza token e moderazione.

## Esperimento senza spesa
1. Preparare demo locale con 20 recensioni sintetiche, 3 stili di brand e lingue diverse.
2. Far valutare il flusso a 5–10 operatori hospitality solo dopo autorizzazione a contattarli; in questo documento non è stato contattato nessuno.
3. Misurare minuti risparmiati per risposta, correzioni umane, qualità linguistica, errori/fatti inventati e intenzione di pagare.
4. Testare tre fasce di prezzo solo come domande di disponibilità a pagare, non come listino approvato: €19–29, €39–49, €69+ per location/mese, con funzionalità e limiti distinti.
5. Confrontare costi reali di inferenza, hosting, supporto e integrazioni; MCU deve restare positivo anche con uso intensivo e revisione umana.
6. Nessun pilot con account Google reale finché API access, OAuth, sicurezza e consenso del proprietario non sono verificati.

## Route-to-market candidata
B2B SaaS per singola struttura, piano mensile cancellabile, eventuale multi-location; onboarding manuale e trasparente; upsell analytics/workflow. Ricavo ricorrente solo da clienti paganti. Possibile white-label/API in seguito, dopo prodotto stabile e supporto misurato.

# B. AutoCare AI

## Benchmark pubblico osservato
| Prodotto | Prezzo pubblico osservato | Perimetro/nota |
|---|---:|---|
| GarageFlow | €39 / €79 / €129 al mese | software officina, livelli per utenti/funzioni |
| Garage Metrix | $20/mese Starter; $50/mese Professional | gestionale officina, trial limitato |
| GarageBox | preventivo su richiesta | gestionale più ampio per officine e team |

## Implicazioni
- Questi prodotti sono principalmente gestionali B2B per officine; non sono un confronto perfetto per un assistente digitale del proprietario del veicolo.
- Non entrare subito in competizione con ERP/officina: per AutoCare AI è più prudente validare un prodotto owner-first: scheda veicolo, manutenzioni documentate, promemoria, costi, scadenze, archivio fatture, checklist pre-viaggio e spiegazione non vincolante di codici/termini tecnici.
- Le raccomandazioni su sicurezza, guasti e riparazioni devono indirizzare a un professionista; non dare istruzioni rischiose o diagnosi certe.
- Monetizzazione candidata: piano premium proprietario con funzioni utili e/o referral trasparenti a officine/ricambi, solo quando i partner pagano commissioni verificabili. Nessun magazzino e nessun acquisto stock.
- La qualità dei dati veicolo e dei promemoria è la base del prodotto; dati non verificati devono essere marcati come tali.

## Esperimento senza spesa
1. Demo locale con due veicoli campione e dati esplicitamente sintetici; non usare dati personali di terzi.
2. Testare inserimento veicolo, scadenze, registro manutenzione, spese e promemoria; verificare che ogni dato sia modificabile e tracciabile.
3. Chiedere a un piccolo gruppo di proprietari se pagherebbero per archivio, reminder e gestione spese; nessun contatto è stato effettuato.
4. Testare disponibilità a pagare con fasce esplorative €2.99–4.99/mese, €19.99–29.99/anno e famiglia/multi-veicolo, senza approvare il listino.
5. Confrontare il costo annuale di supporto, notifiche, storage e assistenza con il ricavo netto per account.
6. Referral/affiliate solo dopo approvazione partner, disclosure, tracking e prova di payout.

# C. Confronto di priorità commerciale (provvisorio)

| Criterio | ReputaAI Hospitality | AutoCare AI |
|---|---|---|
| Pagatore | struttura ricettiva/ristorante | proprietario veicolo; potenzialmente partner B2B |
| Ricavo ricorrente | SaaS per location | subscription per account/veicolo |
| Dipendenza critica | accesso recensioni/API e OAuth | accuratezza dati e manutenzione contenuti |
| Costo variabile | inferenza AI, storage, supporto, integrazioni | notifiche, storage, dati tecnici, supporto |
| Via MVP a costo basso | demo manuale/import e bozza | archivio/promemoria locale con dati utente |
| Rischio principale | API access non garantito, privacy e risposte errate | responsabilità su indicazioni tecniche e dati inesatti |
| Gate commerciale | 5–10 discovery, pilot pagante, MCU positivo | disponibilità a pagare, retention, MCU positivo |

**Priorità di ricerca:** ReputaAI ha un percorso B2B con prezzo mensile già visibile nel mercato, ma API access è un gate importante. AutoCare può essere testato con un MVP più autonomo e senza integrazioni a pagamento, ma la monetizzazione owner-side e la retention vanno provate. Nessuna delle due è dichiarata vincente o già pronta alla vendita.

## Fonti consultate il 29/12/2026
- Respondelligent pricing: https://respondelligent.com/en/pricing/
- Voxtya pricing benchmark (pagina aggiornata 13/12/2026): https://voxtya.com/en/review-management-software-pricing
- Praising.ai pricing: https://praising.ai/review-management-software-pricing-small-business
- GuestRevu packages: https://www.guestrevu.com/packages-pricing
- Reva pricing: https://www.joinreva.com/pricing
- Google Business Profile API prerequisites: https://developers.google.com/my-business/content/prereqs
- Google Business Profile Reviews API: https://developers.google.com/my-business/content/reviews-api
- Google API updates (08/12/2026): https://developers.google.com/my-business/content/latest-updates
- GarageFlow pricing: https://www.garageflow.cloud/pricing
- Garage Metrix pricing: https://garagemetrix.com/pricing/
- GarageBox pricing: https://www.garagebox.io/en/pricing

## Stato
Ricerca preliminare desk completata sui prezzi pubblici e prerequisiti tecnici; non sono state svolte interviste, non è stata contattata alcuna azienda, non sono stati richiesti accessi API, non è stata scelta una tariffa e non è stata attivata alcuna spesa.

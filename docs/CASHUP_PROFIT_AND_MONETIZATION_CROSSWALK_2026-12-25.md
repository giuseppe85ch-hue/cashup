# CASHUP — verifica catalogo profit e crosswalk commerciale
Data: 25 dicembre 2026. Stato: audit documentale, non attivazione commerciale.

## Catalogo profit
Aperti i dieci file `ecosystem/profit-opportunities/sector-opportunities-01.json` fino a `-10.json`: 500 record ciascuno, 5.000 record totali. Il conteggio è di record, non di prodotti unici o di prodotti realizzati. Esempio: profit-0001, registro digitale dei flussi per microimprese industriali; modello abbonamento B2B, stato idea-backlog, not-implemented, approvazione umana e revisione legale/dati richieste. Ogni record va mantenuto con ID e fonte. Deduplicazione semantica e verifica commerciale non completate.

## Collegamenti commerciali da verificare
La matrice `ecosystem/cost-funding-matrix.json` contiene 33 divisioni; `ecosystem/module-economic-traceability.json` collega 84 moduli. `ecosystem/division-monetization-map.json` contiene 26 voci, con granularità diversa. La seguente è una proposta di crosswalk, non una nuova approvazione dei modelli. I numeri indicano division-XX. Conservare integralmente le regole free/paid/advertising/affiliate/partner/guardrails della fonte.
- market, seller, deals: 07
- luxury: 08
- live: 09
- arcade-games: 04, 05, 06
- social: 10
- creator, media: 11; creator anche 32
- ai: 12
- motor, auto: 13; auto anche 25, 27 secondo funzione
- fishing: 14
- kids: 15
- sports: 16
- sim: 17
- travel: 18
- food: 19
- home: 20
- jobs: 21
- finance: 22
- education: 23
- machines-mobility: 25
- electronics-technology: 26
- electric-mobility: 27
- community-services: 10, 18, 20, 33 secondo servizio; verificare per singola funzione.

## Lacune da trattare
Non risulta una voce commerciale autonoma con lo stesso nome per core 01, steps 02, rewards 03, advertising 28, affiliate 29, localization 30, trust/legal 31, customization 32, maps 33 e fragrance 24. Alcune sono trasversali o incluse in voci aggregate: non assumere assenza di modelli o approvazione di nuovi modelli. Per ciascuna divisione occorre una matrice di collegamenti a livello di funzione con evidenza delle regole ereditate, costi e gate. La traceability 84/33 resta la fonte di classificazione dei moduli.
Nessuna spesa, attivazione, contratto, pubblicazione o riduzione di ambito autorizzata.

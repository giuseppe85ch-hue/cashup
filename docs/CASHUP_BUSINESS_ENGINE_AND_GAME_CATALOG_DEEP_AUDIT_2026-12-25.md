# CASHUP — deep audit Business Engine, crosswalk economico e cataloghi giochi
Data: 25 dicembre 2026  
Branch: `integration/cashup-main-sync-2026-12-24`  
Head di partenza aggiornato dopo conflitto di scrittura: `b327856c319e4b7fa4f2ea3d26f7c24f8cd863d8`

## 1. Fonti e metodo
Lettura diretta dei file JSON, documenti e script indicati. Verifiche strutturali sui record restituiti da GitHub; conteggi di record non equivalgono a validazione di mercato, release o ricavi. Conservare tutti gli ID e le versioni storiche; nessuna deduplicazione distruttiva.
Fonti: `ecosystem/commercial-crosswalk-candidates-2026-12-25.json`, `ecosystem/transversal-commercial-gaps-2026-12-25.json`, `ecosystem/cost-funding-matrix.json`, `ecosystem/module-economic-traceability.json`, `ecosystem/division-monetization-map.json`, `scripts/validate-commercial-crosswalk.mjs`, `docs/CASHUP_OPPORTUNITY_TO_MODULE_CROSSWALK_2026-12-24.md`, `docs/CASHUP_OPPORTUNITY_PORTFOLIO_AUDIT_2026-12-24.md`, `games/catalog-index.json`, `games/catalog-policy.json`, 19 shard principali, indice e 10 shard mini-games, README mini-games e tre cataloghi specializzati.

## 2. CASHUP BUSINESS ENGINE — riconciliazione strutturale
- 33 divisioni economiche; 26 superfici commerciali; 84 moduli.
- Tracciabilità economica: 84 righe, una per modulo; nessun module_id duplicato.
- 34 collegamenti candidati commercial↔economic in entrambe le direzioni; simmetria dei link verificata.
- 8 divisioni senza collegamento commerciale diretto, identiche al registro trasversale: `division-01` Core platform/accounts/identity; `division-02` Steps/movement/health integrations; `division-03` Rewards/wallet/loyalty; `division-24` Fragrance/daily-use products; `division-28` Advertising/publisher network; `division-29` Affiliate/partner commerce; `division-30` Payments/billing/financial operations; `division-31` Trust/safety/legal/operations.
Sono divisioni trasversali/abilitanti, non moduli mancanti. Wallet, premi, pagamenti, pubblicità e affiliate hanno dipendenze di funding, ledger, consenso, antifrode, compliance e settlement.

Il validator `scripts/validate-commercial-crosswalk.mjs` controlla ID univoci, insiemi, copertura moduli, simmetria link e corrispondenza delle otto divisioni trasversali. Il suo esito specifica che i link sono candidati, non approvazioni commerciali. Non prova buyer, domanda, partner, prezzi, margini, CAC, retention, compliance completata o funzionalità live.

Il dossier `CASHUP_OPPORTUNITY_TO_MODULE_CROSSWALK_2026-12-24.md` descrive 30 prodotti distinti, tutti proposti/non validati/non implementati. Possono condividere un nucleo tecnico (partner registry, campagne, attribution, reconciliation, consent, fraud, settlement), ma non vanno fusi in un unico prodotto indistinto.

### 2.1 Registri opportunità
Conteggi del portfolio: 5.000 profit-focused + 500 advertising/affiliate + 500 detailed operations + 1.230 registri complementari = **7.230 record-occurrence**. I 1.230 complementari sono la somma aritmetica di 300 international expansion, 160 international backlog, 200 vertical atlas, 200 opportunity backlog, 250 new opportunity wave e 120 new monetization.
**7.230 non è il numero di opportunità uniche o validate.** La deduplicazione semantica integrale non è certificata; mantenere ogni ID e creare relazioni/equivalenze senza cancellare record.

## 3. Catalogo principale giochi
- Indice: 20.000 concept, 19 shard; tutti i 19 shard letti, quantità 9.000 + 8.000 + 3.000 = **20.000 record**.
- Gli ID sono risultati univoci nei tre gruppi; l'indice distingue intervalli `CU-0001…CU-10000` e `CU2-00001…CU2-10000`.
- I record campionati sono `planned`, `playable=false`, `test_status=not_tested`; indice/policy dichiara 16 prototipi arcade e **0 giochi principali release-verified**.
- La policy richiede almeno **25.000.001** giochi principali distinti e completi; gameplay, controlli, progressione, contenuti, asset originali/licenziati, audio, salvataggi, accessibilità, sicurezza/multiplayer ove necessario, QA dispositivi e approvazione release. Nessun numero di lancio approvato e nessun tetto finale specificato. Reskin, seed procedurali, preset, rotazioni e variazioni cosmetiche non contano come giochi completi distinti.

### 3.1 Discrepanza tassonomica
L'indice contiene 1.000 record categoria: 100 `existing_category`, 500 `planned_category`, 400 `proposed_category`. Il piano approvato di 600 è composto da 100 esistenti + 500 pianificate; le altre 400 sono proposte.
Ma la somma del campo `count` nelle 1.000 categorie è **10.000**, mentre i 19 shard contengono **20.000** concept. L'indice dichiara inoltre 100 categorie attualmente authored. Distribuzione effettiva per categoria e conteggio aggregato non sono quindi riconciliati. Rigenerare la distribuzione direttamente dai record e testarla; non correggere i valori manualmente senza una rigenerazione riproducibile.

### 3.2 Artefatto storico in conflitto
`games/catalog-expansion-2026-12-21.json` è marcato proposta tassonomica/non implementata e riporta 25M giochi, 20M launch-ready e 6,5M mini-games. La policy/decisione successiva prevale: oltre 25M giochi principali completi (minimo codificato 25.000.001), nessuna soglia numerica di lancio recuperata e 20.000 mini-games separati. Conservare l'artefatto storico, ma marcarlo come non normativo in aggiornamento successivo controllato.

## 4. Mini-games
- Indice: target/count 20.000, 10 shard, separati dal catalogo principale.
- Tutti i 10 shard letti: 16.000 + 4.000 = **20.000 record**; ID univoci nei due gruppi.
- Indice: 0 mini-games release-verified e 4 prototipi standalone.
- README: Memory Grid, Reflex Arena, Number Sprint e Brick Orbit hanno gameplay implementato; non sono release-certificati. Per alcuni test runtime/CI/device QA era ancora da confermare nel README.
I 20.000 record sono concept, non giochi pronti.

## 5. Cataloghi specializzati
Conteggi e ID univoci dentro ciascun file:
- Machines & Mobility World: 326 concept, 16 divisioni.
- Electronics & Technology World: 64 concept, 16 aree.
- Electric Motors & Powertrain World: 120 concept, 24 domini.
Totale aritmetico 510 concept specializzati. Tutti i file dichiarano contenuti concettuali, non giochi/prodotti hardware/sistemi implementati. Non sommarli ai giochi completi.

## 6. Lavori tecnici derivati
1. Rigenerare conteggi e distribuzione delle categorie dei 20.000 record, riconciliando il totale 10.000 dell'indice.
2. Marcare come storico/non normativo l'espansione 21/12 (20M launch, 6,5M mini-games), senza cancellarla.
3. Per ciascuno dei 30 prodotti creare scheda verificabile: buyer, problema, alternative, prova domanda, pricing, unit economics, costi, compliance, dati, dipendenze, implementazione.
4. Preservare le otto divisioni trasversali e definire owner/gate e relazioni indirette.
5. Deduplicare semanticamente 7.230 record-occurrence mantenendo ID e relazioni.
6. Verificare le 26 superfici commerciali contro UI, route, API, dati e test effettivi.
7. Incrociare i 510 concept specializzati con il catalogo principale senza sommarli o cancellarli automaticamente.

## 7. Vincoli
Sviluppo giochi e IP CASHUP interni. Nessuna spesa, provider, contatto vincolante, contratto, candidatura, pilot pagato, merge main, deploy o migrazione live senza approvazione esplicita. Premi/cashback solo con fondi partner verificati. Nessuna modifica live eseguita da questo audit.

## 8. Stato
Audit documentale/strutturale salvato; non certifica giochi completi, prodotti vendibili, opportunità uniche o moduli operativi. Le anomalie elencate restano aperte e richiedono test riproducibili, preservando la storia.


### 3.3 Riconteggio reale delle categorie sui 20.000 shard (approfondimento successivo)
È stato completato un secondo passaggio computazionale su tutti i 19 shard, aggregando il campo `category` di ogni record:
- 20.000 record; 20.000 ID univoci.
- 171 etichette di categoria effettivamente usate.
- 100 etichette corrispondono a record `existing_category` dell'indice.
- 8 etichette corrispondono a record `planned_category` già presenti nell'indice: Baseball e softball, Rugby, Football americano, Pallanuoto, Scherma, Sci alpino, Palio e tradizioni equestri, Allevamento cavalli.
- **63 etichette effettivamente usate non esistono nell'indice**; il JSON di audit contiene l'elenco completo.
- **37 record tassonomici hanno conteggio errato** rispetto ai record: 29 categorie esistenti sono 100 nell'indice ma 200 negli shard; 8 categorie pianificate hanno count 0 nell'indice ma 100 record effettivi.
- 892 record tassonomici indicizzati non sono usati da alcun record attuale (molti sono pianificati/proposti, non necessariamente errori).
- Somma count dell'indice = 10.000; somma ricostruita dagli shard = 20.000.

L'evidenza mostra che non basta correggere la somma: occorre decidere se le 171 etichette dei record sono 100 categorie canoniche con alias/sottocategorie, oppure una tassonomia più ampia. Non rinominare né aggregare automaticamente: conservare il valore raw di ogni record, preparare una tabella alias/canonical ID e testarla. Il dettaglio completo è in `docs/CASHUP_GAME_CATEGORY_DISTRIBUTION_AUDIT_2026-12-25.json`.

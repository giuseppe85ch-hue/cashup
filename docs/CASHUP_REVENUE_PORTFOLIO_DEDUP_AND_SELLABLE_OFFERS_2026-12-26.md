# CASHUP — Revenue Portfolio Deduplication & First Sellable Offers
**Data:** 26/12/2026  
**Branch:** `integration/cashup-main-sync-2026-12-24`  
**Stato:** analisi statica dei registri; priorità operative candidate, non prodotti commercialmente validati.

## 1. Fonti e perimetro verificato
- `ecosystem/modules.json`: 84 moduli registrati.
- `ecosystem/module-economic-traceability.json`: 84/84 collegamenti ai 33 centri economici.
- `ecosystem/cost-funding-matrix.json`: 33 divisioni economiche e relativi stati/gate.
- `docs/CASHUP_REVENUE_ENGINE_EXECUTION_PLAN_2026-12-26.md`.
- Audit LocalPost/ReputaAI, AutoCare AI e CASHUP PAY del 24/12/2026.
- I due portafogli espansi di opportunità: 40 + 50 voci; insieme alle 10 idee iniziali il conteggio catalogato è 100 ipotesi, non 100 mercati unici.

La mappatura è un crosswalk per funzione: non significa che un modulo sia completo, route-live, vendibile o collegato a un backend.

## 2. Regole di deduplicazione
1. Le 100 ipotesi sono raggruppate sotto prodotti/linee già presenti quando condividono buyer, workflow, dati e canale.
2. Non creare un nuovo modulo per ogni feature: aggiungere vertical pack, piani o estensioni al prodotto esistente.
3. Separare software vendibile (licenza/SaaS) da commissioni/referral che richiedono partner, attribuzione e incasso.
4. Le funzionalità finanziarie sono solo strumenti amministrativi/reporting; nessuna custodia o trasferimento fondi.
5. Le integrazioni AI/social/review/payment non si dichiarano attive finché non esistono provider autorizzati, sandbox test e prova runtime.
6. Il portafoglio resta aperto: nessuna divisione o ambizione viene cancellata.

## 3. Prima linea di offerta — ordine di validazione
### P0-A — ReputaAI Hospitality
**Buyer ipotizzato:** hotel, B&B, ristoranti e gruppi multi-sede.  
**Problema venduto:** centralizzare feedback e preparare risposte coerenti, con revisione umana e storico.  
**Ricavo da testare:** canone per sede, piano multi-sede, onboarding/setup una tantum.  
**Asset CASHUP riutilizzabili:** ReputaAI workspace; business-suite; brain-ai; account; support-center; security/privacy-center; pricing-unit-economics; revenue-settlement-reconciliation.  
**Stato verificato:** prototipo locale template-based, archivio localStorage; nessun provider review collegato, tenant cloud, AI LLM, billing o cliente pagante.  
**Prima demo vendibile:** import manuale di recensioni fornite dal cliente, generazione bozza, approvazione, registro azioni, export/report. Esplicitare che non pubblica automaticamente e non legge piattaforme esterne.  
**Gate:** isolamento tenant/RLS, ruoli, audit, retention/export/delete, test sicurezza, misurazione costi, termini/privacy.

### P0-B — LocalPost AI
**Buyer ipotizzato:** attività locali, agenzie e reti/franchising.  
**Problema venduto:** pianificazione e produzione controllata di contenuti locali.  
**Ricavo da testare:** canone per sede o pacchetti multi-sede/agenzia, limiti di utilizzo trasparenti.  
**Asset CASHUP:** LocalPost workspace; creator-studio; image/video-studio; global-translate; business-suite; brain-ai; monetization-control-center.  
**Stato verificato:** generatore deterministico template-based, bozze locali; nessun LLM, calendario cloud, team, OAuth social, pubblicazione o billing.  
**Prima demo vendibile:** calendario e bozze, varianti di copy, approvazione, brand voice, export; AI e pubblicazione esterna restano moduli futuri.  
**Gate:** multi-tenant, ruoli, media rights, costo AI misurato se introdotto, connettori ufficiali e approvazioni.

### P0-C — AutoCare AI Professional / Fleet Desk
**Buyer ipotizzato:** officine indipendenti, piccoli operatori flotte e gestori veicoli.  
**Problema venduto:** storico interventi, scadenze, consumi, report e promemoria flotta.  
**Ricavo da testare:** canone per sede/veicoli/utenti, onboarding e report premium.  
**Asset CASHUP:** AutoCare workspace; motor; mobility-transport; warranty-repair; business-suite; office-studio; maps-discovery; support-center.  
**Stato verificato:** garage e fuel tracker locali con calcolo pieno-pieno e reminder manuali; nessun cloud, fleet, AI, OBD, marketplace o cliente pagante.  
**Prima demo vendibile:** registro veicoli, rifornimenti, manutenzioni manuali, scadenziario, export e report. Etichettare dati inseriti dall'utente e stime.  
**Gate:** tenant/ruoli, privacy e protezione dati, import/backup, notifiche, QA mobile, nessuna diagnosi AI certa.

### P0-D — CASHUP Document Operations
**Buyer ipotizzato:** PMI e studi professionali che gestiscono preventivi, ordini, allegati e pratiche.  
**Problema venduto:** ridurre inserimenti ripetitivi e rendere tracciabile il flusso documentale.  
**Ricavo da testare:** canone per sede/utente + fasce volume; setup per configurazione.  
**Asset CASHUP:** office-studio; brain-ai; business-suite; support-center; security/privacy-center; developer-platform.  
**Stato:** opportunità candidata; verificare i workspace documentali esistenti prima di duplicare funzioni.  
**Prima demo:** upload manuale, estrazione assistita, revisione obbligatoria, campi esportabili e log; non sostituire fatturazione elettronica o professionisti.  
**Gate:** privacy, retention, sicurezza upload, precisione documentata, costi OCR/AI e human-in-the-loop.

### P0-E — CASHUP Licensing Hub / API Metering
**Buyer ipotizzato:** software house, agenzie e aziende che vogliono licenze white-label/API CASHUP.  
**Problema venduto:** distribuire moduli CASHUP con entitlement, consumo, versioni e assistenza.  
**Ricavo da testare:** licenza singola/multi-sede, canone, consumo API, white-label e setup.  
**Asset CASHUP:** developer-platform; brain-ai; account; business-suite; pricing-unit-economics; monetization-control-center; revenue-settlement-reconciliation.  
**Stato:** strategia approvata; non assumere esistente provisioning commerciale, billing o API pubbliche production-ready.  
**Prima demo:** catalogo moduli, licenza demo/manuale, chiavi non produttive, quote di consumo simulate chiaramente etichettate e audit.  
**Gate:** inventario IP/dipendenze, sicurezza segreti, entitlement enforcement, usage events affidabili, sandbox billing, supporto/SLA.

### P1-A — CASHUP Seller Growth Suite
**Buyer ipotizzato:** seller e distributori.  
**Aggrega:** Seller Copilot, Catalog Enrichment Studio, Marketplace Feed Manager, B2B Reorder Portal, Product Content Compliance.  
**Asset:** seller, market, business-procurement, product-passport, digital-goods, business-intelligence.  
**Ricavo da testare:** canone seller, piani per catalogo/canale, onboarding; commissioni solo quando ordini/referral sono tracciati e riconciliati.  
**Gate:** cataloghi/feeds, ruoli seller, moderazione, diritti immagini/testi, sicurezza e compliance marketplace.

### P1-B — CASHUP Local Growth Suite
**Buyer ipotizzato:** attività locali e franchising.  
**Aggrega:** Local Growth Desk, Review-to-Revenue, Franchise Performance Desk, Referral Engine, B2B Client Portal.  
**Asset:** ReputaAI, LocalPost, maps-discovery, partner-network, advertising-network, business-suite.  
**Ricavo da testare:** canone per sede + campagne opzionali.  
**Gate:** non duplicare ReputaAI/LocalPost; report basati su dati reali, consensi, attribution e prova delivery.

### P1-C — CASHUP Fleet & Workshop Suite
**Buyer ipotizzato:** officine, noleggiatori e piccole flotte.  
**Aggrega:** Fleet & Workshop Desk, Workshop Parts Optimizer, Vehicle Inspection Workflow, Field Service Scheduler, Rental Asset Manager.  
**Asset:** AutoCare, motor, warranty-repair, mobility-transport, business-suite.  
**Ricavo da testare:** canone per sede/veicolo/tecnico; moduli aggiuntivi.  
**Gate:** verificare i workspace già presenti, dati veicolo, responsabilità e integrazioni.

### P1-D — CASHUP Business Control Desk
**Buyer ipotizzato:** PMI e reti multi-sede.  
**Aggrega:** Revenue Leakage Monitor, Margin-by-Job Analytics, Purchase Approval Flow, Receivables Follow-up, Cashflow Scenario Desk.  
**Asset:** pricing-unit-economics, revenue-settlement-reconciliation, financial-commerce-reconciliation, business-intelligence, office-studio.  
**Ricavo da testare:** licenza per azienda/utente e volumi documentali.  
**Limite:** reporting gestionale e workflow; non consulenza finanziaria, contabile, fiscale o recupero crediti automatizzato senza revisione e quadro normativo.

### P1-E — CASHUP Campaign & Partner Desk
**Buyer ipotizzato:** brand, merchant, agenzie e publisher.  
**Aggrega:** Partner Campaign Desk, sponsored missions, Digital Voucher Manager, advertising/affiliate attribution e reconciliation.  
**Asset:** advertising-network, partner-network, monetization-control-center, revenue-settlement-reconciliation, anti-fraud-reward-protection, events, rewards-business.  
**Ricavo da testare:** fee gestione, listing sponsorizzati, CPL/CPA verificati, subscription partner.  
**Gate:** budget partner effettivamente ricevuto, consensi, antifrode, age controls, disclosure, report delivery; nessun anticipo cashback CASHUP.

### P1-F — CASHUP Creator & Knowledge Studio
**Buyer ipotizzato:** creator, formatori e aziende.  
**Aggrega:** Meeting-to-Workflow, Multilingual Support Studio, Visual Asset Production Desk, Training & Simulation Studio, Template & Digital Asset Store.  
**Asset:** office-studio, creator-studio, image-studio, video-studio, music-studio, education-courses, global-translate, digital-goods.  
**Ricavo da testare:** abbonamento, crediti a consumo con cost cap, licenze contenuti/template.  
**Gate:** diritti, consenso registrazioni, costi compute/storage, sicurezza file, moderazione e qualità.

## 4. Score di priorità operativo (non score di mercato)
Scala qualitativa: alto/medio/basso rispetto a riuso asset, dipendenze esterne e possibilità di demo controllata. Non rappresenta probabilità di vendita.
| Offerta | Riuso asset | Dipendenze esterne iniziali | Demo locale controllabile | Ordine |
|---|---|---|---|---|
| ReputaAI Hospitality | Alto | Basse se import manuale | Alta | 1 |
| LocalPost AI | Alto | Basse senza pubblicazione | Alta | 2 |
| AutoCare Professional | Alto | Basse senza OBD/cloud | Alta | 3 |
| Document Operations | Medio-alto | OCR/AI opzionali | Alta con revisione | 4 |
| Licensing Hub | Alto | Billing/entitlements da completare | Media | 5 |
| Seller Growth Suite | Alto | Feed/provider/commerce | Media | 6 |
| Local Growth Suite | Alto | Analytics social/review | Media | 7 |
| Fleet & Workshop Suite | Alto | Cloud/ruoli/notifiche | Media | 8 |
| Business Control Desk | Alto | Import dati/controlli | Alta in demo | 9 |
| Campaign & Partner Desk | Alto | Partner/budget/attribution | Media | 10 |
| Creator & Knowledge Studio | Alto | AI/media/diritti | Media | 11 |

## 5. Sequenza tecnica per lavorare in parallelo senza moltiplicare il rischio
- **Track 1 — Product hardening:** ReputaAI e LocalPost: test core/UI, import/export, error states, accessibilità, sicurezza client.
- **Track 2 — AutoCare:** edge cases calcolo, edit/delete, backup/import, reminder, test mobile; mantenere chiari limiti local-only.
- **Track 3 — Commercial core:** definire catalogo offerte, account B2B, piani/entitlements, usage ledger, invoice status e manual reconciliation; nessun provider live.
- **Track 4 — Economics:** dashboard separa ricavi maturati, fatture, incassi verificati, costi diretti, margine, commissioni pending, storni e liquidità; mai sommare valute diverse.
- **Track 5 — Reuse map:** associare le 100 ipotesi ai prodotti e ai 84 moduli; etichettare duplicate/extension/new vertical.
- **Track 6 — Partner/affiliate:** inventario opportunità, criteri di eleggibilità, termini, tracking e storni; solo desk non-live fino ad autorizzazione.
- **Track 7 — Consumer/games:** mantenere la roadmap completa; niente reward/cashback non finanziati e niente cataloghi concept dichiarati giochi completi.

## 6. Gate commerciali prima di dichiarare un'offerta vendibile
1. Demo ripetibile e promessa corrispondente alle funzioni presenti.
2. Scheda buyer/problema e almeno una prova documentata di interesse/disponibilità a pagare prima di investimento prioritario.
3. Prezzo testabile distinto da tariffa pubblicata.
4. Cost-to-serve misurato (hosting, AI, storage, supporto, provider, commissioni, imposte).
5. Tenant isolation, access controls, audit, backup, export/delete e privacy.
6. Condizioni, diritti IP, termini, supporto e fatturazione verificati.
7. Pilot circoscritto solo con approvazione esplicita e criteri stop/go.
8. Ricavo contato come effettivo solo con evidenza di maturazione e incasso secondo il modello applicabile.

## 7. Stato e limiti
Questa analisi non certifica vendite, domanda, prezzo, margini o prontezza production. I tre workspace citati sono prototipi locali descritti negli audit, non SaaS live. Le opportunità restano mantenute nel backlog e vengono raggruppate per evitare duplicazioni. Nessuna spesa, contatto, contratto, provider, transazione live, migrazione Supabase, deploy o merge su main è autorizzato.

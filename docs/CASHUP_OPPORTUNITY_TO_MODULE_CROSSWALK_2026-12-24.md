# CASHUP — crosswalk opportunità commerciali, moduli e validazione
**Data:** 24 dicembre 2026  
**Ramo:** `integration/cashup-main-sync-2026-12-24`  
**Riferimenti:** `ecosystem/ad-affiliate-priority-portfolio-2026-12-21.json`, `ecosystem/modules.json`, `ecosystem/cost-funding-matrix.json`.  
**Stato:** documento di mappatura e piano di verifica; nessuna opportunità è considerata validata o attiva.

## Regola
I 30 prodotti restano 30 identità di prodotto distinte. I cinque cluster seguenti condividono infrastruttura e processi, ma non devono essere fusi in un unico prodotto indistinto. La proposta di un nucleo commerciale comune (partner registry, campagne, attribution, reconciliation, consent, fraud, settlement) è un'architettura raccomandata da validare, non una funzionalità live.

## 1. I 30 prodotti del portfolio e il loro stato
Tutti i 30 record sono `proposed-priority-not-validated` / non implementati:
1. CASHUP Campaign Measurement Studio
2. CASHUP Affiliate Operations Hub
3. CASHUP Partner Directory & Leads
4. CASHUP Creator Commerce Kit
5. CASHUP Sponsored Placement Manager
6. CASHUP Merchant Feed Optimizer
7. CASHUP Incrementality Test Planner
8. CASHUP Local Business Growth
9. CASHUP Deal & Coupon Attribution
10. CASHUP Newsletter Affiliate Desk
11. CASHUP B2B RFQ Exchange
12. CASHUP Subscription Referral Manager
13. CASHUP Post-Purchase Discovery
14. CASHUP Publisher Revenue Dashboard
15. CASHUP Creator Rights Licensing
16. CASHUP Retail Media Campaign Desk
17. CASHUP Affiliate Quality Monitor
18. CASHUP Global Campaign Localizer
19. CASHUP Event Sponsor Exchange
20. CASHUP Energy Upgrade Leads
21. CASHUP Home Services Marketplace
22. CASHUP Travel Experience Affiliates
23. CASHUP Food & Hospitality Media
24. CASHUP Sports Club Sponsor Manager
25. CASHUP Repair & Reuse Referrals
26. CASHUP SaaS Affiliate Marketplace
27. CASHUP API Partner Exchange
28. CASHUP Creative Testing Desk
29. CASHUP Consent Preference Manager
30. CASHUP Affiliate Settlement Reconciliation

## 2. Cluster, moduli e divisioni
### A. Advertising, measurement and campaign operations
Prodotti: 01 Campaign Measurement Studio; 05 Sponsored Placement Manager; 07 Incrementality Test Planner; 16 Retail Media Campaign Desk; 28 Creative Testing Desk.  
Moduli collegati: Advertising Network, Business Intelligence, Business Suite, Monetization Control Center, Maps & Discovery.  
Divisioni: 28 Advertising & publisher network; 31 Trust, safety, legal & operations; 33 Maps, discovery & recommendations.  
Prerequisiti: inventario pubblicitario reale, disclosure, consenso, frequency caps, misurazione incrementale, qualità inventario, fatturazione e report riconciliati.

### B. Affiliate, attribution and settlement
Prodotti: 02 Affiliate Operations Hub; 09 Deal & Coupon Attribution; 12 Subscription Referral Manager; 17 Affiliate Quality Monitor; 26 SaaS Affiliate Marketplace; 30 Affiliate Settlement Reconciliation.  
Moduli collegati: Partner Network, Deals & Auctions, Payments Network, Finance Tools, Business Intelligence, Security & Privacy Center.  
Divisioni: 22 Finance & payments; 28 Advertising & publisher network; 29 Affiliate & partner commerce; 31 Trust, safety, legal & operations.  
Prerequisiti: programma e termini verificati, click/conversione attribuibili, deduplica, resi/storni, soglie payout, valute, fatture e riconciliazione estratto partner.

### C. Commerce, local discovery and B2B leads
Prodotti: 03 Partner Directory & Leads; 06 Merchant Feed Optimizer; 08 Local Business Growth; 11 B2B RFQ Exchange; 13 Post-Purchase Discovery; 21 Home Services Marketplace; 25 Repair & Reuse Referrals.  
Moduli collegati: Market, Seller & Business, Deals & Auctions, Local Services, Home, Warranty & Repair, Product Passport, Maps & Discovery, Business Procurement.  
Divisioni: 7 Market/Seller/Deals/Auctions; 18 Travel & Local Services; 20 Home/Living/Energy; 29 Affiliate & partner commerce; 33 Maps/Discovery.  
Prerequisiti: fornitori identificati e verificati, copertura geografica, consenso per la condivisione lead, criteri di accettazione, anti-spam, contestazioni, prezzi e responsabilità di fulfilment.

### D. Creator, publisher and intellectual property
Prodotti: 04 Creator Commerce Kit; 10 Newsletter Affiliate Desk; 14 Publisher Revenue Dashboard; 15 Creator Rights Licensing.  
Moduli collegati: Creator Studio, Creator Commerce, Media, Music & Audio, Video & Cinema, Digital Goods, Office & Document Studio.  
Divisioni: 9 Live & Events; 11 Creator/Media/Publishing; 32 Universal customization & creator workshop.  
Prerequisiti: titolarità e licenze dimostrabili, liberatorie/consensi, tracciamento utilizzi, ripartizione royalty, moderazione, copyright e rendiconti.

### E. Vertical, international and trust products
Prodotti: 18 Global Campaign Localizer; 19 Event Sponsor Exchange; 20 Energy Upgrade Leads; 22 Travel Experience Affiliates; 23 Food & Hospitality Media; 24 Sports Club Sponsor Manager; 27 API Partner Exchange; 29 Consent Preference Manager.  
Moduli collegati: Global & Translate, Events & Challenges, Home Energy, Travel, Food, Restaurants, Sports, Developer Platform, Security & Privacy Center, Partner Network.  
Divisioni: 9 Live/Events; 12 AI/Brain/Studio/Translate; 16 Sports; 18 Travel; 19 Food; 20 Home/Energy; 30 Internationalization; 31 Trust & Safety.  
Prerequisiti: regole paese/settore, provider e API reali, SLA e sicurezza, consenso granulare, data retention, contratti, diritti, rimborsi e supporto locale.

## 3. Proposta di motore commerciale condiviso
Progettare un servizio comune riutilizzabile con componenti separati:
1. Partner registry: identità, paesi, prodotti, termini, scadenze, status e prova delle approvazioni.
2. Offer/campaign registry: inventory, targeting consentito, budget approvato, periodo, prezzo e disclosure.
3. Attribution: click, lead, conversion, deduplica, postback, finestra, resi e storni.
4. Commercial ledger: importi lordi/netti, commissioni, tasse/fees, valuta, stato di maturazione, incasso e riconciliazione.
5. Consent and privacy: finalità, preferenze, revoca, minimizzazione, retention e audit.
6. Quality/fraud: traffico invalido, lead duplicati, anomalie, dispute e blocchi.
7. Settlement: statement provider, fatture, payout, riserve e riconciliazione.
Il motore non deve custodire denaro utente o attivare pagamenti senza una scelta provider, verifica legale e autorizzazione esplicita.

## 4. Cinque test di validazione senza spesa
Sono priorità proposte, non autorizzazione a contattare soggetti esterni. Per ora si possono preparare prototipi locali, script d'intervista e modelli CSV usando dati sintetici.
1. Campaign Measurement Studio: import CSV sintetico, mapping metriche, report per campagna e controllo di coerenza. Validare se l'acquirente paga per risparmiare tempo e dimostrare incrementality.
2. Sponsored Placement Manager: bozza campagna, posizionamento etichettato, periodo, budget ipotetico, approvazione e report. Testare chiarezza e flusso senza pubblicare annunci.
3. Partner Directory & Leads: prototipo directory e lead fittizi, criteri di accettazione, consenso, routing e reclami. Nessun dato personale reale.
4. Newsletter Affiliate Desk: workspace editoriale, link dimostrativi, disclosure, calendario e rendicontazione simulata. Nessun link affiliate live.
5. Sports Club Sponsor Manager: inventario sponsor di esempio, deliverable, prove di esposizione e report per un club fittizio. Nessuna promessa di audience o risultato.

### Evidenze minime per ogni prodotto prima di un pilot
- 10 interviste buyer documentate e non inventate;
- almeno 3 manifestazioni d'interesse non vincolanti, se autorizzato contattare;
- confronto con almeno 5 alternative/concorrenti;
- willingness-to-pay e pricing verificati;
- CAC, gross margin, churn e costi variabili stimati con evidenze;
- privacy, sicurezza, accessibilità e compliance paese;
- owner approval per qualunque contatto, pilot pagato, provider, spesa o produzione.

## 5. Rischi di duplicazione e riuso
- Campaign Measurement Studio, Incrementality Test Planner e Creative Testing Desk sono distinti: reporting, causal measurement e sperimentazione creativa non sono lo stesso prodotto.
- Affiliate Operations Hub, Affiliate Quality Monitor e Affiliate Settlement Reconciliation sono distinti: operations, antifrode/qualità e contabilità/settlement.
- Partner Directory & Leads, Local Business Growth e B2B RFQ Exchange sono distinti: directory/lead routing, crescita locale e richiesta d'offerta multi-fornitore.
- Creator Commerce Kit, Newsletter Affiliate Desk, Publisher Revenue Dashboard e Creator Rights Licensing sono distinti: vendita creator, newsletter, analytics publisher e diritti/royalty.
- Consent Preference Manager è un prodotto di governance/consenso, non un semplice banner; deve essere coerente con le policy e il centro privacy centrale.
- Nessun merge di prodotti per ridurre lo scope: si riutilizzano servizi comuni, mantenendo prodotti, flussi e responsabilità distinti.

## 6. Stato e limiti
- 30/30 portfolio item non implementati e non validati.
- 0 partner candidati trasformati in accordi confermati da questo audit.
- 0 contatti, candidature, campagne o spese effettuati.
- I punteggi e le priorità del registro sono ipotesi qualitative, non previsioni di fatturato.
- La validazione richiede dati di mercato reali, non il semplice completamento del catalogo.

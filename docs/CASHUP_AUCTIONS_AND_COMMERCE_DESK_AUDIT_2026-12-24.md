# CASHUP Auctions & Commerce Desks — audit funzionale e stato reale
**Data:** 24 dicembre 2026  
**Ambito:** Auctions Desk, Seller Catalog & Stock, Orders & Returns, test statici e dipendenze commerce.  
**Stato:** prototipi web locali; non sono transazioni o marketplace operativi.

## 1. CASHUP Auctions Desk — preservato nel perimetro
La pagina `ecosystem/auctions-desk.html` esiste e contiene:
- titolo e venditore;
- prezzo iniziale e incremento minimo;
- date/ore inizio e fine;
- registrazione delle offerte e storico offerte;
- controlli su rilancio minimo e date;
- export/import JSON e persistenza localStorage.
Il test `scripts/test-auctions-desk.cjs` controlla staticamente campi, bid history, rilancio minimo, date e dichiarazione non vincolante.
**Limiti:** nessun account/identità verificata, backend o RLS; nessun real-time bidding, server clock, anti-sniping, moderazione, anti-shill/fraud, verifica venditore, dispute, escrow, checkout, pagamento o settlement. Le offerte sono locali e non vincolanti; non costituiscono aste reali né obbligazioni di acquisto.

## 2. Seller Catalog & Stock
`ecosystem/seller-catalog-desk.html` gestisce localmente:
- catalogo prodotti, SKU, prezzo unitario, quantità, soglia scorte;
- avvisi di scorte basse e prevenzione SKU duplicati;
- export/import JSON, localStorage.
Il test `scripts/test-seller-catalog-desk.cjs` è statico e verifica campi, persistenza, import/export e collegamento dalla home Ecosystem.
**Limiti:** nessun account seller, KYC/KYB, database cloud, inventario condiviso, prenotazione stock, feed, pagamenti, fatture, spedizioni, marketplace o pubblicazione verificata. La UI dichiara che non pubblica prodotti.

## 3. Orders & Returns
`ecosystem/orders-returns-desk.html` offre:
- registrazione ordine e codice;
- ricerca/filtro;
- avanzamento stato;
- apertura richiesta reso;
- export/import e persistenza locale;
- controllo ordine duplicato.
Il test `scripts/test-orders-returns-desk.cjs` esegue nove controlli statici e verifica che la pagina dichiari di non incassare né rimborsare denaro.
**Limiti:** nessun ordine sincronizzato, payment provider, webhook, stock reservation live, etichetta/spedizione, RMA, rimborso, chargeback, payout, settlement o comunicazione con venditore.

## 4. Integrazione e stato live
- Le tre pagine non importano Supabase JS e usano localStorage; non sono collegate al database live.
- Le migrazioni branch `20261221020000_cashup_shared_commerce_core.sql`, `20261221030000_cashup_commerce_orders_returns_settlements.sql` e successive quote/checkout creano una base dati e regole server-side, ma non risultano applicate nella live migration history dell'audit 19:28 UTC.
- Il provider payment contract è interface-only; nessun PSP collegato e nessun denaro movimentato.
- I test statici nel workflow product-workspaces possono passare senza dimostrare integrazione cloud, autenticazione, RLS o transazioni reali.

## 5. Requisiti prima di renderli operativi
1. Account seller/buyer, ruoli e verifica identità/impresa secondo rischio e paese.
2. Persistenza server-side con RLS, audit trail, idempotenza e concurrency control.
3. Per aste: regole pubbliche, server-time, bid increments, anti-sniping, offerte vincolanti solo se legalmente approvate, moderazione, frodi, dispute, cancellazioni e privacy.
4. Per catalogo: stock atomico, prezzi/versioni, varianti, immagini/licenze, tax/shipping quote e seller verification.
5. Per ordini/resi: checkout verificato, webhook firmati, stati consentiti, RMA, refund, dispute, settlement e comunicazioni.
6. Test SQL/RLS, e2e sandbox, doppio ordine, doppia offerta, race conditions, replay e refund.
7. Attivazione PSP/marketplace soltanto dopo approvazione legale e del fondatore; nessuna spesa o contratto automatico.

## 6. Stato conclusivo
Aste, catalogo seller e ordini/resi **restano parte integrante dell'ecosistema CASHUP**. Il codice attuale è un set di desk dimostrativi locali, non un marketplace/servizio transazionale live. Nessun dato demo deve essere presentato come ordine, offerta, stock o pagamento reale.

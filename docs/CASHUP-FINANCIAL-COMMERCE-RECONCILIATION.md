# CASHUP Financial & Commerce Reconciliation

## Stato
Contratto di integrazione e test statico **solo nel branch**. Non è un connettore Supabase live, non è contabilità e non prova incassi o pagamenti. Riutilizza le tabelle finanziarie e commerce già progettate: non crea un secondo ledger.

## Fonti canoniche
- `cashup_financial_orders`: ordine finanziario, importo in minor units e valuta.
- `cashup_financial_payment_intents`: tentativi e stato pagamento.
- `cashup_financial_provider_events`: eventi provider e stato di verifica/elaborazione.
- `cashup_financial_journals` + `cashup_financial_entries`: ledger interno append-only.
- `cashup_financial_partner_funding`: finanziamento partner e importi dichiarati ricevuti/riconciliati.
- `cashup_commerce_orders`: ordine marketplace e snapshot commerciale.
- `cashup_commerce_refunds`: richieste e stato dei rimborsi.
- `cashup_seller_settlements` + `cashup_seller_settlement_items`: calcolo e allocazione delle liquidazioni venditori.
- Registri browser affiliate/publisher/sponsored: fonti manuali e dichiarative, non evidenza bancaria.

## Regole di riconciliazione
1. Join soltanto su ID immutabili o riferimenti provider verificati; mai per nome, email, importo o data approssimativa.
2. Importi in minor units e valute isolate: EUR non si somma con USD, AED, SAR, KWD, JPY, SGD o CNY.
3. Ordine creato da checkout = ordine non pagato. Il codice checkout restituisce esplicitamente `payment_not_started=true`.
4. Pagamento riuscito, journal posted, settlement payout e incasso bancario sono fatti distinti. Non devono essere fusi in un unico totale.
5. Rimborsi richiesti/approvati/in elaborazione sono separati dai rimborsi provider conclusi.
6. Liquidazioni calcolate/approvate/payable sono distinte da payout verificati.
7. Funding partner pending/held non finanzia premi; la copertura deve essere verificata prima di qualsiasi promessa o rilascio.

## Lacune tecniche rilevate
### Provider-event linkage
La tabella eventi provider attuale conserva provider, event ID, tipo, hash payload, verifica e stato elaborazione, ma non una FK a payment intent/ordine né importo/valuta normalizzati. Senza questo collegamento non si può dimostrare quale pagamento sia stato confermato.

### Ledger source integrity
I journal usano `source_type` e `source_id` testuali generici. Manca un contratto di posting atomico e verificabile che colleghi un journal a pagamento, rimborso, funding e relativo evento provider.

### Refund e payout evidence
I rimborsi hanno provider e provider_refund_id opzionali, ma non una relazione verificata all'evento provider. Le liquidazioni venditore conservano payout_reference, ma non una prova bancaria importata e controllata.

### Affiliate, publisher e campagne
I tre registri esistenti sono in localStorage. Approvazione commissione, importo publisher documentato e spesa campagna non provano rispettivamente accredito, fattura o ad delivery.

### Fiscalità
Il sistema non calcola IVA effettiva, imposte, fatture, competenza o contabilità statutaria.

## Sequenza tecnica obbligatoria prima del cloud operativo
1. Scegliere un provider e documentarne eventi, refund e payout in sandbox.
2. Aggiungere linkage provider-event -> payment intent -> financial order, con idempotenza e controlli server-side.
3. Implementare posting ledger atomico per payment, refund, partner funding e reversal.
4. Definire import di statement e payout con fonte, periodo, valuta, checksum, ID record e revisione umana.
5. Aggiungere test PostgreSQL reali per eventi duplicati/orfani, mismatch, partial refund, reversal, settlement e RLS.
6. Eseguire security review e Supabase advisors; completare sandbox end-to-end.
7. Solo dopo review fiscale/legale e approvazione esplicita: migrazioni live, credenziali, provider e transazioni.

## Verifiche automatizzate
`npm run test:financial-commerce-reconciliation` verifica il contratto, le tabelle già presenti nelle migrazioni branch, i guard refund/settlement, il confine ordine non pagato, le fonti locali e le lacune dichiarate. È un test statico del repository, non un test PostgreSQL e non sostituisce CI.

## Nessuna attivazione live
Nessuna migrazione applicata a Supabase, nessuna tabella aggiunta al database live, nessun provider collegato, nessuna credenziale, pagamento, rimborso, payout, campagna o trasferimento eseguito. Nessun merge o deploy.

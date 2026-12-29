# CASHUP PAY Network — audit di implementazione, provider e settlement
**Data:** 24 dicembre 2026  
**Ambito:** provider contract, financial core, commerce/settlement migrations, settlement review Edge Function, dashboard locale e stato Supabase live.  
**Nessuna spesa, provider activation, migrazione live o movimento di denaro eseguito.**

## 1. Specifica strategica e confini
`docs/CASHUP-FRAGRANCE-AND-GLOBAL-PAYMENTS-ECOSYSTEM.md` definisce CASHUP Pay Network come livello di checkout/merchant services country-aware che collega PSP autorizzati. CASHUP non custodisce fondi né offre autonomamente servizi di pagamento regolamentati.
Vincoli: nessun provider, supplier, fee, deposito, integrazione pagata, canone, esclusiva o contratto senza approvazione specifica; preferire modelli commission-only/referral/seller-of-record; non custodire carte; separare pagamenti reali, punti, crediti gioco e cashback.

## 2. Contratto provider effettivo nel branch
`supabase/functions/_shared/payment-provider.ts` contiene interfacce provider-neutral:
- hosted checkout;
- verifica webhook raw-body firmata;
- stato pagamento;
- refund;
- seller payout;
- capabilities per paesi/valute/split settlement.
La selezione richiede providerId esplicito; nessun default silenzioso. `resolvePaymentProvider` restituisce null senza provider registrato e rifiuta adapter privi di hosted checkout, signed webhooks o idempotency.
`isAuthoritativePaymentEvent` controlla campi evento, amount integer, currency ISO alpha-3 e SHA-256 payload.
**Limite:** il file dichiara esplicitamente che è un contratto, non include SDK, credenziali, chiamate di rete o capacità di pagamento live. Non è stato trovato un adapter concreto registrato.

## 3. Financial core contract
`ecosystem/financial-core-contract.json` ha status `design-contract-not-live` e providerPolicy `not-selected-not-connected`.
Definisce:
- importi in minor units integer e valute ISO 4217;
- ordini, payment intents, ledger append-only, cashback partner-funded, seller settlement e partner commissions;
- webhook firmati, replay protection, idempotenza, riconciliazione, refund/dispute, audit e autorizzazione payout;
- nessuna custodia, deposito, trasferimento, stored value, withdrawal o cash wallet prima della classificazione legale e dei provider/licensing gate.
Il provider adapter contract è `interface-only-no-provider-registered`; nessuna sessione checkout, refund o payout può essere eseguita.

## 4. Schema e funzioni nel branch
Migrazioni branch:
- `20261220180000_cashup_financial_core_foundation.sql`: schema financial core; commento esplicito che non collega provider e non muove denaro.
- `20261221030000_cashup_commerce_orders_returns_settlements.sql`: ordini, fulfilment, resi, settlement e review; dichiara nessun provider payment/payout/tax/shipping connesso.
- `20261221050000_cashup_quote_to_order_atomic_checkout.sql`: conversione atomica quote→order, prezzi/tasse/spedizione snapshot e protezione consumo quote.
- `supabase/functions/cashup-seller-settlement-review/index.ts`: funzione di revisione operatore con ruolo `finance_operator`, transizioni allowlisted e confronto stato concorrente. La risposta restituisce `money_transferred:false`; approvare/mark-payable non esegue un payout.
Queste migrazioni e la funzione sono branch-only. L'audit live Supabase delle 19:28 UTC rileva 16 migrazioni con ultima il 14/12/2026 e quattro Edge Functions diverse; le migrazioni financial/commerciali del 20–21/12 e la settlement review non risultano applicate/deployate live.

## 5. Riconciliazione ricavi
`docs/CASHUP-REVENUE-SETTLEMENT-RECONCILIATION.md` descrive un cruscotto read-only che legge registri localStorage:
- affiliate operations;
- publisher revenue;
- sponsored placements.
Importi, costi, budget e spend sono dichiarazioni/manual entries; non sono prove bancarie, fatture, pagamenti ricevuti o delivery pubblicitaria. Le valute non vanno sommate fra loro. Le commissioni approved/pending restano separate dai ricavi incassati.

## 6. Test e copertura
`scripts/test-payment-provider-contract.cjs` controlla staticamente la presenza dell'interfaccia, selection esplicita, hosted checkout, webhook verification, idempotenza, refund/payout e assenza di segreti nel contratto.
Questo test non esegue:
- sandbox con PSP;
- firma e replay test contro payload reali;
- creazione checkout/sessioni;
- pagamenti, rimborsi, dispute, chargeback o payout;
- settlement e riconciliazione bancaria;
- KYC/KYB o onboarding seller.
Il test statico non equivale a integrazione o rilascio.

## 7. Stato reale
- Provider: nessuno selezionato/collegato.
- Credenziali sandbox: nessuna configurata nel contratto.
- Checkout live: non disponibile.
- Refund e payout live: non disponibili.
- Wallet/ledger live: non operativo come denaro custodito.
- Commissioni, cashback e partner payouts: nessun flusso live verificato.
- Settlement review: codice branch-only, non trasferisce denaro.
- Dashboard ricavi: dati locali/manuali, non banca-verificati.
- Supabase live: nessuna delle migrazioni branch financial core del 20–21 dicembre è registrata nella migration history.

## 8. Sequenza necessaria prima di attivare CASHUP Pay
1. Definire per ogni flusso se CASHUP è merchant of record, marketplace intermediary o software platform.
2. Ottenere valutazione legale/fiscale italiana/UE e paese per paese (PSD2/SCA, e-money, safeguarding, AML/KYC/KYB, VAT, consumer refunds).
3. Comparare provider autorizzati per paese, valute, hosted checkout, marketplace/split payments, commissioni, dispute, refunds e payout; non scegliere provider solo per popolarità.
4. Approvare esplicitamente provider, termini, fee e costi ricorrenti.
5. Implementare adapter concreto server-side, sandbox credentials, raw-body signed webhook, replay protection, event uniqueness, idempotency, status reconciliation e failure recovery.
6. Testare ordine→checkout→webhook→ledger→refund/dispute→seller settlement in sandbox; provare concorrenza, duplicati, mismatch amount/currency e replay.
7. Applicare le migrazioni solo a staging autorizzato; verificare RLS, accounting invariants e backup/restore.
8. Eseguire canary controllato in produzione solo dopo approvazione specifica.
9. Riconoscere ricavo CASHUP soltanto se previsto da contratto e realmente maturato/incassato. La fee PSP è normalmente un costo del merchant, non ricavo CASHUP.


## Fragrance — stato implementativo verificato
Nel repository il solo percorso trovato con riferimento a fragrance/perfume/profumi è `docs/CASHUP-FRAGRANCE-AND-GLOBAL-PAYMENTS-ECOSYSTEM.md`. Non sono presenti moduli di catalogo prodotti, SKU, feed supplier, storefront, checkout fragrance, inventario, documenti di autenticità o contratti supplier. CASHUP Profumi è quindi una direzione/prodotto approvato e documentato, non un negozio o catalogo già operativo. Nessun fornitore, SKU, stock, commissione, ordine o ricavo verificato; nessun acquisto o accordo autorizzato.

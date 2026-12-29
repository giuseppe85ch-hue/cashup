# CASHUP Revenue & Settlement Reconciliation

## Purpose
Read-only consolidated view of the existing local affiliate, publisher-revenue and sponsored-placement registers. The page reads the same-origin browser localStorage keys used by the source modules.

## Sources
- Affiliate Operations Hub: `cashup_affiliate_operations_v1` (schemaVersion 1). Commission values are recomputed from each conversion and its program terms; statuses are shown separately.
- Publisher Revenue Dashboard: `cashup_publisher_revenue_v1` (schemaVersion 1). Gross and costs are manually entered declarations, not bank-verified receipts.
- Sponsored Placement Manager: `cashup_sponsored_placements_v1` (version 1). Budget and spend are manual campaign fields, not proof of invoices or ad delivery.

## Controls
- Read-only; does not write or delete source records.
- Reports currencies separately and never adds amounts across currencies.
- Separates publisher declarations, affiliate approved/pending commissions, and campaign budget/spend.
- JSON snapshot export for local reconciliation and archival.
- Shows absent, empty, readable and invalid source archives.

## Important accounting semantics
- Affiliate "approved" or "settlement_recorded" is a status in the local register, not proof that CASHUP received the commission or that a partner paid it.
- Publisher "documented" or "reconciled" is an operator-entered status, not proof of bank receipt.
- Sponsored campaign "spent" is a manual value; it is not automatically reconciled against an ad network, invoice or bank statement.
- The categories are not additive: campaign budgets are not CASHUP revenue, and approved affiliate commissions are not cash received.
- No tax, VAT, accrual, FX, bank reconciliation, invoicing or statutory accounting is performed.

## Privacy and activation boundary
- Same-browser and same-origin localStorage only; no cloud sync or external requests.
- Snapshot export may include commercially sensitive data; store it securely.
- No billing, payment, ad serving, affiliate tracking, settlement transfer, contract or provider connection is activated.
- Use qualified accounting/legal review before operational or statutory reliance.

## Validation
Run `npm run test:revenue-reconciliation`. This is a static contract and JavaScript syntax check, not an end-to-end browser/accounting audit.

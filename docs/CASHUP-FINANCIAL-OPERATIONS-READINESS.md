# CASHUP Financial Operations Readiness & Activation Gates

## Existing implementation in this branch
The repository already contains a financial ledger foundation and commerce order/return/settlement SQL workflows. They are implementation artifacts in the feature branch; do not describe them as live production finance.

### Financial ledger foundation
Migration: `supabase/migrations/20261220180000_cashup_financial_core_foundation.sql`
- `cashup_financial_orders`
- `cashup_financial_payment_intents`
- `cashup_financial_provider_events`
- `cashup_financial_wallet_accounts`
- `cashup_financial_journals`
- `cashup_financial_entries`
- `cashup_financial_partner_funding`

The foundation uses server-role writes and owner-scoped authenticated reads for selected records. Provider events and partner funding are server-only. Wallet accounts are disabled by default and are not a stored-value wallet. Journal entries are constrained for owner/currency consistency and balanced journals.

### Commerce order and settlement workflows
The disposable PostgreSQL integration test applies:
- `20261220180000_cashup_financial_core_foundation.sql`
- `20261221020000_cashup_shared_commerce_core.sql`
- `20261221030000_cashup_commerce_orders_returns_settlements.sql`
- `20261221040000_cashup_cart_tax_shipping_quotes.sql`
- `20261221050000_cashup_quote_to_order_atomic_checkout.sql`

Covered behavior includes current checkout quote validation, atomic order creation and stock reservation, idempotency, seller settlement calculation, return holds, refund requests and reservation expiry. The order-from-quote RPC creates an unpaid order; it does not initiate a payment. Refund tests explicitly assert that no provider refund is sent.

## Current activation boundary
- No payment provider has been selected or connected.
- No production payment credentials, webhook secrets or payout accounts are configured by this work.
- No production migration or deployment is performed.
- No customer funds, stored-value wallet, cashback liability or seller payout is activated.
- SQL regression tests against a disposable PostgreSQL database do not prove that the migration is deployed or safe in the production Supabase project.

## Required gates before any real-money launch
1. **Legal/product classification:** decide whether CASHUP is merchant, marketplace, agent, advertiser, affiliate publisher or another role for each flow; review EU/Italian and destination-market requirements.
2. **Provider selection:** compare provider coverage, fees, chargebacks, refund/payout support, settlement timing, reserves, account ownership and contract terms. No provider is preselected.
3. **Merchant/KYB/KYC:** verify legal entity, beneficial owners, sellers and payout beneficiaries as applicable; do not treat local checklists as verification.
4. **Funds flow:** document who receives, holds, owns and pays funds; prohibit CASHUP-funded cashback unless separately approved and funded.
5. **Ledger mapping:** define accounts and balanced journal templates for sale, tax payable, platform fee, partner/affiliate commission, seller payable, refunds, disputes, reserves and settlement.
6. **Webhook integrity:** signature validation, timestamp window, replay protection, idempotency, event ordering, retry/dead-letter handling and reconciliation against provider reports.
7. **Refunds and disputes:** define partial/full refund allocation, return policy, chargeback handling, seller recovery, negative balances and appeal process.
8. **Payout controls:** beneficiary verification, dual approval, payout limits, cooling periods, bank detail change controls and sanctions/fraud review.
9. **Security:** least privilege, secret rotation, MFA, audit trails, incident response, data minimization and penetration testing.
10. **Finance/tax:** qualified Italian accountant and legal review for VAT, invoicing, cross-border OSS/IOSS where relevant, withholding, accounting recognition and statutory records.
11. **Operational evidence:** end-to-end sandbox tests, provider settlement file matching, bank statement matching, reconciliation exception queues and rollback/continuity drills.
12. **Founder approval:** explicit approval of the provider, contracts, fees, production secrets, migrations, deployment, live payments and payouts.

## Reporting semantics
- A quote is not an order; an unpaid order is not revenue.
- A payment intent is not a successful payment.
- A provider event is not a settled bank receipt.
- An approved commission is not a paid commission.
- A seller settlement calculation is not a payout.
- A refund request is not a provider-confirmed refund.
- A journal entry is not a bank reconciliation unless matched to external evidence.
- Revenue, tax collected, seller funds, partner-funded rewards and CASHUP margin must remain separate.

## Relationship to planning workspaces
- Pricing & Unit Economics is an estimate model, not an accounting source.
- Revenue & Settlement Reconciliation reads browser-local planning registers and does not read the financial ledger.
- Business Operations Center is a local snapshot, not an authoritative accounting ledger.
- The production ledger must be connected only after explicit security, RLS, legal and operational review.

## Test references
- `supabase/tests/financial_core_postgres_test.sql`
- `supabase/tests/commerce_orders_returns_settlements_test.sql`
- GitHub Actions jobs: `financial-core-postgres-test` and `commerce-orders-postgres-test`.

The tests must run successfully in CI before merge. No CI success is implied by the presence of the workflow.

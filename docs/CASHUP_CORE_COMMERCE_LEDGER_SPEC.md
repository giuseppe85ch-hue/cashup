# CASHUP — Core commerce and financial ledger design

**Status: design contract only — no financial service is live.** This document is the implementation baseline for connecting Market, Luxury, Seller, Deals/Auctions, Partner Revenue, Rewards and Payments to one controlled backend.

## Operating principle

The customer app never decides whether money was received, a reward was earned, an order was paid, or a seller may be paid. The server verifies evidence and provider events, performs idempotent state transitions, writes immutable accounting records, and emits an audit event. The client can request an action and read its own state; it cannot authoritatively set financial state.

## Shared financial domains

1. **Orders:** immutable price/currency snapshot, seller, buyer, item lines, tax/shipping calculation source, payment state, fulfilment, return, refund and dispute state.
2. **Payment intents:** provider-hosted checkout handoff, amount/currency/order binding, idempotency key, provider reference, expiry, capture/refund state. No raw card or CVV data in CASHUP.
3. **Wallet ledger:** append-only double-entry journals. A balance is a derived sum of posted entries, never a writable balance field. Reversals are new linked journal entries.
4. **Rewards and cashback:** separate points and partner-funded benefit ledgers. No conversion to cash by assumption; no promise without validated partner funding and eligibility.
5. **Seller settlement:** gross sale, commission, taxes, refunds, chargebacks, reserve and seller net are separate values. Payout follows KYC/business checks, reconciliation and explicit approval.
6. **Partner and affiliate commissions:** unique attribution, versioned contract terms, validated conversion postbacks and reconciliation; clicks alone are not revenue.

## Money and accounting rules

- Store money as integer minor units with an ISO 4217 currency code. Never use binary floating-point for money.
- Keep currencies separate in every journal. FX requires a separate, sourced, timestamped conversion record; never rewrite original currency entries.
- Each posted journal transaction must balance debits and credits per currency and be committed atomically.
- Posted entries cannot be updated or deleted. Use reversal plus replacement entries with a link to the original.
- Never trust amount, owner, seller, commission, reward points or payment status supplied by the client.
- Enforce unique idempotency keys for financial commands and unique (provider, provider_event_id) for webhooks.
- Verify webhook signatures over a provider-defined canonical payload, provider account, timestamp and replay window before persisting or processing. A redirect to a success page is not proof of payment. The existing CASHUP ad reward webhook now requires `x-cashup-timestamp`, includes it in the HMAC-SHA256 canonical message, and rejects timestamps more than five minutes from server time; duplicate provider event IDs remain idempotent.
- Use row locks or equivalent serialization for concurrent capture, refund, claim and payout transitions.

## State machines

The machine-readable ecosystem/financial-core-contract.json defines allow-listed states, endpoints, invariants and release gates for each domain. Invalid or out-of-order transitions fail closed. Every transition records actor, source, correlation id, idempotency key, timestamp, amount and currency where applicable.

## Access model

- Exposed tables have RLS. Wallet and order reads are owner-scoped; seller reads are restricted to the seller's own authorized orders.
- Financial ledger tables are not directly writable by web or mobile clients. Writes go through narrowly scoped server-side functions after authentication, authorization and validation.
- Service-role and provider secrets stay server-side; never bundle them into Android, iOS or web clients.
- Privileged operations require step-up authentication and explicit operator permissions, with immutable audit trails.
- Provider callbacks use their own signature authentication and replay protection, not an end-user JWT.

## Provider-neutral payment selection

No provider has been selected or connected by this specification. Before selection, compare country/currency coverage, consumer checkout methods, marketplace/split settlements, seller onboarding, refunds, disputes, webhook reliability, fees, reserves and recurring/minimum commitments. No paid contract or provider activation without founder approval.

## Legal and launch gates

Before holding, transmitting or paying out customer funds, obtain qualified Italian/EU advice on CASHUP's role (merchant of record, marketplace intermediary or technical platform), payment-services/e-money perimeter, PSD2/SCA, AML/KYC and safeguarding responsibilities, consumer rights, VAT/invoicing and GDPR. A payment provider's availability does not itself settle CASHUP's regulatory classification.

Before any real-money release: provider sandbox end-to-end tests; signature and replay tests; idempotency and concurrency tests; partial/full refunds; disputes and chargebacks; settlement reconciliation; seller onboarding; accounting export; rate limits; fraud controls; monitoring; incident response; rollback; privacy and terms review; founder approval of fees and contract.

## Current verified boundary

The live Supabase project currently reports 16 applied migrations, 19 public tables with RLS enabled, and four active Edge Functions. Its live public schema includes a points ledger, mission/ad verification tables, affiliate clicks and commissions, but it does not yet expose a production money wallet, orders/payment-intent ledger or seller-payout system. The feature branch contains additional ecosystem migrations/specifications that are not applied to the live database. Do not mistake branch files or a draft UI for live schema.

The Supabase security check currently reports leaked-password protection disabled and three authenticated-executable SECURITY DEFINER RPC warnings. These functions require review of their function bodies, grants and auth.uid() checks; do not revoke access blindly because application flows may depend on them. See Supabase's RLS guidance: https://supabase.com/docs/guides/database/postgres/row-level-security.

## Implementation order

1. Reconcile feature-branch migration history with the live project and test on a non-production database before any schema deployment.
2. Add private financial schemas/tables, append-only ledger and narrowly scoped RPCs with RLS/grants and automated role tests.
3. Implement order and payment-intent orchestration using a chosen provider's sandbox; keep real capture and payouts disabled.
4. Add signed webhook ingestion, idempotency/replay handling, reconciliation and refund/dispute workflows.
5. Add partner-funded rewards and seller settlement only after funding and compliance gates.
6. Add customer and seller UI reads/actions only after backend tests pass.

## Verification

Run npm run test:financial-core-contract for the static contract regression. This test validates the design contract, not live database behavior or payment processing.

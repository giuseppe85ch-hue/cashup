# CASHUP shared commerce database foundation

**Status: branch migration only — not applied to the live Supabase project.**

## Included database model

The additive migration `supabase/migrations/20261221020000_cashup_shared_commerce_core.sql` creates seven tables:

- `cashup_sellers`: seller application and server-controlled verification state.
- `cashup_listings`: private listing drafts and moderated publication.
- `cashup_deals`: discount and campaign drafts; cashback activation is gated by partner funding.
- `cashup_partner_funding`: server-only evidence of partner funding and reconciliation.
- `cashup_auctions`: auction drafts and server-controlled opening.
- `cashup_auction_bids`: server-only atomic bid acceptance and immutable bid history.
- `cashup_auction_bid_rate_limits`: private, atomic per-account accepted-bid limiter.

## Security model

- RLS is enabled on all seven tables.
- Seller, listing, deal and auction drafts are scoped to the authenticated owner.
- Public reads are limited to verified sellers and approved/published listings, active offers or open auctions.
- Browser users cannot self-verify sellers, publish listings, activate offers, open auctions, write partner funding or insert bids.
- Public and authenticated client column grants omit seller/listing/deal/auction owner UUIDs, moderator UUIDs and bid idempotency keys; clients receive only display-safe fields.
- Cashback campaigns cannot activate without verified partner funding in the same currency.
- Bid insertion locks the auction row, checks the active time window, rejects seller self-bidding, enforces the minimum increment and limits each account to 10 accepted bids per rolling minute.
- Bid records cannot be directly updated or deleted; foreign-key account-deletion actions anonymize bidder references while retaining partner-funding evidence.
- Account deletion cascades owner-owned drafts and auctions, anonymizes bidder/partner references, and preserves partner-funding evidence without retaining the deleted account UUID.
- `service_role` is the only role granted server-side write access to moderation, funding and bid state.

## Verification

The PostgreSQL integration test is `supabase/tests/shared_commerce_core_postgres_test.sql`. It covers owner isolation, publication restrictions, verified seller gating, partner-funded cashback, auction bid validation, account-deletion anonymization and client privilege boundaries. The source-only Edge Function `supabase/functions/cashup-auction-bid/index.ts` verifies the user JWT, derives the bidder ID from the authenticated user, validates the request and applies idempotency before writing through the service role. It is not deployed; live-provider controls, abuse monitoring and end-to-end testing remain required before activation. The static contract test is `scripts/test-shared-commerce-core.cjs`, invoked by `npm run test:shared-commerce-core` and the cross-platform workflow.

## Explicitly not live

This commit does not apply the migration to Supabase, deploy edge functions, create moderator accounts, connect KYC/KYB or payment providers, process paid orders, move money, publish products, settle sellers or activate cashback. The existing frontends remain local-first until cloud integration is separately implemented and tested. The shared commerce contract remains `shared-commerce-contract-not-live`.


## Orders, fulfilment, returns and seller settlement foundation

The additive migration \`supabase/migrations/20261221030000_cashup_commerce_orders_returns_settlements.sql\` adds eight RLS-protected tables:

- \`cashup_commerce_orders\` and \`cashup_commerce_order_items\`: single-seller order header and immutable line-item price/title snapshot.
- \`cashup_commerce_fulfilments\` and \`cashup_commerce_fulfilment_events\`: seller fulfilment state and append-only event trail.
- \`cashup_commerce_return_cases\` and \`cashup_commerce_refunds\`: buyer return requests and refund records, with amount/currency/order consistency checks.
- \`cashup_seller_settlements\` and \`cashup_seller_settlement_items\`: gross, commission, fee and net settlement records with immutable order allocation.

Server-only RPCs create orders with an atomic 15-minute stock reservation, release expired/cancelled reservations exactly once, accept buyer return requests, record seller preparation/shipping updates and build seller settlement batches from locked, previously unsettled paid orders. Settlement commission and per-order processing fee are explicit trusted inputs; no default commission rate is assumed. Order creation is idempotent and uses the existing financial-order snapshot. Order line data cannot be edited after creation. Seller settlement data is a calculation/audit foundation only: there is no payout provider or transfer of funds.

The Edge Function \`supabase/functions/cashup-commerce-orders/index.ts\` verifies the user's JWT and supports order creation, buyer cancellation of unpaid reservations, return requests and seller fulfilment updates. It is source-only and not deployed.

The PostgreSQL integration test is \`supabase/tests/commerce_orders_returns_settlements_test.sql\`; the static check is \`npm run test:commerce-orders\`. Both are included in the cross-platform workflow. A separate PostgreSQL CI job applies the financial, shared commerce and order migrations in a disposable database.

### Important operational limits

- Orders remain single-seller per checkout. Multi-line checkout for up to 100 listings from that seller is implemented in the later quote-to-order migration; cross-seller cart checkout and split settlement are not implemented.
- The original order foundation stores merchandise subtotal; the later quote-to-order migration adds separate shipping and tax snapshots and computes the final amount. Customs, discounts, multi-currency conversion, full jurisdictional tax logic and marketplace fee calculation remain unimplemented.
- Stock reservations expire after 15 minutes. A secret-gated `cashup-commerce-expire-reservations` Edge Function now invokes the row-locked expiry RPC and restores reserved inventory. It is branch-only: deploy it, set `CASHUP_RESERVATION_CRON_SECRET` (minimum 32 characters), and configure a trusted scheduler before automatic expiry is operational.
- A provider-neutral TypeScript adapter contract now defines hosted checkout, signed webhook verification, status reconciliation, refunds and seller payouts. No concrete provider adapter is selected or implemented; sandbox checkout, signed payment webhook processing, chargebacks and actual refunds remain unimplemented.
- Return cases and refund records do not issue refunds.
- Seller settlement review does not create a payout or bank transfer; its API explicitly returns `money_transferred:false`. A payout reference in tests is explicitly simulated. Sellers cannot mark an order delivered through the current endpoint; delivery confirmation must come from a trusted carrier or buyer-confirmation workflow, which is not yet implemented.
- KYC/KYB, product compliance, shipping label purchase, delivery tracking integrations and operational dispute handling remain release gates.
- Do not use this schema for live transactions until migrations, RLS tests, authenticated end-to-end tests, legal review and explicit production approval are complete.


## Persistent cart and checkout quote foundation

The additive migration \`supabase/migrations/20261221040000_cashup_cart_tax_shipping_quotes.sql\` adds:

- Buyer-owned persistent carts and cart lines, with server-side checks that all items belong to one verified seller and one currency for each checkout. Quantity updates set the requested absolute quantity, so retried requests do not increment twice.
- Empty-by-default tax rule configuration, scoped by seller country, buyer country, optional region and currency. Rules require an approval identity, legal reference and effective dates. Missing or ambiguous rules fail closed.
- Empty-by-default seller shipping rates, scoped by destination country/region and currency. Rates support a fixed base plus per-item amount and handling-day estimate; missing or ambiguous rates fail closed.
- Ten-minute checkout quote snapshots with line-item price snapshots, subtotal, shipping, tax and total.

The Edge Function \`supabase/functions/cashup-commerce-cart/index.ts\` supports authenticated add/remove item and quote actions. The quote is not an order, does not reserve stock, does not guarantee inventory and does not charge a payment method.

### Limits and compliance gates

- The current cart permits one seller and one currency per checkout. A cross-seller marketplace cart and split settlements are not implemented.
- Tax rules use one configured rate for the whole cart; reduced rates, exemptions, reverse charge, VAT OSS/IOSS, sales-tax nexus, duties, invoicing and country-specific fiscal documents are not implemented. Configuration must be approved by qualified tax/legal operators for each jurisdiction; the sample CI fixture is explicitly fictional and is not a real tax rate.
- Shipping is a configured estimate (base + per item), not a carrier quote. Weight/dimensions, zones, remote-area surcharges, customs, live rates, labels, tracking and carrier booking are not implemented.
- Quote expiry is ten minutes and quote creation does not reserve inventory. The later atomic conversion revalidates stock, seller/listing state, approved tax/shipping rule snapshots, quote expiry and totals, then reserves inventory for 15 minutes. The migration and Edge Function remain branch-only and are not deployed to production.
- The migration is branch-only. No live tax rules, shipping rates, checkout, tax filing or carrier account is configured.


## Atomic quote-to-order checkout

The additive migration \`20261221050000_cashup_quote_to_order_atomic_checkout.sql\` adds a server-only \`cashup_commerce_create_order_from_quote\` RPC and exposes it through the authenticated \`create_order_from_quote\` action of \`cashup-commerce-cart\`.

- Converts a current, buyer-owned ten-minute quote into one order with up to 100 lines from the same verified seller and currency.
- Rechecks the seller, listing publication, title, price, currency, inventory, and the exact approved tax/shipping configuration at conversion time.
- Locks listings in stable ID order, reserves all quantities in one database transaction, and rolls back all lines if any check fails.
- Persisting merchandise subtotal, shipping, tax, tax-included flag and generated final total separately; financial order amount matches the final checkout total.
- Stores immutable line-item snapshots and a 15-minute unpaid stock reservation.
- Uses an idempotency key and immutable consumed-quote record; retry returns the original order and does not reserve stock twice. Any cart edit after quoting invalidates conversion until a fresh quote is generated.
- Clears cart lines only after successful order creation. Cart mutation and checkout use a consistent lock order to reduce deadlock risk.
- Handles tax-inclusive prices without adding the embedded tax a second time; tax-exclusive amounts are added to the total.
- Return requests may cover the final order total; seller settlement gross remains merchandise subtotal, excluding tax/shipping.

The conversion does not start payment. Payment provider integration, signed payment confirmation, tax invoices, fiscal reporting, statutory tax complexity, carrier labels/tracking and actual payouts remain unimplemented. Existing single-listing order creation remains for compatibility; the cart checkout path is the multi-line flow.


## Reservation expiry automation and payment adapter boundary

- `supabase/functions/cashup-commerce-expire-reservations/index.ts` exposes a POST-only scheduler endpoint. It requires the private `x-cashup-cron-secret` header and a server-side `CASHUP_RESERVATION_CRON_SECRET` of at least 32 characters; it uses the Supabase service role only after the secret check and calls the existing row-locked reservation release RPC.
- `scripts/test-commerce-reservation-expiry.cjs` checks the endpoint's secret gate, method restriction and stock-restoration RPC contract. The endpoint is not deployed and no scheduler is configured. Do not expose the cron secret in the client or repository.
- `supabase/functions/_shared/payment-provider.ts` defines the provider-neutral contract for hosted checkout, signed raw-body webhook verification, status reconciliation, refunds and seller payouts. Provider selection is explicit; there is no silent default adapter and no provider SDK or credential in the repository.
- `npm run test:payment-provider-contract` checks the provider contract and its security/release requirements. This is an interface contract, not an operational payment integration. Concrete provider adapters, sandbox credentials, webhook processing, refund execution and payout execution remain pending provider selection and approval.

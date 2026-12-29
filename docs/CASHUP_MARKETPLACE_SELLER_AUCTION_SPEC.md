# CASHUP Market, Seller & Auctions — implementation contract

**Status: specification, not a live marketplace.** This contract defines the workflow and release gates. It does not activate listings, accept bids, collect money, verify sellers or arrange delivery.

## Product boundaries

- CASHUP is a discovery and transaction-orchestration layer; the legal seller and party responsible for fulfilment must be explicit on every listing.
- Seller identity, business status, payout eligibility and beneficial ownership are server-verified. A browser field or uploaded document never changes a seller to verified by itself.
- Prices, taxes, shipping, discounts, commissions, stock and order totals are calculated or confirmed server-side. Clients submit intent, never authoritative totals.
- Seller fulfilment and shipping remain with the seller or contracted provider; CASHUP does not assume custody of goods.
- Commission is versioned per contract and captured in an immutable order snapshot. A later rate change never rewrites an existing order.
- Auction bids are server-authoritative, serialized and immutable. The browser countdown is informational only.

## Core entities

1. **Seller account:** auth user, legal type, jurisdiction, verification state, risk state, public profile, contract version, payout eligibility. Private verification material is isolated from public profile data.
2. **Store:** seller owner, name, locale, policy versions, moderation state, visibility state.
3. **Listing:** seller/store, SKU, category, title, description, condition, quantity, currency, price, shipping profile, returns policy, media references, moderation state, publication window.
4. **Auction:** listing, mode (ascending, reserve, buy-now), start/end timestamps, starting amount, minimum increment, optional reserve, optional buy-now amount, anti-sniping extension policy, state.
5. **Bid:** auction, bidder, amount, server timestamp, idempotency key, eligibility result, accepted/rejected reason. Never update or delete accepted bids.
6. **Order:** buyer, seller, listing snapshot, quantity, item amount, shipping/tax/discount breakdown, currency, commission snapshot, payment state, fulfilment state, refund/dispute state.
7. **Seller settlement:** gross captured, commission, taxes, refunds, chargebacks, reserves, adjustments, net payable, reconciliation evidence and approval state.
8. **Moderation case:** reporter, target, reason, evidence references, reviewer, decision, appeal and audit history.

## State machines

- Seller: `draft → submitted → under_review → verified | rejected | needs_information → suspended | closed`. Only privileged server-side review can produce `verified`.
- Listing: `draft → submitted → moderation → approved → scheduled → published → paused | sold_out | expired | removed`. Seller edits to material fields return a published listing to review.
- Auction: `draft → scheduled → open → closing → ended | cancelled`. The server clock is authoritative. Cancellation after the first valid bid is restricted to documented exceptional cases and audited.
- Bid: `received → accepted | rejected`. Acceptance requires auction open, eligible bidder, valid currency, amount at least current price plus increment, and no duplicate idempotency key.
- Order: `draft → awaiting_payment → paid → fulfilment_pending → fulfilled`, with explicit cancellation, partial/full refund and dispute paths. A browser redirect is never payment evidence.
- Settlement: `pending → held → eligible → approved → submitted → reconciled`; chargebacks and refunds create separate adjustments and never erase history.

## Auction invariants

- Lock the auction row for every bid acceptance and close operation; serialize concurrent bids.
- Validate status and server time inside the transaction, not in client code.
- Enforce strictly increasing accepted bids and the configured increment; a buy-now action closes the auction atomically only if still available.
- Use one idempotency key per bidder command and a unique provider/event identity for payment callbacks.
- Anti-sniping extensions are deterministic, configured before opening, and recorded in the auction terms.
- Reserve price is private until auction completion unless the published terms explicitly say otherwise.
- On close, calculate winner and reserve outcome once; never silently promote a rejected or ineligible bidder.
- No bid deposit, escrow, payment capture or payout until the selected regulated provider and legal operating model are approved.

## API / server command boundary

Proposed server-only commands (names illustrative, not deployed):
- `seller_submit`, `seller_review_decide`, `store_publish`
- `listing_submit`, `listing_moderation_decide`, `listing_publish`, `inventory_adjust`
- `auction_schedule`, `auction_open`, `auction_place_bid`, `auction_close`, `auction_cancel`
- `order_quote`, `order_create`, `checkout_create`, `provider_webhook_verify`
- `refund_request`, `refund_confirm_provider_event`, `seller_settlement_reconcile`, `seller_payout_approve`

All commands require authenticated actor context or provider signature, explicit authorization, schema validation, rate limits, idempotency, audit events and transaction-safe state transitions. Provider secrets remain server-side. No direct client write access to financial or bid state.

## Release gates

1. Italian/EU legal review of marketplace role, consumer information, withdrawal/returns, Digital Services Act obligations, VAT/invoicing, DAC7 where applicable, PSD2/AML/KYC boundaries, privacy and minors.
2. Seller verification provider/process, sanctions/risk controls where applicable, appeals and secure document retention.
3. Listing moderation, prohibited/restricted goods policy, IP/takedown workflow, product safety and traceability requirements.
4. Auction terms, bidder eligibility, anti-manipulation controls, reserve disclosure, tie handling, cancellation and dispute policy.
5. Payment-provider sandbox, signed webhooks, replay protection, idempotency, refunds, chargebacks and settlement reconciliation.
6. Concurrency tests for simultaneous bids, auction close races, inventory oversell and duplicate checkout.
7. Accessibility, localization, currency display, tax/shipping calculation and support/incident response.
8. Explicit founder approval before provider contracts, paid services, live money movement or public launch.

## Current implementation boundary

The Commerce Desk is a local-browser draft tool. It now captures seller type/reference, SKU, item condition, indicative stock, estimated commission, delivery and returns metadata, plus auction parameters. The Seller Desk is a separate local-browser onboarding preparation tool for commercial profile fields, a six-point readiness checklist and internal document references; neither tool performs KYC/KYB or uploads sensitive documents. It does not create backend sellers/listings/auctions, verify identity, publish listings, accept bids, calculate legally binding fees, execute checkout or move funds. Those limitations must remain visible until the corresponding backend, legal review and tests are complete.

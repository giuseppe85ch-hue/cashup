# CASHUP shared commerce database foundation

**Status: branch migration only — not applied to the live Supabase project.**

## Included database model

The additive migration `supabase/migrations/20261221020000_cashup_shared_commerce_core.sql` creates six tables:

- `cashup_sellers`: seller application and server-controlled verification state.
- `cashup_listings`: private listing drafts and moderated publication.
- `cashup_deals`: discount and campaign drafts; cashback activation is gated by partner funding.
- `cashup_partner_funding`: server-only evidence of partner funding and reconciliation.
- `cashup_auctions`: auction drafts and server-controlled opening.
- `cashup_auction_bids`: server-only atomic bid acceptance and immutable bid history.
- `cashup_auction_bid_rate_limits`: private, atomic per-account accepted-bid limiter.

## Security model

- RLS is enabled on all six tables.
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

This commit does not apply the migration to Supabase, deploy edge functions, create moderator accounts, connect KYC/KYB or payment providers, process orders, move money, publish products, settle sellers or activate cashback. The existing frontends remain local-first until cloud integration is separately implemented and tested. The shared commerce contract remains `shared-commerce-contract-not-live`.

# CASHUP Revenue Integration Architecture

Date: 2026-12-09
Status: proposed implementation contract; no provider credentials or live commercial integrations are present.

## Product rule
Every monetization channel must be reachable through the shared CASHUP product, not developed as a disconnected mini-site. Web, Android and iOS must use the same catalog, campaign rules, disclosures, attribution model and revenue ledger. Platform-specific SDKs may differ, but the business logic and server-side validation are shared.

## Revenue surfaces in CASHUP

| Revenue channel | CASHUP destination | Monetization event | Activation prerequisite |
|---|---|---|---|
| Affiliate products / curated shopping | MARKET, LUXURY, DEALS | validated attributed purchase | approved publisher account, merchant approval, tracked link and disclosure |
| Coupons / promo codes | DEALS, merchant profile | validated code redemption or purchase | merchant-confirmed code, terms, expiry, attribution |
| Cashback | Wallet, DEALS | approved affiliate commission split | funded commission, merchant validation, reversal reserve and clear terms |
| Travel / tickets / experiences | TRAVEL, LIVE, DEALS | validated booking | approved travel/experience affiliate program |
| Qualified lead referrals | HOME, AUTO, JOBS, EDUCATION / relevant categories | qualified and accepted lead | lawful basis/consent, privacy notices, secure server-side lead routing and written CPL definition |
| App install / trial referrals | DEALS, missions | provider-validated install or trial | provider permits incentivized traffic; server-side postback and fraud controls |
| Display / native ads | shared ad placements | provider-confirmed impression/click | approved account, consent configuration, SDK and policy review |
| Rewarded ads | optional reward placements in GAMES / Steps | verified completed reward event | provider approval, signed server-side callback, idempotency, reward limits and abuse monitoring |
| Sponsored missions / events | Steps, GAMES, LIVE, SPORTS, COMMUNITY | campaign fee / funded reward budget | signed campaign order, sponsor funding, review and reporting |
| Merchant listings / paid placement | MARKET, LOCAL, LUXURY, DEALS | listing or campaign fee | merchant identity review, clear paid-placement label, invoice/tax process |
| Direct sponsorship | all relevant verticals | fixed campaign fee | signed terms, delivery evidence and disclosure |
| B2B SaaS / recurring referrals | SELLER, BUSINESS, tools directory | validated recurring referral commission | provider terms and recurring attribution |
| Newsletter / editorial sponsorship | MEDIA, email / push content | sponsorship fee | consent-based audience, unsubscribe, disclosure and measurable delivery |
| Creator / UGC campaigns | CREATOR, MEDIA, LIVE | production/coordination fee or tracked sale | creator rights, brand approval, disclosure and usage license |
| Auctions / LIVE commerce | LIVE, LUXURY, MARKET | seller fee / success fee where lawful | seller verification, auction terms, payment/escrow partner, consumer protection and dispute process |
| Seller marketplace | SELLER, MARKET | subscription/listing/transaction fee | seller onboarding, KYC where required, tax, consumer and payment-provider compliance |

## Shared technical architecture
1. Revenue catalog: central server-side records for providers, programs, merchants, offers, placements, campaigns, countries, currencies, verticals, commissions, restrictions, start/end dates and review status.
2. Approval workflow: every provider, merchant, offer, coupon, campaign, creative and sponsored mission defaults to draft or pending review; only founder-approved and provider-authorized items can become published. No auto-publishing.
3. Offer delivery: clients request only active, country-eligible, age-appropriate, approved offers. Never put private affiliate API credentials in web/mobile code.
4. Attribution: first-party click/event IDs, campaign/source IDs, timestamps and consent state; use only tracking permitted by the partner and privacy configuration. No fingerprinting or hidden cross-site tracking.
5. Postbacks: provider callbacks verified server-side using provider signatures/secrets; idempotency keys prevent duplicate conversion/reward credit. Client-reported clicks or screenshots never prove a paid conversion.
6. Commission ledger: immutable events and separate states pending, approved, reversed, paid; record gross commission, fees, tax treatment and currency. Pending amounts are not spendable.
7. Cashback ledger: separate liability ledger; credit only after provider approval and validation window. Cashback never exceeds actually approved, available commission less reserve/fees. Reversals claw back pending cashback or create a transparent negative adjustment under published terms; never create unfunded cash promises.
8. Campaign budget: sponsor-funded reward budget held/confirmed before a campaign starts. Record sponsor receivable, received funds, reward allocation, delivery evidence and reconciliation. Never use user balances or CASHUP's own funds to finance a sponsor's prize.
9. Reporting: separate impressions, clicks, leads, installs, orders, GMV, pending commission, approved commission, reversals, CASHUP revenue, cashback liability, tax and net profit. Never report GMV as CASHUP revenue.
10. Shared cross-platform API: web, Android and iOS consume the same authenticated server-side endpoints and data model. Native ad SDKs are adapters; offer eligibility, campaign rules, wallet and ledger remain server-authoritative.

## Minimum data model (to be implemented as reviewed Supabase migrations)
- revenue_providers: provider type, public name, legal entity metadata, status, supported countries, terms URL, private secret reference (never raw client-readable).
- revenue_programs: provider, advertiser, vertical, commission model/rate, attribution window, allowed traffic, incentive policy, payout threshold, terms version, status.
- revenue_offers: program, title, description, country/currency, destination URL, disclosure, validity, approval state, creative metadata.
- revenue_clicks: opaque click ID, user ID only when necessary, offer, campaign, timestamp, consent snapshot, permitted attribution fields.
- revenue_conversions: provider event ID, click ID, amount/currency, commission, status, provider payload hash, timestamps; never trust unsigned client data.
- revenue_commission_ledger: immutable signed accounting events and references.
- cashback_liabilities: user, source commission, amount, status, validation deadline and reversal references.
- sponsor_campaigns: sponsor, order, dates, placement, funded budget, reward budget, creative approval, delivery evidence, status.
- merchant_profiles / merchant_placements: verified seller, listing plan, placement period, payment status, disclosure.
- lead_submissions: minimum necessary fields, purpose/consent version, recipient, encrypted or otherwise protected payload, retention deadline, delivery status and deletion audit.
- revenue_audit_log: actor, action, object, before/after status and timestamp.

All tables require RLS, least-privilege policies, server-only access to provider secrets, ownership checks, service-role isolation, retention/deletion rules and audit logging. Public users must never be able to insert a conversion, approve an offer, edit commission, or credit wallet balances directly.

## Release and activation gates
- Gate 0 — readiness: privacy policy, terms, contact/support, consent manager, retention/export/deletion processes, secure RLS and operational monitoring.
- Gate 1 — affiliate links: free publisher program approval, approved merchant program, tested attribution, required disclosure and country eligibility.
- Gate 2 — direct sponsorship / paid listings: signed commercial order, sponsor/merchant identity checks, billing/tax workflow and delivery evidence.
- Gate 3 — ads / rewarded ads: ad network approval, platform policy review, consent configuration, SDK integration, signed server-side verification and frequency caps.
- Gate 4 — CPL / installs: explicit user notice and appropriate consent/legal basis, secure server-side transfer, fraud prevention and partner-defined quality rules.
- Gate 5 — cashback / prizes: positive approved commission or sponsor funding, reserves, refund/reversal handling, clear user terms and independent reconciliation.
- Gate 6 — auctions / transaction fees: seller verification, consumer and marketplace obligations, payment/escrow partner, chargeback/dispute handling and jurisdiction review.

A feature may be designed and code-prepared before its gate, but must remain disabled and must not collect personal data, promise rewards or show misleading live availability until the gate is passed.

## No-spend operating model
- Apply to free publisher programs; no paid deposits, subscriptions, traffic packages or ad spend.
- Start with organic placements and direct partner outreach.
- Use sponsor-funded rewards only after signed commitment and confirmed funding.
- Do not buy inventory, advance cashback, pay for leads, or promise guaranteed earnings.
- Every recurring expense requires explicit founder approval.
- Free account registration does not guarantee network acceptance, advertiser approval, traffic, sales or payout.

## Current implementation truth
At this date the public CASHUP page still shows demo balances and future/disabled rewards; no confirmed revenue provider, ad SDK, affiliate tracking, active offer feed, lead workflow, paid listing checkout or cashback payout is live. This architecture is a specification for integrating all revenue sources consistently. It is not evidence that any provider has approved CASHUP or that revenue is being generated.

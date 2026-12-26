# CASHUP Merchant Studio

**Status:** local-first commercial workspace prototype; not a live SaaS service.

## Included workflows

- Product/service/subscription/licence catalogue with indicative price, cost, currency, category and margin estimate.
- Lead pipeline with company, optional business contact, source, estimated value, stage and next action.
- Quote drafts with quantity, unit price, currency, expiry and indicative arithmetic total.
- Campaign planning with channel, budget, dates, goal and status.
- Local CRUD, input validation, status metrics and JSON backup/export.

## Monetization paths to validate

- Seller/merchant monthly subscription for multi-user cloud workspaces, catalogues and pipeline management.
- Premium quote, campaign and performance reporting.
- Paid integrations only after customer validation and explicit cost approval.
- Qualified lead or marketplace commission only after consent, seller verification, attribution, moderation, refunds and settlement are operational.

## Boundaries

All records remain in browser localStorage. No cloud sync, KYC/KYB, publication, customer email, checkout, invoice issuance, payment, partner integration or real commission exists. Currency is informational; quote totals exclude taxes, shipping and discounts. The displayed lead pipeline sums values as EUR for a rough dashboard and must not be used as consolidated financial reporting across currencies. Avoid sensitive personal data. Export backups and protect them appropriately.

## Next activation gates

1. Validate workflows with real merchants and willingness to pay.
2. Define authenticated tenant isolation and server-side authorization.
3. Deploy reviewed schema and RLS only after backup, staging and security tests.
4. Add cloud sync and audit history with conflict handling.
5. Add seller verification, privacy/retention controls and consent management.
6. Integrate payment providers only after legal review, provider approval and explicit budget approval.
7. Run browser and Android device QA before production publication.

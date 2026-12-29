# CASHUP Business Operations — Shared Data Contract

Status: `design-contract-not-live`. This document defines the canonical links and data rules for the 11 commercial tools. It does not activate cloud synchronization.

## Current and target state
- Current: 11 independent local browser archives; the Business Operations Center reads them without modifying them.
- Target: authenticated owner-scoped records, stable IDs, explicit import preview, idempotent writes and audit history.
- Cloud activation is gated by a reviewed migration, backup/restore test, RLS and isolation tests, staging import, and explicit approval.

## Data domains
- Merchant: catalog, leads, quotes, campaign plans.
- Seller and commerce: seller readiness, listings, offers and auction drafts.
- Deals: partner offers and funded promotions.
- Affiliate: partner, program and manually reported conversions.
- Advertising: sponsored campaign drafts and measurement reports.
- Publisher: revenue reports with status and currency.
- Partner pipeline: business partners and sales opportunities.
- Creator rights: IP assets, license drafts and royalty reports.

## Non-negotiable safeguards
- Stable source IDs; never merge by name/email alone.
- Currency-separated reporting; no implicit exchange rates.
- Won opportunities are not revenue; manual reports are not verified receipts.
- Affiliate commissions are derived from approved program terms and remain partner-funded.
- No inference of ownership, KYC/KYB, attribution, payment or legal validity from local data.
- No auto-publishing, tracking, email, payments, payouts or external access.

## Activation checklist
1. Review contract and approve the schema.
2. Back up and test restore.
3. Implement owner-scoped schema, RLS and audit history.
4. Test isolation with two users.
5. Run staging import preview and explicit private-draft import.
6. Validate browser/Android and offline recovery.
7. Obtain explicit approval before production migration or provider activation.

Canonical machine-readable contract: `ecosystem/business-operations-contract.json`.

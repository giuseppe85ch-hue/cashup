# CASHUP ReputaAI Hospitality — Product Specification

Date: 2026-12-24
Status: approved product direction; implementation not yet production-ready.

## Ownership and scope
ReputaAI Hospitality is an official CASHUP ecosystem product and division. CASHUP retains ownership of the source code, product design, brand and original technology. It is intended as a standalone commercial product for hotels, B&Bs, restaurants and other hospitality businesses, including subscription plans.

This approval authorizes planning and non-destructive development only. It does not authorize spending, paid subscriptions, external commitments, contracts, production deployment, publication, or activation of third-party integrations.

## Current prototype baseline
The supplied HTML prototype includes a dashboard, demo review records, pending/history views, canned reply templates in Italian/English/French, localStorage persistence and a local “mark as published” action.

These are prototype features only. The figures are demo/static values; local status changes do not publish replies to Booking.com, Google, TripAdvisor or any other platform. The current generator is template-based, not connected to an AI model or review provider.

## Product capabilities to build
1. Multi-tenant workspace: separate businesses, locations, brands, users and roles; strict tenant isolation.
2. Review inbox: authorized provider connections, ingestion, deduplication, source attribution, timestamps, ratings and status tracking.
3. AI reply assistant: grounded in the actual review and approved business profile, multilingual, configurable tone, editable drafts, safety checks and human approval.
4. Publishing workflow: publish only through official supported APIs/partner mechanisms and only after explicit user action; otherwise provide copy/export workflow. Never claim a reply was published without provider confirmation.
5. Analytics: real-source counts, rating trends, response times, sentiment/topic trends and channel breakdowns; label estimates and sample sizes.
6. Operations: notifications, assignment, escalation, audit log, data export, retention/deletion controls and support.
7. Commercial layer: trial/free tier and paid subscription tiers, usage limits, billing, invoices and cancellation; no paid services activated without owner approval.
8. Security and compliance: secure authentication, least privilege, encryption, secrets management, tenant-scoped authorization, input/output escaping, abuse controls, privacy documentation and GDPR workflows.
9. Integrations: verify each provider's current API access, scopes, approval process, terms, rate limits and publishing permissions before implementation. Do not scrape or bypass platform controls.
10. Accessibility, responsive mobile UI, localization and operational monitoring.

## Immediate prototype defects and risks
- Static dashboard KPIs and channel percentages are not calculated from review data.
- Total count uses a hard-coded offset (138 + local array length).
- AI reply generation is a fixed template selected by a simplistic keyword check.
- “Mark as published” only changes localStorage state; it does not publish remotely.
- localStorage is device/browser-local and unsuitable as the system of record for a multi-user SaaS.
- Review text, author, reply and provider labels are interpolated into innerHTML without escaping; this creates an XSS risk.
- localStorage JSON parsing is not guarded against malformed data.
- Clipboard operation does not handle unavailable permissions/rejections.
- No authentication, tenant isolation, backend, audit trail, consent/retention policy, provider API integration or billing exists.

## Delivery gates
- Gate A: product requirements, data model, tenant/security architecture and provider feasibility matrix.
- Gate B: secure backend and multi-tenant workspace with demo data clearly separated from real data.
- Gate C: provider integrations and ingestion tested in sandbox/approved environments.
- Gate D: AI drafting with human approval and measurable quality/safety tests.
- Gate E: publishing confirmation, auditability, analytics and billing tests.
- Gate F: privacy/security review, accessibility, backup/restore, monitoring and release QA.

No gate is considered complete based on a mockup or static source inspection alone.

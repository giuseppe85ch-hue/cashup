# CASHUP Monetization Control Center

## Purpose
A local owner-facing workspace for classifying individual CASHUP features and offers by division and by commercial access model. It complements, rather than replaces, the division-level map and existing specialist desks.

## Included capabilities
- Loads the canonical 26-division map from `ecosystem/division-monetization-map.json`.
- Records a feature name, division, one or more access models (free, paid, advertising, affiliate, partner/B2B), user value, cost assumptions, KPIs, currency and release gates.
- Tracks planning states: idea, review and planning-approved. Approval is an internal planning decision only.
- Filters and searches the local portfolio.
- Exports JSON and CSV; imports versioned JSON backups up to 2 MiB, skips invalid/duplicate IDs and never overwrites existing entries.
- Stores records in browser localStorage on the current browser/device.

## Security and operational boundaries
- No external provider SDK, tracking pixel, analytics call, payment processor, ad serving, affiliate click attribution, email, partner API or cloud sync.
- Do not enter sensitive personal data, credentials, payment-card details or confidential partner information.
- Browser storage is not a secure legal archive or shared database. Export backups and protect the device.
- Currency is metadata only; the tool does not calculate FX, tax, margins, invoices, recognized revenue or payouts.
- "Planning approved" does not authorize spending, contracts, account creation, provider connection, publication or commercial launch.
- No feature may be launched until unit economics, legal/tax status, privacy/consent, age restrictions, accessibility, refund/cancellation, fraud, settlement and owner-approval gates are satisfied.

## Access
Open `/ecosystem/monetization-control-center.html` from the ecosystem hub.

## Validation
Run `npm run test:monetization-control-center`. The test checks the static feature contract and the division map; it is not a full browser, security or production integration test.

## Current status
Prototype added to the development branch and registered in the ecosystem catalogue. It is not deployed to production, not connected to cloud records and not a live monetization system.

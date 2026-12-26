# CASHUP

> **Punto di ingresso recupero e continuità:** [`docs/CASHUP_RECOVERY_INDEX.md`](docs/CASHUP_RECOVERY_INDEX.md) → registro maestro [`docs/CASHUP_RECOVERY_MASTER_LEDGER_2026-12-24.md`](docs/CASHUP_RECOVERY_MASTER_LEDGER_2026-12-24.md). Consultare questi file prima di modificare o aggiornare CASHUP.

**IL MOVIMENTO PREMIA**

CASHUP is an international-first app and web platform in active development. The public web/PWA build is at https://cashup-859.pages.dev/. The public deployment and the feature branch are separate: changes in this branch are not live until reviewed, merged and deployed.

## Verified implementation status

### Accounts and web app
- Email sign-up/sign-in and profile storage use Supabase Auth and the profiles table.
- Daily engagement and reminder preferences have database support. Actual notification delivery requires the native app and granted notification permission.
- The PWA is accessible in a browser. Browser JavaScript cannot directly read the phone's hardware step-counter sensor.

### CASHUP Steps
- **Android feature branch:** a native Kotlin module reads Sensor.TYPE_STEP_COUNTER; a user-started foreground service displays an ongoing notification and can be stopped from the notification or CASHUP Steps page.
- Android asks for ACTIVITY_RECOGNITION; Android 13+ also requires notification permission for the visible notification. The foreground service declares the Android health type.
- The first activation sets the hardware counter baseline; CASHUP does not backfill steps recorded before activation or while tracking is stopped. iOS continues to use Apple HealthKit.
- This hardware implementation is not yet a release candidate: the Android APK build and physical-device tests on the Xiaomi Poco M7 4G must pass before the pedometer is described as verified. Force-stop, reboot, MIUI battery management and false-positive tests remain open.
- Step totals are not anti-fraud proof. Points, cash rewards and withdrawals remain disabled until server-side validation and physical tests pass.

### CASHUP GAMES
- The validator checks 20,000 distinct catalogue concepts across 19 JSON files. These are planning concepts, not finished games and not the separate mini-game section.
- The game catalog CI also runs regression checks for the six-game and seven-game arcade expansions, the atomic cloud-progress RPC contract and the Merge-2048 engine.
- The append-only recovery record for 23–24 December is maintained in `docs/CASHUP_RECOVERY_2026-12-23_24_MASTER_ADDENDUM.md`.
- The shared CASHUP visual system is now linked from the four ecosystem desk pages and all four standalone mini-game pages; UI consistency checks enforce this coverage.
- The taxonomy regression now distinguishes the 25,000,000 complete-game catalog target from the 20,000,000 minimum launch gate.
- Ecosystem implementation validation now checks the same 25,000,000 main-game target and the 25,000,000 procedural-variant index without counting variants as completed games.
- Latest approved product ambition: an **open-ended main catalogue exceeding 25,000,000 complete, original games, with no fixed upper limit**, and at least **20,000,000 complete, playable and QA-passed main games required at launch**, plus **6,500,000 complete mini-games required at launch** in a separate section, excluded from the main count. The main catalogue has no fixed upper limit; all figures are targets, not current achievements. Current mini-game inventory: 20,000 concepts and 0 verified playable titles.
- The detailed discovery index contains **1,000 category records**: 100 authored categories, 500 planned categories within the approved 600-category expansion, and 400 additional proposals that are not yet approved or authored. Separately, the broad family taxonomy contains 100 classification categories across 345 game families. These layers must not be conflated.
- Sixteen playable arcade prototypes are currently implemented: Reflex, Memory, Math Challenge, Quick Quiz, Word Scramble, Sequence Logic, Number Guess, Rock-Paper-Scissors, Tic-Tac-Toe, Color Match, Path Memory, Secret Word, Target Sum, Higher or Lower, Number Race and Fondi le tessere. They are prototypes, not complete commercial games.
- An internal game-package factory is available through `npm run game:scaffold -- --family <family-id> --id <game-id> --title "Game title"`; it creates a design scaffold with explicit release gates and never counts a scaffold as a completed game. See [games/FACTORY.md](games/FACTORY.md).
- Local best scores/play counts can be synchronized to the signed-in user's Supabase progress under RLS. They are not cash rewards and are not anti-cheat verified.
- Every count must distinguish concept, mini-game, prototype, complete game, QA-passed game and published game; only QA-passed and published games count as finished.

### CASHUP Machines & Mobility World
- Added an approved permanent concept division spanning 16 families and an expanding indexed concept catalogue: automotive/motorsport, aircraft, helicopters, marine/powerboats, motorcycles, tractors/agriculture, snow/ice machines, trucks, railways, construction/industry, karting/micromobility, off-road/special vehicles, emergency/rescue fleets, robotics/autonomous machines, space vehicles and alternative flight/ballooning.
- The complete index is `games/machines-mobility-catalog.json`; production rules and IP safeguards are in [docs/CASHUP-MACHINES-MOBILITY-WORLD.md](docs/CASHUP-MACHINES-MOBILITY-WORLD.md). All records are concept backlog only and explicitly not implemented; none count as playable or complete games.
- Validate with `npm run test:machines-mobility`. No third-party game production, provider, paid service, sponsorship, contract or licensing spend is activated by this catalogue.

### Wallet, rewards and monetization
- The displayed balance and step points are demonstrative. Cash wallet, redemptions, payouts and referral payments are not live.
- No cash gift, CASHUP-funded cashback, or guaranteed user earnings are promised. Any future reward must be funded by a verified partner and backed by anti-fraud, ledger and redemption controls.
- Advertising, affiliate and sponsored placements are not considered active until the provider account, legal disclosures, placement, tracking and server-side verification have passed end-to-end tests.

## Native builds

The Expo project targets Android and iOS. Android hardware steps require a native build; the PWA alone cannot provide this functionality.

Commands: npm install; npx expo install --check; npx expo-doctor; npx expo prebuild --platform android; cd android; ./gradlew assembleRelease.

GitHub Actions checks catalog integrity, JavaScript syntax, Expo dependency compatibility, Expo Doctor, Android release compilation, embedded JS bundle, and emulator launch. A successful CI build still does not replace physical-device testing or store approval.

## Backend and security

Supabase provides authentication, profiles, daily step totals, engagement, verified mission/ad reward events, point-ledger and per-user game/content progress storage. RLS is enabled on public tables; every policy and privileged RPC must be reviewed against its actual ownership and server-verification model.

The ad reward webhook is not a live advertising integration merely because its endpoint exists. A real provider, placement IDs, securely configured callback secret, signature/replay tests and approved commercial terms are required.

### Shared commerce foundation (branch-only)
- Added a database migration for seller applications, listings, deals, partner funding, auctions and bids: `supabase/migrations/20261221020000_cashup_shared_commerce_core.sql`.
- All seven tables enable RLS. Client-created records remain private drafts; seller verification, publication, offer activation, partner funding and auction opening are server-controlled.
- Public client column grants omit owner/moderator UUIDs and private bid idempotency keys. Auction bids are accepted through the source-only `cashup-auction-bid` Edge Function and an atomic database trigger with a 10-bids-per-account-per-minute limit.
- PostgreSQL integration test: `supabase/tests/shared_commerce_core_postgres_test.sql`; static test: `npm run test:shared-commerce-core`.
- Added source-only `cashup-commerce-review` Edge Function for role-gated listing/deal/auction review; it rejects self-review, requires a separate finance role to activate cashback deals, and relies on database triggers for final publication/funding/auction checks.
- Added `npm run test:commerce-review-edge` to the cross-platform CI workflow.
- This migration and both commerce Edge Functions are not deployed or applied to Supabase. Seller KYC/KYB, provider funding evidence, payments, settlement, moderator-role provisioning and authenticated end-to-end testing remain release gates.

## Release blockers

Before a complete public launch:
1. Pass Android release build and install/launch tests; then run the physical test matrix on the Xiaomi Poco M7 4G and a second Android.
2. Build and test iOS/HealthKit on an eligible Apple developer setup and physical iPhone.
3. Complete anti-fraud, reward ledger, partner-funded redemption and support workflows before enabling any value-bearing reward.
4. Complete privacy policy, terms, support contacts, data export/deletion and retention workflows; obtain appropriate legal/privacy review.
5. Review database RLS, privileged RPCs, webhook signatures/replay protection and dependency vulnerabilities.
6. Reconcile PWA/native behavior, accessibility, translations, currencies, RTL layouts and offline/update handling.
7. Connect and test advertising/affiliate partners only after reviewing terms; no fee, subscription, exclusivity or minimum guarantee without specific approval.
8. Complete store listing, age ratings, data-safety declarations, account ownership, signing and store review.
9. Run production end-to-end tests, monitoring, backups and rollback.

## Cost and delivery controls

- No paid external game studios, freelancers or creators for game production; games are developed internally.
- No spend, subscription, recurring fee, exclusivity, minimum guarantee, advance or binding contract without specific approval.
- Never claim a feature, game, build, partner integration or release is complete unless its implementation and required tests are evidenced.

## Master completion control

The consolidated scope, architecture, cross-platform requirements, revenue and reward safeguards, privacy/security controls, and release evidence checklist are maintained in [CASHUP completion blueprint](docs/CASHUP_COMPLETION_BLUEPRINT.md). It is the working control baseline; each requirement still needs implementation and evidence before it can be marked complete.

## Master roadmap and new business divisions

The consolidated product portfolio, commercial priorities, international market sequence, security/legal release gates and truthful implementation status are maintained in:
- [CASHUP master blueprint and release control](docs/CASHUP-MASTER-BLUEPRINT-AND-RELEASE-CONTROL-2026-12-15.md)
- [Fragrance and global payments ecosystem](docs/CASHUP-FRAGRANCE-AND-GLOBAL-PAYMENTS-ECOSYSTEM.md)
- [15-million logical agent fleet architecture](docs/CASHUP-BRAIN-15M-AGENT-FLEET-ARCHITECTURE.md)

These are strategy/specification documents. Their presence does not mean the features, partner agreements, payment methods, agents or revenue streams are live. All launch gates in the master blueprint remain mandatory.

## Global research, audience growth and continuous improvement (22 December 2026)\n\n- [Global Game Intelligence & open-ended catalogue](docs/CASHUP-GLOBAL-GAME-INTELLIGENCE-AND-EXPANDING-CATALOG-2026-12-22.md): permanent worldwide study of publishers, studios and games; original CASHUP IP; no catalogue ceiling.\n- [Global ecosystem audience and growth architecture](docs/CASHUP-GLOBAL-ECOSYSTEM-AUDIENCE-AND-GROWTH-ARCHITECTURE-2026-12-22.md): million-scale ambition across all verticals, with separate definitions for reach, installs, registrations, active users and retention.\n- [Continuous improvement and product excellence](docs/CASHUP-CONTINUOUS-IMPROVEMENT-AND-PRODUCT-EXCELLENCE-2026-12-22.md): research, prioritization, experimentation, quality scorecards and release gates.\n- These are strategic operating documents, not proof of millions of users, finished games, live analytics, or completed integrations.\n\n## Creator & Office Studio (20 December 2026)

- Added `ecosystem/creator-office-studio.html` and linked it from the ecosystem hub.
- Supports private local projects for documents, social posts, articles, video/podcast scripts, storyboards, presentations, translation drafts and editorial campaigns, with starter templates, search and Markdown/JSON export.
- Added `npm run test:creator-office-studio` and a cross-platform CI regression step.
- No AI model, image/video generation provider, translation engine, cloud file storage or social publishing integration is connected.

## Everyday Studio (20 December 2026)

- Added `ecosystem/everyday-studio.html` and linked it from the ecosystem hub.
- Provides local CRUD, filters, priorities, completion tracking and JSON export for tasks, manually annotated expenses, shopping lists, trip plans, home maintenance, appointments, document references, events and support requests.
- Added `npm run test:everyday-studio` and a cross-platform CI regression step.
- Explicitly local-only: no bank/card sync, travel bookings, calendar sync, file storage, supplier contact or live support integration.

## Commerce and Business Desk (20 December 2026)

- Added `ecosystem/commerce-desk.html`, linked from the ecosystem hub, as a unified workspace for product listings, seller/store profiles, auction drafts, partner offers and service/quote requests.
- Supports local draft creation, editing, deletion, status labels, basic validation, counts and JSON export. Browser-local only; no server synchronization, public listing, seller verification, checkout, payment, live auction, partner connection or cashback activation.
- Added `npm run test:commerce-desk` and a cross-platform CI step to check required flows, local persistence, export and safety disclosures.
- This is a working internal preparation tool, not a live marketplace or revenue integration.

## Global ecosystem foundation (15 December 2026)

The development branch now includes an additive Supabase migration foundation for the global ecosystem: module registry, locale/translation metadata, partner offers and ad campaign records, missions and participation, referrals, social profiles/follows/posts/reports, seller stores, marketplace listings/orders/auction bids, events/registrations, notifications, content catalogue and feature flags. A separate seed migration defines the CASHUP area registry and initial locale metadata. Row-level security is enabled on every new table; public catalogue reads are limited to explicitly active/published records, and client-controlled mission/event records cannot self-verify or self-award. These SQL migrations are committed but **not applied to the live Supabase project**, and are not yet wired to every UI module or external provider. No payment, payout, ad network, partner contract, locale rollout, or paid service has been activated.

Privacy and terms pages are present as drafts and require legal completion before launch. A further additive migration (`20261215040000_cashup_auth_account_deletion_history.sql`) changes BRAIN creator/actor references to `ON DELETE SET NULL`, preserving historical records while removing the Auth-user deletion blocker. It is committed to this development branch but has **not** been applied to the live database; the account-deletion request flow and end-to-end deletion test are still not implemented. The branch is development-only; production has not been changed.


## Operations Control Center (20 December 2026)

- Added `ecosystem/operations-control-center.html` and linked it from the ecosystem hub.
- Provides a local operational register for tasks, decisions, risks, tests, approval requests, incidents and release preparation, with division, priority, owner/reference, status, edit/delete, filters and JSON export.
- Added `npm run test:operations-control` and a cross-platform CI regression step.
- Browser-local only: no server synchronization, automated approval, financial authorization, external actions or secret storage. It is an internal coordination tool, not a production governance or accounting system.


## Partner & Revenue Desk

- Added `ecosystem/partner-revenue-desk.html` for tracking sponsorships, advertisers, affiliate offers, partner-funded cashback, sellers, B2B customers and distribution/licensing leads.
- Tracks pipeline stages, manually estimated opportunity values and commission rates, with local editing, filtering and JSON export.
- Values are estimates only. This browser-local register does not contact partners, activate advertising, create contracts, calculate earned revenue or process payments. Verify legal, tax, privacy and commercial terms before any real agreement.
- Regression: `npm run test:partner-revenue`.


## Support & Trust Desk

- Added `ecosystem/support-trust-desk.html` for internal triage of support, technical, safety, suspected fraud, privacy, payment, accessibility and partner cases.
- Includes priority/status lifecycle, edit/delete, filters and JSON export.
- Browser-local prototype only: no ticket delivery, account enforcement, moderation action, notification or secure case storage. Do not enter personal or sensitive information. Production use requires authenticated server storage, role-based access, audit logging, retention controls and privacy workflows.
- Regression: `npm run test:support-trust`.


## Travel & Local Desk

- Added `ecosystem/travel-local-desk.html` to organize lodging, restaurants, transport, experiences, tours, mobility, local services and events.
- Includes date-range and guest validation, manually maintained status, budget estimates, filters, editing and JSON export.
- Browser-local planner only: no supplier availability lookup, booking, ticketing, checkout or payment. A manually marked confirmed status is not a supplier confirmation.
- Regression: `npm run test:travel-local`.

## Motor & Mobility Desk

- Added `ecosystem/motor-mobility-desk.html` for vehicle records, maintenance, manually entered deadlines, fuel, charging, expenses and draft sale/rental listings.
- Includes CRUD, status tracking, 30-day deadline view, search, local persistence and JSON export.
- Browser-local organizer only: no vehicle registry lookup, insurance, inspection, listing publication, rental, payment or booking.
- Regression: `npm run test:motor-mobility`.

## Jobs & Opportunities Desk

- Local organizer for job offers, applications, projects, collaborations, training and volunteering.
- CRUD, categories, status lifecycle, date tracking, search, local persistence and JSON export.
- Does not publish vacancies, submit applications, verify employers or provide recruitment services.
- Regression: `npm run test:jobs-opportunities`.

## Social & Community Desk

- Local planner for groups, events, challenges, content, moderation/report workflows and campaigns.
- CRUD, categories, status lifecycle, date tracking, search, local persistence and JSON export.
- Does not provide public profiles, feeds, chat, event publishing or live moderation.
- Regression: `npm run test:social-community`.

## Sports & Performance Desk

- Local planner for disciplines, training sessions, teams, tournaments, goals, results and facilities.
- Includes CRUD, statuses, date tracking, filtering, local storage and JSON export.
- No live tournament management, bookings, federation integrations or medical coaching.
- Regression: `npm run test:sports-performance`.

## Fishing & Outdoor Desk

- Local diary for outings, gear, maintenance, observations, events and safety checklists.
- Includes CRUD, statuses, date tracking, filtering, local storage and JSON export.
- Not a forecast, licensing or regulatory service; local laws and safety requirements must be checked.
- Regression: `npm run test:fishing-outdoor`.

## Kids & Family Desk

- Adult-managed planner for educational activities, creative workshops, routines, games, reading and family events.
- Includes CRUD, age-band planning, statuses, filtering, local storage and JSON export.
- No child accounts, profiles, chat, tracking or public publishing.
- Regression: `npm run test:kids-family`.


## Live, Luxury and AI workspaces

- `ecosystem/live-events-desk.html`: local planning register for livestream concepts, events, webinars, tournaments, hosts and schedules. It is not a streaming or ticketing platform.
- `ecosystem/luxury-desk.html`: local register for premium goods and draft listings, including category, condition, provenance notes and indicative price. It does not authenticate goods or process sales/payments.
- `ecosystem/ai-agents-studio.html`: local agent design workspace for roles, inputs, outputs, tool permissions, limits and acceptance tests. It does not connect an AI model, execute agents or incur API costs.
- Regression checks: `npm run test:live-events`, `npm run test:luxury`, and `npm run test:ai-agents`.
- All three workspaces store records in the current browser only and support JSON export; they are internal preparation tools, not live external services.


## Ecosystem Readiness dashboard

Open `ecosystem/readiness.html` for a central view of all 76 registered modules, category and status filters, functional workspaces, quality gates and API data contracts. The dashboard cross-checks the three versioned registries before rendering. It reports registered maturity only; it does not claim that planned modules, payment providers, rewards, or external services are live. Run `npm run test:ecosystem-readiness` for its regression check.


## Core commerce and financial ledger design

- Added `ecosystem/financial-core-contract.json` and `docs/CASHUP_CORE_COMMERCE_LEDGER_SPEC.md` as the provider-neutral design baseline for orders, payment intents, append-only double-entry wallet ledger, points/partner-funded cashback, seller settlements and partner commissions.
- Rules include integer minor-unit money, per-currency journal balancing, immutable posted entries, reversal-based corrections, idempotency, signed/replay-protected provider webhooks, server-authoritative amounts and no direct client writes.
- Added `npm run test:financial-core-contract` and a CI regression step.
- This is a contract/specification and static regression only. No payment provider was selected or connected; no money wallet, checkout, payout or new live database schema was activated.


## Whole-ecosystem opportunity expansion (21 December 2026)

- Added [CASHUP ecosystem opportunity expansion](docs/CASHUP-ECOSYSTEM-OPPORTUNITY-EXPANSION-2026-12-21.md), a cross-vertical strategy backlog covering 114 product ideas, shared platform engines, partner-funded monetization, safety/compliance gates and current market research.
- This is a strategy and specification document, not evidence that these services, providers, integrations or revenue streams are live.


## International vertical opportunity atlas (21 December 2026)

- Added `ecosystem/international-vertical-opportunity-atlas-2026-12-21.json`: **200 new, specific opportunity hypotheses across 25 verticals**, with target regions, CASHUP revenue model, commercial logic and validation gates.
- Added `docs/CASHUP-INTERNATIONAL-VERTICAL-OPPORTUNITY-ATLAS-2026-12-21.md`: regional strategy, primary-source affiliate program examples, network shortlist, ad-market evidence and partner validation rules.
- Added `scripts/test-international-vertical-opportunity-atlas.cjs`, `npm run test:international-vertical-atlas`, and cross-platform CI validation; linked the atlas from the ecosystem hub.
- The 200 ideas are research backlog only—not active products, signed affiliates, guaranteed earnings or paid campaigns. Existing eSIM and earlier global opportunity catalogues remain separate; this wave focuses on additional vertical niches.


## Further ecosystem expansion (21 December 2026)

- Added `ecosystem/opportunity-backlog-2026-12-21.json`: 200 additional opportunity ideas across 20 domains, with explicit idea-only/not-implemented status and suggested revenue model / human-approval metadata.
- Added `scripts/test-opportunity-backlog.cjs`, `npm run test:opportunity-backlog`, and a cross-platform CI step to validate IDs, titles, category coverage and truthful readiness labels.
- The backlog is a discovery and product-specification input, not a claim that the 200 services are implemented or commercially active. See [market signals and product opportunity expansion](docs/CASHUP-OPPORTUNITY-RESEARCH-AND-EXPANSION-2026-12-21.md).


## International revenue expansion (21 December 2026)

- Added `ecosystem/international-opportunity-backlog-2026-12-21.json`: 160 additional ideas across 16 international revenue domains, with monetization and human-approval metadata.
- Added `scripts/test-international-opportunity-backlog.cjs`, `npm run test:international-opportunities`, and a CI validation step.
- Added `docs/CASHUP-INTERNATIONAL-REVENUE-STRATEGY-2026-12-21.md`: market research, country clusters, localization architecture, revenue priorities, guardrails and a validation plan.
- Ideas and strategy are not live products, signed partnerships or active revenue. Market launch requires local legal, tax, privacy, payment and operational validation.


## International ecosystem expansion and opportunity backlogs (21 December 2026)

- Added a further **250 opportunity hypotheses across 25 new domains**, including energy, property operations, construction, food supply, pet services, repair/reuse, care coordination, accessibility, creator rights, logistics, hospitality, sport facilities, marine economy, agriculture, fleet mobility, local commerce, SME intelligence, cyber resilience and document workflows.
- Added `ecosystem/new-opportunity-wave-2026-12-21.json`, `docs/CASHUP-NEW-OPPORTUNITY-WAVE-2026-12-21.md` and `npm run test:new-opportunity-wave` to validate IDs, titles, categories and the explicit non-implemented status.
- The wider recent opportunity waves also include 200 general ecosystem ideas and 160 international revenue ideas. Every entry remains a hypothesis until buyer demand, competition, unit economics, licensing, privacy and country compliance are validated.
- These are not 250 functioning products or guaranteed income. No payment provider, partner contract, advertising campaign, purchase, subscription or production deployment is activated by these catalogues.


## Global sector expansion — 21 December 2026

- Added **400 additional international opportunity hypotheses across 40 sectors**, from industrial manufacturing, quality laboratories, global supply chains and professional services to healthcare administration, education, public services, climate, water, renewables, telecom, cloud, data governance, AI governance, robotics, aviation, rail, ports, fashion, beauty, media, music, publishing, tourism, finance operations, trade compliance, nonprofit impact and research.
- Catalogue: `ecosystem/global-sector-expansion-2026-12-21.json`; strategy: `docs/CASHUP-GLOBAL-SECTOR-EXPANSION-2026-12-21.md`.
- Validation command: `npm run test:global-sector-expansion`. Every entry is explicitly marked as an unimplemented idea requiring human approval and country/sector validation.
- The four preceding opportunity waves plus this one total **1,124 catalogued hypotheses** (114 + 200 + 160 + 250 + 400); this is not a count of working products or revenue streams.


## Profit-focused global ecosystem expansion — 21 December 2026

- Added **5,000 further opportunity hypotheses across 100 sectors** (50 per sector), prioritising recurring B2B SaaS, licensing, marketplace commissions, qualified leads, sponsored visibility and premium analytics.
- Every record includes a buyer segment, proposed product, monetization model, qualitative priority, target market cluster and validation method.
- Catalogue: `ecosystem/profit-focused-global-opportunities-2026-12-21.json` plus ten data shards under `ecosystem/profit-opportunities/`; strategy: `docs/CASHUP-5000-PROFIT-FOCUSED-GLOBAL-OPPORTUNITIES-2026-12-21.md`.
- Regression: `npm run test:profit-focused-opportunities`, integrated into cross-platform CI.
- These are unvalidated hypotheses, not 5,000 implemented products or guaranteed income. No provider, contract, paid service, external developer, production database or deployment is activated by this backlog.


## Commerce orders, fulfilment, returns and seller settlements (21 December 2026)

- Added \`supabase/migrations/20261221030000_cashup_commerce_orders_returns_settlements.sql\`: eight RLS-protected tables for order headers/items, fulfilment/event history, return cases/refunds and seller settlement batches/items.
- Added server-only RPCs for idempotent order creation with atomic 15-minute stock reservation, releasing unpaid reservations, buyer return requests and seller fulfilment updates.
- Added \`supabase/functions/cashup-commerce-orders/index.ts\` for JWT-verified create/cancel/return/fulfilment actions.
- Added `cashup-commerce-return-review` and `cashup-seller-settlement-review` for role-gated return/refund-request and seller-settlement review; neither transfers money.
- Added `supabase/functions/cashup-commerce-cart/index.ts` and migration `20261221040000_cashup_cart_tax_shipping_quotes.sql` for persistent buyer carts and server-calculated ten-minute quotes using operator-approved tax and shipping configuration.
- Added `supabase/migrations/20261221050000_cashup_quote_to_order_atomic_checkout.sql` for idempotent multi-line quote conversion, locked stock reservation, immutable item snapshots, final tax/shipping totals and cart clearing; checkout creates an unpaid order only and does not initiate payment.
- Added \`supabase/tests/commerce_orders_returns_settlements_test.sql\`, \`scripts/test-commerce-orders.cjs\`, \`npm run test:commerce-orders\` and a dedicated PostgreSQL CI job.
- This is a branch-only backend foundation. The quote-to-order path supports multi-line checkout for up to 100 listings from one verified seller and currency; cross-seller cart checkout and split settlement are not implemented. Checkout stores merchandise subtotal, shipping, tax and final total separately, but the tax configuration is a single approved rate and is not a complete statutory tax engine; shipping is a configured estimate, not a carrier quote. No payment provider, signed payment webhook, actual refund, KYC/KYB or seller payout is active. Refund requests are records only and do not call a payment provider. Settlement review cannot mark money as paid. Sellers cannot self-confirm delivery; a trusted carrier or buyer confirmation is still required. The migrations and Edge Functions remain branch-only; production is unchanged.

## Commerce automation and provider adapter boundary (21 December 2026)

- Added `supabase/functions/cashup-commerce-expire-reservations/index.ts`: POST-only, secret-gated scheduler endpoint for the row-locked 15-minute reservation expiry RPC and stock restoration. Configure `CASHUP_RESERVATION_CRON_SECRET` (minimum 32 characters) and a trusted scheduler only after deployment; neither is configured in production.
- Added `scripts/test-commerce-reservation-expiry.cjs` and `npm run test:commerce-reservation-expiry` to the cross-platform CI workflow.
- Added `supabase/functions/_shared/payment-provider.ts`, a provider-neutral interface for hosted checkout, signed webhooks, status reconciliation, refunds and seller payouts. No default provider, SDK or credentials are included.
- Added `scripts/test-payment-provider-contract.cjs` and `npm run test:payment-provider-contract` to CI. This validates the adapter contract only; actual provider integration still requires a provider choice, sandbox credentials and end-to-end tests.
- No payment provider, scheduler, secrets, database migration or money movement was activated by this work.


## Founder control and long-term ownership

- CASHUP's current strategic direction is long-term ownership and operation, not sale. The founder-control and no-sale policy records approval gates for sale, transfer of control, core IP assignments or exclusive licences, equity dilution, and material asset transfers.
- Non-exclusive licensing, distribution, affiliate arrangements and commercial partnerships may be considered only with explicit approval and written protection of CASHUP IP. The policy is a project governance instruction, not a substitute for formal company documents or legal rights.
- See `docs/CASHUP-FOUNDER-CONTROL-AND-NO-SALE-POLICY.md`.


## Frontier ecosystem expansion — 21 December 2026

- Added **200 additional differentiated international product hypotheses across 20 integrated product lines**, including cross-border launch infrastructure, product passports, resource resilience, microbusiness operations, reusable trust evidence, circular commerce, accessibility, skills credentials, food traceability, mobility, creator rights, local experiences, supply resilience, governed data, finance operations, home lifecycle, agri-climate, learning intelligence, digital continuity and partner growth.
- Catalogue: `ecosystem/frontier-expansion-200-2026-12-21.json`; strategy and validation plan: `docs/CASHUP-FRONTIER-EXPANSION-200-2026-12-21.md`.
- Validation command: `npm run test:frontier-expansion`, integrated into cross-platform CI.
- These are 200 additional hypotheses, not 200 implemented products, validated market gaps or guaranteed revenue. The portfolio is informed by current research on SME AI adoption barriers, cross-border trade, circular commerce and resource resilience. Novelty and freedom to operate require separate competitor, patent and legal review.
- No paid service, external developer, partner contract, production database, payment provider or deployment was activated.


## International advertising and affiliate expansion — 21 December 2026

- Added **300 further concepts across 30 product lines** for commerce media, affiliate infrastructure, creator commerce, local business ads, travel, food, gaming, sports, education, B2B demand, SaaS referrals, cross-border campaigns, coupons, partner-funded rewards, incrementality measurement, consent-first marketing, publishers, audio, video/CTV, out-of-home, events, automotive, home/energy, regulated financial comparisons, wellbeing services, circular commerce, AI-agent discovery, affiliate fraud prevention, localization and partner APIs.
- Catalogue: `ecosystem/international-ad-affiliate-expansion-300-2026-12-21.json`; strategy: `docs/CASHUP-INTERNATIONAL-ADVERTISING-AFFILIATE-EXPANSION-2026-12-21.md`.
- Validation command: `npm run test:international-ad-affiliate-expansion`, added to cross-platform CI.
- All concepts remain hypotheses marked not implemented. No affiliate network, ad network, tracking pixel, provider, payment service, campaign budget or commercial contract was activated.
- Required guardrails: transparent sponsored/affiliate labels, consent and purpose limitation, no personal-data sale, fraud controls, return-adjusted commission, country-by-country legal review and explicit founder approval for spend and production activation.
- Market research references and validation gates are in the strategy document. Market-size figures do not represent CASHUP revenue forecasts.


## Nuova espansione globale advertising e affiliate — 21 dicembre 2026

- Aggiunte **500 ipotesi in 50 linee di prodotto**, 10 per linea, su AI answer sponsorship, agent-ready feeds, zero-click attribution, creator licensing/storefront, live shopping, retail media, local intent, travel/food/mobility, gaming/sport, education, B2B/SaaS, energia/casa, automotive, beauty, publisher/audio/CTV/newsletter, coupon/loyalty, antifrode e misurazione.
- Catalogo: `ecosystem/ad-affiliate-opportunities-500-2026-12-21.json` e dieci shard in `ecosystem/ad-affiliate-opportunities/`; strategia: `docs/CASHUP-500-AD-AFFILIATE-EXPANSION-2026-12-21.md`.
- Validazione: `npm run test:ad-affiliate-500`, integrata nel workflow cross-platform CI.
- Tutte le 500 voci sono ipotesi non implementate. Nessun network, partner, contratto, API a pagamento, budget, tracking pixel o campagna è stato attivato.
- Guardrail: disclosure, consenso, minimizzazione dati, attribuzione deduplicata, storno per resi, antifrode, compliance per paese e approvazione esplicita prima di ogni attivazione.
- Ricerca: McKinsey 2026 su agentic advertising, IAB Europe 2026 su commerce media, APMA 2027 affiliate trends e dentsu 2027 forecasts. Le tendenze non costituiscono previsioni di ricavo CASHUP.


## Detailed advertising and affiliate operations — 21 December 2026

- Added **500 detailed operating opportunities across 50 verticals**, with buyer, product definition, monetization, sales channel, buyer pain, KPI, no-spend pilot design, unit economics checklist, geography and validation gate.
- Catalogue: `ecosystem/ad-affiliate-detailed-ops-500-2026-12-21.json` and ten shards under `ecosystem/ad-affiliate-detailed-ops/`; strategy: `docs/CASHUP-500-AD-AFFILIATE-DETAILED-OPERATIONS-2026-12-21.md`.
- Regression: `npm run test:ad-affiliate-detailed`, integrated in cross-platform CI.
- All entries remain unimplemented hypotheses; no provider, network, campaign, contract, budget or paid integration was activated.


## Prioritized advertising and affiliate commercial portfolio — 21 December 2026

- Added a 30-product prioritization hypothesis, ranking B2B software, campaign measurement, affiliate operations, sponsored placement management, merchant feeds, publisher tools, local lead generation, B2B RFQ and later network automation.
- Portfolio: `ecosystem/ad-affiliate-priority-portfolio-2026-12-21.json`; strategy: `docs/CASHUP-AD-AFFILIATE-PRIORITY-PORTFOLIO-2026-12-21.md`.
- Test: `npm run test:ad-affiliate-portfolio`, added to cross-platform CI.
- Ranking is qualitative and unvalidated; no revenue forecast, customer, pricing, contract or launch commitment is implied. Every item requires buyer interviews, non-binding interest, unit economics and legal/privacy review.


## Campaign Measurement Studio — local prototype

- `ecosystem/campaign-measurement-studio.html`: imports campaign CSV exports, calculates CTR/CPC/CPA/ROAS/CVR, stores data locally and exports JSON.
- No ad-account connections, attribution verification, tracking pixels, payment processing or personal-data uploads. Demo figures are explicitly fictitious.
- Test: `npm run test:campaign-measurement-studio`.


## CASHUP Affiliate Operations Hub

- Local-first registry for partners, affiliate programs, manually declared conversions and indicative commissions.
- Commission models: percentage of declared conversion value or fixed amount; currency must match program; duplicate conversion reference per program is rejected.
- Statuses distinguish pending review, approved, rejected, reversed and manually recorded settlement. A settlement status is an administrative note only and never means a payment was executed.
- JSON backup/restore is local, schema-versioned, size-limited and adds only new IDs. No tracking, merchant API, attribution verification, customer PII, KYC, contracts, payments or payouts.
- Test: `npm run test:affiliate-operations-hub`.


## CASHUP Sponsored Placement Manager

- Local campaign planner for advertiser, placement, format, pricing model, budget, dates, status and mandatory sponsorship/affiliate disclosure.
- Validates budget/spend and date ranges; tracks declared spend and remaining planned budget by currency.
- Versioned JSON export/import adds new records only. No ad serving, tracking, targeting, billing, invoices, advertiser accounts or live campaign publication.
- Test: `npm run test:sponsored-placement-manager`.


## CASHUP Merchant Feed Optimizer

- Local catalog for physical products, services and digital licences, with SKU, title, brand, category, price/currency, comparison price, internal cost, stock, availability, condition, optional GTIN and product/image URLs.
- CSV import (2 MB / 5,000 rows) and CSV feed export; JSON versioned backup/restore; duplicate SKU prevention; search, filters and price/stock sorting.
- Local quality rules flag missing descriptions, optional-but-recommended identifiers/images, inconsistent stock, URLs and price relationships. These are preparation checks, not external GTIN, rights, stock or seller verification.
- No marketplace sync, publication, scraping, tracking or external API calls.
- Test: `npm run test:merchant-feed-optimizer`.


## CASHUP Publisher Revenue Dashboard

- Local ledger of publisher revenue declarations by publisher, source, type and month: advertising, affiliate, sponsorship, subscriptions and licensing.
- Tracks gross, declared deductions/costs and indicative net; separate currency summaries; status distinctions for estimate, partner-reported, documented, manually reconciled and disputed.
- Versioned JSON backup/restore with validation and duplicate-ID handling. Manual reconciliation status is not proof of cash receipt or payout.
- No ad network, tracking, bank/payment connection, invoice issuance or automatic accounting.
- Test: `npm run test:publisher-revenue-dashboard`.


## CASHUP Partner & Sales Pipeline

- Local B2B company directory for merchants, advertisers, affiliate networks, publishers, creators, sponsors, distributors and suppliers.
- Opportunity pipeline with commercial line, stage, declared potential value, currency, estimated probability, weighted value and next action/date.
- Dashboard of open opportunities and follow-ups, search and filters; currency values are not combined across currencies.
- Versioned JSON backup/restore with validation and duplicate handling. Partner active status is an internal label, not external verification.
- No email sending, contract signing, invoicing, payment, KYC or external CRM integration; use only legitimate business contact data.
- Test: `npm run test:partner-sales-pipeline`.


## CASHUP Creator Rights & Revenue Studio

- Local IP inventory for software, games, brands, graphics, audio/video, text, data models and product designs; declared creator, owner, rights basis and evidence reference.
- License register with licensee, license type, territory, usage channels, term, fee, royalty rate, currency and status; expiry reminders.
- Manual royalty/revenue reporting linked to licenses, with currency matching and statuses for estimate, partner-reported, documented, manually reconciled or disputed.
- Versioned JSON backup/restore and duplicate-ID handling. Ownership, license and approval fields are operator declarations, not legal verification or proof of rights.
- No contracts, copyright registration, signature, publication, payments or third-party rights transfers; legal review required before commercial use.
- Test: `npm run test:creator-rights-revenue`.


## CASHUP Business Operations Center

- Central, read-only view over 11 existing local-first tools: Merchant, Seller, Deals, Commerce, Affiliate Operations, Sponsored Placements, Publisher Revenue, Merchant Feed, Campaign Measurement, Partner Sales Pipeline and Creator Rights.
- Detects missing or malformed local archives, reports per-tool record counts and highlights verification gaps.
- Provides currency-separated summaries for weighted commercial pipeline, sponsored budgets/spend, publisher net-revenue entries and manually recorded affiliate commissions; no cross-currency addition or FX assumptions.
- Exports a JSON snapshot of the current local view. It does not write to source archives, synchronize browsers/devices, publish campaigns, verify attribution, execute payments or replace accounting/CRM.
- Test: `npm run test:business-operations-center`.


## CASHUP Business Operations cloud import foundation

- Extends the existing owner-scoped `cashup_module_records` workspace with the 11 commercial module keys; no duplicate record store is introduced.
- Adds an authenticated, RLS-respecting import function for private drafts with stable local source IDs, JSON payload validation (maximum 256 KiB), idempotent retries and explicit conflict reporting. Existing records are never overwritten.
- Reuses immutable module-record revision history for auditability. Publication, partner access, payments and automatic synchronization remain disabled.
- Includes an isolated PostgreSQL regression for two-user isolation, repeat imports, conflict handling and revision history.
- Migration: `supabase/migrations/20261221110000_cashup_business_operations_import.sql`.
- Test: `npm run test:business-operations-cloud-import`.


## CASHUP Business Operations shared data contract

- `ecosystem/business-operations-contract.json` maps the 11 commercial tools to canonical entities and stable local storage keys.
- Defines relationships, event types, reporting semantics, idempotency and owner-scope requirements.
- Explicitly separates local prototype data from the future authenticated cloud workspace; defines staging, backup, RLS, isolation and explicit-approval gates.
- No synchronization, provider, publication, payments or external access is activated by this design contract.
- Test: `npm run test:business-operations-contract`.


## Nuove opportunità globali di monetizzazione

- Catalogo: `ecosystem/new-monetization-opportunities-120-2026-12-21.json` — 120 idee in 12 verticali.
- Analisi e fonti: `docs/CASHUP-NEW-MONETIZATION-120-OPPORTUNITIES-2026-12-21.md`.
- Test: `npm run test:new-monetization-opportunities`.
- Tutte le idee sono backlog; i programmi affiliate sono candidati non richiesti e nessuna integrazione o campagna è attiva.


## Vendita diretta pubblicitaria e partner

- Playbook commerciale: `docs/CASHUP-DIRECT-ADVERTISING-PARTNER-SALES-PLAYBOOK-2026-12-21.md`.
- Modello listino e otto prodotti pubblicitari: `ecosystem/direct-advertising-ratecard-2026-12-21.json`.
- Test: `npm run test:direct-advertising-ratecard`.
- È un modello interno: non è un listino pubblicato, non attiva campagne e non garantisce inventario o audience.

- Calcolatore locale di ricavo pubblicitario: `ecosystem/advertising-revenue-estimator.html` (nessun dato inviato o salvato).
- Test: `npm run test:advertising-revenue-estimator`.

## Registro prioritario affiliate

- 14 nuovi programmi candidati: `ecosystem/affiliate-prospect-priorities-2026-12-21.json`.
- Analisi e fonti ufficiali: `docs/CASHUP-AFFILIATE-PROSPECT-PRIORITIES-2026-12-21.md`.
- Registro generale aggiornato a 32 programmi candidati: `ecosystem/new-monetization-opportunities-120-2026-12-21.json`.
- Test: `npm run test:affiliate-prospect-priorities`.
- Nessuna candidatura inviata o tracking attivato.

## Prospect sponsor diretti

- 12 brand con canali pubblici di candidatura: `ecosystem/direct-brand-sponsorship-prospects-2026-12-21.json`.
- Analisi, proposte e requisiti: `docs/CASHUP-DIRECT-BRAND-SPONSORSHIP-PROSPECTS-2026-12-21.md`.
- Test: `npm run test:direct-brand-sponsorship-prospects`.
- Sono prospect non contattati; nessuna proposta o campagna inviata.

## Operatività commerciale sponsor

- Pipeline dei 12 prospect non contattati: `ecosystem/direct-sponsorship-sales-pipeline-2026-12-21.json`.
- Modello interno di proposta: `docs/CASHUP-SPONSOR-PROPOSAL-TEMPLATE-2026-12-21.md`.
- Test: `npm run test:direct-sponsorship-sales-pipeline`.
- Stato: scouting; nessun contatto, proposta o accordo inviato.

## Pipeline operativo sponsor diretti

- Interfaccia locale: `ecosystem/direct-sponsorship-sales-pipeline.html`.
- Registro dati: `ecosystem/direct-sponsorship-sales-pipeline-2026-12-21.json`.
- Test UI: `npm run test:direct-sponsorship-sales-pipeline-ui`.
- Modifiche salvate solo nel browser, con backup JSON; nessun contatto automatico o tracking.

## Media kit e proposte sponsor

- Modello dati con campi audience vuoti finché non esistono prove: `ecosystem/media-kit-evidence-template-2026-12-21.json`.
- Builder locale per anteprima, stampa/PDF e backup JSON: `ecosystem/media-kit-builder.html`.
- Guida e checklist: `docs/CASHUP-MEDIA-KIT-AND-SPONSOR-PROPOSAL-2026-12-21.md`.
- Test: `npm run test:media-kit-builder`.
- Non è una rate card pubblica né un'offerta vincolante; nessuna metrica viene inventata o precompilata.


## Commercial Controls Desk — amministrazione e partner
- Aggiunti `ecosystem/commercial-controls-desk.html`, `ecosystem/commercial-controls-contract.json` e `docs/CASHUP-COMMERCIAL-ADMIN-LEGAL-PACK-2026-12-22.md`.
- Registro locale per accordi sponsor/affiliate, commissioni, rimborsi, fondi partner e riconciliazioni; valute separate, stati distinti e backup JSON.
- Include modelli di clausole e gate legali/fiscali/operativi. Non emette fatture, non firma, non invia email, non esegue pagamenti o rimborsi e non si collega a provider.
- Test statico `npm run test:commercial-controls-desk` aggiunto. Tutto resta branch-only fino a revisione e approvazione.


## Fiscal & Admin Control Desk (22/12/2026)
- Added `ecosystem/fiscal-admin-control-desk.html`, `ecosystem/fiscal-admin-control-contract.json` and `docs/CASHUP-FISCAL-ADMINISTRATION-AND-CASHFLOW-CONTROL-2026-12-22.md`.
- Local-only reference register for external documents, manually verified due dates, income, expenses and cash movements; includes a planning-only founder allocation illustration using the previously stated percentages.
- Does not calculate VAT/taxes/contributions, issue invoices/XML, submit to SDI, archive statutory documents, connect banks, send reminders or execute payments. Professional review and business/tax setup remain mandatory.
- Added `npm run test:fiscal-admin-control-desk` and a cross-platform CI step. Branch-only until reviewed and approved.


## Operations & Asset Control Desk (22/12/2026)
- Added `ecosystem/operations-asset-control-desk.html`, `ecosystem/operations-asset-control-contract.json` and `docs/CASHUP-OPERATIONS-ASSET-IP-COST-CONTROL-2026-12-22.md`.
- Local-only registries for budgets, commitments, vendors, contracts, third-party licenses, internally developed IP assets, physical/digital inventory and renewal dates; includes JSON backup/restore.
- Explicit owner-approval gate for spending; no procurement, orders, subscriptions, payment, contract signature, external API or automatic renewal. The IP registry is an internal evidence index, not proof of legal ownership.
- Added `npm run test:operations-asset-control-desk` and a cross-platform CI step. Branch-only pending review.


## Security & Continuity Desk (22/12/2026)
- Registro locale per accessi/ruoli, incidenti, backup e prove di ripristino, decisioni e approvazioni: ecosystem/security-continuity-desk.html.
- Contratto dati: ecosystem/security-continuity-contract.json; manuale: docs/CASHUP-SECURITY-PRIVACY-CONTINUITY-2026-12-22.md.
- Import JSON versionato, limite 2 MiB, deduplicazione per ID e nessuna sovrascrittura dei record esistenti. Non archivia segreti e non applica permessi tecnici.
- Test: npm run test:security-continuity-desk. Branch-only; nessun controllo IAM, backup engine, security scanner o deploy produzione è stato attivato.


## International Compliance Readiness (22/12/2026)
- Registro preliminare per GDPR, DSA, consumer/e-commerce, accessibilità, AI Act, pubblicità/tracking, pagamenti, minori, giochi/premi, IP, country entry e app store.
- Dataset: ecosystem/international-compliance-readiness.json; vista locale: ecosystem/international-compliance-desk.html; manuale: docs/CASHUP-INTERNATIONAL-COMPLIANCE-READINESS-2026-12-22.md.
- Tutti i gate iniziano come not-assessed. Non è consulenza legale, certificazione o implementazione tecnica; serve verifica professionale per mercato e funzione.
- Test: npm run test:international-compliance-readiness. Branch-only.


## Notice & Appeals Desk (22/12/2026)
- Prototipo locale per segnalazioni di contenuti/beni/servizi potenzialmente illegali, motivazioni di moderazione, reclami e riesame umano.
- UI: ecosystem/notice-appeals-desk.html; contratto: ecosystem/notice-appeals-contract.json; playbook: docs/CASHUP-NOTICE-ACTION-APPEALS-WORKFLOW-2026-12-22.md.
- Import/export JSON versionato, limite 2 MiB, deduplicazione per ID e nessuna sovrascrittura dei record esistenti. Non raccogliere prove sensibili o dati personali nel prototipo.
- Test: npm run test:notice-appeals-desk. Non è un canale pubblico DSA, non invia notifiche e non esegue moderazione. Applicabilità e obblighi da verificare professionalmente per servizio e ruolo.


## Anti-Frode & Reward Protection (22/12/2026)
- Policy versionata: `security/reward-risk-policy.json`; motore dimostrativo deterministico: `security/reward-risk-engine.js`.
- Desk locale per simulazione segnali, registrazione casi e checklist dei gate di rilascio: `ecosystem/anti-fraud-reward-protection-desk.html`.
- Playbook tecnico: `docs/CASHUP-ANTI-FRAUD-REWARD-PROTECTION-2026-12-22.md`.
- Test: `npm run test:anti-fraud-reward-protection`.
- Non collegato a backend, sensori, Play Integrity, wallet o pagamenti. Nessun blocco account o payout automatico; premi sospesi finché non passano test fisici, verifiche server-side e funding/ledger gate.

### CASHUP Competition Network
- Shared cross-game competition specification: `games/competition-network-policy.json`.
- Supports solo, duo, squads, teams, clubs, open communities, cooperative crews, relays, asynchronous challenges, live matches, creator events and spectators; players may enroll in multiple events subject to schedule and fairness rules.
- Defines event formats, competition layers, separate skill ratings, cross-platform fairness conditions, accessibility, anti-cheat, appeals and no-pay-to-win safeguards.
- This is a specification only: live matchmaking, tournament operations, prizes, sponsors and payments are not activated. Validate with `npm run test:competition-network`.

### Expanded racing disciplines (22 December 2026)
- The Machines & Mobility catalogue now includes 49 additional original racing concepts across the divisions, including rally on multiple surfaces, rally raid, rallycross, hillclimb, historic rally, American oval/stock-car, short-track, dirt-track, sprint-car, flat-track, supercross, monster-truck, tractor-pull, offshore, hydroplane, air racing, drone racing and other cross-sector trials.
- Drag racing explicitly covers 1/8 mile, 1/4 mile, 1/2 mile, 1 mile and multi-distance championships.
- All additions are concept backlog only (`not-implemented`), not playable titles. Internal CASHUP IP, rights clearance, safety/fairness and release gates remain mandatory.

### NASCAR, Electric Mobility, Dakar and Electronics & Technology
- Historical approved motorsport roadmap preserved: CASHUP MOTOR, MOTOR CLASSIC, RALLY, 4X4, ELECTRIC, DAKAR and NASCAR. Current catalogue adds 24 motorsport concepts, including NASCAR-style stock-car ovals, superspeedways, short tracks, road courses, truck/development-style series, qualifying, pit crews and team ownership; CASHUP ELECTRIC EV racing/engineering; and CASHUP DAKAR rally-raid concepts for cars, bikes, quads, trucks and UTVs.
- Dedicated electronics and technology concept index: `games/electronics-technology-catalog.json`, 16 areas and 64 concepts covering consumer devices, computers, smartphones, components, audio/video, gaming hardware, smart home/IoT, wearables, repair/refurbishment, circuits, robotics, networking, power electronics, drones/sensors and digital manufacturing.
- These are approved product directions and concept backlogs, not finished games or hardware. Official NASCAR branding/assets require rights clearance; no external development spend or licensing has been authorized.


### CASHUP Electric Motors & Powertrain World
- Added a permanent cross-sector index of **24 application domains and 120 original concept directions**: passenger/commercial EVs, electric motorsport, motorcycles, micromobility, off-road, marine, rail, aviation, rotorcraft, drones, agriculture, construction, mining, industrial drives, robotics, warehousing, appliances, building systems, tools, underwater, space, charging/batteries and motor circularity.
- Catalogue: `games/electric-motors-mobility-catalog.json`; validation: `npm run test:electric-motors`. Integrated coverage in the universal Competition Network and Machines & Mobility documentation.
- All entries remain unimplemented concept backlog, not playable games or physical products. No provider, external developer, paid licence, sponsor, inventory or contract has been activated.


### CASHUP Universal Customization, Calibration & Test System
- Founder-approved cross-ecosystem rule: every suitable product, game and sector gets meaningful customization, calibration/tuning, diagnostics, preview, simulation/testing, comparison, version history and rollback.
- Users can personalize vehicles, machines, electronics, homes/spaces, products, avatars, media, workflows and creations; save and share builds under their own permissions.
- Policy and sector profiles: `games/universal-customization-calibration-policy.json`. Integrated by reference into Machines & Mobility, Electronics & Technology, Electric Motors & Powertrain and Competition Network.
- Creative sandbox freedom is separated from ranked fairness; no pay-to-win. Real-world hazardous changes require qualified professionals, safety review and local compliance. Specification only; no universal live configurator has been launched.


### User builds in every competition
- Any saved user configuration can be submitted to any CASHUP competition. Every compatible format should offer an Open Custom / Unrestricted class; performance or regulated classes use transparent published rules.
- If a class requires a compliant setup, CASHUP creates a separate derived version and preserves the original build and history. Cross-game portability uses compatibility checks and conversion rather than silently deleting modifications.
- This preserves broad creative freedom while keeping fair classes, anti-cheat, simulation safety and real-world legal/event regulations intact.


### CASHUP Flexible Free, Paid, Advertising & Affiliate Model
- Policy: `games/flexible-monetization-policy.json`.
- CASHUP intentionally combines free core access, optional paid products/services, ad-supported experiences, disclosed affiliate commerce and partner-funded B2B offers. The model is selected feature by feature rather than forcing one model on the whole ecosystem.
- Free participation and practice remain available wherever practical; premium upgrades must add clear value. No pay-to-win, hidden charges or deceptive advertising.
- Ads and sponsored content are labelled; rewarded ads are voluntary. Affiliate links are disclosed and merchants handle fulfilment unless a separate approved agreement says otherwise. Cashback/rewards must be partner-funded or otherwise explicitly funded and approved.
- Paid competition access is only a possible future option after jurisdiction-specific legal review, transparent terms/refunds, age controls and anti-fraud gates.
- Specification only: no payment processor, subscription, ad network, affiliate tracking, campaign, partner contract, cashback or paid entry is activated. No spend or commitment is authorized.


## CASHUP Division-Level Monetization Map
- Complete division-by-division commercial classification: `ecosystem/division-monetization-map.json`.
- Covers 26 divisions with explicit free, paid, advertising, affiliate and partner-funded opportunities, plus sector-specific guardrails.
- The map is linked from `games/flexible-monetization-policy.json`; every feature must receive a feature-level access classification before release.
- Validation: `npm run test:division-monetization-map`, included in the cross-platform workflow.
- Design only: no billing, ad serving, affiliate tracking, partner campaign, cashback or paid service is activated. All commercial launches remain subject to compliance, unit economics and explicit founder approval.


## CASHUP Monetization Control Center
- Added a local owner-facing workspace at `ecosystem/monetization-control-center.html` for feature-level classification across the 26 divisions.
- Records free, paid, advertising, affiliate and partner/B2B models, user value, cost assumptions, KPIs, currency metadata and release gates.
- Includes local search/filter, planning states, JSON backup/restore (2 MiB limit, append-only duplicate-safe import) and CSV export.
- Registered in `ecosystem/modules.json` and linked from the ecosystem hub.
- Documentation: `docs/CASHUP-MONETIZATION-CONTROL-CENTER.md`; validation: `npm run test:monetization-control-center`, added to cross-platform CI.
- Local prototype only: no cloud sync, billing, ad serving, affiliate tracking, partner API, payment, contract, spend or production deployment.


## CASHUP Revenue & Settlement Reconciliation
- Added `ecosystem/revenue-settlement-reconciliation.html`, a read-only consolidated view of affiliate, publisher and sponsored-campaign local registers.
- Separates declared publisher amounts, affiliate commission statuses, and campaign budgets/spend; currencies are never combined.
- Reads existing same-origin localStorage records without changing them; supports a JSON snapshot export.
- Registered in `ecosystem/modules.json`, linked from the ecosystem hub and checked by `npm run test:revenue-reconciliation` in cross-platform CI.
- Not bank/accounting reconciliation: no proof of receipt, payout, ad delivery, invoicing, tax or FX. No provider, payment, campaign or tracking integration is active.


## CASHUP Pricing & Unit Economics
- Added `ecosystem/pricing-unit-economics.html` for local pricing scenarios, contribution margin, target-margin price, break-even units, volume sensitivity and profit-allocation planning.
- Includes manually entered variable costs, fixed costs, payment and affiliate fees, expected reversals and an illustrative VAT-inclusive price treatment.
- Includes local scenario save/import/export (JSON/CSV) and applies the founder's 30/25/20/15/10 allocation only to a separately entered distributable-profit amount.
- Linked from the ecosystem hub and Monetization Control Center; registered in `ecosystem/modules.json`.
- Regression checks: `npm run test:pricing-unit-economics`. This remains a simulator: no published prices, invoices, tax computation, payment or provider integrations.


## CASHUP Financial Operations Readiness
- Documented the existing financial ledger foundation, checkout/returns/seller-settlement SQL workflows, current non-production status and the 12 gates required before real-money activation.
- Clarifies that an unpaid order, payment intent, approved commission, calculated seller settlement or refund request is not proof of received or paid funds.
- No provider, production credentials, payout account, production migration or deployment is activated by this work.
- See `docs/CASHUP-FINANCIAL-OPERATIONS-READINESS.md` and the disposable PostgreSQL tests referenced there.


### Financial & Commerce Reconciliation
- Read-only workspace: `/ecosystem/financial-commerce-reconciliation.html`; it visualizes the contract and its blocking gaps without querying Supabase.
- Added a branch-only reconciliation contract across financial orders, payment intents, provider events, internal journals, partner funding, marketplace refunds and seller settlements.
- It explicitly distinguishes order creation, payment success, posted ledger entries, partner funds received, refunds completed, seller settlement calculations and independently evidenced bank/provider payouts.
- It records blocking data-linkage gaps: provider events are not yet deterministically linked to payment intents/orders, journals use generic source identifiers, refund provider events are not linked, and no verified bank-statement/payout evidence register exists.
- The local affiliate, publisher and sponsored-campaign registers remain declarations, not proof of receipt or delivery. Currency totals remain separate.
- Validate the contract with `npm run test:financial-commerce-reconciliation`. This is a repository/static contract test, not a PostgreSQL integration test.
- No production migration, provider, credentials, payments, refunds, payouts, bank connection, merge or deployment was activated.


## CASHUP Capital Protection & Self-Funding
- Added `governance/capital-protection-policy.json` and `docs/CASHUP-CAPITAL-PROTECTION-SELF-FUNDING-PLAN.md`.
- Default authorization ceiling for new and recurring project spend is €0 until a specific expense and limit are explicitly approved; this does not imply existing services are free.
- No project debt, personal guarantees, unapproved recurring commitments, paid acquisition before measured unit economics, or cash rewards without verified funding.
- Every product must pass cost, buyer-demand, contribution-margin, security/compliance and founder-release gates before production.
- Tracks €100, €500, €1,000, €2,500 and €5,000 cumulative verified-cash milestones; these are not forecasts or guarantees.
- Regression check: `npm run test:capital-protection-policy`, added to cross-platform CI.
- Policy/test/docs are branch-only. No production, billing, provider, payment, contract, spend or deployment changes were made.

## Matrice completa costi, ricavi e finanziamento (22/12/2026)
- Registro strutturato di 32 divisioni: `ecosystem/cost-funding-matrix.json`; documento operativo: `docs/CASHUP-COST-FUNDING-MATRIX-2026-12-22.md`.
- La matrice preserva integralmente lo scope approvato. Separa costi una tantum, ricorrenti, variabili, professionali e tempo interno; distingue stato tecnico attuale, costi non quotati, ricavi ipotetici e percorsi di autofinanziamento.
- I costi dei servizi esistenti non sono dichiarati gratuiti: vanno verificati tramite account e fatture. Non vengono inventati preventivi o ricavi.
- Nuove spese e spese ricorrenti restano non autorizzate (massimale €0) fino a un'approvazione specifica; nessun debito, garanzia personale o sviluppo giochi esternalizzato a pagamento.
- Test: `npm run test:cost-funding-matrix`, aggiunto al workflow cross-platform CI.
- Aggiornamento branch-only: nessun merge, deploy, cambio Supabase, provider, campagna, contratto o pagamento.

## Registro servizi e audit costi ricorrenti (22/12/2026)
- Registro: `governance/service-cost-register.json`; procedura: `docs/CASHUP-SERVICE-COST-AND-BILLING-AUDIT-2026-12-22.md`.
- Raccoglie riferimenti pubblici ufficiali per Cloudflare, Supabase, GitHub, Expo/EAS, Google Play Console e Apple Developer, oltre a dominio/email e API esterne.
- Distingue tariffe pubbliche e stato reale dell'account: nessuna fattura o sottoscrizione viene dedotta dai prezzi pubblici. I piani e i consumi effettivi richiedono verifica nelle dashboard del titolare.
- Nessuna iscrizione, upgrade, cancellazione, pagamento o cambio billing è stato effettuato. Nuove spese e rinnovi non autorizzati restano a 0 EUR.
- Test: `npm run test:service-cost-register`, aggiunto al workflow CI.


## High-Value Partnership Acquisition (22/12/2026)
- Piano di acquisizione per accordi diretti e marketplace internazionali: `docs/CASHUP-HIGH-VALUE-PARTNERSHIP-ACQUISITION-PLAN-2026-12-22.md`.
- Registro strutturato di impact.com, Awin e CJ, modelli di compenso, scenari aritmetici non previsionali, gate e regole di sicurezza: `ecosystem/high-value-partner-acquisition-register-2026-12-22.json`.
- Obiettivo: negoziare sponsorship prepagate, minimi garantiti contrattuali, commissioni validate, revenue share ricorrenti e accordi ibridi di alto valore; nessun ricavo è garantito senza contratto e incasso.
- Integra i registri esistenti di 12 prospect sponsor, 14 programmi affiliate e gli strumenti commerciali già presenti; non duplica i desk esistenti.
- Nessun contatto, candidatura, proposta, contratto, spesa, tracking, campagna o pagamento è stato attivato. Nuova spesa autorizzata: 0 EUR.


## Partner Acquisition Execution Pack (22/12/2026)
- Procedura per qualificare prospect, negoziare fee anticipate/minimi garantiti/commissioni ricorrenti e controllare i rischi: `docs/CASHUP-PARTNER-ACQUISITION-EXECUTION-PACK-2026-12-22.md`.
- Scorecard da 100 punti, hard-stop, stati pipeline, approvazioni del fondatore e limiti di spesa: `ecosystem/partner-acquisition-execution-controls-2026-12-22.json`.
- Include modelli di primo contatto in italiano e inglese e domande di negoziazione; sono bozze interne, non inviate.
- Nessun contatto, candidatura, proposta, contratto, campagna o pagamento è stato avviato; spesa nuova e ricorrente autorizzata: 0 EUR.


## Nuova espansione partner: pagamenti, AI cloud, energia/EV e distribuzione giochi (22/12/2026)
- Dossier operativo: `docs/CASHUP-BANKING-AI-ENERGY-GAME-DISTRIBUTION-PARTNER-EXPANSION-2026-12-22.md`.
- Registro JSON di 11 nuovi candidati: `ecosystem/banking-ai-cloud-ev-energy-game-distribution-partner-expansion-2026-12-22.json`.
- Include Wallester, Payoneer, Xe, UQPay, Nebius, ChargePoint, ABB E-mobility, Unified Energy Group, Epic Games Store, QooApp e Plug Me In; separa referral, revenue share, distribuzione e canali EV con requisiti geografici/tecnici.
- I termini pubblici non sono minimi garantiti né ricavi CASHUP. Nessun contatto, candidatura, proposta, contratto, integrazione, spesa o incasso avviato; spesa autorizzata: 0 EUR.


## Nuova espansione partner Italia/UE: fintech, SaaS e distribuzione web games (22/12/2026)
- Dossier: `docs/CASHUP-ITALY-EU-FINTECH-SAAS-WEB-GAME-PARTNER-EXPANSION-2026-12-22.md`.
- Registro JSON con 13 candidati: `ecosystem/italy-eu-fintech-saas-web-game-partner-expansion-2026-12-22.json`.
- Include programmi B2B/fintech (Raisin Italia, wamo, Narvi, Genome, Qonto, Finom, MONEI), SaaS/cloud (BusinessinCloud, Propuls, UpCloud) e distribuzione giochi web (Poki, CrazyGames, Spielcade).
- Evidenziati i vincoli di promozione finanziaria, soglie/attribuzione, esclusiva web Poki, SDK CrazyGames e due diligence rafforzata per Spielcade.
- Ricerca soltanto: 0 contatti, 0 candidature, 0 proposte, 0 contratti, 0 incassi e 0 EUR di spesa autorizzata. Nessuna integrazione o distribuzione è attiva.


## Distribuzione Android tramite store OEM (22/12/2026)
- Dossier: `docs/CASHUP-ANDROID-OEM-STORE-DISTRIBUTION-EXPANSION-2026-12-22.md`.
- Registro: `ecosystem/android-oem-store-distribution-partner-expansion-2026-12-22.json`.
- Aggiunti Samsung Galaxy Store (80% net sales e 85% subscription, secondo condizioni pubblicate), Huawei AppGallery (commissioni per categoria e condizioni territoriali) e Xiaomi GetApps (accordo pubblicato 70% transazioni generali / 80% subscription, da riconfermare per regione).
- Sono canali di distribuzione e monetizzazione, non sponsor né anticipi. Nessun account, invio, SDK, pubblicazione o spesa attivati.


## Nuova espansione partner gaming, pagamenti e commerce (22/12/2026)
- Dossier: `docs/CASHUP-GAMING-PAYMENTS-COMMERCE-PARTNER-EXPANSION-2026-12-22.md`.
- Registro JSON: `ecosystem/gaming-payments-commerce-partner-expansion-2026-12-22.json`.
- Dieci prospect distinti: GameDistribution/Azerion, xMoney, Razer, Next Level Racing, GPBox, Whop Partners, PayDo, Verifo, Swapin e Unigox.
- Separati distribuzione giochi HTML5, affiliate hardware gaming/motorsport e referral merchant/pagamenti; incluse condizioni pubbliche, requisiti, rischi e priorità.
- Ricerca soltanto: 0 contatti, 0 candidature, 0 proposte, 0 contratti, 0 incassi e €0 di nuova spesa autorizzata. Nessun SDK o servizio è stato integrato.


## Nuova espansione partner giochi, AI SaaS e cybersecurity (22/12/2026)
- Dossier: `docs/CASHUP-GAME-AI-CYBERSECURITY-PARTNER-EXPANSION-2026-12-22.md`.
- Registro: `ecosystem/game-ai-cybersecurity-partner-expansion-2026-12-22.json`.
- 13 prospect nuovi: Tencent WeGame, Entity Games, CyberHoot, Serviceform, Check Point, Pro CISO, Fonio, Wiply, HoloLogix AI, Spiky, The Security Company, UESE e DSecured.
- Separati canali di distribuzione giochi, referral/reseller AI SaaS e cybersecurity; annotati requisiti, commissioni pubbliche, limiti e priorità. Duplicati già presenti (Nebius, Fortra, UpCloud, Epic Games Store) esclusi.
- Ricerca soltanto: 0 contatti, 0 candidature, 0 proposte, 0 contratti, 0 incassi e €0 di nuova spesa autorizzata. Nessun account o SDK attivato.

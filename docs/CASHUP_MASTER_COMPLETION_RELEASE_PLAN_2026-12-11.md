# CASHUP Master Completion Plan — Product, Release and Operations
Date: 2026-12-11
Status: master execution checklist based on the latest known project status. This document does not claim that unchecked work is complete.

## Workstreams to finish together
A. Product and UX
- Reconcile the full historical feature inventory before cutting scope. Preserve the ecosystem vision: Steps, rewards/levels, missions, games/Arcade, social/friends/teams, wallet, referrals, events, mystery box, calendar, Hall of Fame, nearby stores, Market, Luxury, Live, Deals, Seller, Motor, Fishing, Kids, Sports, Sim, Creator, Media, Travel, Food, Home, Auto, Jobs, AI/Brain/Labs/Studio/Translate/Agents, marketplace and auctions.
- Separate launch-ready core from roadmap modules; do not ship empty/demo screens as if fully operational.
- Verify navigation, onboarding, profile, accessibility, responsive layouts, error/empty/loading states and localization.
- Keep international architecture, but enable each market only after translations, payments, legal requirements and partner supply are ready.

B. Steps and rewards integrity
- Current known defect: Health Connect linked but arm movement was counted as steps (15-step example).
- Do not award points or value for step data until source/device validation and anti-fraud checks are implemented and tested.
- Validate Health Connect and Apple Health/HealthKit on real devices, handle duplicate sources, daily boundaries, time zones, manual edits and resets.
- Document step eligibility, caps, anomaly detection and dispute handling.

C. Wallet and payments
- Wallet is currently demo; do not represent balances as withdrawable cash.
- Select a compliant payment provider only after fees, countries, KYC/AML, payout, refunds, chargebacks and settlement are reviewed.
- Implement server-side ledger, idempotency, reconciliation, audit trails, transaction states and user disclosures before real-money use.

D. Games and competition
- Current known risk: game progress accepts client-supplied scores/best/plays; ownership RLS does not prove score authenticity.
- Do not offer cash-prize competitions until server-authoritative validation, anti-cheat, abuse controls, rules, eligibility and dispute process are tested.
- Validate matchmaking, invites, groups, voice chat, moderation, child-safety and age gates before enabling social features.

E. Ads, affiliate and sponsor operations
- Ad reward verifier currently has no configured provider secret and returns 503; do not activate rewarded ads until provider integration, signatures, replay/duplicate prevention, rate limits and monitoring are tested.
- No cashback/rewards paid from CASHUP without verified external funding.
- Build sponsor campaign objects with inventory, pricing, approval, disclosure, tracking, invoicing and reporting.
- Affiliate links need correct attribution, country availability, terms and refund/reversal handling.
- Build a partner inbound page and outbound CRM/pipeline; no invented audience claims.

F. Security, privacy and reliability
- Complete dependency lockfile and reproducible npm ci build; pin and audit dependencies.
- Review RLS, RPC permissions, SECURITY DEFINER functions, service-role boundaries and exposed endpoints.
- Review the known daily-steps table self-insert/update issue and SECURITY DEFINER warnings; do not blindly revoke grants without tracing dependencies.
- Configure leaked-password protection and review MFA/recovery, secrets, logging and incident response.
- Complete privacy notice, consent, data retention/deletion, children's privacy and regional requirements.
- Perform independent security review and load/error testing before broad release.

G. Internationalization and market readiness
- Code reportedly contains 41 language/currency entries but UI translation is incomplete and live FX is absent.
- Verify every screen, notification, email, legal text and store listing in supported languages.
- Use authoritative exchange-rate source with timestamp and clear currency rounding; do not treat display FX as payment settlement.
- Add per-market feature flags and country availability rules.
- China is a separate market-entry project with local distribution, data, licensing, payments and partner requirements.

H. Release and distribution
- Website: https://cashup-859.pages.dev/
- TWA package previously recorded: dev.pages.cashup_859.twa.
- Latest known Android release build and emulator smoke test passed in workflow run 48801920141; web/PWA and shared source/security jobs passed.
- iOS Simulator job was still queued at last check; iOS release is not confirmed.
- User previously reported latest installed APK opens correctly but two CASHUP icons exist. Confirm package identity, version, signing and clean install/upgrade path.
- Test real Android devices, iOS device, browser/PWA, offline/poor network, push notifications, app links and store submission requirements.
- Do not announce a complete multi-platform release until iOS, Android, web, store assets, privacy disclosures and real-device QA are verified.

## Release gates — all must pass for relevant feature
1. Functional QA: no blocker/high-severity defect.
2. Security/privacy: permissions, secrets, RLS, data processing and deletion verified.
3. Integrity: server-side validation and anti-abuse controls for anything tied to value or ranking.
4. Commercial: provider/partner approval, written terms, payout and fees confirmed.
5. Legal: country-specific terms, age/consumer disclosures and regulatory review.
6. Operations: monitoring, support, incident handling, backups and rollback.
7. Release: reproducible build, signed artifacts, versioning and real-device smoke tests.

## Definition of done
A feature is complete only when implemented in production code, tested, secured, documented, monitored and enabled for the relevant market. A plan, document, open PR, successful CI job or partner inquiry alone is not completion.

## Execution order
1. Recheck current branch, PRs and CI; close/merge only after review and passing required checks.
2. Fix release reproducibility and iOS build; verify Android app identity and real-device behavior.
3. Resolve steps integrity and disable step rewards until safe.
4. Harden wallet/game/ads flows and keep demo-only features clearly labelled.
5. Complete localization, privacy/legal and operational readiness.
6. Launch a measured pilot in eligible markets with verified partners and monetization.
7. Expand market by market; retain the full roadmap and auctions/marketplace as planned modules.

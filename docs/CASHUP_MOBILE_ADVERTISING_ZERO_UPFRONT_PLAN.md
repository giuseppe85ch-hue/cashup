# CASHUP — Mobile advertising integration plan

Date: 2026-12-09
Status: proposed; no ad account, SDK, live inventory, or revenue is active.

## Objective
Add a compliant, measurable advertising layer to CASHUP Android and iOS, prioritizing providers with no publisher subscription or setup fee and payment to CASHUP for valid ad delivery. "Free SDK" does not mean guaranteed approval, free compliance work, zero operating cost, or guaranteed revenue.

## Candidate networks

### Google AdMob
- Google states that AdMob use is free and publishers can earn from valid clicks, impressions and other ad interactions: https://support.google.com/admob/answer/7356092
- Before serving ads: create and verify the publisher account, add payment details, register the app, complete app readiness review, create ad units and integrate/test the Google Mobile Ads SDK. Official setup: https://support.google.com/admob/answer/15948559
- New apps must pass readiness review before fully serving ads: https://support.google.com/admob/answer/9989980
- Treat AdMob as the initial general-app candidate, subject to app/store eligibility, identity/payment verification, consent and policy review.

### Unity Ads / Unity LevelPlay
- Unity documents publisher account setup, SDK/mediation configuration, privacy consent, app-ads.txt, placements, payment setup and real-device testing: https://docs.unity.com/en-us/monetization/getting-started/process-overview
- Unity describes rewarded ads and impression economics; revenue depends on actual player activity, format, geography and advertiser demand: https://docs.unity.com/en-us/monetization/getting-started/monetization-strategy
- Evaluate Unity Ads for CASHUP Arcade and games, not as an assumed drop-in replacement for AdMob. Confirm current SDK support for the actual Expo / React Native architecture before selecting an adapter.
- Compare direct Unity Ads with Unity LevelPlay mediation. Unity currently recommends LevelPlay/bidding rather than relying solely on legacy direct integration for best performance; verify current compatibility and fees before choosing.
- Payment profile and payout conditions must be checked before activation: https://docs.unity.com/en-us/monetization/payments/intro-to-monetization-payments

## Placement strategy
- Banner/native: only in suitable browse or content screens; never obscure controls.
- Interstitial: only at natural transitions, with strict frequency caps and no interruption of critical flows.
- Rewarded video: optional and user-initiated, with a clearly disclosed, permitted in-app virtual benefit only after verified completion.
- Sponsored placements: separately contracted and labeled; do not disguise them as organic recommendations.
- No forced clicks, self-clicks, fake impressions, refresh abuse, misleading buttons, or ads placed where accidental taps are likely.

## Critical CASHUP reward separation
- Do not pay cash, gift cards, transferable value, cashback, or cash-convertible points for viewing/clicking ads unless the specific provider's written rules explicitly permit that exact incentive. AdMob rewarded-ad policy generally requires rewards to be non-monetary and non-transferable.
- Never count a client-side callback or screenshot as proof of a paid impression. Use provider-supported server-side verification/signatures where available, idempotency, fraud checks and reconciliation.
- Keep ad-derived virtual game benefits separate from the euro wallet, cashback liability and any future cash prize system.
- Never promise users a reward until the provider event is verified and the applicable rules permit it.

## Privacy and legal gates (Italy / EEA and other regions)
- Before initializing ad SDKs or requesting personalized ads, implement a compliant consent-management flow and honor consent/withdrawal signals. Do not assume the same consent behavior applies in every country.
- Minimize data, document SDK data flows, update privacy notice and retention/deletion procedures, and assess child-directed/Kids areas separately. Do not serve personalized ads to children or use child data without the required safeguards.
- Provide age-appropriate ad controls, content rating/blocking and a way to report unsuitable ads.
- Confirm app-store policies, app-ads.txt requirements, vendor terms, tax/payment details and any required business identity before live monetization.

## Revenue and cost controls
For each network, record: publisher fee (target zero), SDK/adapter costs, mediation revenue share or fees if any, minimum payout, payment schedule, supported countries, fill rate, eCPM, invalid-traffic deductions, tax documentation and account suspension rules.
Measure net receipts, not gross dashboard estimates. Compare revenue per active user and per session by country and placement. Do not add a network if its incremental net yield is negative or its SDK materially harms stability/privacy.
No paid mediation plan, traffic purchase, subscription or external integration service without explicit founder approval.

## Cross-platform architecture
- One server-controlled placement catalogue and policy configuration for web, Android and iOS.
- Native SDK adapters only on supported mobile platforms; web advertising uses a separate approved web provider and must not pretend to be an in-app SDK.
- Provider app IDs and public placement IDs may be configured per platform; private secrets and server-side verification keys stay server-side.
- Start in test mode with official test ad units. Never click live ads during testing.
- Remote kill switch, frequency caps, country/age eligibility, consent state, provider status and placement-level reporting.
- Record impressions/revenue from provider reports or verified callbacks; reconcile discrepancies and invalid traffic.

## Implementation gates
1. Confirm the final app bundle IDs, store status and platform support.
2. Complete privacy notice, consent management, Kids safeguards and app-ads.txt if required.
3. Confirm account eligibility and payout identity/details with each provider.
4. Choose one first integration after checking current Expo / React Native SDK compatibility; do not install multiple overlapping mediation SDKs blindly.
5. Integrate test mode and test devices; verify no production ad traffic or accidental clicks.
6. Run Android and iOS physical-device tests, accessibility checks, frequency caps and kill switch.
7. Only then request provider review / enable live ads.
8. Monitor fill, eCPM, invalid traffic, user retention and net revenue; keep the channel disabled if compliance or stability fails.

## Current truth
CASHUP has no confirmed AdMob or Unity Ads publisher approval, no live ad SDK, no live ads and no ad revenue. This document is a technical and commercial plan only. No account creation, acceptance of terms, SDK installation, spending or production activation is authorized by this document.

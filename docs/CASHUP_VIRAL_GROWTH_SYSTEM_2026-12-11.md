# CASHUP VIRAL GROWTH SYSTEM

Date: 2026-12-11
Status: proposal for product implementation; no incentives, payments, partner contracts or campaigns activated.

## North-star principle

Make CASHUP worth recommending because it solves a real problem. Every invitation should offer a clear benefit to both people, be easy to understand, and never require spam, contact scraping, forced sharing or misleading earning claims.

## 1. The shareable-value engine

1. **Share any useful result:** share a public deal, shopping list, recipe, itinerary, event, learning card, game challenge, local guide or creator page.
2. **Personalized invite page:** every shared link opens a fast web preview with the exact content, language, inviter attribution (with consent) and a clear install/open action.
3. **One-tap continuation:** after installation, restore the shared public item and guide the new user to a first useful action.
4. **Invite after success:** ask for an invite only after the user saves, completes, books, learns, plays or benefits from something meaningful.
5. **No forced contacts:** share-sheet and copy-link only; never upload address books or auto-message contacts.

## 2. Referral rewards that are attractive and sustainable

- **Two-sided welcome benefit:** inviter and invited friend can receive a clearly described benefit after the friend completes a genuine qualifying action. Prefer partner-funded discounts, shipping benefits, trial access or non-transferable in-app perks.
- **Partner-funded reward pool:** merchant sets a campaign budget, per-user cap, qualifying action, expiry and redemption terms before activation. Stop automatically when budget is exhausted.
- **CASHUP-funded cash is off by default:** no cash, gift cards, transferable value or withdrawal promise without explicit founder approval, legal review and reserved verified funding.
- **No recruitment-only rewards:** the qualifying event must deliver actual value (e.g. approved purchase after return window, completed paid service, or verified first transaction).
- **Transparent status tracker:** invited, installed, qualified, pending return window, approved, rejected with reason, expired. Never imply a reward is guaranteed while pending.
- **Fair caps:** per-account, device, payment instrument and campaign limits; anti-self-referral and household abuse rules must be disclosed proportionately.
- **Reward choice:** when partner budget allows, let the recipient choose from a small set of partner benefits rather than a generic coupon.
- **No multi-level commissions:** reward only the direct inviter; no downline, pyramid or chain recruitment.

## 3. Viral loops users actually enjoy

### A. Shared challenges
- Invite one or more friends to a 3-day, 7-day or weekend challenge.
- Examples: explore a city, learn ten words, complete a puzzle streak, cook a recipe, visit a participating local business or reach a team movement goal.
- Use friendly team progress, milestones and shareable completion cards.
- Any prize must be separately funded by a named sponsor, with published eligibility, geography, dates and rules.

### B. Team spaces and clubs
- Create private groups for family, friends, classmates, sports teams or hobbies.
- Shared calendars, lists, challenges, event planning and group collections make the app useful even when no reward is active.
- Invite links should support admin controls, join approval, blocking, reporting and easy exit.

### C. Collections and identity
- Curated public collections: best local walks, budget meals, travel plans, learning paths, game playlists and seasonal deals.
- Users can publish a profile or collection only by explicit choice; private activity remains private by default.
- Earn non-transferable badges for useful participation, not for spamming invitations.

### D. Creator and community distribution
- Give creators, clubs and local businesses trackable public pages and QR codes.
- Attribute qualified traffic and approved sales; show partners their campaign performance.
- Reward creators only under clear direct agreements and verified attribution; disclose sponsorship.

### E. Time-bound moments without manipulation
- Weekly community themes, seasonal guides, local discovery weekends and sponsor-backed events.
- Countdown timers only when a real deadline exists; no fake scarcity, fake stock or reset countdowns.
- User-configurable reminders, quiet hours and frequency limits.

## 4. Share formats built for conversion

- Rich previews with title, image, short benefit, source and clear destination.
- Localized invite copy that explains what the recipient can do immediately.
- QR codes for shops, events, creators and printed materials.
- Web fallback for people who do not have the app.
- Deep links with safe routing, attribution expiry and privacy-respecting analytics.
- Share cards for achievements and collections that reveal no sensitive location, health, purchase or personal data.
- A public directory of useful collections and guides that can be discovered through search engines.

## 5. Referral UX and onboarding

1. New user opens a shared link and sees the actual item before being asked to install.
2. Explain one concrete reason CASHUP is useful, not a long list of every planned feature.
3. Let the user continue to the item after sign-up; ask only essential onboarding questions.
4. Show a short first-use checklist based on the shared intent.
5. Ask for notification permission only after the user understands the benefit; never block core use.
6. Show invite progress and reward terms in plain language.
7. Offer referral sharing again only at natural success moments, with dismissal remembered.

## 6. Trust, anti-abuse and privacy

- Server-side referral attribution and qualification; never trust client-side reward claims.
- Unique idempotency keys, immutable ledger references, audit trail and reversal support.
- Detect self-referrals, duplicate devices, emulator farms, scripted signups, disposable accounts, repeated payment methods and abnormal conversion clusters using proportionate signals.
- Manual review and appeal path for blocked rewards; do not silently confiscate earned benefits.
- Clear retention periods, data minimization, consent and deletion/export controls.
- Do not collect address books, precise location or health data for referral attribution.
- Separate sponsored recommendations from organic recommendations.
- Age and child-safety protections; do not target children with referral incentives.

## 7. Growth experiments and measurement

Run controlled experiments by country and acquisition channel. Change one major variable at a time.

Track:
- share rate per active user;
- link open to install and install to first-value conversion;
- invite acceptance and qualified referral rate;
- referred-user D1/D7/D30 retention compared with organic users;
- viral coefficient (qualified new users generated per active user) and time-to-invite;
- reward cost per retained user and net contribution after returns, fraud and support;
- partner-funded budget utilization and sponsor renewal;
- complaint, block, unsubscribe and fraud rates.

Do not scale an incentive merely because it increases installs. Scale only when referred users retain, use the product and produce positive contribution after all costs.

## 8. Launch sequence

**Phase 1 — low-cost foundation:** shareable public pages, deep links, QR codes, attribution, privacy-safe analytics, collections and achievement cards.

**Phase 2 — social utility:** private groups, team challenges, shared lists/calendars, referral dashboard and non-transferable status perks.

**Phase 3 — partner-funded acquisition:** two-sided offers with hard budgets, qualification rules, return windows, ledger integration and automated stop conditions.

**Phase 4 — creator/local distribution:** creator pages, business QR kits, partner analytics and measured performance agreements.

**Phase 5 — international scale:** localized referral terms, market-specific legal/tax review, fraud thresholds, support and payment/reward availability per country.

## 9. Required implementation gates

Before any live referral reward: server-side attribution, anti-self-referral controls, idempotent qualification, append-only ledger, reversal handling, privacy review, clear terms, abuse testing and sponsor budget reservation must pass.

Before public social launch: block/report/moderation, group permissions, deletion, age protections and incident response must pass.

Before international expansion: translate legal terms and support flows, review local consumer/advertising/privacy/tax rules, test local payments and validate partner availability.

## 10. Guardrails

No forced invites, no contact scraping, no spam, no fake countdowns, no fake reviews, no pyramid mechanics, no hidden conditions, no guaranteed-income language and no unapproved CASHUP-funded cash rewards. Partner-funded benefits must be funded, capped and reconciled before they are shown as available.

## 11. Definition of done

The system is live only when shared links work end-to-end across web, Android and iOS; attribution survives supported install flows; rewards are server-verified and reconciled; privacy and abuse controls pass; campaign budgets stop automatically; and analytics prove retained-user value. A roadmap entry or mockup is not an implemented referral system.
# CASHUP — PR reconciliation checkpoint (24 December 2026)

This is a non-destructive reconciliation record for the open pull requests reviewed against `integration/cashup-main-sync-2026-12-24`. It records inclusion evidence and deliberate non-adoption decisions. It does not merge or close any PR.

## Confirmed content preservation

- **PR #29 — permanent master archive:** the archive master document exists on the integration branch with the same blob SHA as the archive branch. The branch also contains the historical addenda and decision register. No archive PR closure is implied.
- **PR #27 — games catalog:** the comparison reports the catalog branch as behind the integration branch with no unique file diff returned. The catalog content is already represented in the integration branch; keep catalog concepts distinct from complete, QA-approved games.
- **PR #28 — ecosystem / commerce:** 433 of its 434 changed paths overlap with PR #32. Its remaining monetization-opportunities JSON file already exists in PR #32; parsing and comparing the full JSON objects showed 120 records and no semantic differences. PR #28 remains unmergeable and must not be merged independently.
- **PR #16 — comprehensive project audit:** `docs/CASHUP_FULL_PROJECT_AUDIT_2026-12-09.md` exists on the integration branch.
- **PR #8 — privacy data inventory:** its unique internal inventory document was missing from the integration branch and has now been preserved as `docs/PRIVACY_DATA_INVENTORY.md` (commit `bb50d5f62a99978d946d5f4240658899de8d71ff`). The document explicitly says it is internal working material, not a publishable privacy notice.

## Deliberately not copied without further review

- **PR #26 / #19 — dependency and unified release workflows:** the integration branch has newer, larger workflow files and already contains the Expo tar v8 patch script with identical blob SHA. Older workflow variants were not copied over the newer integration files.
- **PR #25 — foreground pedometer diagnostic workflow:** the old workflow is a foreground-only diagnostic, uses `npm install`, and does not validate background accuracy or rewards. The integration branch has a more extensive native service and diagnostics; no old workflow was overlaid.
- **PR #7 / #6 — iOS simulator workflow:** the older workflow uses Node 20 and `npm install`, and produces an unsigned simulator build. The current cross-platform workflow validates the iOS project and JavaScript bundle. No obsolete workflow was copied or treated as a signed iOS release.
- **PR #15 / #5 — wallet and game progress:** branch diffs touch current application files. They require a targeted functional comparison and tests before any cherry-pick or replacement.
- **PR #13 / #11 / #3 — step-source diagnostics:** changes overlap current app files and need targeted comparison against the native sensor implementation and the measured Poco M7 overcount. No old implementation was overlaid.
- **PR #10 — international launch/commercial playbook:** the unique documents and partner-page prototype have now been preserved under `docs/archive/pr10-source/` with an archival warning and README. The historical development register and partner prospect longlist are retained as source snapshots, not current facts. The old `partners.html` remains archived only; it was not placed at the site root or published. No external account, application, outreach, contract, spend or campaign was activated.

## CI after privacy inventory preservation

The new head commit is `bb50d5f62a99978d946d5f4240658899de8d71ff`. Its dependency-security workflow completed successfully. At the time of this record, Android release validation was in progress; the cross-platform workflow had active jobs and iOS validation queued. These jobs must finish successfully on this exact head before the new commit is considered CI-verified.

## Targeted follow-up: step diagnostics and player progress (24 December 2026)

- **PR #13 / #11 / #3 — step diagnostics:** direct inspection of the current integration branch confirms that Android uses the native hardware step-counter service and exposes detector/accelerometer availability, event/sample counts, raw counter delta, interval, and acceleration diagnostics. The app page exposes the corresponding diagnostic fields. iOS uses HealthKit sample queries grouped by source while the daily aggregate remains the step total; sample-source sums are diagnostic and must not be added to the aggregate. The older PR code was not overlaid because it would replace or duplicate the current Android-native path. `scripts/test-native-step-diagnostics.cjs` has now been extended to assert the iOS source-grouping and native message-routing contract as well as the existing Android checks. This is static regression coverage, not proof of physical step accuracy on the Poco M7.
- **PR #15 / #5 — game progress:** the integration branch now isolates local progress by guest/account and clears queued events on identity changes. Cloud writes use the server-authoritative `cashup_save_game_progress` RPC rather than trusting a client-side direct table upsert. PR #15's direct table restore path was not copied: its table/row assumptions and authorization contract need independent validation against the current RPC and database schema first. The wallet remains demonstrative; no real balance, cash movement, payout, or reward activation is implied. Any wallet-history UI from the source PR remains unadopted until its data source and ownership controls are verified.
- **CI status on the previously checked head `ade7c14824d7c4c5510e68b3478100ad269d0d6e`:** dependency security passed; Android native and cross-platform workflows were cancelled before jobs started. The step-diagnostics test change is now committed and should trigger the cross-platform workflow on the new head; that new run must be checked before declaring it passed.

## Safety and merge policy

PR #32 remains open and draft. No merge, production deployment, live Supabase migration, reward/payment activation, spending, partner outreach, or contract action is performed by this reconciliation. Do not close source PRs until every unique behavior and document has been confirmed preserved and tested.

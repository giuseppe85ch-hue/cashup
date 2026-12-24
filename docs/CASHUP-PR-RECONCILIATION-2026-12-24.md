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
- **PR #10 — international launch/commercial playbook:** retain as source material until its current contents are reconciled with the latest commercial controls and approval rules.

## CI after privacy inventory preservation

The new head commit is `bb50d5f62a99978d946d5f4240658899de8d71ff`. Its dependency-security workflow completed successfully. At the time of this record, Android release validation was in progress; the cross-platform workflow had active jobs and iOS validation queued. These jobs must finish successfully on this exact head before the new commit is considered CI-verified.

## Safety and merge policy

PR #32 remains open and draft. No merge, production deployment, live Supabase migration, reward/payment activation, spending, partner outreach, or contract action is performed by this reconciliation. Do not close source PRs until every unique behavior and document has been confirmed preserved and tested.

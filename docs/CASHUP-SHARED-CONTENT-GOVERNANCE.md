# CASHUP — Shared Content Governance

## Current implementation in the feature branch

### Private cloud draft import
- ecosystem/archive.html offers an explicit, one-way import from local browser drafts into the authenticated user's private cloud workspace.
- The user must sign in, run an analysis, review counts and explicitly confirm.
- Existing cloud records are never overwritten. Matching source_local_id values are classified as identical or conflicting.
- Conflicts and invalid local records are skipped and reported.
- A single confirmation imports at most 500 records in batches; the user can repeat the scan for remaining records.
- The session/account is checked again before each batch so a changed account cannot receive a preview generated for another account.
- Local records are retained; there is no automatic background sync or cloud-to-local overwrite.
- The RPC cashup_import_local_module_record runs as the authenticated caller, derives ownership from auth.uid(), inserts only draft/private records and uses (owner_user_id,module_key,source_local_id) for idempotency.

### Version history
- cashup_module_record_versions captures insert/update/delete snapshots with monotonic per-record version numbers.
- Version rows are read-only to clients and visible only to the owning account.
- Account deletion cascades remove content versions. The trigger explicitly skips snapshots for a user already being deleted.

### Moderation
- cashup-content-moderate Edge Function checks a valid JWT and the server-managed app_metadata.cashup_roles includes content_moderator claim. User-editable user_metadata is not trusted.
- The database RPC is callable only by service_role.
- The staff console is ecosystem/content-moderation.html; the moderator-only queue endpoint lists pending and published records, while the decision endpoint applies approval, rejection or pause.
- Approval is allowed only for pending content in an active sector module, and publishes as public or unlisted.
- Rejection archives the private record; pause changes a published record to private paused.
- Every decision is written to cashup_module_moderation_events with the verified moderator user ID; the content version trigger also records that actor on the resulting revision.
- Moderator claims are not configured by this change. No user is automatically granted moderator authority.

## Activation boundaries
The feature branch contains migrations and code only. The live Supabase project previously did not contain cashup_module_records; these migrations have not been applied to production. Therefore cloud import, version history and moderation are not yet live. The archive page reports missing schema/RPC errors without transferring content. Do not deploy the Edge Function or assign moderator claims until staging tests and trusted role provisioning are complete.

## Required validation
- supabase/tests/local_content_import_test.sql: account isolation, idempotency, conflict safety and anonymous denial.
- supabase/tests/content_governance_test.sql: revision capture, owner-only history, server-only moderation RPC, approval audit and account-deletion cascade.
- scripts/test-content-governance.cjs: static security and UI integration checks.
- These checks are wired into .github/workflows/cross-platform-check.yml.
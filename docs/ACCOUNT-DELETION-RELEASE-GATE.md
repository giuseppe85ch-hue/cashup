# CASHUP — account deletion release gate

Status: implementation committed to the working branch; production activation is NOT approved or completed.

## Implemented in source
- Profile UI requires an authenticated session.
- The user sees an irreversible-action warning and must type `ELIMINA`.
- The browser invokes only the `cashup-account-delete` Edge Function and reports success only after an explicit server response.
- The Edge Function validates the bearer token with Supabase Auth, checks that the requested user ID matches the authenticated user, revokes refresh-token sessions, and then deletes only that Auth user.
- The service-role key is read only from the Edge Function environment.
- Static security-contract checks cover the server handler and browser confirmation flow.

## Required before production activation
1. Review and reconcile the live database foreign keys against `20261215040000_cashup_auth_account_deletion_history.sql`. Do not assume a migration file means the live database has that schema.
2. Decide and implement retention/deletion handling for user-owned Storage objects and any other user data outside the Auth row. Do not silently leave user files behind.
3. Review privacy notice and terms for account deletion, retention exceptions, support contact, and expected completion.
4. Configure Edge Function secrets in the target Supabase project; never place the service-role key in the browser.
5. Deploy the migration and Edge Function only after explicit release approval.
6. Test with a disposable account: unauthenticated request, wrong user ID, missing confirmation, failed session revocation, successful deletion, refresh-token invalidation, and preserved audit history.
7. Verify the UI behavior on Android and desktop, then obtain explicit approval before enabling production use.

## Current limitations
- The Edge Function is present in Git but is not confirmed deployed.
- Live schema reconciliation and Storage cleanup are not complete.
- CI static tests are not a substitute for a disposable-account integration test.
- No production account has been deleted as part of this work.

## Release rule
Keep the flow unannounced as an available production capability until all required checks above pass. No database migration, function deployment, or production deletion is performed by this document.

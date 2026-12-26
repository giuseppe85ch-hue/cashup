# CASHUP — account deletion foreign-key audit
**Data:** 26 dicembre 2026  
**Project:** `fzcricigqqpzcujrenkf`  
**Method:** read-only SQL inspection of foreign keys referencing `auth.users`; no data or schema changes.

## Result
The live schema contains two public foreign keys with `NO ACTION` deletion behavior that can block Auth user deletion if matching rows exist:
- `public.affiliate_clicks.user_id` → `auth.users`
- `public.commissions.user_id` → `auth.users`

A read-only count at the time of this audit returned zero non-null user references in both tables. Therefore no existing rows in these two tables were observed to block deletion in this snapshot. This does not prove that future rows cannot be created.

Other inspected user-linked product tables, including profiles, daily steps, engagement, notification preferences, mission verifications, ad reward events, player progress and points ledger, use cascade deletion. Several BRAIN audit/approval/task references use SET NULL or other retention-oriented behavior.

## Required follow-up
1. Define the intended retention/anonymization policy for affiliate click and commission records before changing their foreign-key behavior.
2. Keep the runtime account deletion test pending until a disposable test account is used and all related data paths are checked.
3. Do not change FK actions or delete historical records automatically. No migration was applied.

## Limits
This is a schema-level read-only review plus aggregate row counts. It is not a successful runtime deletion test and does not establish that every external object, file or log is erased.

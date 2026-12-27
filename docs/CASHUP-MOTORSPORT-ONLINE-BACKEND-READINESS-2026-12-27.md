# CASHUP Motorsport World — online backend readiness audit

**Data verifica:** 27 dicembre 2026  
**Repository branch:** feature/cashup-motorsport-world-foundation-2026-12-27  
**Stato:** read-only audit + architecture plan; no database changes applied.

## 1. Live Supabase baseline (read-only)

The connected Supabase project was found and is ACTIVE_HEALTHY in eu-west-1, PostgreSQL 17.12.0.000.

The live database currently exposes these relevant public tables:
- public.profiles: id, display_name, created_at; RLS enabled. Current policies permit each authenticated user to read/update only their own row.
- public.player_game_progress: user_id, game_id, save_slot, progress, level, score, play_time_seconds, created_at, updated_at; RLS enabled. Current policies are owner-only (auth.uid() = user_id).
- public.player_content_progress: user_id, content_id, content_type, progress_percent, position_data, completed, updated_at; RLS enabled. Current policies are owner-only.

No public friends, blocks, clubs, club memberships, chat, lobbies, race sessions, race participants, competition entries, or authoritative race-results tables were found in this live schema inventory.

The live public schema inventory did not return a cashup_save_game_progress RPC, although the repository's games/cloud-progress.js calls that RPC for arcade synchronization. This is a separate live/repository discrepancy and must be reconciled before relying on account-level game progress synchronization. Do not infer that a repository migration is live simply because it exists in Git.

Realtime:
- realtime.messages has RLS enabled.
- The live policy query returned no policies for realtime.messages. Private-channel authorization therefore has no application-specific membership rules in place.
- Supabase Realtime schema is managed by the platform; do not attempt to create/alter objects inside the realtime schema. Add carefully scoped RLS policies to realtime.messages only when the membership schema and authorization model are ready.

Security findings returned by Supabase's security checks:
- Leaked Password Protection is disabled.
- Three public SECURITY DEFINER functions are executable by authenticated users: cashup_claim_verified_ad_reward, cashup_claim_verified_mission, and cashup_record_app_visit. These are existing project findings, not introduced by Motorsport World. Review their intended grants and function bodies in a separate security task; do not make unrelated production changes here.

Applied migration inventory returned 16 versions at the time of this audit. Repository migrations and live applied migrations must be compared before any future schema deployment.

## 2. Architectural decision

Supabase should provide identity, profile metadata, durable membership/state, lobby coordination, presence and low-frequency messages. It must not be treated as a trusted real-time racing physics server.

Realtime Broadcast/Presence are appropriate for lobby events, ready state, invitations, room presence and chat delivery, subject to private-channel RLS and rate limits. They are not an authoritative source for car position, lap completion, timing, results, rankings or rewards.

Live competitive racing requires a separate authoritative session runtime that:
- issues a session identity and versioned ruleset;
- validates participant membership and vehicle class/build constraints;
- simulates or validates authoritative race state;
- controls start/end, lap progression and disconnect rules;
- writes results through a trusted server-only path;
- records audit evidence and supports disputes;
- never trusts client-supplied scores or wallet/reward claims.

Until that service exists, online features must remain disabled or clearly marked planned. Local bots are never labelled as human opponents.

## 3. Proposed staged data model (design only)

### Stage 1 — player discovery and social foundation
- motor_player_profiles: public handle, visibility, region/language, safe discoverability fields; no email, phone, exact location or private account data.
- motor_user_blocks: blocker_id, blocked_id, created_at; blocks must override search, invites and messaging.
- motor_friend_requests: requester_id, recipient_id, status, timestamps; enforce one canonical pair and valid state transitions.
- motor_clubs: owner, display name, description, emblem reference, visibility and moderation status.
- motor_club_members: club_id, user_id, role, membership status and timestamps; owner/admin/moderator/member roles enforced server-side.
- motor_club_invites: club, inviter, invitee, expiry and state.

### Stage 2 — lobby and matchmaking
- motor_lobbies: host, discipline, mode, class/ruleset version, region, privacy, capacity, lifecycle status and expiry.
- motor_lobby_members: lobby, user, seat, ready state, join/leave timestamps.
- matchmaking requests should be short-lived, idempotent and rate-limited; filter by compatible ruleset/class, latency region and skill band without exposing private profile data.

### Stage 3 — authoritative race sessions and competition
- motor_race_sessions: immutable ruleset version, server session id, lobby reference, lifecycle and audit metadata.
- motor_race_participants: user, vehicle/build snapshot, join state, connection state and server-issued participant token reference.
- motor_race_results: server-written finish state, timing, penalties, validation status and dispute state. No client INSERT/UPDATE.
- motor_competitions and motor_competition_entries: event schedule, rules, eligibility, entry status and result references.
- leaderboard views/snapshots must include only validated results and use security_invoker views or a protected non-exposed schema.

### Stage 4 — communication and trust
- persistent club/lobby messages only after chat moderation, reporting, blocking, retention and minor-safety policy are implemented.
- motor_moderation_reports and audit events; report visibility restricted to reporter and authorized moderators.
- message delivery should use private Realtime topics scoped to club/lobby membership. Never add blanket authenticated-user access to every topic.
- add anti-spam limits, message length/format restrictions, user muting, appeals, moderation queues and age-appropriate defaults.

## 4. Security invariants

1. Enable RLS on every exposed application table.
2. Combine TO authenticated with explicit ownership or membership predicates; authentication alone is not authorization.
3. UPDATE policies require both USING and WITH CHECK.
4. User-editable user_metadata is not an authorization source; use database-owned membership/role data or trusted app_metadata where appropriate.
5. No service_role/secret key in browser code.
6. No client write permission for authoritative race results, ratings, competition standings or rewards.
7. No public profile fields that expose email, phone, precise location, identity documents or sensitive data.
8. Blocking and moderation must apply to discovery, invites, chat, club membership and notifications.
9. Rate-limit lobby creation, invites, friend requests, chat, reconnects and matchmaking.
10. Private Realtime channels must use topic-specific membership checks; do not copy broad sample policies that grant all authenticated users all channels.

## 5. Cost and rollout controls

- Supabase quoted a development-branch cost of USD 0.01344/hour for this organization (about USD 0.32256/day or USD 9.6768 per 30 days if left running continuously). The branch was NOT created; no recurring charge was initiated. A branch requires explicit cost approval before creation.
- No migrations, policies, Edge Functions, buckets, Realtime settings or production data were changed.
- No external authoritative game server, hosting, monitoring or paid service has been selected or activated.
- Prefer an initial low-cost asynchronous challenge/ghost phase before live real-time multiplayer, but only label a result ranked after server-side validation.
- Before a live schema change: compare repo migrations to the 16 live applied versions, design/test locally or in a cost-approved isolated environment, review RLS and grants, run Supabase security/performance issues, and verify with authenticated owner/non-owner test identities.

## 6. Next implementation gates

1. Reconcile the existing arcade progress RPC discrepancy against live schema and repository migrations.
2. Design and test the public motor profile, block/friend and club membership RLS model.
3. Add a private lobby/broadcast proof-of-concept only after policies are reviewed.
4. Build server-authoritative match lifecycle and results service before exposing competitive online play.
5. Implement moderation/reporting and minor safety before chat.
6. Add load, abuse, reconnect, privacy and cross-account isolation tests.

**Current conclusion:** the existing Supabase project is a useful identity/database foundation, but it does not currently contain the social or multiplayer data model required by Motorsport World. The next safe step is a reviewed schema design and test harness, not a production migration or a fake online UI.


## Addendum — repository/live migration reconciliation (27 December 2026)

A second read-only comparison resolved the earlier RPC discrepancy:
- The live Supabase project reports 16 applied migrations, all versioned 20261119... or 20261214142151.
- The current repository branch contains 17 migration files, all versioned 20261215... through 20261222130000.
- The two inventories have **zero exact version/name matches**. Do not deploy the repository migration directory wholesale and do not treat repository schema as live schema.
- The missing `cashup_save_game_progress` RPC is present in repository migration `20261222130000_cashup_atomic_game_progress.sql`, but that migration is not listed as applied in the live project. The discrepancy is therefore confirmed as a repository/live migration-lineage gap, not proof that the function was never authored.
- Repository migration `20261215030000_cashup_global_ecosystem_foundation.sql` already defines `cashup_social_profiles`, `cashup_social_follows`, `cashup_social_posts` and `cashup_social_reports`. These are also not live. It contains broad policies, including an own-follows `FOR ALL` policy; those policies require hardening and lifecycle validation before any deployment.
- The Motorsport social contract was revised to reuse those shared CASHUP social entities and add only three Motorsport-specific entities: clubs, club members and club invites. Duplicate motor profile, friend-request and block tables were removed from the proposal.
- No migration, SQL, RLS policy, RPC or live data was changed. No branch or recurring cost was started.

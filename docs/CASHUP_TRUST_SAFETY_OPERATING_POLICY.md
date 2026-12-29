# CASHUP Trust & Safety — operating policy draft

**Status:** implementation specification, not a live staffed operation.  
**Scope:** user reports, harmful content, fraud signals, privacy/security complaints, moderation review and appeals.

## 1. Intake and data minimization
- Accept only authenticated submissions through `cashup_submit_trust_report`.
- Supported categories: abuse, harassment, fraud, scam, spam, unsafe content, impersonation, privacy, security, accessibility and other.
- Require a short summary and a concise description; no file attachments in the initial release.
- Tell reporters not to submit passwords, identity documents, payment credentials, health information or unnecessary third-party personal data.
- Enforce server-side field limits and a maximum of 10 reports per account per hour.
- Return a report identifier and allow a reporter to read only their own submissions.
- Never expose reporter identity or report content in public feeds, search results or ordinary module workspaces.

## 2. Review access and audit
- Review queue access requires the server-managed `app_metadata.cashup_roles` claim containing `trust_moderator`. User-editable profile metadata is not an authorization source.
- The Edge Function verifies the access token on every request. Service-role credentials remain server-side.
- Moderation transitions are performed only by the service-role RPC; direct client writes are revoked.
- Every accepted transition creates an append-only event containing the previous state, next state, moderator reference, timestamp and optional internal note.
- The initial transition graph is: received → triage or dismissed; triage → investigating or dismissed; investigating → actioned or dismissed; actioned/dismissed → closed.
- The console records review decisions only. It does not automatically suspend accounts, delete content, freeze wallets or withhold rewards.

## 3. Severity and escalation
- **Critical:** credible imminent physical danger, child sexual exploitation, credible threats, active account compromise or systemic payment/security incident. Restrict exposure where a safe existing control exists and escalate immediately to the designated safety/security lead and appropriate authorities where legally required.
- **High:** targeted harassment, impersonation, credible fraud, doxxing, repeated abuse or unsafe content. Prioritize human review and preserve only necessary evidence.
- **Normal:** spam, ordinary policy complaints, accessibility issues and non-urgent product problems. Queue for standard review.
- Do not promise response times until trained coverage, escalation contacts and staffing are actually in place.
- Never ask reporters to investigate, confront a suspected offender or send sensitive evidence through email or public chat.

## 4. Children and vulnerable users
- Child/family features remain disabled until age-appropriate design, parental controls, reporting escalation, contact restrictions and jurisdiction-specific legal review are complete.
- Do not allow direct messaging, public location sharing or adult-to-child contact flows in a child mode without separately approved safeguards.
- Suspected child sexual exploitation is a critical escalation and must not be handled as ordinary community moderation.

## 5. Decisions, appeals and fairness
- A human reviewer must assess context before enforcement. Automated classification may assist prioritization but cannot be the sole basis for a severe sanction.
- Record the policy reason and a concise explanation for each material action.
- Provide an appeal path before production enforcement is enabled.
- Apply consistent rules across languages and regions; route uncertain cases for specialist review rather than silently dismissing them.

## 6. Privacy, retention and deletion
- Limit access to assigned, trained personnel and retain an access/audit trail.
- Define retention periods, lawful bases, data-subject request handling, legal holds and deletion/anonymization procedures before production activation.
- Account deletion nulls the reporter reference through the schema's foreign-key rule; it does not by itself prove that all free-text content or moderation notes are anonymized. This must be resolved in the retention/deletion design before launch.
- Do not store raw identity documents, payment credentials or unnecessary sensitive evidence in report text.
- Complete a privacy impact assessment and review the public privacy notice before launch.

## 7. Release gates
The feature is not production-ready until all of the following are true:
1. Migration applied and verified in the intended Supabase project.
2. Edge Function deployed with secrets configured and moderator claims assigned only by an authorized server-side process.
3. PostgreSQL security tests pass, including cross-user isolation, rate limits, transition validation and audit integrity.
4. Operator access, incident escalation contacts and appeals are staffed and tested.
5. Privacy/retention and child-safety reviews are approved.
6. End-to-end tests pass on web and Android; iOS validation is completed before iOS release.

Until these gates pass, the public report page must display service-unavailable messaging rather than imply that a report was received.

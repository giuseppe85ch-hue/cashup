# CASHUP — Universal Security, Anti-Tamper & Anti-Fraud Standard

**Decision date:** 2026-12-30  
**Scope:** all 33 economic divisions and every CASHUP app, game, product, service, website, API, platform, data store, payment/reward flow, developer tool and operational system.  
**Status:** mandatory architectural requirement; implementation and compliance must be evidenced per component.

## 1. Security objective and honest assurance

CASHUP must be engineered to resist unauthorized access, exploitation, tampering, cheating, piracy, copying, fraud, payment bypass, data theft, service disruption and abuse. No software can be guaranteed unhackable, uncopyable or immune to every attack. The objective is defense in depth: prevent where possible, detect quickly, limit blast radius, preserve evidence, recover safely and continuously reduce risk. Never market an absolute security guarantee.

## 2. Trust boundaries and server authority

- Treat every client (Android, iOS, web/PWA, desktop, game client, SDK and browser) as potentially modified or hostile.
- The server is authoritative for identity, permissions, balances, purchases, entitlements, rewards, inventory, leaderboards, tournament outcomes, progression milestones and other valuable state.
- Never accept client-provided prices, payment success, premium flags, reward claims, scores or progression as proof. Recompute or validate them server-side against authoritative rules and event history.
- Use signed, expiring, scoped tokens and replay protection for sensitive operations; enforce idempotency for financial and reward transactions.
- Separate development, staging and production identities, data, secrets and privileges.

## 3. Games, cheating and progression integrity

- Validate game events and score submissions server-side with game-specific rules, plausibility bounds, sequence checks, timing checks and replay/duplicate detection.
- Use authoritative simulation or server-verifiable proofs where feasible; do not rely on client-side anti-cheat checks alone.
- Detect automation, bots, memory/file tampering, modified clients, impossible movement, impossible score rates, collusion, multi-account abuse and leaderboard manipulation using proportionate signals and human review for consequential sanctions.
- Maintain append-only, auditable records for score changes, rewards, progression and moderation decisions. Protect logs from alteration and restrict access.
- Design fair appeals, false-positive review and reversible sanctions. Anti-cheat must not collect unnecessary personal data or use invasive device surveillance.
- Procedural content and progression must be versioned and validated; generated volume is not proof of fair or playable content.

## 4. Payments, subscriptions and paid features

- Verify provider callbacks/webhooks cryptographically and server-side; verify transaction state with the provider where supported. Reject forged, stale, duplicated, mismatched or replayed events.
- Grant/revoke entitlements only from verified server-side transaction records and explicit business rules. Client UI state is never authorization.
- Enforce server-side authorization on every premium API, download, feature, boost, subscription and licence check.
- Use idempotent ledgers, reconciliation, refund/chargeback handling, fraud monitoring and immutable audit trails. Never store raw card data unless a separately approved compliant architecture explicitly requires it; prefer hosted/tokenized payment providers.
- Fail closed for high-value entitlements when verification is unavailable; provide safe recovery and support paths rather than silently granting access.

## 5. Identity, authorization, data and APIs

- Apply least privilege, deny-by-default authorization, role separation, row/object-level access checks and tenant isolation.
- Require strong authentication for privileged actions; protect sessions, recovery flows, MFA factors and account-change operations.
- Validate and normalize all inputs; use parameterized database access, output encoding, CSRF protections where applicable, strict CORS, secure headers, schema validation and abuse-resistant pagination.
- Rate-limit by identity, device/session and network context with graduated controls; protect login, OTP, password reset, checkout, rewards, search and public APIs against enumeration and automated abuse.
- Encrypt sensitive data in transit and at rest; minimize collection and retention; document data flows, deletion, access and breach procedures.
- Never expose service-role keys, signing keys, provider secrets, private credentials or privileged endpoints in clients, public repositories, logs or build artifacts.

## 6. Infrastructure, software supply chain and IP

- Harden cloud configuration, databases, storage buckets, DNS, CI/CD, build runners, deployment identities and administrative consoles.
- Pin and review dependencies; scan source, dependencies, containers and artifacts; produce traceable builds; protect signing certificates and release credentials; require review and gated releases.
- Use code signing, integrity checks, obfuscation and anti-debugging only as supplementary friction. They do not replace server-side authorization or prevent all reverse engineering.
- Protect proprietary source, assets, models, content and trade secrets through access control, licensing, provenance records, watermarking where appropriate and legal/IP enforcement. Assume anything delivered to a client may eventually be extracted or copied.
- Keep secrets out of Git history; rotate exposed credentials and revoke compromised tokens promptly.

## 7. Detection, resilience and incident response

- Centralize security-relevant logs with restricted write access, time synchronization, retention rules and alerting for anomalous access, privilege changes, payment/reward abuse, data export and service degradation.
- Maintain tested encrypted backups, recovery objectives, restore drills, rollback capability and incident playbooks.
- Classify vulnerabilities and incidents by severity; contain active compromise, preserve evidence, notify affected parties/regulators when legally required and track remediation to closure.
- Run automated security tests on every relevant change and independent penetration testing before high-risk launches and periodically thereafter. Track findings, owners, deadlines, retests and accepted residual risks.

## 8. Required lifecycle gates

Every product/module must have: (1) asset and data inventory; (2) threat model and trust-boundary map; (3) security requirements; (4) secure implementation review; (5) automated tests/scans; (6) authorization and abuse tests; (7) independent assessment proportionate to risk; (8) release approval; (9) monitoring and incident ownership; (10) patch, rollback and recovery plan. Critical/high findings block release until fixed or explicitly risk-accepted by an authorized decision-maker with documented rationale and expiry.

## 9. Governance and evidence

- Apply this standard across all 33 divisions without removing, merging or reducing approved scope.
- Maintain a per-component security register with owner, threat model, controls, test evidence, findings, exceptions, last review, next review and release status.
- Review security posture continuously where telemetry permits, vulnerabilities/alerts weekly, release readiness monthly and architecture/risk quarterly; urgent critical fixes are handled out of cycle.
- Distinguish specified, implemented, tested, independently assessed, release-approved and live. A policy document or passing static check alone is not proof of security.
- No paid security service, contract, production migration, provider activation, merge to protected production branch or deployment is authorized by this standard alone; obtain the required explicit approval.

## 10. Minimum acceptance criteria

A component is not security-ready until its critical trust boundaries are documented; server-side authorization is tested; secrets are absent from client/public artifacts; abuse and replay paths are tested; sensitive data is protected; logs/alerts and recovery are operational; critical/high findings are closed or formally risk-accepted; and evidence is linked to the exact version being released.


## 11. Reinforced universal protection priority — 2026-12-30

By the user's latest instruction, protection and security are foundational, highest-priority requirements across **every section of all 33 CASHUP divisions**, not a Games-only or pre-release checklist. Apply this standard to existing and future applications, game engines/content pipelines, AI agents and models, websites, APIs, customer workspaces, internal tools, identity systems, data stores, payment/reward systems, marketplaces, advertising/affiliate integrations, build/release systems and infrastructure.

For each component, maintain an explicit asset inventory, data classification, threat model, trust-boundary map, owner, control register, security tests, open findings, evidence and review date. Apply secure-by-design/default, least privilege, deny-by-default, strong identity/session protection, tenant isolation, secrets management, encryption, input/output validation, abuse/rate controls, secure dependency and build provenance, server-side authorization, tamper-evident audit records, monitoring, alerting, encrypted backups, restore drills and incident response.

Mandatory high-risk controls:
- Game state, progression, score, inventory, leaderboard, rewards and competition outcomes must be server-authoritative or independently server-verifiable. Client-controlled values must never directly grant points, prizes, money or competitive standing.
- Payment, subscription, licence and premium entitlements must derive only from verified server-side provider/business records, with idempotency, replay resistance, refund/chargeback revocation and reconciliation.
- Every API, database operation, administrative action, AI tool action and cross-division integration must enforce authorization at the point of use; hiding a UI control is not authorization.
- Apply anti-cheat, anti-bot, anti-automation, anti-tamper, anti-fraud, anti-copy/IP controls and abuse monitoring proportionately, with privacy-preserving signals and human review/appeal for consequential sanctions.
- Scan and test relevant code, dependencies, secrets, artifacts, permissions and infrastructure continuously where available; critical/high findings block release until fixed or formally risk-accepted by an authorized person.
- Maintain tested recovery, rollback, incident containment and evidence-preservation procedures.

Security acceptance is per component and exact version: specified, implemented, tested, independently assessed where risk requires, release-approved and live are distinct states. A policy, source-code presence, static check or successful build is not proof of effective protection. No absolute invulnerability or impossibility of copying is promised. This addendum does not authorize paid security services, contracts, production changes, provider activation, merges or deployments; existing approval gates remain in force.

# CASHUP — Continuous Product Evolution and Update Standard

**Decision source:** explicit user instruction, 2026-12-30.  
**Scope:** every CASHUP division, game, mini-game, app, platform, product, service, API, internal tool and customer-facing experience.

## 1. Permanent evolution requirement

CASHUP products are not considered finished and abandoned after launch. Every maintained product must have an ongoing, documented evolution lifecycle that can introduce:
- new features, modes, workflows and capabilities;
- new content, levels, missions, integrations and supported use cases;
- usability, accessibility, localization and performance improvements;
- bug fixes, reliability work and technical-debt reduction;
- security, privacy, anti-fraud, compliance and dependency updates;
- compatibility updates for supported devices, operating systems, browsers and APIs;
- operational improvements, monitoring, recovery and support tooling.

Updates must be useful and quality-led. Do not ship changes merely to create version numbers or activity.

## 2. Minimum operating cadence

Each product/division maintains a visible, versioned roadmap and an update register. The default governance cadence is:
- **Continuous:** production health, error, security and compatibility monitoring where telemetry is lawfully and technically available; urgent incidents are triaged immediately.
- **Weekly:** review incoming bugs, support signals, vulnerabilities, user feedback, dependency notices and candidate improvements; prioritize and assign owners.
- **Monthly:** review each active product's roadmap and prepare a release candidate or document why no safe/value-adding release is due. Ship only after required gates pass.
- **Quarterly:** review architecture, security/privacy, accessibility, performance, localization, platform compatibility, costs, external dependencies, product strategy and end-of-life risks; refresh the next-quarter roadmap.
- **Out-of-cycle:** critical security, privacy, data-integrity, payment, safety or service-availability fixes are expedited according to severity and incident procedure, with appropriate validation and communication.

This is a governance cadence, not a promise that every product receives a production deployment on a fixed date. A release may be held if tests, security, compliance, operational readiness or approvals are incomplete.

## 3. Change and release workflow

Every change follows a traceable lifecycle:
1. intake and classification (feature, content, defect, security, compatibility, compliance, maintenance);
2. impact/risk assessment, user value, cost and dependency review;
3. specification and acceptance criteria;
4. implementation with version control and review;
5. automated tests, regression and security/privacy checks proportionate to risk;
6. staging/canary or equivalent verification where available;
7. release approval, rollout plan, monitoring and rollback/recovery plan;
8. release notes, version/change log and support documentation;
9. post-release monitoring and follow-up.

No production release, external communication, spending, contract, provider activation or irreversible data change occurs without the applicable explicit approval and permissions.

## 4. Product health and lifecycle register

Every division/product must track, as applicable:
- product owner/responsible role and current lifecycle status;
- current version, latest verified release and next review date;
- roadmap, prioritized backlog and known defects;
- support status, service health and incident history;
- test, security, privacy, accessibility and compliance evidence;
- platform/dependency compatibility and end-of-support dates;
- cost, revenue/monetization and external-provider exposure;
- release notes, rollback instructions and recovery owner.

A product may be marked maintenance-only, paused or retired only through an explicit documented decision; absence of recent feature releases does not silently erase it from the ecosystem.

## 5. Quality, safety and sustainable operations

Continuous updates must not compromise data integrity, security, privacy, accessibility, legal compliance, financial controls, user trust or service stability. Avoid unnecessary releases, unsupported dependencies, unreviewed AI behavior changes, forced upgrades that break user data, manipulative engagement patterns and pay-to-win advantages. Preserve backward compatibility or document and test migrations.

## 6. Reporting and truthful status

For each product distinguish planned, in progress, implemented, tested, approved, released and monitored changes. A roadmap item is not an implementation; a merged commit is not automatically a production release; a release candidate is not a verified live release. Report the last verified release and outstanding gates. Never claim background monitoring, automatic updates or scheduled deployments unless those systems are actually configured, authorized and verified.

## 7. Relationship to game progression

The separate game progression standard requires **500,000,000 meaningful playable progression units per individual game**, including mini-games, with continuous expansion beyond that milestone. This update standard applies to the whole ecosystem, not only games. Canonical game rule: `games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md`.


## 8. Latest per-game progression target — 2026-12-30

The latest CASHUP Games requirement is **500,000,000 meaningful playable progression units per individual game**, including mini-games. This supersedes earlier thresholds and remains separate from the permanent-update lifecycle in this document. See `games/UNIVERSAL_LEVEL_PROGRESSION_STANDARD.md`.

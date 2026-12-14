# CASHUP — Global Go-to-Market Validation Plan

## Objective
Turn the opportunity catalogue into a small number of testable commercial offers. This plan prioritizes evidence of a paying buyer, short build cycles, low fixed costs and international portability. It does not claim that any offer is launched, validated, legally approved or profitable.

## Evidence informing priorities
- OECD Digital Economy and Society Outlook 2026: AI adoption in 2025 averaged 20% among firms and 52% among large firms; cloud adoption exceeded half of firms and 80% of large firms. Smaller firms lag in coordinated use of AI, cloud and analytics.
- OECD 2026 D4SME survey: among surveyed SMEs, automation and market expansion were key motivations; maintenance cost, time for training and skills gaps were reported barriers. The sample is not representative of all SMEs.
- OECD 2026 older-adult analysis: 54% of older adults made at least one online purchase in 2025, while only 14% sold products online through digital platforms. This suggests an opportunity for assisted selling and accessible commerce, not proof of demand for a specific product.
- McKinsey State of the Consumer 2026 highlights value consciousness, technology-mediated discovery, health and experience as consumer trends.
- World Data Lab/NielsenIQ/Silver Economy 2026 estimates strong growth in spending by older consumers; treat these as market forecasts, not CASHUP revenue projections.

## Priority portfolio: first commercial tests

### 1. CASHUP PAYMENT RECONCILER
- Buyer: small online merchants, agencies, service businesses, multi-channel sellers.
- Problem: reconciling orders, invoices, payment processor exports and bank statement exports takes time and creates errors.
- First MVP: secure CSV import, configurable matching rules, unmatched-item queue, audit log and exportable reconciliation report.
- Revenue hypothesis: monthly business subscription, tiered by transaction volume or legal entity.
- Differentiation to test: simple setup, multiple currencies, multilingual interface, transparent matching explanations.
- Risks: financial data security, provider format changes, local accounting requirements.
- First validation: 15 interviews across EU, Gulf and Singapore; obtain sample files only with consent and use synthetic data for prototypes.

### 2. CASHUP FIELD CREW
- Buyer: cleaning, repair, installation, inspection and maintenance businesses.
- Problem: dispatch, checklists, photos, proof of work and customer sign-off are scattered across messages.
- First MVP: job board, assignment, offline-friendly checklist, timestamped photo evidence, customer completion record.
- Revenue hypothesis: per team or active worker subscription.
- Risks: worker privacy, location tracking, labor rules, unreliable connectivity.
- First validation: 12 businesses in two service verticals; measure admin time saved per completed job.

### 3. CASHUP KNOWLEDGE HANDOVER
- Buyer: small and medium businesses with critical procedures held by a few experienced employees.
- Problem: operational know-how disappears during leave, turnover or retirement.
- First MVP: structured procedure capture, approved document ingestion, searchable knowledge base with citations to source files, owner review and version history.
- Revenue hypothesis: per workspace/seat subscription and paid onboarding only if approved.
- Risks: confidentiality, incorrect AI answers, copyrighted or personal data.
- First validation: 10 firms; test whether they will pay for controlled source-grounded retrieval and handover workflows.

### 4. CASHUP RETURNS ROUTER
- Buyer: cross-border e-commerce merchants and marketplaces.
- Problem: international returns are expensive and hard to coordinate.
- First MVP: returns policy portal, reason capture, label/partner handoff links, status timeline and analytics; no logistics network owned by CASHUP at first.
- Revenue hypothesis: SaaS tier or fee per managed return where contracts permit.
- Risks: carrier integrations, consumer law, tax, partner dependency.
- First validation: 10 merchants in EU/UK and Gulf; quantify return handling cost and willingness to pay.

### 5. CASHUP PRODUCT PASSPORT
- Buyer: brands, distributors, repair networks and retailers.
- Problem: product provenance, care instructions, warranty and repair history are fragmented.
- First MVP: QR-linked product record, brand-controlled data, warranty/repair timeline and export.
- Revenue hypothesis: per product/SKU or business licence.
- Risks: product regulation, data accuracy, standards interoperability, claims liability.
- First validation: 8 brands across durable goods and electronics; confirm data sources and buyer budget.

### 6. CASHUP ACCESSIBLE COMMERCE
- Buyer: online merchants and digital agencies.
- Problem: inaccessible product information, checkout and support can exclude customers and increase remediation work.
- First MVP: guided audit, issue register, prioritized remediation checklist and repeatable report; no claim of legal certification.
- Revenue hypothesis: audit fee, subscription for continuous monitoring, agency licence.
- Risks: jurisdiction-specific accessibility rules and false assurance.
- First validation: 10 merchants/agencies; compare report usefulness with existing tools and expert review.

### 7. CASHUP CARE SHIFT
- Buyer: home-care providers, community organizations and families.
- Problem: schedules, handovers, preferences and tasks are spread across calls and messages.
- First MVP: consent-based shared calendar, role permissions, visit checklist, handover notes and emergency contact sheet.
- Revenue hypothesis: organization licence or optional family plan.
- Risks: sensitive personal data, safeguarding, health-data law, reliability.
- First validation: co-design interviews with caregivers and providers; privacy and legal review before handling real sensitive data.

## Commercial offer packaging
- Starter: one narrow workflow, limited seats or usage, self-service onboarding.
- Professional: integrations, audit history, role permissions and exports.
- Business: multi-location, admin controls, support commitments and negotiated contract.
- API/white-label: only after stable product-market fit and clear licensing/security controls.
- Consulting: sell defined research, workflow audits and implementation planning only within qualifications and legal scope. Do not promise guaranteed financial outcomes.

## Geographic sequencing
1. EU/UK: close initial feedback loop, multilingual needs, SME workflows and clear access to prospective interviewees.
2. Gulf (UAE, Saudi Arabia, Qatar, Kuwait): hospitality, property/facilities, trade and SME operations; localize Arabic/English and verify hosting, data, payment and licensing requirements.
3. Singapore: regional trade, logistics and multilingual business operations; assess local data and procurement expectations.
4. Japan: reliability, accessibility, ageing support and manufacturing/service quality; require careful localization and local user research.
5. US/Canada: vertical SaaS and service operations; assess intense competition, privacy and state/provincial rules.
6. India, Southeast Asia, Latin America and Africa: mobile-first, offline-tolerant and price-sensitive workflows; validate payment access, local languages, connectivity and distribution.
7. Mainland China: separate market-entry study before any launch; local platforms, hosting, data rules, content controls, licensing and payments differ materially.

## 30-day validation sprint (no paid commitments)
Week 1: choose two buyer segments; write one-page problem statements; map 5 competitors per candidate; prepare interview scripts and synthetic demo data.
Week 2: conduct at least 10 buyer interviews; record current workaround, frequency, cost, decision-maker and procurement path.
Week 3: build clickable or functional internal prototype only for the strongest one or two workflows; test with synthetic or consented non-sensitive data.
Week 4: request non-binding pilot interest and price feedback; calculate build, hosting, support, localization, compliance and acquisition costs; issue go/no-go recommendation.

## Go/no-go scorecard
Score each 1–5, with evidence notes:
- Pain frequency and urgency
- Identifiable budget owner
- Willingness to pay demonstrated, not merely stated
- Time to first useful release
- Technical complexity and maintenance burden
- Security/privacy/regulatory exposure
- Competitive alternatives and switching friction
- Distribution access and customer acquisition cost
- International localization effort
- Gross margin potential after support and infrastructure

Do not build merely because an idea scores well on novelty. Require at least one buyer who agrees to a clearly scoped, non-binding pilot discussion and credible evidence of budget before prioritizing substantial work.

## Founder controls and safeguards
- No paid ads, subscriptions, inventory, contractors, external game development, exclusivity, minimum guarantees or binding commitments without separate explicit approval.
- Build original games and core product IP internally. Use external infrastructure only where necessary, portable and replaceable.
- No scraping protected content or copying competitor software, branding, datasets or catalogues.
- Keep source code, domain, developer accounts, credentials, data exports, backups and product documentation under founder-controlled access.
- Do not handle card funds or provide regulated financial, medical, legal, tax or customs advice without appropriate authorization and compliant partners.
- Treat all revenue figures as unknown until validated with real customers and costs.

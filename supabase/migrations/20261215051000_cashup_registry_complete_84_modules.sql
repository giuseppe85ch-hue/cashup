-- Add the eight governance and economic control modules to the shared registry.
-- Additive migration only. No live database is changed by this commit.
insert into public.cashup_ecosystem_modules
  (module_key,title,sector,description,route_path,status,capabilities,sort_order)
values
  ('security-continuity-desk','CASHUP Security & Continuity Desk','core','Local governance register for access reviews, incidents, backup/restore evidence and human approvals; not technical enforcement.','/ecosystem/security-continuity-desk.html','beta','["access_reviews","incident_register","backup_evidence","human_approvals"]'::jsonb,250),
  ('international-compliance-readiness','CASHUP International Compliance Desk','core','Preliminary market-by-market compliance readiness register for privacy, marketplaces, AI, advertising, payments, minors and accessibility; not legal advice.','/ecosystem/international-compliance-desk.html','beta','["market_readiness","privacy","ai","advertising","payments","minors","accessibility"]'::jsonb,260),
  ('notice-appeals-desk','CASHUP Notice & Appeals Desk','core','Local prototype for illegal-content notices, reasoned moderation decisions and human-reviewed complaints; not a live DSA mechanism.','/ecosystem/notice-appeals-desk.html','beta','["content_notices","moderation_decisions","appeals","human_review"]'::jsonb,270),
  ('anti-fraud-reward-protection','CASHUP Anti-Fraud & Reward Protection','rewards','Local risk-scoring prototype, reward release gates and human-review controls; no live account enforcement or payouts.','/ecosystem/anti-fraud-reward-protection-desk.html','beta','["risk_scoring","reward_gates","human_review"]'::jsonb,280),
  ('monetization-control-center','CASHUP Monetization Control Center','business','Local feature-level planning for free, premium, advertising, affiliate and partner monetization; no live billing or ad activation.','/ecosystem/monetization-control-center.html','beta','["monetization_planning","pricing","advertising","affiliate","partner_funding"]'::jsonb,290),
  ('revenue-settlement-reconciliation','CASHUP Revenue & Settlement Reconciliation','business','Read-only consolidation of local publisher, affiliate and sponsored-campaign records with per-currency separation; no payment or bank verification.','/ecosystem/revenue-settlement-reconciliation.html','beta','["revenue_records","affiliate_records","sponsorship_records","currency_reconciliation"]'::jsonb,300),
  ('pricing-unit-economics','CASHUP Pricing & Unit Economics','business','Local scenario simulator for target pricing, unit contribution, break-even, variable costs and founder profit-allocation planning; no price publication or payments.','/ecosystem/pricing-unit-economics.html','beta','["pricing_scenarios","unit_economics","break_even","cost_analysis"]'::jsonb,310),
  ('financial-commerce-reconciliation','CASHUP Financial & Commerce Reconciliation','business','Workspace read-only per la mappa ordini, pagamenti, rimborsi, ledger, funding partner e liquidazioni; evidenzia i collegamenti provider/bancari mancanti, senza transazioni live.','/ecosystem/financial-commerce-reconciliation.html','beta','["orders","payments","refunds","ledger","partner_funding","settlements"]'::jsonb,320)
on conflict (module_key) do update set
  title=excluded.title,
  sector=excluded.sector,
  description=excluded.description,
  route_path=excluded.route_path,
  status=excluded.status,
  capabilities=excluded.capabilities,
  sort_order=excluded.sort_order,
  updated_at=now();

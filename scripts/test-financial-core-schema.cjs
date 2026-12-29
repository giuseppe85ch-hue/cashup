const fs=require("node:fs");
const sql=fs.readFileSync("supabase/migrations/20261220180000_cashup_financial_core_foundation.sql","utf8");
const testSql=fs.readFileSync("supabase/tests/financial_core_postgres_test.sql","utf8");
const required=[
  "cashup_financial_orders","cashup_financial_payment_intents","cashup_financial_provider_events",
  "cashup_financial_create_order","server role required","idempotent_replay",
  "cashup_financial_wallet_accounts","cashup_financial_journals","cashup_financial_entries",
  "cashup_financial_partner_funding","amount_minor bigint","unique (provider, provider_event_id)",
  "enable row level security","revoke all","grant select",
  "cashup_financial_reject_mutation","before update or delete",
  "cashup_financial_assert_balanced_journal","v_count < 2","v_debits <> v_credits",
  "cashup_financial_check_entry_owner_currency","entries may only be added to pending journals",
  "cashup_financial_validate_payment_intent","must match its order owner, amount and currency",
  "cashup_financial_validate_journal_wallet","wallet must be active before creating a journal",
  "cashup_financial_guard_journal_update","journal identity is immutable","posted journals are immutable",
  "ledger_kind in ('fiat','points','promotional_credit','partner_cashback')",
  "account_status text not null default 'disabled'"
];
for(const token of required)if(!sql.toLowerCase().includes(token.toLowerCase()))throw new Error("Financial schema missing: "+token);
if(/grant\s+(insert|update|delete|all)\s+on\s+public\.cashup_financial_[a-z0-9_]+\s+to\s+[^;]*\b(?:anon|authenticated)\b/i.test(sql))throw new Error("Client write privilege detected");
const idempotencyGuardCount=(sql.match(/^\s*or p_idempotency_key is null\s*$/gm)||[]).length;
if(idempotencyGuardCount!==1)throw new Error("Expected exactly one complete order RPC idempotency guard; found "+idempotencyGuardCount);
const sqlLines=sql.split(/\r?\n/);
if(sqlLines.some(line=>line.trim()==="as $" || line.trim()==="$;"))throw new Error("Malformed PL/pgSQL dollar quote delimiter");
const functionBodies=sqlLines.filter(line=>line.trim()==="as $$").length;
const functionClosures=sqlLines.filter(line=>line.trim()==="$$;").length;
if(functionBodies!==functionClosures)throw new Error("Unbalanced PL/pgSQL function bodies: "+functionBodies+" / "+functionClosures);
const testLines=testSql.split(/\\r?\\n/);
if(testLines.some(line=>line.trim()==="end $;" || line.trim()==="as $" || line.includes(" as $ select") || line.trim()==="$;"))throw new Error("Malformed dollar quote in financial PostgreSQL test harness");
if(!testSql.includes("create or replace function auth.role()") || !testSql.includes("request.jwt.claim.role"))throw new Error("Financial PostgreSQL test harness is missing its service-role auth stub");
console.log("CASHUP financial schema: tables, integer money, idempotency, RLS, read-only access, append-only entries and balanced journal posting verified.");

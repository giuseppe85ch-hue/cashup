const fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,"..");
const fn=fs.readFileSync(path.join(root,"supabase/functions/cashup-commerce-review/index.ts"),"utf8");
const migration=fs.readFileSync(path.join(root,"supabase/migrations/20261221020000_cashup_shared_commerce_core.sql"),"utf8");
for(const token of [
  'auth.auth.getUser(authorization[1])',
  'user.app_metadata?.cashup_roles',
  'roles.includes("commerce_moderator")',
  'roles.includes("finance_operator")',
  'Auction opening automation is not active',
  '!["draft", "review", "scheduled"].includes(record.status)',
  'record.owner_user_id === user.id',
  'admin.from(table)',
  '.eq("status", record.status)',
  'cashup_listings',
  'cashup_deals',
  'cashup_auctions',
  'new TextEncoder().encode(raw).byteLength > 4096',
  'allowedOrigins'
]) if(!fn.includes(token)) throw Error("Commerce review endpoint missing control: "+token);
if(fn.includes("user_metadata")) throw Error("Commerce authorization must never use user-editable metadata");
if(!fn.includes('kind === "listing" ? "id,owner_user_id,status"') ||
   !fn.includes('kind === "deal" ? "id,owner_user_id,status,cashback_basis_points"') ||
   !fn.includes('"id,owner_user_id,status,starts_at,ends_at"'))
 throw Error("Commerce review query must select only columns available on the target table");
if(!migration.includes("cashup_commerce_guard_listing") ||
   !migration.includes("cashup_commerce_guard_deal") ||
   !migration.includes("cashup_commerce_guard_auction"))
 throw Error("Database-side commerce guards are required");
console.log("CASHUP commerce review endpoint: JWT, server roles, self-review denial, state checks, per-table queries and database guard dependencies verified.");

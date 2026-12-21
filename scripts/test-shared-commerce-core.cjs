const fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,"..");
const sql=fs.readFileSync(path.join(root,"supabase/migrations/20261221020000_cashup_shared_commerce_core.sql"),"utf8");
const pg=fs.readFileSync(path.join(root,"supabase/tests/shared_commerce_core_postgres_test.sql"),"utf8");
const bidFn=fs.readFileSync(path.join(root,"supabase/functions/cashup-auction-bid/index.ts"),"utf8");
const contract=JSON.parse(fs.readFileSync(path.join(root,"ecosystem/shared-commerce-contract.json"),"utf8"));
const tables=["cashup_sellers","cashup_listings","cashup_deals","cashup_partner_funding","cashup_auctions","cashup_auction_bids","cashup_auction_bid_rate_limits"];
for(const table of tables){
 if(!sql.includes("create table if not exists public."+table))throw Error("Missing table "+table);
 if(!sql.includes("alter table public."+table+" enable row level security"))throw Error("RLS not enabled: "+table);
}
if(!sql.includes("references public.cashup_sellers(id, owner_user_id) on delete cascade") || !sql.includes("references public.cashup_listings(id, seller_id) on delete cascade")) throw Error("Seller account deletion must cascade through owned auctions");
for(const token of [
 "owner_user_id=(select auth.uid())","verification_status='verified'","status='published' and visibility='public'",
 "cashup_commerce_guard_listing","cashup_commerce_guard_deal","cashup_commerce_guard_auction",
 "cashup_commerce_validate_bid","cashup_commerce_reject_bid_mutation","pg_trigger_depth()>1",
 "Cashback requires verified partner funding","Seller cannot bid on own auction","Bid rate limit exceeded","accepted_bid_count",
 "revoke all on public.cashup_sellers","grant all on public.cashup_sellers",
 "grant select (id,display_name,country_code,business_type,verification_status,created_at)","grant select (id,auction_id,amount_minor,created_at)"
])if(!sql.includes(token))throw Error("Missing commerce security invariant: "+token);
if(!sql.includes("grant select (id,auction_id,amount_minor,created_at)")||!sql.includes("on public.cashup_auction_bids to authenticated"))throw Error("Bids must expose only non-secret read columns to authenticated users");
if(!/grant all on public\.cashup_sellers,[\s\S]*?to service_role/.test(sql))throw Error("Server role grants missing");
if(contract.status!=="shared-commerce-contract-not-live")throw Error("Do not mark commerce contract live before deployment and validation");
for(const token of ['auth.auth.getUser(authorization[1])','bidder_user_id: user.id','SUPABASE_SERVICE_ROLE_KEY','admin.from("cashup_auction_bids").insert','error?.code === "23505"','new TextEncoder().encode(raw).byteLength > 4096','allowedOrigins'])
 if(!bidFn.includes(token))throw Error("Auction bid endpoint missing security control: "+token);
if(bidFn.includes("user_metadata"))throw Error("Auction bidder identity must never use user-editable metadata");
if(!pg.includes("\\ir ../migrations/20261221020000_cashup_shared_commerce_core.sql"))throw Error("PostgreSQL integration test does not load migration");
for(const token of ["Another user can read a private listing draft","Client was able to publish a listing","Unfunded cashback deal was activated","Seller cannot bid on own auction","Bid below minimum increment was accepted","Eleventh bid in one minute was accepted","Deleted bidder rate-limit row was not removed","Approved public listing is not visible","Authenticated role can insert partner funding","Deleted bidder UUID was not anonymized","Partner funding evidence was not preserved after account deletion","Deleted bidder UUID was not anonymized"])
 if(!pg.includes(token))throw Error("Missing PostgreSQL security test: "+token);
console.log("CASHUP shared commerce foundation: seven RLS tables, owner isolation, server-only moderation/funding/bids, immutable bid checks and non-live contract verified.");

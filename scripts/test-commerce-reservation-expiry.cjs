const fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,"..");
const fn=fs.readFileSync(path.join(root,"supabase/functions/cashup-commerce-expire-reservations/index.ts"),"utf8");
const migration=fs.readFileSync(path.join(root,"supabase/migrations/20261221030000_cashup_commerce_orders_returns_settlements.sql"),"utf8");
const checkout=fs.readFileSync(path.join(root,"supabase/migrations/20261221050000_cashup_quote_to_order_atomic_checkout.sql"),"utf8");
const config=fs.readFileSync(path.join(root,"supabase/config.toml"),"utf8");
const worker=fs.readFileSync(path.join(root,"supabase/functions/cashup-brain-worker/index.ts"),"utf8");
for(const token of ['req.method!=="POST"','CASHUP_RESERVATION_CRON_SECRET','secret.length<32','x-cashup-cron-secret','constantTimeEqual','SUPABASE_SERVICE_ROLE_KEY','cashup_commerce_release_order_reservations','p_order_id:null','Cache-Control'])
 if(!fn.includes(token))throw Error("Missing reservation expiry endpoint control: "+token);
if(fn.includes("Authorization")||fn.includes("Access-Control-Allow-Origin"))
 throw Error("Scheduler endpoint must not expose browser CORS or accept user JWT as scheduler authorization");
const configLines=config.split(/\r?\n/);
const schedulerSection=configLines.indexOf("[functions.cashup-commerce-expire-reservations]");
const webhookSection=configLines.indexOf("[functions.cashup-ad-reward-verify]");
const workerSection=configLines.indexOf("[functions.cashup-brain-worker]");
if(schedulerSection<0||configLines[schedulerSection+1]?.trim()!=="verify_jwt = false"||
   webhookSection<0||configLines[webhookSection+1]?.trim()!=="verify_jwt = false"||
   workerSection<0||configLines[workerSection+1]?.trim()!=="verify_jwt = false"||
   configLines.filter(line=>line.trim()==="verify_jwt = false").length!==3||
   !worker.includes("CASHUP_BRAIN_WORKER_SECRET")||!worker.includes("x-cashup-worker-secret")||!worker.includes("constantTimeEqual"))
 throw Error("Only the HMAC-authenticated reward webhook, secret-protected reservation scheduler and high-entropy-secret BRAIN worker may disable platform JWT verification");
for(const token of ["reservation_expires_at<=now()","for update of o skip locked","reservation_released_at=now()","quantity=l.quantity+i.quantity"])
 if(!migration.includes(token))throw Error("Missing atomic reservation release rule: "+token);
for(const token of ["reservation_expires_at","interval '15 minutes'","cashup_commerce_create_order_from_quote"])
 if(!checkout.includes(token))throw Error("Missing checkout reservation snapshot: "+token);
console.log("CASHUP reservation expiry checks verified: POST-only secret-gated scheduler, service-role RPC, row-locked release and stock restoration; JWT bypass allowlist includes the independently secret-authenticated BRAIN worker.");

import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigins = new Set([
  "https://cashup-859.pages.dev",
  "http://localhost:8081",
  "http://localhost:19006",
]);
const headers = (origin: string | null) => ({
  "Access-Control-Allow-Origin": origin && allowedOrigins.has(origin)
    ? origin
    : "https://cashup-859.pages.dev",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
  "Content-Type": "application/json",
});
function reply(status: number, body: Record<string, unknown>, origin: string | null) {
  return new Response(JSON.stringify(body), { status, headers: headers(origin) });
}
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const idem = /^[A-Za-z0-9._:-]{8,200}$/;

// The database trigger serializes bids by locking the auction row and validates
// auction status, time window, seller self-bidding and minimum increment.
// This endpoint derives bidder identity exclusively from the verified JWT.
Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response("ok", { headers: headers(origin) });
  if (req.method !== "POST") return reply(405, { error: "Method not allowed" }, origin);
  const authorization = (req.headers.get("Authorization") || "").match(/^Bearer\\s+(.+)$/i);
  if (!authorization) return reply(401, { error: "Authentication required" }, origin);
  const length = Number(req.headers.get("content-length") || "0");
  if (length > 4096) return reply(413, { error: "Request too large" }, origin);

  const url = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !anonKey || !serviceKey) return reply(503, { error: "Auction bidding is not configured" }, origin);

  try {
    const auth = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: "Bearer " + authorization[1] } },
    });
    const { data: { user }, error: authError } = await auth.auth.getUser(authorization[1]);
    if (authError || !user) return reply(401, { error: "Invalid session" }, origin);

    const body = await req.json().catch(() => null);
    const auctionId = String(body?.auction_id || "");
    const amountMinor = body?.amount_minor;
    const idempotencyKey = String(body?.idempotency_key || "");
    if (!uuid.test(auctionId) || !Number.isSafeInteger(amountMinor) || amountMinor <= 0 ||
        !idem.test(idempotencyKey)) {
      return reply(400, { error: "Invalid bid request" }, origin);
    }

    const admin = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await admin.from("cashup_auction_bids").insert({
      auction_id: auctionId,
      bidder_user_id: user.id,
      amount_minor: amountMinor,
      idempotency_key: idempotencyKey,
    }).select("id,amount_minor").single();

    if (error?.code === "23505") {
      const { data: existing, error: lookupError } = await admin
        .from("cashup_auction_bids")
        .select("id,amount_minor")
        .eq("auction_id", auctionId)
        .eq("bidder_user_id", user.id)
        .eq("idempotency_key", idempotencyKey)
        .maybeSingle();
      if (lookupError || !existing) return reply(409, { error: "Bid could not be confirmed" }, origin);
      if (Number(existing.amount_minor) !== amountMinor) {
        return reply(409, { error: "Idempotency key already used with different bid data" }, origin);
      }
      return reply(200, { ok: true, duplicate: true, bid_id: existing.id }, origin);
    }
    if (error || !data) return reply(409, { error: "Bid rejected by auction rules" }, origin);
    return reply(201, { ok: true, accepted: true, bid_id: data.id }, origin);
  } catch {
    return reply(400, { error: "Invalid bid request" }, origin);
  }
});

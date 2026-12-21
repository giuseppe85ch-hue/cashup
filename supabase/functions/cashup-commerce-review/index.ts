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

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response("ok", { headers: headers(origin) });
  if (req.method !== "POST") return reply(405, { error: "Method not allowed" }, origin);
  const authorization = (req.headers.get("Authorization") || "").match(/^Bearer\s+(.+)$/i);
  if (!authorization) return reply(401, { error: "Authentication required" }, origin);

  const url = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !anonKey || !serviceKey) return reply(503, { error: "Commerce review is not configured" }, origin);

  try {
    const raw = await req.text();
    if (new TextEncoder().encode(raw).byteLength > 4096) return reply(413, { error: "Request too large" }, origin);
    const body = JSON.parse(raw);
    const action = String(body?.action || "");
    const recordId = String(body?.record_id || "");
    const kind = String(body?.kind || "");
    if (!uuid.test(recordId) || !["listing", "deal", "auction"].includes(kind)) {
      return reply(400, { error: "Invalid review request" }, origin);
    }
    const actions: Record<string, string[]> = {
      listing: ["publish", "reject", "pause"],
      deal: ["activate", "reject", "pause"],
      auction: ["open", "cancel"],
    };
    if (!actions[kind].includes(action)) return reply(400, { error: "Unsupported review action" }, origin);

    const auth = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: { user }, error: authError } = await auth.auth.getUser(authorization[1]);
    if (authError || !user) return reply(401, { error: "Invalid session" }, origin);
    const roles = Array.isArray(user.app_metadata?.cashup_roles) ? user.app_metadata.cashup_roles : [];
    if (!roles.includes("commerce_moderator")) return reply(403, { error: "Commerce moderator role required" }, origin);

    const admin = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const table = kind === "listing" ? "cashup_listings" : kind === "deal" ? "cashup_deals" : "cashup_auctions";
    const columns = kind === "listing" ? "id,owner_user_id,status"
      : kind === "deal" ? "id,owner_user_id,status,cashback_basis_points"
      : "id,owner_user_id,status,starts_at,ends_at";
    const { data: record, error: readError } = await admin.from(table)
      .select(columns).eq("id", recordId).maybeSingle();
    if (readError || !record) return reply(404, { error: "Commerce record not found" }, origin);
    if (record.owner_user_id === user.id) return reply(403, { error: "Self-review is not allowed" }, origin);

    const now = new Date();
    let nextStatus = "";
    let patch: Record<string, unknown> = {};
    if (kind === "listing") {
      if (record.status !== "review") return reply(409, { error: "Listing is not awaiting review" }, origin);
      if (action === "publish") {
        nextStatus = "published";
        patch = { status: nextStatus, visibility: "public", approved_by: user.id, approved_at: now.toISOString() };
      } else {
        nextStatus = action === "reject" ? "rejected" : "paused";
        patch = { status: nextStatus, visibility: "private", approved_by: null, approved_at: null };
      }
    } else if (kind === "deal") {
      if (record.status !== "review") return reply(409, { error: "Deal is not awaiting review" }, origin);
      if (action === "activate") {
        if (Number(record.cashback_basis_points) > 0 && !roles.includes("finance_operator")) {
          return reply(403, { error: "Finance operator role required for partner-funded cashback" }, origin);
        }
        nextStatus = "active";
        patch = { status: nextStatus, approved_by: user.id, approved_at: now.toISOString() };
      } else {
        nextStatus = action === "reject" ? "rejected" : "paused";
        patch = { status: nextStatus, approved_by: null, approved_at: null };
      }
    } else {
      if (action === "open") {
        if (record.status !== "review") return reply(409, { error: "Auction is not awaiting review" }, origin);
        const starts = new Date(record.starts_at);
        const ends = new Date(record.ends_at);
        if (!Number.isFinite(starts.getTime()) || !Number.isFinite(ends.getTime()) || ends <= now) {
          return reply(409, { error: "Auction time window has expired or is invalid" }, origin);
        }
        if (starts > now) return reply(409, { error: "Auction opening automation is not active; retry when the start time is reached" }, origin);
        nextStatus = "open";
      } else {
        if (!["draft", "review", "scheduled"].includes(record.status)) {
          return reply(409, { error: "Auction cannot be cancelled from its current state" }, origin);
        }
        nextStatus = "cancelled";
      }
      patch = { status: nextStatus };
    }

    const { data: updated, error: updateError } = await admin.from(table)
      .update(patch).eq("id", recordId).eq("status", record.status)
      .select("id,status").maybeSingle();
    if (updateError || !updated) return reply(409, { error: "Review action rejected by commerce rules" }, origin);
    return reply(200, { ok: true, kind, record_id: updated.id, status: updated.status }, origin);
  } catch {
    return reply(400, { error: "Invalid commerce review request" }, origin);
  }
});

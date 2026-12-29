import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigins = new Set(["https://cashup-859.pages.dev", "http://localhost:8081", "http://localhost:19006"]);
const corsHeaders = (origin: string | null) => ({
  "Access-Control-Allow-Origin": origin && allowedOrigins.has(origin) ? origin : "https://cashup-859.pages.dev",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
  "Content-Type": "application/json",
});
function reply(status: number, body: Record<string, unknown>, origin: string | null) {
  return new Response(JSON.stringify(body), { status, headers: corsHeaders(origin) });
}

// JWT verification remains enabled. Moderator authority is read only from
// server-managed app_metadata.cashup_roles; user-editable user_metadata is never trusted.
Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(origin) });
  if (req.method !== "POST") return reply(405, { error: "Method not allowed" }, origin);
  const match = (req.headers.get("Authorization") || "").match(/^Bearer\s+(.+)$/i);
  if (!match) return reply(401, { error: "Authentication required" }, origin);

  const url = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !anonKey || !serviceKey) return reply(503, { error: "Moderation is not configured" }, origin);

  try {
    const auth = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: `Bearer ${match[1]}` } },
    });
    const { data: { user }, error } = await auth.auth.getUser(match[1]);
    if (error || !user) return reply(401, { error: "Invalid session" }, origin);
    const roles = user.app_metadata?.cashup_roles;
    if (!Array.isArray(roles) || !roles.includes("content_moderator")) {
      return reply(403, { error: "Moderator role required" }, origin);
    }

    const body = await req.json().catch(() => null);
    const recordId = String(body?.record_id || "");
    const decision = String(body?.decision || "");
    const reason = String(body?.reason || "");
    const visibility = String(body?.visibility || "public");
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(recordId) ||
        !["approve", "reject", "pause"].includes(decision) ||
        reason.length > 1000 ||
        !["public", "unlisted"].includes(visibility)) {
      return reply(400, { error: "Invalid moderation request" }, origin);
    }

    const admin = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error: moderationError } = await admin.rpc("cashup_moderate_module_record", {
      p_record_id: recordId,
      p_decision: decision,
      p_reason: reason,
      p_visibility: visibility,
      p_moderator_user_id: user.id,
    });
    if (moderationError) return reply(409, { error: "Moderation decision was not applied" }, origin);
    return reply(200, { ok: true, result: data }, origin);
  } catch {
    return reply(400, { error: "Invalid moderation request" }, origin);
  }
});

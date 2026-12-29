import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigins = new Set(["https://cashup-859.pages.dev", "http://localhost:8081", "http://localhost:19006"]);
const corsHeaders = (origin: string | null) => ({
  "Access-Control-Allow-Origin": origin && allowedOrigins.has(origin) ? origin : "https://cashup-859.pages.dev",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Vary": "Origin",
  "Content-Type": "application/json",
});
function reply(status: number, body: Record<string, unknown>, origin: string | null) {
  return new Response(JSON.stringify(body), { status, headers: corsHeaders(origin) });
}

// This endpoint exposes pending submissions and published records only to server-provisioned content_moderator accounts.
Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(origin) });
  if (req.method !== "GET") return reply(405, { error: "Method not allowed" }, origin);
  const match = (req.headers.get("Authorization") || "").match(/^Bearer\s+(.+)$/i);
  if (!match) return reply(401, { error: "Authentication required" }, origin);
  const url = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !anonKey || !serviceKey) return reply(503, { error: "Moderation queue is not configured" }, origin);

  try {
    const auth = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: `Bearer ${match[1]}` } },
    });
    const { data: { user }, error } = await auth.auth.getUser(match[1]);
    if (error || !user) return reply(401, { error: "Invalid session" }, origin);
    const roles = user.app_metadata?.cashup_roles;
    if (!Array.isArray(roles) || !roles.includes("content_moderator")) return reply(403, { error: "Moderator role required" }, origin);

    const admin = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const requestedStatus = new URL(req.url).searchParams.get("status") || "pending";
    if (requestedStatus !== "pending" && requestedStatus !== "published") return reply(400, { error: "Invalid queue status" }, origin);
    let query = admin.from("cashup_module_records")
      .select("id,module_key,record_type,title,description,status,visibility,created_at,updated_at")
      .eq("status", requestedStatus);
    if (requestedStatus === "pending") query = query.eq("visibility", "private");
    const { data, error: queryError } = await query.order("created_at", { ascending: true }).limit(100);
    if (queryError) return reply(503, { error: "Moderation queue is unavailable" }, origin);
    return reply(200, { ok: true, status: requestedStatus, records: data || [] }, origin);
  } catch {
    return reply(400, { error: "Unable to load moderation queue" }, origin);
  }
});

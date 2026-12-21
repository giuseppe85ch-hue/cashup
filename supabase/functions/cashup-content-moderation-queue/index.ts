import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Content-Type": "application/json",
};
function reply(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), { status, headers });
}

// This endpoint exposes pending submissions only to server-provisioned moderators.
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "GET") return reply(405, { error: "Method not allowed" });
  const match = (req.headers.get("Authorization") || "").match(/^Bearer\s+(.+)$/i);
  if (!match) return reply(401, { error: "Authentication required" });
  const url = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !anonKey || !serviceKey) return reply(503, { error: "Moderation queue is not configured" });

  try {
    const auth = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: `Bearer ${match[1]}` } },
    });
    const { data: { user }, error } = await auth.auth.getUser(match[1]);
    if (error || !user) return reply(401, { error: "Invalid session" });
    if (user.app_metadata?.cashup_role !== "moderator") return reply(403, { error: "Moderator role required" });

    const admin = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const requestedStatus = new URL(req.url).searchParams.get("status") || "pending";
    if (requestedStatus !== "pending" && requestedStatus !== "published") return reply(400, { error: "Invalid queue status" });
    let query = admin.from("cashup_module_records")
      .select("id,module_key,record_type,title,description,status,visibility,created_at,updated_at")
      .eq("status", requestedStatus);
    if (requestedStatus === "pending") query = query.eq("visibility", "private");
    const { data, error: queryError } = await query.order("created_at", { ascending: true }).limit(100);
    if (queryError) return reply(503, { error: "Moderation queue is unavailable" });
    return reply(200, { ok: true, status: requestedStatus, records: data || [] });
  } catch {
    return reply(400, { error: "Unable to load moderation queue" });
  }
});

import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const allowedOrigins = new Set([
  "https://cashup-859.pages.dev",
  "http://localhost:8081",
  "http://localhost:19006",
]);
const corsHeaders = (origin: string | null) => ({
  "Access-Control-Allow-Origin": origin && allowedOrigins.has(origin) ? origin : "https://cashup-859.pages.dev",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Vary": "Origin",
});
const json = (body: unknown, status = 200, origin: string | null = null) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders(origin), "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(origin) });
  if (!["GET", "POST"].includes(req.method)) return json({ error: "Method not allowed" }, 405, origin);

  const authorization = req.headers.get("authorization") || "";
  const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return json({ error: "Authentication required" }, 401, origin);

  const url = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !anonKey || !serviceKey) return json({ error: "Trust review service is not configured" }, 503, origin);

  const authClient = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: authData, error: authError } = await authClient.auth.getUser(token);
  const user = authData?.user;
  if (authError || !user) return json({ error: "Invalid session" }, 401, origin);
  const roles = user.app_metadata?.cashup_roles;
  if (!Array.isArray(roles) || !roles.includes("trust_moderator")) {
    return json({ error: "Moderator access required" }, 403, origin);
  }

  const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  if (req.method === "GET") {
    const { data, error } = await admin.from("cashup_trust_reports")
      .select("id,reporter_user_id,category,module_key,target_reference,summary,details,status,created_at,updated_at")
      .order("created_at", { ascending: false }).limit(100);
    if (error) return json({ error: "Unable to load reports" }, 500, origin);
    const ids = (data || []).map((item) => item.id);
    const { data: events, error: eventError } = ids.length
      ? await admin.from("cashup_trust_report_events")
          .select("report_id,from_status,to_status,note,created_at")
          .in("report_id", ids).order("created_at", { ascending: true })
      : { data: [], error: null };
    if (eventError) return json({ error: "Unable to load review history" }, 500, origin);
    return json({ reports: data || [], events: events || [] }, 200, origin);
  }

  const rawBody = await req.text();
  if (new TextEncoder().encode(rawBody).length > 8192) return json({ error: "Request too large" }, 413, origin);
  let body: Record<string, unknown>;
  try { body = JSON.parse(rawBody); } catch { return json({ error: "Invalid JSON" }, 400, origin); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "Invalid request body" }, 400, origin);
  const reportId = typeof body.report_id === "string" ? body.report_id : "";
  const status = typeof body.status === "string" ? body.status : "";
  const note = typeof body.note === "string" ? body.note : null;
  if (!/^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(reportId) ||
      !["triage", "investigating", "actioned", "dismissed", "closed"].includes(status) ||
      (note !== null && note.length > 1000)) {
    return json({ error: "Invalid review request" }, 400, origin);
  }
  const { data, error } = await admin.rpc("cashup_trust_review_report", {
    p_report_id: reportId,
    p_actor_user_id: user.id,
    p_new_status: status,
    p_note: note,
  });
  if (error) return json({ error: "Review transition rejected" }, 409, origin);
  return json(data, 200, origin);
});

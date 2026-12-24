import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const DEFAULT_ALLOWED_ORIGINS = ["https://cashup-859.pages.dev"];

function allowedOrigins(): Set<string> {
  const configured = (Deno.env.get("CASHUP_ALLOWED_ORIGINS") || "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  const values = configured.length ? configured : DEFAULT_ALLOWED_ORIGINS;
  const origins = new Set<string>();
  for (const value of values) {
    try {
      const parsed = new URL(value);
      if ((parsed.protocol === "https:" || parsed.hostname === "localhost") &&
          parsed.origin === value && value !== "*") {
        origins.add(parsed.origin);
      }
    } catch {
      // Ignore malformed origin entries; never broaden the policy to '*'.
    }
  }
  return origins;
}

function corsHeaders(origin: string | null): Headers {
  const headers = new Headers({
    "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Max-Age": "600",
    "Vary": "Origin",
    "Content-Type": "application/json",
  });
  if (origin && allowedOrigins().has(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
  }
  return headers;
}

function reply(status: number, body: Record<string, unknown>, headers: Headers) {
  return new Response(JSON.stringify(body), { status, headers });
}

// Keep platform JWT verification enabled. The function independently resolves the
// bearer token to a user before using the server-only service role for deletion.
Deno.serve(async (req) => {
  const origin = req.headers.get("Origin");
  const headers = corsHeaders(origin);
  if (origin && !headers.has("Access-Control-Allow-Origin")) {
    return reply(403, { error: "Origin not allowed" }, headers);
  }
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return reply(405, { error: "Method not allowed" }, headers);

  const authorization = req.headers.get("Authorization") || "";
  const tokenMatch = authorization.match(/^Bearer\\s+(.+)$/i);
  if (!tokenMatch) return reply(401, { error: "Authentication required" }, headers);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    return reply(503, { error: "Account deletion is not configured" }, headers);
  }

  try {
    const authClient = createClient(supabaseUrl, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: `Bearer ${tokenMatch[1]}` } },
    });
    const { data: { user }, error: authError } = await authClient.auth.getUser(tokenMatch[1]);
    if (authError || !user) return reply(401, { error: "Invalid session" }, headers);

    const body = await req.json().catch(() => null);
    if (!body || body.confirm !== true || body.user_id !== user.id) {
      return reply(400, { error: "Explicit account deletion confirmation required" }, headers);
    }

    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error: revokeError } = await admin.auth.admin.signOut(tokenMatch[1], "global");
    if (revokeError) {
      return reply(500, { error: "Account sessions could not be revoked" }, headers);
    }

    const { error: deleteError } = await admin.auth.admin.deleteUser(user.id);
    if (deleteError) {
      return reply(500, { error: "Account deletion could not be completed" }, headers);
    }

    return reply(200, { ok: true, deleted: true }, headers);
  } catch (_error) {
    return reply(400, { error: "Invalid account deletion request" }, headers);
  }
});

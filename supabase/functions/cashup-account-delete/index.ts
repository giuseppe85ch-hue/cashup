import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

function reply(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), { status, headers });
}

// Keep platform JWT verification enabled. The function independently resolves the
// bearer token to a user before using the server-only service role for deletion.
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "POST") return reply(405, { error: "Method not allowed" });

  const authorization = req.headers.get("Authorization") || "";
  const tokenMatch = authorization.match(/^Bearer\s+(.+)$/i);
  if (!tokenMatch) return reply(401, { error: "Authentication required" });

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    return reply(503, { error: "Account deletion is not configured" });
  }

  try {
    const authClient = createClient(supabaseUrl, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { Authorization: `Bearer ${tokenMatch[1]}` } },
    });
    const { data: { user }, error: authError } = await authClient.auth.getUser(tokenMatch[1]);
    if (authError || !user) return reply(401, { error: "Invalid session" });

    const body = await req.json().catch(() => null);
    if (!body || body.confirm !== true || body.user_id !== user.id) {
      return reply(400, { error: "Explicit account deletion confirmation required" });
    }

    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error: revokeError } = await admin.auth.admin.signOut(tokenMatch[1], "global");
    if (revokeError) {
      return reply(500, { error: "Account sessions could not be revoked" });
    }

    const { error: deleteError } = await admin.auth.admin.deleteUser(user.id);
    if (deleteError) {
      return reply(500, { error: "Account deletion could not be completed" });
    }

    return reply(200, { ok: true, deleted: true });
  } catch (_error) {
    return reply(400, { error: "Invalid account deletion request" });
  }
});

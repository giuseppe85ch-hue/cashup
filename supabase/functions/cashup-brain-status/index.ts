import { withSupabase } from "npm:@supabase/server@1";
const ALLOWED_ORIGIN = "https://cashup-859.pages.dev";
const corsHeaders = {
  "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
  "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Vary": "Origin",
  "Content-Type": "application/json",
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: corsHeaders });
export default {
  fetch: async (req: Request) => {
    const origin = req.headers.get("origin");
    if (origin && origin !== ALLOWED_ORIGIN) return new Response("Forbidden origin", { status: 403 });
    if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
    if (req.method !== "GET") return json({ error: "method_not_allowed" }, 405);
    return withSupabase({ auth: "user" }, async (_request, ctx) => {
      const userId = ctx.userClaims?.id;
      if (!userId) return json({ error: "unauthorized" }, 401);
      if (ctx.userClaims?.aal !== "aal2") return json({ error: "mfa_aal2_required" }, 403);
      const { data: founder, error: founderError } = await ctx.supabase.from("brain_founders")
        .select("user_id").eq("user_id", userId).eq("active", true).maybeSingle();
      if (founderError || !founder) return json({ error: "founder_access_required" }, 403);
      const [{ data: settings, error: settingsError }, { data: agents, error: agentsError },
        { count: memoryCount, error: memoryError }] = await Promise.all([
        ctx.supabase.from("brain_settings").select("setting_key, setting_value"),
        ctx.supabase.from("brain_agents").select("status"),
        ctx.supabase.from("brain_memory").select("id", { count: "exact", head: true }),
      ]);
      if (settingsError || agentsError || memoryError) return json({ error: "status_read_failed" }, 503);
      const agentCounts: Record<string, number> = {};
      for (const agent of agents ?? []) agentCounts[agent.status] = (agentCounts[agent.status] ?? 0) + 1;
      const settingMap = Object.fromEntries((settings ?? []).map(item => [item.setting_key, item.setting_value]));
      return json({
        service: "CASHUP BRAIN", mode: "read_only_status", authenticated: true,
        founder_access: true, status: "ok", agents_total: (agents ?? []).length,
        agents_by_status: agentCounts, memories: memoryCount ?? 0,
        safeguards: {
          autonomy_enabled: settingMap.autonomy_enabled ?? false,
          emergency_stop: settingMap.emergency_stop ?? true,
          max_automated_spend_eur: settingMap.max_automated_spend_eur ?? 0,
          human_approval_financial: settingMap.require_human_approval_for_financial_actions ?? true,
          human_approval_high_risk: settingMap.require_human_approval_for_high_risk ?? true,
        },
        generated_at: new Date().toISOString(),
      });
    })(req);
  },
};
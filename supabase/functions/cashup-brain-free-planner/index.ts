import { withSupabase } from "npm:@supabase/server@1";
const ALLOWED_ORIGIN = "https://cashup-859.pages.dev";
const corsHeaders = {
  "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
  "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
  "Content-Type": "application/json",
};
const ROLE_MAP: Record<string, string[]> = {
  product: ["product_management", "product_strategy", "qa_release"],
  engineering: ["engineering", "security", "qa_release"],
  security: ["security", "privacy_data", "compliance"],
  data: ["analytics", "data_governance", "research_intelligence"],
  international: ["international", "legal_compliance", "product_strategy"],
  legal: ["legal_compliance", "compliance", "privacy_data"],
  operations: ["operations", "orchestrator", "qa_release"],
  general: ["orchestrator", "founder_assistant", "operations"],
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: corsHeaders });
export default {
  fetch: async (req: Request) => {
    const origin = req.headers.get("origin");
    if (origin && origin !== ALLOWED_ORIGIN) return new Response("Forbidden origin", { status: 403 });
    if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
    if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
    return withSupabase({ auth: "user" }, async (_request, ctx) => {
      const userId = ctx.userClaims?.id;
      if (!userId) return json({ error: "unauthorized" }, 401);
      if (ctx.userClaims?.aal !== "aal2") return json({ error: "mfa_aal2_required" }, 403);
      const { data: founder, error: founderError } = await ctx.supabase.from("brain_founders")
        .select("user_id, active").eq("user_id", userId).maybeSingle();
      if (founderError || !founder?.active) return json({ error: "active_founder_access_required" }, 403);
      let input: Record<string, unknown>;
      try { input = await req.json(); } catch { return json({ error: "invalid_json" }, 400); }
      const title = typeof input.title === "string" ? input.title.trim() : "";
      const description = typeof input.description === "string" ? input.description.trim() : "";
      const sector = typeof input.sector === "string" ? input.sector.trim().toLowerCase() : "general";
      if (title.length < 3 || title.length > 160 || description.length > 4000)
        return json({ error: "invalid_task_input", limits: { title: "3-160 characters", description: "max 4000 characters" } }, 400);
      const { data: settings, error: settingsError } = await ctx.supabase.from("brain_settings")
        .select("setting_key, setting_value").in("setting_key", ["autonomy_enabled", "emergency_stop", "max_automated_spend_eur"]);
      if (settingsError) return json({ error: "settings_read_failed" }, 503);
      const config = Object.fromEntries((settings ?? []).map(row => [row.setting_key, row.setting_value]));
      const emergencyStop = config.emergency_stop !== false;
      const autonomyEnabled = config.autonomy_enabled === true;
      const selected = ROLE_MAP[sector] ?? ROLE_MAP.general;
      const { data: available, error: agentsError } = await ctx.supabase.from("brain_agents")
        .select("agent_key, display_name, permission_level, status").in("agent_key", selected);
      if (agentsError) return json({ error: "agent_roster_read_failed" }, 503);
      const roster = new Map((available ?? []).map(agent => [agent.agent_key, agent]));
      const assignments = selected.map(key => roster.get(key))
        .filter(agent => agent && agent.permission_level === "read_only")
        .map(agent => ({ agent_key: agent.agent_key, name: agent.display_name,
          role_status: agent.status, action: "review_and_propose_only" }));
      return json({
        service: "CASHUP BRAIN Free Rules Planner", mode: "dry_run_only",
        task: { title, description, sector }, proposed_agents: assignments,
        proposed_steps: ["Analizzare il testo e i requisiti forniti.", "Preparare una lista di verifiche e rischi.", "Restituire una proposta da sottoporre al fondatore."],
        execution: { executed: false, database_changed: false, external_services_called: false,
          ai_model_used: false, estimated_external_spend_eur: 0, autonomy_enabled: autonomyEnabled,
          emergency_stop: emergencyStop, reason: emergencyStop ? "emergency_stop_enabled" :
            (!autonomyEnabled ? "autonomy_disabled" : "dry_run_mode_is_enforced") },
        note: "Motore deterministico gratuito: non è un modello AI generativo e non esegue azioni.",
        generated_at: new Date().toISOString(),
      });
    })(req);
  },
};
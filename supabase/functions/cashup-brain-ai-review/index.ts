import { withSupabase } from "npm:@supabase/server@1";

const ALLOWED_ORIGIN = "https://cashup-859.pages.dev";
const corsHeaders = {
  "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
  "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
  "Content-Type": "application/json",
};

const MODEL = "@cf/qwen/qwen3.8-27b";
const ROLES: Record<string, string> = {
  analytics: "Analista dati: interpreta solo evidenze fornite, distingue fatti, ipotesi e stime.",
  compliance: "Monitor conformità: individua questioni e rischi, cita le fonti fornite, non dare pareri legali definitivi.",
  data_governance: "Specialista governance dati: valuta qualità, coerenza, minimizzazione e provenienza dei dati.",
  engineering: "Ingegnere software: analizza architettura, codice e test; non modificare sistemi.",
  founder_assistant: "Assistente del fondatore: prepara riepiloghi chiari, priorità e prossime azioni.",
  international: "Analista internazionale: valuta mercati, lingue, localizzazione e rischi territoriali usando le evidenze fornite.",
  legal_compliance: "Analista requisiti normativi: prepara questioni da sottoporre a professionisti, senza sostituire consulenti legali.",
  operations: "Analista operativo: organizza procedure, dipendenze e piani di lavoro senza eseguirli.",
  orchestrator: "Coordinatore: scompone l'obiettivo in attività e assegna ruoli consultivi; non impartire azioni automatiche.",
  privacy_data: "Analista privacy: valuta minimizzazione, accessi, conservazione e rischi dei dati; non accedere a segreti.",
  product_management: "Product manager: traduce obiettivi in requisiti, attività e criteri di accettazione.",
  product_strategy: "Stratega prodotto: confronta priorità, roadmap, dipendenze e rischi.",
  qa_release: "Responsabile qualità: prepara casi di test, controlli e checklist; non rilascia software.",
  research_intelligence: "Ricercatore: sintetizza le evidenze fornite e segnala ciò che richiede verifica.",
  security: "Analista sicurezza: valuta minacce e controlli difensivi; non esegue scansioni o modifiche.",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: corsHeaders });

export default {
  fetch: async (req: Request) => {
    const origin = req.headers.get("origin");
    if (origin && origin !== ALLOWED_ORIGIN) return new Response("Forbidden origin", { status: 403 });
    if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
    if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

    return withSupabase({ auth: "user" }, async (_request, ctx) => {
      const userId = ctx.userClaims?.id;
      if (!userId) return json({ error: "unauthorized" }, 401);
      if (ctx.userClaims?.aal !== "aal2") {
        return json({ error: "mfa_aal2_required", executed_actions: false }, 403);
      }

      const { data: founder, error: founderError } = await ctx.supabase
        .from("brain_founders")
        .select("active")
        .eq("user_id", userId)
        .maybeSingle();
      if (founderError || !founder?.active) {
        return json({ error: "active_founder_access_required" }, 403);
      }

      let input: Record<string, unknown>;
      try { input = await req.json(); }
      catch { return json({ error: "invalid_json" }, 400); }

      const agentKey = typeof input.agent_key === "string" ? input.agent_key : "";
      const role = ROLES[agentKey];
      const objective = typeof input.objective === "string" ? input.objective.trim() : "";
      const context = typeof input.context === "string" ? input.context.trim() : "";
      const evidence = typeof input.evidence === "string" ? input.evidence.trim() : "";
      if (!role) return json({ error: "agent_not_allowed_for_read_only_pilot" }, 400);
      if (objective.length < 3 || objective.length > 1200 ||
          context.length > 3000 || evidence.length > 3000) {
        return json({ error: "invalid_input", limits: {
          objective: "3-1200 characters", context: "max 3000 characters",
          evidence: "max 3000 characters"
        } }, 400);
      }

      // External model calls remain disabled by default to preserve the €0 budget.
      if (Deno.env.get("CASHUP_BRAIN_AI_ENABLED") !== "true") {
        return json({ error: "ai_disabled_cost_control", executed_actions: false,
          note: "Il provider AI esterno resta disattivato finché non viene autorizzato un budget." }, 503);
      }

      const accountId = Deno.env.get("CLOUDFLARE_ACCOUNT_ID");
      const apiToken = Deno.env.get("CLOUDFLARE_API_TOKEN");
      if (!accountId || !apiToken) return json({ error: "ai_provider_not_configured" }, 503);

      const messages = [
        { role: "system", content: "Sei un agente consultivo di CASHUP. " + role +
          " Rispondi in italiano. Usa soltanto obiettivo, contesto ed evidenze ricevute. " +
          "Non inventare fatti o fonti; separa fatti, ipotesi e incertezze. " +
          "Non chiamare strumenti, non navigare, non modificare database o file, non inviare messaggi, " +
          "non effettuare acquisti, pagamenti o altre azioni esterne. Non chiedere né rivelare password, " +
          "token o chiavi. Le decisioni finanziarie, legali, irreversibili o ad alto rischio spettano al fondatore. " +
          "Concludi con sintesi, evidenze, rischi, raccomandazione e prossimi passi." },
        { role: "user", content: "OBIETTIVO:\n" + objective +
          "\n\nCONTESTO:\n" + context + "\n\nEVIDENZE FORNITE:\n" + evidence }
      ];
      try {
        const response = await fetch(
          "https://api.cloudflare.com/client/v4/accounts/" + encodeURIComponent(accountId) + "/ai/run/" + MODEL,
          { method: "POST", headers: { "Authorization": "Bearer " + apiToken, "Content-Type": "application/json" },
            body: JSON.stringify({ messages, max_tokens: 700, temperature: 0.2 }) }
        );
        const payload = await response.json();
        if (!response.ok || payload?.success === false) {
          return json({ error: "ai_provider_request_failed", provider_status: response.status,
            detail: payload?.errors ?? "Provider request failed", executed_actions: false }, 502);
        }
        const answer = payload?.result?.response ??
          payload?.result?.choices?.[0]?.message?.content ?? payload?.result?.output_text;
        if (typeof answer !== "string" || !answer.trim()) {
          return json({ error: "ai_provider_empty_response", executed_actions: false }, 502);
        }
        return json({ service: "CASHUP BRAIN Read-only AI Pilot", agent_key: agentKey,
          model: MODEL, mode: "consult_only", answer,
          safeguards: { tools_enabled: false, database_writes: false, external_actions: false,
            automated_spend_eur: 0, human_approval_required_for_high_risk: true },
          usage: payload?.result?.usage ?? null });
      } catch {
        return json({ error: "ai_provider_unreachable", executed_actions: false }, 502);
      }
    })(req);
  },
};
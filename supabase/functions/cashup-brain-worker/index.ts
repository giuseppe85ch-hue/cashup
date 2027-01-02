import { createClient } from "npm:@supabase/supabase-js@2";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

async function constantTimeEqual(a: string, b: string): Promise<boolean> {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(a)),
    crypto.subtle.digest("SHA-256", enc.encode(b)),
  ]);
  const x = new Uint8Array(ha), y = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

type Job = {
  id: string;
  division_id: number;
  task_type: string;
  payload: Record<string, unknown>;
  priority: number;
  attempts: number;
  lease_token: string;
};

const DIVISION_NAMES: Record<number, string> = {
  1: "core_platform_identity", 2: "movement_steps", 3: "rewards_wallet",
  4: "main_games", 5: "mini_games", 6: "tournaments_competition",
  7: "market_seller_deals", 8: "luxury_collectibles", 9: "live_events",
  10: "social_community", 11: "creator_media", 12: "ai_brain_agents",
  13: "auto_motorsports", 14: "fishing_outdoor", 15: "kids_family",
  16: "sports_performance", 17: "simulation_education", 18: "travel_local",
  19: "food_restaurants", 20: "home_living_energy", 21: "jobs_opportunities",
  22: "finance_payments", 23: "education_skills", 24: "fragrance_daily",
  25: "machines_mobility", 26: "electronics_technology", 27: "electric_powertrain",
  28: "advertising_publishers", 29: "affiliate_partners", 30: "internationalization",
  31: "trust_safety_legal", 32: "customization_workshop", 33: "maps_discovery",
};

function executeAllowlistedTask(job: Job): Record<string, unknown> {
  const division = DIVISION_NAMES[job.division_id];
  if (!division) throw new Error("unknown_division");
  const title = typeof job.payload.title === "string" ? job.payload.title.trim() : "";
  const description = typeof job.payload.description === "string" ? job.payload.description.trim() : "";
  if (title.length < 3 || title.length > 160 || description.length > 4000) {
    throw new Error("invalid_review_payload");
  }
  if (job.task_type === "cashup.task.review" || job.task_type === "cashup.division.review") {
    let assignedModuleIds: string[] = [];
    let acceptanceCriteria: string[] = [];
    if (job.task_type === "cashup.division.review") {
      const rawModuleIds = job.payload.module_ids;
      const rawAcceptance = job.payload.acceptance_criteria;
      if (!Array.isArray(rawModuleIds) || rawModuleIds.length > 89 ||
          !rawModuleIds.every((item) => typeof item === "string" && /^[a-z0-9-]{1,80}$/.test(item)) ||
          !Array.isArray(rawAcceptance) || rawAcceptance.length === 0 || rawAcceptance.length > 20 ||
          !rawAcceptance.every((item) => typeof item === "string" && item.trim().length > 0 && item.length <= 240)) {
        throw new Error("invalid_division_review_scope_payload");
      }
      assignedModuleIds = rawModuleIds as string[];
      acceptanceCriteria = rawAcceptance as string[];
    }
    return {
      outcome: "division_review_prepared", division_id: job.division_id, division,
      title, description, assigned_role: "specialist_agent",
      assigned_module_ids: assignedModuleIds, acceptance_criteria: acceptanceCriteria,
      checks: ["requirements_present", "scope_and_acceptance_criteria_required",
        "security_and_privacy_review_required", "cost_and_owner_approval_required_before_external_actions"],
      execution_boundary: "deterministic_review_only", external_services_called: false,
      ai_model_used: false, spend_eur: 0,
    };
  }
  if (job.task_type === "cashup.supervisor.review") {
    const rawEvidence = job.payload.evidence;
    const rawAcceptance = job.payload.acceptance_criteria;
    if (!Array.isArray(rawEvidence) || !rawEvidence.every((item) => typeof item === "string" && item.trim().length > 0) ||
        !Array.isArray(rawAcceptance) || rawAcceptance.length === 0 ||
        !rawAcceptance.every((item) => typeof item === "string" && item.trim().length > 0)) {
      throw new Error("invalid_supervisor_evidence_payload");
    }
    const evidence = rawEvidence as string[];
    const acceptance = rawAcceptance as string[];
    const missing = acceptance.filter((item) => !evidence.includes(item));
    return {
      outcome: missing.length === 0 && acceptance.length > 0 ? "supervisor_review_ready" : "supervisor_review_blocked",
      division_id: job.division_id, division, title,
      assigned_role: "division_supervisor", evidence_count: evidence.length,
      acceptance_criteria_count: acceptance.length, unmet_criteria: missing,
      human_signoff_required: true, production_change_authorized: false,
      external_services_called: false, ai_model_used: false, spend_eur: 0,
    };
  }
  throw new Error("unsupported_task_type");
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  const supplied = req.headers.get("x-cashup-worker-secret") ?? "";
  const expected = Deno.env.get("CASHUP_BRAIN_WORKER_SECRET") ?? "";
  if (expected.length < 32 || !(await constantTimeEqual(supplied, expected))) {
    return json({ error: "worker_authentication_failed" }, 401);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  if (!supabaseUrl || !serviceRoleKey) return json({ error: "worker_configuration_missing" }, 503);
  const client = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });

  let body: Record<string, unknown> = {};
  try { body = await req.json(); } catch { return json({ error: "invalid_json" }, 400); }
  const requested = Number(body.limit ?? 1);
  if (!Number.isInteger(requested) || requested < 1 || requested > 5) {
    return json({ error: "invalid_limit", allowed: "1-5" }, 400);
  }
  const { data: reaped, error: reapError } = await client.rpc("cashup_brain_reap_expired_jobs", { p_limit: 50 });
  if (reapError) return json({ error: "lease_recovery_failed" }, 503);
  const workerId = Deno.env.get("CASHUP_BRAIN_WORKER_ID") ?? "";
  if (!/^[A-Za-z0-9_.:-]{3,120}$/.test(workerId)) {
    return json({ error: "worker_identity_configuration_missing" }, 503);
  }
  const { data: jobs, error: claimError } = await client.rpc("cashup_brain_claim_jobs", {
    p_worker_id: workerId, p_limit: requested, p_lease_seconds: 120,
  });
  if (claimError) return json({ error: "claim_failed", detail: claimError.message }, 503);

  const outcomes: Array<Record<string, unknown>> = [];
  for (const job of (jobs ?? []) as Job[]) {
    try {
      const result = executeAllowlistedTask(job);
      const { data: completed, error } = await client.rpc("cashup_brain_complete_job", {
        p_job_id: job.id, p_worker_id: workerId, p_lease_token: job.lease_token, p_result: result,
      });
      outcomes.push({ job_id: job.id, status: error ? "completion_error" : (completed ? "succeeded" : "lease_rejected") });
    } catch (error) {
      const message = error instanceof Error ? error.message : "worker_failure";
      const { data: failed, error: failError } = await client.rpc("cashup_brain_fail_job", {
        p_job_id: job.id, p_worker_id: workerId, p_lease_token: job.lease_token,
        p_error: message, p_retry_seconds: 60,
      });
      outcomes.push({ job_id: job.id, status: failError ? "failure_record_error" : (failed ?? "lease_rejected"), error: message });
    }
  }
  return json({ service: "CASHUP BRAIN worker", worker_id: workerId, reaped: reaped ?? 0, claimed: (jobs ?? []).length, outcomes,
    execution: "allowlisted_deterministic_handlers_only", ai_model_used: false, external_services_called: false, spend_eur: 0 });
});

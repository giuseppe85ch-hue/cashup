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

function executeAllowlistedTask(job: Job): Record<string, unknown> {
  if (job.task_type !== "cashup.task.review") {
    throw new Error("unsupported_task_type");
  }
  const title = typeof job.payload.title === "string" ? job.payload.title.trim() : "";
  const description = typeof job.payload.description === "string" ? job.payload.description.trim() : "";
  if (title.length < 3 || title.length > 160 || description.length > 4000) {
    throw new Error("invalid_review_payload");
  }
  return {
    outcome: "review_prepared",
    division_id: job.division_id,
    title,
    description,
    checks: [
      "requirements_present",
      "scope_and_acceptance_criteria_required",
      "security_and_privacy_review_required",
      "cost_and_owner_approval_required_before_external_actions",
    ],
    execution_boundary: "deterministic_review_only",
    external_services_called: false,
    ai_model_used: false,
    spend_eur: 0,
  };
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
  const workerId = "cashup-edge-" + crypto.randomUUID();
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
  return json({ service: "CASHUP BRAIN worker", worker_id: workerId, claimed: (jobs ?? []).length, outcomes,
    execution: "allowlisted_deterministic_handlers_only", ai_model_used: false, external_services_called: false, spend_eur: 0 });
});

/**
 * CASHUP BRAIN deterministic orchestration core.
 * Planning only: never calls a model, writes to Supabase, or performs side effects.
 */
import fs from "node:fs";

const SAFE_STATES = new Set(["designed", "validated", "staged", "operational", "productive"]);

export function validateRegistry(registry) {
  if (!registry || !Array.isArray(registry.agents)) throw new Error("invalid_registry");
  const ids = new Set();
  for (const agent of registry.agents) {
    if (!agent?.id || !agent?.role || ids.has(agent.id)) throw new Error("invalid_or_duplicate_agent");
    ids.add(agent.id);
    if (!SAFE_STATES.has(agent.status)) throw new Error("invalid_agent_lifecycle");
    if (agent.enabled !== false || (agent.tools ?? []).length || (agent.permissions ?? []).length) {
      throw new Error("planner_refuses_enabled_or_tooled_registry");
    }
    if (agent.budget?.approved !== false || Number(agent.budget?.monthlyLimit ?? 0) !== 0) {
      throw new Error("planner_refuses_unapproved_budget");
    }
  }
  return { count: registry.agents.length, unique: ids.size };
}

export function buildPlan({ registry, jobs, maxAssignmentsPerJob = 5 }) {
  validateRegistry(registry);
  if (!Array.isArray(jobs) || jobs.length > 500) throw new Error("invalid_jobs");
  if (!Number.isInteger(maxAssignmentsPerJob) || maxAssignmentsPerJob < 1 || maxAssignmentsPerJob > 10) {
    throw new Error("invalid_assignment_limit");
  }
  const seen = new Set();
  const assignments = [];
  const unassigned = [];
  for (const job of jobs) {
    if (!job?.id || seen.has(job.id)) throw new Error("missing_or_duplicate_job_id");
    seen.add(job.id);
    const roles = Array.isArray(job.requiredRoles) ? [...new Set(job.requiredRoles)] : [];
    if (!roles.length || roles.some(role => typeof role !== "string" || !role.trim())) {
      unassigned.push({ jobId: job.id, reason: "requiredRoles_missing" });
      continue;
    }
    const candidates = registry.agents
      .filter(agent => roles.includes(agent.role))
      .sort((a, b) => a.id.localeCompare(b.id))
      .slice(0, maxAssignmentsPerJob);
    if (!candidates.length) unassigned.push({ jobId: job.id, reason: "no_matching_profile" });
    for (const agent of candidates) assignments.push({
      jobId: job.id,
      agentId: agent.id,
      role: agent.role,
      lifecycle: agent.status,
      action: "proposed_consultative_assignment",
      executed: false
    });
  }
  return {
    mode: "dry_run_only",
    registryProfiles: registry.agents.length,
    jobsReceived: jobs.length,
    assignments,
    unassigned,
    safeguards: {
      modelCalls: false,
      databaseWrites: false,
      externalActions: false,
      spendEUR: 0,
      autonomyChanged: false,
      emergencyStopChanged: false
    }
  };
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  const registryPath = process.argv[2] ?? "agents/registry-550.json";
  const jobsPath = process.argv[3];
  if (!jobsPath) {
    console.error("Usage: node scripts/brain-orchestrator-plan.mjs <registry.json> <jobs.json>");
    process.exitCode = 2;
  } else {
    const registry = JSON.parse(fs.readFileSync(registryPath, "utf8"));
    const jobs = JSON.parse(fs.readFileSync(jobsPath, "utf8"));
    console.log(JSON.stringify(buildPlan({ registry, jobs }), null, 2));
  }
}

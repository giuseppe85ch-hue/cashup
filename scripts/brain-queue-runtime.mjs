/**
 * CASHUP BRAIN queue runtime reference implementation.
 * In-memory simulator only: no durable storage, providers, external actions or spend.
 * Models lease-token fencing, bounded retries, priority dispatch and emergency stop.
 */
import { randomUUID } from "node:crypto";

const TERMINAL = new Set(["done", "dead_letter", "cancelled"]);
const nowDefault = () => Date.now();
const bounded = (value, min, max, code) => {
  if (!Number.isInteger(value) || value < min || value > max) throw new Error(code);
  return value;
};

export class BrainQueue {
  #jobs = new Map();
  #idempotency = new Map();
  #audit = [];
  #sequence = 0;
  #clock;
  #jitter;
  #emergencyStop;

  constructor({ clock = nowDefault, jitter = () => 0, emergencyStop = true } = {}) {
    this.#clock = clock;
    this.#jitter = jitter;
    this.#emergencyStop = Boolean(emergencyStop);
  }

  setEmergencyStop(enabled) {
    this.#emergencyStop = Boolean(enabled);
    this.#record(null, enabled ? "emergency_stop_enabled" : "emergency_stop_disabled", {});
    return this.#emergencyStop;
  }

  enqueue({ id, idempotencyKey, division, payload, priority = 100, maxAttempts = 3 }) {
    if (!id || !idempotencyKey || !/^division-(0[1-9]|[12][0-9]|3[0-3])$/.test(division ?? "")) throw new Error("invalid_job");
    if (!Number.isInteger(priority) || priority < 0 || priority > 1000) throw new Error("invalid_priority");
    if (this.#idempotency.has(idempotencyKey)) {
      return { job: this.#jobs.get(this.#idempotency.get(idempotencyKey)), duplicate: true };
    }
    if (this.#jobs.has(id)) throw new Error("duplicate_job_id");
    bounded(maxAttempts, 1, 10, "invalid_max_attempts");
    const job = {
      id, idempotencyKey, division, payload: structuredClone(payload ?? {}),
      priority, status: "pending", attempts: 0, maxAttempts, leaseOwner: null,
      leaseToken: null, leaseUntil: null, availableAt: this.#clock(),
      result: null, error: null, createdAt: this.#clock()
    };
    this.#jobs.set(id, job);
    this.#idempotency.set(idempotencyKey, id);
    this.#record(id, "enqueued", { division, priority });
    return { job: structuredClone(job), duplicate: false };
  }

  claim({ workerId, divisions, leaseMs = 30_000 }) {
    if (this.#emergencyStop) return null;
    if (!workerId || !Array.isArray(divisions) || !divisions.length) throw new Error("invalid_claim");
    bounded(leaseMs, 1_000, 300_000, "invalid_lease");
    const now = this.#clock();
    this.#recoverExpired(now);
    const job = [...this.#jobs.values()]
      .filter(j => j.status === "pending" && j.availableAt <= now && divisions.includes(j.division))
      .sort((a, b) => a.priority - b.priority || a.createdAt - b.createdAt || a.id.localeCompare(b.id))[0];
    if (!job) return null;
    job.status = "in_progress";
    job.attempts += 1;
    job.leaseOwner = workerId;
    job.leaseToken = randomUUID();
    job.leaseUntil = now + leaseMs;
    this.#record(job.id, "claimed", { workerId, attempt: job.attempts, leaseUntil: job.leaseUntil });
    return structuredClone(job);
  }

  heartbeat({ jobId, workerId, leaseToken, leaseMs = 30_000 }) {
    const job = this.#owned(jobId, workerId, leaseToken);
    bounded(leaseMs, 1_000, 300_000, "invalid_lease");
    job.leaseUntil = this.#clock() + leaseMs;
    this.#record(jobId, "heartbeat", { workerId, leaseUntil: job.leaseUntil });
    return structuredClone(job);
  }

  complete({ jobId, workerId, leaseToken, result }) {
    const job = this.#owned(jobId, workerId, leaseToken);
    job.status = "done";
    job.result = structuredClone(result ?? null);
    this.#clearLease(job);
    this.#record(jobId, "completed", { workerId });
    return structuredClone(job);
  }

  fail({ jobId, workerId, leaseToken, error, retryBaseMs = 1_000, retryMaxMs = 60_000 }) {
    const job = this.#owned(jobId, workerId, leaseToken);
    bounded(retryBaseMs, 0, 60_000, "invalid_retry_base");
    bounded(retryMaxMs, 0, 300_000, "invalid_retry_max");
    job.error = String(error ?? "unknown_error").slice(0, 500);
    this.#clearLease(job);
    if (job.attempts >= job.maxAttempts) {
      job.status = "dead_letter";
      this.#record(jobId, "dead_letter", { attempts: job.attempts, error: job.error });
    } else {
      const ceiling = Math.min(retryMaxMs, retryBaseMs * (2 ** (job.attempts - 1)));
      const jitter = Math.max(0, Math.min(1, Number(this.#jitter()) || 0));
      const delay = Math.round(ceiling * (0.5 + jitter * 0.5));
      job.status = "pending";
      job.availableAt = this.#clock() + delay;
      this.#record(jobId, "retry_scheduled", { attempts: job.attempts, availableAt: job.availableAt, delay });
    }
    return structuredClone(job);
  }

  cancel(jobId) {
    const job = this.#jobs.get(jobId);
    if (!job) throw new Error("job_not_found");
    if (job.status === "in_progress") throw new Error("cannot_cancel_claimed_job");
    if (!TERMINAL.has(job.status)) {
      job.status = "cancelled";
      this.#record(jobId, "cancelled", {});
    }
    return structuredClone(job);
  }

  get(jobId) {
    const job = this.#jobs.get(jobId);
    return job ? structuredClone(job) : null;
  }
  listAudit() { return structuredClone(this.#audit); }
  snapshot() { return [...this.#jobs.values()].map(j => structuredClone(j)); }

  #owned(jobId, workerId, leaseToken) {
    const job = this.#jobs.get(jobId);
    if (!job) throw new Error("job_not_found");
    if (job.status !== "in_progress" || job.leaseOwner !== workerId || !leaseToken || job.leaseToken !== leaseToken) {
      throw new Error("lease_not_owned");
    }
    if (job.leaseUntil <= this.#clock()) {
      this.#recoverExpired(this.#clock());
      throw new Error("lease_expired");
    }
    return job;
  }

  #clearLease(job) {
    job.leaseOwner = null;
    job.leaseToken = null;
    job.leaseUntil = null;
  }

  #recoverExpired(now) {
    for (const job of this.#jobs.values()) {
      if (job.status !== "in_progress" || job.leaseUntil > now) continue;
      const previousOwner = job.leaseOwner;
      this.#clearLease(job);
      if (job.attempts >= job.maxAttempts) {
        job.status = "dead_letter";
        this.#record(job.id, "lease_expired_dead_letter", { previousOwner, attempts: job.attempts });
      } else {
        job.status = "pending";
        job.availableAt = now;
        this.#record(job.id, "lease_expired_requeued", { previousOwner, attempts: job.attempts });
      }
    }
  }

  #record(jobId, event, details) {
    this.#audit.push({ sequence: ++this.#sequence, at: this.#clock(), jobId, event, details });
  }
}

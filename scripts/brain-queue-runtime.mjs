/**
 * CASHUP BRAIN queue runtime reference implementation.
 *
 * In-memory simulator only. It demonstrates atomic claims, leases, heartbeats,
 * idempotency, bounded retries, cancellation and append-only audit events.
 * It is NOT a durable production queue and performs no model/provider calls,
 * database writes, external actions or spending.
 */

const TERMINAL = new Set(["done", "dead_letter", "cancelled"]);
const nowDefault = () => Date.now();

export class BrainQueue {
  #jobs = new Map();
  #idempotency = new Map();
  #audit = [];
  #sequence = 0;
  #clock;

  constructor({ clock = nowDefault } = {}) {
    this.#clock = clock;
  }

  enqueue({ id, idempotencyKey, division, payload, maxAttempts = 3 }) {
    if (!id || !idempotencyKey || !division) throw new Error("invalid_job");
    if (this.#idempotency.has(idempotencyKey)) {
      return { job: this.#jobs.get(this.#idempotency.get(idempotencyKey)), duplicate: true };
    }
    if (this.#jobs.has(id)) throw new Error("duplicate_job_id");
    if (!Number.isInteger(maxAttempts) || maxAttempts < 1 || maxAttempts > 10) {
      throw new Error("invalid_max_attempts");
    }
    const job = {
      id, idempotencyKey, division, payload: structuredClone(payload ?? {}),
      status: "pending", attempts: 0, maxAttempts, leaseOwner: null,
      leaseUntil: null, result: null, error: null, createdAt: this.#clock()
    };
    this.#jobs.set(id, job);
    this.#idempotency.set(idempotencyKey, id);
    this.#record(id, "enqueued", { division });
    return { job: structuredClone(job), duplicate: false };
  }

  claim({ workerId, divisions, leaseMs = 30_000 }) {
    if (!workerId || !Array.isArray(divisions) || !divisions.length) throw new Error("invalid_claim");
    if (!Number.isInteger(leaseMs) || leaseMs < 1_000 || leaseMs > 300_000) throw new Error("invalid_lease");
    const now = this.#clock();
    this.#recoverExpired(now);
    const job = [...this.#jobs.values()]
      .filter(j => j.status === "pending" && (j.availableAt ?? 0) <= now && divisions.includes(j.division))
      .sort((a, b) => a.createdAt - b.createdAt || a.id.localeCompare(b.id))[0];
    if (!job) return null;
    job.status = "in_progress";
    job.attempts += 1;
    job.leaseOwner = workerId;
    job.leaseUntil = now + leaseMs;
    this.#record(job.id, "claimed", { workerId, attempt: job.attempts, leaseUntil: job.leaseUntil });
    return structuredClone(job);
  }

  heartbeat({ jobId, workerId, leaseMs = 30_000 }) {
    const job = this.#owned(jobId, workerId);
    if (!Number.isInteger(leaseMs) || leaseMs < 1_000 || leaseMs > 300_000) throw new Error("invalid_lease");
    job.leaseUntil = this.#clock() + leaseMs;
    this.#record(jobId, "heartbeat", { workerId, leaseUntil: job.leaseUntil });
    return structuredClone(job);
  }

  complete({ jobId, workerId, result }) {
    const job = this.#owned(jobId, workerId);
    job.status = "done";
    job.result = structuredClone(result ?? null);
    job.leaseOwner = null;
    job.leaseUntil = null;
    this.#record(jobId, "completed", { workerId });
    return structuredClone(job);
  }

  fail({ jobId, workerId, error, retryDelayMs = 1_000 }) {
    const job = this.#owned(jobId, workerId);
    job.error = String(error ?? "unknown_error");
    job.leaseOwner = null;
    job.leaseUntil = null;
    if (job.attempts >= job.maxAttempts) {
      job.status = "dead_letter";
      this.#record(jobId, "dead_letter", { attempts: job.attempts, error: job.error });
    } else {
      job.status = "pending";
      job.availableAt = this.#clock() + Math.max(0, retryDelayMs);
      this.#record(jobId, "retry_scheduled", { attempts: job.attempts, availableAt: job.availableAt });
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

  listAudit() {
    return structuredClone(this.#audit);
  }

  snapshot() {
    return [...this.#jobs.values()].map(j => structuredClone(j));
  }

  #owned(jobId, workerId) {
    const job = this.#jobs.get(jobId);
    if (!job) throw new Error("job_not_found");
    if (job.status !== "in_progress" || job.leaseOwner !== workerId) throw new Error("lease_not_owned");
    if (job.leaseUntil <= this.#clock()) {
      this.#recoverExpired(this.#clock());
      throw new Error("lease_expired");
    }
    return job;
  }

  #recoverExpired(now) {
    for (const job of this.#jobs.values()) {
      if (job.status !== "in_progress" || job.leaseUntil > now) continue;
      const previousOwner = job.leaseOwner;
      job.leaseOwner = null;
      job.leaseUntil = null;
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

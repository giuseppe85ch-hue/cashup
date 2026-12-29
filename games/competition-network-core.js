/* CASHUP Competition Network: deterministic domain engine.
 * Local reference implementation only. Production authorization, persistence,
 * clock trust, anti-cheat and result validation must run server-side.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.CashupCompetitionCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const STATES = Object.freeze([
    "draft", "published", "registration-open", "roster-lock", "check-in",
    "live-or-challenge-window", "results-pending-validation", "finalized",
    "appeal-window", "archived"
  ]);
  const NEXT = Object.freeze({
    draft: "published",
    published: "registration-open",
    "registration-open": "roster-lock",
    "roster-lock": "check-in",
    "check-in": "live-or-challenge-window",
    "live-or-challenge-window": "results-pending-validation",
    "results-pending-validation": "finalized",
    finalized: "appeal-window",
    "appeal-window": "archived"
  });

  function fail(message) { throw new Error(message); }
  function text(value, name, max = 160) {
    if (typeof value !== "string" || !value.trim() || value.trim().length > max) fail("Invalid " + name);
    return value.trim();
  }
  function iso(value, name) {
    text(value, name, 40);
    const time = Date.parse(value);
    if (!Number.isFinite(time) || !/(Z|[+-]\d{2}:\d{2})$/i.test(value)) fail("Invalid timezone-aware " + name);
    return time;
  }
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function actorId(actor) { return text(actor && actor.id, "actor.id", 80); }
  function audit(event, type, actor, at, details) {
    const next = clone(event);
    next.auditLog.push({ type, actorId: actorId(actor), at, details: details || {} });
    return next;
  }
  function assertState(event, expected) {
    if (!event || event.state !== expected) fail("Operation requires state " + expected);
  }

  function assertChronology(event, at) {
    const entries = event && Array.isArray(event.auditLog) ? event.auditLog : [];
    const latest = entries.length ? Date.parse(entries[entries.length - 1].at) : NaN;
    if (Number.isFinite(latest) && Date.parse(at) < latest) fail("Operation timestamp cannot precede the latest event audit entry");
  }

  function buildLeaderboard(event) {
    return event.resultSubmissions
      .filter(x => x.reviewStatus === "approved")
      .sort((a,b) => {
        const score = event.scoring.direction === "higher" ? b.score - a.score : a.score - b.score;
        if (score) return score;
        for (const tieBreaker of event.tieBreakers) {
          if (tieBreaker === "earliest-valid-submission") {
            const byTime = Date.parse(a.submittedAt) - Date.parse(b.submittedAt);
            if (byTime) return byTime;
          }
          if (tieBreaker === "participant-id-ascending") {
            const byId = a.participantId < b.participantId ? -1 : a.participantId > b.participantId ? 1 : 0;
            if (byId) return byId;
          }
        }
        return a.participantId < b.participantId ? -1 : a.participantId > b.participantId ? 1 : 0;
      })
      .map((x,i) => ({ rank: i+1, participantId: x.participantId, score: x.score, metric: event.scoring.metric }));
  }

  function createEvent(input, actor, at) {
    if (!input || typeof input !== "object") fail("Event input required");
    const id = text(input.id, "event.id", 80);
    const title = text(input.title, "event.title", 120);
    const discipline = text(input.discipline, "event.discipline", 80);
    const format = text(input.format, "event.format", 80);
    const region = text(input.region, "event.region", 80);
    const timezone = text(input.timezone, "event.timezone", 80);
    const starts = iso(input.startsAt, "startsAt");
    const ends = iso(input.endsAt, "endsAt");
    if (ends <= starts) fail("endsAt must be after startsAt");
    if (iso(at, "createdAt") >= starts) fail("Event must be created before it starts");
    const capacity = input.capacity;
    const minParticipants = input.minParticipants;
    if (!Number.isInteger(capacity) || capacity < 2 || capacity > 100000) fail("Invalid capacity");
    if (!Number.isInteger(minParticipants) || minParticipants < 2 || minParticipants > capacity) fail("Invalid minParticipants");
    const ageMin = input.ageMin == null ? 0 : input.ageMin;
    const ageMax = input.ageMax == null ? 120 : input.ageMax;
    if (!Number.isInteger(ageMin) || !Number.isInteger(ageMax) || ageMin < 0 || ageMax > 120 || ageMin > ageMax) fail("Invalid age range");
    if (input.entryFeeCents != null && input.entryFeeCents !== 0) fail("Paid entry is disabled by competition policy");
    if (input.cashPrizesEnabled === true || input.redeemableRewardsEnabled === true) fail("Cash or redeemable prizes require separate approval");
    const rules = text(input.rules, "published rules", 4000);
    const scoring = input.scoring;
    if (!scoring || !text(scoring.metric, "scoring.metric", 80) || !["higher","lower"].includes(scoring.direction)) fail("Invalid scoring definition");
    const supportedTieBreakers = ["earliest-valid-submission", "participant-id-ascending"];
    if (!Array.isArray(input.tieBreakers) || input.tieBreakers.length === 0 || input.tieBreakers.some(x => !supportedTieBreakers.includes(x)) || new Set(input.tieBreakers).size !== input.tieBreakers.length) fail("Unsupported or duplicate tie-breaker");
    const appealWindowHours = input.appealWindowHours == null ? 24 : input.appealWindowHours;
    if (!Number.isInteger(appealWindowHours) || appealWindowHours < 1 || appealWindowHours > 168) fail("Invalid appeal window");
    const allowedRegions = input.allowedRegions == null ? [region] : input.allowedRegions;
    if (!Array.isArray(allowedRegions) || !allowedRegions.length || allowedRegions.some(x => typeof x !== "string" || !x.trim())) fail("Invalid allowedRegions");
    return {
      schemaVersion: 1, id, title, discipline, format, region, timezone,
      startsAt: input.startsAt, endsAt: input.endsAt, capacity, minParticipants,
      ageMin, ageMax, allowedRegions: [...new Set(allowedRegions.map(x => x.trim()))],
      rules, scoring: { metric: scoring.metric.trim(), direction: scoring.direction },
      tieBreakers: input.tieBreakers.slice(), appealWindowHours, appealClosesAt: null,
      state: "draft", participants: [], rosterSnapshot: [], resultSubmissions: [],
      leaderboard: [], appeals: [], auditLog: [{
        type: "event-created", actorId: actorId(actor), at, details: { state: "draft" }
      }]
    };
  }

  function transition(event, nextState, actor, at) {
    const expected = NEXT[event && event.state];
    if (!expected || expected !== nextState) fail("Invalid lifecycle transition");
    iso(at, "transition timestamp");
    assertChronology(event, at);
    const now = Date.parse(at);
    const starts = Date.parse(event.startsAt);
    const ends = Date.parse(event.endsAt);
    if (event.state === "draft") {
      if (!event.title || !event.rules || !event.scoring.metric || !event.tieBreakers.length) fail("Event publication requirements incomplete");
      if (now >= starts) fail("Event cannot be published after its scheduled start");
    }
    if (event.state === "published" && now >= starts) fail("Registration must open before event start");
    if (event.state === "registration-open") {
      if (now >= starts) fail("Roster must lock before event start");
      if (event.participants.length < event.minParticipants) fail("Minimum participant count not reached");
    }
    if (event.state === "roster-lock" && (now < starts - 30 * 60 * 1000 || now > starts)) fail("Check-in may open only in the 30-minute pre-start window");
    if (event.state === "check-in") {
      if (now < starts || now > ends) fail("Competition may start only within its scheduled window");
      const checked = event.participants.filter(x => x.checkedIn).length;
      if (checked < event.minParticipants) fail("Minimum checked-in participant count not reached");
    }
    if (event.state === "live-or-challenge-window" && now < ends) fail("Results cannot close before the scheduled event end");
    if (event.state === "appeal-window" && event.appealClosesAt && now < Date.parse(event.appealClosesAt)) fail("Appeal window is still open");
    if (event.state === "appeal-window" && event.appeals.some(x => x.status === "pending")) fail("Pending appeals must be resolved before archive");
    if (event.state === "results-pending-validation") {
      if (!event.resultSubmissions.length) fail("No result submissions to finalize");
      if (event.resultSubmissions.some(x => x.reviewStatus === "pending")) fail("All results must be reviewed before finalization");
      if (!event.resultSubmissions.some(x => x.reviewStatus === "approved")) fail("No approved results to rank");
    }
    const next = clone(event);
    next.state = nextState;
    if (nextState === "roster-lock") next.rosterSnapshot = next.participants.map(x => x.participantId);
    if (nextState === "appeal-window") next.appealClosesAt = new Date(Date.parse(at) + event.appealWindowHours * 60 * 60 * 1000).toISOString();
    if (nextState === "finalized") next.leaderboard = buildLeaderboard(event);
    next.auditLog.push({ type: "state-transition", actorId: actorId(actor), at, details: { from: event.state, to: nextState } });
    return next;
  }

  function registerParticipant(event, input, at) {
    assertState(event, "registration-open");
    iso(at, "registration timestamp");
    assertChronology(event, at);
    if (Date.parse(at) >= Date.parse(event.startsAt)) fail("Registration closed at event start");
    const participantId = text(input && input.participantId, "participantId", 80);
    if (event.participants.some(x => x.participantId === participantId)) fail("Participant already registered");
    if (event.participants.length >= event.capacity) fail("Event capacity reached");
    if (input.consent !== true) fail("Participant consent required");
    if (!Number.isInteger(input.age) || input.age < event.ageMin || input.age > event.ageMax) fail("Participant age is not eligible");
    const region = text(input.region, "participant region", 80);
    if (!event.allowedRegions.includes(region)) fail("Participant region is not eligible");
    const next = clone(event);
    next.participants.push({ participantId, region, ageBand: input.age < 18 ? "minor" : "adult", checkedIn: false, registeredAt: at });
    next.auditLog.push({ type: "participant-registered", actorId: participantId, at, details: { region } });
    return next;
  }

  function checkInParticipant(event, participantId, at) {
    assertState(event, "check-in");
    iso(at, "check-in timestamp");
    assertChronology(event, at);
    const checkInTime = Date.parse(at);
    const startTime = Date.parse(event.startsAt);
    if (checkInTime < startTime - 30 * 60 * 1000 || checkInTime > startTime) fail("Check-in is outside the 30-minute pre-start window");
    const next = clone(event);
    const participant = next.participants.find(x => x.participantId === participantId);
    if (!participant) fail("Participant is not on the locked roster");
    if (participant.checkedIn) return next;
    participant.checkedIn = true;
    next.auditLog.push({ type: "participant-checked-in", actorId: participantId, at, details: {} });
    return next;
  }

  function submitResult(event, input, at) {
    assertState(event, "live-or-challenge-window");
    iso(at, "result timestamp");
    assertChronology(event, at);
    const resultTime = Date.parse(at);
    if (resultTime < Date.parse(event.startsAt) || resultTime > Date.parse(event.endsAt)) fail("Result is outside the scheduled competition window");
    const participantId = text(input && input.participantId, "participantId", 80);
    if (!event.participants.some(x => x.participantId === participantId && x.checkedIn)) fail("Only checked-in participants may submit results");
    const idempotencyKey = text(input && input.idempotencyKey, "idempotencyKey", 120);
    const score = input && input.score;
    if (typeof score !== "number" || !Number.isFinite(score) || score < 0) fail("Score must be a finite non-negative number");
    if (!event.rosterSnapshot.includes(participantId)) fail("Participant is not on the locked roster");
    const prior = event.resultSubmissions.find(x => x.idempotencyKey === idempotencyKey);
    if (prior) {
      if (prior.participantId !== participantId || prior.score !== score) fail("Idempotency key reused with different result");
      return { event, replayed: true };
    }
    if (event.resultSubmissions.some(x => x.participantId === participantId)) fail("Participant already submitted a result");
    const next = clone(event);
    next.resultSubmissions.push({
      submissionId: "result-" + (next.resultSubmissions.length + 1),
      participantId, score, idempotencyKey, submittedAt: at,
      reviewStatus: "pending", reviewedBy: null, reviewedAt: null, rejectionReason: null
    });
    next.auditLog.push({ type: "result-submitted", actorId: participantId, at, details: { submissionId: "result-" + next.resultSubmissions.length } });
    return { event: next, replayed: false };
  }

  function reviewResult(event, input, actor, at) {
    assertState(event, "results-pending-validation");
    iso(at, "review timestamp");
    assertChronology(event, at);
    if (!actor || !["moderator","administrator"].includes(actor.role)) fail("Moderator permission required");
    const reviewerId = actorId(actor);
    const submission = event.resultSubmissions.find(x => x.submissionId === input.submissionId);
    if (!submission) fail("Unknown result submission");
    if (submission.participantId === reviewerId) fail("Self-review is prohibited");
    if (submission.reviewStatus !== "pending") fail("Result already reviewed");
    if (!["approved","rejected"].includes(input.decision)) fail("Invalid review decision");
    const reason = input.decision === "rejected" ? text(input.reason, "rejection reason", 500) : null;
    const next = clone(event);
    const target = next.resultSubmissions.find(x => x.submissionId === input.submissionId);
    target.reviewStatus = input.decision;
    target.reviewedBy = reviewerId;
    target.reviewedAt = at;
    target.rejectionReason = reason;
    next.auditLog.push({ type: "result-reviewed", actorId: reviewerId, at, details: { submissionId: input.submissionId, decision: input.decision } });
    return next;
  }

  function resolveAppeal(event, input, actor, at) {
    assertState(event, "appeal-window");
    iso(at, "appeal resolution timestamp");
    assertChronology(event, at);
    if (!actor || !["moderator","administrator"].includes(actor.role)) fail("Moderator permission required");
    const reviewerId = actorId(actor);
    const appeal = event.appeals.find(x => x.submissionId === input.submissionId);
    if (!appeal) fail("Unknown appeal");
    if (appeal.participantId === reviewerId) fail("Self-review is prohibited");
    const appealedResult = event.resultSubmissions.find(x => x.submissionId === input.submissionId);
    if (!appealedResult) fail("Appealed result is missing");
    if (appealedResult.reviewedBy === reviewerId) fail("Appeal must be reviewed by a different moderator");
    if (appeal.status !== "pending") fail("Appeal already resolved");
    if (!["upheld","overturned"].includes(input.decision)) fail("Invalid appeal decision");
    const reason = text(input.reason, "appeal resolution reason", 500);
    const next = clone(event);
    const targetAppeal = next.appeals.find(x => x.submissionId === input.submissionId);
    targetAppeal.status = input.decision;
    targetAppeal.resolvedBy = reviewerId;
    targetAppeal.resolvedAt = at;
    targetAppeal.resolutionReason = reason;
    if (input.decision === "overturned") {
      const result = next.resultSubmissions.find(x => x.submissionId === input.submissionId);
      result.reviewStatus = result.reviewStatus === "approved" ? "rejected" : "approved";
      result.rejectionReason = result.reviewStatus === "rejected" ? "Result decision overturned on appeal" : null;
      result.reviewedBy = reviewerId;
      result.reviewedAt = at;
      next.leaderboard = buildLeaderboard(next);
    }
    next.auditLog.push({ type: "appeal-resolved", actorId: reviewerId, at, details: { submissionId: input.submissionId, decision: input.decision } });
    return next;
  }

  function openAppeal(event, input, actor, at) {
    assertState(event, "appeal-window");
    iso(at, "appeal timestamp");
    assertChronology(event, at);
    const participantId = actorId(actor);
    if (!event.appealClosesAt || Date.parse(at) > Date.parse(event.appealClosesAt)) fail("Appeal window has closed");
    const submission = event.resultSubmissions.find(x => x.submissionId === input.submissionId);
    if (!submission || submission.participantId !== participantId) fail("Only the result owner can appeal");
    if (event.appeals.some(x => x.submissionId === input.submissionId)) fail("Appeal already exists");
    const reason = text(input.reason, "appeal reason", 1000);
    const next = clone(event);
    next.appeals.push({ submissionId: input.submissionId, participantId, reason, status: "pending", createdAt: at });
    next.auditLog.push({ type: "appeal-opened", actorId: participantId, at, details: { submissionId: input.submissionId } });
    return next;
  }

  return Object.freeze({ STATES, createEvent, transition, registerParticipant, checkInParticipant, submitResult, reviewResult, openAppeal, resolveAppeal });
});

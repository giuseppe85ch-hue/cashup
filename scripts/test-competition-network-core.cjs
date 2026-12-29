const assert = require("node:assert/strict");
const core = require("../games/competition-network-core.js");
const actor = { id: "organizer-1", role: "administrator" };
const mod = { id: "moderator-1", role: "moderator" };
const at = (day, hour="10:00:00") => "2027-01-"+String(day).padStart(2,"0")+"T"+hour+"Z";
const input = {
  id:"event-001", title:"CASHUP Time Trial", discipline:"rally-gravel", format:"time-trial",
  region:"EU", timezone:"Europe/Rome", startsAt:at(10), endsAt:at(10,"12:00:00"),
  capacity:2, minParticipants:2, ageMin:13, ageMax:120, allowedRegions:["EU"],
  rules:"One validated attempt. Highest score wins.", scoring:{metric:"points",direction:"higher"},
  tieBreakers:["earliest-valid-submission"], entryFeeCents:0, cashPrizesEnabled:false
};
assert.throws(()=>core.createEvent({...input,entryFeeCents:100},actor,at(1)),/Paid entry/);
assert.throws(()=>core.createEvent({...input,cashPrizesEnabled:true},actor,at(1)),/prizes/);
assert.throws(()=>core.createEvent({...input,startsAt:"2027-01-10T10:00:00"},actor,at(1)),/timezone-aware/);
assert.throws(()=>core.createEvent({...input,endsAt:at(9)},actor,at(1)),/after/);
assert.throws(()=>core.createEvent({...input,tieBreakers:["unsupported"]},actor,at(1)),/tie-breaker/);
let e=core.createEvent(input,actor,at(1));
assert.equal(e.state,"draft");
assert.throws(()=>core.transition(e,"registration-open",actor,at(1)),/Invalid lifecycle/);
e=core.transition(e,"published",actor,at(1));
e=core.transition(e,"registration-open",actor,at(1));
assert.throws(()=>core.registerParticipant(e,{participantId:"p1",age:25,region:"EU",consent:false},at(2)),/consent/);
assert.throws(()=>core.registerParticipant(e,{participantId:"p1",age:12,region:"EU",consent:true},at(2)),/age/);
assert.throws(()=>core.registerParticipant(e,{participantId:"p1",age:25,region:"US",consent:true},at(2)),/region/);
e=core.registerParticipant(e,{participantId:"p1",age:25,region:"EU",consent:true},at(2));
e=core.registerParticipant(e,{participantId:"p2",age:17,region:"EU",consent:true},at(2));
assert.throws(()=>core.registerParticipant(e,{participantId:"p3",age:25,region:"EU",consent:true},at(2)),/capacity/);
assert.throws(()=>core.transition(e,"roster-lock",actor,at(10,"10:00:00")),/before event start/);
e=core.transition(e,"roster-lock",actor,at(10,"09:00:00"));
assert.deepEqual(e.rosterSnapshot,["p1","p2"]);
assert.throws(()=>core.registerParticipant(e,{participantId:"p3",age:25,region:"EU",consent:true},at(3)),/state/);
assert.throws(()=>core.transition(e,"check-in",actor,at(10,"08:00:00")),/30-minute pre-start/);
e=core.transition(e,"check-in",actor,at(10,"09:30:00"));
assert.throws(()=>core.checkInParticipant(e,"p1",at(10,"09:00:00")),/30-minute pre-start/);
assert.throws(()=>core.transition(e,"live-or-challenge-window",actor,at(10,"10:00:00")),/checked-in/);
e=core.checkInParticipant(e,"p1",at(10,"09:35:00"));
e=core.checkInParticipant(e,"p2",at(10,"09:36:00"));
e=core.transition(e,"live-or-challenge-window",actor,at(10,"10:00:00"));
assert.throws(()=>core.submitResult(e,{participantId:"p1",score:900,idempotencyKey:"early"},at(10,"09:59:00")),/scheduled competition window/);
const one=core.submitResult(e,{participantId:"p1",score:900,idempotencyKey:"p1-result-1"},at(10,"11:00:00"));
e=one.event;
const replay=core.submitResult(e,{participantId:"p1",score:900,idempotencyKey:"p1-result-1"},at(10,"11:00:00"));
assert.equal(replay.replayed,true);
assert.throws(()=>core.submitResult(e,{participantId:"p1",score:901,idempotencyKey:"p1-result-1"},at(10,"11:00:00")),/Idempotency/);
assert.throws(()=>core.submitResult(e,{participantId:"p2",score:Infinity,idempotencyKey:"bad"},at(10,"11:00:00")),/finite/);
e=core.submitResult(e,{participantId:"p2",score:1200,idempotencyKey:"p2-result-1"},at(10,"11:01:00")).event;
assert.throws(()=>core.transition(e,"results-pending-validation",actor,at(10,"11:59:00")),/before the scheduled event end/);
e=core.transition(e,"results-pending-validation",actor,at(10,"12:00:00"));
assert.throws(()=>core.reviewResult(e,{submissionId:"result-1",decision:"approved"}, {id:"p1",role:"moderator"},at(10,"12:05:00")),/Self-review/);
assert.throws(()=>core.reviewResult(e,{submissionId:"result-1",decision:"approved"}, {id:"viewer",role:"user"},at(10,"12:05:00")),/Moderator/);
e=core.reviewResult(e,{submissionId:"result-1",decision:"approved"},mod,at(10,"12:05:00"));
e=core.reviewResult(e,{submissionId:"result-2",decision:"approved"},mod,at(10,"12:05:00"));
e=core.transition(e,"finalized",actor,at(10,"12:10:00"));
assert.deepEqual(e.leaderboard.map(x=>[x.rank,x.participantId,x.score]),[[1,"p1",900],[2,"p2",900]]);
e=core.transition(e,"appeal-window",actor,at(10,"12:10:00"));
assert.throws(()=>core.transition(e,"archived",actor,at(10,"12:15:00")),/still open/);
assert.throws(()=>core.openAppeal(e,{submissionId:"result-2",reason:"Too late"}, {id:"p2"},at(11,"12:11:00")),/has closed/);
e=core.openAppeal(e,{submissionId:"result-2",reason:"Please review the evidence"}, {id:"p2"},at(10,"12:15:00"));
assert.equal(e.appeals[0].status,"pending");
assert.throws(()=>core.openAppeal(e,{submissionId:"result-2",reason:"Duplicate"}, {id:"p2"},at(10,"12:15:00")),/already exists/);
e=core.transition(e,"archived",actor,at(11,"12:11:00"));
assert.equal(e.state,"archived");
assert.equal(core.STATES.length,10);
assert.ok(e.auditLog.length>=14);
assert.equal(core.createEvent(input,actor,at(1)).state,"draft");
console.log(JSON.stringify({lifecycle:core.STATES.length,participants:2,idempotentReplay:true,ageAndRegionGates:true,moderatedResults:true,leaderboardRows:e.leaderboard.length,appeals:e.appeals.length,paidEntryDisabled:true,liveBackendNotImplemented:true,result:"PASS"},null,2));

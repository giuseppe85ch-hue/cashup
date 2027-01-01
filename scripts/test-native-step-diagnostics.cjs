const fs = require("node:fs");
const assert = require("node:assert/strict");

const service = fs.readFileSync("plugins/native/CashupStepCounterService.kt", "utf8");
const bridge = fs.readFileSync("plugins/native/CashupStepCounterModule.kt", "utf8");

for (const token of [
  "Sensor.TYPE_STEP_COUNTER",
  "Sensor.TYPE_STEP_DETECTOR",
  "Sensor.TYPE_ACCELEROMETER",
  "SensorManager.SENSOR_DELAY_GAME",
  "detector_events_today",
  "accelerometer_samples_today",
  "last_raw_delta",
  "last_delta_seconds",
  "max_linear_acceleration",
  "START_STICKY",
  "ACTION_STOP",
]) assert.ok(service.includes(token), `Missing native sensor safeguard/diagnostic: ${token}`);

for (const token of [
  "stepDetectorAvailable",
  "stepDetectorRegistered",
  "detectorEventsSinceCounter",
  "accelerometerAvailable",
  "detectorEventsToday",
  "accelerometerSamplesToday",
  "lastRawCounterDelta",
  "lastDetectorDelta",
  "rejectedCounterStepsToday",
  "lastCounterIntervalSeconds",
  "maxLinearAcceleration",
  "CASHUP_STEP_PERMISSION",
]) assert.ok(bridge.includes(token), `Missing bridge diagnostic field: ${token}`);

assert.match(service, /Sensor\.TYPE_STEP_COUNTER\s*->\s*recordStepCounter\(sample\)/);
assert.match(service, /Sensor\.TYPE_STEP_DETECTOR\s*->/);
assert.match(service, /Sensor\.TYPE_ACCELEROMETER\s*->/);
assert.match(service, /MAX_PLAUSIBLE_STEPS_PER_SECOND = 3\.2/);
assert.match(service, /MAX_COUNTER_DELTA_GRACE = 2L/);
assert.match(service, /DETECTOR_CORROBORATION_GRACE = 1L/);
assert.match(service, /delta <= detectorEvidence \+ DETECTOR_CORROBORATION_GRACE/);
assert.match(service, /detectorRegistered && delta <= detectorEvidence \+ DETECTOR_CORROBORATION_GRACE/);
assert.match(service, /detectorRegistered && rawTotal <= detectorEvidence \+ DETECTOR_CORROBORATION_GRACE/);
assert.doesNotMatch(service, /!detectorRegistered \|\|/);
assert.match(service, /Fail closed: never convert raw counter deltas into trusted steps/);
assert.match(service, /putBoolean\("step_detector_registered", detectorRegistered\)/);
assert.match(service, /putLong\("rejected_counter_steps_today", 0L\)/);
assert.match(service, /detectorEventsSinceCounter \+= 1L/);
assert.match(service, /putLong\("detector_events_since_counter", detectorEventsSinceCounter\)/,
  "Persist the in-scope detector event accumulator");
assert.doesNotMatch(service, /secondsSinceBoot \* 4\.0\)\.toLong\(\) \+ 30L/);
assert.match(service, /if \(delta <= maximumPlausibleDelta && detectorCorroborates\)/);
assert.doesNotMatch(service, /elapsedSeconds \* 4\.0\)\.toLong\(\) \+ 30L/);
assert.doesNotMatch(service, /todayTotal\s*\+=\s*preferences\.getLong\("detector_events_today"/);

// Detector and accelerometer are diagnostic-only: only TYPE_STEP_COUNTER
// may enter the daily aggregate, preventing double counting.
const detectorStart = service.indexOf("Sensor.TYPE_STEP_DETECTOR -> {");
const accelerometerStart = service.indexOf("Sensor.TYPE_ACCELEROMETER -> {");
const counterStart = service.indexOf("Sensor.TYPE_STEP_COUNTER -> recordStepCounter(sample)");
assert.ok(detectorStart >= 0 && accelerometerStart > detectorStart && counterStart > accelerometerStart,
  "Sensor event branches must remain ordered and explicit");
const detectorBranch = service.slice(detectorStart, accelerometerStart);
assert.match(detectorBranch, /putLong\("detector_events_since_counter", detectorEventsSinceCounter\)/,
  "Persist the in-scope detector event accumulator");
assert.doesNotMatch(detectorBranch, /detectorEvidence/,
  "The counter-interval local must not leak into the detector callback scope");
const accelerometerBranch = service.slice(accelerometerStart, counterStart);
for (const [name, branch] of [["step detector", detectorBranch], ["accelerometer", accelerometerBranch]]) {
  assert.doesNotMatch(branch, /todayTotal|today_steps|recordStepCounter/,
    name + " must never change the daily step aggregate");
}
assert.match(service, /Sensor.TYPE_STEP_COUNTER -> recordStepCounter\(sample\)/,
  "Only TYPE_STEP_COUNTER may update the daily step aggregate");
// Exercise the fail-closed counter gate against representative movement traces.
// This mirrors the Kotlin acceptance formula; static assertions above bind the
// expected constants and guard expressions to the native implementation.
function counterDeltaAccepted(delta, elapsedSeconds, detectorEvents, detectorIsRegistered = true) {
  const maximumPlausibleDelta = Math.floor(elapsedSeconds * 3.2) + 2;
  const detectorCorroborates = detectorIsRegistered && delta <= detectorEvents + 1;
  return delta <= maximumPlausibleDelta && detectorCorroborates;
}
assert.equal(counterDeltaAccepted(10, 3, 0), false,
  "Counter increments without detector corroboration must be rejected (stationary arm movement)");
assert.equal(counterDeltaAccepted(38, 10, 38), false,
  "An implausibly fast counter burst must be rejected even when detector events are numerous");
assert.equal(counterDeltaAccepted(20, 10, 20), true,
  "A plausible walking interval corroborated by the detector should be accepted");
assert.equal(counterDeltaAccepted(20, 10, 20, false), false,
  "Missing/unregistered detector must fail closed rather than trust the raw counter");
assert.equal(counterDeltaAccepted(4, 0, 4), false,
  "A zero-duration burst must not pass the plausibility ceiling");
console.log("Native step-counter representative trace acceptance checks passed.");

console.log("Native step-counter sensor diagnostics and non-double-counting checks passed.");

const app = fs.readFileSync("App.js", "utf8");
const page = fs.readFileSync("index.html", "utf8");
for (const token of [
  'diagnostics: {',
  'trackingActive:',
  'detectorEventsToday:',
  'accelerometerSamplesToday:',
  'lastRawCounterDelta:',
  'lastCounterIntervalSeconds:',
  'maxLinearAcceleration:'
]) assert.ok(app.includes(token), `Missing diagnostics bridge field: ${token}`);
for (const token of [
  'Diagnostica sensori Android',
  'Eventi step detector oggi:',
  'Campioni accelerometro oggi:',
  'Ultimo delta contatore:',
  'Massima accelerazione lineare osservata:'
]) assert.ok(page.includes(token), `Missing diagnostics UI field: ${token}`);

// Keep the iOS HealthKit per-source diagnostic path covered too. Sample totals
// are diagnostic only; the daily aggregate remains the value used for steps.
for (const token of [
  'HealthKit.queryQuantitySamples({',
  'const grouped = new Map()',
  'const sourceId = sample.sourceId || "origine-sconosciuta"',
  'current.samples += 1',
  'current.steps += Math.max(0, Number(sample.value) || 0)',
  'sendResult(requestId, { sources, sampleCount: (samples || []).length })'
]) assert.ok(app.includes(token), `Missing iOS HealthKit source diagnostic: ${token}`);
assert.ok(app.includes('getTodayStepSources: function ()'), 'Native bridge must expose source diagnostics');
assert.ok(app.includes('message.type === "CASHUP_GET_STEP_SOURCES"'), 'Native message handler must route source diagnostics');
console.log("iOS HealthKit per-source diagnostics and native bridge routing checks passed.");

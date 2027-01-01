import test from "node:test";
import assert from "node:assert/strict";
import { createInitialState, advanceRally } from "../src/index.js";

test("new rally run starts with a full vehicle and no progress", () => {
  const state = createInitialState(42);
  assert.equal(state.phase, "running");
  assert.equal(state.condition, 100);
  assert.equal(state.distance, 0);
});

test("throttle advances the stage and increases speed", () => {
  const initial = createInitialState();
  const next = advanceRally(initial, { throttle: true }, 0.05);
  assert.ok(next.speed > initial.speed);
  assert.ok(next.distance > initial.distance);
});

test("braking reduces speed without reversing", () => {
  const moving = { ...createInitialState(), speed: 20 };
  const next = advanceRally(moving, { brake: true }, 0.05);
  assert.ok(next.speed < moving.speed);
  assert.ok(next.speed >= 0);
});

test("off-road driving damages the vehicle", () => {
  const initial = { ...createInitialState(), lateral: 1.5, speed: 30 };
  const next = advanceRally(initial, { throttle: true }, 0.05);
  assert.ok(next.condition < initial.condition);
  assert.equal(next.offRoad, true);
});

test("a finished or wrecked run is immutable", () => {
  const finished = { ...createInitialState(), phase: "finished", finished: true };
  assert.equal(advanceRally(finished, { throttle: true }, 0.05), finished);
});


test("delta time is clamped to prevent a single frame from skipping the simulation", () => {
  const initial = createInitialState();
  const oversized = advanceRally(initial, { throttle: true }, 5);
  const capped = advanceRally(initial, { throttle: true }, 0.05);
  assert.deepEqual(oversized, capped);
});

test("checkpoint progression is deterministic at each 400 metre sector", () => {
  let state = { ...createInitialState(), speed: 46 };
  for (let i = 0; i < 60; i++) state = advanceRally(state, { throttle: true }, 0.05);
  assert.ok(state.distance >= 100);
  const atSectorThree = { ...state, distance: 1200, speed: 10 };
  const next = advanceRally(atSectorThree, { throttle: true }, 0.05);
  assert.equal(next.checkpoint, 3);
});

test("vehicle failure stops the run and prevents further score changes", () => {
  const failing = { ...createInitialState(), condition: 0.01, lateral: 2, speed: 40 };
  const wrecked = advanceRally(failing, { throttle: true }, 0.05);
  assert.equal(wrecked.phase, "wrecked");
  assert.equal(advanceRally(wrecked, { throttle: true }, 0.05), wrecked);
});

test("finish line is capped at 1600 metres and marks the run complete", () => {
  const nearFinish = { ...createInitialState(), distance: 1599.9, speed: 46 };
  const finished = advanceRally(nearFinish, { throttle: true }, 0.05);
  assert.equal(finished.phase, "finished");
  assert.equal(finished.finished, true);
  assert.equal(finished.distance, 1600);
});

test("negative and invalid frame deltas cannot move the car backwards", () => {
  const initial = createInitialState();
  assert.equal(advanceRally(initial, { throttle: true }, -1).distance, 0);
  assert.equal(advanceRally(initial, { throttle: true }, Number.NaN).distance, 0);
});

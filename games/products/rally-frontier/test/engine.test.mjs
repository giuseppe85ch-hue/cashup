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

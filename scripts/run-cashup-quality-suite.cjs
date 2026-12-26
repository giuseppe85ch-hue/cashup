#!/usr/bin/env node
"use strict";

// Run every registered CASHUP test script through one bounded-concurrency gate.
// This does not replace device QA, provider sandbox checks, or production approvals.
const { spawn } = require("node:child_process");
const fs = require("node:fs");

const packageJson = JSON.parse(fs.readFileSync("package.json", "utf8"));
const jobs = Object.entries(packageJson.scripts || {})
  .filter(([name]) => name.startsWith("test:") && name !== "test:quality-suite")
  .map(([name, command]) => ({ name, command }));

if (!jobs.length) {
  console.error("No test:* scripts are registered in package.json.");
  process.exit(2);
}

const concurrency = Math.max(1, Math.min(4, Number(process.env.CASHUP_TEST_CONCURRENCY) || 4));
const timeoutMs = Math.max(1000, Number(process.env.CASHUP_TEST_TIMEOUT_MS) || 180000);
const results = [];
let cursor = 0;

function run(job) {
  return new Promise((resolve) => {
    const started = Date.now();
    const child = spawn(job.command, { shell: true, stdio: ["ignore", "pipe", "pipe"], env: process.env });
    let output = "";
    let timedOut = false;
    const append = (chunk) => {
      output += chunk.toString();
      if (output.length > 24000) output = output.slice(-24000);
    };
    child.stdout.on("data", append);
    child.stderr.on("data", append);
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGTERM");
      setTimeout(() => child.kill("SIGKILL"), 3000).unref();
    }, timeoutMs);
    child.on("error", (error) => {
      clearTimeout(timer);
      resolve({ name: job.name, code: 127, durationMs: Date.now() - started, output: String(error) });
    });
    child.on("close", (code, signal) => {
      clearTimeout(timer);
      resolve({
        name: job.name,
        code: timedOut ? 124 : (code === null ? 1 : code),
        signal: signal || null,
        durationMs: Date.now() - started,
        output
      });
    });
  });
}

async function worker() {
  while (cursor < jobs.length) {
    const job = jobs[cursor++];
    const result = await run(job);
    results.push(result);
    const status = result.code === 0 ? "PASS" : "FAIL";
    console.log(`[${status}] ${result.name} (${(result.durationMs / 1000).toFixed(1)}s)`);
    if (result.code !== 0 && result.output.trim()) {
      console.log(result.output.trim().split("\n").slice(-35).join("\n"));
    }
  }
}

(async () => {
  console.log(`CASHUP quality suite: ${jobs.length} suites, concurrency ${concurrency}, timeout ${timeoutMs}ms`);
  await Promise.all(Array.from({ length: Math.min(concurrency, jobs.length) }, worker));
  const failed = results.filter((result) => result.code !== 0);
  const passed = results.length - failed.length;
  console.log("\nCASHUP QUALITY SUITE SUMMARY");
  console.log(`Passed: ${passed}/${jobs.length}`);
  console.log(`Failed: ${failed.length}/${jobs.length}`);
  if (failed.length) {
    console.error("Failed suites:", failed.map((result) => result.name).join(", "));
    process.exitCode = 1;
  }
})();

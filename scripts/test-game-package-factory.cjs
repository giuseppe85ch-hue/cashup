const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const root = path.resolve(__dirname, "..");
const target = path.join(root, "games", "products", "ci-factory-validation");
assert.equal(fs.existsSync(target), false, "test package path must be unused");
try {
  const output = execFileSync(process.execPath, [
    path.join(root, "scripts", "new-game-package.mjs"),
    "--family", "logic-grid", "--id", "ci-factory-validation", "--title", "CI Factory Validation"
  ], { cwd: root, encoding: "utf8" });
  const result = JSON.parse(output);
  assert.equal(result.status, "design");
  assert.equal(result.countsTowardMainCatalog, false);
  const pkg = JSON.parse(fs.readFileSync(path.join(target, "game.json"), "utf8"));
  assert.equal(pkg.familyId, "logic-grid");
  assert.equal(pkg.playable, false);
  assert.equal(pkg.productionReady, false);
  assert.equal(pkg.counting.countsTowardMainCatalog, false);
  assert.equal(pkg.qualityGates.releaseApproval, false);
  assert.ok(fs.existsSync(path.join(target, "src", "index.js")));
  process.stdout.write("PASS: game package factory creates a family-linked, uncounted scaffold with explicit release gates.\n");
} finally {
  fs.rmSync(target, { recursive: true, force: true });
}

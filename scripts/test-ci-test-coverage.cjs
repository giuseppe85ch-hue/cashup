"use strict";
const fs = require("node:fs");
const assert = require("node:assert/strict");

const packageJson = JSON.parse(fs.readFileSync("package.json", "utf8"));
const workflow = fs.readFileSync(".github/workflows/product-workspaces.yml", "utf8");
const exclusions = new Map([
  ["test:supabase-live-baseline", "requires an explicitly configured live Supabase environment"],
  ["test:quality-suite", "already runs in the dependency-security verification workflow"]
]);
const testScripts = Object.keys(packageJson.scripts || {}).filter((name) => name.startsWith("test:"));
const invoked = new Set([...workflow.matchAll(/npm run (test:[a-z0-9:-]+)/g)].map((match) => match[1]));
const missing = testScripts.filter((name) => !invoked.has(name) && !exclusions.has(name));
const staleExclusions = [...exclusions.keys()].filter((name) => !testScripts.includes(name));
const unknownInvocations = [...invoked].filter((name) => !testScripts.includes(name));

assert.deepEqual(staleExclusions, [], "remove obsolete CI test exclusions");
assert.deepEqual(unknownInvocations, [], "workflow invokes a test script absent from package.json");
assert.deepEqual(missing, [], "every test script must run in CI or have an explicit documented exclusion");
assert.ok(invoked.has("test:ci-coverage"), "the coverage guard must execute in CI");

const mapped = testScripts.filter((name) => invoked.has(name));
console.log(JSON.stringify({
  result: "PASS",
  packageTestScripts: testScripts.length,
  directlyMappedScripts: mapped.length,
  explicitExclusions: Object.fromEntries(exclusions),
  missingScripts: missing
}, null, 2));

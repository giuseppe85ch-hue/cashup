const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const file = path.join("supabase", "contracts", "motorsport-social-v1.json");
const contract = JSON.parse(fs.readFileSync(file, "utf8"));
assert.equal(contract.contract_id, "CASHUP-MOTORSPORT-SOCIAL-V1");
assert.equal(contract.status, "design_only_not_deployed");
assert.equal(contract.schema, "public");
assert.equal(contract.identity_source, "auth.users.id linked to existing public.profiles.id");

const expectedNew = ["motor_clubs", "motor_club_members", "motor_club_invites"];
assert.deepEqual(contract.entities.map((entity) => entity.name), expectedNew);
const expectedReuse = ["cashup_social_profiles", "cashup_social_follows", "cashup_social_posts", "cashup_social_reports"];
assert.deepEqual(contract.reused_entities.map((entity) => entity.name), expectedReuse);
assert.ok(contract.reused_entities.every((entity) => entity.status_in_repository === "migration_not_live"));
assert.ok(contract.reused_entities.some((entity) => /broad own-follows FOR ALL policy/.test(entity.hardening.join(" "))));
for (const entity of contract.entities) {
  assert.ok(entity.primary_key, entity.name + " must declare a primary key");
  assert.ok(Array.isArray(entity.fields) && entity.fields.length > 0, entity.name + " must declare fields");
  assert.ok(entity.access && Object.keys(entity.access).length >= 3, entity.name + " must declare access rules");
}
const policies = contract.policy_matrix;
assert.equal(policies.default, "deny");
assert.match(policies.exposed_tables, /RLS required/);
assert.match(policies.updates, /USING and WITH CHECK/);
assert.match(policies.authorization, /never sufficient/);
assert.match(policies.client_secrets, /never embed service_role/);
assert.match(policies.results, /no client writes/);
assert.match(policies.realtime, /private channels only/);
assert.match(policies.existing_social_tables, /do not create duplicate/);
assert.ok(contract.deployment_gates.some((gate) => /owner\/non-owner RLS tests/.test(gate)));
assert.ok(contract.deployment_gates.some((gate) => /explicit approval/.test(gate)));
assert.ok(contract.deferred_until_gates.includes("persistent chat and direct messages"));
assert.ok(contract.sources.some((source) => source.includes("/realtime/authorization")));
console.log("CASHUP Motorsport social contract checks passed.");

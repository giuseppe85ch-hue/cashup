import fs from "node:fs";

const migrations = [
  { file: "supabase/migrations/20261215030100_cashup_ecosystem_registry_seed.sql", expected: 24 },
  { file: "supabase/migrations/20261215050000_cashup_full_domain_registry.sql", expected: 52 },
  { file: "supabase/migrations/20261215051000_cashup_registry_complete_84_modules.sql", expected: 8 }
];
const records = new Map();
for (const { file, expected } of migrations) {
  const sql = fs.readFileSync(file, "utf8");
  if (!/insert\\s+into\\s+public\\.cashup_ecosystem_modules[\\s\\S]*?values/i.test(sql)) {
    throw new Error(file + ": module registry INSERT missing");
  }
  let count = 0;
  for (const line of sql.split(/\\r?\\n/)) {
    const match = line.match(/^\\s*\\('([^']+)','([^']+)','([^']+)','([^']*)','([^']+)','(planned|beta|active|paused|retired)'/);
    if (!match) continue;
    const [, key, title, sector, description, route, status] = match;
    if (!/^[a-z0-9][a-z0-9_-]{1,63}$/.test(key)) throw new Error("Invalid module key: " + key);
    if (title.length < 2 || title.length > 100) throw new Error("Invalid title: " + key);
    if (sector.length < 2 || sector.length > 60) throw new Error("Invalid sector: " + key);
    if (description.length > 1000 || !route.startsWith("/")) throw new Error("Invalid module metadata: " + key);
    if (records.has(key)) throw new Error("Duplicate module key: " + key);
    records.set(key, { key, title, sector, description, route, status, file });
    count++;
  }
  if (count !== expected) throw new Error(file + ": expected " + expected + " module records, found " + count);
}

const catalog = JSON.parse(fs.readFileSync("ecosystem/modules.json", "utf8"));
if (!Array.isArray(catalog.modules) || catalog.modules.length !== 84) {
  throw new Error("Expected 84 modules in ecosystem/modules.json");
}
if (records.size !== catalog.modules.length) {
  throw new Error("SQL registry has " + records.size + " modules; catalog has " + catalog.modules.length);
}
for (const module of catalog.modules) {
  const row = records.get(module.id);
  if (!row) throw new Error("Module missing from SQL registry: " + module.id);
  for (const [field, expected] of [
    ["title", module.name],
    ["description", module.description],
    ["route", module.path],
    ["status", module.status]
  ]) {
    if (row[field] !== expected) {
      throw new Error(module.id + ": SQL " + field + " mismatch (expected " + expected + ", found " + row[field] + ")");
    }
  }
}
const added = [...records.values()].filter(row => row.file.includes("15051000"));
if (added.some(row => row.status !== "beta")) {
  throw new Error("The eight additional control modules must remain beta until release gates pass");
}
console.log("CASHUP ecosystem registry OK: 24 + 52 + 8 = 84 unique SQL modules; IDs, titles, descriptions, routes and readiness match the application catalog.");

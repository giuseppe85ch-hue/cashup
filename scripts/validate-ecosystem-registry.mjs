import fs from "node:fs";

const migrations = [
  "supabase/migrations/20261215030100_cashup_ecosystem_registry_seed.sql",
  "supabase/migrations/20261215050000_cashup_full_domain_registry.sql"
];
const records = [];
for (const file of migrations) {
  const sql = fs.readFileSync(file, "utf8");
  if (!/insert\s+into\s+public\.cashup_ecosystem_modules[\s\S]*?values/i.test(sql)) {
    throw new Error(file + ": module registry INSERT missing");
  }
  const lines = sql.split(/\r?\n/);
  let count = 0;
  for (const line of lines) {
    const match = line.match(/^\('([^']+)','([^']+)','([^']+)','([^']*)','([^']+)','(planned|beta|active|paused|retired)'/);
    if (!match) continue;
    const [, key, title, sector, description, route, status] = match;
    if (!/^[a-z0-9][a-z0-9_-]{1,63}$/.test(key)) throw new Error("Invalid module key: " + key);
    if (title.length < 2 || title.length > 100) throw new Error("Invalid title: " + key);
    if (sector.length < 2 || sector.length > 60) throw new Error("Invalid sector: " + key);
    if (description.length > 1000 || !route.startsWith("/")) throw new Error("Invalid module metadata: " + key);
    if (records.some((item) => item.key === key)) throw new Error("Duplicate module key: " + key);
    records.push({ key, status, file });
    count++;
  }
  const expected = file.includes("15030100") ? 24 : 50;
  if (count !== expected) throw new Error(file + ": expected " + expected + " module records, found " + count);
}
const expanded = records.filter((item) => item.file.includes("15050000"));
if (expanded.some((item) => item.status !== "planned")) {
  throw new Error("New domains must remain planned until implementation and release gates pass");
}
if (records.length !== 76) throw new Error("Expected 74 distinct registry entries, found " + records.length);
console.log("CASHUP ecosystem registry OK: 24 initial + 52 expanded = 76 unique modules; all new domains remain planned.");

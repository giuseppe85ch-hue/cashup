const fs=require("node:fs"),path=require("node:path");
const migration=fs.readFileSync(path.join(__dirname,"..","supabase","migrations","20261221110000_cashup_business_operations_import.sql"),"utf8");
const sqlTest=fs.readFileSync(path.join(__dirname,"..","supabase","tests","business_operations_cloud_import_test.sql"),"utf8");
for(const key of ["merchant","seller","deals","commerce","affiliate","sponsored","publisher","feed","measurement","pipeline","ip"])if(!migration.includes("'"+key+"'"))throw Error("Missing module support: "+key);
for(const fragment of ["security invoker","auth.uid()","source_local_id","on conflict","do nothing","pg_column_size","262144","grant execute","to authenticated"])if(!migration.toLowerCase().includes(fragment.toLowerCase()))throw Error("Missing security/idempotency guard: "+fragment);
if(migration.includes("service_role")||/security\s+definer/i.test(migration))throw Error("Import function must not bypass RLS");
for(const fragment of ["idempotency","conflict","immutable revision history","Second user must not read"])if(!sqlTest.toLowerCase().includes(fragment.toLowerCase()))throw Error("Missing SQL regression: "+fragment);
console.log("CASHUP Business Operations cloud import migration contract verified: 11 modules, owner-scoped invoker, private drafts, 256 KiB payload cap, no overwrite and audit history test.");

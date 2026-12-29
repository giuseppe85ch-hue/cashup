import assert from "node:assert/strict";
import {
  escapeContentHtml, normalizeContentRecord, readLocalContent,
  writeLocalContent, collectLocalContent, mergeContentRecords,
  createLocalContentRecord
} from "../ecosystem/content-service.mjs";

class MemoryStorage {
  data = new Map();
  getItem(key) { return this.data.has(key) ? this.data.get(key) : null; }
  setItem(key, value) { this.data.set(key, String(value)); }
}
const storage = new MemoryStorage();
assert.equal(escapeContentHtml("<script>alert('x')</script>"), "&lt;script&gt;alert(&#39;x&#39;)&lt;/script&gt;");
assert.equal(normalizeContentRecord({title:"  "},"market"), null);
const record = createLocalContentRecord({id:"local-1",type:"listing",title:"  Prodotto  ",description:"Descrizione",now:"2026-12-21T00:00:00.000Z"});
assert.equal(record.title,"Prodotto");
assert.equal(record.status,"draft");
assert.equal(writeLocalContent(storage,"market",[record]),true);
assert.equal(readLocalContent(storage,"market").length,1);
assert.equal(readLocalContent(storage,"market")[0].module_key,"market");
const modules=[{id:"market",name:"Market"},{id:"games",name:"Games"}];
assert.equal(collectLocalContent(storage,modules).length,1);
const merged=mergeContentRecords(
 [{id:"same",module_key:"market",title:"Cloud",updated_at:"2026-12-21",origin:"cloud"}],
 [{id:"same",module_key:"market",title:"Local",updated_at:"2026-12-20",origin:"locale"},{id:"local-2",module_key:"games",title:"Solo locale"}]
);
assert.equal(merged.length,2);
assert.equal(merged.find(x=>x.id==="same").title,"Cloud");
const importedMerge=mergeContentRecords(
 [{id:"cloud-uuid",source_local_id:"local-1",module_key:"market",title:"Cloud imported",updated_at:"2026-12-22"}],
 collectLocalContent(storage,modules)
);
assert.equal(importedMerge.length,1,"imported cloud draft should replace local duplicate in global search");
assert.equal(importedMerge[0].id,"cloud-uuid");
assert.equal(importedMerge[0].origin,"cloud");
assert.throws(()=>createLocalContentRecord({title:""}),/Titolo obbligatorio/);
assert.throws(()=>createLocalContentRecord({title:"ok",description:"x".repeat(5001)}),/Descrizione troppo lunga/);
const brokenStorage={getItem(){throw Error("blocked")},setItem(){throw Error("quota")}};
assert.deepEqual(readLocalContent(brokenStorage,"market"),[]);
assert.equal(writeLocalContent(brokenStorage,"market",[record]),false);
console.log("CASHUP shared content service: PASS — safe storage, normalization, validation, HTML escaping, cross-module collection and cloud-preferred deduplication.");

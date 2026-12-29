import assert from "node:assert/strict";
import {
 createLocalContentRecord,writeLocalContent,readLocalContent,
 createContentArchive,validateContentArchive,planContentArchiveRestore,
 applyContentArchiveRestore
} from "../ecosystem/content-service.mjs";
class Store {
 data=new Map();
 getItem(k){return this.data.has(k)?this.data.get(k):null;}
 setItem(k,v){this.data.set(k,String(v));}
 removeItem(k){this.data.delete(k);}
}
const modules=[{id:"market",name:"Market"},{id:"games",name:"Games"}];
const storage=new Store();
const existing=createLocalContentRecord({id:"same",type:"listing",title:"Già presente"});
assert.equal(writeLocalContent(storage,"market",[existing]),true);
const fresh=createLocalContentRecord({id:"new",type:"quiz",title:"Nuovo elemento"});
assert.equal(writeLocalContent(storage,"games",[fresh]),true);
const archive=createContentArchive(storage,modules,"2026-12-21T00:00:00.000Z");
assert.equal(archive.format,"cashup-content-archive");
assert.equal(archive.modules.reduce((n,m)=>n+m.records.length,0),2);
const validated=validateContentArchive(archive,modules);
const plan=planContentArchiveRestore(storage,validated);
assert.equal(plan.reduce((n,x)=>n+x.additions.length,0),0);
const secondStore=new Store();
writeLocalContent(secondStore,"market",[existing]);
const plan2=planContentArchiveRestore(secondStore,validated);
assert.equal(plan2.reduce((n,x)=>n+x.additions.length,0),1);
const result=applyContentArchiveRestore(secondStore,plan2);
assert.equal(result.ok,true);
assert.equal(result.added,1);
assert.equal(readLocalContent(secondStore,"market")[0].title,"Già presente");
assert.equal(readLocalContent(secondStore,"games")[0].id,"new");
assert.throws(()=>validateContentArchive({...archive,format:"other"},modules),/Formato/);
assert.throws(()=>validateContentArchive({...archive,modules:[...archive.modules,{...archive.modules[0]}]},modules),/duplicato/);
assert.throws(()=>validateContentArchive({...archive,modules:[{id:"unknown",records:[]}]},modules),/sconosciuto/);
assert.throws(()=>validateContentArchive({...archive,modules:[{id:"market",records:[{id:"x",title:"ok",status:"hacked"}]}]},modules),/Stato/);
assert.throws(()=>validateContentArchive({...archive,modules:[{id:"market",records:[{id:"x",title:"ok".repeat(100)}]}]},modules),/Elemento non valido/);
assert.throws(()=>validateContentArchive({...archive,modules:[{id:"market",records:[{id:"x",title:"uno"},{id:"x",title:"due"}]}]},modules),/ID elemento duplicato/);
const broken={data:new Map(),getItem(k){return this.data.get(k)||null;},setItem(k,v){if(k.endsWith("games"))throw Error("quota");this.data.set(k,String(v));},removeItem(k){this.data.delete(k);}};
const rollbackPlan=planContentArchiveRestore(broken,validated);
const failed=applyContentArchiveRestore(broken,rollbackPlan);
assert.equal(failed.ok,false);
assert.equal(broken.data.size,0,"partial writes should be rolled back");
console.log("CASHUP archive backup/restore: PASS — export schema, strict validation, preview, non-destructive merge, duplicate preservation and rollback.");

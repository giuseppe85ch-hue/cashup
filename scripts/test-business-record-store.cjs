const assert=require("node:assert/strict");
const Store=require("../shared/business-record-store.js");
const Hospitality=require("../hospitality/core.js");
class MemoryStorage{constructor(){this.data=new Map()}getItem(k){return this.data.has(k)?this.data.get(k):null}setItem(k,v){this.data.set(k,String(v))}}
const storage=new MemoryStorage(),a=Store.create({namespace:"hospitality",businessId:"hotel-a",storage}),b=Store.create({namespace:"hospitality",businessId:"hotel-b",storage});
const guest=a.add("contacts",{title:"Ospite Uno",description:"contatto facoltativo"});
assert.equal(a.list("contacts").length,1);assert.equal(b.list("contacts").length,0);
assert.throws(()=>a.add("contacts",{title:" "}),/obbligatorio/);
assert.throws(()=>a.add("appointments",{title:"Prenotazione",date:"27-12-2026"}),/AAAA-MM-GG/);
assert.equal(a.remove("contacts",guest.id),true);assert.equal(a.remove("contacts",guest.id),false);
assert.throws(()=>Store.create({namespace:"../bad",businessId:"hotel-a",storage}),/Namespace/);
assert.throws(()=>Store.create({namespace:"hospitality",businessId:"hotel-a",storage:{getItem(){return "{bad"}}}).exportData(),/non leggibile/);
assert.equal(Hospitality.dateRange("2026-12-27","2026-12-29").nights,2);
assert.throws(()=>Hospitality.dateRange("2026-12-29","2026-12-27"),/successiva/);
assert.throws(()=>Hospitality.reservation({guest:"",unit:"101",checkIn:"2026-12-27",checkOut:"2026-12-28"}),/obbligatori/);
console.log("business record store and hospitality rules: ok");

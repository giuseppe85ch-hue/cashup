const BusinessRecordStore = typeof module!=="undefined"&&module.exports ? require("../shared/business-record-store.js") : CashupBusinessRecordStore;
const HospitalityCore=(()=>{
  function dateRange(checkIn,checkOut){
    if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(String(checkIn||""))||!/^\\d{4}-\\d{2}-\\d{2}$/.test(String(checkOut||"")))throw new Error("Inserisci date valide per arrivo e partenza.");
    const a=Date.parse(checkIn+"T00:00:00Z"),b=Date.parse(checkOut+"T00:00:00Z");
    if(!Number.isFinite(a)||!Number.isFinite(b)||b<=a)throw new Error("La partenza deve essere successiva all'arrivo.");
    return {checkIn,checkOut,nights:(b-a)/86400000};
  }
  function reservation(input){
    const guest=String(input&&input.guest||"").trim(),unit=String(input&&input.unit||"").trim();
    if(!guest||!unit)throw new Error("Ospite e camera/tavolo/alloggio sono obbligatori.");
    return {guest,unit,...dateRange(input.checkIn,input.checkOut),status:"requested"};
  }
  function createStore(options){return BusinessRecordStore.create(options);}
  return {dateRange,reservation,createStore};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=HospitalityCore;

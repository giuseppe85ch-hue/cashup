// CASHUP universal business record store.
// Local-only adapter: cloud sync, accounts, roles and multi-device access are intentionally not enabled.
(function(root){
  const TYPES = ["contacts","resources","appointments","workOrders","quotes","documents"];
  const clean = value => String(value == null ? "" : value).trim();
  function create(options){
    const o=options||{}, namespace=clean(o.namespace), businessId=clean(o.businessId);
    if(!/^[a-z0-9][a-z0-9._-]{1,63}$/i.test(namespace)) throw new Error("Namespace non valido.");
    if(!/^[a-z0-9][a-z0-9._-]{1,95}$/i.test(businessId)) throw new Error("Identificativo azienda non valido.");
    const storage=o.storage || root.localStorage;
    if(!storage) throw new Error("Archivio locale non disponibile.");
    const key="cashup.business.records.v1."+namespace+"."+businessId;
    const blank=()=>({schemaVersion:1,namespace,businessId,collections:Object.fromEntries(TYPES.map(t=>[t,[]]))});
    function read(){
      let value; try{value=JSON.parse(storage.getItem(key)||"null")}catch(_){throw new Error("Archivio aziendale non leggibile: esporta o ripristina i dati.");}
      if(value===null)return blank();
      if(!value||value.schemaVersion!==1||value.namespace!==namespace||value.businessId!==businessId||!value.collections||TYPES.some(t=>!Array.isArray(value.collections[t]))) throw new Error("Archivio aziendale incompatibile o non appartenente a questa organizzazione.");
      return value;
    }
    function write(data){storage.setItem(key,JSON.stringify(data));return data;}
    function list(type){if(!TYPES.includes(type))throw new Error("Collezione non supportata.");return read().collections[type].map(x=>({...x}));}
    function add(type,input){
      if(!TYPES.includes(type)||!input||typeof input!=="object"||Array.isArray(input))throw new Error("Record non valido.");
      const title=clean(input.title), date=clean(input.date);
      if(!title)throw new Error("Il titolo o nome è obbligatorio.");
      if(date&&!/^\\d{4}-\\d{2}-\\d{2}$/.test(date))throw new Error("La data deve essere nel formato AAAA-MM-GG.");
      const data=read(), now=new Date().toISOString();
      const record={id:"biz-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8),type,title,description:clean(input.description).slice(0,2000),date,status:clean(input.status)||"open",createdAt:now,updatedAt:now};
      data.collections[type].push(record);write(data);return {...record};
    }
    function remove(type,id){
      if(!TYPES.includes(type))throw new Error("Collezione non supportata.");
      const data=read(),before=data.collections[type].length;
      data.collections[type]=data.collections[type].filter(x=>x.id!==id);
      if(data.collections[type].length===before)return false;
      write(data);return true;
    }
    function exportData(){return read();}
    return {key,list,add,remove,exportData,collections:TYPES.slice()};
  }
  root.CashupBusinessRecordStore={create,collections:TYPES.slice()};
  if(typeof module!=="undefined"&&module.exports)module.exports=root.CashupBusinessRecordStore;
})(typeof globalThis!=="undefined"?globalThis:this);

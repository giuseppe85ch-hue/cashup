// Reusable, product-isolated business onboarding for CASHUP workspaces.
(function(root){
  function mount(options){
    const o=options||{}, host=document.getElementById(o.rootId);
    if(!host) throw new Error("Contenitore configurazione aziendale non trovato.");
    const key=String(o.storageKey||"");
    if(!key) throw new Error("Chiave archivio aziendale obbligatoria.");
    const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
    const saved=()=>{try{return JSON.parse(localStorage.getItem(key)||"null")}catch(_){return null}};
    const current=saved()||{};
    const sizes=[["solo","Professionista individuale"],["micro","Microimpresa"],["small","Piccola impresa"],["medium","Media impresa"],["large","Grande impresa"],["enterprise","Enterprise"],["group","Gruppo / holding"]];
    const models=[["b2b","B2B"],["b2c","B2C"],["b2b2c","B2B2C"],["public","Ente pubblico"],["nonprofit","Non profit"],["mixed","Misto"],["other","Altro"]];
    const optionsHtml=(items,value)=>items.map(([v,l])=>'<option value="'+v+'"'+(v===value?' selected':'')+'>'+l+'</option>').join("");
    host.innerHTML='<section class="panel cashup-business-setup"><h2>Configurazione aziendale</h2><p class="muted">Imposta il profilo della tua organizzazione. Il settore è libero: puoi descrivere qualsiasi attività.</p><div class="grid"><div><label>Nome azienda / attività</label><input data-biz="name" maxlength="160" value="'+esc(current.name)+'"></div><div><label>Settore (scrivi liberamente)</label><input data-biz="industry" maxlength="160" placeholder="Es. industria, sanità, formazione, agricoltura..." value="'+esc(current.industry)+'"></div><div><label>Dimensione</label><select data-biz="size">'+optionsHtml(sizes,current.size||"micro")+'</select></div><div><label>Modello operativo</label><select data-biz="operatingModel">'+optionsHtml(models,current.operatingModel||"mixed")+'</select></div><div><label>Paese</label><input data-biz="country" maxlength="80" value="'+esc(current.country)+'"></div><div><label>Valuta</label><input data-biz="currency" maxlength="3" value="'+esc(current.currency||"EUR")+'"></div><div><label>Sedi (una per riga)</label><textarea data-biz="locations" maxlength="2000" placeholder="Sede centrale&#10;Filiale Milano">'+esc((current.locations||[]).map(x=>x.name).join("\n"))+'</textarea></div><div><label>Reparti (separati da virgola)</label><input data-biz="departments" maxlength="1000" value="'+esc((current.departments||[]).join(", "))+'"></div></div><label>Descrizione attività</label><textarea data-biz="description" maxlength="2000">'+esc(current.description)+'</textarea><div class="actions"><button type="button" class="primary" data-biz-save>Salva configurazione</button></div><p class="toast" data-biz-status role="status" aria-live="polite"></p></section>';
    const field=name=>host.querySelector('[data-biz="'+name+'"]');
    host.querySelector("[data-biz-save]").addEventListener("click",()=>{
      try{
        const lines=field("locations").value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
        const profile=(o.profileModel||root.CashupBusinessProfile).create({
          name:field("name").value,industry:field("industry").value,size:field("size").value,
          operatingModel:field("operatingModel").value,country:field("country").value,
          currency:field("currency").value.trim().toUpperCase()||"EUR",
          description:field("description").value,
          locations:lines.map((name,i)=>({id:"location-"+(i+1),name})),
          departments:field("departments").value.split(",")
        });
        localStorage.setItem(key,JSON.stringify(profile));
        host.querySelector("[data-biz-status]").textContent="Configurazione salvata su questo dispositivo per "+(o.productName||"questo prodotto")+".";
        if(typeof o.onSave==="function")o.onSave(profile);
      }catch(error){host.querySelector("[data-biz-status]").textContent=error.message||"Impossibile salvare la configurazione."}
    });
    return {getProfile:saved};
  }
  root.CashupBusinessOnboarding={mount};
})(typeof globalThis!=="undefined"?globalThis:this);

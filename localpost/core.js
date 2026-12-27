const businessNameHelper = typeof module !== "undefined" && module.exports ? require("../shared/business-name.js") : CashupBusinessName;
const LocalPostCore = (() => {
  const tones = {
    professionale: "Un servizio curato, attenzione ai dettagli e qualità ogni giorno.",
    amichevole: "Passa a trovarci: ci fa piacere accoglierti e aiutarti!",
    energico: "È il momento giusto per scoprire la nostra proposta!",
    elegante: "Qualità, cura e attenzione: un'esperienza pensata per te."
  };
  const sectors = {
    ristorante: "Scopri il nostro menu e lasciati ispirare dalle proposte della cucina.",
    barbiere: "Prenditi un momento per il tuo stile: prenota il tuo prossimo appuntamento.",
    officina: "La cura della tua auto comincia dalla manutenzione: contattaci per informazioni.",
    negozio: "Scopri la selezione in negozio: saremo felici di aiutarti a scegliere.",
    hotel: "Organizza il tuo prossimo soggiorno e contattaci per conoscere i servizi disponibili.",
    altro: "Contattaci per conoscere i nostri servizi e trovare la soluzione più adatta."
  };
  function generate({business, sector, city, tone, offer, goal}) {
    const name=businessNameHelper.normalize(business), place=String(city||"").trim();
    if(!name) throw new Error("Inserisci il nome dell'attività.");
    const sectorLabel=String(sector||"attività").trim();
    const base=sectors[sectorLabel.toLowerCase()]||("Presentiamo "+sectorLabel+": scopri le attività, i servizi e le soluzioni disponibili. Contattaci per informazioni dettagliate.");
    const voice=tones[tone]||tones.professionale;
    const objective=goal==="prenotazioni"?" Scrivici per informazioni o per prenotare.":goal==="visite"?" Ti aspettiamo in sede.":" Seguici per scoprire le prossime novità.";
    const promotion=String(offer||"").trim();
    const text=[name+(place?" · "+place:""),base,voice,promotion?("In evidenza: "+promotion+"."):"",objective].filter(Boolean).join("\n\n");
    const tags=["#"+name.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zA-Z0-9]/g,""),"#attivitalocale","#qualita",sectorLabel.toLowerCase()==="ristorante"?"#food":sectorLabel.toLowerCase()==="officina"?"#automotive":sectorLabel.toLowerCase()==="hotel"?"#hospitality":"#"+sectorLabel.normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").replace(/[^a-zA-Z0-9]/g,"").toLowerCase()];
    return {text,hashtags:[...new Set(tags)].join(" "),visual:"Foto originale dell'attività o del servizio, con luce naturale e senza loghi o persone non autorizzate."};
  }
  function normalizeDraft(d) {
    if(!d||typeof d!=="object"||!d.id||!d.text) throw new Error("Bozza non valida.");
    return {id:String(d.id),title:String(d.title||"Contenuto"),text:String(d.text),hashtags:String(d.hashtags||""),status:["bozza","da_approvare","approvato","programmato","pubblicato"].includes(d.status)?d.status:"bozza",createdAt:String(d.createdAt||new Date().toISOString()),updatedAt:new Date().toISOString()};
  }
  return {generate,normalizeDraft};
})();
if(typeof module!=="undefined"&&module.exports) module.exports=LocalPostCore;

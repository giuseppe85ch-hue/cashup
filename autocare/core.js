const AutoCareCore=(()=>{
  function consumption(previous,current,litres){
    const a=Number(previous),b=Number(current),l=Number(litres);
    if(!Number.isFinite(a)||!Number.isFinite(b)||!Number.isFinite(l)||a<0||b<=a||l<=0)throw new Error("Controlla chilometraggio e litri: il nuovo chilometraggio deve essere maggiore del precedente.");
    return Math.round(l/(b-a)*100000)/1000;
  }
  function fullToFull(entries,current){
    if(!Array.isArray(entries)||!current||typeof current!=="object")throw new Error("Registro rifornimenti non valido.");
    const vehicleId=String(current.vehicleId||""),odo=Number(current.odo),litres=Number(current.litres);
    if(!vehicleId||!Number.isFinite(odo)||odo<0||!Number.isFinite(litres)||litres<=0)throw new Error("Dati rifornimento non validi.");
    if(current.fullTank!==true)throw new Error("Il consumo pieno-pieno si calcola solo quando il rifornimento completa il serbatoio.");
    const sameVehicle=entries.filter(x=>x&&x.vehicleId===vehicleId).map(x=>({...x,odo:Number(x.odo),litres:Number(x.litres)}));
    if(sameVehicle.some(x=>!Number.isFinite(x.odo)||x.odo<0||!Number.isFinite(x.litres)||x.litres<=0))throw new Error("Il registro contiene un rifornimento non valido.");
    if(sameVehicle.some(x=>x.odo>odo))throw new Error("Il nuovo chilometraggio non può essere inferiore a un rifornimento già registrato per questo veicolo.");
    const previousFull=sameVehicle.filter(x=>x.fullTank===true&&x.odo<odo).sort((a,b)=>a.odo-b.odo).at(-1);
    if(!previousFull)return null;
    const litresSinceFull=sameVehicle.filter(x=>x.odo>previousFull.odo&&x.odo<=odo).reduce((sum,x)=>sum+x.litres,litres);
    return {consumption:consumption(previousFull.odo,odo,litresSinceFull),distanceKm:odo-previousFull.odo,litres:litresSinceFull,fromOdometer:previousFull.odo,toOdometer:odo};
  }
  return {consumption,fullToFull};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=AutoCareCore;

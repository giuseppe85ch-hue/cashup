const fs=require("node:fs"),core=require("../autocare/core.js"),html=fs.readFileSync("autocare/index.html","utf8");
if(core.consumption(10000,10500,40)!==8)throw Error("Consumption calculation incorrect");
let bad=false;try{core.consumption(10000,10000,40)}catch(_){bad=true}if(!bad)throw Error("Invalid odometer accepted");
const entries=[{vehicleId:"car-1",odo:10000,litres:30,fullTank:true},{vehicleId:"car-1",odo:10200,litres:20,fullTank:false},{vehicleId:"car-2",odo:10300,litres:12,fullTank:true}];
const calc=core.fullToFull(entries,{vehicleId:"car-1",odo:10500,litres:25,fullTank:true});
if(!calc||calc.consumption!==9||calc.distanceKm!==500||calc.litres!==45)throw Error("Full-to-full calculation must include all intermediate refuels for the same vehicle");
let partialRejected=false;try{core.fullToFull(entries,{vehicleId:"car-1",odo:10500,litres:25,fullTank:false})}catch(_){partialRejected=true}if(!partialRejected)throw Error("Full-to-full calculation must reject a partial current refuel");
let rollbackRejected=false;try{core.fullToFull(entries,{vehicleId:"car-1",odo:10100,litres:10,fullTank:true})}catch(_){rollbackRejected=true}if(!rollbackRejected)throw Error("Full-to-full calculation must reject odometer rollback");
if(core.fullToFull([], {vehicleId:"car-1",odo:10500,litres:25,fullTank:true})!==null)throw Error("First full tank must establish a baseline, not a consumption result");
const other=core.fullToFull(entries,{vehicleId:"car-2",odo:10400,litres:10,fullTank:true});if(!other||other.consumption!==10)throw Error("Vehicle records must remain isolated");
for(const t of ['id="addVehicle"','id="addFuel"','id="addService"','id="fullTank"','pieno-pieno','localStorage','Esporta dati JSON','nessun collegamento OBD-II'])if(!html.includes(t))throw Error("AutoCare page missing "+t);
if(!html.includes('<script src="../shared/download-json.js"></script>')||!html.includes('CashupJsonDownload.download(data(),"cashup-autocare-data.json")'))throw Error("Shared JSON export integration missing");
if(!html.includes('<script src="../shared/html-escape.js"></script>')||!html.includes("CashupHtml.escape(s)"))throw Error("Shared HTML escape integration missing");
if(!html.includes('<script src="../shared/business-profile.js"></script>'))throw Error("Universal business profile integration missing");

console.log("AutoCare workspace checks passed: validation, monotonic odometer, vehicle isolation, full-to-full consumption and local persistence disclosure.");

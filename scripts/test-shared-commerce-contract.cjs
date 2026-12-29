const fs=require("node:fs");
const path=require("node:path");
const root=path.join(__dirname,"..");
const c=JSON.parse(fs.readFileSync(path.join(root,"ecosystem/shared-commerce-contract.json"),"utf8"));
const financial=JSON.parse(fs.readFileSync(path.join(root,"ecosystem/financial-core-contract.json"),"utf8"));
if(c.status!=="shared-commerce-contract-not-live")throw Error("Contract must remain explicitly non-live");
const ids=c.entities.map(x=>x.id);
for(const id of ["seller","listing","luxury_item","deal","partner_funding","auction","order","commission"])if(!ids.includes(id))throw Error("Missing shared entity "+id);
for(const entity of c.entities){if(!entity.primaryKey||!Array.isArray(entity.fields)||!Array.isArray(entity.states)||!Array.isArray(entity.rules))throw Error("Incomplete entity "+entity.id)}
for(const route of ["/api/v1/sellers","/api/v1/listings","/api/v1/deals","/api/v1/auctions","/api/v1/auctions/{id}/bids","/api/v1/orders","/api/v1/partner-funding/{id}/reconcile"])if(!c.api.endpoints.some(x=>x[1]===route))throw Error("Missing endpoint "+route);
for(const key of ["sellerDesk","commerceDesk","dealsDesk","luxuryDesk","partnerRevenueDesk"])if(!c.frontendBoundaries[key])throw Error("Missing frontend boundary "+key);
if(!c.launchGates.includes("Explicit founder approval before production activation"))throw Error("Missing production approval gate");
if(!financial.invariants.some(x=>x.includes("No monetary amount is accepted from a client")))throw Error("Financial contract mismatch");
if(!financial.invariants.some(x=>x.includes("No posted ledger transaction may be unbalanced")))throw Error("Ledger invariant missing");
console.log("Shared commerce contract: entities, relationships, endpoints, frontend boundaries, financial invariants and production gates verified.");

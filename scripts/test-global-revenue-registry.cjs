"use strict";
const fs=require("node:fs");
const assert=require("node:assert/strict");

const registry=JSON.parse(fs.readFileSync("monetization/global-revenue-registry.schema.json","utf8"));
const strategy=fs.readFileSync("monetization/GLOBAL_REVENUE_ENGINE_2027-01-01.md","utf8");
const unique=(values,label)=>{
 assert.ok(Array.isArray(values)&&values.length>0,label+" must be a non-empty array");
 assert.equal(new Set(values).size,values.length,label+" contains duplicates");
 for(const value of values)assert.equal(typeof value,"string",label+" entries must be strings");
};
unique(registry.stages,"stages");
unique(registry.revenueModels,"revenueModels");
unique(registry.regions,"regions");
unique(registry.sectors,"sectors");
assert.equal(registry.stages[0],"researched");
assert.equal(registry.stages.at(-1),"first_payout_verified");
assert.ok(registry.revenueModels.includes("direct_fixed_campaign"));
assert.ok(registry.revenueModels.includes("recurring_affiliate"));
assert.ok(registry.revenueModels.includes("api_usage"));
assert.ok(registry.revenueModels.includes("digital_asset_royalty"));
assert.ok(registry.regions.includes("middle_east"));
assert.ok(registry.regions.includes("east_asia"));
assert.ok(registry.sectors.includes("payments_bnpl"));
assert.ok(registry.sectors.includes("agriculture_food"));
for(const key of ["official_source_url","checked_at","territory_eligibility","publisher_requirements","payout_terms","tax_requirements","privacy_and_regulatory_review"])
 assert.ok(registry.requiredEvidence.includes(key),"missing evidence field "+key);
for(const key of ["no_unapproved_spend","no_unlicensed_financial_intermediation","no_cashback_without_partner_funding_and_written_permission","no_personal_data_resale","no_revenue_claim_without_reconciled_payout","no_mass_unsolicited_email"])
 assert.equal(registry.guardrails[key],true,"missing commercial guardrail "+key);
assert.ok(Array.isArray(registry.prospects)&&registry.prospects.length>0,"sourced prospect registry must be populated");
const prospectIds=new Set();
for(const prospect of registry.prospects){
 assert.ok(prospect.id&&typeof prospect.id==="string","each prospect needs a stable ID");
 assert.ok(!prospectIds.has(prospect.id),"duplicate prospect ID: "+prospect.id);
 prospectIds.add(prospect.id);
 assert.ok(/^https:\/\//.test(prospect.officialSourceUrl),"each prospect needs an official HTTPS source");
 assert.ok(/^2027-01-01$/.test(prospect.checkedAt),"each prospect needs a dated research check");
 assert.ok(["researched","contacted"].includes(prospect.stage),"seed prospects must remain research/contact stage");
 assert.notEqual(prospect.approvalStatus,"approved","no unverified approval may be recorded");
 assert.notEqual(prospect.agreementStatus,"signed","no unverified agreement may be recorded");
 assert.notEqual(prospect.permissions.cashback,"permitted","cashback requires separate written approval");
 assert.equal(prospect.evidence.reconciledPayout,false,"no payout may be claimed without reconciliation");
}
assert.ok(registry.prospects.some(p=>p.brand==="Awin"&&p.stage==="contacted"&&p.outreachStatus==="submitted"),"existing Awin enquiry must retain its evidenced outreach status");
for(const phrase of ["Direct media sales","Programmatic media","Affiliate commerce","CASHUP SaaS/IP","Digital asset licensing","Regional expansion","Launch gates"])
 assert.ok(strategy.includes(phrase),"strategy missing section "+phrase);
console.log(JSON.stringify({result:"PASS",revenueModels:registry.revenueModels.length,regions:registry.regions.length,sectors:registry.sectors.length,prospects:registry.prospects.length,uniqueProspectIds:prospectIds.size,liveMonetizationActivated:false},null,2));

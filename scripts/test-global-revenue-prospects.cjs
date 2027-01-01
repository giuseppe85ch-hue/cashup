"use strict";
const fs=require("node:fs");
const assert=require("node:assert/strict");
const registry=JSON.parse(fs.readFileSync("monetization/global-revenue-registry.schema.json","utf8"));
const schema=JSON.parse(fs.readFileSync("monetization/global-revenue-prospect.schema.json","utf8"));
const required=schema.required;
const props=schema.properties;
const valid={
 id:"CASHUP-TEST-000001",legalEntity:"Example Partner Ltd",brand:"Example",officialWebsite:"https://example.com",
 country:"IT",region:"europe_eea",sector:"software_cloud_ai",commercialRoute:"software_partner",
 proposedPlacement:"Clearly disclosed, opt-in software referral placement in a relevant CASHUP tools directory.",
 revenueModels:["recurring_affiliate"],stage:"researched",officialSourceUrl:"https://example.com/partners",
 checkedAt:"2027-01-01",territoryEligibility:"unknown",publisherRequirements:["Eligibility not yet confirmed"],
 payoutTerms:{model:"unknown",currency:"EUR",rateOrFormula:"not published",attribution:"not confirmed",threshold:"not confirmed",schedule:"not confirmed",reversalTerms:"not confirmed"},
 costs:{upfront:"unknown; no spend authorised",recurringMonthly:"unknown",minimumCommitment:"unknown"},
 permissions:{incentivizedTraffic:"unknown",cashback:"unknown",writtenEvidenceUrl:null},
 taxRequirements:"Confirm tax forms and invoicing before activation.",privacyReview:"not_started",
 contactRoute:"Official partner page https://example.com/partners",outreachStatus:"not_contacted",responseStatus:"none",
 approvalStatus:"not_applied",agreementStatus:"none",
 evidence:{approvalUrl:null,agreementUrl:null,integrationEvidenceUrl:null,payoutEvidenceUrl:null,reconciledPayout:false}
};
function validate(p){
 const errors=[];
 if(!p||typeof p!=="object"||Array.isArray(p))return ["record must be an object"];
 for(const k of Object.keys(p))if(!required.includes(k))errors.push("unexpected property: "+k);
 for(const k of required)if(!(k in p))errors.push("missing required property: "+k);
 for(const [k,d] of Object.entries(props)){
  if(!(k in p))continue;
  const v=p[k];
  if(d.enum&&!d.enum.includes(v))errors.push(k+": invalid enum");
  if(d.type==="string"&&(typeof v!=="string"||(d.minLength&&v.length<d.minLength)))errors.push(k+": invalid string");
  if(d.format==="uri"){try{const u=new URL(v);if(!["http:","https:"].includes(u.protocol))throw Error()}catch{errors.push(k+": invalid URL")}}
  if(d.format==="date"&&(typeof v!=="string"||! /^\d{4}-\d{2}-\d{2}$/.test(v)))errors.push(k+": invalid date");
  if(d.type==="array"){
   if(!Array.isArray(v)||v.length<(d.minItems||0))errors.push(k+": invalid array");
   else{if(d.uniqueItems&&new Set(v).size!==v.length)errors.push(k+": duplicate values");for(const item of v)if(d.items.enum&&!d.items.enum.includes(item))errors.push(k+": invalid item "+item)}
  }
  if(d.type==="object"){
   if(!v||typeof v!=="object"||Array.isArray(v))errors.push(k+": invalid object");
   else{
    for(const f of d.required||[])if(!(f in v))errors.push(k+": missing "+f);
    for(const f of Object.keys(v))if(d.additionalProperties===false&&!d.properties[f])errors.push(k+": unexpected "+f);
    for(const [f,fd] of Object.entries(d.properties||{})){
     if(!(f in v))continue;const x=v[f];
     if(fd.enum&&!fd.enum.includes(x))errors.push(k+"."+f+": invalid enum");
     if(fd.type==="string"&&typeof x!=="string")errors.push(k+"."+f+": must be string");
     if(fd.pattern&&typeof x==="string"&&!new RegExp(fd.pattern).test(x))errors.push(k+"."+f+": pattern mismatch");
     if(Array.isArray(fd.type)&&!fd.type.some(t=>t==="null"?x===null:typeof x===t))errors.push(k+"."+f+": invalid type");
     if(fd.type==="boolean"&&typeof x!=="boolean")errors.push(k+"."+f+": must be boolean");
     if(fd.format==="uri"&&typeof x==="string"){try{const u=new URL(x);if(!["http:","https:"].includes(u.protocol))throw Error()}catch{errors.push(k+"."+f+": invalid URL")}}
    }
   }
  }
 }
 if(p.stage&&["approved","contracted","integrated","live","first_payout_verified"].includes(p.stage)&&
    (p.approvalStatus!=="approved"||!p.evidence?.approvalUrl))errors.push("approval stage requires documented approval");
 if(p.stage&&["contracted","integrated","live","first_payout_verified"].includes(p.stage)&&
    (p.agreementStatus!=="signed"||!p.evidence?.agreementUrl))errors.push("contract stage requires signed agreement evidence");
 if(p.stage&&["integrated","live","first_payout_verified"].includes(p.stage)&&!p.evidence?.integrationEvidenceUrl)errors.push("integrated stage requires integration evidence");
 if(p.stage==="first_payout_verified"&&(!p.evidence?.payoutEvidenceUrl||p.evidence?.reconciledPayout!==true))errors.push("first payout requires reconciled payout evidence");
 if(p.permissions?.cashback==="permitted"&&!p.permissions?.writtenEvidenceUrl)errors.push("cashback permission requires written evidence");
 return errors;
}
const ids=new Set();
for(const prospect of registry.prospects){const errors=validate(prospect);assert.deepEqual(errors,[],"invalid prospect "+prospect?.id+": "+errors.join("; "));assert.ok(!ids.has(prospect.id),"duplicate prospect ID "+prospect.id);ids.add(prospect.id)}
assert.deepEqual(validate(valid),[],"valid researched prospect fixture must pass");
const invalid=[];
let p=structuredClone(valid);delete p.officialSourceUrl;invalid.push(["missing source",p]);
p=structuredClone(valid);p.stage="approved";invalid.push(["unapproved stage",p]);
p=structuredClone(valid);p.permissions.cashback="permitted";invalid.push(["cashback without written proof",p]);
p=structuredClone(valid);p.stage="first_payout_verified";p.approvalStatus="approved";p.evidence.approvalUrl="https://example.com/approval";p.agreementStatus="signed";p.evidence.agreementUrl="https://example.com/agreement";p.evidence.integrationEvidenceUrl="https://example.com/integration";invalid.push(["fake payout",p]);
for(const [label,sample] of invalid)assert.ok(validate(sample).length>0,label+" must be rejected");

const requiredExpansionIds=[
 "CASHUP-CUMULOCITY-IIOT-0057","CASHUP-SENSFLO-INDUSTRIAL-0058","CASHUP-FOTRIC-INDUSTRIAL-0059",
 "CASHUP-OVERVIS-INDUSTRIAL-0060","CASHUP-SENSIBO-SMART-HOME-0061","CASHUP-SENDCLOUD-LOGISTICS-0062",
 "CASHUP-OPEQ-SOFTWARE-REFERRAL-0063","CASHUP-EASUNPOWER-ENERGY-0064"
];
for(const id of requiredExpansionIds)assert.ok(ids.has(id),"missing event-090 global prospect "+id);
assert.ok(registry.prospects.length>=64,"global revenue registry must retain at least 64 distinct prospects");
assert.ok(registry.prospects.length>=69,"global revenue registry must retain at least 69 distinct prospects");
assert.ok(registry.prospects.length>=74,"global revenue registry must retain at least 74 distinct prospects");
assert.ok(registry.prospects.length>=79,"global revenue registry must retain at least 79 distinct prospects");
assert.ok(registry.prospects.length>=82,"global revenue registry must retain at least 82 distinct prospects");
assert.ok(registry.prospects.length>=86,"global revenue registry must retain at least 86 distinct prospects");
const requiredEvent104Ids=["CASHUP-UQPAY-APAC-0083","CASHUP-TRANSWAP-APAC-0084","CASHUP-AIRWALLEX-GLOBAL-0085","CASHUP-SOLAX-ENERGY-0086"];
for(const id of requiredEvent104Ids){
 assert.ok(ids.has(id),"missing event-104 global prospect "+id);
 const p=registry.prospects.find(x=>x.id===id);
 assert.equal(p.stage,"researched",id+" must remain researched until contacted");
 assert.equal(p.outreachStatus,"not_contacted",id+" must not imply unverified outreach");
 assert.equal(p.approvalStatus,"not_applied",id+" must not imply programme approval");
 assert.equal(p.agreementStatus,"none",id+" must not imply an agreement");
}

const requiredEvent103Ids=["CASHUP-NOMAD-ESIM-0080","CASHUP-VYNK-ESIM-0081","CASHUP-HELLOSAFE-INSURANCE-0082"];
for(const id of requiredEvent103Ids){
 assert.ok(ids.has(id),"missing event-103 global prospect "+id);
 const p=registry.prospects.find(x=>x.id===id);
 assert.equal(p.stage,"researched",id+" must remain researched until contacted");
 assert.equal(p.outreachStatus,"not_contacted",id+" must not imply unverified outreach");
 assert.equal(p.approvalStatus,"not_applied",id+" must not imply programme approval");
 assert.equal(p.agreementStatus,"none",id+" must not imply an agreement");
}
const worldNomads=registry.prospects.find(p=>p.id==="CASHUP-WORLDNOMADS-0013");
assert.equal(worldNomads.permissions.incentivizedTraffic,"prohibited","World Nomads coupon/incentive restriction must remain explicit");
assert.equal(worldNomads.permissions.cashback,"prohibited","World Nomads coupon/incentive restriction must remain explicit");

const requiredEvent102Ids=["CASHUP-ENVATO-CREATIVE-0075","CASHUP-HUBSPOT-GLOBAL-0005","CASHUP-SEMRUSH-SEO-0077","CASHUP-MONDAY-WORK-MGMT-0078","CASHUP-ADOBE-CREATIVE-0079"];
for(const id of requiredEvent102Ids){
 assert.ok(ids.has(id),"missing event-102 global prospect "+id);
 const p=registry.prospects.find(x=>x.id===id);
 assert.equal(p.stage,"researched",id+" must remain researched until contacted");
 assert.equal(p.outreachStatus,"not_contacted",id+" must not imply unverified outreach");
 assert.equal(p.approvalStatus,"not_applied",id+" must not imply programme approval");
 assert.equal(p.agreementStatus,"none",id+" must not imply an agreement");
}
const semrush=registry.prospects.find(p=>p.id==="CASHUP-SEMRUSH-SEO-0077");
assert.equal(semrush.permissions.incentivizedTraffic,"prohibited","Semrush incentive restriction must remain explicit");
assert.equal(semrush.permissions.cashback,"prohibited","Semrush cashback restriction must remain explicit");

const requiredEvent101Ids=["CASHUP-SHOPIFY-COMMERCE-0070","CASHUP-HOSTINGER-WEBHOST-0071","CASHUP-NORDVPN-SECURITY-0072","CASHUP-FIVERR-MARKETPLACE-0073","CASHUP-UDEMY-LEARNING-0074"];
for(const id of requiredEvent101Ids){
 assert.ok(ids.has(id),"missing event-101 global prospect "+id);
 const p=registry.prospects.find(x=>x.id===id);
 assert.equal(p.stage,"researched",id+" must remain researched until contacted");
 assert.equal(p.outreachStatus,"not_contacted",id+" must not imply unverified outreach");
 assert.equal(p.approvalStatus,"not_applied",id+" must not imply programme approval");
 assert.equal(p.agreementStatus,"none",id+" must not imply an agreement");
}

const requiredEvent099Ids=["CASHUP-FEVER-EXPERIENCES-0065","CASHUP-TRAVALA-TRAVEL-0066","CASHUP-TRIPCOM-GLOBAL-0045","CASHUP-DATABOX-GLOBAL-0035","CASHUP-WEGO-TRAVEL-0069"];
for(const id of requiredEvent099Ids){
 assert.ok(ids.has(id),"missing event-099 global prospect "+id);
 const p=registry.prospects.find(x=>x.id===id);
 assert.equal(p.stage,"researched",id+" must remain researched until contacted");
 assert.equal(p.outreachStatus,"not_contacted",id+" must not imply unverified outreach");
 assert.equal(p.approvalStatus,"not_applied",id+" must not imply programme approval");
 assert.equal(p.agreementStatus,"none",id+" must not imply an agreement");
}
const wego=registry.prospects.find(p=>p.id==="CASHUP-WEGO-TRAVEL-0069");
assert.equal(wego.permissions.incentivizedTraffic,"prohibited","Wego incentive restriction must remain explicit");
assert.equal(wego.permissions.cashback,"unknown","Wego cashback permission must not be inferred");

const fotric=registry.prospects.find(p=>p.id==="CASHUP-FOTRIC-INDUSTRIAL-0059");
assert.equal(fotric.stage,"contacted","FOTRIC stage must reflect the sent enquiry");
assert.equal(fotric.outreachStatus,"submitted","FOTRIC outreach status must match the verified Gmail send");
const easun=registry.prospects.find(p=>p.id==="CASHUP-EASUNPOWER-ENERGY-0064");
assert.equal(easun.stage,"contacted","EASUNPOWER stage must reflect the sent enquiry");
assert.equal(easun.outreachStatus,"submitted","EASUNPOWER outreach status must match the verified Gmail send");
for(const id of requiredExpansionIds.filter(id=>!["CASHUP-FOTRIC-INDUSTRIAL-0059","CASHUP-EASUNPOWER-ENERGY-0064"].includes(id))){
 const p=registry.prospects.find(x=>x.id===id);
 assert.equal(p.stage,"researched",id+" must remain researched until contacted");
 assert.equal(p.outreachStatus,"not_contacted",id+" must not imply unverified outreach");
}


const requiredEvent105Ids=["CASHUP-BUILDIUM-AFFILIATE-0053","CASHUP-SUPCON-INDUSTRIAL-0088","CASHUP-WEBHR-PEOPLE-0089","CASHUP-LANO-GLOBAL-HR-0090","CASHUP-BRITISHCOUNCIL-EDU-0091"];
for(const id of requiredEvent105Ids){
 assert.ok(ids.has(id),"missing event-105 global prospect "+id);
 const p=registry.prospects.find(x=>x.id===id);
 assert.equal(p.stage,"researched",id+" must remain researched until contacted");
 assert.equal(p.outreachStatus,"not_contacted",id+" must not imply unverified outreach");
 assert.equal(p.approvalStatus,"not_applied",id+" must not imply programme approval");
 assert.equal(p.agreementStatus,"none",id+" must not imply an agreement");
 assert.equal(p.evidence.reconciledPayout,false,id+" must not imply realised revenue");
}
assert.ok(registry.prospects.length>=91,"global revenue registry must retain at least 91 distinct prospects");


const requiredEvent107Ids=["CASHUP-TICKETMASTER-GLOBAL-0098","CASHUP-WISE-WEBSITE-PARTNERS-0099"];
for(const id of requiredEvent107Ids){
 assert.ok(ids.has(id),"missing event-107 global prospect "+id);
 const p=registry.prospects.find(x=>x.id===id);
 assert.equal(p.stage,"researched",id+" must remain researched until contacted");
 assert.equal(p.outreachStatus,"not_contacted",id+" must not imply unverified outreach");
 assert.equal(p.approvalStatus,"not_applied",id+" must not imply programme approval");
 assert.equal(p.agreementStatus,"none",id+" must not imply an agreement");
 assert.equal(p.evidence.reconciledPayout,false,id+" must not imply realised revenue");
}
assert.ok(registry.prospects.length>=110,"global revenue registry must retain at least 97 distinct unique programmes");
assert.equal(new Set(registry.prospects.map(p=>p.brand.toLowerCase().replace(/[^a-z0-9]/g,""))).size,registry.prospects.length,"duplicate normalized brand/programme records must not inflate the prospect count");

const requiredEvent106Ids=["CASHUP-TRYHACKME-CYBER-0092","CASHUP-ECCOUNCIL-LEARNING-0093","CASHUP-SENSIBO-SMART-HOME-0061","CASHUP-PIPEDRIVE-AFFILIATE-0095","CASHUP-AVOCA-HOME-SERVICES-0096","CASHUP-HARK-IIOT-0097"];
for(const id of requiredEvent106Ids){
 assert.ok(ids.has(id),"missing event-106 global prospect "+id);
 const p=registry.prospects.find(x=>x.id===id);
 assert.equal(p.stage,"researched",id+" must remain researched until contacted");
 assert.equal(p.outreachStatus,"not_contacted",id+" must not imply unverified outreach");
 assert.equal(p.approvalStatus,"not_applied",id+" must not imply programme approval");
 assert.equal(p.agreementStatus,"none",id+" must not imply an agreement");
 assert.equal(p.evidence.reconciledPayout,false,id+" must not imply realised revenue");
}
assert.ok(registry.prospects.length>=97,"global revenue registry must retain at least 97 distinct prospects");


const requiredEvent114Ids=["CASHUP-ZENDESK-MARKETING-AFFILIATE-0100","CASHUP-KASPERSKY-GLOBAL-AFFILIATE-0101","CASHUP-AGENCYANALYTICS-SAAS-AFFILIATE-0102"];
for(const id of requiredEvent114Ids){
 assert.ok(ids.has(id),"missing event-114 global prospect "+id);
 const p=registry.prospects.find(x=>x.id===id);
 assert.equal(p.stage,"researched",id+" must remain researched until contacted");
 assert.equal(p.outreachStatus,"not_contacted",id+" must not imply unverified outreach");
 assert.equal(p.approvalStatus,"not_applied",id+" must not imply programme approval");
 assert.equal(p.agreementStatus,"none",id+" must not imply an agreement");
 assert.equal(p.evidence.reconciledPayout,false,id+" must not imply realised revenue");
}

const requiredEvent115Ids=["CASHUP-UPCLOUD-CLOUD-AFFILIATE-0103","CASHUP-CLOUDTALK-RECURRING-AFFILIATE-0104","CASHUP-PEARSON-INFORMIT-AFFILIATE-0105"];
for(const id of requiredEvent115Ids){
 assert.ok(ids.has(id),"missing event-115 global prospect "+id);
 const p=registry.prospects.find(x=>x.id===id);
 assert.equal(p.stage,"researched",id+" must remain researched until contacted");
 assert.equal(p.outreachStatus,"not_contacted",id+" must not imply unverified outreach");
 assert.equal(p.approvalStatus,"not_applied",id+" must not imply programme approval");
 assert.equal(p.agreementStatus,"none",id+" must not imply an agreement");
 assert.equal(p.evidence.reconciledPayout,false,id+" must not imply realised revenue");
}

const requiredEvent116Ids=["CASHUP-FRESHWORKS-GLOBAL-AFFILIATE-0106","CASHUP-RINGCENTRAL-PARTNERCOMMERCE-0107"];
for(const id of requiredEvent116Ids){
 assert.ok(ids.has(id),"missing event-116 global prospect "+id);
 const p=registry.prospects.find(x=>x.id===id);
 assert.equal(p.stage,"researched",id+" must remain researched until contacted");
 assert.equal(p.outreachStatus,"not_contacted",id+" must not imply unverified outreach");
 assert.equal(p.approvalStatus,"not_applied",id+" must not imply programme approval");
 assert.equal(p.agreementStatus,"none",id+" must not imply an agreement");
 assert.equal(p.evidence.reconciledPayout,false,id+" must not imply realised revenue");
}

const requiredEvent118Ids=["CASHUP-PREPLY-LANGUAGE-LEARNING-0108","CASHUP-ROCKETLANGUAGES-AFFILIATE-0109","CASHUP-RENOGY-SOLAR-AFFILIATE-0110","CASHUP-INSUREANDGO-TRAVEL-INSURANCE-0111","CASHUP-DROPS-LANGUAGE-APP-0112","CASHUP-PROMOVA-LANGUAGE-LEARNING-0113","CASHUP-BABBEL-PARTNER-PROGRAM-0114","CASHUP-HELIUM10-ECOMMERCE-SAAS-0115"];
for(const id of requiredEvent118Ids){
 assert.ok(ids.has(id),"missing event-118 global prospect "+id);
 const p=registry.prospects.find(x=>x.id===id);
 assert.equal(p.stage,"researched",id+" must remain researched until contacted");
 assert.equal(p.outreachStatus,"not_contacted",id+" must not imply unverified outreach");
 assert.equal(p.approvalStatus,"not_applied",id+" must not imply programme approval");
 assert.equal(p.agreementStatus,"none",id+" must not imply an agreement");
 assert.equal(p.evidence.reconciledPayout,false,id+" must not imply realised revenue");
}
console.log(JSON.stringify({result:"PASS",registeredProspects:ids.size,validFixture:true,rejectedCases:invalid.length,liveMonetizationActivated:false},null,2));

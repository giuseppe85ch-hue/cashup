#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const value = (flag) => { const i=args.indexOf(flag); return i<0?null:args[i+1]||null; };
const familyId=value("--family"), gameId=value("--id"), title=value("--title");
if(args.includes("--help")||!familyId||!gameId||!title){
  console.log("Usage: node scripts/new-game-package.mjs --family FAMILY_ID --id cashup-game-id --title \"Game title\"");
  process.exit(args.includes("--help")?0:2);
}
if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(gameId)) throw new Error("Game ID must be lowercase kebab-case.");
const families=JSON.parse(fs.readFileSync(path.join(root,"games/families.json"),"utf8"));
const family=families.families.find(x=>x.id===familyId);
if(!family) throw new Error("Unknown family: "+familyId);
const target=path.join(root,"games/products",gameId);
if(fs.existsSync(target)) throw new Error("Game package already exists: "+gameId);
const pkg={
  schemaVersion:1,project:"CASHUP",id:gameId,title,familyId:family.id,category:family.category,
  status:"design",playable:false,productionReady:false,miniGame:false,
  design:{coreMechanics:family.mechanics,modes:family.modes,input:family.input,uniqueHook:"",rules:"",winCondition:"",lossCondition:"",progression:"",contentPlan:[]},
  implementation:{entryPoint:"src/index.js",assets:[],audio:[],saveSchema:null,multiplayer:null,antiCheat:null,localization:["it-IT","en-US"]},
  qualityGates:{gameplayLoop:false,controls:false,accessibility:false,saveLoad:false,offlineBehavior:false,securityReview:false,deviceQA:false,regressionTests:false,releaseApproval:false},
  counting:{countsTowardMainCatalog:false,reason:"A game is counted only after its individual gameplay, content, assets, accessibility, security, device QA and release approval are complete."}
};
fs.mkdirSync(path.join(target,"src"),{recursive:true});
fs.writeFileSync(path.join(target,"game.json"),JSON.stringify(pkg,null,2)+"\n");
fs.writeFileSync(path.join(target,"README.md"),"# "+title+"\n\nCASHUP original game package.\n\n- Family: `"+family.id+"`\n- Category: `"+family.category+"`\n- Status: design only; not playable or counted.\n\n## Acceptance gates\n\nComplete every gate in `game.json` before release. Do not mark the game playable or count it toward the open-ended main-catalogue ambition until it passes individual QA and release approval.\n");
fs.writeFileSync(path.join(target,"src","index.js"),'export function createGame() {\n  throw new Error("Game implementation pending: complete the approved design and gameplay loop.");\n}\n');
console.log(JSON.stringify({created:path.relative(root,target),id:gameId,family:family.id,category:family.category,status:"design",countsTowardMainCatalog:false},null,2));

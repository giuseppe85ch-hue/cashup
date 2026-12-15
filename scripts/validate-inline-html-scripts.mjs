import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";

const files=["ecosystem/index.html","ecosystem/workspace.html","games/index.html","agents/index.html"];
const tempDir=fs.mkdtempSync(path.join(os.tmpdir(),"cashup-inline-modules-"));
let count=0;
try {
  for(const file of files){
    const html=fs.readFileSync(file,"utf8");
    const scripts=[...html.matchAll(/<script([^>]*)>([\\s\\S]*?)<\\/script>/gi)]
      .map(m=>({attributes:m[1]||"",source:m[2]}))
      .filter(s=>s.source.trim());
    for(let i=0;i<scripts.length;i++){
      const script=scripts[i], filename=file+"#inline-script-"+(i+1);
      if(/\\btype\\s*=\\s*["']module["']/i.test(script.attributes)){
        const modulePath=path.join(tempDir,"module-"+count+".mjs");
        fs.writeFileSync(modulePath,script.source);
        const checked=spawnSync(process.execPath,["--check",modulePath],{encoding:"utf8"});
        if(checked.status!==0) throw new Error(filename+"\\n"+(checked.stderr||checked.stdout||"Module syntax check failed"));
      } else {
        new vm.Script(script.source,{filename});
      }
      count++;
    }
  }
  console.log("PASS: parsed "+count+" inline JavaScript blocks (classic and module) across "+files.length+" CASHUP web pages.");
} finally {
  fs.rmSync(tempDir,{recursive:true,force:true});
}

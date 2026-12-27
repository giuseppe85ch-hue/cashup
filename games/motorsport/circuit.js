(function(){
"use strict";
const E=window.CashupDrivingEngine,canvas=document.getElementById("track"),ctx=canvas.getContext("2d");
const el=id=>document.getElementById(id),keys={throttle:false,brake:false,left:false,right:false},touches=new Map();
let race=E.createRace(),running=false,paused=false,last=0,raf=0,previousBest=null;
try{previousBest=Number(localStorage.getItem("cashup_motorsport_best_lap_v1"))||null}catch(e){}
const W=900,H=620,T=E.TRACK;
function car(x,y,angle,color){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.fillStyle="#050907";ctx.fillRect(-18,-10,38,23);ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(-19,-8,38,16,5);ctx.fill();ctx.fillStyle="#d8f6e5";ctx.fillRect(2,-6,9,12);ctx.fillStyle="#111";ctx.fillRect(-13,-12,8,3);ctx.fillRect(7,-12,8,3);ctx.fillRect(-13,9,8,3);ctx.fillRect(7,9,8,3);ctx.restore()}
function draw(){ctx.clearRect(0,0,W,H);ctx.fillStyle="#10251a";ctx.fillRect(0,0,W,H);
ctx.strokeStyle="#d4e4d8";ctx.lineWidth=2;ctx.setLineDash([12,12]);ctx.beginPath();ctx.ellipse(T.cx,T.cy,T.rx+T.halfWidth+8,T.ry+T.halfWidth+8,0,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
ctx.fillStyle="#39463d";ctx.beginPath();ctx.ellipse(T.cx,T.cy,T.rx+T.halfWidth,T.ry+T.halfWidth,0,0,Math.PI*2);ctx.fill();
ctx.fillStyle="#0d1d14";ctx.beginPath();ctx.ellipse(T.cx,T.cy,T.rx-T.halfWidth,T.ry-T.halfWidth,0,0,Math.PI*2);ctx.fill();
ctx.strokeStyle="#e9c46a";ctx.lineWidth=2;ctx.setLineDash([16,14]);ctx.beginPath();ctx.ellipse(T.cx,T.cy,T.rx,T.ry,0,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
ctx.fillStyle="#e8fff0";ctx.fillRect(T.cx-4,T.cy-T.ry-T.halfWidth,8,T.halfWidth*2);
for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.fillStyle="#244532";ctx.beginPath();ctx.arc(T.cx+Math.cos(a)*(T.rx+T.halfWidth+28),T.cy+Math.sin(a)*(T.ry+T.halfWidth+28),5,0,Math.PI*2);ctx.fill()}
const p=race.player,r=race.rival;car(r.x,r.y,r.heading,"#e9c46a");car(p.x,p.y,p.heading,"#49e89a");
ctx.fillStyle="#eaffef";ctx.font="bold 17px system-ui";ctx.fillText("CASHUP GP CIRCUIT",28,34);
ctx.fillStyle="#b6cbbd";ctx.font="13px system-ui";ctx.fillText("BOT",r.x+20,r.y-17);ctx.fillStyle="#49e89a";ctx.fillText("TU",p.x+20,p.y-17);
}
function format(sec){const m=Math.floor(sec/60),s=(sec%60).toFixed(1).padStart(4,"0");return String(m).padStart(2,"0")+":"+s}
function hud(){const s=E.status(race);el("lap").textContent=Math.min(3,s.lap)+" / 3";el("speed").textContent=s.speed;el("time").textContent=format(s.elapsed);el("best").textContent=s.bestLap?format(s.bestLap):previousBest?format(previousBest):"—";if(s.offTrack)el("result").textContent="Fuori pista: rallentamento! Rientra sulla traiettoria."}
function controls(){return {throttle:keys.throttle?1:0,brake:keys.brake?1:0,steer:(keys.left?-1:0)+(keys.right?1:0)}}
function loop(ts){if(!running||paused)return;const dt=Math.min(.05,(ts-last)/1000||0);last=ts;E.updateRace(race,controls(),dt);draw();hud();if(race.finished){running=false;el("start").disabled=false;el("pause").disabled=true;const won=race.finishReason==="finish";el("result").textContent=won?"🏁 Hai vinto la gara!":"Gara terminata: l'avversario ha tagliato il traguardo prima.";if(won&&race.bestLap){try{if(!previousBest||race.bestLap<previousBest){previousBest=race.bestLap;localStorage.setItem("cashup_motorsport_best_lap_v1",String(previousBest))}}catch(e){}}el("start").textContent="Nuova gara";return}raf=requestAnimationFrame(loop)}
function reset(){cancelAnimationFrame(raf);race=E.createRace();running=false;paused=false;Object.keys(keys).forEach(k=>keys[k]=false);el("start").disabled=false;el("start").textContent="Avvia gara";el("pause").disabled=true;el("pause").textContent="Pausa";el("result").textContent="Pronto in griglia. Premi Avvia gara.";hud();draw()}
el("start").addEventListener("click",()=>{if(race.finished)reset();if(!running){running=true;paused=false;last=performance.now();el("start").disabled=true;el("pause").disabled=false;el("result").textContent="Gara in corso: accelera e controlla la traiettoria.";raf=requestAnimationFrame(loop)}});
el("pause").addEventListener("click",()=>{if(!running&&!paused)return;paused=!paused;if(paused){running=false;cancelAnimationFrame(raf);el("pause").textContent="Riprendi";el("result").textContent="Gara in pausa."}else{running=true;last=performance.now();el("pause").textContent="Pausa";el("result").textContent="Gara ripresa.";raf=requestAnimationFrame(loop)}});
el("reset").addEventListener("click",reset);
function setControl(key,on){keys[key]=on;document.querySelectorAll("[data-control]").forEach(b=>{const c=b.dataset.control,v=Number(b.dataset.value);if((c==="steer"&&((v<0&&key==="left")||(v>0&&key==="right")))||c===key)b.classList.toggle("pressed",on)})}
document.querySelectorAll("[data-control]").forEach(b=>{const c=b.dataset.control,v=Number(b.dataset.value),key=c==="steer"?(v<0?"left":"right"):c;b.addEventListener("pointerdown",e=>{e.preventDefault();b.setPointerCapture(e.pointerId);setControl(key,true)});["pointerup","pointercancel","lostpointercapture"].forEach(n=>b.addEventListener(n,()=>setControl(key,false)))});
const map={ArrowUp:"throttle",KeyW:"throttle",ArrowDown:"brake",KeyS:"brake",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right"};
window.addEventListener("keydown",e=>{const k=map[e.code];if(k){e.preventDefault();setControl(k,true)}});
window.addEventListener("keyup",e=>{const k=map[e.code];if(k){e.preventDefault();setControl(k,false)}});
window.addEventListener("blur",()=>Object.keys(keys).forEach(k=>setControl(k,false)));
draw();hud();
})();
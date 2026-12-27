(function(root){
"use strict";
const TRACK={cx:450,cy:310,rx:292,ry:176,halfWidth:42};
const TAU=Math.PI*2,START=-Math.PI/2;
function wrapAngle(a){return Math.atan2(Math.sin(a),Math.cos(a));}
function angleOf(x,y){return Math.atan2((y-TRACK.cy)/TRACK.ry,(x-TRACK.cx)/TRACK.rx);}
function relativeAngle(a){return (a-START+TAU)%TAU;}
function createRace(options){
 const car=options||{};
 return {
  elapsed:0,finished:false,finishReason:"",lapsToWin:3,lapTimes:[],bestLap:null,lapStartedAt:0,
  player:{x:TRACK.cx,y:TRACK.cy-TRACK.ry,heading:0,speed:0,progress:0,angle:START,offTrack:false,damage:0},
  rival:{theta:START-0.18,speed:0,progress:0,x:TRACK.cx+TRACK.rx*Math.cos(START-0.18),y:TRACK.cy+TRACK.ry*Math.sin(START-0.18),heading:0},
  lastLap:0,vehiclePower:Math.max(0.7,Math.min(1.35,Number(car.power)||1)),maxSpeed:Math.max(180,Math.min(340,Number(car.maxSpeed)||285))
 };
}
function updateRace(state,controls,dt){
 if(!state||state.finished)return state;
 const t=Math.max(0,Math.min(0.05,Number(dt)||0));if(!t)return state;
 const p=state.player,c=controls||{},throttle=Math.max(0,Math.min(1,Number(c.throttle)||0)),brake=Math.max(0,Math.min(1,Number(c.brake)||0)),steer=Math.max(-1,Math.min(1,Number(c.steer)||0));
 state.elapsed+=t;
 const max=state.maxSpeed;
 p.speed+=throttle*(112*state.vehiclePower)*t;
 p.speed-=brake*260*t;
 p.speed-= (7+(p.speed*0.013))*t;
 p.speed=Math.max(0,Math.min(max,p.speed));
 p.heading+=steer*(0.15+p.speed/max*2.15)*t;
 p.x+=Math.cos(p.heading)*p.speed*t;
 p.y+=Math.sin(p.heading)*p.speed*t;
 const dx=(p.x-TRACK.cx)/TRACK.rx,dy=(p.y-TRACK.cy)/TRACK.ry,radial=Math.sqrt(dx*dx+dy*dy);
 p.offTrack=radial<0.82||radial>1.18;
 if(p.offTrack){p.speed=Math.max(0,p.speed-95*t);p.damage=Math.min(1,p.damage+t*0.008);}
 const next=angleOf(p.x,p.y),delta=wrapAngle(next-p.angle);
 if(delta>0&&p.speed>10)p.progress+=delta;
 p.angle=next;
 const lap=Math.floor(p.progress/TAU);
 if(lap>state.lastLap){
  state.lastLap=lap;
  const lapTime=state.elapsed-state.lapStartedAt;
  state.lapStartedAt=state.elapsed;
  if(lapTime>1){state.lapTimes.push(lapTime);state.bestLap=state.bestLap===null?lapTime:Math.min(state.bestLap,lapTime);}
 }
 const r=state.rival,oldTheta=r.theta;
 r.speed+=(214-r.speed)*Math.min(1,t*0.9);
 r.theta+=r.speed/220*t;
 r.progress+=r.theta-oldTheta;
 r.x=TRACK.cx+TRACK.rx*Math.cos(r.theta);r.y=TRACK.cy+TRACK.ry*Math.sin(r.theta);
 r.heading=Math.atan2(TRACK.ry*Math.cos(r.theta),-TRACK.rx*Math.sin(r.theta));
 if(lap>=state.lapsToWin){state.finished=true;state.finishReason=state.player.progress>=r.progress?"finish":"rival";p.speed=0;}
 else if(state.elapsed>=180){state.finished=true;state.finishReason="timeout";}
 return state;
}
function status(state){
 const lap=Math.min(state.lapsToWin,Math.floor(state.player.progress/TAU)+1);
 return {lap:lap,lapsToWin:state.lapsToWin,speed:Math.round(state.player.speed),elapsed:state.elapsed,playerProgress:state.player.progress,rivalProgress:state.rival.progress,offTrack:state.player.offTrack,finished:state.finished,finishReason:state.finishReason,bestLap:state.bestLap};
}
const api={TRACK,createRace,updateRace,status,wrapAngle};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.CashupDrivingEngine=api;
})(typeof globalThis!=="undefined"?globalThis:this);

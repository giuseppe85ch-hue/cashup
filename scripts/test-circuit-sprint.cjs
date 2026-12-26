'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const s=fs.readFileSync('games/main-games/circuit-sprint.html','utf8');
const hub=fs.readFileSync('games/index.html','utf8');
assert.ok(hub.includes('/games/main-games/circuit-sprint.html'),'main-game hub link missing');
for(const [name,pattern] of Object.entries({
 'three original circuits':/forest:.*desert:.*coast:/s,
 'three-lap race':/lap>=3/,
 'AI rival finish':/aiAngle.*Math\.PI\*6/,
 'car acceleration and braking':/keys\.throttle[\s\S]*keys\.brake/,
 'steering':/keys\.right[\s\S]*keys\.left/,
 'nitro charges':/nitro=3/,
 'off-road penalty':/if\(!onRoad\)player\.speed/,
 'local record persistence':/cashup-circuit-sprint-best-v1/,
 'pause and resume':/paused=!paused/,
 'keyboard controls':/ArrowLeft/,
 'touch controls':/data-control/,
 'accessibility status':/aria-live="polite"/,
 'shared CASHUP visual system':/cashup-visual-system\.css/
}))assert.match(s,pattern,name);
const start=s.indexOf('<script>')+8,end=s.indexOf('</script>',start);
assert.ok(start>=8&&end>start,'inline game script missing');
new vm.Script(s.slice(start,end));
console.log('PASS Circuit Sprint main-game prototype checks and embedded JavaScript syntax.');

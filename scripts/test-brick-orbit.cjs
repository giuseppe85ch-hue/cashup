'use strict';
const fs=require('node:fs');
const p='games/mini-games/brick-orbit.html';
const s=fs.readFileSync(p,'utf8');
const checks=[
['documento HTML',s.includes('<!doctype html>')],
['canvas accessibile',s.includes('aria-label="Campo di gioco Brick Orbit"')],
['collisioni mattoni',s.includes('b.hp--')],
['controlli touch e mouse',s.includes("pointermove")&&s.includes("pointerdown")],
['controlli tastiera',s.includes("ArrowLeft")&&s.includes("ArrowRight")],
['vite e livelli',s.includes('lives--')&&s.includes('level++')],
['pausa e ripresa',s.includes("paused=!paused")],
['record locale',s.includes('localStorage.setItem(key')],
['stato accessibile',s.includes('aria-live="polite"')],
['fisica normalizzata al frame rate',/ball\.x\+=ball\.vx\*dt;ball\.y\+=ball\.vy\*dt;/.test(s)],
['delta frame limitato',/Math\.min\(2,Math\.max\(0,\(timestamp-lastFrame\)\/16\.667\)\)/.test(s)],
['timer frame azzerato al resume',/lastFrame=0;status\('Partita ripresa!'\)/.test(s)]
];
let failed=0;for(const [name,ok] of checks){console.log((ok?'PASS':'FAIL')+' '+name);if(!ok)failed++}
if(failed)process.exitCode=1;else console.log('Brick Orbit: controlli statici superati.');

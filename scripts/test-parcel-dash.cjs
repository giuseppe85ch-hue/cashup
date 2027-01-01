'use strict';
const fs=require('node:fs');const assert=require('node:assert/strict');
const h=fs.readFileSync('games/mini-games/parcel-dash.html','utf8');
for(const [name,pattern] of Object.entries({
 'three lane controls':/const LANES=\[210,360,510\]/,
 'time-limited round':/const DURATION=45/,
 'wall-clock round timing':/remaining=Math\.max\(0,remaining-elapsed\)/,
 'collectible parcels':/o\.kind==="parcel"/,
 'obstacle collision':/state\.collisions\+\+/,
 'lane movement clamp':/Math\.max\(0,Math\.min\(2,state\.lane\+delta\)\)/,
 'score display':/scoreNode\.textContent=String\(state\.score\)/,
 'persistent local record':/cashup_parcel_dash_best/,
 'keyboard controls':/ArrowLeft.*ArrowRight/,
 'touch-friendly buttons':/touch-action:manipulation/,
 'accessible live status':/aria-live="polite"/,
 'replay control':/addEventListener\("click",reset\)/,
 'combo multiplier':/Math\.min\(5,1\+Math\.floor\(\(state\.combo-1\)\/3\)\)/,
 'combo resets on obstacle':/state\.collisions\+\+;state\.combo=0/,
 'lives counter':/livesNode\.textContent=String\(state\.lives\)/,
 'three starting lives':/lives:3/,
 'obstacle consumes a life':/state\.lives--/,
 'game ends at zero lives':/if\(state\.lives<=0\)\{objects\.splice\(i,1\);finish\(\);draw\(\);return;\}/,
 'four-column stats layout':/grid-template-columns:repeat\(4,1fr\)/,
 'pause state':/function togglePause\(\)/,
 'pause button control':/pauseButton\.addEventListener\("click",togglePause\)/,
 'keyboard pause shortcut':/if\(e\.key===" "\)\{e\.preventDefault\(\);togglePause\(\)/
})) assert.match(h,pattern,name);
assert.match(h,/visibilitychange[^\n]*document\.hidden&&running&&!paused/,"backgrounding the app must pause an active run");
assert.match(h,/pauseButton\.setAttribute\("aria-pressed",String\(paused\)\)/,"pause state must be exposed to assistive technology");
assert.match(h,/aria-label="Pausa o riprendi la partita" aria-pressed="false"/,"pause control must have a descriptive accessible name and initial state");
console.log('PASS: Parcel Dash gameplay structure, controls, persistence and accessibility checks.');

'use strict';
const fs=require('node:fs');const assert=require('node:assert/strict');
const h=fs.readFileSync('games/mini-games/parcel-dash.html','utf8');
for(const [name,pattern] of Object.entries({
 'three lane controls':/const LANES=\[210,360,510\]/,
 'time-limited round':/const DURATION=45/,
 'collectible parcels':/o\.kind==="parcel"/,
 'obstacle collision':/state\.collisions\+\+/,
 'lane movement clamp':/Math\.max\(0,Math\.min\(2,state\.lane\+delta\)\)/,
 'score display':/scoreNode\.textContent=String\(state\.score\)/,
 'persistent local record':/cashup_parcel_dash_best/,
 'keyboard controls':/ArrowLeft.*ArrowRight/,
 'touch-friendly buttons':/touch-action:manipulation/,
 'accessible live status':/aria-live="polite"/,
 'replay control':/addEventListener\("click",reset\)/
})) assert.match(h,pattern,name);
console.log('PASS: Parcel Dash gameplay structure, controls, persistence and accessibility checks.');

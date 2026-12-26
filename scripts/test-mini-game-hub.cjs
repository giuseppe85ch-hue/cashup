'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const page=fs.readFileSync('games/index.html','utf8');
const readme=fs.readFileSync('games/mini-games/README.md','utf8');
const titles=['memory-grid','reflex-arena','number-sprint','brick-orbit','word-forge','parking-puzzle','pocket-petanque'];
for(const slug of titles){
 assert.ok(page.includes('/games/mini-games/'+slug+'.html'),'GAMES hub link missing: '+slug);
 assert.ok(fs.existsSync('games/mini-games/'+slug+'.html'),'Playable mini-game file missing: '+slug);
}
assert.match(page,/Mini-giochi CASHUP pronti da provare/);
assert.match(readme,/standalone mini-games|standalone playable register/i);
console.log('PASS: all seven standalone mini-games are reachable from the CASHUP GAMES hub.');

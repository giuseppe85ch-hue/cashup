'use strict';
const fs=require('node:fs');
const assert=require('node:assert/strict');
const h=fs.readFileSync('games/mini-games/number-sprint.html','utf8');
for(const [name,pattern] of Object.entries({
  '60 secondi':/seconds=60/,
  'operazioni aritmetiche':/const ops=\['\+','−','×'\]/,
  'risposte validate':/value===correct\(\)/,
  'limite tre errori':/errors>=3/,
  'progressione difficoltà':/Math\.floor\(score\/50\)/,
  'cronometro':/setInterval\(/,
  'countdown uses wall-clock deadline':/Math\.ceil\(\(deadline-Date\.now\(\)\)\/1000\)/,
  'deadline is set for 60 seconds':/deadline=Date\.now\(\)\+60000/,
  'record persistente':/cashup_number_sprint_best/,
  'input numerico mobile':/inputmode="numeric"/,
  'form accessibile':/aria-label="La tua risposta"/,
  'fine partita':/function end\(msg\)/
})) assert.match(h,pattern,name);
console.log('PASS: Number Sprint static gameplay checks.');

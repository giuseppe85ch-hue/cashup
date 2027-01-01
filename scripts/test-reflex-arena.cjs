'use strict';
const fs=require('node:fs');
const p='games/mini-games/reflex-arena.html';
const s=fs.readFileSync(p,'utf8');
const checks=[
['documento HTML italiano',/<html lang="it">/.test(s)],
['dieci round',/round>=10/.test(s)&&s.includes("round+'/10'")],
['bersaglio interattivo',/target\.addEventListener\('click',hit\)/.test(s)],
['penalità per anticipo',/Troppo presto/.test(s)],
['record locale',/cashup-reflex-arena-best-v1/.test(s)],
['lettura record tollerante a storage non disponibile',/function readBest\(\)\{try\{return Math\.max\(0,Number\(localStorage\.getItem\(bestKey\)\)\|\|0\)\}catch\{return 0\}\}/.test(s)],
['scrittura record tollerante a storage non disponibile',/function saveBest\(value\)\{try\{localStorage\.setItem\(bestKey,String\(value\)\)\}catch\{\}\}/.test(s)],
['supporto tastiera',/document\.addEventListener\('keydown'/.test(s)],
['layout mobile',/width=device-width,initial-scale=1/.test(s)],
['stato accessibile',/aria-live="polite"/.test(s)],
['token sessione per callback differite',/token!==run/.test(s)],
['riavvio invalida timeout precedenti',/run\+\+;clearTimeout\(timer\);clearTimeout\(transition\)/.test(s)],
['transizioni ritardate legate alla sessione',/transition=setTimeout\(\(\)=>next\(token\),650\)/.test(s)]
];
for(const [name,ok] of checks){if(!ok)throw new Error('FAIL: '+name);console.log('PASS '+name);}
console.log('PASS '+checks.length+' controlli statici');

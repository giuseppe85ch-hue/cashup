(() => {
"use strict";
const root=document.getElementById("cashup-arcade-expansion");
if(!root)return;
const $=id=>root.querySelector("#"+id);
const el=(tag,attrs={},text="")=>{const n=document.createElement(tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));if(text)n.textContent=text;return n;};
const record=(key,score)=>{const bk="cashup_game_best_"+key,pk="cashup_game_plays_"+key,best=Math.max(Number(localStorage.getItem(bk)||0),score),plays=Number(localStorage.getItem(pk)||0)+1,count=Number(localStorage.getItem("cashup_games_played")||0)+1;localStorage.setItem(bk,String(best));localStorage.setItem(pk,String(plays));localStorage.setItem("cashup_games_played",String(count));window.dispatchEvent(new CustomEvent("cashup:game-played",{detail:{key,score,best,plays,count}}));};
root.innerHTML=[
'<div class="gamebox"><span class="pill">NUOVO PROTOTIPO GIOCABILE</span><h3>⚡ Riflessi CASHUP</h3><p class="muted">Tocca il bersaglio corretto il più rapidamente possibile in 30 secondi.</p><div id="reflex-grid" class="memory-board" style="grid-template-columns:repeat(3,minmax(0,1fr));max-width:270px"></div><p id="reflex-status" class="muted" aria-live="polite">Premi Inizia per una partita di 30 secondi.</p><button id="reflex-start">Inizia</button></div>',
'<div class="gamebox"><span class="pill">NUOVO PROTOTIPO GIOCABILE</span><h3>🧭 Percorso lampo</h3><p class="muted">Memorizza il percorso luminoso sulla griglia e ripetilo. Cinque livelli.</p><div id="path-grid" class="memory-board" style="grid-template-columns:repeat(3,minmax(0,1fr));max-width:270px"></div><p id="path-status" class="muted" aria-live="polite">Premi Inizia.</p><button id="path-start">Inizia</button></div>',
'<div class="gamebox"><span class="pill">NUOVO PROTOTIPO GIOCABILE</span><h3>🔤 La parola segreta</h3><p class="muted">Indovina la parola lettera per lettera, prima di esaurire i tentativi.</p><div id="hang-word" class="math-question" aria-live="polite">_ _ _ _ _</div><div id="hang-letters" class="quiz-options"></div><p id="hang-status" class="muted" aria-live="polite">Sei tentativi disponibili.</p><button id="hang-start">Nuova parola</button></div>',
'<div class="gamebox"><span class="pill">NUOVO PROTOTIPO GIOCABILE</span><h3>➕ Somma bersaglio</h3><p class="muted">Scegli due numeri che formano il totale richiesto. Dieci round.</p><div id="sum-target" class="math-question">Premi Inizia</div><div id="sum-grid" class="quiz-options"></div><p id="sum-status" class="muted" aria-live="polite">Punteggio: 0 / 10</p><button id="sum-start">Inizia</button></div>',
'<div class="gamebox"><span class="pill">NUOVO PROTOTIPO GIOCABILE</span><h3>📈 Più alto o più basso</h3><p class="muted">Prevedi se il prossimo numero sarà più alto o più basso. Dieci previsioni.</p><div id="higher-current" class="math-question">Premi Inizia</div><div class="math-controls"><button id="higher-up">Più alto ↑</button><button id="higher-down">Più basso ↓</button><button id="higher-start" class="secondary">Ricomincia</button></div><p id="higher-status" class="muted" aria-live="polite">Punteggio: 0 / 10</p></div>'
].join("");
root.insertAdjacentHTML("beforeend", '<div class="gamebox"><span class="pill">NUOVO PROTOTIPO GIOCABILE</span><h3>🚀 Corsa numerica</h3><p class="muted">Risolvi dieci operazioni prima che scada il tempo. Ogni risposta corretta aumenta il punteggio.</p><div id="race-question" class="math-question">Premi Inizia</div><div class="math-controls"><input id="race-answer" inputmode="numeric" aria-label="Risposta numerica" placeholder="Risposta"><button id="race-submit">Conferma</button><button id="race-start" class="secondary">Inizia</button></div><p id="race-status" class="muted" aria-live="polite">10 domande · nessun premio in denaro.</p></div>');
// Riflessi CASHUP: bersaglio singolo, timer a deadline e fine partita idempotente.
let reflexScore=0,reflexActive=false,reflexDeadline=0,reflexTimer=null,reflexTarget=-1;
function renderReflex(){
  const grid=$("reflex-grid");grid.replaceChildren();reflexTarget=Math.floor(Math.random()*9);
  for(let i=0;i<9;i++){const b=el("button",{class:"memory-card","aria-label":i===reflexTarget?"Bersaglio":"Casella vuota"},i===reflexTarget?"●":"·");b.disabled=!reflexActive;b.onclick=()=>{if(!reflexActive)return;if(i===reflexTarget){reflexScore++;$("reflex-status").textContent="Punteggio: "+reflexScore+" · Tocca il prossimo bersaglio!";renderReflex();}};grid.append(b);}
}
function finishReflex(){if(!reflexActive)return;reflexActive=false;clearInterval(reflexTimer);reflexTimer=null;$("reflex-grid").querySelectorAll("button").forEach(b=>b.disabled=true);$("reflex-status").textContent="Tempo scaduto! Bersagli centrati: "+reflexScore;record("reflex",reflexScore);}
$("reflex-start").onclick=()=>{clearInterval(reflexTimer);reflexScore=0;reflexActive=true;reflexDeadline=Date.now()+30000;$("reflex-status").textContent="Punteggio: 0 · Tempo: 30 secondi";renderReflex();reflexTimer=setInterval(()=>{const remaining=Math.max(0,Math.ceil((reflexDeadline-Date.now())/1000));if(!reflexActive)return;if(Date.now()>=reflexDeadline){finishReflex();return;}$("reflex-status").textContent="Punteggio: "+reflexScore+" · Tempo: "+remaining+" secondi";},200);};
// Percorso lampo: i pulsanti restano disabilitati durante la sequenza mostrata.
let path=[],pathLevel=0,pathScore=0,pathToken=0,pathInput=[];
const pathGrid=$("path-grid");
function drawPath(){pathGrid.replaceChildren();for(let i=0;i<9;i++){const b=el("button",{class:"memory-card","aria-label":"Casella "+(i+1)},String(i+1));b.disabled=true;b.dataset.cell=String(i);pathGrid.append(b);}}
function showPath(){const token=++pathToken;pathInput=[];drawPath();const length=pathLevel+2;const available=Array.from({length:9},(_,i)=>i);path=Array.from({length},()=>available.splice(Math.floor(Math.random()*available.length),1)[0]);$("path-status").textContent="Osserva il percorso: livello "+(pathLevel+1)+" / 5";path.forEach((cell,i)=>setTimeout(()=>{if(token!==pathToken)return;const b=pathGrid.querySelector('[data-cell="'+cell+'"]');if(b){b.classList.add("matched");setTimeout(()=>{if(token===pathToken)b.classList.remove("matched");},300);}},500+i*550));setTimeout(()=>{if(token!==pathToken)return;pathGrid.querySelectorAll("button").forEach(b=>{b.disabled=false;b.onclick=()=>{if(token!==pathToken||b.disabled)return;const idx=Number(b.dataset.cell);pathInput.push(idx);b.disabled=true;b.classList.add("revealed");const pos=pathInput.length-1;if(pathInput[pos]!==path[pos]){pathToken++;$("path-status").textContent="Percorso errato. Livelli completati: "+pathScore+" / 5";record("path-memory",pathScore);pathGrid.querySelectorAll("button").forEach(x=>x.disabled=true);return;}if(pathInput.length===path.length){pathScore++;pathLevel++;if(pathLevel===5){pathToken++;$("path-status").textContent="Percorso completato!";record("path-memory",pathScore);pathGrid.querySelectorAll("button").forEach(x=>x.disabled=true);}else{const completedToken=token;setTimeout(()=>{if(completedToken===pathToken)showPath();},500);}}};});$("path-status").textContent="Ora ripeti il percorso.";},500+path.length*550);}
$("path-start").onclick=()=>{pathToken++;pathLevel=0;pathScore=0;showPath();};drawPath();
// Parola segreta: un solo tentativo per lettera, fine partita registrata una sola volta.
const words=["foresta","diamante","pianeta","energia","viaggio","computer","arcobaleno","montagna","amicizia","bicicletta"];let secret="",used=new Set(),mistakes=0,hangActive=false;
function renderHang(){ $("hang-word").textContent=[...secret].map(ch=>used.has(ch)?ch:"_").join(" ");$("hang-letters").replaceChildren();for(let code=65;code<=90;code++){const ch=String.fromCharCode(code).toLowerCase(),b=el("button",{class:"secondary"},ch.toUpperCase());b.disabled=used.has(ch)||!hangActive;b.onclick=()=>guessLetter(ch);$("hang-letters").append(b);}}
function finishHang(won){hangActive=false;$("hang-status").textContent=won?"Parola indovinata!":"Tentativi esauriti. La parola era: "+secret;record("secret-word",won?10-mistakes:0);renderHang();}
function guessLetter(ch){if(!hangActive||used.has(ch))return;used.add(ch);if(!secret.includes(ch))mistakes++;const won=[...secret].every(x=>used.has(x));renderHang();if(won)finishHang(true);else if(mistakes>=6)finishHang(false);else $("hang-status").textContent="Errori: "+mistakes+" / 6";}
$("hang-start").onclick=()=>{secret=words[Math.floor(Math.random()*words.length)];used=new Set();mistakes=0;hangActive=true;$("hang-status").textContent="Sei tentativi disponibili.";renderHang();};renderHang();
// Somma bersaglio: due scelte distinte, ogni round termina dopo due selezioni.
let sumRound=0,sumScore=0,sumNumbers=[],sumChosen=[],sumActive=false,sumResolving=false,sumToken=0;
function nextSum(){sumResolving=false;sumRound++;sumNumbers=Array.from({length:6},()=>1+Math.floor(Math.random()*18));let a=Math.floor(Math.random()*6),b=(a+1+Math.floor(Math.random()*5))%6;const target=sumNumbers[a]+sumNumbers[b];$("sum-target").textContent="Totale richiesto: "+target;$("sum-grid").replaceChildren();sumChosen=[];sumNumbers.forEach((v,i)=>{const btn=el("button",{class:"secondary"},""+v);btn.onclick=()=>{if(!sumActive||sumResolving||btn.disabled)return;btn.disabled=true;sumChosen.push(v);if(sumChosen.length===2){sumResolving=true;$("sum-grid").querySelectorAll("button").forEach(x=>x.disabled=true);if(sumChosen[0]+sumChosen[1]===target)sumScore++;if(sumRound===10){sumActive=false;$("sum-status").textContent="Partita conclusa: "+sumScore+" / 10";$("sum-target").textContent="Sfida completata";record("target-sum",sumScore);}else{$("sum-status").textContent="Punteggio: "+sumScore+" · Round "+sumRound+" / 10";const completedToken=sumToken;setTimeout(()=>{if(sumActive&&completedToken===sumToken)nextSum();},350);}}};$("sum-grid").append(btn);});$("sum-status").textContent="Round "+sumRound+" / 10 · Seleziona due numeri.";}
$("sum-start").onclick=()=>{sumToken++;sumRound=0;sumScore=0;sumActive=true;nextSum();};
// Più alto o più basso: pareggio non penalizza ma consuma il round.
let highRound=0,highScore=0,currentNumber=0,highActive=false;
function renderHigher(){$("higher-current").textContent="Numero attuale: "+currentNumber;$("higher-status").textContent="Round "+(highRound+1)+" / 10 · Punteggio: "+highScore;} function nextHigher(){currentNumber=1+Math.floor(Math.random()*99);renderHigher();}
function chooseHigher(direction){if(!highActive||highRound>=10)return;const next=1+Math.floor(Math.random()*99);if((direction==="up"&&next>currentNumber)||(direction==="down"&&next<currentNumber))highScore++;highRound++;if(highRound===10){highActive=false;$("higher-current").textContent="Partita conclusa · ultimo numero "+next;$("higher-status").textContent="Risposte corrette: "+highScore+" / 10";record("higher-lower",highScore);}else{currentNumber=next;renderHigher();}}
$("higher-up").onclick=()=>chooseHigher("up");$("higher-down").onclick=()=>chooseHigher("down");$("higher-start").onclick=()=>{highRound=0;highScore=0;highActive=true;nextHigher();};
// Corsa numerica: dieci quesiti aritmetici, risposta singola e stato terminale.
let raceRound=0,raceScore=0,raceExpected=0,raceActive=false,raceTimer=null,raceDeadline=0;
function nextRace(){raceRound++;const a=1+Math.floor(Math.random()*30),b=1+Math.floor(Math.random()*30),op=Math.random()<.5?"+":"−";raceExpected=op==="+"?a+b:a-b;$("race-question").textContent=a+" "+op+" "+b+" = ?";$("race-answer").value="";$("race-answer").disabled=false;$("race-submit").disabled=false;$("race-answer").focus();$("race-status").textContent="Domanda "+raceRound+" / 10 · Punteggio "+raceScore;}
function finishRace(){raceActive=false;clearInterval(raceTimer);$("race-answer").disabled=true;$("race-submit").disabled=true;$("race-question").textContent="Corsa conclusa";$("race-status").textContent="Risposte corrette: "+raceScore+" / 10";record("number-race",raceScore);}
function submitRace(){if(!raceActive)return;if(Date.now()>=raceDeadline){finishRace();return;}const raw=$("race-answer").value.trim();if(!/^-?\d+$/.test(raw)){$("race-status").textContent="Inserisci un numero intero.";return;}if(Number(raw)===raceExpected)raceScore++;if(raceRound===10){finishRace();return;}nextRace();}
$("race-start").onclick=()=>{clearInterval(raceTimer);raceRound=0;raceScore=0;raceActive=true;raceDeadline=Date.now()+90000;nextRace();raceTimer=setInterval(()=>{if(Date.now()>=raceDeadline)finishRace();},250);};
$("race-submit").onclick=submitRace;
$("race-answer").addEventListener("keydown",e=>{if(e.key==="Enter")submitRace();});
})();

/* CASHUP: original offline tile-merging prototype. No monetary rewards. */
(() => {
  const root = document.getElementById("cashup-arcade-expansion");
  if (!root || root.querySelector("#merge-tiles")) return;
  const box = document.createElement("div");
  box.className = "gamebox";
  box.innerHTML = '<span class="pill">PROTOTIPO GIOCABILE</span><h3>Fondi le tessere</h3><p>Unisci tessere uguali con le frecce o i pulsanti. Arriva a 2048.</p><div id="merge-tiles" role="group" aria-label="Griglia di gioco 4 per 4" tabindex="0" style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;max-width:300px"></div><p id="merge-status" aria-live="polite"></p><div id="merge-controls" style="display:flex;flex-wrap:wrap;gap:4px"></div>';
  root.appendChild(box);
  const grid = box.querySelector("#merge-tiles"), status = box.querySelector("#merge-status"), controls = box.querySelector("#merge-controls");
  let board, score, ended, wonRecorded, moves;
  function recordMerge() {
    const key = "merge-2048", bestKey = "cashup_game_best_" + key, playsKey = "cashup_game_plays_" + key;
    const best = Math.max(Number(localStorage.getItem(bestKey) || 0), score);
    const plays = Number(localStorage.getItem(playsKey) || 0) + 1;
    const count = Number(localStorage.getItem("cashup_games_played") || 0) + 1;
    localStorage.setItem(bestKey, String(best));
    localStorage.setItem(playsKey, String(plays));
    localStorage.setItem("cashup_games_played", String(count));
    window.dispatchEvent(new CustomEvent("cashup:game-played", { detail: { key, score, best, plays, count } }));
  }
  function canMove() {
    return board.some((v, i) => v === 0 || (i % 4 < 3 && v === board[i + 1]) || (i < 12 && v === board[i + 4]));
  }
  function draw() {
    grid.replaceChildren();
    board.forEach((v, i) => {
      const cell = document.createElement("div");
      cell.textContent = v || "·";
      cell.setAttribute("aria-label", "Casella " + (i + 1) + ": " + (v || "vuota"));
      cell.style.cssText = "aspect-ratio:1;display:grid;place-items:center;border:1px solid currentColor;border-radius:6px;font-weight:bold;font-size:1.2em;opacity:" + (v ? 1 : 0.4);
      grid.appendChild(cell);
    });
    status.textContent = "Punti: " + score + " · Mosse: " + moves + (board.includes(2048) ? " · Obiettivo 2048 raggiunto!" : ended ? " · Partita terminata: nessuna mossa. Ricomincia." : "");
  }
  function move(dir) {
    if (ended) return;
    const before = board.join(",");
    for (let line = 0; line < 4; line++) {
      const indices = Array.from({ length: 4 }, (_, j) => dir === "left" ? line * 4 + j : dir === "right" ? line * 4 + 3 - j : dir === "up" ? j * 4 + line : (3 - j) * 4 + line);
      const values = indices.map(i => board[i]).filter(Boolean), merged = [];
      for (let j = 0; j < values.length; j++) {
        if (values[j] === values[j + 1]) { const v = values[j] * 2; merged.push(v); score += v; j++; }
        else merged.push(values[j]);
      }
      indices.forEach((i, j) => board[i] = merged[j] || 0);
    }
    if (before === board.join(",")) return;
    moves++;
    spawn();
    if (board.includes(2048) && !wonRecorded) { wonRecorded = true; recordMerge(); }
    ended = !canMove();
    if (ended && !wonRecorded) recordMerge();
    draw();
  }
  function spawn() {
    const empty = board.map((v, i) => v === 0 ? i : -1).filter(i => i >= 0);
    if (empty.length) board[empty[Math.floor(Math.random() * empty.length)]] = Math.random() < 0.9 ? 2 : 4;
  }
  function reset() { board = Array(16).fill(0); score = 0; moves = 0; ended = false; wonRecorded = false; spawn(); spawn(); draw(); grid.focus(); }
  for (const [label, dir] of [["←", "left"], ["↑", "up"], ["↓", "down"], ["→", "right"], ["Ricomincia", "reset"]]) {
    const b = document.createElement("button"); b.type = "button"; b.textContent = label; b.setAttribute("aria-label", dir);
    b.addEventListener("click", () => dir === "reset" ? reset() : move(dir)); controls.appendChild(b);
  }
  grid.addEventListener("keydown", event => {
    const directions = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" };
    if (directions[event.key]) { event.preventDefault(); move(directions[event.key]); }
  });
  reset();
})();

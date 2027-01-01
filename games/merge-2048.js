(() => {
  "use strict";
  const root = document.getElementById("cashup-arcade-expansion");
  if (!root || !window.CashupMerge2048 || !window.CashupMerge2048Challenges) return;
  const game = document.createElement("div");
  game.className = "gamebox";
  root.append(game);
  const engine = window.CashupMerge2048;
  const challengePack = window.CashupMerge2048Challenges;
  challengePack.validateChallengePack();
  game.innerHTML = '<span class="pill">NUOVO PROTOTIPO GIOCABILE</span><h3>🧩 Fondi le tessere</h3><p class="muted">Unisci tessere uguali, pianifica le mosse e raggiungi 2048. Usa frecce, pulsanti o scorri sulla griglia.</p><div class="stats"><div class="stat"><b id="merge-score">0</b><span>Punteggio</span></div><div class="stat"><b id="merge-best">0</b><span>Migliore</span></div></div><div id="merge-board" role="grid" aria-label="Griglia Fondi le tessere" tabindex="0" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;max-width:360px;margin:14px auto;touch-action:none"></div><div class="math-controls"><button type="button" data-move="up" class="secondary">↑</button></div><div class="math-controls"><button type="button" data-move="left" class="secondary">←</button><button type="button" data-move="down" class="secondary">↓</button><button type="button" data-move="right" class="secondary">→</button></div><div class="math-controls"><button id="merge-challenges-toggle" type="button" class="secondary">Sfide guidate (5)</button></div><div id="merge-challenges" class="gamebox" hidden aria-label="Sfide guidate CASHUP"></div><p id="merge-status" class="muted" aria-live="polite">Unisci le tessere fino a 2048.</p><div class="math-controls"><button id="merge-undo" type="button" class="secondary" disabled>Annulla ultima mossa</button><button id="merge-new" type="button">Nuova partita</button></div>';
  const $ = id => game.querySelector("#" + id);
  const boardEl = $("merge-board");
  let board = Array(16).fill(0), score = 0, ended = false, recorded = false, touchStart = null, undoState = null, activeChallenge = null, challengeMoves = 0;
  const bestKey = "cashup_game_best_merge-2048", playsKey = "cashup_game_plays_merge-2048", stateKey = "cashup_game_state_merge-2048";
  function readStored(key, fallback = null) {
    try { return localStorage.getItem(key); } catch (_) { return fallback; }
  }
  function writeStored(key, value) {
    try { localStorage.setItem(key, String(value)); return true; } catch (_) { return false; }
  }
  function saveState() {
    writeStored(stateKey, JSON.stringify({board,score,ended,recorded,undoState,challengeId:activeChallenge?activeChallenge.id:null,challengeMoves}));
  }
  function restoreState() {
    try {
      const saved = JSON.parse(readStored(stateKey) || "null");
      if (!saved || !Array.isArray(saved.board) || saved.board.length !== 16 ||
          !saved.board.every(v => Number.isInteger(v) && (v === 0 || (v >= 2 && (v & (v - 1)) === 0))) ||
          !Number.isSafeInteger(saved.score) || saved.score < 0 ||
          typeof saved.ended !== "boolean" || typeof saved.recorded !== "boolean" ||
          !(saved.undoState === null || (saved.undoState && Array.isArray(saved.undoState.board) && saved.undoState.board.length === 16 &&
            saved.undoState.board.every(v => Number.isInteger(v) && (v === 0 || (v >= 2 && (v & (v - 1)) === 0))) &&
            Number.isSafeInteger(saved.undoState.score) && saved.undoState.score >= 0 &&
            (saved.undoState.challengeMoves === undefined || (Number.isSafeInteger(saved.undoState.challengeMoves) && saved.undoState.challengeMoves >= 0)))) ||
          (saved.challengeId !== undefined && saved.challengeId !== null && typeof saved.challengeId !== "string") ||
          (saved.challengeMoves !== undefined && (!Number.isSafeInteger(saved.challengeMoves) || saved.challengeMoves < 0))) return false;
      const restoredChallenge = saved.challengeId ? challengePack.challenges.find(item => item.id === saved.challengeId) : null;
      if (saved.challengeId && (!restoredChallenge || saved.challengeMoves > restoredChallenge.maxMoves)) return false;
      if (!restoredChallenge && (saved.challengeMoves || 0) !== 0) return false;
      if (saved.undoState && (saved.undoState.challengeMoves || 0) > (restoredChallenge ? restoredChallenge.maxMoves : 0)) return false;
      board = saved.board.slice(); score = saved.score; ended = saved.ended; recorded = saved.recorded;
      activeChallenge = restoredChallenge;
      challengeMoves = saved.challengeMoves || 0;
      undoState = saved.undoState ? {board:saved.undoState.board.slice(),score:saved.undoState.score,challengeMoves:saved.undoState.challengeMoves || 0} : null;
      return true;
    } catch (_) { return false; }
  }
  const best = () => Number(readStored(bestKey, "0") || 0);
  function spawn() {
    const empty = board.map((v,i)=>v===0?i:-1).filter(i=>i>=0);
    if (!empty.length) return;
    const index = empty[Math.floor(Math.random()*empty.length)];
    board[index] = Math.random() < 0.9 ? 2 : 4;
  }
  function record() {
    if (recorded) return;
    recorded = true;
    const nextBest = Math.max(best(), score);
    const plays = Number(readStored(playsKey, "0") || 0) + 1;
    const count = Number(readStored("cashup_games_played", "0") || 0) + 1;
    writeStored(bestKey, nextBest);
    writeStored(playsKey, plays);
    writeStored("cashup_games_played", count);
    window.dispatchEvent(new CustomEvent("cashup:game-played", {detail:{key:"merge-2048",score,best:nextBest,plays,count}}));
  }
  function render() {
    boardEl.replaceChildren();
    board.forEach((value,index)=>{
      const cell=document.createElement("div");
      cell.setAttribute("role","gridcell"); cell.className="memory-card";
      cell.style.minHeight="58px"; cell.style.fontWeight="800"; cell.style.display="grid"; cell.style.placeItems="center";
      cell.textContent=value?String(value):"";
      cell.setAttribute("aria-label",value?"Casella "+(index+1)+": "+value:"Casella "+(index+1)+": vuota");
      boardEl.append(cell);
    });
    $("merge-score").textContent=String(score);
    const bestScore = Math.max(best(), score);
    writeStored(bestKey, bestScore);
    $("merge-best").textContent=String(bestScore);
    game.querySelectorAll("[data-move]").forEach(b=>b.disabled=ended);
    $("merge-undo").disabled = ended || !undoState;
    saveState();
  }
  function finish(message) { ended=true; $("merge-status").textContent=message+" Punteggio: "+score+"."; record(); render(); }
  function move(direction) {
    if (ended) return;
    const result=engine.move(board,direction);
    if (!result.changed) return;
    undoState = { board: board.slice(), score, challengeMoves };
    board=result.board; score+=result.score;
    if (activeChallenge) {
      challengeMoves++;
      if (board.includes(activeChallenge.targetTile)) { finish("Sfida completata: "+activeChallenge.title+"!"); return; }
      if (challengeMoves >= activeChallenge.maxMoves) { finish("Limite di mosse raggiunto. Riprova la sfida."); return; }
      $("merge-status").textContent = activeChallenge.objective+" · Mossa "+challengeMoves+" / "+activeChallenge.maxMoves;
      render(); boardEl.focus({preventScroll:true});
      return;
    }
    spawn();
    if (board.includes(2048)) { finish("Hai raggiunto 2048!"); return; }
    if (!engine.hasMoves(board)) { finish("Nessuna mossa disponibile."); return; }
    $("merge-status").textContent="Continua: unisci le tessere uguali.";
    render(); boardEl.focus({preventScroll:true});
  }
  function start() {
    activeChallenge=null; challengeMoves=0;
    board=Array(16).fill(0); score=0; ended=false; recorded=false; undoState=null;
    spawn(); spawn(); $("merge-status").textContent="Nuova partita: raggiungi 2048.";
    render(); boardEl.focus({preventScroll:true});
  }
  game.querySelectorAll("[data-move]").forEach(b=>b.addEventListener("click",()=>move(b.dataset.move)));
  boardEl.addEventListener("keydown",event=>{
    const dirs={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"};
    if(dirs[event.key]){event.preventDefault();move(dirs[event.key]);}
  });
  boardEl.addEventListener("pointerdown",event=>{touchStart={x:event.clientX,y:event.clientY};});
  boardEl.addEventListener("pointerup",event=>{
    if(!touchStart)return;
    const dx=event.clientX-touchStart.x,dy=event.clientY-touchStart.y;touchStart=null;
    if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;
    move(Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up"));
  });
  $("merge-undo").addEventListener("click",()=>{
    if(ended || !undoState) return;
    board=undoState.board; score=undoState.score; challengeMoves=undoState.challengeMoves || 0; undoState=null;
    $("merge-status").textContent = activeChallenge ? (activeChallenge.objective+" · Mossa "+challengeMoves+" / "+activeChallenge.maxMoves+" · Ultima mossa annullata.") : "Ultima mossa annullata. Puoi scegliere una nuova direzione.";
    render(); boardEl.focus({preventScroll:true});
  });
  $("merge-new").addEventListener("click",start);
  const challengeList = $("merge-challenges");
  challengePack.challenges.forEach(challenge => {
    const button = document.createElement("button");
    button.type = "button"; button.className = "secondary";
    button.textContent = challenge.title+" · "+challenge.objective+" ("+challenge.maxMoves+" mosse)";
    button.addEventListener("click", () => {
      activeChallenge = challenge; challengeMoves = 0; board = challenge.initialBoard.slice();
      score = 0; ended = false; recorded = false; undoState = null;
      $("merge-status").textContent = challenge.objective+" · 0 / "+challenge.maxMoves+" mosse";
      render(); boardEl.focus({preventScroll:true});
    });
    challengeList.append(button);
  });
  $("merge-challenges-toggle").addEventListener("click", () => { challengeList.hidden = !challengeList.hidden; });
  if (restoreState()) {
    $("merge-status").textContent = activeChallenge ? (ended ? "Sfida conclusa: "+activeChallenge.title+"." : activeChallenge.objective+" · Mossa "+challengeMoves+" / "+activeChallenge.maxMoves+" · Sfida ripristinata.") : (ended ? "Partita conclusa. Avvia una nuova partita per ricominciare." : "Partita ripristinata: continua da dove eri rimasto.");
    render();
  } else {
    start();
  }
})();

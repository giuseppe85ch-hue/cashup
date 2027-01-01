const assert = require("node:assert/strict");
const game = require("../games/merge-2048-engine.js");
const challengePack = require("../games/merge-2048-challenges.js");
const fs = require("node:fs");
const ui = fs.readFileSync("games/merge-2048.js", "utf8");
const board = (rows) => rows.flat();
let r = game.move(board([[2,2,2,2],[0,0,0,0],[0,0,0,0],[0,0,0,0]]),"left");
assert.deepEqual(r.board.slice(0,4),[4,4,0,0]); assert.equal(r.score,8); assert.equal(r.changed,true);
r = game.move(board([[2,2,4,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]]),"left");
assert.deepEqual(r.board.slice(0,4),[4,4,0,0]); assert.equal(r.score,4);
r = game.move(board([[2,0,0,0],[2,0,0,0],[2,0,0,0],[2,0,0,0]]),"up");
assert.deepEqual([r.board[0],r.board[4],r.board[8],r.board[12]],[4,4,0,0]); assert.equal(r.score,8);
r = game.move(board([[2,0,0,0],[2,0,0,0],[2,0,0,0],[2,0,0,0]]),"down");
assert.deepEqual([r.board[0],r.board[4],r.board[8],r.board[12]],[0,0,4,4]); assert.equal(r.score,8);
r = game.move(board([[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,2,2,0]]),"right");
assert.deepEqual(r.board.slice(12,16),[0,0,2,4]); assert.equal(r.score,4);
const full = board([[2,4,8,16],[32,64,128,256],[512,1024,2,4],[4,8,16,32]]);
assert.equal(game.hasMoves(full),false);
assert.equal(game.hasMoves(board([[2,2,4,8],[16,32,64,128],[256,512,1024,2],[4,8,16,32]])),true);
assert.equal(game.move(full,"left").changed,false);
assert.throws(()=>game.move([1,2],"left"),TypeError);
assert.ok(ui.includes('id="merge-undo"'), "game UI must expose a one-step undo control");
assert.match(ui, /undoState = \{ board: board\.slice\(\), score, challengeMoves \}/, "each valid move must preserve the prior board, score and challenge move count");
assert.match(ui, /challengeId:activeChallenge\?activeChallenge\.id:null,challengeMoves/, "saved state must retain the active challenge and move count");
assert.match(ui, /challengeMoves=undoState\.challengeMoves \|\| 0/, "undo must restore the challenge move count");
assert.match(ui, /saved\.challengeId && \(!restoredChallenge \|\| saved\.challengeMoves > restoredChallenge\.maxMoves\)/, "restore must reject unknown or impossible challenge state");
assert.match(ui, /!restoredChallenge && \(saved\.challengeMoves \|\| 0\) !== 0/, "standard-game saves must not retain challenge-only move counters");
assert.match(ui, /saved\.undoState && \(saved\.undoState\.challengeMoves \|\| 0\) > \(restoredChallenge \? restoredChallenge\.maxMoves : 0\)/, "undo snapshots must not restore impossible challenge counters or challenge state into standard play");
assert.match(ui, /if\(ended \|\| !undoState\) return/, "undo must be unavailable without a saved move or after game end");
assert.match(ui, /board=undoState\.board; score=undoState\.score; challengeMoves=undoState\.challengeMoves \|\| 0; undoState=null/, "undo must restore board, score and challenge moves exactly once");
assert.match(ui, /undoState=null;\s*spawn\(\); spawn\(\)/, "a new game must clear previous undo history");

const vm = require("node:vm");
class FakeElement {
  constructor() { this.children=[]; this.listeners={}; this.dataset={}; this.style={}; this.disabled=false; this.textContent=""; this.value=""; }
  addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
  click() { if (!this.disabled) for (const fn of this.listeners.click || []) fn({target:this}); }
  append(child) { this.children.push(child); }
  replaceChildren(...children) { this.children=children; }
  setAttribute() {}
  focus() {}
}
const ids = ["merge-score","merge-best","merge-board","merge-status","merge-new","merge-undo","merge-challenges-toggle","merge-challenges"];
const nodes = Object.fromEntries(ids.map(id=>["#"+id,new FakeElement()]));
const moveButtons = ["up","left","down","right"].map(direction=>{const b=new FakeElement();b.dataset.move=direction;return b;});
const gameNode = new FakeElement();
gameNode.querySelector = selector => nodes[selector] || null;
gameNode.querySelectorAll = selector => selector === "[data-move]" ? moveButtons : [];
let firstElement = true;
const root = { append(node) { this.game=node; } };
const document = {
  getElementById() { return root; },
  createElement() { if (firstElement) { firstElement=false; return gameNode; } return new FakeElement(); }
};
const stored = new Map();
const localStorage = { getItem(key) { return stored.has(key) ? stored.get(key) : null; }, setItem(key,value) { stored.set(key,String(value)); } };
const window = { dispatchEvent() {}, CashupMerge2048: game, CashupMerge2048Challenges: challengePack };
const deterministicMath = Object.create(Math);
deterministicMath.random = () => 0;
vm.runInNewContext(ui, {
  document, window, localStorage,
  CustomEvent: class { constructor(type, options) { this.type=type; this.detail=options && options.detail; } },
  Math: deterministicMath, Array, String, Number
});
const boardNode = nodes["#merge-board"];
const values = () => boardNode.children.map(cell=>cell.textContent);
assert.deepEqual(values().slice(0,2), ["2","2"], "new game must start with two tiles in the deterministic test");
moveButtons.find(button=>button.dataset.move==="left").click();
assert.deepEqual(values().slice(0,2), ["4","2"], "valid move must merge tiles and spawn a new tile");
assert.equal(nodes["#merge-score"].textContent, "4", "merge score must update");
assert.equal(stored.get("cashup_game_best_merge-2048"), "4", "best score must persist during active play, before game over");
assert.equal(nodes["#merge-undo"].disabled, false, "undo must become available after a valid move");
nodes["#merge-undo"].click();
assert.deepEqual(values().slice(0,2), ["2","2"], "undo must restore the exact previous board");
assert.equal(nodes["#merge-score"].textContent, "0", "undo must restore the previous score");
assert.equal(stored.get("cashup_game_best_merge-2048"), "4", "undo must not erase the recorded best score");
assert.equal(nodes["#merge-undo"].disabled, true, "undo must be one-use and clear after restoration");


moveButtons.find(button=>button.dataset.move==="left").click();
const persisted = JSON.parse(stored.get("cashup_game_state_merge-2048"));
assert.deepEqual(persisted.board.slice(0,2), [4,2], "valid moves must persist the current board");
assert.equal(persisted.score, 4, "valid moves must persist the current score");
const restoredNodes = Object.fromEntries(ids.map(id=>["#"+id,new FakeElement()]));
const restoredMoves = ["up","left","down","right"].map(direction=>{const b=new FakeElement();b.dataset.move=direction;return b;});
const restoredGameNode = new FakeElement();
restoredGameNode.querySelector = selector => restoredNodes[selector] || null;
restoredGameNode.querySelectorAll = selector => selector === "[data-move]" ? restoredMoves : [];
let restoredFirst = true;
const restoredRoot = { append(node) { this.game=node; } };
const restoredDocument = {
  getElementById() { return restoredRoot; },
  createElement() { if (restoredFirst) { restoredFirst=false; return restoredGameNode; } return new FakeElement(); }
};
vm.runInNewContext(ui, {
  document: restoredDocument, window, localStorage,
  CustomEvent: class { constructor(type, options) { this.type=type; this.detail=options && options.detail; } },
  Math: deterministicMath, Array, String, Number
});
assert.deepEqual(restoredNodes["#merge-board"].children.slice(0,2).map(cell=>cell.textContent), ["4","2"], "reloading must restore the saved board");
assert.equal(restoredNodes["#merge-score"].textContent, "4", "reloading must restore the saved score");
assert.match(restoredNodes["#merge-status"].textContent, /Partita ripristinata/, "reloaded game must announce session restoration");
assert.equal(restoredNodes["#merge-undo"].disabled, false, "reload must preserve the available undo action");
restoredNodes["#merge-undo"].click();
assert.deepEqual(restoredNodes["#merge-board"].children.slice(0,2).map(cell=>cell.textContent), ["2","2"], "undo must still restore the prior board after reload");
assert.equal(restoredNodes["#merge-score"].textContent, "0", "undo after reload must restore the prior score");
assert.equal(restoredNodes["#merge-score"].textContent, "0", "undo after reload must restore the prior score");

// Guided challenge state survives reload and undo restores its move counter.
const challengeButton = nodes["#merge-challenges"].children[2];
assert.ok(challengeButton, "third guided challenge must be available");
challengeButton.click();
assert.match(nodes["#merge-status"].textContent, /0 \/ 3 mosse/, "starting a challenge must reset its move counter");
moveButtons.find(button=>button.dataset.move==="left").click();
assert.match(nodes["#merge-status"].textContent, /1 \/ 3/, "a valid challenge move must increment its counter");
let challengeSave = JSON.parse(stored.get("cashup_game_state_merge-2048"));
assert.equal(challengeSave.challengeId, "CU2048-C03", "active challenge ID must persist");
assert.equal(challengeSave.challengeMoves, 1, "active challenge move count must persist");
assert.equal(challengeSave.undoState.challengeMoves, 0, "undo snapshot must retain the previous challenge move count");

// A fresh UI instance must restore the active guided challenge and its move count.
const challengeReloadNodes = Object.fromEntries(ids.map(id=>["#"+id,new FakeElement()]));
const challengeReloadMoves = ["up","left","down","right"].map(direction=>{const b=new FakeElement();b.dataset.move=direction;return b;});
const challengeReloadGameNode = new FakeElement();
challengeReloadGameNode.querySelector = selector => challengeReloadNodes[selector] || null;
challengeReloadGameNode.querySelectorAll = selector => selector === "[data-move]" ? challengeReloadMoves : [];
let challengeReloadFirst = true;
const challengeReloadRoot = { append(node) { this.game=node; } };
const challengeReloadDocument = {
  getElementById() { return challengeReloadRoot; },
  createElement() { if (challengeReloadFirst) { challengeReloadFirst=false; return challengeReloadGameNode; } return new FakeElement(); }
};
vm.runInNewContext(ui, {
  document: challengeReloadDocument, window, localStorage,
  CustomEvent: class { constructor(type, options) { this.type=type; this.detail=options && options.detail; } },
  Math: deterministicMath, Array, String, Number
});
assert.match(challengeReloadNodes["#merge-status"].textContent, /Sfida ripristinata/, "reload must restore the active guided challenge");
assert.match(challengeReloadNodes["#merge-status"].textContent, /Mossa 1 \/ 3/, "reload must restore the guided challenge move counter");
challengeReloadNodes["#merge-undo"].click();
assert.match(challengeReloadNodes["#merge-status"].textContent, /0 \/ 3/, "undo after reload must restore the guided challenge move counter");
assert.equal(JSON.parse(stored.get("cashup_game_state_merge-2048")).challengeMoves, 0, "undo after reload must persist the restored challenge move counter");





const blockedNodes = Object.fromEntries(ids.map(id=>["#"+id,new FakeElement()]));
const blockedMoves = ["up","left","down","right"].map(direction=>{const b=new FakeElement();b.dataset.move=direction;return b;});
const blockedGameNode = new FakeElement();
blockedGameNode.querySelector = selector => blockedNodes[selector] || null;
blockedGameNode.querySelectorAll = selector => selector === "[data-move]" ? blockedMoves : [];
let blockedFirst = true;
const blockedRoot = { append(node) { this.game=node; } };
const blockedDocument = {
  getElementById() { return blockedRoot; },
  createElement() { if (blockedFirst) { blockedFirst=false; return blockedGameNode; } return new FakeElement(); }
};
const blockedStorage = {
  getItem() { throw new Error("storage disabled"); },
  setItem() { throw new Error("storage disabled"); }
};
vm.runInNewContext(ui, {
  document: blockedDocument, window, localStorage: blockedStorage,
  CustomEvent: class { constructor(type, options) { this.type=type; this.detail=options && options.detail; } },
  Math: deterministicMath, Array, String, Number
});
blockedMoves.find(button=>button.dataset.move==="left").click();
assert.equal(blockedNodes["#merge-score"].textContent, "4", "gameplay must remain functional when browser storage throws");
assert.equal(blockedNodes["#merge-undo"].disabled, false, "undo must remain available when browser storage throws");

console.log("CASHUP tile-merging engine and one-step undo tests passed.");

// Runtime regressions: corrupted challenge-only undo state must be discarded on restore.
function bootWithStoredState(savedState) {
  class Element {
    constructor() { this.children=[]; this.listeners={}; this.dataset={}; this.style={}; this.disabled=false; this.textContent=""; this.value=""; }
    addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
    append(child) { this.children.push(child); }
    replaceChildren(...children) { this.children=children; }
    setAttribute() {}
    focus() {}
  }
  const ids=["merge-score","merge-best","merge-board","merge-status","merge-new","merge-undo","merge-challenges-toggle","merge-challenges"];
  const nodes=Object.fromEntries(ids.map(id=>["#"+id,new Element()]));
  const moves=["up","left","down","right"].map(direction=>{const b=new Element();b.dataset.move=direction;return b;});
  const gameNode=new Element();
  gameNode.querySelector=selector=>nodes[selector]||null;
  gameNode.querySelectorAll=selector=>selector==="[data-move]"?moves:[];
  let first=true;
  const root={append(){}};
  const document={getElementById(){return root;},createElement(){if(first){first=false;return gameNode;}return new Element();}};
  const store=new Map([["cashup_game_state_merge-2048",JSON.stringify(savedState)]]);
  const localStorage={getItem(key){return store.has(key)?store.get(key):null;},setItem(key,value){store.set(key,String(value));}};
  vm.runInNewContext(ui,{
    document,window:{dispatchEvent(){},CashupMerge2048:game,CashupMerge2048Challenges:challengePack},
    localStorage,CustomEvent:class{constructor(type,options){this.type=type;this.detail=options&&options.detail;}},
    Math:deterministicMath,Array,String,Number
  });
  return nodes["#merge-status"].textContent;
}
const cleanBoard=Array(16).fill(0);
const invalidStandardUndo={
  board:cleanBoard,score:0,ended:false,recorded:false,challengeId:null,challengeMoves:0,
  undoState:{board:cleanBoard,score:0,challengeMoves:1}
};
assert.match(bootWithStoredState(invalidStandardUndo),/^Nuova partita/,"standard-game restore must discard challenge-only undo counters");
const limitedChallenge=challengePack.challenges[0];
const invalidChallengeUndo={
  board:cleanBoard,score:0,ended:false,recorded:false,challengeId:limitedChallenge.id,challengeMoves:0,
  undoState:{board:cleanBoard,score:0,challengeMoves:limitedChallenge.maxMoves+1}
};
assert.match(bootWithStoredState(invalidChallengeUndo),/^Nuova partita/,"challenge restore must discard undo counters above the challenge move limit");


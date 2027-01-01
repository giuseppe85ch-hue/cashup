/* Authored, deterministic CASHUP 2048 challenge pack. */
(function (root, factory) {
  const api = factory(typeof module === "object" && module.exports ? require("./merge-2048-engine.js") : root.CashupMerge2048);
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.CashupMerge2048Challenges = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (engine) {
  "use strict";
  if (!engine || typeof engine.move !== "function") throw new Error("CASHUP 2048 engine is required");
  const challenges = Object.freeze([
    Object.freeze({ id:"CU2048-C01", title:"Prima fusione", objective:"Unisci due tessere da 2", initialBoard:[2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0], targetTile:4, maxMoves:1, solution:["left"] }),
    Object.freeze({ id:"CU2048-C02", title:"Colonna perfetta", objective:"Unisci due tessere da 4 in verticale", initialBoard:[4,0,0,0,4,0,0,0,0,0,0,0,0,0,0,0], targetTile:8, maxMoves:1, solution:["up"] }),
    Object.freeze({ id:"CU2048-C03", title:"Preparazione e fusione", objective:"Raggruppa quattro tessere da 2 e crea un 8", initialBoard:[2,2,2,2,0,0,0,0,0,0,0,0,0,0,0,0], targetTile:8, maxMoves:3, solution:["left","down","left"] }),
    Object.freeze({ id:"CU2048-C04", title:"Doppia direzione", objective:"Riunisci due tessere da 8", initialBoard:[0,8,0,0,0,8,0,0,0,0,0,0,0,0,0,0], targetTile:16, maxMoves:1, solution:["up"] }),
    Object.freeze({ id:"CU2048-C05", title:"Obiettivo 32", objective:"Combina quattro tessere da 8", initialBoard:[8,8,8,8,0,0,0,0,0,0,0,0,0,0,0,0], targetTile:32, maxMoves:3, solution:["left","down","left"] })
  ]);
  function simulate(challenge, moves) {
    let board = challenge.initialBoard.slice(), score = 0;
    for (const direction of moves) {
      const result = engine.move(board, direction);
      if (!result.changed) return { valid:false, board, score, reason:"solution_contains_noop" };
      board = result.board; score += result.score;
    }
    return { valid:true, board, score, completed:board.includes(challenge.targetTile) };
  }
  function validateChallengePack(pack = challenges) {
    if (!Array.isArray(pack) || pack.length === 0) throw new TypeError("Challenge pack must be a non-empty array");
    const ids = new Set();
    for (const challenge of pack) {
      if (!challenge || !/^CU2048-C\d{2}$/.test(challenge.id) || ids.has(challenge.id)) throw new Error("Missing or duplicate challenge ID");
      ids.add(challenge.id);
      if (typeof challenge.title !== "string" || !challenge.title.trim() || typeof challenge.objective !== "string" || !challenge.objective.trim()) throw new Error(challenge.id + ": title and objective are required");
      if (!Array.isArray(challenge.initialBoard) || challenge.initialBoard.length !== engine.SIZE * engine.SIZE ||
          !challenge.initialBoard.every(v => Number.isSafeInteger(v) && (v === 0 || (v >= 2 && (v & (v - 1)) === 0))) ||
          !Number.isSafeInteger(challenge.targetTile) || challenge.targetTile < 4 || (challenge.targetTile & (challenge.targetTile - 1)) !== 0 ||
          !Number.isSafeInteger(challenge.maxMoves) || challenge.maxMoves < 1 ||
          !Array.isArray(challenge.solution) || challenge.solution.length < 1 || challenge.solution.length > challenge.maxMoves) {
        throw new Error(challenge.id + ": invalid board, target, move limit or solution");
      }
      const result = simulate(challenge, challenge.solution);
      if (!result.valid || !result.completed) throw new Error(challenge.id + ": authored solution does not complete its objective");
    }
    return Object.freeze({ count:pack.length, ids:Object.freeze([...ids]), validated:true });
  }
  return Object.freeze({ challenges, simulate, validateChallengePack });
});

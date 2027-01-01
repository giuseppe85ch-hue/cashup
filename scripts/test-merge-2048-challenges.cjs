const assert = require("node:assert/strict");
const pack = require("../games/merge-2048-challenges.js");
const result = pack.validateChallengePack();
assert.equal(result.validated, true);
assert.equal(result.count, 5);
assert.equal(new Set(result.ids).size, 5);
for (const challenge of pack.challenges) {
  const result = pack.simulate(challenge, challenge.solution);
  assert.equal(result.valid, true, challenge.id + " solution should only contain valid moves");
  assert.equal(result.completed, true, challenge.id + " solution should meet its objective");
  assert.ok(challenge.solution.length <= challenge.maxMoves);
}
const invalid = {...pack.challenges[0], solution:["right"]};
assert.throws(() => pack.validateChallengePack([invalid]), /does not complete/);
const duplicate = [pack.challenges[0], {...pack.challenges[0]}];
assert.throws(() => pack.validateChallengePack(duplicate), /duplicate/);
const badBoard = {...pack.challenges[0], initialBoard:[2,2]};
assert.throws(() => pack.validateChallengePack([badBoard]), /invalid board/);
console.log("CASHUP 2048 authored challenge pack tests passed.");

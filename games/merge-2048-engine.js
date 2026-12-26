/* Original CASHUP tile-merging engine; pure and deterministic. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.CashupMerge2048 = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const SIZE = 4;
  function move(board, direction) {
    if (!Array.isArray(board) || board.length !== SIZE * SIZE || !["left","right","up","down"].includes(direction)) {
      throw new TypeError("Invalid board or move direction");
    }
    const next = board.slice();
    let score = 0;
    for (let line = 0; line < SIZE; line++) {
      const indexes = [];
      for (let offset = 0; offset < SIZE; offset++) {
        let row, col;
        if (direction === "left" || direction === "right") {
          row = line; col = direction === "left" ? offset : SIZE - 1 - offset;
        } else {
          row = direction === "up" ? offset : SIZE - 1 - offset; col = line;
        }
        indexes.push(row * SIZE + col);
      }
      const values = indexes.map(i => board[i]).filter(v => Number.isInteger(v) && v > 0);
      const merged = [];
      for (let i = 0; i < values.length; i++) {
        if (values[i] === values[i + 1]) {
          const value = values[i] * 2;
          merged.push(value); score += value; i++;
        } else merged.push(values[i]);
      }
      while (merged.length < SIZE) merged.push(0);
      indexes.forEach((index, i) => { next[index] = merged[i]; });
    }
    return { board: next, score, changed: next.some((v, i) => v !== board[i]) };
  }
  function hasMoves(board) {
    if (!Array.isArray(board) || board.length !== SIZE * SIZE) return false;
    if (board.some(v => v === 0)) return true;
    for (let row = 0; row < SIZE; row++) for (let col = 0; col < SIZE; col++) {
      const i = row * SIZE + col;
      if (col < SIZE - 1 && board[i] === board[i + 1]) return true;
      if (row < SIZE - 1 && board[i] === board[i + SIZE]) return true;
    }
    return false;
  }
  return Object.freeze({ SIZE, move, hasMoves });
});

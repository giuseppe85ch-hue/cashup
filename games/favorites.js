/* CASHUP local favorites and recent games. Device-local by design; no account sync claim. */
(() => {
  "use strict";
  const roots = {
    "cashup-arcade-lab": ["memory","math","quiz"],
    "cashup-extra-arcade": ["words","sequence","guess","rps","tic","colors"],
    "cashup-arcade-expansion": ["reflex","path-memory","secret-word","target-sum","higher-lower","number-race","merge-2048"]
  };
  const key = "cashup_arcade_library_v1";
  let state = { favorites: [], recent: [] };
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "{}");
    for (const field of ["favorites","recent"]) {
      if (Array.isArray(saved[field])) state[field] = [...new Set(saved[field].filter(x => typeof x === "string"))].slice(0,100);
    }
  } catch (_) {}
  const save = () => { try { localStorage.setItem(key, JSON.stringify(state)); } catch (_) {} };
  const games = [];
  for (const [rootId, gameKeys] of Object.entries(roots)) {
    const root = document.getElementById(rootId);
    if (!root) continue;
    root.querySelectorAll(".gamebox").forEach((card, index) => {
      const gameKey = gameKeys[index];
      const heading = card.querySelector("h3");
      if (!gameKey || !heading) return;
      const id = "cashup-game-" + gameKey;
      card.id = id;
      const game = { id, gameKey, name: heading.textContent.trim(), card };
      const button = document.createElement("button");
      button.type = "button";
      button.className = "secondary";
      button.setAttribute("aria-label", "Aggiungi o rimuovi " + game.name + " dai preferiti");
      const update = () => {
        const on = state.favorites.includes(id);
        button.textContent = on ? "★ Nei preferiti" : "☆ Aggiungi ai preferiti";
        button.setAttribute("aria-pressed", String(on));
      };
      button.addEventListener("click", () => {
        state.favorites = state.favorites.includes(id)
          ? state.favorites.filter(item => item !== id)
          : [...state.favorites, id].slice(-100);
        save(); update(); render();
      });
      card.appendChild(button);
      update();
      games.push(game);
    });
  }
  if (!games.length) return;
  const panel = document.createElement("section");
  panel.className = "section";
  const title = document.createElement("h2"); title.textContent = "La tua raccolta";
  const note = document.createElement("p"); note.className = "muted";
  note.textContent = "Preferiti e ultimi giochi completati, salvati su questo dispositivo.";
  const list = document.createElement("div");
  panel.append(title, note, list);
  const first = document.getElementById("cashup-arcade-lab");
  if (!first?.parentNode) return;
  first.parentNode.insertBefore(panel, first);
  function render() {
    list.replaceChildren();
    for (const [label, ids] of [["Preferiti", state.favorites], ["Giocati di recente", state.recent]]) {
      const heading = document.createElement("h3"); heading.textContent = label; list.append(heading);
      const row = document.createElement("div"); row.className = "category-list";
      for (const id of ids) {
        const game = games.find(item => item.id === id);
        if (!game) continue;
        const button = document.createElement("button");
        button.type = "button"; button.className = "secondary"; button.textContent = game.name;
        button.addEventListener("click", () => game.card.scrollIntoView({block:"start",behavior:"smooth"}));
        row.append(button);
      }
      if (!row.children.length) {
        const empty = document.createElement("p"); empty.className = "muted";
        empty.textContent = "Nessun gioco per ora."; row.append(empty);
      }
      list.append(row);
    }
  }
  window.addEventListener("cashup:game-played", event => {
    const gameKey = String(event.detail?.key || "");
    const game = games.find(item => item.gameKey === gameKey);
    if (!game) return;
    state.recent = [game.id, ...state.recent.filter(id => id !== game.id)].slice(0,10);
    save(); render();
  });
  render();
})();

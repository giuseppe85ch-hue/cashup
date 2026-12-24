/* CASHUP local favorites and recent game navigation. No account sync. */
(() => {
  const roots = ["cashup-arcade-lab","cashup-extra-arcade","cashup-arcade-expansion"];
  const key = "cashup_arcade_library_v1";
  let state = { favorites: [], recent: [] };
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "{}");
    for (const k of ["favorites","recent"]) if (Array.isArray(saved[k])) state[k] = saved[k].filter(x => typeof x === "string").slice(0,100);
  } catch (_) {}
  const save = () => { try { localStorage.setItem(key, JSON.stringify(state)); } catch (_) {} };
  const games = [];
  for (const rootId of roots) {
    const root = document.getElementById(rootId);
    if (!root) continue;
    root.querySelectorAll(".gamebox").forEach((card, i) => {
      const heading = card.querySelector("h3");
      if (!heading) return;
      const id = rootId + "-" + i;
      card.id = id;
      const name = heading.textContent.trim();
      const button = document.createElement("button");
      button.type = "button"; button.className = "secondary";
      const update = () => {
        const on = state.favorites.includes(id);
        button.textContent = on ? "★ Nei preferiti" : "☆ Aggiungi ai preferiti";
        button.setAttribute("aria-pressed", String(on));
      };
      button.addEventListener("click", () => {
        state.favorites = state.favorites.includes(id) ? state.favorites.filter(x => x !== id) : [...state.favorites,id];
        save(); update(); render();
      });
      card.appendChild(button); update();
      games.push({id,name,card});
    });
  }
  if (!games.length) return;
  const panel = document.createElement("section");
  panel.className = "section";
  const title = document.createElement("h2"); title.textContent = "La tua raccolta";
  const note = document.createElement("p"); note.className = "muted"; note.textContent = "Preferiti e ultimi giochi completati su questo dispositivo.";
  panel.append(title,note);
  const list = document.createElement("div"); panel.append(list);
  const first = document.getElementById("cashup-arcade-lab");
  first.parentNode.insertBefore(panel,first);
  function render() {
    list.replaceChildren();
    for (const [label, ids] of [["Preferiti",state.favorites],["Giocati di recente",state.recent]]) {
      const h = document.createElement("h3"); h.textContent = label; list.append(h);
      const row = document.createElement("div"); row.className = "category-list";
      for (const id of ids) {
        const game = games.find(g => g.id === id); if (!game) continue;
        const b = document.createElement("button"); b.type = "button"; b.className = "secondary"; b.textContent = game.name;
        b.addEventListener("click", () => game.card.scrollIntoView({block:"start",behavior:"smooth"})); row.append(b);
      }
      if (!row.children.length) { const p = document.createElement("p"); p.className="muted"; p.textContent="Nessun gioco per ora."; row.append(p); }
      list.append(row);
    }
  }
  window.addEventListener("cashup:game-played", e => {
    const card = document.activeElement?.closest?.(".gamebox");
    if (!card || !games.some(g => g.card === card)) return;
    state.recent = [card.id,...state.recent.filter(x => x !== card.id)].slice(0,10); save(); render();
  });
  render();
})();

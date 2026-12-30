export const GAME_ID = "rally-frontier";
export const GAME_VERSION = "0.1.0";

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function createInitialState(seed = 17) {
  return {
    seed: seed >>> 0,
    phase: "running",
    elapsed: 0,
    distance: 0,
    speed: 0,
    lateral: 0,
    heading: 0,
    condition: 100,
    checkpoint: 0,
    score: 0,
    offRoad: false,
    finished: false
  };
}

export function advanceRally(state, input = {}, deltaSeconds = 1 / 60) {
  if (state.phase !== "running") return state;
  const dt = clamp(Number(deltaSeconds) || 0, 0, 0.05);
  const throttle = input.throttle ? 1 : 0;
  const brake = input.brake ? 1 : 0;
  const steer = clamp(Number(input.steer) || 0, -1, 1);
  const speed = clamp(state.speed + throttle * 34 * dt - brake * 58 * dt - (throttle ? 0 : 11 * dt), 0, 46);
  const heading = clamp(state.heading + steer * (0.65 + speed / 36) * dt, -1.5, 1.5);
  const lateral = clamp(state.lateral + (steer * 0.92 + heading * 0.12) * dt * (0.5 + speed / 20), -2.4, 2.4);
  const offRoad = Math.abs(lateral) > 1.18;
  const distance = state.distance + speed * dt * (offRoad ? 0.52 : 1);
  const elapsed = state.elapsed + dt;
  const condition = clamp(state.condition - (offRoad ? (4.2 + speed * 0.12) * dt : 0.08 * dt), 0, 100);
  const checkpoint = Math.min(4, Math.floor(distance / 400));
  const finished = distance >= 1600 && condition > 0;
  const next = {
    ...state,
    elapsed,
    distance: Math.min(1600, distance),
    speed,
    heading,
    lateral,
    offRoad,
    condition,
    checkpoint,
    score: Math.max(0, Math.round(distance * 2 - elapsed * 8 - (100 - condition) * 5)),
    phase: condition <= 0 ? "wrecked" : finished ? "finished" : "running",
    finished
  };
  return next;
}

function drawGame(ctx, width, height, state) {
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#152b35");
  sky.addColorStop(1, "#071318");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#244b36";
  ctx.fillRect(0, height * 0.28, width, height * 0.72);

  const curve = Math.sin(state.distance / 190) * width * 0.12;
  const roadTop = width * 0.25;
  const roadBottom = width * 0.88;
  ctx.beginPath();
  ctx.moveTo(width / 2 - roadTop / 2 + curve * 0.3, height * 0.28);
  ctx.lineTo(width / 2 + roadTop / 2 + curve * 0.3, height * 0.28);
  ctx.lineTo(width / 2 + roadBottom / 2 + curve, height);
  ctx.lineTo(width / 2 - roadBottom / 2 + curve, height);
  ctx.closePath();
  ctx.fillStyle = "#555b5d";
  ctx.fill();
  ctx.strokeStyle = "#e7d8a2";
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,.55)";
  ctx.setLineDash([22, 24]);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(width / 2 + curve * 0.3, height * 0.28);
  ctx.lineTo(width / 2 + curve, height);
  ctx.stroke();
  ctx.setLineDash([]);

  for (let i = 0; i < 7; i++) {
    const y = height * (0.34 + i * 0.095);
    const x = width / 2 + curve * (y / height) + Math.sin(i * 2.1 + state.seed) * width * 0.28;
    ctx.fillStyle = i % 2 ? "#527c45" : "#79904c";
    ctx.beginPath();
    ctx.arc(x, y, 5 + i * 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  const carX = width / 2 + curve + state.lateral * width * 0.19;
  const carY = height * 0.78;
  ctx.save();
  ctx.translate(carX, carY);
  ctx.rotate(state.heading * 0.22);
  ctx.fillStyle = "#d9a441";
  ctx.fillRect(-18, -30, 36, 58);
  ctx.fillStyle = "#17272d";
  ctx.fillRect(-12, -20, 24, 18);
  ctx.fillStyle = "#f4e7c2";
  ctx.fillRect(-13, 17, 8, 5);
  ctx.fillRect(5, 17, 8, 5);
  ctx.restore();

  ctx.fillStyle = "rgba(3,10,13,.82)";
  ctx.fillRect(12, 12, 220, 92);
  ctx.fillStyle = "#f7f1df";
  ctx.font = "bold 16px system-ui";
  ctx.fillText("RALLY FRONTIER", 24, 35);
  ctx.font = "14px system-ui";
  ctx.fillText("Speed " + Math.round(state.speed * 4) + " km/h", 24, 58);
  ctx.fillText("Stage " + Math.min(4, state.checkpoint + 1) + "/4", 24, 78);
  ctx.fillText("Condition " + Math.round(state.condition) + "%", 24, 98);

  if (state.phase !== "running") {
    ctx.fillStyle = "rgba(0,0,0,.7)";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.font = "bold 30px system-ui";
    ctx.fillText(state.phase === "finished" ? "STAGE COMPLETE" : "VEHICLE DISABLED", width / 2, height / 2);
    ctx.font = "16px system-ui";
    ctx.fillText("Score " + state.score + " · Press Restart", width / 2, height / 2 + 32);
    ctx.textAlign = "left";
  }
}

export function mountRallyFrontier(root) {
  if (!root || typeof document === "undefined") throw new Error("A browser root element is required.");
  root.innerHTML = `
    <section class="rally-frontier" style="font-family:system-ui;color:#f7f1df;background:#0b171c;padding:12px;border-radius:16px">
      <h2 style="margin:4px 0 8px">CASHUP Rally Frontier</h2>
      <p style="margin:0 0 10px;color:#c5d1ce">Completa quattro settori, resta sulla pista e conserva la condizione del veicolo.</p>
      <canvas aria-label="Rally driving game" style="display:block;width:100%;aspect-ratio:16/9;background:#10252b;border-radius:10px;touch-action:none"></canvas>
      <div style="display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap;margin-top:10px">
        <button type="button" data-steer="-1" aria-label="Sterza a sinistra">◀</button>
        <button type="button" data-brake="1">Freno</button>
        <button type="button" data-throttle="1">Accelera</button>
        <button type="button" data-steer="1" aria-label="Sterza a destra">▶</button>
        <button type="button" data-restart="1">Restart</button>
      </div>
      <p role="status" aria-live="polite" data-status style="min-height:1.5em;color:#e7d8a2"></p>
      <p style="font-size:12px;color:#aab9b6">Tastiera: A/D o ←/→ per sterzare, W/↑ per accelerare, S/↓ per frenare.</p>
    </section>`;
  const canvas = root.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const status = root.querySelector("[data-status]");
  const input = { throttle: false, brake: false, steer: 0 };
  let state = createInitialState();
  let raf = 0;
  let previous = 0;
  let destroyed = false;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.width * 9 / 16 * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const render = () => {
    const rect = canvas.getBoundingClientRect();
    drawGame(ctx, rect.width, rect.width * 9 / 16, state);
    status.textContent = state.phase === "running"
      ? "Distanza " + Math.round(state.distance) + " m · Punteggio " + state.score
      : state.phase === "finished" ? "Traguardo raggiunto. Punteggio " + state.score : "Veicolo fermo. Premi Restart.";
  };
  const frame = (time) => {
    if (destroyed) return;
    const dt = previous ? Math.min(0.05, (time - previous) / 1000) : 0;
    previous = time;
    state = advanceRally(state, input, dt);
    render();
    raf = requestAnimationFrame(frame);
  };
  const keydown = (event) => {
    if (["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," "].includes(event.key)) event.preventDefault();
    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") input.steer = -1;
    if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") input.steer = 1;
    if (event.key === "ArrowUp" || event.key.toLowerCase() === "w" || event.key === " ") input.throttle = true;
    if (event.key === "ArrowDown" || event.key.toLowerCase() === "s") input.brake = true;
  };
  const keyup = (event) => {
    if (["ArrowLeft","a","ArrowRight","d"].includes(event.key)) input.steer = 0;
    if (["ArrowUp","w"," ","ArrowDown","s"].includes(event.key)) { input.throttle = false; input.brake = false; }
  };
  const pointerDown = (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.restart) { state = createInitialState(state.seed + 1); return; }
    if (button.dataset.steer) input.steer = Number(button.dataset.steer);
    if (button.dataset.throttle) input.throttle = true;
    if (button.dataset.brake) input.brake = true;
    button.setPointerCapture?.(event.pointerId);
  };
  const pointerUp = () => { input.steer = 0; input.throttle = false; input.brake = false; };
  const onResize = () => { resize(); render(); };
  root.addEventListener("pointerdown", pointerDown);
  root.addEventListener("pointerup", pointerUp);
  root.addEventListener("pointercancel", pointerUp);
  window.addEventListener("keydown", keydown);
  window.addEventListener("keyup", keyup);
  window.addEventListener("blur", pointerUp);
  window.addEventListener("resize", onResize);
  resize();
  render();
  raf = requestAnimationFrame(frame);

  return {
    getState: () => ({ ...state }),
    destroy() {
      destroyed = true;
      cancelAnimationFrame(raf);
      root.removeEventListener("pointerdown", pointerDown);
      root.removeEventListener("pointerup", pointerUp);
      root.removeEventListener("pointercancel", pointerUp);
      window.removeEventListener("keydown", keydown);
      window.removeEventListener("keyup", keyup);
      window.removeEventListener("blur", pointerUp);
      window.removeEventListener("resize", onResize);
      root.replaceChildren();
    }
  };
}

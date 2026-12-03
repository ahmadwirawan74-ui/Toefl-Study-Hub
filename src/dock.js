// Dok navigasi mengambang + jam dot-matrix + Pomodoro (gaya MedPro / Neo-Braun).
import { el, iconEl } from "./util";
import { dotMatrix } from "./dotmatrix";

export const DOCK_ITEMS = [
  ["home", "Beranda", "home", {}],
  ["review", "Ulasan kartu", "cards", { deck: "all", mode: "en-id" }],
  ["mockMenu", "Mock test", "clock", {}],
  ["ielts", "IELTS", "globe", {}],
  ["tenses", "Tense", "repeat", {}],
  ["vocab", "Kosakata", "book", {}],
  ["insights", "Wawasan", "chart", {}],
  ["scholarships", "Beasiswa", "cap", {}],
  ["arena", "Arena game", "bolt", {}],
];

const pad = (n) => String(n).padStart(2, "0");

export function pomoState(plugin) {
  if (!plugin.pomo) plugin.pomo = { mode: "focus", running: false, left: 25 * 60, end: 0, cycles: 0 };
  return plugin.pomo;
}
export function pomoLeft(p) { return p.running ? Math.max(0, Math.round((p.end - Date.now()) / 1000)) : p.left; }

export function buildDock(view, current) {
  const plugin = view.plugin;
  const dock = el("nav", { cls: "tsh-dock", attr: { "aria-label": "Navigasi TOEFL Study Hub" } });
  const clock = el("div", { cls: "tsh-dock-clock", title: "Jam" });
  dock.append(clock);
  dock.append(el("div", { cls: "tsh-dock-sep" }));
  for (const [name, label, icon, params] of DOCK_ITEMS) {
    const active = current === name || (name === "home" && !current);
    dock.append(el("button", {
      cls: "tsh-dock-btn" + (active ? " is-active" : ""), title: label, attr: { "aria-label": label },
      on: { click: () => (name === "home" ? view.home() : view.go(name, Object.assign({}, params, name === "review" ? { mode: plugin.lastMode || "en-id" } : {}))) },
    }, [iconEl(icon, 18), el("span", { cls: "tsh-dock-label", text: label })]));
  }
  dock.append(el("div", { cls: "tsh-dock-sep" }));
  const pomoScreen = el("div", { cls: "tsh-pomo-screen" });
  const pomoBtn = el("button", { cls: "tsh-dock-pomo", title: "Pomodoro 25/5 — klik untuk mulai/jeda, klik kanan untuk reset", on: {
    click: () => togglePomo(view),
    contextmenu: (e) => { e.preventDefault(); resetPomo(view); },
  } }, [pomoScreen, el("span", { cls: "tsh-pomo-led" })]);
  dock.append(pomoBtn);
  view.dockParts = { clock, pomoScreen, pomoBtn };
  tickDock(view, true);
  return dock;
}

function togglePomo(view) {
  const p = pomoState(view.plugin);
  if (p.running) { p.left = pomoLeft(p); p.running = false; }
  else { p.end = Date.now() + p.left * 1000; p.running = true; }
  tickDock(view, true);
}
function resetPomo(view) {
  const p = pomoState(view.plugin);
  p.running = false; p.mode = "focus"; p.left = 25 * 60;
  tickDock(view, true);
}

export function tickDock(view, force) {
  const parts = view.dockParts;
  if (!parts || !parts.clock.isConnected) return;
  const d = new Date();
  const hm = pad(d.getHours()) + ":" + pad(d.getMinutes());
  if (force || parts.clock.dataset.v !== hm) { parts.clock.dataset.v = hm; parts.clock.replaceChildren(dotMatrix(hm, { pitch: 4 })); }
  const p = pomoState(view.plugin);
  let left = pomoLeft(p);
  if (p.running && left <= 0) {
    const wasFocus = p.mode === "focus";
    if (wasFocus) p.cycles++;
    p.mode = wasFocus ? "break" : "focus";
    p.left = (p.mode === "focus" ? 25 : p.cycles % 4 === 0 ? 15 : 5) * 60;
    p.end = Date.now() + p.left * 1000;
    left = p.left;
    try { view.plugin.notify(wasFocus ? "Pomodoro selesai — istirahat dulu ☕" : "Istirahat selesai — ayo fokus lagi!"); } catch (e) { /* abaikan */ }
  }
  const txt = pad(Math.floor(left / 60)) + ":" + pad(left % 60);
  if (force || parts.pomoScreen.dataset.v !== txt) { parts.pomoScreen.dataset.v = txt; parts.pomoScreen.replaceChildren(dotMatrix(txt, { pitch: 3.4 })); }
  parts.pomoBtn.classList.toggle("is-running", !!p.running);
  parts.pomoBtn.classList.toggle("is-break", p.mode === "break");
}

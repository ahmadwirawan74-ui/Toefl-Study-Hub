// Efek visual: confetti, teks melayang, getar, combo.
const COLORS = ["#7f6df2", "#44cf6e", "#e9973f", "#53dfdd", "#fb464c", "#e0de71", "#a882ff"];

export function confetti(n) {
  if (typeof document === "undefined") return;
  n = n || 90;
  const layer = document.createElement("div");
  layer.className = "tsh-confetti";
  for (let i = 0; i < n; i++) {
    const p = document.createElement("i");
    const size = 6 + Math.random() * 7;
    p.style.left = Math.random() * 100 + "vw";
    p.style.width = size + "px";
    p.style.height = size * (0.4 + Math.random()) + "px";
    p.style.background = COLORS[i % COLORS.length];
    p.style.animationDuration = 1.8 + Math.random() * 1.6 + "s";
    p.style.animationDelay = Math.random() * 0.4 + "s";
    p.style.setProperty("--drift", (Math.random() * 200 - 100).toFixed(0) + "px");
    p.style.setProperty("--spin", (Math.random() * 1080 - 540).toFixed(0) + "deg");
    if (Math.random() < 0.35) p.style.borderRadius = "50%";
    layer.appendChild(p);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 4000);
}

export function floatText(anchor, text, cls) {
  if (!anchor || !anchor.getBoundingClientRect) return;
  const r = anchor.getBoundingClientRect();
  const s = document.createElement("span");
  s.className = "tsh-float " + (cls || "");
  s.textContent = text;
  s.style.left = r.left + r.width / 2 + "px";
  s.style.top = r.top + "px";
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 1300);
}

export function shake(elm) {
  if (!elm) return;
  elm.classList.remove("tsh-shake");
  void elm.offsetWidth;
  elm.classList.add("tsh-shake");
  setTimeout(() => elm.classList.remove("tsh-shake"), 500);
}

export function pop(elm) {
  if (!elm) return;
  elm.classList.remove("tsh-pop-anim");
  void elm.offsetWidth;
  elm.classList.add("tsh-pop-anim");
}

// Animasi angka naik
export function countUp(elm, to, ms, fmt) {
  if (!elm) return;
  const start = performance.now ? performance.now() : Date.now();
  const from = 0; ms = ms || 700; fmt = fmt || ((x) => String(Math.round(x)));
  const step = (t) => {
    const now = (performance.now ? performance.now() : Date.now());
    const k = Math.min(1, (now - start) / ms);
    const e = 1 - Math.pow(1 - k, 3);
    elm.textContent = fmt(from + (to - from) * e);
    if (k < 1 && elm.isConnected) requestAnimationFrame(step);
  };
  if (typeof requestAnimationFrame === "function") requestAnimationFrame(step); else elm.textContent = fmt(to);
}

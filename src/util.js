// Utilitas DOM & umum (tanpa innerHTML).
export function el(tag, opts, children) {
  const e = document.createElement(tag);
  if (typeof opts === "string") opts = { cls: opts };
  opts = opts || {};
  if (opts.cls) e.className = opts.cls;
  if (opts.text != null) e.textContent = String(opts.text);
  if (opts.attr) for (const k in opts.attr) if (opts.attr[k] != null) e.setAttribute(k, opts.attr[k]);
  if (opts.style) Object.assign(e.style, opts.style);
  if (opts.on) for (const k in opts.on) e.addEventListener(k, opts.on[k]);
  if (opts.title) e.title = opts.title;
  if (children != null) append(e, children);
  return e;
}

export function append(parent, children) {
  for (const c of [].concat(children)) {
    if (c == null || c === false) continue;
    parent.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return parent;
}

const SVGNS = "http://www.w3.org/2000/svg";
export function svg(tag, attrs, children) {
  const e = document.createElementNS(SVGNS, tag);
  if (attrs) for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
  if (children) for (const c of [].concat(children)) if (c) e.append(c instanceof Node ? c : document.createTextNode(String(c)));
  return e;
}

export function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }

export function btn(text, onClick, cls, icon) {
  const b = el("button", { cls: "tsh-btn " + (cls || ""), on: { click: onClick } });
  if (icon) b.append(iconEl(icon));
  if (text) b.append(el("span", { text }));
  return b;
}

// Ikon kecil buatan sendiri (SVG) agar tidak bergantung pada setIcon.
const ICONS = {
  play: "M8 5v14l11-7z",
  stop: "M6 6h12v12H6z",
  mic: "M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11z",
  back: "M15 18l-6-6 6-6",
  flame: "M12 2s4 4 4 8a4 4 0 0 1-8 0c0-1.5.5-2.5.5-2.5S6 9 6 13a6 6 0 0 0 12 0c0-6-6-11-6-11z",
  star: "M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z",
  check: "M5 12l5 5L20 7",
  x: "M6 6l12 12M18 6L6 18",
  clock: "M12 7v5l3 3M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",
  headphones: "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z",
  book: "M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-5a3 3 0 0 0-3 3",
  pen: "M4 20l4-1 11-11-3-3L5 16zM14 6l3 3",
  speech: "M4 5h16v10H8l-4 4z",
  puzzle: "M10 4h4v3a2 2 0 1 0 4 0V4h2v6h-3a2 2 0 1 0 0 4h3v6h-6v-3a2 2 0 1 0-4 0v3H4V4z",
  cards: "M7 4h11a1 1 0 0 1 1 1v13M4 7h11a1 1 0 0 1 1 1v12H5a1 1 0 0 1-1-1z",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  trophy: "M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a4 4 0 0 0 4 4M16 6h4a4 4 0 0 1-4 4M12 13v4M8 20h8",
  target: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 4a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
  alert: "M12 3l10 18H2zM12 10v4M12 17v1",
  gear: "M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4",
  repeat: "M4 12a8 8 0 0 1 14-5l2-2v6h-6l2.5-2.5A6 6 0 0 0 6 12zM20 12a8 8 0 0 1-14 5l-2 2v-6h6l-2.5 2.5A6 6 0 0 0 18 12z",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  save: "M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6",
  shuffle: "M4 7h3l10 10h3M4 17h3l3-3M14 10l3-3h3M18 4l2 3-2 3M18 14l2 3-2 3",
  list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
  heart: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
  map: "M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11zm0-13a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  cap: "M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6",
  home: "M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10",
  shelf: "M4 4v16M9 4v16M14 6l4 14M3 20h18",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
};
export function iconEl(name, size) {
  const s = svg("svg", { viewBox: "0 0 24 24", width: size || 16, height: size || 16, class: "tsh-icon", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" });
  const d = ICONS[name] || ICONS.star;
  const filled = name === "play" || name === "stop";
  s.append(svg("path", { d, fill: filled ? "currentColor" : "none" }));
  return s;
}

export function shuffle(arr, rnd) {
  const a = arr.slice();
  const r = rnd || Math.random;
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function seeded(seed) {
  let s = seed >>> 0 || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

export function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(36);
}

export function pad2(n) { return (n < 10 ? "0" : "") + n; }
export function dayKey(d) { d = d ? new Date(d) : new Date(); return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
export function parseDay(k) { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); }
export function addDays(k, n) { const d = parseDay(k); d.setDate(d.getDate() + n); return dayKey(d); }
export function daysBetween(a, b) { return Math.round((parseDay(b) - parseDay(a)) / 86400000); }
export function weekKey(k) { const d = parseDay(k); const day = (d.getDay() + 6) % 7; d.setDate(d.getDate() - day); return dayKey(d); }

export function fmtClock(sec) { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ":" + pad2(sec % 60); }
export function fmtInterval(ms) {
  const m = ms / 60000;
  if (m < 60) return Math.max(1, Math.round(m)) + "m";
  const h = m / 60;
  if (h < 24) return Math.round(h) + "j";
  const d = h / 24;
  if (d < 30) return Math.round(d) + "hr";
  if (d < 365) return (d / 30).toFixed(d < 60 ? 1 : 0).replace(".0", "") + "bln";
  return (d / 365).toFixed(1).replace(".0", "") + "th";
}
export function pct(x) { return Math.round((x || 0) * 100) + "%"; }
export function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
export function mean(a) { return a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0; }

export function normWord(s) { return (s || "").toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' -]/g, "").replace(/\s+/g, " ").trim(); }
export function levenshtein(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}

// Bandingkan kalimat per kata: hasil [{w, ok}] untuk tampilan dikte
export function diffWords(target, typed) {
  const t = normWord(target).split(" ").filter(Boolean);
  const u = normWord(typed).split(" ").filter(Boolean);
  // LCS sederhana
  const dp = Array.from({ length: t.length + 1 }, () => new Array(u.length + 1).fill(0));
  for (let i = t.length - 1; i >= 0; i--) for (let j = u.length - 1; j >= 0; j--)
    dp[i][j] = t[i] === u[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const res = []; let i = 0, j = 0;
  while (i < t.length) {
    if (j < u.length && t[i] === u[j]) { res.push({ w: t[i], ok: true }); i++; j++; }
    else if (j < u.length && dp[i][j + 1] >= dp[i + 1][j]) j++;
    else { res.push({ w: t[i], ok: false }); i++; }
  }
  const correct = res.filter((r) => r.ok).length;
  return { words: res, score: t.length ? correct / t.length : 0 };
}

export function countWords(s) { return (s || "").trim().split(/\s+/).filter(Boolean).length; }

// Pencocokan jawaban isian IELTS: abaikan kapital, tanda baca, artikel di depan, simbol mata uang.
export function gapNorm(s) {
  let x = String(s || "").toLowerCase().replace(/[’`]/g, "'").replace(/[£$€]/g, "").replace(/(\d),(\d)/g, "$1$2").replace(/(\d):(\d)/g, "$1.$2");
  x = x.replace(/-/g, " ").replace(/[^a-z0-9. ']/g, " ").replace(/\.(?!\d)/g, " ").replace(/\s+/g, " ").trim();
  x = x.replace(/^(the|a|an) /, "");
  return x;
}
export function gapSame(given, answer) { return gapNorm(given) === gapNorm(answer) && gapNorm(given) !== ""; }

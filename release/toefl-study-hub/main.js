var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.js
var main_exports = {};
__export(main_exports, {
  default: () => ToeflStudyHub
});
module.exports = __toCommonJS(main_exports);
var import_obsidian3 = require("obsidian");

// src/util.js
function el(tag, opts, children) {
  const e = document.createElement(tag);
  if (typeof opts === "string") opts = { cls: opts };
  opts = opts || {};
  if (opts.cls) e.className = opts.cls;
  if (opts.text != null) e.textContent = String(opts.text);
  if (opts.attr) {
    for (const k in opts.attr) if (opts.attr[k] != null) e.setAttribute(k, opts.attr[k]);
  }
  if (opts.style) Object.assign(e.style, opts.style);
  if (opts.on) for (const k in opts.on) e.addEventListener(k, opts.on[k]);
  if (opts.title) e.title = opts.title;
  if (children != null) append(e, children);
  return e;
}
function append(parent, children) {
  for (const c of [].concat(children)) {
    if (c == null || c === false) continue;
    parent.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return parent;
}
var SVGNS = "http://www.w3.org/2000/svg";
function svg(tag, attrs, children) {
  const e = document.createElementNS(SVGNS, tag);
  if (attrs) {
    for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
  }
  if (children) {
    for (const c of [].concat(children)) if (c) e.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return e;
}
function clear(node) {
  while (node.firstChild) node.removeChild(node.firstChild);
}
function btn(text, onClick, cls, icon) {
  const b = el("button", { cls: "tsh-btn " + (cls || ""), on: { click: onClick } });
  if (icon) b.append(iconEl(icon));
  if (text) b.append(el("span", { text }));
  return b;
}
var ICONS = {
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
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"
};
function iconEl(name, size) {
  const s = svg("svg", { viewBox: "0 0 24 24", width: size || 16, height: size || 16, class: "tsh-icon", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" });
  const d = ICONS[name] || ICONS.star;
  const filled = name === "play" || name === "stop";
  s.append(svg("path", { d, fill: filled ? "currentColor" : "none" }));
  return s;
}
function shuffle(arr, rnd) {
  const a = arr.slice();
  const r = rnd || Math.random;
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function seeded(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s = s * 1664525 + 1013904223 >>> 0;
    return s / 4294967296;
  };
}
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}
function pad2(n) {
  return (n < 10 ? "0" : "") + n;
}
function dayKey(d) {
  d = d ? new Date(d) : /* @__PURE__ */ new Date();
  return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
}
function parseDay(k) {
  const [y, m, d] = k.split("-").map(Number);
  return new Date(y, m - 1, d);
}
function addDays(k, n) {
  const d = parseDay(k);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}
function daysBetween(a, b) {
  return Math.round((parseDay(b) - parseDay(a)) / 864e5);
}
function weekKey(k) {
  const d = parseDay(k);
  const day = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - day);
  return dayKey(d);
}
function fmtClock(sec) {
  sec = Math.max(0, Math.round(sec));
  return Math.floor(sec / 60) + ":" + pad2(sec % 60);
}
function fmtInterval(ms) {
  const m = ms / 6e4;
  if (m < 60) return Math.max(1, Math.round(m)) + "m";
  const h = m / 60;
  if (h < 24) return Math.round(h) + "j";
  const d = h / 24;
  if (d < 30) return Math.round(d) + "hr";
  if (d < 365) return (d / 30).toFixed(d < 60 ? 1 : 0).replace(".0", "") + "bln";
  return (d / 365).toFixed(1).replace(".0", "") + "th";
}
function pct(x) {
  return Math.round((x || 0) * 100) + "%";
}
function mean(a) {
  return a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0;
}
function normWord(s) {
  return (s || "").toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' -]/g, "").replace(/\s+/g, " ").trim();
}
function levenshtein(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
function diffWords(target, typed) {
  const t = normWord(target).split(" ").filter(Boolean);
  const u = normWord(typed).split(" ").filter(Boolean);
  const dp = Array.from({ length: t.length + 1 }, () => new Array(u.length + 1).fill(0));
  for (let i2 = t.length - 1; i2 >= 0; i2--) for (let j2 = u.length - 1; j2 >= 0; j2--)
    dp[i2][j2] = t[i2] === u[j2] ? dp[i2 + 1][j2 + 1] + 1 : Math.max(dp[i2 + 1][j2], dp[i2][j2 + 1]);
  const res = [];
  let i = 0, j = 0;
  while (i < t.length) {
    if (j < u.length && t[i] === u[j]) {
      res.push({ w: t[i], ok: true });
      i++;
      j++;
    } else if (j < u.length && dp[i][j + 1] >= dp[i + 1][j]) j++;
    else {
      res.push({ w: t[i], ok: false });
      i++;
    }
  }
  const correct = res.filter((r) => r.ok).length;
  return { words: res, score: t.length ? correct / t.length : 0 };
}
function countWords(s) {
  return (s || "").trim().split(/\s+/).filter(Boolean).length;
}
function gapNorm(s) {
  let x = String(s || "").toLowerCase().replace(/[’`]/g, "'").replace(/[£$€]/g, "").replace(/(\d),(\d)/g, "$1$2").replace(/(\d):(\d)/g, "$1.$2");
  x = x.replace(/-/g, " ").replace(/[^a-z0-9. ']/g, " ").replace(/\.(?!\d)/g, " ").replace(/\s+/g, " ").trim();
  x = x.replace(/^(the|a|an) /, "");
  return x;
}
function gapSame(given, answer) {
  return gapNorm(given) === gapNorm(answer) && gapNorm(given) !== "";
}

// src/scoring.js
var ITP_TABLE = {
  L: { items: 50, pts: [[0, 31], [8, 32], [12, 37], [16, 41], [20, 45], [25, 48], [30, 51], [35, 54], [40, 57], [45, 62], [48, 66], [50, 68]] },
  S: { items: 40, pts: [[0, 31], [9, 31], [12, 36], [16, 40], [20, 44], [24, 48], [28, 52], [32, 56], [35, 60], [38, 65], [40, 68]] },
  R: { items: 50, pts: [[0, 31], [12, 31], [16, 36], [20, 40], [25, 44], [30, 48], [35, 52], [40, 55], [44, 59], [47, 63], [50, 67]] }
};
function interp(pts, x) {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    if (x <= pts[i][0]) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
    }
  }
  return pts[pts.length - 1][1];
}
function itpSection(sec, accuracy) {
  const t = ITP_TABLE[sec];
  return Math.round(interp(t.pts, accuracy * t.items));
}
function itpTotal(L, S, R) {
  return Math.round((L + S + R) * 10 / 3);
}
function itpCefr(total) {
  if (total >= 627) return "C1";
  if (total >= 543) return "B2";
  if (total >= 460) return "B1";
  if (total >= 337) return "A2";
  return "A1";
}
function bandFromAccuracy(p) {
  const steps = [[0.95, 6], [0.9, 5.5], [0.82, 5], [0.74, 4.5], [0.65, 4], [0.55, 3.5], [0.45, 3], [0.35, 2.5], [0.25, 2], [0.15, 1.5]];
  for (const [th, b] of steps) if (p >= th) return b;
  return 1;
}
function roundHalf(x) {
  return Math.round(x * 2) / 2;
}
function bandCefr(b) {
  if (b >= 6) return "C2";
  if (b >= 5) return "C1";
  if (b >= 4) return "B2";
  if (b >= 3) return "B1";
  if (b >= 2) return "A2";
  return "A1";
}
var IELTS_L = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1]];
var IELTS_R = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1]];
function ieltsBandLR(sec, accuracy) {
  const raw = Math.round(Math.max(0, Math.min(1, accuracy)) * 40);
  for (const [th, b] of sec === "R" ? IELTS_R : IELTS_L) if (raw >= th) return b;
  return 0;
}
function ieltsBandWS(acc) {
  return Math.max(1, Math.min(9, roundHalf(acc * 9)));
}
function ieltsOverall(bands) {
  return roundHalf(mean(bands));
}
function ieltsCefr(b) {
  if (b >= 8.5) return "C2";
  if (b >= 7) return "C1";
  if (b >= 5.5) return "B2";
  if (b >= 4) return "B1";
  return "A2";
}
var IELTS_TYPES = { listening: ["ieltsL"], reading: ["ieltsR"], writing: ["ieltsW1", "ieltsW2"], speaking: ["ieltsS1", "ieltsS2", "ieltsS3"] };
var ITP_TYPES = { L: ["itpA", "itpB", "itpC"], S: ["structure", "errorid"], R: ["reading"] };
var IBT_SKILLS = ["reading", "listening", "writing", "speaking"];
function estimateAll(attempts, minPerSection) {
  const min = minPerSection || 10;
  const recent = (filter, n) => attempts.filter(filter).slice(-n);
  const itp = {};
  let itpOk = true;
  for (const sec of ["L", "S", "R"]) {
    const xs = recent((a) => ITP_TYPES[sec].includes(a.y), 80);
    const acc = mean(xs.map((a) => a.c));
    itp[sec] = { n: xs.length, acc, scaled: xs.length ? itpSection(sec, acc) : null };
    if (xs.length < min) itpOk = false;
  }
  itp.total = itpOk ? itpTotal(itp.L.scaled, itp.S.scaled, itp.R.scaled) : null;
  itp.partial = itp.L.scaled && itp.S.scaled && itp.R.scaled ? itpTotal(itp.L.scaled, itp.S.scaled, itp.R.scaled) : null;
  itp.cefr = itp.total ? itpCefr(itp.total) : null;
  itp.ready = itpOk;
  const ibt = {};
  let ibtOk = true;
  const bands = [];
  for (const sk of IBT_SKILLS) {
    const xs = recent((a) => a.k === sk && !String(a.y).startsWith("ielts"), 60);
    const acc = mean(xs.map((a) => a.c));
    const band = xs.length ? bandFromAccuracy(acc) : null;
    ibt[sk] = { n: xs.length, acc, band };
    if (xs.length < (sk === "writing" || sk === "speaking" ? 3 : min)) ibtOk = false;
    if (band) bands.push(band);
  }
  ibt.total = ibtOk ? roundHalf(mean(bands)) : null;
  ibt.partial = bands.length ? roundHalf(mean(bands)) : null;
  ibt.cefr = ibt.total ? bandCefr(ibt.total) : null;
  ibt.ready = ibtOk;
  const ielts = {};
  let ieltsOk = true;
  const ib = [];
  for (const sk of IBT_SKILLS) {
    const xs = recent((a) => IELTS_TYPES[sk].includes(a.y), sk === "listening" || sk === "reading" ? 80 : 20);
    const acc = mean(xs.map((a) => a.c));
    const band = xs.length ? sk === "listening" ? ieltsBandLR("L", acc) : sk === "reading" ? ieltsBandLR("R", acc) : ieltsBandWS(acc) : null;
    ielts[sk] = { n: xs.length, acc, band };
    if (xs.length < (sk === "writing" || sk === "speaking" ? 2 : min)) ieltsOk = false;
    if (band) ib.push(band);
  }
  ielts.overall = ieltsOk ? ieltsOverall(ib) : null;
  ielts.partial = ib.length ? ieltsOverall(ib) : null;
  ielts.cefr = ielts.overall ? ieltsCefr(ielts.overall) : null;
  ielts.ready = ieltsOk;
  return { itp, ibt, ielts };
}

// src/fsrs.js
var W = [0.4072, 1.1829, 3.1262, 15.4722, 7.2102, 0.5316, 1.0651, 0.0234, 1.616, 0.1544, 1.0824, 1.9813, 0.0953, 0.2975, 2.2042, 0.2407, 2.9466, 0.5034, 0.6567];
var DECAY = -0.5;
var FACTOR = 19 / 81;
var MIN = 6e4;
var DAY = 864e5;
var newCard = () => ({ due: 0, s: 0, d: 0, reps: 0, lapses: 0, state: 0, last: 0 });
var clampD = (d) => Math.min(10, Math.max(1, d));
var initS = (g) => Math.max(0.1, W[g - 1]);
var initD = (g) => clampD(W[4] - (g - 3) * W[5]);
var nextD = (d, g) => clampD(W[7] * initD(3) + (1 - W[7]) * (d - W[6] * (g - 3)));
function retrievability(elapsedDays, s) {
  if (s <= 0) return 0;
  return Math.pow(1 + FACTOR * elapsedDays / s, DECAY);
}
function interval(s, retention) {
  const iv = s / FACTOR * (Math.pow(retention, 1 / DECAY) - 1);
  return Math.min(36500, Math.max(1, Math.round(iv)));
}
function recallS(d, s, r, g) {
  const hard = g === 2 ? W[15] : 1;
  const easy = g === 4 ? W[16] : 1;
  return s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp((1 - r) * W[10]) - 1) * hard * easy);
}
function forgetS(d, s, r) {
  return Math.min(s, W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp((1 - r) * W[14]));
}
function schedule(card, g, now, retention) {
  retention = retention || 0.9;
  const c = Object.assign({}, card || newCard());
  const prevState = c.state;
  if (c.state === 0) {
    c.s = initS(g);
    c.d = initD(g);
    c.reps = 1;
    if (g === 1) {
      c.state = 1;
      c.due = now + 1 * MIN;
    } else if (g === 2) {
      c.state = 1;
      c.due = now + 6 * MIN;
    } else if (g === 3) {
      c.state = 1;
      c.due = now + 10 * MIN;
    } else {
      c.state = 2;
      c.due = now + interval(c.s, retention) * DAY;
    }
  } else if (c.state === 1 || c.state === 3) {
    c.d = nextD(c.d, g);
    c.reps++;
    if (g === 1) c.due = now + 1 * MIN;
    else if (g === 2) c.due = now + 6 * MIN;
    else {
      if (g === 4) c.s = Math.max(c.s, initS(4) * (c.state === 3 ? 0.5 : 1));
      c.state = 2;
      const iv = interval(c.s, retention);
      c.due = now + (g === 4 ? Math.max(iv, 2) : iv) * DAY;
    }
  } else {
    const elapsed = Math.max(0, (now - c.last) / DAY);
    const r = retrievability(elapsed, c.s);
    c.d = nextD(c.d, g);
    c.reps++;
    if (g === 1) {
      c.s = forgetS(c.d, c.s, r);
      c.lapses++;
      c.state = 3;
      c.due = now + 10 * MIN;
    } else {
      c.s = recallS(c.d, c.s, r, g);
      let iv = interval(c.s, retention);
      c.due = now + iv * DAY;
    }
  }
  c.last = now;
  return { card: c, prevState };
}
function previewIntervals(card, now, retention) {
  const out = {};
  for (const g of [1, 2, 3, 4]) out[g] = schedule(card, g, now, retention).card.due - now;
  if (out[3] < out[2]) out[3] = out[2];
  if (out[4] < out[3]) out[4] = out[3];
  return out;
}
function cardMaturity(c) {
  if (!c || c.state === 0) return "new";
  if (c.state === 1 || c.state === 3) return "learning";
  return c.s >= 21 ? "mature" : "young";
}

// src/store.js
var DEFAULT_SETTINGS = {
  format: "itp",
  targetItp: 550,
  targetIbt: 4.5,
  targetIelts: 6.5,
  myScores: {},
  ui: "medpro",
  testDate: "",
  minutesPerDay: 30,
  accent: "en-US",
  voice: "",
  rate: 0.95,
  autoPlay: true,
  newPerDay: 20,
  retention: 0.9,
  dailyXp: 100,
  cardTag: "toefl-cards",
  contentFolder: "TOEFL",
  recFolder: "TOEFL/Rekaman",
  saveRecordings: false,
  examPlays: 1,
  gamification: true,
  sounds: true,
  reverseCards: false
};
var DEFAULT_DATA = () => ({
  version: 1,
  settings: Object.assign({}, DEFAULT_SETTINGS),
  cards: {},
  attempts: [],
  reviews: [],
  daily: {},
  xp: 0,
  badges: {},
  errors: {},
  seen: {},
  snaps: {},
  mocks: [],
  claimed: {},
  newDone: {},
  writings: [],
  freezeUsed: {},
  best: {}
});
var BADGES = [
  { id: "first-review", name: "Langkah Pertama", desc: "Selesaikan ulasan flashcard pertama", icon: "cards", test: (s) => s.data.reviews.length >= 1 },
  { id: "reviews-100", name: "Rajin Mengulang", desc: "100 ulasan flashcard", icon: "repeat", test: (s) => s.data.reviews.length >= 100 },
  { id: "reviews-1000", name: "Mesin Hafalan", desc: "1.000 ulasan flashcard", icon: "bolt", test: (s) => s.data.reviews.length >= 1e3 },
  { id: "mature-50", name: "Kosakata Matang", desc: "50 kartu berstatus matang (interval \u2265 21 hari)", icon: "star", test: (s) => s.countMaturity().mature >= 50 },
  { id: "mature-200", name: "Kamus Berjalan", desc: "200 kartu matang", icon: "book", test: (s) => s.countMaturity().mature >= 200 },
  { id: "streak-3", name: "Mulai Konsisten", desc: "Streak 3 hari", icon: "flame", test: (s) => s.streak().count >= 3 },
  { id: "streak-7", name: "Seminggu Penuh", desc: "Streak 7 hari", icon: "flame", test: (s) => s.streak().count >= 7 },
  { id: "streak-30", name: "Sebulan Tanpa Putus", desc: "Streak 30 hari", icon: "trophy", test: (s) => s.streak().count >= 30 },
  { id: "first-mock", name: "Gladi Resik", desc: "Selesaikan mock test pertama", icon: "clock", test: (s) => s.data.mocks.length >= 1 },
  { id: "mock-5", name: "Tahan Banting", desc: "Selesaikan 5 mock test", icon: "trophy", test: (s) => s.data.mocks.length >= 5 },
  { id: "listen-100", name: "Telinga Tajam", desc: "100 soal listening benar", icon: "headphones", test: (s) => s.countCorrect("listening") >= 100 },
  { id: "structure-100", name: "Ahli Grammar", desc: "100 soal structure benar", icon: "puzzle", test: (s) => s.countCorrect("structure") >= 100 },
  { id: "reading-100", name: "Pembaca Cepat", desc: "100 soal reading benar", icon: "book", test: (s) => s.countCorrect("reading") >= 100 },
  { id: "tense-100", name: "Penguasa Tense", desc: "100 soal tense benar", icon: "clock", test: (s) => s.countCorrect("tense") >= 100 },
  { id: "game-5", name: "Gamer Pintar", desc: "Cetak rekor di 5 game berbeda", icon: "bolt", test: (s) => Object.keys(s.data.best || {}).length >= 5 },
  { id: "speak-10", name: "Berani Bicara", desc: "10 tugas speaking", icon: "mic", test: (s) => s.data.attempts.filter((a) => a.k === "speaking").length >= 10 },
  { id: "write-5", name: "Penulis Muda", desc: "5 tugas writing (email/diskusi)", icon: "pen", test: (s) => s.data.attempts.filter((a) => a.y === "email" || a.y === "disc").length >= 5 },
  { id: "perfect", name: "Sempurna!", desc: "Sesi latihan \u2265 10 soal dengan nilai 100%", icon: "check", test: (s, x) => x && x.perfect },
  { id: "itp-500", name: "Tembus 500", desc: "Estimasi ITP \u2265 500", icon: "target", test: (s) => (s.estimates().itp.total || 0) >= 500 },
  { id: "itp-550", name: "Siap Beasiswa", desc: "Estimasi ITP \u2265 550", icon: "trophy", test: (s) => (s.estimates().itp.total || 0) >= 550 },
  { id: "ibt-4", name: "Band 4", desc: "Estimasi iBT \u2265 4.0 (B2)", icon: "target", test: (s) => (s.estimates().ibt.total || 0) >= 4 },
  { id: "ibt-5", name: "Band 5", desc: "Estimasi iBT \u2265 5.0 (C1)", icon: "trophy", test: (s) => (s.estimates().ibt.total || 0) >= 5 },
  { id: "ielts-65", name: "Siap LPDP LN", desc: "Estimasi IELTS overall \u2265 6.5", icon: "target", test: (s) => (s.estimates().ielts.overall || 0) >= 6.5 },
  { id: "ielts-7", name: "Band 7 IELTS", desc: "Estimasi IELTS overall \u2265 7.0 (syarat banyak S3 & MPH top)", icon: "trophy", test: (s) => (s.estimates().ielts.overall || 0) >= 7 },
  { id: "vocab-200", name: "Pemburu Kata", desc: "200 soal latihan kosakata benar", icon: "cards", test: (s) => s.countCorrect("vocab") >= 200 },
  { id: "challenge-7", name: "Penakluk Tantangan", desc: "Selesaikan 7 tantangan harian", icon: "bolt", test: (s) => Object.keys(s.data.claimed).length >= 7 }
];
var today = () => dayKey();
var att = (s, f) => s.todayAttempts().filter(f);
var CHALLENGES = [
  { id: "rev30", text: "Ulas 30 flashcard", target: 30, prog: (s) => s.day().rev || 0 },
  { id: "struct10", text: "Jawab benar 10 soal Structure/Written Expression", target: 10, prog: (s) => att(s, (a) => a.k === "structure" && a.c >= 1).length },
  { id: "listen10", text: "Kerjakan 10 soal Listening", target: 10, prog: (s) => att(s, (a) => a.k === "listening").length },
  { id: "read1", text: "Selesaikan 8 soal Reading", target: 8, prog: (s) => att(s, (a) => a.k === "reading").length },
  { id: "dict5", text: "5 dikte tanpa salah", target: 5, prog: (s) => att(s, (a) => a.y === "dict" && a.c >= 1).length },
  { id: "speak3", text: "Selesaikan 3 tugas Speaking", target: 3, prog: (s) => att(s, (a) => a.k === "speaking").length },
  { id: "write1", text: "Tulis 1 email atau diskusi akademik", target: 1, prog: (s) => att(s, (a) => a.y === "email" || a.y === "disc").length },
  { id: "new10", text: "Pelajari 10 kartu baru", target: 10, prog: (s) => s.data.newDone[today()] || 0 },
  { id: "bas8", text: "Susun 8 kalimat (Build a Sentence) dengan benar", target: 8, prog: (s) => att(s, (a) => a.y === "bas" && a.c >= 1).length },
  { id: "xp150", text: "Kumpulkan 150 XP hari ini", target: 150, prog: (s) => s.day().xp || 0 }
];
var Store = class {
  constructor(plugin) {
    this.plugin = plugin;
    this.data = DEFAULT_DATA();
    this.saveTimer = null;
    this.listeners = /* @__PURE__ */ new Set();
    this._est = null;
  }
  async load() {
    const raw = await this.plugin.loadData() || {};
    const d = DEFAULT_DATA();
    for (const k in raw) d[k] = raw[k];
    d.settings = Object.assign({}, DEFAULT_SETTINGS, raw.settings || {});
    this.data = d;
  }
  get settings() {
    return this.data.settings;
  }
  save() {
    this._est = null;
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.flush(), 800);
    this.listeners.forEach((f) => {
      try {
        f();
      } catch (e) {
        console.error(e);
      }
    });
  }
  async flush() {
    clearTimeout(this.saveTimer);
    await this.plugin.saveData(this.data);
  }
  onChange(f) {
    this.listeners.add(f);
    return () => this.listeners.delete(f);
  }
  day(k) {
    k = k || today();
    if (!this.data.daily[k]) this.data.daily[k] = { xp: 0, rev: 0, att: 0, cor: 0, ms: 0 };
    return this.data.daily[k];
  }
  todayAttempts() {
    const start = /* @__PURE__ */ new Date();
    start.setHours(0, 0, 0, 0);
    const t0 = start.getTime();
    const out = [];
    for (let i = this.data.attempts.length - 1; i >= 0; i--) {
      const a = this.data.attempts[i];
      if (a.t < t0) break;
      out.push(a);
    }
    return out;
  }
  addXP(n) {
    if (!n) return;
    this.data.xp += n;
    this.day().xp += n;
  }
  // a: {k: skill, y: type, c: 0..1, ms, m: 'p'|'x', q: id, topic}
  logAttempt(a) {
    const rec = { t: Date.now(), k: a.k, y: a.y, c: Math.max(0, Math.min(1, a.c)), ms: Math.round(a.ms || 0), m: a.m || "p", q: a.q || "" };
    if (a.topic) rec.tp = a.topic;
    this.data.attempts.push(rec);
    if (this.data.attempts.length > 8e3) this.data.attempts.splice(0, this.data.attempts.length - 8e3);
    const d = this.day();
    d.att++;
    d.cor += rec.c;
    d.ms += rec.ms;
    if (rec.q) {
      this.data.seen[rec.q] = (this.data.seen[rec.q] || 0) + 1;
      const e = this.data.errors[rec.q];
      if (rec.c < 0.6) {
        this.data.errors[rec.q] = { t: rec.t, n: (e ? e.n : 0) + 1, ok: 0, y: rec.y, k: rec.k, tp: rec.tp || e && e.tp || "" };
      } else if (e) {
        e.ok = (e.ok || 0) + 1;
        if (e.ok >= 2) delete this.data.errors[rec.q];
      }
    }
    this.addXP(rec.c >= 0.99 ? 10 : rec.c > 0 ? Math.max(3, Math.round(10 * rec.c)) : 2);
    this._est = null;
    this.snapshot();
    this.save();
    return rec;
  }
  logReview(id, g, prevState) {
    this.data.reviews.push([Date.now(), g, prevState]);
    if (this.data.reviews.length > 3e4) this.data.reviews.splice(0, this.data.reviews.length - 3e4);
    this.day().rev++;
    if (prevState === 0) this.data.newDone[today()] = (this.data.newDone[today()] || 0) + 1;
    this.addXP(g >= 3 ? 3 : 2);
    this.save();
  }
  newLeftToday() {
    return Math.max(0, this.settings.newPerDay - (this.data.newDone[today()] || 0));
  }
  estimates() {
    if (!this._est) this._est = estimateAll(this.data.attempts);
    return this._est;
  }
  snapshot() {
    const e = this.estimates();
    this.data.snaps[today()] = { itp: e.itp.total || e.itp.partial || null, ibt: e.ibt.total || e.ibt.partial || null, ielts: e.ielts.overall || e.ielts.partial || null, itpReady: e.itp.ready, ibtReady: e.ibt.ready, ieltsReady: e.ielts.ready };
  }
  // Angka utama sesuai format yang dipilih (ITP / iBT / IELTS)
  headline() {
    const s = this.settings, e = this.estimates(), f = s.format;
    if (f === "ielts") return { fmt: f, name: "IELTS", label: "Band IELTS", val: e.ielts.overall || e.ielts.partial, ready: e.ielts.ready, target: s.targetIelts || 6.5, range: [1, 9], show: (x) => x.toFixed(1), cefr: e.ielts.cefr };
    if (f === "ibt") return { fmt: f, name: "iBT", label: "Band iBT", val: e.ibt.total || e.ibt.partial, ready: e.ibt.ready, target: s.targetIbt, range: [1, 6], show: (x) => x.toFixed(1), cefr: e.ibt.cefr };
    return { fmt: "itp", name: "ITP", label: "Estimasi ITP", val: e.itp.total || e.itp.partial, ready: e.itp.ready, target: s.targetItp, range: [310, 677], show: (x) => String(Math.round(x)), cefr: e.itp.cefr };
  }
  streak() {
    const goal = this.settings.dailyXp || 100;
    const met = (k2) => this.data.daily[k2] && this.data.daily[k2].xp >= goal;
    let k = today();
    const todayMet = met(k);
    if (!todayMet) k = addDays(k, -1);
    let count = 0;
    const usedWeeks = /* @__PURE__ */ new Set();
    for (let i = 0; i < 3650; i++) {
      if (met(k)) {
        count++;
        k = addDays(k, -1);
        continue;
      }
      const wk = weekKey(k);
      const prev = addDays(k, -1);
      if (count > 0 && !usedWeeks.has(wk) && met(prev)) {
        usedWeeks.add(wk);
        k = prev;
        continue;
      }
      break;
    }
    return { count, todayMet, freezesUsed: usedWeeks.size };
  }
  level() {
    const xp = this.data.xp;
    const L = Math.floor((1 + Math.sqrt(1 + 8 * xp / 100)) / 2);
    const cum = (n) => 50 * n * (n - 1);
    return { level: L, xp, cur: xp - cum(L), need: cum(L + 1) - cum(L) };
  }
  countMaturity(ids) {
    const r = { new: 0, learning: 0, young: 0, mature: 0 };
    const cards = this.data.cards;
    const keys = ids || Object.keys(cards);
    for (const id of keys) r[cardMaturity(cards[id])]++;
    return r;
  }
  countCorrect(skill) {
    let n = 0;
    for (const a of this.data.attempts) if (a.k === skill && a.c >= 1) n++;
    return n;
  }
  challenge() {
    const k = today();
    const ch = CHALLENGES[parseInt(hash(k), 36) % CHALLENGES.length];
    const cur = Math.min(ch.target, ch.prog(this));
    return { ch, cur, done: cur >= ch.target, claimed: !!this.data.claimed[k] };
  }
  claimChallenge() {
    const c = this.challenge();
    if (c.done && !c.claimed) {
      this.data.claimed[dayKey()] = c.ch.id;
      this.addXP(50);
      this.save();
      return true;
    }
    return false;
  }
  checkBadges(extra) {
    if (!this.settings.gamification) return [];
    const unlocked = [];
    for (const b of BADGES) {
      if (this.data.badges[b.id]) continue;
      let ok = false;
      try {
        ok = !!b.test(this, extra);
      } catch (e) {
        ok = false;
      }
      if (ok) {
        this.data.badges[b.id] = Date.now();
        unlocked.push(b);
      }
    }
    if (unlocked.length) this.save();
    return unlocked;
  }
  retention30() {
    const t0 = Date.now() - 30 * 864e5;
    const rs = this.data.reviews.filter((r) => r[0] >= t0 && r[2] === 2);
    if (!rs.length) return null;
    return rs.filter((r) => r[1] >= 2).length / rs.length;
  }
  accuracyBy(keyFn, filter) {
    const m = {};
    for (const a of this.data.attempts) {
      if (filter && !filter(a)) continue;
      const k = keyFn(a);
      if (!k) continue;
      m[k] = m[k] || { n: 0, sum: 0, ms: 0 };
      m[k].n++;
      m[k].sum += a.c;
      m[k].ms += a.ms;
    }
    for (const k in m) {
      m[k].acc = m[k].sum / m[k].n;
      m[k].avgMs = m[k].ms / m[k].n;
    }
    return m;
  }
  skillAccuracy(skill) {
    const xs = this.data.attempts.filter((a) => a.k === skill).slice(-60);
    return { n: xs.length, acc: xs.length ? mean(xs.map((a) => a.c)) : null };
  }
  resetAll() {
    const s = this.data.settings;
    this.data = DEFAULT_DATA();
    this.data.settings = s;
    this.save();
  }
};

// src/content/vocab2.js
var VOCAB2_RAW = `
#Akademik Lanjutan
abstain|verb|menahan diri, abstain|Three members abstained from voting.|refrain, decline
accentuate|verb|menonjolkan|The lighting accentuates the details of the sculpture.|emphasize, highlight
acclaim|noun|pujian, sambutan|The novel received critical acclaim.|praise, applause
adhere|verb|menaati; melekat|All participants must adhere to the rules.|follow, obey
adjacent to|phrase|bersebelahan dengan|The parking lot is adjacent to the stadium.|next to, beside
advent|noun|kedatangan, kemunculan|The advent of the internet changed communication.|arrival, emergence
adverse|adj|merugikan, buruk|The drug has few adverse effects.|harmful, negative
aggravate|verb|memperburuk|Stress can aggravate health problems.|worsen, intensify
albeit|conj|meskipun|The plan worked, albeit slowly.|although, though
alleviate|verb|meringankan|The medicine alleviated her pain.|relieve, ease
amass|verb|mengumpulkan (dalam jumlah besar)|He amassed a large collection of stamps.|accumulate, gather
ample|adj|lebih dari cukup|There is ample evidence for the theory.|plenty, abundant
amplify|verb|memperkuat|Speakers amplify the sound.|increase, magnify
anomaly|noun|anomali, penyimpangan|The scientists could not explain the anomaly.|irregularity, oddity
apex|noun|puncak|The empire reached its apex in the 2nd century.|peak, summit
appraise|verb|menilai, menaksir|An expert appraised the painting.|evaluate, assess
apprehensive|adj|khawatir, cemas|She was apprehensive about the interview.|anxious, worried
arduous|adj|sulit, berat|The climb was long and arduous.|difficult, strenuous
articulate|verb|mengungkapkan dengan jelas|He articulated his ideas clearly.|express, state
ascertain|verb|memastikan|Police tried to ascertain the cause of the fire.|determine, establish
assimilate|verb|menyerap; berasimilasi|Immigrants gradually assimilated into the new culture.|absorb, integrate
astute|adj|cerdik, jeli|She is an astute observer of politics.|shrewd, clever
attain|verb|mencapai|Few students attain a perfect score.|achieve, reach
augment|verb|menambah, memperbesar|He augmented his income with a second job.|increase, supplement
benign|adj|jinak, tidak berbahaya|The tumor was benign.|harmless, mild
bolster|verb|mendukung, memperkuat|The new data bolster the theory.|support, strengthen
brittle|adj|rapuh|Old bones become brittle.|fragile, breakable
candid|adj|jujur, terus terang|She gave a candid answer.|frank, honest
catalyst|noun|katalis, pemicu|The event was a catalyst for change.|stimulus, trigger
chronological|adj|kronologis|The events are listed in chronological order.|sequential, ordered
coincidence|noun|kebetulan|It was a coincidence that we met there.|chance, accident
commence|verb|memulai|The ceremony will commence at noon.|begin, start
commodity|noun|komoditas|Rubber was a valuable commodity.|product, goods
compelling|adj|meyakinkan, kuat|She presented a compelling argument.|convincing, persuasive
complacent|adj|puas diri, lengah|Success made the team complacent.|self-satisfied, careless
comprehend|verb|memahami|It is hard to comprehend the size of the universe.|understand, grasp
concede|verb|mengakui (kekalahan/kebenaran)|He conceded that he was wrong.|admit, acknowledge
concise|adj|ringkas|Write a concise summary.|brief, short
conspicuous|adj|mencolok|The bright sign was conspicuous.|noticeable, obvious
contemplate|verb|merenungkan|She contemplated studying abroad.|consider, ponder
conventional|adj|konvensional, lazim|Conventional methods were too slow.|traditional, standard
corroborate|verb|menguatkan (bukti)|Other witnesses corroborated his story.|confirm, support
credible|adj|dapat dipercaya|The source is credible.|believable, reliable
criterion|noun|kriteria|Cost is an important criterion.|standard, measure
culminate|verb|memuncak, berakhir dengan|The project culminated in a public exhibition.|end, climax
curtail|verb|membatasi, mengurangi|The government curtailed spending.|reduce, limit
dearth|noun|kekurangan|There is a dearth of qualified teachers.|shortage, lack
debris|noun|puing, serpihan|Debris from the storm covered the road.|rubble, wreckage
decipher|verb|menguraikan (kode/tulisan)|Scholars deciphered the ancient script.|decode, interpret
deem|verb|menganggap|The plan was deemed too risky.|consider, judge
deplete|verb|menghabiskan|The drought depleted water supplies.|exhaust, drain
detrimental|adj|merugikan|Smoking is detrimental to health.|harmful, damaging
deter|verb|mencegah, menghalangi|High fines deter illegal parking.|discourage, prevent
diligent|adj|rajin, tekun|She is a diligent student.|hardworking, careful
discern|verb|membedakan, mengenali|It was hard to discern the shape in the fog.|perceive, detect
disparate|adj|sangat berbeda|The book combines disparate ideas.|different, unlike
disperse|verb|menyebar, membubarkan|The crowd dispersed after the concert.|scatter, spread
dissipate|verb|menghilang, menghambur|The fog dissipated by noon.|vanish, disperse
divert|verb|mengalihkan|The river was diverted to irrigate farms.|redirect, turn
dormant|adj|tidak aktif, tidur|The volcano has been dormant for centuries.|inactive, sleeping
drastic|adj|drastis|The company took drastic measures.|extreme, severe
durable|adj|tahan lama|Plastic is light and durable.|long-lasting, sturdy
elicit|verb|memancing (reaksi/jawaban)|The question elicited a long discussion.|draw out, evoke
elusive|adj|sulit ditangkap/dipahami|The cause of the disease remains elusive.|evasive, hard to find
embody|verb|mewujudkan|The statue embodies freedom.|represent, symbolize
encompass|verb|meliputi|The course encompasses history and art.|include, cover
endeavor|noun|usaha keras|Space exploration is a costly endeavor.|attempt, effort
endorse|verb|mendukung secara resmi|The committee endorsed the proposal.|approve, support
enhance|verb|meningkatkan|Good lighting enhances the room.|improve, boost
entail|verb|mengakibatkan, melibatkan|The job entails a lot of travel.|involve, require
eradicate|verb|memberantas|The vaccine eradicated smallpox.|eliminate, wipe out
erratic|adj|tidak menentu|The weather has been erratic.|unpredictable, irregular
excavate|verb|menggali|Archaeologists excavated the ancient city.|dig, unearth
exemplify|verb|mencontohkan|This building exemplifies modern design.|illustrate, represent
exhaustive|adj|menyeluruh|The researchers did an exhaustive search.|thorough, complete
expedite|verb|mempercepat|We need to expedite the process.|speed up, hasten
explicit|adj|tegas, jelas|The instructions were explicit.|clear, direct
extant|adj|masih ada|Only two copies of the book are extant.|existing, surviving
fabricate|verb|membuat; memalsukan|The data were fabricated.|invent, falsify
feasible|adj|dapat dilaksanakan|Is the project feasible?|possible, practical
fervent|adj|bersemangat|He is a fervent supporter of the team.|passionate, eager
fluctuate|verb|naik turun|Temperatures fluctuate between seasons.|vary, change
foster|verb|mendorong, memupuk|Teachers should foster curiosity.|encourage, promote
fragile|adj|rapuh|The ecosystem is fragile.|delicate, weak
fragment|noun|pecahan|Archaeologists found fragments of pottery.|piece, part
frugal|adj|hemat|He lives a frugal life.|thrifty, economical
futile|adj|sia-sia|Their efforts were futile.|useless, vain
gauge|verb|mengukur, menilai|It is hard to gauge public opinion.|measure, estimate
gradual|adj|bertahap|There was a gradual increase in sales.|slow, steady
hamper|verb|menghambat|Bad weather hampered the rescue.|hinder, obstruct
hazardous|adj|berbahaya|Hazardous waste must be stored safely.|dangerous, risky
heterogeneous|adj|heterogen, beragam|The class is heterogeneous in ability.|diverse, mixed
homogeneous|adj|homogen, seragam|The mixture is homogeneous.|uniform, similar
hostile|adj|bermusuhan, tidak ramah|The desert is a hostile environment.|unfriendly, harsh
hypothetical|adj|hipotetis|Consider a hypothetical situation.|theoretical, imagined
imminent|adj|segera terjadi|The storm is imminent.|impending, near
impede|verb|menghalangi|Fallen trees impeded traffic.|hinder, block
impetus|noun|dorongan|The discovery gave impetus to research.|stimulus, momentum
incessant|adj|terus-menerus|The incessant noise kept me awake.|constant, nonstop
inclined|adj|cenderung|I'm inclined to agree with you.|likely, disposed
incorporate|verb|memasukkan, menggabungkan|The design incorporates solar panels.|include, integrate
indispensable|adj|sangat diperlukan|Water is indispensable to life.|essential, vital
induce|verb|menyebabkan, membujuk|Some drugs induce sleep.|cause, produce
inept|adj|tidak cakap|He was inept at managing money.|incompetent, unskilled
infer|verb|menyimpulkan|We can infer the author's opinion.|deduce, conclude
ingenious|adj|cerdik, jenius|It was an ingenious solution.|clever, inventive
inhabit|verb|mendiami|Many species inhabit the rainforest.|live in, occupy
innate|adj|bawaan lahir|Humans have an innate ability to learn language.|inborn, natural
intact|adj|utuh|The ancient vase was found intact.|whole, undamaged
intermittent|adj|terputus-putus|There will be intermittent rain.|occasional, irregular
intricate|adj|rumit|The carpet has an intricate pattern.|complex, detailed
inundate|verb|membanjiri|The office was inundated with complaints.|flood, overwhelm
invaluable|adj|sangat berharga|Her advice was invaluable.|priceless, precious
lavish|adj|mewah, berlebihan|They held a lavish party.|luxurious, extravagant
lethal|adj|mematikan|The snake's venom is lethal.|deadly, fatal
lucid|adj|jelas, mudah dipahami|The textbook gives a lucid explanation.|clear, understandable
meager|adj|sedikit, kurang|The workers earned meager wages.|small, scanty
meticulous|adj|sangat teliti|She keeps meticulous records.|careful, thorough
mitigate|verb|mengurangi dampak|Trees help mitigate flooding.|reduce, lessen
mundane|adj|biasa, membosankan|He was tired of mundane tasks.|ordinary, dull
negligible|adj|dapat diabaikan|The difference is negligible.|insignificant, tiny
notable|adj|patut dicatat, terkenal|The city has many notable buildings.|remarkable, famous
novel|adj|baru, tidak biasa|They proposed a novel approach.|new, original
obsolete|adj|usang|Fax machines are almost obsolete.|outdated, old
omit|verb|menghilangkan, melewatkan|Do not omit any details.|leave out, exclude
onset|noun|permulaan|The onset of winter brought snow.|beginning, start
ornate|adj|penuh hiasan|The palace has ornate ceilings.|decorated, elaborate
paramount|adj|paling penting|Safety is paramount.|supreme, foremost
pertinent|adj|relevan|Please ask only pertinent questions.|relevant, applicable
pervasive|adj|meresap, menyebar luas|Advertising is pervasive in modern life.|widespread, prevalent
plummet|verb|anjlok|Prices plummeted after the announcement.|drop, plunge
porous|adj|berpori|Sandstone is porous.|permeable, absorbent
potent|adj|kuat, ampuh|This is a potent medicine.|powerful, strong
pragmatic|adj|pragmatis, praktis|We need a pragmatic solution.|practical, realistic
precarious|adj|genting, tidak stabil|The climbers were in a precarious position.|unstable, risky
precede|verb|mendahului|A short speech preceded the dinner.|come before, lead
predominantly|adv|sebagian besar|The population is predominantly young.|mainly, mostly
proliferate|verb|berkembang pesat|Mobile apps have proliferated.|multiply, spread
prolific|adj|produktif|She is a prolific writer.|productive, fertile
prominent|adj|menonjol, terkenal|He is a prominent scientist.|well-known, eminent
propagate|verb|menyebarkan; mengembangbiakkan|Gardeners propagate plants from cuttings.|spread, reproduce
prudent|adj|bijaksana, hati-hati|It would be prudent to save money.|wise, careful
rampant|adj|merajalela|Corruption was rampant.|widespread, uncontrolled
ratio|noun|rasio, perbandingan|The ratio of students to teachers is 20 to 1.|proportion, rate
reconcile|verb|mendamaikan, menyelaraskan|It is hard to reconcile the two theories.|harmonize, settle
redundant|adj|berlebihan, tidak perlu|Remove redundant words from your essay.|unnecessary, superfluous
rejuvenate|verb|meremajakan|The vacation rejuvenated her.|refresh, renew
relinquish|verb|melepaskan|The king relinquished his power.|give up, surrender
replenish|verb|mengisi kembali|Rain replenishes underground water.|refill, restore
resilient|adj|tangguh|Children are often resilient.|tough, adaptable
robust|adj|kuat, kokoh|The economy remained robust.|strong, sturdy
scarce|adj|langka|Water is scarce in the desert.|rare, limited
scrutinize|verb|meneliti dengan cermat|The committee scrutinized the budget.|examine, inspect
sedentary|adj|banyak duduk, tidak aktif|A sedentary lifestyle causes health problems.|inactive, seated
sparse|adj|jarang, tipis|Vegetation is sparse in the tundra.|scattered, thin
spontaneous|adj|spontan|The crowd broke into spontaneous applause.|unplanned, natural
stagnant|adj|tidak bergerak, mandek|The economy has been stagnant.|still, inactive
stringent|adj|ketat|The rules are stringent.|strict, rigorous
subtle|adj|halus, samar|There is a subtle difference.|slight, delicate
succinct|adj|ringkas dan jelas|Give a succinct answer.|brief, concise
surpass|verb|melampaui|Sales surpassed expectations.|exceed, outdo
susceptible|adj|rentan|Children are susceptible to infection.|vulnerable, prone
tangible|adj|nyata, berwujud|The project produced tangible results.|concrete, real
tedious|adj|membosankan|Data entry is tedious work.|boring, dull
tentative|adj|sementara, belum pasti|We made tentative plans.|provisional, uncertain
thrive|verb|tumbuh subur, berkembang|Cacti thrive in dry climates.|flourish, prosper
tranquil|adj|tenang|The lake was tranquil.|calm, peaceful
trivial|adj|remeh|Don't worry about trivial matters.|minor, unimportant
turbulent|adj|bergolak|The 1960s were a turbulent decade.|chaotic, stormy
ubiquitous|adj|ada di mana-mana|Smartphones are ubiquitous.|everywhere, omnipresent
unanimous|adj|bulat, sepakat|The decision was unanimous.|united, agreed
undermine|verb|melemahkan|Lack of sleep undermines health.|weaken, damage
unravel|verb|mengurai, memecahkan|Scientists are unraveling the mystery.|solve, untangle
versatile|adj|serbaguna|Bamboo is a versatile material.|flexible, adaptable
vigorous|adj|giat, kuat|Vigorous exercise strengthens the heart.|energetic, intense
volatile|adj|mudah berubah, mudah menguap|The market is volatile.|unstable, changeable
vulnerable|adj|rentan|Coastal towns are vulnerable to floods.|exposed, weak
wane|verb|berkurang, memudar|Interest in the topic began to wane.|decrease, fade
warrant|verb|membenarkan, layak|The situation warrants attention.|justify, deserve
yield|noun|hasil (panen)|The yield of rice increased.|harvest, output
zealous|adj|bersemangat sekali|He is a zealous environmentalist.|passionate, eager

#Kimia & Materi
acid|noun|asam|Lemon juice contains citric acid.|-
alkaline|adj|basa, alkali|Soap is alkaline.|basic
alloy|noun|paduan logam|Bronze is an alloy of copper and tin.|mixture
atom|noun|atom|Everything is made of atoms.|-
boiling point|noun|titik didih|The boiling point of water is 100\xB0C.|-
bond|noun|ikatan (kimia)|Atoms are held together by chemical bonds.|link, connection
catalyst|noun|katalis|Enzymes act as biological catalysts.|accelerator
combustion|noun|pembakaran|Combustion releases heat and light.|burning
concentration|noun|konsentrasi, kadar|The concentration of salt is high.|density, strength
condense|verb|mengembun, memadatkan|Steam condenses into water.|liquefy, compress
corrosion|noun|korosi, karat|Salt water speeds up corrosion.|rust, decay
crystallize|verb|mengkristal|Sugar crystallizes as it cools.|solidify
element|noun|unsur|Oxygen is a chemical element.|substance
evaporate|verb|menguap|Water evaporates in the sun.|vaporize, dry up
ferment|verb|memfermentasi|Yeast ferments sugar into alcohol.|brew
gaseous|adj|berbentuk gas|Carbon dioxide is gaseous at room temperature.|vaporous
inert|adj|lembam, tidak bereaksi|Helium is an inert gas.|inactive, unreactive
ion|noun|ion|Salt dissolves into sodium and chloride ions.|-
isotope|noun|isotop|Carbon-14 is a radioactive isotope.|-
liquid|noun|cairan|Mercury is a metal that is liquid at room temperature.|fluid
melting point|noun|titik leleh|Ice has a melting point of 0\xB0C.|-
mixture|noun|campuran|Air is a mixture of gases.|blend, combination
neutralize|verb|menetralkan|Bases neutralize acids.|counteract, cancel
nucleus|noun|inti|The nucleus contains protons and neutrons.|core, center
oxidize|verb|mengoksidasi|Iron oxidizes when exposed to air.|rust
particle|noun|partikel|Dust particles float in the air.|bit, speck
periodic table|noun|tabel periodik|The periodic table lists all known elements.|-
polymer|noun|polimer|Plastic is a polymer.|-
precipitate|noun|endapan|A white precipitate formed in the tube.|sediment, deposit
reaction|noun|reaksi|The reaction produced a gas.|response, change
saturated|adj|jenuh|The solution became saturated with salt.|soaked, full
solvent|noun|pelarut|Water is a common solvent.|dissolver
solution|noun|larutan|A saline solution contains salt and water.|mixture
substance|noun|zat|The substance was toxic.|material, matter
volatile|adj|mudah menguap|Gasoline is volatile.|evaporative, unstable

#Matematika & Statistik
approximately|adv|kira-kira|The trip takes approximately two hours.|about, roughly
average|noun|rata-rata|The average score was 75.|mean, norm
axis|noun|sumbu|Time is shown on the horizontal axis.|line
calculate|verb|menghitung|Calculate the area of the circle.|compute, work out
correlation|noun|korelasi|There is a correlation between sleep and grades.|relationship, link
decimal|noun|desimal|Write the answer as a decimal.|-
denominator|noun|penyebut|In 3/4, the denominator is 4.|-
deviation|noun|deviasi, simpangan|The standard deviation measures spread.|variation, difference
diameter|noun|diameter|The wheel has a diameter of 60 cm.|width
equation|noun|persamaan|Solve the equation for x.|formula
estimate|noun|perkiraan|The estimate was close to the real value.|approximation, guess
exponential|adj|eksponensial|The virus showed exponential growth.|rapid, accelerating
fraction|noun|pecahan|One half is a fraction.|part, portion
geometry|noun|geometri|Geometry studies shapes and angles.|-
graph|noun|grafik|The graph shows rising prices.|chart, diagram
hypothesis|noun|hipotesis|The data supported the hypothesis.|theory, assumption
integer|noun|bilangan bulat|Five is an integer.|whole number
magnitude|noun|besaran, besarnya|The magnitude of the earthquake was 7.0.|size, extent
mean|noun|rata-rata hitung|The mean of 2, 4, and 6 is 4.|average
median|noun|median, nilai tengah|The median income rose last year.|middle value
numerator|noun|pembilang|In 3/4, the numerator is 3.|-
outlier|noun|pencilan, data menyimpang|One outlier distorted the average.|anomaly, exception
percentage|noun|persentase|A large percentage of students passed.|proportion, rate
probability|noun|probabilitas, peluang|The probability of rain is 60 percent.|likelihood, chance
proportional|adj|sebanding|Weight is proportional to mass.|corresponding, relative
quantitative|adj|kuantitatif|The study used quantitative methods.|numerical, measurable
qualitative|adj|kualitatif|Interviews provide qualitative data.|descriptive
radius|noun|jari-jari|The radius is half the diameter.|-
sample|noun|sampel|The sample included 500 people.|selection, group
statistic|noun|statistik|The statistics show a decline in crime.|figure, data
sum|noun|jumlah|The sum of 5 and 7 is 12.|total
symmetrical|adj|simetris|A butterfly's wings are symmetrical.|balanced, even
variable|noun|variabel|Temperature is the independent variable.|factor
volume|noun|volume, isi|Calculate the volume of the box.|capacity, size

#Laut & Oseanografi
algae|noun|alga, ganggang|Algae grow on the surface of the pond.|seaweed
aquatic|adj|akuatik, hidup di air|Frogs begin life as aquatic animals.|water-dwelling
coastline|noun|garis pantai|Indonesia has a very long coastline.|shore, coast
coral|noun|karang|Coral is formed by tiny sea animals.|reef
current|noun|arus|Ocean currents carry warm water north.|flow, stream
estuary|noun|muara sungai|Many fish breed in estuaries.|river mouth
gill|noun|insang|Fish breathe through gills.|-
kelp|noun|rumput laut besar|Sea otters live in kelp forests.|seaweed
marine|adj|laut, kelautan|Marine biologists study ocean life.|oceanic, maritime
plankton|noun|plankton|Whales feed on plankton.|-
reef|noun|terumbu|The Great Barrier Reef is visible from space.|coral bank
salinity|noun|kadar garam|The salinity of the Dead Sea is very high.|saltiness
shoal|noun|kawanan ikan; perairan dangkal|A shoal of fish swam past.|school, shallows
submerge|verb|menenggelamkan|The island was submerged by rising seas.|sink, immerse
tidal|adj|berkaitan dengan pasang surut|Tidal pools contain small creatures.|-
tide|noun|pasang surut|The tide comes in twice a day.|ebb and flow
trench|noun|palung|The Mariana Trench is the deepest point in the ocean.|ditch, chasm
tsunami|noun|tsunami|An earthquake caused the tsunami.|tidal wave
whale|noun|paus|The blue whale is the largest animal.|-
abyss|noun|jurang laut dalam|Strange creatures live in the ocean abyss.|depth, chasm
buoyant|adj|mengapung|Salt water makes swimmers more buoyant.|floating
crustacean|noun|krustasea|Crabs and shrimp are crustaceans.|-
mollusk|noun|moluska|Snails and octopuses are mollusks.|-
overfishing|noun|penangkapan ikan berlebihan|Overfishing has reduced cod populations.|-
sediment|noun|sedimen|Sediment settles on the sea floor.|deposit

#Antropologi & Budaya
assimilation|noun|asimilasi|Cultural assimilation can take generations.|integration, absorption
clan|noun|klan, marga|Each clan had its own leader.|family, tribe
cultivate|verb|membudidayakan; memupuk|Early farmers cultivated wheat.|grow, farm
diaspora|noun|diaspora|The Chinese diaspora is found worldwide.|dispersion, scattering
dialect|noun|dialek|They speak a local dialect.|accent, variety
ethnography|noun|etnografi|She wrote an ethnography of a fishing village.|-
folklore|noun|cerita rakyat|The story is part of local folklore.|legend, tradition
heritage|noun|warisan budaya|The temple is a world heritage site.|legacy, tradition
hunter-gatherer|noun|pemburu-peramu|Hunter-gatherers moved with the seasons.|forager
kinship|noun|kekerabatan|Kinship ties were very important.|family relationship
matrilineal|adj|matrilineal (garis ibu)|The Minangkabau society is matrilineal.|-
migration|noun|migrasi|Human migration shaped world history.|movement, relocation
myth|noun|mitos|The myth explains the origin of the island.|legend, tale
oral tradition|noun|tradisi lisan|History was preserved through oral tradition.|-
pastoral|adj|penggembalaan, pedesaan|Pastoral societies raise livestock.|rural, herding
relic|noun|peninggalan|The museum displays relics from the war.|artifact, remnant
rite|noun|upacara adat|Rites of passage mark becoming an adult.|ceremony, ritual
sedentary|adj|menetap|Farming led to a sedentary lifestyle.|settled
shaman|noun|dukun, syaman|The shaman performed a healing ritual.|healer
taboo|noun|tabu, pantangan|Eating pork is taboo in some cultures.|prohibition, ban
totem|noun|totem|The eagle was the tribe's totem.|emblem, symbol
tradition|noun|tradisi|It is a tradition to eat together.|custom, practice
artifact|noun|artefak|Tools are common artifacts at the site.|object, relic
indigenous|adj|pribumi|Indigenous languages are disappearing.|native, aboriginal
nomad|noun|pengembara|Nomads travel to find grazing land.|wanderer, traveler
pottery shard|noun|pecahan tembikar|Pottery shards help date the site.|fragment
civilization|noun|peradaban|The Indus civilization had planned cities.|culture, society
monument|noun|monumen|The monument honors soldiers.|memorial
ceremony|noun|upacara|The wedding ceremony lasted hours.|ritual, rite
lineage|noun|garis keturunan|He traced his lineage back to a king.|ancestry, descent

#Hukum & Politik
amendment|noun|amandemen|The First Amendment protects free speech.|change, revision
ballot|noun|surat suara|Voters cast their ballots.|vote
bill|noun|rancangan undang-undang|The bill was passed by Congress.|draft law
cabinet|noun|kabinet|The president met with the cabinet.|ministers
candidate|noun|kandidat|Three candidates ran for mayor.|nominee
coalition|noun|koalisi|The parties formed a coalition.|alliance, union
compliance|noun|kepatuhan|Compliance with the law is required.|obedience, conformity
congress|noun|kongres|Congress approved the budget.|legislature, parliament
consent|noun|persetujuan|Patients must give consent before surgery.|permission, agreement
court|noun|pengadilan|The case went to court.|tribunal
defendant|noun|terdakwa|The defendant pleaded not guilty.|accused
diplomacy|noun|diplomasi|The conflict was solved through diplomacy.|negotiation
election|noun|pemilihan umum|The election is held every five years.|vote, poll
enforce|verb|menegakkan|Police enforce traffic laws.|apply, impose
executive|adj|eksekutif|The president heads the executive branch.|administrative
judicial|adj|yudisial, kehakiman|The judicial branch interprets laws.|legal
jurisdiction|noun|yurisdiksi|The case is outside the court's jurisdiction.|authority
legislature|noun|badan legislatif|The legislature makes laws.|parliament
mandate|noun|mandat|The government has a mandate to reform.|authority, order
negotiate|verb|bernegosiasi|The two sides negotiated a deal.|bargain, discuss
policy|noun|kebijakan|The new policy reduces taxes.|plan, strategy
regulate|verb|mengatur|The government regulates banks.|control, govern
repeal|verb|mencabut (undang-undang)|The law was repealed in 1933.|cancel, revoke
sanction|noun|sanksi|Economic sanctions were imposed.|penalty, punishment
statute|noun|undang-undang tertulis|The statute was passed in 1990.|law, act
suffrage|noun|hak pilih|Women won suffrage in 1920 in the U.S.|right to vote
testimony|noun|kesaksian|The witness gave testimony in court.|evidence, statement
verdict|noun|putusan|The jury reached a verdict.|decision, judgment
veto|verb|memveto|The president vetoed the bill.|reject, block
witness|noun|saksi|A witness saw the accident.|observer

#Media & Komunikasi
audience|noun|penonton, khalayak|The audience applauded loudly.|viewers, listeners
broadcast|verb|menyiarkan|The game was broadcast live.|air, transmit
censorship|noun|sensor|Censorship limits free expression.|suppression
circulation|noun|peredaran, oplah|The newspaper has a large circulation.|distribution
columnist|noun|kolumnis|The columnist writes about politics.|writer
coverage|noun|liputan|The event received wide media coverage.|reporting
editorial|noun|tajuk rencana|The editorial criticized the plan.|opinion piece
headline|noun|judul berita|The headline caught my attention.|title
journalism|noun|jurnalisme|She studied journalism in college.|reporting
literacy|noun|literasi|Media literacy helps people judge sources.|-
misinformation|noun|informasi keliru|Misinformation spreads quickly online.|falsehood
persuasive|adj|persuasif|The ad was very persuasive.|convincing
propaganda|noun|propaganda|Wartime propaganda shaped opinions.|-
publication|noun|terbitan|The journal is a monthly publication.|issue, edition
rhetoric|noun|retorika|His rhetoric inspired the crowd.|oratory
sensational|adj|sensasional|The story was sensational but untrue.|shocking, dramatic
source|noun|sumber|Always check your sources.|origin, reference
subscription|noun|langganan|I have a subscription to a science magazine.|membership
transmit|verb|mengirimkan|Satellites transmit signals.|send, broadcast
viral|adj|viral|The video went viral overnight.|widespread
anecdote|noun|anekdot|He began his speech with an anecdote.|story
bias|noun|bias|The article showed political bias.|prejudice
correspondent|noun|koresponden|A foreign correspondent reported from Cairo.|reporter
eloquent|adj|fasih, pandai bicara|She gave an eloquent speech.|articulate, fluent
feedback|noun|umpan balik|Teachers give feedback on essays.|response, comments

#Pertanian & Pangan
agriculture|noun|pertanian|Agriculture employs many people.|farming
arable|adj|dapat ditanami|Only 10 percent of the land is arable.|farmable, fertile
barn|noun|lumbung|The hay is stored in the barn.|shed
cereal|noun|serealia, biji-bijian|Wheat and rice are cereals.|grain
crop|noun|tanaman pangan, panen|Corn is the main crop here.|harvest, produce
crop rotation|noun|rotasi tanaman|Crop rotation keeps soil healthy.|-
domesticate|verb|menjinakkan, membudidayakan|Humans domesticated dogs long ago.|tame
fertilizer|noun|pupuk|Farmers use fertilizer to improve yields.|manure, compost
grain|noun|biji-bijian|Grain is stored in silos.|cereal, seed
graze|verb|merumput|Cattle graze in the fields.|feed, browse
harvest|noun|panen|The harvest was good this year.|crop, yield
herbicide|noun|herbisida|Herbicides kill weeds.|weed killer
husbandry|noun|peternakan; pengelolaan|Animal husbandry is part of farming.|farming, management
livestock|noun|ternak|Livestock includes cows and sheep.|farm animals
organic|adj|organik|Organic food is grown without chemicals.|natural
orchard|noun|kebun buah|The orchard has apple trees.|fruit garden
pasture|noun|padang rumput|Sheep grazed in the pasture.|meadow, grassland
pesticide|noun|pestisida|Pesticides protect crops from insects.|insecticide
plow|verb|membajak|Farmers plow the fields in spring.|till, cultivate
poultry|noun|unggas|Poultry farming produces eggs.|chickens, fowl
silo|noun|silo, menara penyimpan|Corn is stored in a silo.|storehouse
soil|noun|tanah|The soil is rich in nutrients.|earth, ground
staple|noun|makanan pokok|Rice is a staple food in Asia.|basic food
subsistence|noun|nafkah minimal|Many families practice subsistence farming.|survival
terrace|noun|terasering|Rice terraces cover the hillsides.|step field
till|verb|mengolah tanah|They tilled the land by hand.|plow, cultivate
yield|noun|hasil panen|The yield per hectare increased.|harvest, output
famine|noun|kelaparan|The famine killed thousands.|starvation
irrigate|verb|mengairi|They irrigate the fields with river water.|water
drought-resistant|adj|tahan kekeringan|Scientists developed drought-resistant corn.|-

#Energi & Teknik
blueprint|noun|cetak biru|The architect showed us the blueprint.|plan, design
coal|noun|batu bara|Coal is a major source of electricity.|-
dam|noun|bendungan|The dam generates hydroelectric power.|barrier
durability|noun|daya tahan|Engineers tested the durability of the material.|strength
electricity|noun|listrik|Wind turbines generate electricity.|power
engineer|noun|insinyur|The engineer designed the bridge.|-
friction|noun|gesekan|Oil reduces friction in the engine.|resistance
fuel|noun|bahan bakar|Cars need fuel to run.|gas, energy source
generator|noun|generator|The hospital has a backup generator.|-
geothermal|adj|panas bumi|Indonesia has great geothermal potential.|-
grid|noun|jaringan listrik|Solar farms connect to the power grid.|network
hydroelectric|adj|tenaga air|Hydroelectric power uses flowing water.|water-powered
insulation|noun|insulasi, penyekat|Good insulation keeps houses warm.|protection
kinetic|adj|kinetik|A moving car has kinetic energy.|-
mechanism|noun|mekanisme|The clock has a complex mechanism.|device, system
nuclear|adj|nuklir|Nuclear power plants produce no smoke.|atomic
output|noun|keluaran, hasil|The factory increased its output.|production
pipeline|noun|jalur pipa|The pipeline carries oil to the port.|duct
prototype|noun|prototipe|The engineers built a prototype.|model
reactor|noun|reaktor|The reactor was shut down for safety.|-
renewable energy|noun|energi terbarukan|Solar power is renewable energy.|-
solar panel|noun|panel surya|Solar panels cover the roof.|-
storage|noun|penyimpanan|Battery storage is improving.|reserve
sustainable|adj|berkelanjutan|We need sustainable energy sources.|renewable
turbine|noun|turbin|Wind turbines spin in the breeze.|-
voltage|noun|tegangan|High voltage is dangerous.|-
watt|noun|watt|The bulb uses 10 watts.|-
emission|noun|emisi|The new engine has lower emissions.|discharge
efficiency|noun|efisiensi|LED lights have high efficiency.|effectiveness
infrastructure|noun|infrastruktur|The country invested in infrastructure.|facilities

#Kedokteran & Tubuh
anatomy|noun|anatomi|Medical students study anatomy.|body structure
antibiotic|noun|antibiotik|Antibiotics kill bacteria.|-
artery|noun|arteri, pembuluh nadi|Arteries carry blood from the heart.|blood vessel
cardiac|adj|berkaitan dengan jantung|He suffered a cardiac arrest.|heart
contagious|adj|menular|The flu is highly contagious.|infectious
diagnose|verb|mendiagnosis|The doctor diagnosed diabetes.|identify, detect
dose|noun|dosis|Take one dose twice a day.|amount
epidemic|noun|epidemi, wabah|The city faced a flu epidemic.|outbreak
fatigue|noun|kelelahan|Fatigue is a common symptom.|tiredness, exhaustion
fracture|noun|patah tulang|The X-ray showed a fracture.|break, crack
heal|verb|menyembuhkan, sembuh|The wound healed quickly.|cure, recover
hormone|noun|hormon|Insulin is a hormone.|-
immunity|noun|kekebalan|Vaccines build immunity.|resistance, protection
infection|noun|infeksi|The cut became an infection.|disease
inflammation|noun|peradangan|Ice reduces inflammation.|swelling
injection|noun|suntikan|The nurse gave him an injection.|shot
lung|noun|paru-paru|Smoking damages the lungs.|-
nerve|noun|saraf|Nerves carry signals to the brain.|-
nutrition|noun|gizi|Good nutrition is essential for growth.|nourishment, diet
obesity|noun|obesitas|Obesity increases the risk of disease.|overweight
organ|noun|organ|The heart is a vital organ.|-
pandemic|noun|pandemi|The pandemic affected the whole world.|global outbreak
pathogen|noun|patogen|Bacteria and viruses are pathogens.|germ
prescription|noun|resep dokter|You need a prescription for this medicine.|-
recovery|noun|pemulihan|Her recovery took six weeks.|healing
remedy|noun|obat, penawar|Honey is a home remedy for coughs.|cure, treatment
skeleton|noun|kerangka|The human skeleton has 206 bones.|frame
surgeon|noun|ahli bedah|The surgeon performed the operation.|-
therapy|noun|terapi|Physical therapy helped him walk again.|treatment
tissue|noun|jaringan (tubuh)|Muscle tissue repairs itself.|-
vaccine|noun|vaksin|The vaccine prevents measles.|-
vein|noun|vena, pembuluh balik|Veins carry blood to the heart.|blood vessel
virus|noun|virus|A virus causes the common cold.|-
wound|noun|luka|Clean the wound carefully.|injury, cut
chronic illness|noun|penyakit kronis|Diabetes is a chronic illness.|long-term disease

#Kota & Transportasi
commute|verb|pulang pergi (kerja/kuliah)|Many people commute by train.|travel
congestion|noun|kemacetan|Traffic congestion is a big problem.|traffic jam
density|noun|kepadatan|Jakarta has a high population density.|crowdedness
freight|noun|barang angkutan|Trains carry freight across the country.|cargo
intersection|noun|persimpangan|Turn left at the next intersection.|crossroads
metropolitan|adj|metropolitan|The metropolitan area has ten million people.|urban
municipal|adj|kota praja, pemerintah kota|Municipal services include garbage collection.|city, civic
pedestrian|noun|pejalan kaki|Pedestrians must use the crosswalk.|walker
public transit|noun|transportasi umum|Public transit reduces traffic.|-
residential|adj|perumahan|This is a quiet residential area.|housing
skyscraper|noun|pencakar langit|The city is full of skyscrapers.|tower
suburb|noun|pinggiran kota|They moved to a suburb.|outskirts
toll|noun|tarif tol|Drivers pay a toll on the highway.|fee
urbanization|noun|urbanisasi|Urbanization is increasing in Asia.|-
vehicle|noun|kendaraan|Electric vehicles are becoming popular.|car
zoning|noun|penataan wilayah|Zoning laws separate homes and factories.|planning
infrastructure|noun|prasarana|Roads are part of urban infrastructure.|facilities
sprawl|noun|perluasan kota tak terkendali|Urban sprawl destroys farmland.|spread
transit|noun|angkutan, transit|The city improved its transit system.|transport
landmark|noun|penanda, tengara|The tower is a famous landmark.|monument
bypass|noun|jalan lingkar|The bypass reduces traffic in town.|ring road
navigation|noun|navigasi|GPS helps with navigation.|direction-finding
rush hour|noun|jam sibuk|Avoid driving during rush hour.|peak time
ferry|noun|kapal feri|We took the ferry to the island.|boat
fare|noun|ongkos|The bus fare is two dollars.|price, fee

#Phrasal Verbs Akademik
account for|phrasal|menjelaskan; merupakan (bagian)|Women account for half of the workforce.|explain, constitute
bring about|phrasal|menyebabkan|The invention brought about many changes.|cause, produce
break down|phrasal|mengurai; rusak|Bacteria break down dead plants.|decompose, fail
carry out|phrasal|melaksanakan|The team carried out an experiment.|conduct, perform
come across|phrasal|menemukan secara tak sengaja|I came across an old letter.|find, encounter
come up with|phrasal|menemukan (ide)|She came up with a solution.|think of, devise
cut down on|phrasal|mengurangi|You should cut down on sugar.|reduce
deal with|phrasal|menangani|The book deals with climate change.|handle, address
depend on|phrasal|bergantung pada|Plants depend on sunlight.|rely on
die out|phrasal|punah|Many species are dying out.|become extinct
figure out|phrasal|memahami, memecahkan|Scientists figured out the cause.|solve, understand
find out|phrasal|mengetahui|We found out the truth.|discover, learn
give off|phrasal|mengeluarkan (bau/cahaya)|The flowers give off a sweet smell.|emit, release
give up|phrasal|menyerah, berhenti|He gave up smoking.|quit, abandon
go through|phrasal|mengalami; memeriksa|The country went through a crisis.|experience, undergo
hold back|phrasal|menahan|Lack of money held back the project.|restrain, hinder
keep up with|phrasal|mengikuti perkembangan|It's hard to keep up with new technology.|follow, stay level
lay off|phrasal|memberhentikan (PHK)|The factory laid off 200 workers.|dismiss, fire
lead to|phrasal|menyebabkan|Poor diet can lead to illness.|cause, result in
look into|phrasal|menyelidiki|The police are looking into the case.|investigate, examine
make up|phrasal|membentuk; mengarang|Atoms make up all matter.|compose, form
pass away|phrasal|meninggal dunia|The artist passed away in 1990.|die
phase out|phrasal|menghapus bertahap|The company is phasing out plastic bags.|discontinue
point out|phrasal|menunjukkan, menyatakan|She pointed out an error.|indicate, note
put forward|phrasal|mengajukan (gagasan)|He put forward a new theory.|propose, suggest
put off|phrasal|menunda|They put off the meeting.|postpone, delay
rely on|phrasal|mengandalkan|Farmers rely on rain.|depend on
result in|phrasal|mengakibatkan|The storm resulted in floods.|cause, lead to
rule out|phrasal|mengesampingkan|Doctors ruled out infection.|exclude, eliminate
run out of|phrasal|kehabisan|We ran out of time.|exhaust, use up
set up|phrasal|mendirikan|They set up a new company.|establish, found
show up|phrasal|muncul, datang|Only ten people showed up.|appear, arrive
stand for|phrasal|mewakili, singkatan dari|UN stands for United Nations.|represent, mean
take over|phrasal|mengambil alih|A larger company took over the firm.|acquire, control
take up|phrasal|memulai (hobi); memakan (tempat/waktu)|The desk takes up too much space.|occupy, begin
turn into|phrasal|berubah menjadi|Caterpillars turn into butterflies.|become, transform
turn out|phrasal|ternyata|The rumor turned out to be false.|prove, end up
use up|phrasal|menghabiskan|We used up all the paper.|exhaust, consume
wear out|phrasal|aus, usang|The shoes wore out quickly.|deteriorate
wipe out|phrasal|memusnahkan|The disease wiped out the population.|destroy, eliminate
work out|phrasal|memecahkan; berolahraga|Can you work out the answer?|solve, calculate
call off|phrasal|membatalkan|They called off the game because of rain.|cancel
look up to|phrasal|mengagumi|Children look up to their parents.|admire, respect
set off|phrasal|memulai perjalanan; memicu|They set off at dawn.|depart, trigger
stem from|phrasal|berasal dari|The problem stems from poor planning.|originate, arise
narrow down|phrasal|mempersempit|Narrow down your research topic.|limit, reduce
build up|phrasal|menumpuk, meningkat|Pressure built up under the surface.|accumulate, increase
draw on|phrasal|memanfaatkan (sumber)|The author draws on her own experience.|use, utilize
lay out|phrasal|menata, memaparkan|The report lays out three options.|present, arrange
spell out|phrasal|menjelaskan secara rinci|The contract spells out the rules.|explain, detail

#Kolokasi Akademik
conduct research|colloc|melakukan penelitian|Scientists conduct research on climate.|-
draw a conclusion|colloc|menarik kesimpulan|It is too early to draw a conclusion.|-
make progress|colloc|mengalami kemajuan|The students made good progress.|-
pose a threat|colloc|menimbulkan ancaman|Plastic waste poses a threat to marine life.|-
play a role|colloc|berperan|Diet plays a role in health.|-
take into account|colloc|mempertimbangkan|Take cost into account.|consider
reach an agreement|colloc|mencapai kesepakatan|The countries reached an agreement.|-
raise awareness|colloc|meningkatkan kesadaran|The campaign raises awareness of recycling.|-
meet a deadline|colloc|memenuhi tenggat|We worked late to meet the deadline.|-
gain insight|colloc|memperoleh wawasan|The study gives insight into behavior.|-
make a decision|colloc|membuat keputusan|She made a quick decision.|decide
do harm|colloc|merugikan|Too much sun can do harm to your skin.|damage
carry weight|colloc|berpengaruh|His opinion carries weight.|-
pay attention|colloc|memperhatikan|Pay attention to the instructions.|focus
take place|colloc|berlangsung|The event takes place every year.|happen, occur
come to an end|colloc|berakhir|The war came to an end in 1945.|end
give rise to|colloc|menimbulkan|The policy gave rise to protests.|cause
have an impact on|colloc|berdampak pada|Technology has an impact on education.|affect
in contrast to|colloc|berbeda dengan|In contrast to cats, dogs are social.|unlike
on the other hand|colloc|di sisi lain|On the other hand, the cost is high.|however
a wide range of|colloc|beragam|The shop sells a wide range of books.|various
a great deal of|colloc|banyak sekali|It takes a great deal of effort.|much
widely accepted|colloc|diterima secara luas|The theory is widely accepted.|-
closely related|colloc|berkaitan erat|The two languages are closely related.|-
heavily dependent|colloc|sangat bergantung|The economy is heavily dependent on oil.|-
strongly believe|colloc|sangat yakin|I strongly believe in education.|-
rapidly growing|colloc|tumbuh pesat|It is a rapidly growing city.|-
highly effective|colloc|sangat efektif|The vaccine is highly effective.|-
significantly reduce|colloc|mengurangi secara signifikan|Recycling can significantly reduce waste.|-
fully aware|colloc|sepenuhnya sadar|She was fully aware of the risks.|-

#Kata Transisi (Writing)
furthermore|adv|selain itu|Furthermore, the plan is cheap.|moreover, in addition
moreover|adv|lebih lagi|Moreover, it saves time.|furthermore, besides
in addition|adv|selain itu|In addition, students get free books.|also, furthermore
however|adv|namun|However, the results were unclear.|nevertheless, but
therefore|adv|oleh karena itu|Therefore, we need more data.|thus, consequently
consequently|adv|akibatnya|Consequently, prices rose.|as a result, therefore
thus|adv|dengan demikian|Thus, the theory was proved.|therefore, hence
hence|adv|oleh sebab itu|The road is closed; hence the delay.|therefore, thus
nonetheless|adv|meskipun demikian|It was raining; nonetheless, we went out.|nevertheless, still
whereas|conj|sedangkan|Cats are independent, whereas dogs are social.|while
similarly|adv|demikian pula|Similarly, birds migrate in winter.|likewise
in contrast|adv|sebaliknya|In contrast, rural areas are quiet.|on the contrary
for instance|adv|misalnya|For instance, solar power is clean.|for example
namely|adv|yaitu|Two countries, namely Peru and Chile, agreed.|specifically
in particular|adv|khususnya|I like fruit, in particular mangoes.|especially
as a result|adv|akibatnya|As a result, many people moved.|consequently
in conclusion|adv|kesimpulannya|In conclusion, exercise is essential.|to sum up
overall|adv|secara keseluruhan|Overall, the project was a success.|generally
meanwhile|adv|sementara itu|Meanwhile, prices kept rising.|at the same time
subsequently|adv|kemudian|He subsequently became president.|later, afterward
initially|adv|awalnya|Initially, the plan seemed simple.|at first
ultimately|adv|pada akhirnya|Ultimately, the team succeeded.|finally, eventually
admittedly|adv|harus diakui|Admittedly, the cost is high.|granted
undoubtedly|adv|tidak diragukan lagi|Undoubtedly, technology helps learning.|certainly
in other words|adv|dengan kata lain|In other words, we failed.|that is
on the contrary|adv|sebaliknya|On the contrary, the test was easy.|conversely
likewise|adv|begitu juga|Likewise, the second group improved.|similarly
despite this|adv|meskipun begitu|Despite this, they continued.|nevertheless
to illustrate|adv|sebagai ilustrasi|To illustrate, consider a simple case.|for example
in summary|adv|ringkasnya|In summary, the evidence is strong.|in short
`;

// src/content/vocab3.js
var VOCAB3_RAW = `
#Kesehatan Masyarakat
public health|noun|kesehatan masyarakat|Clean water is one of the greatest achievements of public health.|population health, community health
wellbeing|noun|kesejahteraan (fisik & mental)|Green spaces improve the wellbeing of city residents.|welfare, wellness
morbidity|noun|angka kesakitan, morbiditas|Diabetes contributes heavily to morbidity among older adults.|illness rate, disease burden
mortality|noun|angka kematian, mortalitas|Infant mortality has fallen sharply over the past fifty years.|death rate, fatality
life expectancy|noun|angka harapan hidup|Life expectancy in Indonesia has risen to over seventy years.|lifespan, longevity
burden of disease|noun|beban penyakit|Stroke places a heavy burden of disease on rural families.|disease load, health burden
determinant|noun|faktor penentu, determinan|Income and education are key determinants of health.|factor, cause
disparity|noun|kesenjangan|There is a wide disparity in access to doctors between cities and villages.|inequality, gap
equity|noun|keadilan, kesetaraan (yang adil)|Health equity means everyone has a fair chance to be healthy.|fairness, justice
vulnerable|adj|rentan|Elderly people are especially vulnerable during heatwaves.|at risk, susceptible
marginalized|adj|terpinggirkan|Marginalized communities often lack basic health services.|excluded, disadvantaged
intervention|noun|intervensi, tindakan penanganan|The school-based intervention reduced smoking among teenagers.|measure, program
outreach|noun|penjangkauan|Community health workers conduct outreach in remote villages.|extension, engagement
awareness|noun|kesadaran, pemahaman|The campaign raised awareness of the warning signs of stroke.|knowledge, consciousness
stigma|noun|stigma, cap negatif|Stigma prevents many people from seeking help for mental illness.|shame, disgrace
behavior change|noun|perubahan perilaku|Lasting behavior change requires support, not just information.|habit change, lifestyle change
health literacy|noun|literasi kesehatan|Low health literacy makes it hard for patients to follow instructions.|health knowledge, health understanding
sanitation|noun|sanitasi|Improved sanitation dramatically reduced cholera outbreaks.|hygiene, sewage system
hygiene|noun|kebersihan, higiene|Hand hygiene is the simplest way to stop infections spreading.|cleanliness, sanitation
immunization|noun|imunisasi|Routine immunization protects children from measles and polio.|vaccination, inoculation
vaccine|noun|vaksin|The new vaccine was tested on thousands of volunteers.|inoculation, shot
coverage|noun|cakupan|Vaccine coverage must exceed ninety percent to stop measles.|reach, extent
herd immunity|noun|kekebalan kelompok|Herd immunity protects babies who are too young to be vaccinated.|community immunity, population immunity
outbreak|noun|wabah lokal, kejadian luar biasa|Officials traced the outbreak to contaminated food at a wedding.|epidemic, flare-up
epidemic|noun|epidemi|The dengue epidemic overwhelmed local hospitals.|outbreak, plague
pandemic|noun|pandemi|The pandemic changed how people work and study.|global outbreak, worldwide epidemic
endemic|adj|endemik, menetap di suatu wilayah|Malaria remains endemic in parts of eastern Indonesia.|native, local
transmission|noun|penularan|Wearing masks reduces airborne transmission.|spread, passing on
contagious|adj|menular (lewat kontak)|Measles is one of the most contagious diseases known.|infectious, catching
quarantine|noun|karantina|Travelers were placed in quarantine for fourteen days.|isolation, confinement
surveillance|noun|surveilans, pemantauan|Disease surveillance helps detect outbreaks early.|monitoring, observation
screening|noun|skrining, penapisan|Regular screening can detect cervical cancer at an early stage.|testing, check-up
preventive|adj|bersifat pencegahan|Preventive care is cheaper than treating advanced disease.|precautionary, protective
primary care|noun|layanan kesehatan primer|Puskesmas provide primary care for most rural residents.|first-level care, basic health care
community health worker|noun|kader/petugas kesehatan masyarakat|Community health workers visit pregnant women at home.|health cadre, lay health worker
stakeholder|noun|pemangku kepentingan|All stakeholders were invited to discuss the new policy.|interested party, participant
advocacy|noun|advokasi|Advocacy by doctors led to a tax on sugary drinks.|campaigning, promotion
empowerment|noun|pemberdayaan|Women's empowerment improves child health outcomes.|enablement, strengthening
resilience|noun|ketahanan, daya lenting|The health system showed resilience during the flood.|toughness, adaptability
holistic|adj|menyeluruh, holistik|The clinic takes a holistic approach to patient care.|comprehensive, integrated
evidence-based|adj|berbasis bukti|Policies should be evidence-based rather than driven by opinion.|research-based, data-driven
cost-effective|adj|hemat biaya, efektif biaya|Bed nets are a cost-effective way to prevent malaria.|economical, efficient
sedentary|adj|kurang gerak|A sedentary lifestyle increases the risk of heart disease.|inactive, idle
obesity|noun|obesitas|Childhood obesity has doubled in many countries.|excess weight, overweight
hypertension|noun|hipertensi, tekanan darah tinggi|Hypertension often has no symptoms until a stroke occurs.|high blood pressure, raised blood pressure
non-communicable disease|noun|penyakit tidak menular (PTM)|Non-communicable diseases now cause most deaths worldwide.|chronic disease, NCD
communicable disease|noun|penyakit menular|Tuberculosis is a communicable disease spread through the air.|infectious disease, transmissible disease
mental health|noun|kesehatan jiwa|Mental health services are scarce outside major cities.|psychological health, emotional health
substance abuse|noun|penyalahgunaan zat|Substance abuse programs offer counseling and treatment.|drug abuse, addiction
tobacco control|noun|pengendalian tembakau|Tobacco control laws include advertising bans and taxes.|anti-smoking policy, smoking control
road safety|noun|keselamatan jalan|Helmet laws are a cornerstone of road safety policy.|traffic safety, road security
#Epidemiologi & Biostatistik
epidemiology|noun|epidemiologi|Epidemiology studies how diseases are distributed in populations.|disease science, population health science
incidence|noun|insidensi (kasus baru)|The incidence of dengue peaks during the rainy season.|rate of new cases, occurrence
prevalence|noun|prevalensi (semua kasus yang ada)|The prevalence of stunting fell from 30 to 21 percent.|frequency, rate
cohort|noun|kohort, kelompok yang diikuti|The cohort of 5,000 nurses was followed for twenty years.|group, panel
case-control study|noun|studi kasus-kontrol|A case-control study compared lung cancer patients with healthy people.|retrospective study, comparison study
cross-sectional|adj|potong lintang|A cross-sectional survey measures health at a single point in time.|snapshot, one-time
longitudinal|adj|longitudinal, jangka panjang|Longitudinal data show how habits change with age.|long-term, follow-up
randomized controlled trial|noun|uji acak terkontrol (RCT)|A randomized controlled trial is the gold standard for testing drugs.|RCT, clinical trial
placebo|noun|plasebo|Half the volunteers received a placebo instead of the drug.|dummy pill, sugar pill
blinding|noun|penyamaran (pembutaan) dalam uji klinis|Blinding prevents researchers from influencing the results.|masking, concealment
confounding|noun|perancu, faktor pengganggu|Age was a confounding factor in the relationship between coffee and heart disease.|bias, distortion
bias|noun|bias|Selection bias can make a treatment look better than it is.|distortion, prejudice
risk factor|noun|faktor risiko|Smoking is the main risk factor for lung cancer.|cause, predisposing factor
exposure|noun|paparan|Long-term exposure to air pollution damages the lungs.|contact, subjection
odds ratio|noun|rasio odds|An odds ratio above one suggests a higher risk in the exposed group.|OR, odds measure
relative risk|noun|risiko relatif|The relative risk of infection was halved by vaccination.|risk ratio, RR
confidence interval|noun|interval kepercayaan|The 95% confidence interval was narrow, suggesting a precise estimate.|CI, range of estimate
statistically significant|adj|bermakna secara statistik|The difference between the groups was statistically significant.|significant, non-random
p-value|noun|nilai p|A p-value below 0.05 is commonly treated as significant.|significance level, probability value
sample size|noun|ukuran sampel|A larger sample size gives more reliable results.|number of participants, n
random sampling|noun|pengambilan sampel acak|Random sampling ensures every household has an equal chance of selection.|probability sampling, chance selection
representative|adj|mewakili, representatif|The survey sample was representative of the national population.|typical, illustrative
variable|noun|variabel|Income was the main independent variable in the study.|factor, element
outcome|noun|luaran, hasil|The primary outcome was the number of hospital admissions.|result, endpoint
correlation|noun|korelasi|Correlation does not necessarily mean causation.|association, relationship
causation|noun|kausalitas, hubungan sebab-akibat|Proving causation requires more than observing a pattern.|causality, cause and effect
regression|noun|regresi|A regression model predicted blood pressure from age and weight.|statistical model, analysis
mean|noun|rata-rata (aritmetika)|The mean age of participants was 34 years.|average, arithmetic mean
median|noun|median, nilai tengah|The median income is less affected by extreme values than the mean.|middle value, midpoint
standard deviation|noun|simpangan baku|A small standard deviation means the values are close together.|SD, spread
distribution|noun|sebaran, distribusi|The distribution of cases was concentrated in coastal districts.|spread, pattern
rate|noun|laju, angka|The suicide rate is expressed per 100,000 people.|ratio, frequency
proportion|noun|proporsi|The proportion of smokers among men is very high.|share, percentage
denominator|noun|penyebut|The denominator for the death rate is the total population.|base, divisor
sensitivity|noun|sensitivitas (uji)|A test with high sensitivity rarely misses true cases.|true positive rate, detection rate
specificity|noun|spesifisitas (uji)|High specificity means few healthy people test positive.|true negative rate, precision
false positive|noun|positif palsu|A false positive can cause needless anxiety.|false alarm, incorrect positive
false negative|noun|negatif palsu|A false negative may let an infected person spread the virus.|missed case, incorrect negative
reproduction number|noun|angka reproduksi (R)|When the reproduction number falls below one, the epidemic shrinks.|R number, R0
case fatality rate|noun|tingkat fatalitas kasus|The case fatality rate of Ebola can exceed fifty percent.|CFR, lethality
attributable|adj|dapat diatribusikan, disebabkan oleh|Many deaths are attributable to unsafe drinking water.|due, ascribable
dose-response|adj|dosis-respons|A dose-response relationship links more cigarettes to higher risk.|gradient, graded
meta-analysis|noun|meta-analisis|A meta-analysis pooled the results of forty trials.|pooled analysis, systematic synthesis
systematic review|noun|tinjauan sistematis|The systematic review found no benefit from the supplement.|evidence review, literature synthesis
generalizability|noun|kemampuan digeneralisasi|Small samples limit the generalizability of the findings.|external validity, applicability
validity|noun|validitas|The questionnaire was tested for validity before use.|accuracy, soundness
reliability|noun|reliabilitas, keandalan|Test reliability means it gives the same result each time.|consistency, dependability
#Kebijakan & Sistem Kesehatan
health system|noun|sistem kesehatan|A strong health system needs workers, medicines and funding.|healthcare system, health service
universal health coverage|noun|cakupan kesehatan semesta (UHC)|Universal health coverage ensures nobody is ruined by medical bills.|UHC, health for all
health insurance|noun|asuransi kesehatan|National health insurance now covers most Indonesians.|medical insurance, health cover
out-of-pocket|adj|dibayar sendiri (dari kantong pribadi)|Out-of-pocket spending pushes poor families into debt.|self-paid, direct
premium|noun|premi; kualitas unggul|Members pay a monthly premium to the insurance scheme.|fee, contribution
subsidize|verb|menyubsidi|The government subsidizes premiums for low-income families.|fund, support
reimbursement|noun|penggantian biaya|Hospitals receive reimbursement for each treated patient.|repayment, refund
financing|noun|pembiayaan|Sustainable health financing is a major policy challenge.|funding, investment
allocation|noun|alokasi|The allocation of doctors favors urban areas.|distribution, assignment
decentralization|noun|desentralisasi|Decentralization gave districts control over health budgets.|devolution, delegation
governance|noun|tata kelola|Good governance reduces corruption in drug procurement.|management, administration
accountability|noun|akuntabilitas|Public reporting increases accountability of hospitals.|responsibility, answerability
regulation|noun|regulasi, peraturan|Strict regulation of food additives protects consumers.|rule, control
legislation|noun|perundang-undangan|New legislation requires warning labels on cigarettes.|law, statute
enforcement|noun|penegakan|Laws are useless without proper enforcement.|implementation, application
implementation|noun|implementasi, pelaksanaan|Implementation of the program was slow in remote areas.|execution, carrying out
evaluation|noun|evaluasi|An independent evaluation measured the program's impact.|assessment, appraisal
monitoring|noun|pemantauan|Monitoring of indicators showed steady progress.|tracking, supervision
indicator|noun|indikator|Maternal mortality is a key indicator of health system quality.|measure, sign
benchmark|noun|tolok ukur|The ministry set a benchmark of one doctor per 1,000 people.|standard, reference point
workforce|noun|tenaga kerja|The health workforce is unevenly distributed across islands.|staff, personnel
shortage|noun|kekurangan|There is a severe shortage of midwives in eastern provinces.|lack, deficit
referral|noun|rujukan|The referral system sends complex cases to district hospitals.|transfer, recommendation
infrastructure|noun|infrastruktur|Poor road infrastructure delays emergency care.|facilities, framework
procurement|noun|pengadaan|Transparent procurement lowers the cost of medicines.|purchasing, acquisition
supply chain|noun|rantai pasok|Vaccines require a cold supply chain from factory to clinic.|logistics, distribution network
essential medicines|noun|obat esensial|Essential medicines should be available and affordable.|basic drugs, core medicines
affordability|noun|keterjangkauan biaya|Affordability remains the main barrier to care.|cost, accessibility
accessibility|noun|aksesibilitas, kemudahan akses|Mobile clinics improve accessibility for island residents.|availability, reach
utilization|noun|pemanfaatan|Utilization of antenatal care rose after fees were removed.|use, usage
efficiency|noun|efisiensi|Digital records improved the efficiency of clinics.|productivity, effectiveness
sustainability|noun|keberlanjutan|Donor programs often struggle with sustainability.|continuity, viability
partnership|noun|kemitraan|A public-private partnership built new hospitals.|collaboration, alliance
multisectoral|adj|lintas sektor|Stunting requires a multisectoral response.|cross-sector, interdepartmental
mandate|noun|mandat, amanat|The agency has a mandate to protect food safety.|authority, order
guideline|noun|pedoman|National guidelines recommend six months of exclusive breastfeeding.|recommendation, protocol
protocol|noun|protokol, prosedur baku|Nurses followed a strict infection control protocol.|procedure, standard
priority setting|noun|penentuan prioritas|Priority setting is vital when budgets are limited.|ranking, prioritization
health promotion|noun|promosi kesehatan|Health promotion encourages people to control their own health.|health education, wellness promotion
telemedicine|noun|telemedisin|Telemedicine connects village clinics with specialists.|telehealth, remote consultation
#Gizi, Ibu & Anak
nutrition|noun|gizi, nutrisi|Good nutrition in the first 1,000 days shapes lifelong health.|nourishment, diet
malnutrition|noun|malnutrisi, gizi salah|Malnutrition includes both undernutrition and obesity.|poor nutrition, undernourishment
undernutrition|noun|gizi kurang|Undernutrition weakens the immune system.|underfeeding, deficiency
stunting|noun|stunting, tengkes (pendek akibat gizi kronis)|Stunting is caused by chronic undernutrition in early childhood.|growth faltering, chronic malnutrition
wasting|noun|wasting, gizi kurus (berat badan rendah menurut tinggi)|Wasting signals acute food shortage or illness.|acute malnutrition, emaciation
micronutrient|noun|zat gizi mikro|Iron and iodine are essential micronutrients.|vitamin, mineral
deficiency|noun|defisiensi, kekurangan|Vitamin A deficiency can cause blindness.|lack, insufficiency
anemia|noun|anemia|Anemia is common among pregnant women in the region.|iron deficiency, low hemoglobin
fortification|noun|fortifikasi|Salt fortification with iodine prevents goiter.|enrichment, supplementation
supplementation|noun|suplementasi|Iron supplementation is offered at every antenatal visit.|supplement provision, addition
breastfeeding|noun|menyusui (ASI)|Exclusive breastfeeding protects babies from diarrhea.|nursing, lactation
complementary feeding|noun|MP-ASI, makanan pendamping|Complementary feeding should start at six months.|weaning food, solid feeding
antenatal|adj|antenatal, selama kehamilan|Women should attend at least six antenatal visits.|prenatal, pregnancy
postnatal|adj|pascapersalinan|Postnatal checks detect bleeding and infection early.|postpartum, after birth
maternal|adj|berkaitan dengan ibu|Maternal health improved after more midwives were trained.|motherly, of mothers
neonatal|adj|neonatal, bayi baru lahir|Most neonatal deaths occur in the first week of life.|newborn, perinatal
infant|noun|bayi|Infants need protection from smoke and pollution.|baby, newborn
birth weight|noun|berat badan lahir|Low birth weight increases the risk of infant death.|weight at birth, newborn weight
fertility rate|noun|angka kelahiran total|The fertility rate has fallen to about two children per woman.|birth rate, TFR
contraception|noun|kontrasepsi|Access to contraception allows couples to plan families.|birth control, family planning
family planning|noun|keluarga berencana|Family planning programs reduced maternal deaths.|birth control, contraception
midwife|noun|bidan|A trained midwife attended the delivery.|birth attendant, nurse-midwife
skilled birth attendant|noun|tenaga persalinan terlatih|Every birth should be attended by a skilled birth attendant.|trained attendant, professional midwife
growth monitoring|noun|pemantauan pertumbuhan|Posyandu volunteers carry out monthly growth monitoring.|growth tracking, child weighing
diet|noun|pola makan|A diet high in salt raises blood pressure.|eating pattern, food intake
calorie|noun|kalori|Sugary drinks contain many calories but little nutrition.|energy unit, kcal
processed food|noun|makanan olahan|Highly processed food is linked to obesity.|packaged food, junk food
food security|noun|ketahanan pangan|Droughts threaten food security in farming regions.|food supply, food availability
dietary|adj|berkaitan dengan pola makan|Dietary guidelines recommend more vegetables.|nutritional, food-related
adolescent|noun|remaja|Adolescents need iron and calcium for growth.|teenager, youth
early childhood development|noun|perkembangan anak usia dini|Early childhood development depends on nutrition and stimulation.|ECD, early development
#Penyakit & Pencegahan
pathogen|noun|patogen, kuman penyebab penyakit|The pathogen spreads through contaminated water.|germ, microbe
virus|noun|virus|The virus mutates quickly, making vaccines harder to design.|pathogen, infection
bacterium|noun|bakteri (tunggal)|The bacterium causing tuberculosis grows very slowly.|germ, microbe
vector|noun|vektor (pembawa penyakit)|Mosquitoes are the vector for dengue and malaria.|carrier, transmitter
host|noun|inang|Humans are the only host of the measles virus.|carrier, organism
incubation period|noun|masa inkubasi|The incubation period of dengue is four to ten days.|latent period, latency
asymptomatic|adj|tanpa gejala|Many infected people are asymptomatic but still contagious.|symptom-free, silent
symptom|noun|gejala|Fever and rash are common symptoms of dengue.|sign, indication
diagnosis|noun|diagnosis|Early diagnosis improves survival from cancer.|identification, detection
prognosis|noun|prognosis, perkiraan perjalanan penyakit|The prognosis is good if treatment starts early.|outlook, forecast
chronic|adj|kronis, menahun|Chronic diseases require long-term management.|long-lasting, persistent
acute|adj|akut, mendadak|Acute respiratory infections are common in young children.|sudden, severe
fatal|adj|fatal, mematikan|Untreated rabies is almost always fatal.|deadly, lethal
lethal|adj|mematikan|The lethal dose of the chemical is very small.|deadly, fatal
susceptible|adj|rentan, mudah terkena|Malnourished children are more susceptible to infection.|vulnerable, prone
immune system|noun|sistem imun|Sleep and nutrition support the immune system.|body defenses, immunity
antibody|noun|antibodi|Vaccines train the body to produce antibodies.|immunoglobulin, defense protein
antibiotic|noun|antibiotik|Antibiotics do not work against viruses.|antibacterial, drug
antimicrobial resistance|noun|resistansi antimikroba (AMR)|Overuse of antibiotics drives antimicrobial resistance.|drug resistance, AMR
tuberculosis|noun|tuberkulosis (TB)|Indonesia has one of the highest tuberculosis burdens in the world.|TB, consumption
malaria|noun|malaria|Bed nets treated with insecticide reduce malaria.|marsh fever, plasmodium infection
dengue|noun|demam berdarah dengue (DBD)|Dengue cases rise after heavy rain.|dengue fever, breakbone fever
diarrhea|noun|diare|Oral rehydration salts save children with diarrhea.|loose stools, gastroenteritis
respiratory|adj|berkaitan dengan pernapasan|Air pollution causes respiratory problems.|breathing, pulmonary
cardiovascular|adj|kardiovaskular (jantung & pembuluh darah)|Exercise lowers the risk of cardiovascular disease.|heart, circulatory
diabetes|noun|diabetes|Type 2 diabetes is closely linked to obesity.|high blood sugar, diabetes mellitus
cancer|noun|kanker|Tobacco causes several types of cancer.|malignancy, tumor
stroke|noun|stroke|A stroke occurs when blood flow to the brain is blocked.|brain attack, cerebrovascular accident
injury|noun|cedera|Road traffic injuries kill many young people.|harm, wound
disability|noun|disabilitas|Accessible buildings help people with disabilities.|impairment, handicap
rehabilitation|noun|rehabilitasi|Physical rehabilitation helps patients walk again after a stroke.|recovery, therapy
palliative care|noun|perawatan paliatif|Palliative care relieves pain at the end of life.|comfort care, hospice care
eradicate|verb|memberantas sampai habis|Smallpox was eradicated in 1980.|eliminate, wipe out
eliminate|verb|mengeliminasi, menghilangkan|The country aims to eliminate malaria by 2030.|remove, get rid of
contain|verb|menahan, membendung (penyebaran)|Officials moved quickly to contain the outbreak.|control, curb
mitigate|verb|meringankan, memitigasi|Shade and water can mitigate the effects of extreme heat.|reduce, alleviate
curb|verb|mengekang, menekan|Taxes help curb sugar consumption.|restrain, limit
detect|verb|mendeteksi|Rapid tests detect malaria in fifteen minutes.|discover, identify
isolate|verb|mengisolasi|Patients with TB were isolated until no longer infectious.|separate, quarantine
relapse|noun|kambuh|Stopping treatment early can cause a relapse.|recurrence, setback
adherence|noun|kepatuhan (minum obat)|Treatment adherence is critical for curing TB.|compliance, observance
side effect|noun|efek samping|Mild fever is a common side effect of vaccination.|adverse effect, reaction
#Kesehatan Lingkungan & Kerja
environmental health|noun|kesehatan lingkungan|Environmental health covers water, air, food and housing.|public sanitation, environmental hygiene
air pollution|noun|polusi udara|Air pollution in Jakarta often exceeds safe limits.|smog, air contamination
particulate matter|noun|partikulat (PM2.5/PM10)|Fine particulate matter penetrates deep into the lungs.|PM2.5, fine particles
contaminate|verb|mencemari|Factory waste contaminated the river.|pollute, poison
toxic|adj|beracun|Lead is toxic, especially to children.|poisonous, harmful
hazard|noun|bahaya|Chemical spills are a major workplace hazard.|danger, risk
hazardous waste|noun|limbah berbahaya (B3)|Hospitals must dispose of hazardous waste safely.|toxic waste, dangerous refuse
occupational|adj|berkaitan dengan pekerjaan|Occupational diseases include hearing loss and asthma.|work-related, job-related
ergonomic|adj|ergonomis|Ergonomic chairs reduce back pain among office workers.|comfortable, body-friendly
protective equipment|noun|alat pelindung diri (APD)|Health workers need protective equipment such as masks and gowns.|PPE, safety gear
heatwave|noun|gelombang panas|The heatwave led to a spike in hospital admissions.|heat spell, hot spell
climate-sensitive|adj|peka terhadap iklim|Dengue is a climate-sensitive disease.|weather-dependent, climate-affected
drinking water|noun|air minum|Safe drinking water prevents many diseases.|potable water, clean water
waste management|noun|pengelolaan sampah/limbah|Poor waste management attracts rats and flies.|refuse handling, garbage disposal
open defecation|noun|buang air besar sembarangan (BABS)|Ending open defecation reduces stunting.|unsafe sanitation, open toilet use
water-borne|adj|ditularkan melalui air|Cholera is a water-borne disease.|waterborne, water-transmitted
food-borne|adj|ditularkan melalui makanan|Food-borne illness often comes from undercooked meat.|foodborne, food-related
pesticide|noun|pestisida|Farmers should wear gloves when spraying pesticide.|insecticide, chemical spray
noise|noun|kebisingan|Chronic noise exposure raises stress levels.|din, racket
overcrowding|noun|kepadatan berlebih|Overcrowding in prisons speeds the spread of TB.|congestion, crowding
urbanization|noun|urbanisasi|Rapid urbanization strains water and sanitation systems.|urban growth, city expansion
One Health|noun|One Health (kesehatan manusia-hewan-lingkungan)|The One Health approach links human, animal and environmental health.|integrated health, holistic health
zoonotic|adj|zoonosis, menular dari hewan|Many new diseases are zoonotic in origin.|animal-borne, zoonosis-related
#Metode Riset & Penulisan Ilmiah
hypothesis|noun|hipotesis|The data supported the researchers' hypothesis.|theory, assumption
methodology|noun|metodologi|The methodology section explains how data were collected.|method, approach
qualitative|adj|kualitatif|Qualitative interviews explored why mothers stopped breastfeeding.|descriptive, non-numerical
quantitative|adj|kuantitatif|Quantitative data were analyzed with statistical software.|numerical, statistical
mixed methods|noun|metode campuran|A mixed methods design combined surveys and interviews.|combined approach, multi-method
questionnaire|noun|kuesioner|Participants completed a questionnaire about their diet.|survey form, survey
focus group|noun|diskusi kelompok terarah (FGD)|Focus groups revealed concerns about vaccine safety.|group discussion, FGD
informed consent|noun|persetujuan setelah penjelasan|Every participant gave informed consent before joining.|permission, agreement
ethical approval|noun|persetujuan etik|The study received ethical approval from the university committee.|ethics clearance, ethics permission
confidentiality|noun|kerahasiaan|Researchers must protect the confidentiality of patient data.|privacy, secrecy
pilot study|noun|studi pendahuluan|A pilot study tested the questionnaire on twenty people.|trial run, feasibility study
data collection|noun|pengumpulan data|Data collection took place over six months.|gathering data, fieldwork
fieldwork|noun|kerja lapangan|Fieldwork in remote villages required boats and motorbikes.|field research, on-site study
literature review|noun|tinjauan pustaka|The literature review identified gaps in previous research.|review of studies, background research
research gap|noun|celah penelitian|The proposal clearly states the research gap it will address.|knowledge gap, unanswered question
objective|noun|tujuan|The main objective is to measure the effect of the program.|aim, goal
framework|noun|kerangka kerja|The study used a social-ecological framework.|model, structure
findings|noun|temuan|The findings suggest that cost is the main barrier.|results, discoveries
limitation|noun|keterbatasan|One limitation is the small sample size.|weakness, constraint
implication|noun|implikasi|The findings have important implications for policy.|consequence, significance
recommendation|noun|rekomendasi|The report ends with five recommendations.|suggestion, proposal
abstract|noun|abstrak (ringkasan karya ilmiah)|The abstract summarizes the study in 250 words.|summary, synopsis
peer review|noun|tinjauan sejawat|The article was revised after peer review.|expert evaluation, refereeing
publish|verb|menerbitkan|She published her thesis in an international journal.|release, print
citation|noun|sitasi, kutipan rujukan|Every citation must appear in the reference list.|reference, quotation
plagiarism|noun|plagiarisme|Plagiarism can lead to expulsion from the program.|copying, theft of ideas
thesis|noun|tesis|Her master's thesis examined stunting in West Java.|dissertation, research paper
dissertation|noun|disertasi|The doctoral dissertation took four years to complete.|thesis, treatise
supervisor|noun|pembimbing|My supervisor gave detailed comments on each chapter.|advisor, mentor
proposal|noun|proposal|Applicants must submit a two-page research proposal.|plan, outline
fund|verb|mendanai|The study was funded by a national scholarship.|finance, sponsor
grant|noun|hibah|The team won a grant to study air pollution.|award, funding
scholarship|noun|beasiswa|She received a scholarship to study public health abroad.|bursary, award
statement of purpose|noun|esai tujuan studi (motivation letter)|Your statement of purpose should explain your career goals.|personal statement, motivation letter
letter of recommendation|noun|surat rekomendasi|Two letters of recommendation are required.|reference letter, referee report
interdisciplinary|adj|interdisipliner|Public health is an interdisciplinary field.|cross-disciplinary, multidisciplinary
empirical|adj|empiris|The claim needs empirical evidence.|observed, experimental
robust|adj|kuat, kokoh (hasil/metode)|The results were robust across all age groups.|strong, solid
replicate|verb|mereplikasi, mengulang|Other teams failed to replicate the experiment.|repeat, reproduce
#IELTS \xB7 Pendidikan
curriculum|noun|kurikulum|The national curriculum was revised to include coding.|syllabus, program of study
tuition fee|noun|biaya kuliah|Tuition fees have risen sharply in recent years.|school fee, course fee
compulsory|adj|wajib|Physical education is compulsory in primary schools.|mandatory, required
literacy|noun|kemampuan baca-tulis|Adult literacy programs help parents read to their children.|reading ability, education
numeracy|noun|kemampuan berhitung|Numeracy skills are essential for daily life.|mathematical ability, arithmetic skills
rote learning|noun|belajar hafalan|Critics say rote learning discourages creativity.|memorization, learning by heart
critical thinking|noun|berpikir kritis|Universities aim to develop critical thinking.|analytical thinking, reasoning
vocational|adj|vokasi, kejuruan|Vocational training prepares students for skilled jobs.|occupational, technical
extracurricular|adj|ekstrakurikuler|Extracurricular activities build teamwork skills.|after-school, non-academic
distance learning|noun|pembelajaran jarak jauh|Distance learning expanded rapidly during the pandemic.|online learning, e-learning
academic achievement|noun|prestasi akademik|Sleep affects academic achievement.|school performance, attainment
dropout|noun|putus sekolah|Poverty is a major cause of school dropout.|leaver, withdrawal
peer pressure|noun|tekanan teman sebaya|Peer pressure can lead teenagers to start smoking.|social pressure, influence of friends
gifted|adj|berbakat|Gifted students may need extra challenges.|talented, able
mixed-ability|adj|kemampuan campuran (kelas)|Teaching mixed-ability classes requires flexibility.|heterogeneous, varied-level
tertiary education|noun|pendidikan tinggi|Tertiary education is becoming more accessible.|higher education, university education
lifelong learning|noun|belajar sepanjang hayat|Lifelong learning helps workers adapt to new technology.|continuing education, adult learning
discipline|noun|disiplin; cabang ilmu|Strict discipline does not always improve behavior.|self-control, field
assessment|noun|penilaian, asesmen|Continuous assessment reduces exam stress.|evaluation, testing
#IELTS \xB7 Pekerjaan & Ekonomi
unemployment|noun|pengangguran|Youth unemployment is a concern in many countries.|joblessness, lack of work
job satisfaction|noun|kepuasan kerja|Job satisfaction depends on more than salary.|work fulfillment, contentment
work-life balance|noun|keseimbangan kerja-hidup|Flexible hours improve work-life balance.|balance, harmony
remote working|noun|kerja jarak jauh|Remote working saves commuting time.|working from home, telecommuting
productivity|noun|produktivitas|Breaks during the day can increase productivity.|efficiency, output
promotion|noun|kenaikan jabatan; promosi|She received a promotion after two years.|advancement, upgrade
redundant|adj|diberhentikan (PHK); berlebihan|Hundreds of workers were made redundant.|laid off, superfluous
automation|noun|otomatisasi|Automation may replace many routine jobs.|mechanization, computerization
gig economy|noun|ekonomi serabutan/gig|Ride-hailing drivers are part of the gig economy.|freelance economy, platform work
entrepreneur|noun|wirausahawan|Young entrepreneurs started many digital businesses.|business founder, start-up owner
minimum wage|noun|upah minimum|The minimum wage rises every year.|lowest pay, base wage
income inequality|noun|ketimpangan pendapatan|Income inequality has widened in many cities.|wealth gap, economic disparity
consumerism|noun|konsumerisme|Advertising fuels consumerism.|materialism, consumption culture
recession|noun|resesi|Many firms closed during the recession.|downturn, slump
inflation|noun|inflasi|High inflation reduces the value of savings.|price rises, rising costs
invest|verb|berinvestasi|Governments should invest in public transport.|fund, put money into
cost of living|noun|biaya hidup|The cost of living in big cities is very high.|living expenses, expenses
#IELTS \xB7 Masyarakat, Keluarga & Kriminalitas
aging population|noun|populasi menua|An aging population increases demand for health care.|elderly population, graying society
nuclear family|noun|keluarga inti|The nuclear family is now more common than the extended family.|immediate family, small family
extended family|noun|keluarga besar|Many children are raised by the extended family.|relatives, wider family
generation gap|noun|kesenjangan generasi|The generation gap is clear in attitudes to technology.|age gap, cultural divide
upbringing|noun|cara dibesarkan, pola asuh|A strict upbringing shaped his values.|parenting, raising
role model|noun|panutan|Parents are the first role models for children.|example, idol
social cohesion|noun|kohesi sosial|Community festivals promote social cohesion.|unity, togetherness
crime rate|noun|angka kriminalitas|Better street lighting lowered the crime rate.|level of crime, offending rate
juvenile delinquency|noun|kenakalan remaja|Sports programs can reduce juvenile delinquency.|youth crime, teenage offending
offender|noun|pelaku kejahatan|Young offenders need education, not just punishment.|criminal, wrongdoer
deterrent|noun|pencegah, efek jera|Harsh sentences may not be an effective deterrent.|disincentive, discouragement
rehabilitate|verb|merehabilitasi|Prisons should rehabilitate offenders.|reform, restore
imprisonment|noun|hukuman penjara|Imprisonment is costly for taxpayers.|incarceration, detention
law enforcement|noun|penegakan hukum|Law enforcement agencies use cameras to track speeding.|police, policing
homelessness|noun|tunawisma|Rising rents have increased homelessness.|rooflessness, lack of housing
immigration|noun|imigrasi|Immigration brings cultural diversity.|migration, settlement
gender equality|noun|kesetaraan gender|Gender equality in pay is still a long way off.|equal rights, gender parity
discrimination|noun|diskriminasi|Laws protect workers from discrimination.|prejudice, bias
volunteer|verb|menjadi relawan|Students volunteer at local health posts.|offer help, serve freely
charity|noun|amal; lembaga amal|The charity funds clean water projects.|nonprofit, donation
#IELTS \xB7 Teknologi & Media
social media|noun|media sosial|Social media spreads health misinformation quickly.|online platforms, social networks
misinformation|noun|misinformasi, informasi keliru|Misinformation about vaccines reduced uptake.|false information, disinformation
privacy|noun|privasi|Health apps raise concerns about data privacy.|confidentiality, secrecy
cybercrime|noun|kejahatan siber|Cybercrime costs businesses billions.|online crime, hacking
screen time|noun|waktu layar|Too much screen time affects children's sleep.|device use, time online
artificial intelligence|noun|kecerdasan buatan|Artificial intelligence can read X-rays quickly.|AI, machine intelligence
digital divide|noun|kesenjangan digital|The digital divide leaves rural students behind.|technology gap, access gap
innovation|noun|inovasi|Innovation in diagnostics has saved many lives.|invention, breakthrough
addictive|adj|membuat kecanduan|Online games can be addictive.|habit-forming, compulsive
mass media|noun|media massa|Mass media shape public opinion.|press, broadcasting
advertising|noun|periklanan|Advertising unhealthy food to children should be banned.|marketing, promotion
wearable|noun|perangkat yang dikenakan|Wearables track heart rate and sleep.|smartwatch, fitness tracker
#IELTS \xB7 Pariwisata & Globalisasi
globalization|noun|globalisasi|Globalization has made products cheaper.|internationalization, integration
tourism|noun|pariwisata|Tourism is vital to Bali's economy.|travel industry, sightseeing
ecotourism|noun|ekowisata|Ecotourism funds the protection of national parks.|green tourism, sustainable tourism
mass tourism|noun|pariwisata massal|Mass tourism can damage fragile environments.|overtourism, crowded tourism
cultural heritage|noun|warisan budaya|Temples are part of the nation's cultural heritage.|tradition, legacy
cultural identity|noun|identitas budaya|Language is central to cultural identity.|heritage, sense of belonging
multinational|adj|multinasional|Multinational companies employ millions worldwide.|international, global
carbon footprint|noun|jejak karbon|Flying increases your carbon footprint.|carbon emissions, environmental impact
renewable energy|noun|energi terbarukan|Renewable energy reduces air pollution.|clean energy, green power
deforestation|noun|deforestasi, penggundulan hutan|Deforestation increases the risk of floods.|forest clearance, logging
biodiversity|noun|keanekaragaman hayati|Indonesia has remarkable biodiversity.|variety of life, biological diversity
congestion|noun|kemacetan|Traffic congestion wastes hours every day.|traffic jam, gridlock
#IELTS Task 1 \xB7 Tren & Grafik
fluctuate|verb|naik-turun, berfluktuasi|The price of rice fluctuated throughout the year.|vary, rise and fall
plummet|verb|anjlok tajam|Sales plummeted after the scandal.|plunge, crash
soar|verb|melonjak|House prices soared in the 2010s.|rocket, surge
surge|noun|lonjakan|There was a surge in demand for masks.|rise, spike
peak|verb|mencapai puncak|Visitor numbers peaked in July.|top out, reach a high
plateau|verb|stagnan setelah naik/turun|Growth plateaued at around 5 percent.|level off, stabilize
level off|verb|mendatar, stabil|The birth rate leveled off after 2015.|stabilize, flatten
dip|noun|penurunan kecil|There was a slight dip in sales in March.|fall, drop
gradual|adj|bertahap, perlahan|There was a gradual increase in temperatures.|steady, slow
steady|adj|stabil, teratur|The figure showed a steady decline.|constant, consistent
sharp|adj|tajam (perubahan)|There was a sharp rise in unemployment.|steep, sudden
marginal|adj|sangat kecil, marjinal|There was only a marginal change in costs.|slight, minimal
considerable|adj|cukup besar|A considerable proportion of adults smoke.|substantial, significant
respectively|adv|secara berurutan|Men and women spent 3 and 5 hours respectively.|in that order, correspondingly
account for|verb|mencakup sebesar (porsi)|Rice accounts for 40 percent of spending.|make up, represent
constitute|verb|merupakan, membentuk|Women constitute half of the workforce.|make up, form
outnumber|verb|melebihi jumlah|Female students outnumber male students.|exceed, surpass
overtake|verb|menyalip|Online sales overtook store sales in 2022.|surpass, pass
in contrast|phrase|sebaliknya|In contrast, rural areas saw little change.|by contrast, on the other hand
whereas|conj|sedangkan|Coffee sales rose, whereas tea sales fell.|while, but
approximately|adv|kira-kira|Approximately half of the respondents agreed.|about, roughly
a fraction of|phrase|sebagian kecil dari|Only a fraction of the budget went to prevention.|a small part of, a portion of
majority|noun|mayoritas|The majority of patients were women.|most, greater part
minority|noun|minoritas|A minority of schools offer meals.|small number, lesser part
twofold|adj|dua kali lipat|There was a twofold increase in cases.|double, two times
proportionally|adv|secara proporsional|Spending rose proportionally with income.|correspondingly, in proportion
trend|noun|tren, kecenderungan|The overall trend was upward.|pattern, tendency
overall|adv|secara keseluruhan|Overall, the number of tourists increased.|in general, on the whole
#Frasa Esai & Speaking
to what extent|phrase|sejauh mana|To what extent do you agree with this statement?|how far, in what degree
it is widely believed that|phrase|secara luas diyakini bahwa|It is widely believed that exercise improves mood.|many people think, it is commonly held
on the one hand|phrase|di satu sisi|On the one hand, taxes reduce smoking.|firstly, from one perspective
a case in point|phrase|contoh yang tepat|Singapore is a case in point.|a good example, an illustration
in the long run|phrase|dalam jangka panjang|Prevention saves money in the long run.|eventually, over time
by and large|phrase|pada umumnya|By and large, the policy has worked.|generally, mostly
far-reaching|adj|berdampak luas|The reform will have far-reaching consequences.|extensive, wide-ranging
detrimental|adj|merugikan|Smoking is detrimental to health.|harmful, damaging
beneficial|adj|bermanfaat|Regular exercise is beneficial for mental health.|helpful, advantageous
outweigh|verb|lebih besar daripada|The benefits outweigh the drawbacks.|exceed, surpass
drawback|noun|kekurangan, kelemahan|One drawback of online learning is isolation.|disadvantage, downside
pressing|adj|mendesak|Air pollution is a pressing issue.|urgent, critical
tackle|verb|menangani|Governments must tackle obesity.|address, deal with
alleviate|verb|meringankan|Free meals alleviate child hunger.|ease, relieve
exacerbate|verb|memperburuk|Poverty exacerbates health problems.|worsen, aggravate
ensure|verb|memastikan|Governments must ensure access to clean water.|guarantee, make sure
foster|verb|menumbuhkan, memupuk|Sports foster teamwork.|encourage, promote
hinder|verb|menghambat|Lack of money hinders research.|obstruct, impede
inevitable|adj|tak terelakkan|Some job losses are inevitable.|unavoidable, certain
paramount|adj|terpenting|Patient safety is paramount.|supreme, most important
I would argue that|phrase|saya berpendapat bahwa|I would argue that prevention matters most.|I believe, in my view
to sum up|phrase|singkatnya, kesimpulannya|To sum up, both sides have merit.|in conclusion, in summary
that's a tricky question|phrase|itu pertanyaan yang sulit (memberi waktu berpikir)|That's a tricky question, but I think...|good question, let me think
off the top of my head|phrase|secara spontan, tanpa berpikir lama|Off the top of my head, I'd say three times a week.|offhand, without checking
as far as I'm concerned|phrase|menurut saya|As far as I'm concerned, health is wealth.|in my opinion, personally
`;

// src/content/vocab.js
var VOCAB_RAW = `
#Akademik Umum
abandon|verb|meninggalkan, menghentikan|The researchers had to abandon the project due to lack of funding.|give up, desert
abstract|adj|abstrak, tidak konkret|Justice is an abstract concept that is difficult to define.|theoretical, conceptual
accelerate|verb|mempercepat|Higher temperatures accelerate the chemical reaction.|speed up, hasten
accommodate|verb|menampung; menyesuaikan|The new hall can accommodate 500 students.|house, hold
accumulate|verb|mengumpulkan, menumpuk|Sediment accumulates at the bottom of the lake.|collect, gather
accurate|adj|akurat, tepat|The thermometer gives accurate readings.|precise, exact
acquire|verb|memperoleh|Children acquire language remarkably quickly.|obtain, gain
adapt|verb|beradaptasi, menyesuaikan|Some species adapt quickly to new environments.|adjust, modify
adequate|adj|memadai, cukup|The plants did not receive adequate sunlight.|sufficient, enough
adjacent|adj|bersebelahan|The library is adjacent to the science building.|neighboring, next to
advocate|verb|mendukung, menganjurkan|Many doctors advocate regular exercise.|support, recommend
affect|verb|memengaruhi|Lack of sleep can affect memory.|influence, impact
aggregate|noun|jumlah total, agregat|The aggregate of all scores determines the winner.|total, sum
allocate|verb|mengalokasikan|The university allocated more funds to research.|assign, distribute
alter|verb|mengubah|Climate change may alter migration patterns.|change, modify
alternative|noun|alternatif, pilihan lain|Solar power is an alternative to fossil fuels.|option, substitute
ambiguous|adj|ambigu, bermakna ganda|The instructions were ambiguous and confused everyone.|unclear, vague
analogy|noun|analogi, perbandingan|The teacher used an analogy to explain electricity.|comparison, parallel
anticipate|verb|mengantisipasi, memperkirakan|Scientists anticipate a rise in sea levels.|expect, foresee
apparent|adj|jelas, nyata; tampaknya|It soon became apparent that the theory was wrong.|obvious, evident
approximate|adj|kira-kira, perkiraan|The approximate age of the fossil is 10,000 years.|rough, estimated
arbitrary|adj|sembarang, sewenang-wenang|The boundaries were drawn in an arbitrary way.|random, unreasoned
assert|verb|menegaskan|The author asserts that education reduces poverty.|claim, maintain
assess|verb|menilai|Teachers assess students through exams and projects.|evaluate, judge
assume|verb|berasumsi, menganggap|Early scientists assumed the Earth was flat.|suppose, presume
attribute|verb|menghubungkan (sebagai penyebab)|Experts attribute the decline to habitat loss.|ascribe, credit
authentic|adj|asli, autentik|The museum confirmed the painting was authentic.|genuine, real
bias|noun|bias, prasangka|The survey results showed a clear bias.|prejudice, partiality
brief|adj|singkat|The professor gave a brief introduction.|short, concise
capacity|noun|kapasitas, kemampuan|The stadium has a capacity of 40,000.|volume, ability
cease|verb|berhenti|The factory ceased production in 1980.|stop, end
coherent|adj|runtut, masuk akal|Her essay presented a coherent argument.|logical, consistent
coincide|verb|bersamaan; sesuai|The festival coincides with the harvest season.|concur, correspond
collapse|verb|runtuh|The ancient bridge collapsed during the flood.|fall down, crumble
compatible|adj|cocok, sesuai|The software is compatible with most computers.|consistent, suitable
compensate|verb|mengganti rugi; mengimbangi|Some animals compensate for poor eyesight with a strong sense of smell.|offset, make up for
compile|verb|menyusun, menghimpun|The students compiled data from several sources.|gather, assemble
complement|verb|melengkapi|The two theories complement each other.|complete, supplement
comprehensive|adj|menyeluruh, lengkap|The book provides a comprehensive history of the region.|thorough, complete
comprise|verb|terdiri atas|The committee comprises ten members.|consist of, include
conceive|verb|membayangkan; merancang|Scientists conceived a new way to store energy.|devise, imagine
concentrate|verb|memusatkan; berkonsentrasi|Most of the population is concentrated near the coast.|focus, gather
concept|noun|konsep|The concept of gravity was explained by Newton.|idea, notion
conclude|verb|menyimpulkan|The study concluded that diet affects mood.|deduce, infer
concurrent|adj|bersamaan|The two events were concurrent.|simultaneous, parallel
conduct|verb|melakukan; menghantarkan|The team conducted an experiment on bees.|carry out, perform
confine|verb|membatasi|The disease was confined to a small area.|restrict, limit
conform|verb|menyesuaikan diri, mematuhi|The building must conform to safety rules.|comply, obey
consequence|noun|akibat|Deforestation has serious consequences.|result, outcome
considerable|adj|cukup besar|The project required considerable effort.|substantial, significant
consistent|adj|konsisten|The results were consistent with earlier studies.|steady, compatible
constitute|verb|membentuk, merupakan|Women constitute half of the workforce.|make up, form
constrain|verb|membatasi, mengekang|Limited water constrains agriculture in the region.|restrict, limit
contemporary|adj|kontemporer, sezaman|Contemporary artists often use digital tools.|modern, current
contradict|verb|bertentangan dengan|The new evidence contradicts the old theory.|oppose, deny
contrast|noun|kontras, perbedaan|There is a sharp contrast between the two climates.|difference, distinction
contribute|verb|berkontribusi, menyumbang|Many factors contribute to obesity.|add to, play a part in
controversy|noun|kontroversi|The decision caused great controversy.|dispute, debate
convert|verb|mengubah, mengonversi|Plants convert sunlight into chemical energy.|transform, change
convince|verb|meyakinkan|The data convinced the committee to act.|persuade, assure
crucial|adj|sangat penting|Water is crucial for all living things.|vital, essential
cumulative|adj|kumulatif, bertambah terus|The cumulative effect of pollution is severe.|accumulated, increasing
decline|verb|menurun|The bird population declined sharply.|decrease, drop
deduce|verb|menyimpulkan (secara logis)|From the footprints, we can deduce the animal's size.|infer, conclude
demonstrate|verb|menunjukkan, membuktikan|The experiment demonstrates the effect of light on growth.|show, prove
denote|verb|menandakan, menunjukkan|A red flag denotes danger.|indicate, signify
derive|verb|berasal dari; memperoleh|Many English words derive from Latin.|originate, obtain
deteriorate|verb|memburuk|The old paintings deteriorated over time.|worsen, decay
deviate|verb|menyimpang|The results deviated from the predictions.|diverge, depart
diminish|verb|berkurang, mengecil|The pain diminished after a few hours.|decrease, lessen
discrete|adj|terpisah, berbeda|The process has three discrete stages.|separate, distinct
displace|verb|menggusur, memindahkan|The dam displaced thousands of residents.|relocate, remove
dispose|verb|membuang|Hospitals must dispose of waste safely.|discard, get rid of
distinct|adj|berbeda jelas|The two species are distinct from each other.|different, separate
distort|verb|memutarbalikkan, mendistorsi|The media sometimes distorts the facts.|twist, misrepresent
diverse|adj|beragam|The city has a diverse population.|varied, assorted
document|verb|mendokumentasikan|Researchers documented the behavior of the wolves.|record, chronicle
dominant|adj|dominan|English is the dominant language of science.|main, prevailing
dramatic|adj|dramatis, drastis|There was a dramatic increase in sales.|sharp, striking
duration|noun|durasi, lamanya|The duration of the course is six weeks.|length, period
elaborate|adj|rumit, terperinci|The Aztecs built elaborate temples.|complex, detailed
eliminate|verb|menghilangkan|The vaccine helped eliminate the disease.|remove, eradicate
emerge|verb|muncul|New problems emerged during the study.|appear, arise
emphasize|verb|menekankan|The report emphasizes the need for change.|stress, highlight
empirical|adj|empiris, berdasarkan pengamatan|The theory lacks empirical evidence.|observed, experimental
enable|verb|memungkinkan|The telescope enables astronomers to see distant galaxies.|allow, permit
encounter|verb|menjumpai|Explorers encountered many difficulties.|meet, face
enhance|verb|meningkatkan|Music can enhance concentration.|improve, boost
enormous|adj|sangat besar|Blue whales are enormous animals.|huge, immense
ensure|verb|memastikan|Regular checks ensure the machine works properly.|guarantee, make sure
entity|noun|entitas, kesatuan|The company is a separate legal entity.|unit, body
equivalent|adj|setara|One kilogram is equivalent to 1,000 grams.|equal, comparable
erode|verb|mengikis|Wind and water erode the rocks.|wear away, wear down
establish|verb|mendirikan; membuktikan|The college was established in 1850.|found, set up
estimate|verb|memperkirakan|Scientists estimate the age of the universe.|calculate, approximate
evaluate|verb|mengevaluasi|The panel evaluated each proposal.|assess, judge
eventual|adj|akhirnya, pada akhirnya|The eventual result was a new law.|final, ultimate
evident|adj|jelas, nyata|It was evident that the plan had failed.|obvious, clear
evolve|verb|berevolusi, berkembang|Birds evolved from small dinosaurs.|develop, progress
exceed|verb|melebihi|The cost exceeded the budget.|surpass, go beyond
exclude|verb|mengecualikan|The study excluded children under five.|leave out, omit
exhibit|verb|menunjukkan; memamerkan|The patients exhibited similar symptoms.|show, display
expand|verb|memperluas|The city expanded rapidly in the 1900s.|enlarge, extend
explicit|adj|eksplisit, tegas|The rules are explicit about late work.|clear, direct
exploit|verb|memanfaatkan; mengeksploitasi|Early settlers exploited the forests for timber.|use, take advantage of
extract|verb|mengekstrak, mengambil|Oil is extracted from beneath the seabed.|remove, draw out
facilitate|verb|memudahkan|Good lighting facilitates reading.|ease, assist
feasible|adj|layak, dapat dilakukan|The plan is technically feasible.|possible, practicable
finite|adj|terbatas|Fossil fuels are a finite resource.|limited, restricted
fluctuate|verb|berfluktuasi, naik turun|Prices fluctuate throughout the year.|vary, change
fundamental|adj|mendasar|Reading is a fundamental skill.|basic, essential
generate|verb|menghasilkan|Wind turbines generate electricity.|produce, create
hypothesis|noun|hipotesis|The experiment tested the hypothesis.|theory, assumption
identical|adj|identik, sama persis|Identical twins share the same DNA.|same, alike
illustrate|verb|mengilustrasikan, menggambarkan|The chart illustrates population growth.|show, depict
imply|verb|menyiratkan|His silence implied agreement.|suggest, hint
impose|verb|memberlakukan, membebankan|The government imposed new taxes.|enforce, levy
incentive|noun|insentif, dorongan|Bonuses are an incentive for workers.|motivation, encouragement
incidence|noun|tingkat kejadian|The incidence of the disease has fallen.|rate, occurrence
indicate|verb|menunjukkan|The data indicate a strong trend.|show, suggest
inevitable|adj|tak terelakkan|Change is inevitable.|unavoidable, certain
infer|verb|menyimpulkan|What can be inferred from the passage?|deduce, conclude
inherent|adj|melekat, bawaan|There are risks inherent in any surgery.|intrinsic, built-in
inhibit|verb|menghambat|Cold weather inhibits plant growth.|hinder, restrain
initial|adj|awal|The initial results were promising.|first, early
innovation|noun|inovasi|The printing press was a major innovation.|invention, new idea
integral|adj|integral, tak terpisahkan|Music is an integral part of the culture.|essential, basic
integrate|verb|memadukan|The course integrates theory and practice.|combine, merge
intense|adj|intens, kuat|The desert has intense heat.|extreme, strong
interpret|verb|menafsirkan|Scientists interpret the data differently.|explain, construe
intervene|verb|campur tangan|The government intervened to stop the strike.|interfere, step in
intrinsic|adj|hakiki, intrinsik|Gold has intrinsic value.|inherent, natural
invoke|verb|merujuk; memohon|The lawyer invoked an old law.|cite, call upon
isolate|verb|mengisolasi|Scientists isolated the virus.|separate, detach
justify|verb|membenarkan|How can you justify the cost?|defend, warrant
legitimate|adj|sah, wajar|The complaint was legitimate.|valid, lawful
likewise|adv|demikian pula|Plants need water; likewise, animals do.|similarly, also
maintain|verb|mempertahankan; menyatakan|Birds maintain a high body temperature.|keep, preserve
manipulate|verb|memanipulasi|The scientists manipulated one variable at a time.|handle, control
marginal|adj|kecil, sedikit|The change had only a marginal effect.|slight, minor
mature|adj|dewasa, matang|Mature trees produce more seeds.|adult, developed
mechanism|noun|mekanisme|Sweating is a cooling mechanism.|process, system
migrate|verb|bermigrasi|Many birds migrate south in winter.|move, relocate
minimal|adj|minimal, sangat kecil|The damage was minimal.|slight, least
modify|verb|memodifikasi|Farmers modified the crops to resist disease.|alter, adjust
monitor|verb|memantau|Nurses monitor the patients closely.|observe, track
notion|noun|gagasan, anggapan|The notion that the sun moves around the Earth was rejected.|idea, belief
nevertheless|adv|namun demikian|The task was hard; nevertheless, they finished.|however, still
numerous|adj|banyak sekali|The lake is home to numerous species.|many, countless
obscure|adj|samar, tidak jelas|The origin of the word is obscure.|unclear, unknown
obtain|verb|memperoleh|Researchers obtained samples from the river.|get, acquire
occur|verb|terjadi|Earthquakes occur along fault lines.|happen, take place
offset|verb|mengimbangi|Gains in one area offset losses in another.|balance, counteract
ongoing|adj|sedang berlangsung|The research is ongoing.|continuing, current
paradigm|noun|paradigma, model|The discovery created a new scientific paradigm.|model, framework
parallel|adj|sejajar; serupa|The road runs parallel to the river.|side by side, similar
persist|verb|bertahan, terus ada|The symptoms persisted for weeks.|continue, last
perspective|noun|perspektif, sudut pandang|The novel is told from a child's perspective.|viewpoint, outlook
phenomenon|noun|fenomena|Rainbows are a natural phenomenon.|event, occurrence
plausible|adj|masuk akal|Her explanation sounded plausible.|reasonable, believable
precede|verb|mendahului|Lightning precedes thunder.|come before, go before
precise|adj|tepat, persis|We need precise measurements.|exact, accurate
predominant|adj|paling utama|Rice is the predominant crop in the region.|main, chief
preliminary|adj|pendahuluan, awal|Preliminary tests showed positive results.|initial, introductory
presume|verb|menganggap|I presume the meeting is canceled.|assume, suppose
prevalent|adj|umum, meluas|The disease is prevalent in tropical areas.|widespread, common
principal|adj|utama|The principal cause of the fire was faulty wiring.|main, primary
prior|adj|sebelumnya|No prior experience is required.|previous, earlier
profound|adj|mendalam|The invention had a profound effect on society.|deep, great
prohibit|verb|melarang|Smoking is prohibited in the building.|forbid, ban
prominent|adj|terkemuka, menonjol|She is a prominent scientist.|famous, notable
proportion|noun|proporsi, bagian|A large proportion of students live on campus.|part, share
prospect|noun|prospek, kemungkinan|The prospect of rain worried the farmers.|possibility, outlook
pursue|verb|mengejar, menekuni|She pursued a career in medicine.|follow, seek
radical|adj|radikal, mendasar|The company made radical changes.|drastic, fundamental
random|adj|acak|Participants were chosen at random.|arbitrary, chance
rational|adj|rasional|There must be a rational explanation.|logical, reasonable
refine|verb|menyempurnakan; memurnikan|The scientists refined their methods.|improve, perfect
reinforce|verb|memperkuat|Steel bars reinforce the concrete.|strengthen, support
reject|verb|menolak|The committee rejected the proposal.|refuse, dismiss
reluctant|adj|enggan|He was reluctant to speak in public.|unwilling, hesitant
remarkable|adj|luar biasa|The plant has a remarkable ability to survive drought.|extraordinary, notable
render|verb|menjadikan; memberikan|The storm rendered the road useless.|make, cause to be
resemble|verb|menyerupai|The fossil resembles a modern crab.|look like, be similar to
reside|verb|tinggal, berada|Most of the population resides in cities.|live, dwell
resolve|verb|menyelesaikan|The two sides resolved their dispute.|settle, solve
restore|verb|memulihkan|Workers restored the old church.|repair, renew
retain|verb|mempertahankan, menyimpan|Clay soil retains water well.|keep, hold
reveal|verb|mengungkapkan|The study revealed surprising results.|show, disclose
rigid|adj|kaku|The rules were too rigid.|stiff, inflexible
scope|noun|cakupan|The scope of the research is limited.|range, extent
sequence|noun|urutan|The events happened in a sequence.|order, series
significant|adj|signifikan, penting|There was a significant change in temperature.|important, considerable
simulate|verb|menyimulasikan|The computer simulates a hurricane.|imitate, model
sole|adj|satu-satunya|She was the sole survivor.|only, single
sophisticated|adj|canggih, rumit|The device uses sophisticated technology.|advanced, complex
specify|verb|menyebutkan secara rinci|The contract specifies the delivery date.|state, define
stable|adj|stabil|The patient's condition is stable.|steady, secure
subsequent|adj|berikutnya|Subsequent studies confirmed the result.|following, later
substantial|adj|cukup besar|They received a substantial grant.|considerable, large
sufficient|adj|cukup|There is sufficient evidence to support the claim.|enough, adequate
superficial|adj|dangkal|The damage was only superficial.|shallow, surface
supplement|verb|menambah, melengkapi|She supplemented her income by tutoring.|add to, augment
suppress|verb|menekan, menahan|The medicine suppresses coughing.|restrain, hold back
sustain|verb|menopang; mempertahankan|The land cannot sustain a large population.|support, maintain
temporary|adj|sementara|The bridge is a temporary structure.|short-term, provisional
tendency|noun|kecenderungan|Prices have a tendency to rise.|inclination, trend
theory|noun|teori|The theory of evolution explains biodiversity.|hypothesis, explanation
thereby|adv|dengan demikian|He trained daily, thereby improving his speed.|thus, in that way
trace|verb|melacak|Historians traced the origins of the custom.|track, follow
transform|verb|mengubah bentuk|The caterpillar transforms into a butterfly.|change, convert
transition|noun|transisi, peralihan|The transition from farming to industry was slow.|change, shift
trigger|verb|memicu|Loud noises can trigger anxiety.|cause, set off
ultimate|adj|terakhir; utama|The ultimate goal is to cure the disease.|final, chief
undergo|verb|mengalami|The city underwent rapid change.|experience, go through
underlying|adj|mendasari|The underlying cause was poor planning.|basic, fundamental
undertake|verb|melaksanakan|The team undertook a long expedition.|carry out, embark on
uniform|adj|seragam|The temperature was uniform throughout the room.|consistent, even
unprecedented|adj|belum pernah terjadi|The city saw unprecedented growth.|unparalleled, new
utilize|verb|memanfaatkan|Farmers utilize river water for irrigation.|use, employ
valid|adj|sah, valid|The ticket is valid for one year.|legitimate, sound
vary|verb|beragam, bervariasi|Prices vary from store to store.|differ, change
vast|adj|sangat luas|The Sahara is a vast desert.|huge, immense
viable|adj|layak, dapat bertahan|Is the plan economically viable?|feasible, workable
vital|adj|vital, sangat penting|Vitamins are vital for health.|essential, crucial
whereas|conj|sedangkan|Some birds migrate, whereas others stay all year.|while, but
widespread|adj|tersebar luas|The use of smartphones is widespread.|common, prevalent
yield|verb|menghasilkan|The farm yields two crops a year.|produce, generate

#Biologi & Kesehatan
adaptation|noun|adaptasi|Thick fur is an adaptation to cold climates.|adjustment, modification
amphibian|noun|amfibi|Frogs are amphibians that live on land and in water.|-
antibody|noun|antibodi|The body produces antibodies to fight infection.|-
bacteria|noun|bakteri|Some bacteria are helpful to humans.|microbes, germs
camouflage|noun|kamuflase, penyamaran|The moth's camouflage hides it from birds.|disguise, concealment
carnivore|noun|karnivora, pemakan daging|Lions are carnivores.|meat-eater, predator
cell|noun|sel|All living things are made of cells.|-
chromosome|noun|kromosom|Humans have 46 chromosomes.|-
digest|verb|mencerna|Cows digest grass with four stomach chambers.|break down, absorb
dormant|adj|dorman, tidak aktif|Many seeds remain dormant during winter.|inactive, asleep
ecosystem|noun|ekosistem|Coral reefs are fragile ecosystems.|environment, habitat
embryo|noun|embrio|The embryo develops inside the egg.|-
endangered|adj|terancam punah|The tiger is an endangered species.|threatened, at risk
enzyme|noun|enzim|Enzymes speed up chemical reactions in the body.|catalyst
extinct|adj|punah|Dinosaurs became extinct 66 million years ago.|vanished, died out
fertilize|verb|membuahi; memupuk|Bees help fertilize flowers.|pollinate, enrich
fungus|noun|jamur|Mushrooms are a type of fungus.|mold, mushroom
gene|noun|gen|Eye color is controlled by genes.|-
habitat|noun|habitat, tempat hidup|The panda's natural habitat is bamboo forest.|home, environment
herbivore|noun|herbivora, pemakan tumbuhan|Deer are herbivores.|plant-eater
hibernate|verb|berhibernasi|Bears hibernate during the winter.|sleep through winter
immune|adj|kebal|After the vaccine, she was immune to the virus.|resistant, protected
inherit|verb|mewarisi|Children inherit traits from their parents.|receive, be born with
larva|noun|larva|A caterpillar is the larva of a butterfly.|grub
mammal|noun|mamalia|Whales are mammals, not fish.|-
metabolism|noun|metabolisme|Exercise increases metabolism.|-
microorganism|noun|mikroorganisme|Microorganisms can only be seen with a microscope.|microbe
mutation|noun|mutasi|A mutation in the gene caused the disease.|change, alteration
nutrient|noun|zat gizi, nutrisi|Plants absorb nutrients from the soil.|nourishment
organism|noun|organisme, makhluk hidup|Every organism needs energy.|living thing, creature
parasite|noun|parasit|The parasite lives inside its host.|-
photosynthesis|noun|fotosintesis|Leaves use photosynthesis to make food.|-
pollinate|verb|menyerbuki|Hummingbirds pollinate many flowers.|fertilize
predator|noun|pemangsa|The hawk is a predator of small mammals.|hunter
prey|noun|mangsa|Mice are prey for owls.|quarry, victim
primate|noun|primata|Chimpanzees are primates.|-
reproduce|verb|berkembang biak|Bacteria reproduce by dividing in two.|breed, multiply
species|noun|spesies|There are millions of insect species.|kind, type
symbiosis|noun|simbiosis|Clownfish and anemones live in symbiosis.|mutualism
toxic|adj|beracun|Some plants are toxic to cats.|poisonous, harmful
vertebrate|noun|vertebrata, bertulang belakang|Birds and fish are vertebrates.|-
symptom|noun|gejala|Fever is a common symptom of infection.|sign, indication
chronic|adj|kronis, menahun|She suffers from chronic back pain.|long-term, persistent

#Bumi & Geologi
boulder|noun|batu besar|A huge boulder blocked the trail.|rock, stone
canyon|noun|ngarai|The river carved a deep canyon.|gorge, ravine
continent|noun|benua|Africa is the second largest continent.|landmass
crust|noun|kerak (bumi)|The Earth's crust is thinnest under the oceans.|outer layer, shell
deposit|noun|endapan|Rich deposits of copper were found in the hills.|layer, accumulation
erosion|noun|erosi, pengikisan|Erosion slowly wears down mountains.|wearing away
eruption|noun|letusan|The eruption buried the town in ash.|outburst, explosion
fault|noun|patahan (geologi)|The city lies on a major fault.|fracture, crack
fossil|noun|fosil|Fossils show how life has changed.|remains
geyser|noun|geiser, sumber air panas menyembur|Old Faithful is a famous geyser.|hot spring
glacier|noun|gletser|Glaciers carved the valleys long ago.|ice sheet
groundwater|noun|air tanah|Wells draw groundwater to the surface.|underground water
igneous|adj|beku (batuan dari magma)|Granite is an igneous rock.|volcanic
lava|noun|lava|Lava flowed down the side of the volcano.|magma
layer|noun|lapisan|Each layer of rock represents a period of time.|stratum, level
magma|noun|magma|Magma rises from deep inside the Earth.|molten rock
mantle|noun|mantel (lapisan bumi)|The mantle lies between the crust and the core.|-
mineral|noun|mineral|Quartz is a common mineral.|ore
plateau|noun|dataran tinggi|Tibet is a high plateau.|tableland, highland
sediment|noun|sedimen, endapan|Rivers carry sediment to the sea.|deposit, silt
sedimentary|adj|sedimen (batuan)|Sandstone is a sedimentary rock.|-
seismic|adj|seismik, berkaitan gempa|Seismic activity increased before the eruption.|-
strata|noun|lapisan-lapisan batuan|The cliff shows many strata of rock.|layers
tectonic|adj|tektonik|Tectonic plates move a few centimeters each year.|-
terrain|noun|medan, permukaan tanah|The terrain was rocky and steep.|landscape, ground
tributary|noun|anak sungai|The Missouri is a tributary of the Mississippi.|branch, stream
volcanic|adj|vulkanik|Hawaii was formed by volcanic activity.|igneous
weathering|noun|pelapukan|Weathering breaks rocks into smaller pieces.|erosion, wearing
basin|noun|cekungan|The Amazon basin covers a huge area.|bowl, valley
aquifer|noun|akuifer, lapisan pembawa air|The town gets water from an underground aquifer.|-
landslide|noun|tanah longsor|Heavy rain caused a landslide.|mudslide
peninsula|noun|semenanjung|Florida is a peninsula.|-
delta|noun|delta (muara sungai)|The Nile delta is very fertile.|-
crystal|noun|kristal|Salt forms cube-shaped crystals.|-
molten|adj|cair (karena panas)|Molten rock flows beneath the surface.|melted, liquid

#Astronomi & Fisika
asteroid|noun|asteroid|An asteroid may have caused the extinction of dinosaurs.|space rock
atmosphere|noun|atmosfer|Mars has a thin atmosphere.|air, sky
axis|noun|sumbu|The Earth rotates on its axis.|-
celestial|adj|berkaitan dengan langit|Stars and planets are celestial bodies.|heavenly
comet|noun|komet|Halley's Comet returns every 76 years.|-
constellation|noun|rasi bintang|Orion is a well-known constellation.|star group
density|noun|kepadatan|Water has a higher density than oil.|compactness, mass
eclipse|noun|gerhana|A solar eclipse darkened the sky.|-
friction|noun|gesekan|Friction slows down moving objects.|resistance, rubbing
galaxy|noun|galaksi|Our galaxy is called the Milky Way.|-
gravity|noun|gravitasi|Gravity keeps the Moon in orbit.|gravitation, pull
magnetic|adj|magnetik|The Earth has a magnetic field.|-
meteor|noun|meteor|A meteor burned up in the atmosphere.|shooting star
momentum|noun|momentum|The ball gained momentum as it rolled downhill.|force, impetus
nebula|noun|nebula, awan antarbintang|Stars are born inside a nebula.|-
orbit|noun|orbit, garis edar|The satellite is in orbit around Earth.|path, revolution
particle|noun|partikel|Atoms contain smaller particles.|bit, fragment
radiation|noun|radiasi|The sun emits radiation.|emission
revolve|verb|berputar mengelilingi|The Earth revolves around the sun.|circle, orbit
rotate|verb|berotasi, berputar|The Earth rotates once every 24 hours.|spin, turn
satellite|noun|satelit|The Moon is Earth's natural satellite.|moon
solar|adj|surya, berkaitan dengan matahari|Solar panels convert sunlight into electricity.|-
telescope|noun|teleskop|Galileo used a telescope to observe Jupiter.|-
velocity|noun|kecepatan|The velocity of light is constant.|speed, rate
wavelength|noun|panjang gelombang|Red light has a longer wavelength than blue light.|-
lunar|adj|berkaitan dengan bulan|A lunar month lasts about 29.5 days.|-
expand|verb|memuai|Metals expand when heated.|enlarge, swell
vacuum|noun|ruang hampa|Sound cannot travel through a vacuum.|void, emptiness
friction|noun|gesekan|Friction between surfaces produces heat.|resistance, rubbing
spectrum|noun|spektrum|A prism splits light into a spectrum of colors.|range

#Sejarah & Pemerintahan
abolish|verb|menghapuskan|Many countries abolished slavery in the 1800s.|end, eliminate
ancestor|noun|leluhur, nenek moyang|Our ancestors lived by hunting.|forefather, predecessor
archaeology|noun|arkeologi|Archaeology studies past human life through objects.|-
artifact|noun|artefak|The museum displays ancient artifacts.|relic, object
colony|noun|koloni, daerah jajahan|The thirteen colonies became the United States.|settlement, territory
constitution|noun|konstitusi, undang-undang dasar|The constitution protects free speech.|charter, basic law
democracy|noun|demokrasi|Ancient Athens practiced an early form of democracy.|self-government
dynasty|noun|dinasti|The Ming dynasty ruled China for nearly 300 years.|-
empire|noun|kekaisaran|The Roman Empire covered much of Europe.|kingdom, realm
era|noun|era, zaman|The industrial era changed daily life.|age, period
expedition|noun|ekspedisi|Lewis and Clark led an expedition to the Pacific.|journey, exploration
frontier|noun|perbatasan, wilayah terdepan|Settlers moved west toward the frontier.|border, boundary
immigrant|noun|imigran, pendatang|Many immigrants arrived through New York.|newcomer, settler
independence|noun|kemerdekaan|The colonies declared independence in 1776.|freedom, autonomy
indigenous|adj|asli, pribumi|Indigenous peoples lived there for thousands of years.|native, aboriginal
legislation|noun|perundang-undangan|New legislation protects endangered animals.|law, statute
monarch|noun|raja atau ratu|The monarch ruled for forty years.|ruler, sovereign
nomadic|adj|nomaden, berpindah-pindah|Nomadic tribes followed the herds.|wandering, migratory
pioneer|noun|perintis|She was a pioneer in medical research.|founder, trailblazer
prehistoric|adj|prasejarah|Prehistoric people painted on cave walls.|ancient, primitive
reform|noun|reformasi, perbaikan|The government introduced education reform.|improvement, change
revolution|noun|revolusi|The Industrial Revolution began in Britain.|upheaval, transformation
settlement|noun|permukiman|Jamestown was the first permanent English settlement in America.|colony, community
sovereign|adj|berdaulat|Indonesia is a sovereign nation.|independent, autonomous
treaty|noun|perjanjian|The treaty ended the war.|agreement, pact
tribe|noun|suku|Each tribe had its own language.|clan, group
territory|noun|wilayah|The territory was later divided into states.|region, area
census|noun|sensus|The census counts the population every ten years.|count, survey
civilization|noun|peradaban|The Maya built an advanced civilization.|culture, society
decree|noun|dekret, keputusan resmi|The king issued a decree.|order, edict
federal|adj|federal|The federal government controls foreign policy.|national, central
inscription|noun|prasasti, tulisan pahatan|The inscription on the stone was written in Greek.|engraving
merchant|noun|pedagang|Merchants traded silk and spices.|trader, dealer
ratify|verb|meratifikasi, mengesahkan|The states ratified the amendment.|approve, confirm
transcontinental|adj|lintas benua|The transcontinental railroad was completed in 1869.|-

#Seni, Sastra & Musik
aesthetic|adj|estetis|The building has great aesthetic appeal.|artistic, visual
architecture|noun|arsitektur|Gothic architecture features pointed arches.|design, building style
compose|verb|menggubah (musik)|Mozart composed his first symphony as a child.|write, create
craft|noun|kerajinan|Pottery is an ancient craft.|art, skill
depict|verb|menggambarkan|The mural depicts life in the village.|portray, show
exhibition|noun|pameran|The exhibition attracted thousands of visitors.|show, display
fiction|noun|fiksi|She writes science fiction.|story, novel
genre|noun|genre, jenis|Jazz is a musical genre.|category, type
improvise|verb|berimprovisasi|Jazz musicians often improvise.|ad-lib, extemporize
landscape|noun|lanskap, pemandangan|He painted landscapes of the countryside.|scenery, view
literary|adj|berkaitan dengan sastra|The novel won a literary prize.|-
masterpiece|noun|mahakarya|The Mona Lisa is a masterpiece.|classic, great work
medium|noun|media (seni)|Oil paint was her favorite medium.|material, means
melody|noun|melodi|The song has a simple melody.|tune
narrative|noun|narasi, cerita|The film has a complex narrative.|story, account
novelist|noun|novelis|The novelist published ten books.|author, writer
ornament|noun|ornamen, hiasan|The temple walls are covered with ornaments.|decoration
portrait|noun|potret|The artist painted a portrait of the queen.|picture, likeness
pottery|noun|tembikar|The Pueblo people made beautiful pottery.|ceramics
prose|noun|prosa|The book is written in clear prose.|writing, text
realism|noun|realisme|Realism shows life as it really is.|-
rhythm|noun|ritme, irama|African music is known for complex rhythms.|beat, tempo
sculpture|noun|patung, seni pahat|The sculpture is made of marble.|statue, carving
symbol|noun|simbol|The dove is a symbol of peace.|sign, emblem
symphony|noun|simfoni|Beethoven wrote nine symphonies.|-
theme|noun|tema|Love is a common theme in poetry.|subject, topic
abstract art|noun|seni abstrak|Abstract art does not show real objects.|-
critic|noun|kritikus|The critic praised the new play.|reviewer, judge
playwright|noun|penulis naskah drama|Shakespeare was a famous playwright.|dramatist
mural|noun|mural, lukisan dinding|The students painted a mural on the wall.|wall painting

#Psikologi & Sosial
behavior|noun|perilaku|Psychologists study human behavior.|conduct, actions
cognitive|adj|kognitif|Puzzles improve cognitive skills.|mental, intellectual
conscious|adj|sadar|She made a conscious effort to listen.|aware, deliberate
cooperation|noun|kerja sama|The project needed cooperation between nations.|collaboration, teamwork
custom|noun|adat, kebiasaan|It is a local custom to remove shoes indoors.|tradition, practice
demographic|adj|demografis|Demographic changes affect the economy.|population-related
discrimination|noun|diskriminasi|Laws forbid discrimination at work.|prejudice, bias
emotion|noun|emosi|Music can express strong emotions.|feeling, sentiment
ethnic|adj|etnis|The city has many ethnic groups.|cultural, racial
hierarchy|noun|hierarki|Wolves live in a strict social hierarchy.|ranking, order
identity|noun|identitas|Language is part of cultural identity.|self, character
impulse|noun|dorongan hati|He bought the car on impulse.|urge, whim
instinct|noun|naluri|Birds build nests by instinct.|intuition, natural tendency
interaction|noun|interaksi|Social interaction is important for children.|communication, contact
motivation|noun|motivasi|Rewards can increase motivation.|drive, incentive
norm|noun|norma|Social norms differ between cultures.|standard, rule
perception|noun|persepsi|Color perception varies among animals.|awareness, recognition
personality|noun|kepribadian|She has a cheerful personality.|character, nature
phobia|noun|fobia|He has a phobia of spiders.|fear, dread
ritual|noun|ritual, upacara|The wedding ritual lasted three days.|ceremony, rite
sibling|noun|saudara kandung|She has two siblings.|brother or sister
stimulus|noun|rangsangan|The eye responds to light as a stimulus.|trigger, cue
stereotype|noun|stereotip|Stereotypes can lead to unfair treatment.|generalization, clich\xE9
subconscious|adj|bawah sadar|Dreams may reveal subconscious thoughts.|unconscious
urban|adj|perkotaan|Urban areas are growing rapidly.|city, metropolitan
rural|adj|pedesaan|Rural life is quieter than city life.|country, rustic
welfare|noun|kesejahteraan|The program improves child welfare.|well-being, health
peer|noun|teman sebaya|Teenagers are influenced by their peers.|equal, companion
consensus|noun|konsensus, kesepakatan|The group reached a consensus.|agreement, accord
socialize|verb|bersosialisasi|Children socialize through play.|interact, mix
anxiety|noun|kecemasan|Exams cause anxiety for many students.|worry, nervousness
cue|noun|isyarat|Facial expressions give social cues.|signal, hint
deprive|verb|merampas, menghilangkan|Lack of sleep deprives the brain of rest.|deny, strip
empathy|noun|empati|Good doctors show empathy to patients.|compassion, understanding
upbringing|noun|didikan, pengasuhan|His upbringing shaped his values.|raising, nurture

#Ekonomi & Bisnis
asset|noun|aset, harta|The company's assets include land and buildings.|property, resource
barter|noun|barter, tukar-menukar|Early people traded by barter.|exchange, swap
budget|noun|anggaran|The project stayed within budget.|funds, allowance
commodity|noun|komoditas|Coffee is an important commodity.|product, goods
consumer|noun|konsumen|Consumers want cheaper products.|buyer, customer
currency|noun|mata uang|The rupiah is Indonesia's currency.|money
debt|noun|utang|The country reduced its debt.|liability, loan
deficit|noun|defisit|The government has a budget deficit.|shortfall, shortage
demand|noun|permintaan|Demand for electric cars is rising.|need, request
distribution|noun|distribusi|The distribution of wealth is unequal.|spread, allocation
entrepreneur|noun|pengusaha, wirausahawan|The entrepreneur started three companies.|businessperson, founder
export|noun|ekspor|Oil is the country's main export.|-
finance|noun|keuangan|She works in finance.|money management
fiscal|adj|fiskal, berkaitan dengan keuangan negara|The fiscal year ends in December.|financial, budgetary
import|noun|impor|The country relies on food imports.|-
income|noun|pendapatan|Average income has increased.|earnings, salary
industry|noun|industri|The textile industry employs many workers.|business, trade
inflation|noun|inflasi|Inflation makes goods more expensive.|price rise
invest|verb|berinvestasi|They invested in new technology.|put money into, fund
labor|noun|tenaga kerja|Cheap labor attracted factories.|work, workforce
monopoly|noun|monopoli|The company had a monopoly on salt.|exclusive control
profit|noun|keuntungan|The company made a large profit.|gain, earnings
recession|noun|resesi|Many people lost jobs during the recession.|downturn, depression
revenue|noun|pendapatan, penerimaan|Tourism brings in revenue.|income, proceeds
scarcity|noun|kelangkaan|Water scarcity is a serious problem.|shortage, lack
subsidy|noun|subsidi|The government gives subsidies to farmers.|grant, aid
supply|noun|pasokan, penawaran|Supply and demand determine prices.|stock, provision
tariff|noun|tarif (bea masuk)|The country placed a tariff on imported steel.|tax, duty
transaction|noun|transaksi|Every transaction is recorded.|deal, exchange
wage|noun|upah|Workers demanded higher wages.|pay, salary
wholesale|adj|grosir|Wholesale prices are lower than retail prices.|bulk
retail|noun|eceran|She works in retail.|selling
capital|noun|modal|Starting a business requires capital.|funds, money
lucrative|adj|menguntungkan|Oil drilling is a lucrative business.|profitable, rewarding
prosperity|noun|kemakmuran|Trade brought prosperity to the city.|wealth, success

#Lingkungan & Iklim
biodiversity|noun|keanekaragaman hayati|Rainforests have high biodiversity.|variety of life
carbon dioxide|noun|karbon dioksida|Burning fuel releases carbon dioxide.|CO2
climate|noun|iklim|The region has a dry climate.|weather pattern
conservation|noun|konservasi, pelestarian|Conservation protects wildlife.|preservation, protection
contaminate|verb|mencemari|Chemicals contaminated the river.|pollute, poison
deforestation|noun|penggundulan hutan|Deforestation threatens orangutans.|clearing of forests
drought|noun|kekeringan|The drought destroyed the crops.|dry spell
emission|noun|emisi|Cars produce harmful emissions.|discharge, release
famine|noun|kelaparan massal|The famine affected millions.|starvation, hunger
fertile|adj|subur|The valley has fertile soil.|productive, rich
fossil fuel|noun|bahan bakar fosil|Coal is a fossil fuel.|-
greenhouse effect|noun|efek rumah kaca|The greenhouse effect warms the planet.|-
humidity|noun|kelembapan|High humidity makes the air feel hotter.|moisture, dampness
irrigation|noun|irigasi|Irrigation allows farming in deserts.|watering
landfill|noun|tempat pembuangan sampah|Plastic waste fills the landfills.|dump
moisture|noun|kelembapan, uap air|The soil holds moisture after rain.|dampness, wetness
pollutant|noun|zat pencemar|Factories release pollutants into the air.|contaminant
precipitation|noun|curah hujan|Annual precipitation is low in deserts.|rainfall
recycle|verb|mendaur ulang|We recycle paper and glass.|reuse, reprocess
renewable|adj|terbarukan|Wind is a renewable energy source.|sustainable, inexhaustible
reservoir|noun|waduk|The reservoir supplies water to the city.|lake, tank
sustainable|adj|berkelanjutan|Sustainable farming protects the soil.|renewable, viable
temperate|adj|beriklim sedang|Europe has a temperate climate.|mild, moderate
tropical|adj|tropis|Indonesia has a tropical climate.|-
wetland|noun|lahan basah|Wetlands filter water naturally.|marsh, swamp
arid|adj|gersang, kering|Arid regions receive little rain.|dry, desert
flood|noun|banjir|The flood damaged many homes.|deluge
vegetation|noun|tumbuh-tumbuhan|The island has thick vegetation.|plants, greenery
preserve|verb|melestarikan|The park preserves rare plants.|protect, conserve
toxic waste|noun|limbah beracun|Toxic waste must be handled carefully.|hazardous waste
carbon footprint|noun|jejak karbon|Flying increases your carbon footprint.|-
deplete|verb|menguras, menghabiskan|Overfishing depletes fish stocks.|exhaust, use up
habitat loss|noun|hilangnya habitat|Habitat loss is the main threat to wildlife.|-
ozone|noun|ozon|The ozone layer protects us from UV rays.|-
glacial|adj|berkaitan dengan es/gletser|Glacial ice is melting quickly.|icy, frozen

#Teknologi & Sains
algorithm|noun|algoritma|The app uses an algorithm to suggest songs.|procedure, formula
analyze|verb|menganalisis|Scientists analyze the samples in a lab.|examine, study
apparatus|noun|peralatan|The lab apparatus was expensive.|equipment, device
automate|verb|mengotomatiskan|Factories automate many tasks.|mechanize
breakthrough|noun|terobosan|The vaccine was a medical breakthrough.|discovery, advance
circuit|noun|sirkuit, rangkaian listrik|The circuit connects the battery to the bulb.|loop
component|noun|komponen|The engine has hundreds of components.|part, element
compound|noun|senyawa|Water is a compound of hydrogen and oxygen.|mixture, combination
conductor|noun|konduktor|Copper is a good conductor of electricity.|-
data|noun|data|The data were collected over ten years.|information, facts
device|noun|perangkat, alat|A smartphone is a powerful device.|gadget, tool
dissolve|verb|melarutkan|Sugar dissolves in water.|melt, liquefy
experiment|noun|eksperimen|The experiment was repeated three times.|test, trial
formula|noun|rumus|The chemical formula for water is H2O.|equation
fusion|noun|fusi, penggabungan|The sun produces energy through nuclear fusion.|merging
laboratory|noun|laboratorium|She works in a research laboratory.|lab
molecule|noun|molekul|A water molecule has three atoms.|-
obsolete|adj|usang, ketinggalan zaman|Typewriters are now obsolete.|outdated, old-fashioned
prototype|noun|prototipe|Engineers tested the prototype.|model, sample
sample|noun|sampel, contoh|The doctor took a blood sample.|specimen
specimen|noun|spesimen|The museum has a specimen of a giant squid.|sample, example
synthetic|adj|sintetis, buatan|Nylon is a synthetic fiber.|artificial, man-made
variable|noun|variabel|The experiment changed one variable at a time.|factor
verify|verb|memverifikasi|Other scientists verified the results.|confirm, check
voltage|noun|tegangan listrik|The battery has a voltage of 9 volts.|-
efficient|adj|efisien|LED lights are more energy efficient.|effective, economical
infrastructure|noun|infrastruktur|Roads and bridges are part of infrastructure.|facilities, framework
innovative|adj|inovatif|The company is known for innovative products.|creative, original
precision|noun|presisi, ketepatan|Surgery requires great precision.|accuracy, exactness
transmit|verb|mengirimkan, menularkan|Radios transmit signals.|send, broadcast

#Kehidupan Kampus
assignment|noun|tugas|The assignment is due on Friday.|task, homework
auditorium|noun|auditorium|The lecture is in the main auditorium.|hall
bulletin board|noun|papan pengumuman|The schedule is posted on the bulletin board.|notice board
campus|noun|kampus|The campus has three libraries.|grounds
cafeteria|noun|kantin|Let's meet in the cafeteria at noon.|dining hall
credit|noun|SKS, satuan kredit|This course is worth three credits.|unit
curriculum|noun|kurikulum|The curriculum includes a writing course.|syllabus, program
deadline|noun|tenggat waktu|The deadline for the paper is next Monday.|due date, time limit
dean|noun|dekan|The dean approved the new program.|head of faculty
dormitory|noun|asrama|Freshmen live in the dormitory.|dorm, residence hall
draft|noun|draf, rancangan|Please submit a first draft of your essay.|outline, version
elective|noun|mata kuliah pilihan|I'm taking art history as an elective.|optional course
enroll|verb|mendaftar|She enrolled in a biology course.|register, sign up
extension|noun|perpanjangan waktu|The professor gave me an extension on the paper.|more time
faculty|noun|dosen, fakultas|The faculty meet every Tuesday.|teaching staff
freshman|noun|mahasiswa tahun pertama|Freshmen must attend orientation.|first-year student
graduate|verb|lulus|He will graduate in June.|finish school
lecture|noun|kuliah, ceramah|The lecture was about volcanoes.|talk, class
major|noun|jurusan utama|What is your major?|field of study
midterm|noun|ujian tengah semester|The midterm covers chapters one to five.|mid-semester exam
office hours|noun|jam konsultasi dosen|You can ask questions during office hours.|-
orientation|noun|orientasi|New students attend orientation week.|introduction
plagiarism|noun|plagiarisme|Plagiarism can lead to expulsion.|copying
prerequisite|noun|prasyarat|Biology 101 is a prerequisite for this course.|requirement
registrar|noun|bagian administrasi akademik|Ask the registrar about your transcript.|records office
scholarship|noun|beasiswa|She won a scholarship to study abroad.|grant, award
semester|noun|semester|The semester starts in September.|term
seminar|noun|seminar|The seminar has only twelve students.|discussion class
syllabus|noun|silabus|Check the syllabus for the reading list.|course outline
thesis|noun|tesis, skripsi|He is writing his thesis on bird migration.|dissertation
transcript|noun|transkrip nilai|Employers may ask for your transcript.|academic record
tuition|noun|biaya kuliah|Tuition has increased this year.|fees
tutor|noun|tutor|A tutor helped me with calculus.|teacher, instructor
undergraduate|noun|mahasiswa S1|Undergraduates can join the research team.|college student
quiz|noun|kuis|We have a quiz every Friday.|short test
roommate|noun|teman sekamar|My roommate is from Brazil.|-
handout|noun|bahan ajar cetak|The professor gave us a handout.|leaflet, notes
attendance|noun|kehadiran|Attendance is required for all lectures.|presence
`;
function parseVocab() {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  let topic = "Umum";
  for (const raw of (VOCAB_RAW + "\n" + VOCAB2_RAW + "\n" + VOCAB3_RAW).split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("#")) {
      topic = line.slice(1).trim();
      continue;
    }
    const [w, pos, m, ex, syn] = line.split("|");
    if (!w || !m) continue;
    const key = w.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ id: "v:" + key, w, pos, m, ex: ex || "", syn: syn && syn !== "-" ? syn : "", topic });
  }
  return out;
}

// src/content/ibt2.js
var CTW2 = [
  { id: "w13", topic: "Biologi", text: "Sharks have existed for more than four hundred million years. Their skeletons are made of cartilage instead of bone, which makes them light and flexible in the water. Many species must keep swimming to push water over their gills, while others can rest on the ocean floor and still breathe normally." },
  { id: "w14", topic: "Sejarah", text: "The ancient Egyptians developed one of the earliest writing systems. Their script, known as hieroglyphics, used pictures to represent sounds and ideas. For centuries no one could read it, until scholars studied the Rosetta Stone, which contained the same text written in three different scripts." },
  { id: "w15", topic: "Lingkungan", text: "Plastic waste has become a serious threat to ocean life. Large pieces can trap animals such as turtles and seabirds, and smaller fragments are often mistaken for food. Over time, plastic breaks into tiny particles that are now found in water, sand, and even the bodies of fish." },
  { id: "w16", topic: "Psikologi", text: "Memory is not a perfect recording of the past. Each time we remember an event, the brain rebuilds it from stored pieces of information. Because of this process, memories can change over time, and people sometimes feel very certain about details that never actually happened." },
  { id: "w17", topic: "Astronomi", text: "Mars is often called the red planet because of its color. The red appearance comes from iron minerals in the soil that have rusted over millions of years. Scientists have found evidence that liquid water once flowed on its surface, which suggests that the planet may have supported simple life." },
  { id: "w18", topic: "Ekonomi", text: "Inflation is a general rise in prices over time. When inflation is high, the same amount of money buys fewer goods and services than before. Central banks often raise interest rates to slow inflation, because higher rates make borrowing more expensive and reduce spending." },
  { id: "w19", topic: "Teknologi", text: "The internet began as a small research project that connected a few universities. Engineers wanted computers to share information even if part of the network failed. Over the next decades the system expanded rapidly, and today billions of people use it for work, study, and communication." },
  { id: "w20", topic: "Geografi", text: "Deserts cover about one third of the land on Earth. They are defined by very low rainfall rather than by high temperatures, so some deserts are actually cold. Plants and animals that live there have developed special ways to save water and survive long periods without rain." },
  { id: "w21", topic: "Seni", text: "Music has been part of human culture for tens of thousands of years. Archaeologists have discovered ancient flutes made from bird bones and animal tusks. These instruments show that early people valued music, perhaps for ceremonies, storytelling, or simply for the pleasure of making sound together." },
  { id: "w22", topic: "Kesehatan", text: "Sleep plays an important role in learning and health. During sleep, the brain organizes new information and stores it in long-term memory. People who regularly sleep too little often find it harder to concentrate, and over many years they may face a higher risk of serious illness." },
  { id: "w23", topic: "Pertanian", text: "Rice is the main food for more than half of the people in the world. It grows best in warm areas with plenty of water, and farmers often plant it in flooded fields called paddies. The water helps control weeds and pests, but growing rice this way also releases methane gas." },
  { id: "w24", topic: "Fisika", text: "Sound travels as waves of vibration through air, water, or solid objects. It moves faster through water than through air, and even faster through steel. In space there is almost no matter to carry these vibrations, so sound cannot travel there at all." }
];
var DAILY2 = [
  {
    id: "d09",
    kind: "Email",
    title: "Class Moved Online",
    text: "Subject: ECON 101 \u2014 this Thursday online\n\nHello everyone,\nBecause of the scheduled power maintenance in the business building, this Thursday's lecture will take place online at the usual time (10:00\u201311:15 a.m.). The video link has been posted on the course page. Attendance will still be recorded, so please join with your camera on. The quiz originally planned for Thursday is moved to next Tuesday.\n\nDr. Silva",
    questions: [
      { q: "Why will the lecture be online?", o: ["The professor is sick", "There is power maintenance in the building", "Students requested it", "The room is too small"], a: 1, e: "Pemeliharaan listrik." },
      { q: "What will happen to the quiz?", o: ["It is canceled", "It is moved to next Tuesday", "It will be online on Thursday", "It becomes homework"], a: 1, e: "Dipindah ke Selasa depan." },
      { q: "What are students asked to do?", o: ["Come to the building anyway", "Join with their cameras on", "Email the professor", "Watch a recording later"], a: 1, e: "Kamera menyala." }
    ]
  },
  {
    id: "d10",
    kind: "Notice",
    title: "Gym Membership",
    text: "RECREATION CENTER \u2014 SPRING MEMBERSHIP\nStudents: free with valid ID\nFaculty & staff: $25 per semester\nGuests: $5 per day (must be accompanied by a member)\n\nNew this semester: free yoga classes every Monday and Wednesday at 6 p.m. Space is limited to 30 people; sign up at the front desk on the day of the class. Towels are no longer provided\u2014please bring your own.",
    questions: [
      { q: "How much do students pay for membership?", o: ["$25 per semester", "$5 per day", "Nothing, with a valid ID", "$30"], a: 2, e: "Gratis dengan kartu." },
      { q: "How can members join a yoga class?", o: ["Register online a week before", "Sign up at the front desk on the day of the class", "Pay $5", "Email the instructor"], a: 1, e: "Daftar di meja depan pada hari kelas." },
      { q: "What change is mentioned?", o: ["Guests are no longer allowed", "Towels are no longer provided", "The center closes earlier", "Yoga costs money"], a: 1, e: "Handuk tidak lagi disediakan." }
    ]
  },
  {
    id: "d11",
    kind: "Text messages",
    title: "Borrowing a Book",
    text: "Nina (6:02 PM): Hey, do you still have the statistics textbook?\nOmar (6:05 PM): Yes! Do you need it?\nNina (6:05 PM): Just for tonight. I left mine at my parents' house.\nOmar (6:07 PM): No problem. I'm at the library until 8. Come by the second floor.\nNina (6:08 PM): Thanks! I'll return it before class tomorrow.\nOmar (6:08 PM): Great, I need it for the 10 a.m. lecture.",
    questions: [
      { q: "Why does Nina need the textbook?", o: ["She lost hers", "She left hers at her parents' house", "She never bought one", "Hers is damaged"], a: 1, e: "Tertinggal di rumah orang tua." },
      { q: "Where should Nina go to get the book?", o: ["Omar's dorm", "The second floor of the library", "The classroom", "The bookstore"], a: 1, e: "Lantai dua perpustakaan." },
      { q: "When does Omar need the book back?", o: ["Tonight at 8", "Before his 10 a.m. lecture", "Next week", "He doesn't need it"], a: 1, e: "Sebelum kuliah jam 10." }
    ]
  },
  {
    id: "d12",
    kind: "Advertisement",
    title: "Tutors Wanted",
    text: "TUTORS WANTED \u2014 Math Learning Center\nWe are hiring undergraduate tutors for Calculus I and Statistics.\n\u2022 Pay: $15/hour\n\u2022 Schedule: 6\u201310 hours per week, flexible\n\u2022 Requirements: grade of A or B+ in the course, good communication skills\nTo apply, submit a short cover letter and your unofficial transcript to mathcenter@campus.edu by February 15. Selected applicants will be invited to a short teaching demonstration.",
    questions: [
      { q: "What is a requirement for the job?", o: ["A graduate degree", "A grade of A or B+ in the course", "Previous teaching experience", "Full-time availability"], a: 1, e: "Nilai A atau B+." },
      { q: "What will selected applicants be asked to do?", o: ["Take a written exam", "Give a short teaching demonstration", "Work for free for a week", "Provide three references"], a: 1, e: "Demonstrasi mengajar." }
    ]
  },
  {
    id: "d13",
    kind: "Email",
    title: "Package Delivery",
    text: "Subject: Your package is waiting\n\nDear resident,\nA package addressed to you was delivered to the Hill Hall mailroom on Monday. Packages can be picked up Monday\u2013Friday from 9 a.m. to 5 p.m. Please bring your student ID. Packages not collected within 10 days will be returned to the sender.\n\nHill Hall Mail Services",
    questions: [
      { q: "What is the purpose of the email?", o: ["To ask for an address", "To tell a resident a package is ready for pickup", "To announce new mailroom staff", "To request payment"], a: 1, e: "Paket siap diambil." },
      { q: "What will happen if the package is not collected in 10 days?", o: ["It will be thrown away", "It will be returned to the sender", "It will be delivered to the room", "A fee will be charged"], a: 1, e: "Dikembalikan ke pengirim." }
    ]
  },
  {
    id: "d14",
    kind: "Notice",
    title: "Parking Rules",
    text: "CAMPUS PARKING \u2014 IMPORTANT CHANGES\nStarting September 1, all vehicles parked on campus between 7 a.m. and 6 p.m. must display a valid permit. Permits can be purchased online for $120 per year. Evening and weekend parking remains free. Vehicles without a permit during restricted hours will receive a $40 fine. Bicycle parking is free at all times.",
    questions: [
      { q: "When is a parking permit required?", o: ["Weekends", "Between 7 a.m. and 6 p.m.", "Only at night", "All day, every day"], a: 1, e: "07.00\u201318.00." },
      { q: "What is the penalty for parking without a permit during restricted hours?", o: ["$120", "$40", "The car is towed", "A warning only"], a: 1, e: "Denda $40." },
      { q: "What remains free?", o: ["Daytime parking", "Evening and weekend parking", "Motorcycle permits", "Only faculty parking"], a: 1, e: "Malam dan akhir pekan." }
    ]
  },
  {
    id: "d15",
    kind: "Schedule",
    title: "Orientation Day",
    text: "NEW STUDENT ORIENTATION \u2014 Saturday\n8:30 a.m. Check-in and breakfast (Student Center lobby)\n9:30 a.m. Welcome speech by the President (Main Auditorium)\n10:30 a.m. Campus tours (meet at the fountain)\n12:00 p.m. Lunch with student clubs (Central Lawn)\n1:30 p.m. Academic advising by major (various rooms\u2014see your folder)\n4:00 p.m. Evening social (cancelled if it rains)",
    questions: [
      { q: "Where do campus tours begin?", o: ["At the Student Center lobby", "At the fountain", "In the Main Auditorium", "On the Central Lawn"], a: 1, e: "Di air mancur." },
      { q: "How can students find their advising room?", o: ["Ask the President", "Check their folder", "Go to the auditorium", "Join a club"], a: 1, e: "Lihat di map." },
      { q: "What might be canceled?", o: ["The welcome speech", "Lunch", "The evening social", "Advising"], a: 2, e: "Acara malam jika hujan." }
    ]
  },
  {
    id: "d16",
    kind: "Article",
    title: "New Bike-Sharing Program",
    text: "Campus Launches Bike-Sharing Program\nStarting next month, students will be able to rent bicycles from ten stations around campus using a free mobile app. The first 30 minutes of each ride are free; after that, rides cost $1 per hour. The program aims to reduce car traffic and parking demand. Officials say electric bikes may be added next year if the program is successful. Riders are required to wear helmets, which can be borrowed at the library.",
    questions: [
      { q: "How much does a 20-minute ride cost?", o: ["Nothing", "$1", "$2", "$0.50"], a: 0, e: "30 menit pertama gratis." },
      { q: "What is one goal of the program?", o: ["To sell bicycles", "To reduce car traffic", "To replace buses", "To raise money"], a: 1, e: "Mengurangi lalu lintas mobil." },
      { q: "Where can riders get helmets?", o: ["At each bike station", "At the library", "In the app", "They must buy their own"], a: 1, e: "Dipinjam di perpustakaan." }
    ]
  }
];
var BAS2 = [
  ["b41", "Are you going home for the holidays?", "I / can't, / because I / have a project / due."],
  ["b42", "Why did you change your seat?", "I / couldn't see / the board / from the back."],
  ["b43", "What do you usually eat for breakfast?", "I / usually / have / rice and eggs."],
  ["b44", "Have you ever been to Japan?", "No, / but I / would love / to visit someday."],
  ["b45", "What's the best part of your job?", "I / enjoy / helping / new students."],
  ["b46", "Why are you learning Korean?", "I / want to / understand / Korean dramas."],
  ["b47", "How long did the flight take?", "It / took / almost / nine hours."],
  ["b48", "Did you like the restaurant?", "The food / was great, / but / the service was slow."],
  ["b49", "What should we do this weekend?", "How about / going / to the / science museum?"],
  ["b50", "Why is the library so crowded?", "Final exams / start / next / week."],
  ["b51", "Can you explain this problem to me?", "Let me / show you / how / I solved it."],
  ["b52", "What did the doctor tell you?", "She / told me / to rest / for two days."],
  ["b53", "Where did you learn to cook?", "My grandmother / taught me / when I / was young."],
  ["b54", "Is the movie worth watching?", "It's / one of / the best films / I've seen."],
  ["b55", "Why did you choose this topic?", "I / am interested / in / climate change."],
  ["b56", "When will the results be announced?", "They / will be / posted / next Friday."],
  ["b57", "How do you stay focused while studying?", "I / turn off / my phone / for an hour."],
  ["b58", "What happened to the meeting?", "It / was moved / to / Thursday afternoon."],
  ["b59", "Do you need any help with that?", "Thanks, / but I / can / manage it myself."],
  ["b60", "What did you think of the lecture?", "It was / so interesting / that / I took many notes."],
  ["b61", "Why are you carrying an umbrella?", "The forecast / said / it might / rain later."],
  ["b62", "Have you met the new professor?", "Yes, / she seems / very / friendly and kind."],
  ["b63", "What time should I arrive?", "You / should / be there / by eight."],
  ["b64", "How was your internship?", "I / learned / a lot / about marketing."],
  ["b65", "Why didn't you answer my call?", "My phone / was / in my bag / during class."],
  ["b66", "What are you going to do after graduation?", "I / plan / to apply / for a master's degree."],
  ["b67", "Did you finish the group project?", "We / still / need to / prepare the slides."],
  ["b68", "Where can I buy a cheap laptop?", "The store / near the station / has / good discounts."],
  ["b69", "Why do you prefer studying at night?", "It's / much quieter / than / during the day."],
  ["b70", "How did you hear about the scholarship?", "My advisor / told me / about it / last month."],
  ["b71", "What do you do to relax?", "I / like / to listen to / music and read."],
  ["b72", "Is the new caf\xE9 open yet?", "It / will open / at the end / of the month."],
  ["b73", "Why were you late this morning?", "The bus / didn't come / on time / again."],
  ["b74", "What did you buy at the market?", "I / bought / some fruit / and vegetables."],
  ["b75", "Can I join your study group?", "Of course, / we meet / every Tuesday / at seven."],
  ["b76", "How long have you known Sarah?", "We / have been / friends / since high school."],
  ["b77", "What was the hardest part of the exam?", "The essay question / was / more difficult / than I expected."],
  ["b78", "Why is the road closed?", "Workers / are / repairing / the bridge."],
  ["b79", "What do you think about online classes?", "They / are convenient, / but / I prefer face-to-face classes."],
  ["b80", "Did you remember to bring the documents?", "I / left them / on my desk / at home."]
];
var LAR2 = [
  { id: "lr7", title: "Health Center", sentences: ["The clinic opens at eight.", "Please bring your student card.", "Appointments can be made online.", "Walk-in patients may need to wait.", "Vaccinations are available every Friday afternoon.", "If you feel very ill at night, call the emergency number.", "All medical information is kept private and will not be shared without your permission."] },
  { id: "lr8", title: "Botanical Garden", sentences: ["Welcome to the botanical garden.", "Please stay on the paths.", "The greenhouse is to your right.", "These plants come from tropical rainforests.", "The cactus collection includes more than two hundred species.", "Our oldest tree was planted when the garden opened in 1850.", "Visitors who want to learn more can join a free guided walk that starts at noon."] },
  { id: "lr9", title: "Train Station", sentences: ["The next train leaves in five minutes.", "Tickets are sold on the left.", "Please keep your bags with you.", "Platform three is down the stairs.", "Trains to the airport run every twenty minutes.", "Passengers with bicycles should use the last car of the train.", "Due to construction work, some trains this weekend will depart from a different platform."] },
  { id: "lr10", title: "Student Union Meeting", sentences: ["Thank you all for coming.", "Let's begin with the budget.", "We have three new clubs this year.", "Voting will take place next week.", "Every member can propose one event for the spring festival.", "Please submit your ideas by email before Friday at noon.", "The final schedule will be announced on the student union website at the end of the month."] }
];
var INTERVIEW2 = [
  { id: "iv7", topic: "Learning Languages", intro: "We are studying how students learn foreign languages. I'd like to ask you a few questions.", questions: ["Why are you learning English?", "What has been the most difficult part of learning English for you?", "Do you think it's better to learn a language in a classroom or by living abroad? Why?", "What advice would you give to someone who is just starting to learn English?"] },
  { id: "iv8", topic: "Free Time", intro: "Our research looks at how university students spend their free time. Let's start.", questions: ["What do you usually do on weekends?", "Do you prefer spending free time alone or with friends? Explain.", "Some people say students spend too much time on social media. What is your opinion?", "If you had one extra free day every week, how would you use it?"] },
  { id: "iv9", topic: "Cities & Transportation", intro: "The city is collecting opinions about transportation. I have a few questions for you.", questions: ["How do you usually travel to campus or work?", "What is the biggest transportation problem in your city?", "Should cities make public transportation free? Why or why not?", "Describe your ideal city in terms of transportation."] },
  { id: "iv10", topic: "Food & Culture", intro: "We are researching food habits among young people. Please answer naturally.", questions: ["What is your favorite traditional dish, and why?", "Do you cook at home or eat out more often? Explain.", "Should schools teach students how to cook? Why?", "How has fast food changed the eating habits of people in your country?"] }
];
var EMAIL2 = [
  {
    id: "em9",
    situation: "You ordered a textbook from the campus bookstore's website, but you received the wrong edition. Write to the bookstore's customer service.",
    tasks: ["Explain what you ordered and what you received", "Describe why the correct edition is important", "Ask how to exchange the book"],
    sample: "Dear Customer Service,\n\nLast week I ordered the fifth edition of Introduction to Psychology by Miller for my PSY 101 course. However, the package I received contains the third edition.\n\nThe correct edition is important because my professor assigns readings and homework problems by page number, and the older edition has different chapters. Without the right book, I cannot complete my assignments.\n\nCould you please tell me how I can exchange the book? I can bring it to the store this week, or send it back by mail if you provide a return label. I would also appreciate knowing how long the exchange will take.\n\nThank you for your help.\nSincerely,\nAdi Pratama"
  },
  {
    id: "em10",
    situation: "Your friend Maya invited you to her birthday dinner on Saturday, but you have a family event that evening.",
    tasks: ["Thank her for the invitation", "Explain why you cannot attend", "Suggest another way to celebrate together"],
    sample: "Hi Maya,\n\nThank you so much for inviting me to your birthday dinner! I really appreciate that you thought of me.\n\nUnfortunately, I can't come on Saturday because my cousin is getting married that evening, and my whole family will be at the wedding. I'm really sorry to miss your celebration.\n\nCould we celebrate together another time? I'd love to take you out for lunch next week, maybe on Tuesday or Wednesday after class. There's a new dessert caf\xE9 near campus that I think you'll like.\n\nHave a wonderful birthday, and enjoy the dinner!\n\nLove,\nRina"
  },
  {
    id: "em11",
    situation: "You are the president of a student environmental club. Write to the cafeteria manager, Mr. Chen, about reducing plastic waste.",
    tasks: ["Introduce yourself and the club", "Describe the problem", "Propose a specific change"],
    sample: "Dear Mr. Chen,\n\nMy name is Dewi Lestari, and I am the president of the Green Campus Club, a student group that works to make our university more environmentally friendly.\n\nWe have noticed that the cafeteria uses a large number of plastic cups and straws every day. Many of them end up in the trash after only a few minutes of use, and very few are recycled.\n\nWe would like to propose a small change: offering a discount of ten percent to students who bring their own reusable cups, and providing straws only when customers ask for them. Our club would be happy to help promote this idea with posters and social media posts.\n\nThank you for considering our suggestion. I would welcome the chance to discuss it with you.\n\nSincerely,\nDewi Lestari"
  },
  {
    id: "em12",
    situation: "You missed a guest lecture that your professor, Dr. Wong, said would be on the final exam.",
    tasks: ["Apologize for missing the lecture", "Explain the reason briefly", "Ask how you can catch up on the material"],
    sample: "Dear Dr. Wong,\n\nI am sorry that I missed yesterday's guest lecture on renewable energy. I know you mentioned that the material will appear on the final exam.\n\nI was unable to attend because I had a job interview that could not be rescheduled. I should have informed you in advance, and I apologize for not doing so.\n\nCould you please let me know whether the lecture was recorded, or whether the speaker's slides are available? I would also be grateful if you could suggest any readings that cover the main points. I will make sure to review everything before the exam.\n\nThank you for your understanding.\nBest regards,\nBayu"
  }
];
var DISCUSSION2 = [
  {
    id: "ds9",
    professor: "Dr. Lopez (Technology & Society)",
    question: "Artificial intelligence tools can now write essays and solve problems. Should students be allowed to use AI tools for their homework? Explain your position.",
    posts: [{ name: "Aisha", text: "Yes. AI is a tool, like a calculator. Students should learn how to use it well because they will use it in their future jobs." }, { name: "Ben", text: "No. If students let AI do their homework, they won't develop their own thinking and writing skills." }],
    sample: "I believe students should be allowed to use AI tools, but only with clear rules. Aisha makes a good point that AI is becoming as common as calculators, and employers will expect graduates to use it effectively. However, Ben is right that relying on AI for everything could weaken basic skills. A balanced approach would be for teachers to allow AI for brainstorming and checking grammar, while requiring students to explain their reasoning in class or write some assignments by hand. In this way, students gain practical experience with new technology without losing the ability to think independently."
  },
  {
    id: "ds10",
    professor: "Dr. Brooks (Public Health)",
    question: "Some governments tax sugary drinks to reduce obesity. Do you think a sugar tax is an effective way to improve public health? Why or why not?",
    posts: [{ name: "Carlos", text: "A sugar tax works because higher prices make people buy fewer sugary drinks. The money can also fund health programs." }, { name: "Mei", text: "I'm not sure. People might just switch to other unhealthy foods, and the tax hurts poorer families the most." }],
    sample: "In my view, a sugar tax can be effective if it is part of a larger strategy. Carlos is right that price affects behavior; when soft drinks become more expensive, many people choose water or tea instead. Mei raises an important concern about fairness, since low-income families spend a larger share of their income on food. To address this, governments should use the tax revenue to make healthy food cheaper and to fund nutrition education in schools. A tax alone will not solve obesity, but combined with these measures, it can encourage healthier habits across society."
  },
  {
    id: "ds11",
    professor: "Dr. Evans (Education)",
    question: "Should universities require all students to take at least one course in the arts, such as music, painting, or theater, regardless of their major?",
    posts: [{ name: "Priya", text: "Yes. Arts courses develop creativity, which is useful in every field, even science and engineering." }, { name: "Tom", text: "Students already have heavy workloads. They should be free to focus on courses related to their careers." }],
    sample: "I agree with Priya that universities should require at least one arts course. Creativity is not limited to artists; engineers designing products and scientists developing new experiments also need to think in original ways. In my own experience, a photography class taught me to look at problems from different angles, which helped me in my statistics projects. Tom's concern about workload is understandable, but a single course over four years is a small requirement. Universities could also offer short or flexible arts courses so that students in demanding programs can still participate without too much pressure."
  },
  {
    id: "ds12",
    professor: "Dr. Kim (Environmental Science)",
    question: "Some people think individuals should stop flying to reduce their environmental impact. Others say this is unrealistic. What is your opinion?",
    posts: [{ name: "Laura", text: "Flying produces a lot of emissions. If we care about climate change, we should travel by train or simply travel less." }, { name: "Kenji", text: "For many people, flying is the only practical way to visit family or travel for work. Asking everyone to stop is not realistic." }],
    sample: "I think Kenji is right that completely stopping air travel is unrealistic, but Laura's concern about emissions is valid. In countries made up of islands, such as Indonesia, flying is often the only practical option for long distances. However, people can still reduce unnecessary flights, for example by replacing some business trips with video meetings or taking trains for short routes where they are available. Governments and airlines also have a responsibility to invest in cleaner fuels and more efficient aircraft. Reducing flights where possible, rather than banning them, is a more achievable goal."
  }
];
var IDIOMS2_RAW = `
tell me about it|saya setuju (pernah mengalami juga)|"This class is so hard." "Tell me about it!"
torn between|bingung memilih di antara|I'm torn between biology and chemistry.
out of this world|luar biasa enak/bagus|The cake was out of this world.
crunch the numbers|menghitung angka|Let me crunch the numbers before we decide.
a nervous wreck|sangat gugup|I was a nervous wreck before my presentation.
went over my head|tidak dipahami|The joke went right over my head.
I'll believe it when I see it|saya ragu sampai melihat sendiri|He says he'll quit sugar? I'll believe it when I see it.
the more, the merrier|makin banyak makin seru|Bring your friends\u2014the more, the merrier.
go for it|lakukan saja|You want to apply? Go for it!
just around the corner|sudah dekat|Exams are just around the corner.
fly by|berlalu cepat|The summer flew by.
until further notice|sampai ada pemberitahuan lebih lanjut|The pool is closed until further notice.
sold out|habis terjual|The tickets were sold out in an hour.
give it a try|mencobanya|I've never surfed, but I'll give it a try.
a piece of the action|bagian dari kegiatan|Everyone wants a piece of the action.
on the fence|ragu-ragu, belum memihak|I'm still on the fence about the trip.
hit the nail on the head|tepat sekali|You hit the nail on the head with that answer.
cut corners|mengambil jalan pintas (asal-asalan)|Don't cut corners on your research.
burn the midnight oil|bekerja/belajar sampai larut malam|She burned the midnight oil before the exam.
get the ball rolling|memulai|Let's get the ball rolling on the project.
in the long run|dalam jangka panjang|Saving money helps in the long run.
by and large|secara umum|By and large, the students liked the course.
off the hook|lolos dari tanggung jawab|The deadline was extended, so we're off the hook.
under the table|diam-diam, tidak resmi|He was paid under the table.
see the light|akhirnya mengerti|After the tutor explained, I finally saw the light.
make up your mind|memutuskan|Make up your mind\u2014pizza or noodles?
keep in touch|tetap berhubungan|Let's keep in touch after graduation.
run late|terlambat|Sorry, I'm running late.
pick up the tab|membayar tagihan|My uncle picked up the tab for dinner.
take a rain check|menunda ke lain waktu|I'll take a rain check on coffee today.
better late than never|lebih baik terlambat daripada tidak|You finished? Better late than never.
it's not rocket science|tidak terlalu sulit|Cooking rice isn't rocket science.
the ball is in your court|giliranmu memutuskan|I've made my offer; the ball is in your court.
call it a night|mengakhiri malam ini|It's midnight\u2014let's call it a night.
in no time|sangat cepat|We'll finish in no time.
no way|tidak mungkin|"Did you pass?" "No way\u2014I got a 90!"
hang in there|bertahanlah|Hang in there; finals are almost over.
feel free|silakan saja|Feel free to ask questions.
get on my nerves|membuat jengkel|The noise is getting on my nerves.
on cloud nine|sangat bahagia|She was on cloud nine after the news.
a blessing in disguise|hikmah di balik musibah|Missing the bus was a blessing in disguise.
back to square one|kembali ke awal|The data was wrong, so we're back to square one.
the bottom line|intinya|The bottom line is we need more time.
easier said than done|lebih mudah diucapkan daripada dilakukan|Quitting coffee is easier said than done.
get the hang of it|mulai terbiasa|Driving is hard at first, but you'll get the hang of it.
keep your fingers crossed|semoga berhasil|Keep your fingers crossed for my interview.
on the right track|di jalur yang benar|Your essay is on the right track.
run into|bertemu tanpa sengaja|I ran into my old teacher at the mall.
lose track of time|lupa waktu|I lost track of time while reading.
call the shots|membuat keputusan|The manager calls the shots here.
`;

// src/content/idioms.js
var IDIOMS_RAW = `
a piece of cake|sangat mudah|The quiz was a piece of cake.
hit the books|belajar dengan serius|I can't go out tonight; I have to hit the books.
pull an all-nighter|begadang semalaman (belajar/bekerja)|She pulled an all-nighter to finish her paper.
call it a day|berhenti bekerja untuk hari ini|We've done enough. Let's call it a day.
under the weather|sedang kurang enak badan|I'm feeling a bit under the weather today.
on the same page|sepaham, memiliki pengertian yang sama|Let's make sure we're on the same page about the project.
see eye to eye|sependapat|My roommate and I don't see eye to eye on music.
up in the air|belum pasti|Our travel plans are still up in the air.
in the same boat|mengalami situasi yang sama|Don't worry, we're all in the same boat.
cut it close|nyaris terlambat|You're cutting it close\u2014the bus leaves in two minutes.
get the hang of|mulai menguasai|You'll get the hang of the software soon.
fall behind|tertinggal|If you miss classes, you'll fall behind.
catch up on|mengejar ketertinggalan|I need to catch up on my reading this weekend.
keep up with|mengikuti, tidak tertinggal|It's hard to keep up with all the assignments.
drop by|mampir|Feel free to drop by my office anytime.
fill in for|menggantikan sementara|Can you fill in for me at the meeting?
figure out|memahami, menemukan jawaban|I can't figure out this math problem.
run out of|kehabisan|We've run out of paper for the printer.
turn in|menyerahkan (tugas)|Please turn in your essays by Friday.
hand out|membagikan|The professor handed out the exam.
look over|memeriksa sekilas|Could you look over my r\xE9sum\xE9?
go over|meninjau, membahas|Let's go over the notes before the test.
put off|menunda|Don't put off your assignment until the last minute.
come up with|menemukan (ide)|She came up with a great idea for the project.
sign up for|mendaftar|I signed up for the photography club.
make up|mengganti (ujian/kelas yang terlewat)|Can I make up the quiz I missed?
take over|mengambil alih|Who will take over as club president?
count on|mengandalkan|You can count on me to help.
back out|mundur, membatalkan|He backed out of the trip at the last minute.
brush up on|mengasah kembali|I need to brush up on my Spanish before the trip.
it's up to you|terserah kamu|Pizza or pasta? It's up to you.
I couldn't agree more|saya sangat setuju|"The lecture was fascinating." "I couldn't agree more."
I couldn't care less|saya sama sekali tidak peduli|Honestly, I couldn't care less about the game.
you can say that again|benar sekali, saya setuju|"It's freezing today." "You can say that again!"
I'll say|tentu saja, sangat setuju|"Was the test hard?" "I'll say!"
no wonder|pantas saja|You stayed up all night? No wonder you're tired.
not again|lagi-lagi (menunjukkan kesal)|The printer is broken? Not again!
I'd rather not|saya lebih suka tidak|"Do you want to present first?" "I'd rather not."
beats me|saya tidak tahu|"Where's the lab?" "Beats me."
that makes two of us|saya juga begitu|"I'm exhausted." "That makes two of us."
don't mention it|sama-sama|"Thanks for the ride." "Don't mention it."
it slipped my mind|saya lupa|Sorry, the meeting slipped my mind.
I'm all ears|saya siap mendengarkan|Tell me your plan\u2014I'm all ears.
break the ice|mencairkan suasana|The teacher told a joke to break the ice.
cost an arm and a leg|sangat mahal|That textbook cost an arm and a leg.
on second thought|setelah dipikir lagi|On second thought, I'll take the bus.
out of the question|tidak mungkin|Missing the final exam is out of the question.
a long shot|peluang kecil|Getting the scholarship is a long shot, but I'll apply.
by the skin of my teeth|nyaris gagal|I passed the exam by the skin of my teeth.
in hot water|dalam masalah|He's in hot water for missing the deadline.
learn the ropes|mempelajari seluk-beluk|It takes time to learn the ropes at a new job.
on the tip of my tongue|hampir teringat|His name is on the tip of my tongue.
once in a blue moon|sangat jarang|I only eat fast food once in a blue moon.
play it by ear|lihat situasi saja nanti|Let's play it by ear and decide tomorrow.
rain check|menunda undangan ke lain waktu|Can I take a rain check on dinner?
sleep on it|memikirkannya semalam dulu|Don't decide now; sleep on it.
take it easy|santai saja|Take it easy\u2014you've worked hard all week.
the last straw|batas kesabaran|Being late again was the last straw.
throw in the towel|menyerah|Don't throw in the towel yet!
time flies|waktu berlalu cepat|Time flies when you're having fun.
up to my ears|sangat sibuk, kewalahan|I'm up to my ears in homework.
when pigs fly|tidak akan pernah terjadi|He'll clean his room when pigs fly.
hit the road|berangkat|It's late. We should hit the road.
get cold feet|mendadak ragu/takut|She got cold feet before her presentation.
go the extra mile|berusaha lebih|Our tutor always goes the extra mile.
keep an eye on|mengawasi|Can you keep an eye on my bag?
lend a hand|membantu|Could you lend me a hand with these boxes?
make ends meet|mencukupi kebutuhan hidup|Many students work to make ends meet.
miss the boat|kehilangan kesempatan|If you don't apply now, you'll miss the boat.
off the top of my head|tanpa berpikir panjang, spontan|Off the top of my head, I'd say about fifty people.
on the go|sangat sibuk, selalu bergerak|She's always on the go.
see you around|sampai jumpa|Nice talking to you. See you around!
speak of the devil|panjang umur (orang yang dibicarakan datang)|Speak of the devil\u2014here comes Tom.
take a break|beristirahat sejenak|Let's take a break for ten minutes.
under pressure|di bawah tekanan|I work better under pressure.
what's the catch|apa jebakannya|Free tickets? What's the catch?
you bet|tentu saja|"Can you come?" "You bet!"
I wish I could|sayangnya tidak bisa|"Join us tonight?" "I wish I could."
had better|sebaiknya|You had better start studying now.
not that I know of|setahu saya tidak|"Is class canceled?" "Not that I know of."
so far so good|sejauh ini lancar|"How's the project?" "So far so good."
I'm afraid so|sayangnya ya|"Is the library closed?" "I'm afraid so."
I'm not so sure|saya kurang yakin|"The test will be easy." "I'm not so sure."
if only|andai saja|If only I had studied more!
might as well|sekalian saja|The bus is late; we might as well walk.
it's about time|sudah waktunya (seharusnya dari dulu)|You finished the paper? It's about time!
I can't make it|saya tidak bisa datang|Sorry, I can't make it to the party.
no sooner said than done|langsung dikerjakan|"Can you print this?" "No sooner said than done."
take your time|tidak usah buru-buru|Take your time with the questions.
what a coincidence|kebetulan sekali|You're from Bandung too? What a coincidence!
give it a shot|mencobanya|I've never tried skiing, but I'll give it a shot.
be my guest|silakan|"May I borrow your pen?" "Be my guest."
let me sleep on it|biar saya pikirkan dulu|It's a good offer. Let me sleep on it.
get the picture|mengerti situasinya|You don't need to explain more\u2014I get the picture.
on the house|gratis (dari pemilik)|The dessert is on the house.
ring a bell|terdengar familier|Her name rings a bell.
second to none|tak tertandingi|The library's collection is second to none.
couldn't be better|sangat baik|"How was the trip?" "Couldn't be better."
I've had it|saya sudah muak|I've had it with this noisy dorm.
`;
function parseIdioms() {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const raw of (IDIOMS_RAW + "\n" + IDIOMS2_RAW).split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const [w, m, ex] = line.split("|");
    if (!w || !m || seen.has(w.toLowerCase())) continue;
    seen.add(w.toLowerCase());
    out.push({ id: "i:" + w.toLowerCase(), w, pos: "idiom", m, ex: ex || "", syn: "", topic: "Idiom & Ungkapan Lisan" });
  }
  return out;
}

// src/content/grammar.js
var GRAMMAR = [
  {
    id: "clause",
    name: "Subjek & Kata Kerja Wajib Ada",
    explain: "Setiap klausa harus punya subjek dan kata kerja utama. Soal Structure sering menghilangkan salah satunya, atau memberi pilihan yang menambah subjek/kata kerja ganda.",
    rules: ["Cari kata kerja utama kalimat; bila belum ada, jawabannya hampir pasti kata kerja.", "Bila sudah ada kata kerja, jangan pilih opsi yang menambah kata kerja lain tanpa penghubung.", "Frasa preposisi (in the ..., of the ...) tidak pernah menjadi subjek."],
    examples: [["In the 1800s many settlers moving west.", "In the 1800s many settlers moved west."], ["The museum it opened in 1902.", "The museum opened in 1902."]]
  },
  {
    id: "sva",
    name: "Subject\u2013Verb Agreement",
    explain: "Kata kerja harus sesuai dengan subjek intinya (tunggal/jamak), bukan dengan kata yang paling dekat.",
    rules: ["Abaikan frasa di antara subjek dan kata kerja: The box of apples IS heavy.", "Each, every, one of, either, neither + kata kerja tunggal.", "A number of + jamak; the number of + tunggal.", "Nama ilmu (physics, economics) dan berita (news) dianggap tunggal."],
    examples: [["The results of the study shows a clear trend.", "The results of the study show a clear trend."], ["Each of the students have a locker.", "Each of the students has a locker."]]
  },
  {
    id: "tense",
    name: "Tenses & Penanda Waktu",
    explain: "Penanda waktu menentukan tense. TOEFL sering memakai since/for (perfect), in + tahun lampau (past), by + waktu (perfect).",
    rules: ["since + titik waktu / for + durasi \u2192 present perfect (has/have + V3).", "in 1850, ago, last year \u2192 simple past.", "by the time + past \u2192 past perfect (had + V3)."],
    examples: [["She has lived here since ten years.", "She has lived here for ten years."], ["The bridge has been built in 1937.", "The bridge was built in 1937."]]
  },
  {
    id: "passive",
    name: "Kalimat Pasif",
    explain: "Pasif = be + V3. Pakai pasif bila subjek dikenai tindakan. Kesalahan umum: bentuk be tanpa V3, atau V3 tanpa be.",
    rules: ["Benda mati yang 'dibuat, ditemukan, ditulis' biasanya pasif.", "Pasif progresif: is being + V3; perfect: has been + V3.", "Kata kerja intransitif (happen, occur, arrive) tidak bisa dipasifkan."],
    examples: [["The novel was wrote in 1851.", "The novel was written in 1851."], ["The accident was happened at night.", "The accident happened at night."]]
  },
  {
    id: "relative",
    name: "Klausa Relatif (who, which, that, whose)",
    explain: "Klausa relatif menerangkan kata benda. Who untuk orang, which untuk benda, whose untuk kepemilikan, where untuk tempat.",
    rules: ["Jangan mengulang subjek setelah who/which: the man who HE lives\u2026 salah.", "Whose + kata benda: the author whose book\u2026", "Setelah koma, pakai which (bukan that)."],
    examples: [["The scientist which discovered penicillin was Fleming.", "The scientist who discovered penicillin was Fleming."], ["The town, that is near the coast, floods often.", "The town, which is near the coast, floods often."]]
  },
  {
    id: "reduced",
    name: "Klausa Tereduksi (V-ing / V3)",
    explain: "Klausa relatif atau adverbia bisa disingkat: who lives \u2192 living (aktif), which was built \u2192 built (pasif).",
    rules: ["Makna aktif \u2192 V-ing; makna pasif \u2192 V3.", "Subjek klausa tereduksi di awal kalimat harus sama dengan subjek kalimat utama.", "Built in 1889, the Eiffel Tower\u2026 (menara dibangun \u2192 V3)."],
    examples: [["Discovering in 1922, the tomb was full of treasure.", "Discovered in 1922, the tomb was full of treasure."], ["Birds migrated south avoid the cold.", "Birds migrating south avoid the cold."]]
  },
  {
    id: "parallel",
    name: "Struktur Paralel",
    explain: "Unsur yang dihubungkan dengan and, or, but, atau dalam daftar harus punya bentuk yang sama.",
    rules: ["Kata benda dengan kata benda, kata kerja dengan kata kerja, V-ing dengan V-ing.", "Berlaku juga untuk both\u2026and, either\u2026or, not only\u2026but also.", "Periksa daftar tiga unsur: unsur ketiga paling sering salah."],
    examples: [["She likes swimming, hiking, and to ride bikes.", "She likes swimming, hiking, and riding bikes."], ["The job requires patience and being careful.", "The job requires patience and care."]]
  },
  {
    id: "compare",
    name: "Perbandingan (Comparative & Superlative)",
    explain: "Comparative membandingkan dua hal (-er/more \u2026 than), superlative tiga atau lebih (the -est/the most).",
    rules: ["Jangan gabungkan more dengan -er (more faster salah).", "Superlative butuh 'the'.", "as + adj + as untuk kesamaan; the same as (bukan the same than).", "Bentuk tak beraturan: good\u2013better\u2013best, bad\u2013worse\u2013worst, far\u2013farther/further."],
    examples: [["Jupiter is more larger than Earth.", "Jupiter is larger than Earth."], ["It is the most tallest building in the city.", "It is the tallest building in the city."]]
  },
  {
    id: "inversion",
    name: "Inversi",
    explain: "Setelah kata negatif atau terbatas di awal kalimat (never, rarely, seldom, not only, only after, hardly), urutan menjadi kata bantu + subjek.",
    rules: ["Never have I seen\u2026 / Rarely does it snow\u2026", "Not only is it cheap, but it is also fast.", "Only + keterangan di awal \u2192 inversi pada klausa utama.", "Inversi kondisional: Had I known = If I had known."],
    examples: [["Rarely it snows in Jakarta.", "Rarely does it snow in Jakarta."], ["Not only she is smart, but also kind.", "Not only is she smart, but she is also kind."]]
  },
  {
    id: "noun-clause",
    name: "Klausa Nomina (what, that, whether, how)",
    explain: "Klausa nomina berfungsi sebagai subjek atau objek. Urutannya pernyataan, bukan pertanyaan.",
    rules: ["I don't know where he lives (bukan where does he live).", "What + klausa bisa menjadi subjek: What he said surprised us.", "That + klausa sebagai subjek: That the Earth is round is a fact."],
    examples: [["Scientists do not know why do whales sing.", "Scientists do not know why whales sing."], ["What he discovered it changed medicine.", "What he discovered changed medicine."]]
  },
  {
    id: "connector",
    name: "Kata Penghubung Klausa (although, because, despite)",
    explain: "Konjungsi (although, because, while) diikuti klausa; preposisi (despite, because of, during) diikuti kata benda/frasa.",
    rules: ["although/even though + subjek + verb; despite/in spite of + noun/V-ing.", "because + klausa; because of + noun.", "Dua klausa butuh satu penghubung, jangan dua (although\u2026but salah)."],
    examples: [["Despite it rained, the game continued.", "Although it rained, the game continued."], ["Although he was tired, but he kept working.", "Although he was tired, he kept working."]]
  },
  {
    id: "conditional",
    name: "Kalimat Pengandaian (If)",
    explain: "Tipe 1 (nyata): if + present, will. Tipe 2 (khayal sekarang): if + past, would. Tipe 3 (khayal lampau): if + had V3, would have V3.",
    rules: ["Jangan pakai will di klausa if.", "If I were (bukan was) dalam gaya formal.", "Unless = if \u2026 not."],
    examples: [["If it will rain, we will stay home.", "If it rains, we will stay home."], ["If I had studied, I would pass.", "If I had studied, I would have passed."]]
  },
  {
    id: "gerund-inf",
    name: "Gerund vs To-Infinitive",
    explain: "Kata kerja tertentu diikuti V-ing (enjoy, avoid, finish, consider), yang lain to + V1 (want, decide, hope, plan).",
    rules: ["Setelah preposisi selalu V-ing: interested in learning.", "Gerund bisa menjadi subjek: Swimming is good exercise.", "to + V1 untuk tujuan: She studied to pass."],
    examples: [["He avoided to answer the question.", "He avoided answering the question."], ["She is interested in learn Japanese.", "She is interested in learning Japanese."]]
  },
  {
    id: "article",
    name: "Artikel (a, an, the)",
    explain: "a/an untuk kata benda tunggal yang dapat dihitung dan belum spesifik; the untuk yang spesifik atau unik.",
    rules: ["an sebelum bunyi vokal (an hour, a university).", "Kata benda tak terhitung tidak memakai a/an (an information salah).", "the untuk superlatif, urutan (the first), dan benda unik (the sun)."],
    examples: [["She is a honest person.", "She is an honest person."], ["He gave me an useful advice.", "He gave me useful advice."]]
  },
  {
    id: "pronoun",
    name: "Kata Ganti (Pronoun)",
    explain: "Kata ganti harus sesuai jumlah dan fungsi (subjek, objek, kepemilikan) dengan kata yang dirujuk.",
    rules: ["it/its untuk benda tunggal; they/their untuk jamak.", "its (milik) \u2260 it's (it is).", "Setelah preposisi pakai bentuk objek: between you and me."],
    examples: [["The company raised their prices.", "The company raised its prices."], ["Bees use its wings to fan the hive.", "Bees use their wings to fan the hive."]]
  },
  {
    id: "wordform",
    name: "Bentuk Kata (Noun, Verb, Adjective, Adverb)",
    explain: "Posisi menentukan bentuk kata: setelah artikel \u2192 noun; menerangkan noun \u2192 adjective; menerangkan verb/adjective \u2192 adverb.",
    rules: ["the + adj + NOUN: the rapid GROWTH.", "verb + ADVERB: grew RAPIDLY.", "Akhiran: -tion/-ment/-ity (noun), -ive/-ous/-al (adj), -ly (adv), -ize/-en (verb)."],
    examples: [["The rapidly growth of cities causes problems.", "The rapid growth of cities causes problems."], ["She sings beautiful.", "She sings beautifully."]]
  },
  {
    id: "prep",
    name: "Preposisi",
    explain: "Beberapa kata selalu berpasangan dengan preposisi tertentu, dan preposisi waktu/tempat punya aturan tetap.",
    rules: ["in + bulan/tahun, on + hari/tanggal, at + jam.", "depend on, consist of, interested in, capable of, responsible for, similar to, different from.", "Preposisi diikuti noun atau V-ing."],
    examples: [["The book consists in ten chapters.", "The book consists of ten chapters."], ["She was born on 1998.", "She was born in 1998."]]
  },
  {
    id: "plural",
    name: "Bentuk Tunggal/Jamak Kata Benda",
    explain: "Kata benda yang dapat dihitung harus jamak setelah many, several, a few, both, kinds of, one of the.",
    rules: ["one of the + jamak: one of the oldest CITIES.", "Jamak tak beraturan: phenomenon\u2192phenomena, criterion\u2192criteria, datum\u2192data, analysis\u2192analyses.", "Kata benda tak terhitung (equipment, furniture, research) tidak dijamakkan."],
    examples: [["She is one of the best student in class.", "She is one of the best students in class."], ["Several species of bird lives here.", "Several species of birds live here."]]
  },
  {
    id: "quantifier",
    name: "Kuantitas (much/many, few/little, amount/number)",
    explain: "many, few, number untuk benda terhitung; much, little, amount untuk benda tak terhitung.",
    rules: ["fewer + jamak; less + tak terhitung.", "a large number of students / a large amount of water.", "Every + tunggal; all + jamak."],
    examples: [["There are less students this year.", "There are fewer students this year."], ["A large amount of people attended.", "A large number of people attended."]]
  },
  {
    id: "appositive",
    name: "Aposisi",
    explain: "Aposisi adalah frasa benda yang menjelaskan kata benda lain, biasanya diapit koma, tanpa kata kerja.",
    rules: ["Aposisi tidak memakai kata kerja atau who/which.", "A popular tourist spot, Bali attracts\u2026 (frasa benda di awal).", "Bedakan dengan klausa relatif yang memakai who/which + verb."],
    examples: [["Mount Fuji, it is Japan's highest peak, is a volcano.", "Mount Fuji, Japan's highest peak, is a volcano."], ["Is a large mammal, the whale breathes air.", "A large mammal, the whale breathes air."]]
  },
  {
    id: "conjunction",
    name: "Konjungsi Berpasangan",
    explain: "Pasangan tetap: both\u2026and, either\u2026or, neither\u2026nor, not only\u2026but also, whether\u2026or.",
    rules: ["Jangan campur pasangan: both\u2026or salah, neither\u2026or salah.", "Unsur setelah tiap bagian harus paralel.", "Neither\u2026nor + subjek: kata kerja mengikuti subjek terdekat."],
    examples: [["Both the teacher or the students agreed.", "Both the teacher and the students agreed."], ["Neither the map or the guide helped.", "Neither the map nor the guide helped."]]
  },
  {
    id: "redundancy",
    name: "Redundansi & Kata Berlebih",
    explain: "TOEFL menandai kata yang mengulang makna atau tidak perlu.",
    rules: ["return back, repeat again, advance forward, new innovation \u2192 berlebih.", "Jangan memakai dua kata dengan makna sama (each and every bisa, tetapi often frequently salah).", "Jangan menambah subjek ganda: My brother he\u2026"],
    examples: [["Please repeat the question again.", "Please repeat the question."], ["The students they finished early.", "The students finished early."]]
  },
  {
    id: "adj-adv",
    name: "Adjective vs Adverb & Urutan Kata Sifat",
    explain: "Linking verb (be, seem, become, look, feel, taste) diikuti adjective, bukan adverb. Adverb menerangkan kata kerja aksi.",
    rules: ["The soup tastes good (bukan well).", "enough setelah adjective: old enough.", "so + adj + that; such + (a) + adj + noun + that."],
    examples: [["The plan seems reasonably.", "The plan seems reasonable."], ["It was so a hot day that we stayed inside.", "It was such a hot day that we stayed inside."]]
  },
  {
    id: "modal",
    name: "Modal (can, must, should, may)",
    explain: "Modal selalu diikuti V1 (bentuk dasar), tanpa to dan tanpa -s.",
    rules: ["She can swims \u2192 She can swim.", "must have + V3 untuk dugaan lampau.", "Jangan dua modal berurutan (will can salah \u2192 will be able to)."],
    examples: [["Students must to register online.", "Students must register online."], ["He will can attend the meeting.", "He will be able to attend the meeting."]]
  },
  {
    id: "subjunctive",
    name: "Subjunctive (insist, suggest, essential that)",
    explain: "Setelah kata seperti suggest, recommend, insist, require, essential, important + that, kata kerja memakai bentuk dasar.",
    rules: ["The doctor suggested that he rest (bukan rests).", "It is essential that every student be on time.", "Berlaku untuk semua subjek, termasuk he/she/it."],
    examples: [["The professor insisted that she submits the paper.", "The professor insisted that she submit the paper."], ["It is vital that he takes the medicine.", "It is vital that he take the medicine."]]
  }
];

// src/content/structure.js
var STRUCTURE = [
  ["s001", "The Grand Canyon, ___ by the Colorado River over millions of years, attracts visitors from around the world.", ["carved", "was carved", "it was carved", "carving"], 0, "reduced", "Klausa relatif tereduksi bermakna pasif: which was carved \u2192 carved."],
  ["s002", "___ the largest planet in the solar system, Jupiter has at least 90 moons.", ["It is", "Is", "As", "Which is"], 2, "appositive", "Butuh frasa pembuka tanpa kata kerja kedua; 'As the largest planet' benar. 'It is' membuat dua klausa tanpa penghubung."],
  ["s003", "Coral reefs ___ some of the most diverse ecosystems on Earth.", ["they are", "are", "being", "which are"], 1, "clause", "Kalimat belum punya kata kerja utama; 'are' melengkapinya."],
  ["s004", "Not until the invention of the telescope ___ the moons of Jupiter.", ["astronomers could see", "could astronomers see", "astronomers see", "seeing astronomers"], 1, "inversion", "Not until \u2026 di awal kalimat \u2192 inversi: could + subjek + verb."],
  ["s005", "The more carefully a scientist plans an experiment, ___ the results are likely to be.", ["more reliable", "the more reliable", "the most reliable", "more reliably"], 1, "compare", "Pola double comparative: the more \u2026, the more \u2026"],
  ["s006", "Honeybees communicate the location of food ___ a series of dances.", ["by performing", "they perform", "performed", "to performing"], 0, "gerund-inf", "Setelah preposisi 'by' gunakan V-ing."],
  ["s007", "___ in 1636, Harvard is the oldest university in the United States.", ["Founding", "It was founded", "Founded", "Was founded"], 2, "reduced", "Universitas didirikan (pasif) \u2192 frasa V3 'Founded in 1636'."],
  ["s008", "Mercury is the planet ___ to the sun.", ["closest", "is closest", "the closest", "that closest"], 0, "compare", "'the planet closest to the sun' \u2014 superlatif sebagai keterangan setelah noun; 'the' sudah ada sebelum planet."],
  ["s009", "Although glass appears solid, ___ made from melted sand.", ["is", "it is", "being", "which is"], 1, "clause", "Klausa utama butuh subjek dan kata kerja: 'it is'."],
  ["s010", "The human brain contains approximately 86 billion neurons, ___ communicate through electrical signals.", ["they", "which", "and which they", "that they"], 1, "relative", "Butuh kata ganti relatif sebagai subjek klausa: 'which communicate'."],
  ["s011", "___ the weather was terrible, the expedition reached the summit.", ["Despite", "Because of", "Although", "In spite"], 2, "connector", "Diikuti klausa (subjek + verb) \u2192 konjungsi 'Although'."],
  ["s012", "Benjamin Franklin was a printer, a scientist, and ___.", ["he was a diplomat", "a diplomat", "diplomatic", "as a diplomat"], 1, "parallel", "Paralel dengan 'a printer, a scientist' \u2192 'a diplomat'."],
  ["s013", "Penguins cannot fly, ___ they are excellent swimmers.", ["but", "and so", "because", "unless"], 0, "connector", "Hubungan pertentangan \u2192 'but'."],
  ["s014", "It was in 1869 ___ the first transcontinental railroad in the United States was completed.", ["when it", "that", "which", "and"], 1, "noun-clause", "Pola cleft sentence: It was \u2026 that \u2026"],
  ["s015", "Only after the storm had passed ___ to leave their homes.", ["residents were allowed", "were residents allowed", "residents allowed", "allowing residents"], 1, "inversion", "Only after \u2026 di awal \u2192 inversi pada klausa utama."],
  ["s016", "The amount of rainfall in a desert is ___ than in a rainforest.", ["much less", "much fewer", "more less", "very little"], 0, "quantifier", "Rainfall tidak terhitung \u2192 less; 'much' memperkuat comparative."],
  ["s017", "Scientists are still investigating ___ dinosaurs became extinct.", ["why did", "why", "the reason why did", "because"], 1, "noun-clause", "Klausa nomina memakai urutan pernyataan: why dinosaurs became \u2026"],
  ["s018", "A desert plant must store water ___ during long dry periods.", ["to survive", "survived", "for surviving it", "survives"], 0, "gerund-inf", "To + V1 untuk menyatakan tujuan."],
  ["s019", "___ is one of the most important skills for academic success.", ["Read critically", "Reading critically", "To reading critically", "Critical read"], 1, "gerund-inf", "Gerund sebagai subjek kalimat."],
  ["s020", "The Mississippi River, ___ flows for over 3,700 kilometers, is one of the longest rivers in North America.", ["it", "that", "which", "where"], 2, "relative", "Setelah koma (non-defining), gunakan 'which'."],
  ["s021", "Had the engineers tested the bridge more carefully, the collapse ___.", ["would not happen", "would not have happened", "will not happen", "had not happened"], 1, "conditional", "Inversi kondisional tipe 3: Had + V3 \u2192 would have + V3."],
  ["s022", "Many animals rely on camouflage ___ predators.", ["avoiding", "to avoid", "avoided", "for avoid"], 1, "gerund-inf", "rely on something to do something \u2014 'to avoid' menyatakan tujuan."],
  ["s023", "The Statue of Liberty was a gift from France ___ the friendship between the two nations.", ["symbolizing", "symbolized", "it symbolized", "was symbolizing"], 0, "reduced", "Klausa tereduksi aktif (which symbolized \u2192 symbolizing)."],
  ["s024", "___ more than 70 percent of the Earth's surface, oceans regulate the global climate.", ["Covering", "Cover", "They cover", "Covered"], 0, "reduced", "Oceans menutupi (aktif) \u2192 'Covering'."],
  ["s025", "The professor recommended that every student ___ the article before class.", ["reads", "read", "to read", "reading"], 1, "subjunctive", "recommend that + subjek + V1 (subjunctive)."],
  ["s026", "Neither the students nor the teacher ___ aware of the schedule change.", ["were", "was", "have been", "being"], 1, "conjunction", "Neither \u2026 nor: kata kerja mengikuti subjek terdekat (the teacher \u2192 was)."],
  ["s027", "Elephants are known for their intelligence, memory, and ___.", ["they are social", "social behavior", "socially", "behaving social"], 1, "parallel", "Paralel dengan noun 'intelligence, memory' \u2192 'social behavior'."],
  ["s028", "Rarely ___ such a large earthquake in this region.", ["scientists have recorded", "have scientists recorded", "scientists recorded", "recording scientists"], 1, "inversion", "Rarely di awal \u2192 inversi: have + subjek + V3."],
  ["s029", "The Sahara is ___ desert in the world.", ["the largest hot", "largest hot", "the most large hot", "larger hot"], 0, "compare", "Superlatif butuh 'the' dan bentuk -est."],
  ["s030", "___ Thomas Edison invented the light bulb is a common misconception; many inventors contributed.", ["What", "That", "Because", "Whether"], 1, "noun-clause", "'That + klausa' sebagai subjek: That Edison invented \u2026 is a misconception."],
  ["s031", "Bats are the only mammals ___ truly fly.", ["can", "that can", "they can", "which they"], 1, "relative", "Klausa relatif menerangkan 'mammals': that can fly."],
  ["s032", "The population of Jakarta ___ rapidly since the 1970s.", ["grew", "has grown", "is growing", "grows"], 1, "tense", "'since' \u2192 present perfect."],
  ["s033", "By the time the firefighters arrived, the building ___.", ["already collapsed", "had already collapsed", "has already collapsed", "already collapsing"], 1, "tense", "By the time + past \u2192 past perfect."],
  ["s034", "The first successful vaccine ___ by Edward Jenner in 1796.", ["developed", "was developed", "has developed", "was developing"], 1, "passive", "Vaksin dikembangkan \u2192 pasif simple past."],
  ["s035", "Some metals, such as copper, are ___ conductors of electricity.", ["excellent", "excellently", "excellence", "excel"], 0, "wordform", "Menerangkan noun 'conductors' \u2192 adjective."],
  ["s036", "The ancient city of Pompeii was buried ___ the eruption of Mount Vesuvius in 79 CE.", ["during", "while", "when", "as"], 0, "connector", "Diikuti noun phrase \u2192 preposisi 'during'."],
  ["s037", "___ the cheetah is the fastest land animal, it can maintain top speed for only a short distance.", ["Despite", "Even though", "Because", "However"], 1, "connector", "Klausa pertentangan \u2192 'Even though'."],
  ["s038", "The research team consisted ___ biologists, chemists, and engineers.", ["in", "of", "with", "from"], 1, "prep", "consist of."],
  ["s039", "The committee has not yet decided ___ to accept the proposal.", ["if or not", "whether", "that", "what"], 1, "noun-clause", "whether + to-infinitive."],
  ["s040", "One of the most famous ___ in American literature is Mark Twain.", ["writer", "writers", "writing", "written"], 1, "plural", "one of the + jamak."],
  ["s041", "Owls hunt at night, ___ makes them nocturnal predators.", ["it", "which", "that it", "what"], 1, "relative", "'which' merujuk seluruh klausa sebelumnya."],
  ["s042", "___ water freezes, it expands.", ["When", "During", "Because of", "Since of"], 0, "connector", "Diikuti klausa \u2192 konjungsi 'When'."],
  ["s043", "The Wright brothers were the first ___ a powered airplane.", ["to fly", "flying", "who flying", "flew"], 0, "gerund-inf", "the first + to-infinitive."],
  ["s044", "Not only ___ beautiful, but it is also rich in minerals.", ["the region is", "is the region", "the region", "being the region"], 1, "inversion", "Not only di awal kalimat \u2192 inversi."],
  ["s045", "A rainbow appears ___ sunlight passes through raindrops.", ["when", "during", "despite", "so that"], 0, "connector", "Hubungan waktu dengan klausa \u2192 when."],
  ["s046", "The instructions were so confusing ___ nobody could follow them.", ["as", "that", "than", "which"], 1, "adj-adv", "so + adj + that."],
  ["s047", "The library offers ___ for students who need help with research.", ["an information", "informations", "information", "a informations"], 2, "article", "information tidak terhitung \u2014 tanpa a/an dan tanpa -s."],
  ["s048", "It is essential that the samples ___ at a constant temperature.", ["are kept", "be kept", "kept", "keeping"], 1, "subjunctive", "essential that + be + V3 (subjunctive pasif)."],
  ["s049", "Each of the participants ___ a consent form before the study began.", ["sign", "signed", "have signed", "were signing"], 1, "sva", "Each of \u2026 tunggal; past karena 'before the study began'. 'signed' cocok."],
  ["s050", "The cost of living in big cities ___ every year.", ["increase", "increases", "are increasing", "have increased"], 1, "sva", "Subjek inti 'the cost' tunggal \u2192 increases."],
  ["s051", "Mount Everest, ___ in the Himalayas, is the highest mountain above sea level.", ["located", "locating", "it is located", "is located"], 0, "reduced", "which is located \u2192 located."],
  ["s052", "The professor asked the students ___ their essays by Friday.", ["submit", "to submit", "submitting", "submitted"], 1, "gerund-inf", "ask + object + to-infinitive."],
  ["s053", "Although the theory is widely accepted, ___ some scientists who disagree.", ["there are", "they are", "it has", "there is"], 0, "clause", "there are + noun jamak (some scientists)."],
  ["s054", "The new bridge is twice ___ the old one.", ["as long as", "longer as", "as longer than", "long as"], 0, "compare", "twice as + adj + as."],
  ["s055", "If the ice caps continue to melt, sea levels ___.", ["rise", "will rise", "would rise", "rose"], 1, "conditional", "Kondisional tipe 1: if + present, will + V1."],
  ["s056", "Dolphins are mammals ___ breathe air through a blowhole.", ["what", "who they", "that", "they"], 2, "relative", "Klausa relatif: mammals that breathe."],
  ["s057", "The museum houses ___ collection of ancient coins.", ["a remarkable", "remarkable", "a remarkably", "remarkably"], 0, "article", "collection tunggal terhitung \u2192 a + adjective."],
  ["s058", "Students who wish to graduate early must ___ extra courses in summer.", ["to take", "taking", "take", "took"], 2, "modal", "must + V1."],
  ["s059", "The city's subway system, ___ in 1904, is one of the oldest in the world.", ["opened", "opening", "was opened", "which opened it"], 0, "reduced", "which was opened \u2192 opened (pasif)."],
  ["s060", "Global temperatures have risen, ___ to more frequent heat waves.", ["leading", "led", "they lead", "and leading"], 0, "reduced", "Frasa V-ing menyatakan akibat: \u2026, leading to \u2026"],
  ["s061", "___ the Industrial Revolution, most people worked on farms.", ["Before", "Before that", "Until it", "When"], 0, "connector", "Diikuti noun phrase \u2192 preposisi 'Before'."],
  ["s062", "The volcano has been dormant ___ more than 300 years.", ["since", "for", "during", "in"], 1, "tense", "for + durasi."],
  ["s063", "Hardly ___ the stage when the audience began to applaud.", ["the singer had stepped onto", "had the singer stepped onto", "the singer stepped onto", "stepped the singer onto"], 1, "inversion", "Hardly \u2026 when \u2192 inversi past perfect."],
  ["s064", "The criteria for admission ___ clearly on the university website.", ["is listed", "are listed", "listing", "has listed"], 1, "sva", "criteria adalah bentuk jamak dari criterion \u2192 are listed."],
  ["s065", "Teachers should encourage students to think ___.", ["independent", "independently", "independence", "independents"], 1, "wordform", "Menerangkan verb 'think' \u2192 adverb."],
  ["s066", "___ in 1889, the Eiffel Tower was the tallest structure in the world for 41 years.", ["Completed", "Completing", "It was completed", "Was completed"], 0, "reduced", "Menara diselesaikan (pasif) \u2192 frasa V3 'Completed'."],
  ["s067", "There are ___ students in the advanced class than in the beginner class.", ["less", "fewer", "little", "much"], 1, "quantifier", "students terhitung \u2192 fewer."],
  ["s068", "The scientist ___ work led to the discovery of DNA's structure was Rosalind Franklin.", ["who", "whose", "which", "that her"], 1, "relative", "Kepemilikan \u2192 whose + noun."],
  ["s069", "Either the manager ___ her assistant will attend the conference.", ["and", "nor", "or", "but"], 2, "conjunction", "either \u2026 or."],
  ["s070", "Salt is used not only to flavor food but also ___ it.", ["preserving", "to preserve", "preserved", "preserves"], 1, "parallel", "Paralel dengan 'to flavor' \u2192 'to preserve'."],
  ["s071", "The concert was canceled ___ the heavy rain.", ["because", "because of", "since", "due"], 1, "connector", "Diikuti noun phrase \u2192 'because of'."],
  ["s072", "Most of the energy on Earth ___ from the sun.", ["come", "comes", "coming", "are coming"], 1, "sva", "most of + noun tak terhitung (energy) \u2192 tunggal."],
  ["s073", "It was ___ difficult problem that no one could solve it.", ["so", "such a", "too", "very"], 1, "adj-adv", "such + a + adj + noun + that."],
  ["s074", "___ of the two proposals was accepted by the board.", ["Neither", "None", "Nor", "Not"], 0, "conjunction", "Neither of the two + tunggal."],
  ["s075", "The tallest trees in the world, redwoods can grow ___ 100 meters.", ["more", "more than", "than more", "most than"], 1, "compare", "more than + angka."],
  ["s076", "Most plants need sunlight, water, and carbon dioxide ___ photosynthesis.", ["for", "to", "so", "doing"], 0, "prep", "for + noun (tujuan)."],
  ["s077", "The lecture was ___ that many students fell asleep.", ["so boring", "such boring", "too boring", "boring so"], 0, "adj-adv", "so + adj + that."],
  ["s078", "The ancient Egyptians, ___ built the pyramids, were skilled engineers.", ["they", "who", "whom", "which"], 1, "relative", "Orang sebagai subjek klausa relatif \u2192 who."],
  ["s079", "___ by a physical education teacher in 1891, basketball is now played worldwide.", ["Invented", "Inventing", "It was invented", "Invention"], 0, "reduced", "Basket ditemukan (pasif) \u2192 V3."],
  ["s080", "Never before ___ visited the national park in a single year.", ["so many people have", "have so many people", "so many people had", "so many have people"], 1, "inversion", "Never before di awal \u2192 inversi: have + subjek + V3."]
];

// src/content/errorid.js
var ERRORID = [
  ["e001", "The [A:population] of the city [B:have] grown [C:rapidly] [D:since] 1990.", "B", "sva", "Subjek inti 'population' tunggal \u2192 has grown."],
  ["e002", "Honeybees [A:use] [B:its] complex dances [C:to communicate] the location [D:of] flowers.", "B", "pronoun", "Merujuk 'honeybees' (jamak) \u2192 their."],
  ["e003", "The [A:invention] of the printing press made books [B:more cheaper] and [C:easier] [D:to obtain].", "B", "compare", "Jangan gabungkan more dengan -er \u2192 cheaper."],
  ["e004", "Thomas Jefferson was [A:a] president, an architect, [B:and] [C:invented] [D:many devices].", "C", "parallel", "Daftar noun: a president, an architect, and an inventor."],
  ["e005", "The [A:early] settlers [B:arrived] in America [C:seeking] religious freedom and [D:economically] opportunity.", "D", "wordform", "Menerangkan noun 'opportunity' \u2192 economic."],
  ["e006", "The Amazon rainforest [A:produces] about 6 percent [B:of] the world's oxygen and [C:it] [D:home] to millions of species.", "C", "clause", "Klausa kedua tidak punya kata kerja: and is home\u2026 (hapus 'it' atau ganti 'it is')."],
  ["e007", "Despite [A:it] was [B:expensive], the new telescope [C:was purchased] by the [D:university].", "A", "connector", "Despite + noun; untuk klausa gunakan 'Although it was expensive'."],
  ["e008", "Each of the [A:students] [B:are] required [C:to submit] a research paper [D:by] May.", "B", "sva", "Each of \u2026 \u2192 is required."],
  ["e009", "The [A:scientist] [B:which] discovered the vaccine [C:was awarded] a [D:prize].", "B", "relative", "Orang \u2192 who discovered."],
  ["e010", "Sharks [A:have existed] [B:since] more than 400 million years, [C:long] before the [D:first] dinosaurs appeared.", "B", "tense", "Durasi (more than 400 million years) \u2192 for."],
  ["e011", "Coffee [A:was] [B:first] cultivated in Ethiopia, [C:where] it [D:was grew] wild.", "D", "passive", "grew wild (aktif, intransitif) \u2014 'was grew' salah bentuk."],
  ["e012", "The [A:rapidly] growth of [B:online] learning has [C:changed] the way students [D:study].", "A", "wordform", "Menerangkan noun 'growth' \u2192 rapid."],
  ["e013", "Mount Everest [A:is] the [B:most highest] mountain [C:above] sea level [D:in the world].", "B", "compare", "Superlatif cukup 'highest'."],
  ["e014", "[A:A] number of tourists [B:visits] the [C:ancient] temple [D:every year].", "B", "sva", "A number of + jamak \u2192 visit."],
  ["e015", "Water [A:boils] [B:at] 100 degrees Celsius [C:at] sea level, but at higher altitudes it boils at [D:lowest] temperatures.", "D", "compare", "Dua kondisi dibandingkan \u2192 lower temperatures."],
  ["e016", "The [A:professor] suggested that he [B:revises] his essay [C:before] [D:submitting] it.", "B", "subjunctive", "suggest that + V1 \u2192 revise."],
  ["e017", "Bats are [A:the only] mammals [B:capable] [C:to] [D:true flight].", "C", "prep", "capable of + noun \u2192 capable of true flight."],
  ["e018", "The [A:information] in the report [B:were] [C:carefully] [D:checked].", "B", "sva", "Information tidak terhitung \u2192 was."],
  ["e019", "[A:Although] the experiment failed, [B:but] the researchers [C:learned] [D:valuable] lessons.", "B", "connector", "Although sudah menghubungkan; hapus 'but'."],
  ["e020", "Penguins [A:spend] [B:as much as] 75 percent of [C:its] lives [D:in the water].", "C", "pronoun", "Penguins jamak \u2192 their lives."],
  ["e021", "The [A:Great Wall] of China [B:was build] over [C:many] [D:centuries].", "B", "passive", "Pasif: was built."],
  ["e022", "She [A:has worked] at the museum [B:since] [C:five] [D:years].", "B", "tense", "Durasi \u2192 for five years."],
  ["e023", "[A:One of] the [B:most important] [C:discovery] of the century was [D:penicillin].", "C", "plural", "one of the most important discoveries."],
  ["e024", "The students [A:were] [B:interested] [C:to learn] about [D:ancient] civilizations.", "C", "gerund-inf", "interested in learning."],
  ["e025", "Venus is [A:similar] [B:with] Earth in size, [C:but] its atmosphere is [D:extremely] hot.", "B", "prep", "similar to."],
  ["e026", "The snow leopard [A:live] in the mountains [B:of] Central Asia, [C:where] it hunts [D:mainly] at dawn.", "A", "sva", "Subjek tunggal 'the snow leopard' \u2192 lives."],
  ["e027", "Photosynthesis [A:is the process] [B:by which] plants [C:converts] sunlight into [D:chemical] energy.", "C", "sva", "plants jamak \u2192 convert."],
  ["e028", "[A:There is] [B:many] reasons why students [C:choose] to study [D:abroad].", "A", "sva", "many reasons \u2192 There are."],
  ["e029", "The museum [A:closed] [B:early] because of the [C:heavily] [D:snowfall].", "C", "wordform", "Menerangkan noun 'snowfall' \u2192 heavy."],
  ["e030", "Children [A:usually] [B:learn] languages [C:more easily] than [D:adults are].", "D", "compare", "Sejajar dengan 'learn' \u2192 than adults do."],
  ["e031", "The [A:artist] [B:who] paintings hang in the gallery [C:was born] [D:in] Mexico.", "B", "relative", "Kepemilikan \u2192 whose paintings."],
  ["e032", "[A:Never] [B:I have] seen [C:such] a beautiful [D:sunset].", "B", "inversion", "Never di awal \u2192 Never have I seen."],
  ["e033", "The [A:number] of deer in this forest [B:have] increased [C:since] hunting [D:was banned].", "B", "sva", "The number of \u2026 tunggal \u2192 has increased."],
  ["e034", "The [A:more] you practice, the [B:better] you [C:will become] at [D:speak] English.", "D", "gerund-inf", "Setelah preposisi 'at' \u2192 speaking."],
  ["e035", "[A:Because of] the bridge [B:was] closed, drivers had to [C:take] a [D:longer] route.", "A", "connector", "Diikuti klausa \u2192 Because the bridge was closed."],
  ["e036", "The [A:equipments] in the laboratory [B:are] [C:very] [D:expensive].", "A", "plural", "equipment tidak terhitung \u2192 The equipment \u2026 is."],
  ["e037", "Lions live in groups [A:called] prides, [B:which] [C:consists] of several [D:females].", "C", "sva", "which merujuk 'prides' (jamak) \u2192 consist."],
  ["e038", "It is [A:important] that every [B:student] [C:attends] the [D:orientation].", "C", "subjunctive", "important that + V1 \u2192 attend."],
  ["e039", "The book [A:is] [B:so] interesting [C:than] I read it [D:twice].", "C", "adj-adv", "so \u2026 that."],
  ["e040", "[A:Discovered] in 1928, penicillin [B:became] [C:the first] widely [D:use] antibiotic.", "D", "wordform", "widely used antibiotic (participle sebagai adjective)."],
  ["e041", "The [A:new] library is [B:large] [C:than] the old one [D:by far].", "B", "compare", "Comparative \u2192 larger than."],
  ["e042", "Glaciers [A:cover] about 10 percent of the Earth's land and [B:store] [C:most] of its fresh [D:watery].", "D", "wordform", "Butuh noun setelah adjective 'fresh' \u2192 fresh water."],
  ["e043", "The [A:committee] [B:has decided] [C:postponing] the meeting [D:until] next week.", "C", "gerund-inf", "decide + to-infinitive \u2192 to postpone."],
  ["e044", "[A:Most] birds [B:build] nests [C:to protect] [D:its] eggs.", "D", "pronoun", "birds jamak \u2192 their eggs."],
  ["e045", "The [A:human] heart [B:beats] [C:approximately] 100,000 times [D:a days].", "D", "plural", "a day (tunggal)."],
  ["e046", "Students [A:must to] register [B:for] classes [C:before] the semester [D:begins].", "A", "modal", "must + V1 \u2192 must register."],
  ["e047", "The city's [A:first] subway line [B:was opened] [C:in] 1904 and [D:still carry] passengers today.", "D", "sva", "Subjek tunggal 'subway line' + present \u2192 still carries."],
  ["e048", "She [A:was] [B:the] [C:most] intelligent [D:of the two] candidates.", "C", "compare", "Dua kandidat \u2192 the more intelligent."],
  ["e049", "Earthquakes [A:occur] [B:when] tectonic plates [C:suddenly] [D:shifts].", "D", "sva", "plates jamak \u2192 shift."],
  ["e050", "[A:An] university degree [B:can] open [C:many] doors [D:for] graduates.", "A", "article", "university diawali bunyi /ju/ \u2192 a university."],
  ["e051", "The [A:results] of the survey [B:was] [C:surprising] to [D:everyone].", "B", "sva", "results jamak \u2192 were."],
  ["e052", "Rice is [A:grown] in [B:wet] fields [C:called] paddies, [D:where] needs a lot of water.", "D", "relative", "Butuh subjek: which needs (rice) atau 'and it needs'."],
  ["e053", "The tour guide [A:explained] [B:us] the history [C:of] the [D:castle].", "B", "prep", "explain something to someone \u2192 explained the history to us."],
  ["e054", "[A:Both] the teacher [B:or] the students [C:enjoyed] the [D:field trip].", "B", "conjunction", "both \u2026 and."],
  ["e055", "The [A:population] of elephants [B:have declined] [C:because of] [D:illegal] hunting.", "B", "sva", "population tunggal \u2192 has declined."],
  ["e056", "Dolphins [A:are known] [B:for] their [C:intelligence] and [D:playful].", "D", "parallel", "Paralel dengan noun 'intelligence' \u2192 playfulness."],
  ["e057", "[A:Please] return the books [B:back] to the library [C:by] [D:Friday].", "B", "redundancy", "return sudah berarti 'mengembalikan' \u2192 hapus back."],
  ["e058", "The scientists [A:they] [B:discovered] a new [C:species] of [D:frog].", "A", "redundancy", "Subjek ganda \u2192 hapus 'they'."],
  ["e059", "The [A:soup] [B:tastes] [C:wonderfully] after it [D:simmers] for an hour.", "C", "adj-adv", "Linking verb 'tastes' + adjective \u2192 wonderful."],
  ["e060", "If it [A:will rain] tomorrow, the [B:picnic] [C:will be] [D:canceled].", "A", "conditional", "Klausa if memakai present \u2192 If it rains."],
  ["e061", "Scientists do not [A:know] [B:why do] some whales [C:beach] [D:themselves].", "B", "noun-clause", "Klausa nomina \u2192 why some whales beach."],
  ["e062", "[A:The] Pacific Ocean is [B:the] [C:larger] ocean [D:on] Earth.", "C", "compare", "Lebih dari dua samudra \u2192 the largest."],
  ["e063", "The [A:children] [B:enjoyed] [C:to play] in the [D:snow].", "C", "gerund-inf", "enjoy + V-ing \u2192 playing."],
  ["e064", "Abraham Lincoln, [A:who] [B:he] was the 16th president, [C:is] remembered [D:for] ending slavery.", "B", "relative", "who sudah menjadi subjek \u2192 hapus 'he'."],
  ["e065", "There [A:are] [B:less] trees in the city [C:than] there [D:were] fifty years ago.", "B", "quantifier", "trees terhitung \u2192 fewer."],
  ["e066", "The Nile [A:is] [B:one of] the [C:longest] [D:river] in the world.", "D", "plural", "one of the longest + jamak \u2192 rivers."],
  ["e067", "[A:Her] presentation was [B:such] [C:informative] that everyone [D:took] notes.", "B", "adj-adv", "so + adj + that \u2192 so informative."],
  ["e068", "Ancient Romans [A:built] roads [B:that] [C:were] [D:straightly] and durable.", "D", "adj-adv", "be + adjective \u2192 straight."],
  ["e069", "[A:Each] student [B:should bring] [C:their] own [D:calculators].", "D", "plural", "Each student \u2026 own calculator (tunggal)."],
  ["e070", "The [A:amount] of [B:students] [C:enrolled] this year is [D:unusually] high.", "A", "quantifier", "students terhitung \u2192 number."],
  ["e071", "Light [A:travels] [B:fast] than sound, [C:which] is why we see lightning [D:before] we hear thunder.", "B", "compare", "Comparative \u2192 faster than."],
  ["e072", "The [A:ancient] Greeks [B:believed] that the Earth [C:is] the center of [D:the universe].", "C", "tense", "Sekuens waktu lampau (believed) \u2192 was."],
  ["e073", "[A:Despite of] the cold, the hikers [B:continued] [C:climbing] [D:toward] the summit.", "A", "connector", "Despite tanpa 'of' (atau 'In spite of')."],
  ["e074", "The [A:company] [B:raised] [C:their] prices [D:last month].", "C", "pronoun", "company tunggal \u2192 its prices."],
  ["e075", "Butterflies [A:taste] [B:with] their feet, [C:who] helps them [D:find] food.", "C", "relative", "Merujuk seluruh fakta (bukan orang) \u2192 which helps."]
];

// src/content/reading.js
var READING = [
  {
    id: "r01",
    title: "The Monarch Butterfly Migration",
    topic: "Biologi",
    text: `Each autumn, millions of monarch butterflies leave Canada and the northern United States and fly as far as 4,000 kilometers to the mountain forests of central Mexico. The journey is remarkable not only for its length but also because no single butterfly makes the round trip. The monarchs that arrive in Mexico have never been there before, yet they find the same small groups of trees that their great-grandparents used the previous winter.

The migrating generation is physically different from the summer generations. Summer monarchs live only two to six weeks, but the butterflies born in late summer enter a state called diapause, in which reproduction is delayed. This allows them to live for up to eight months, long enough to fly south, survive the winter, and begin the return trip in spring. As they travel north, they lay eggs on milkweed plants, and it is their descendants that complete the journey over several generations.

How the butterflies navigate has puzzled scientists for decades. Research suggests that monarchs use a "sun compass" located in their antennae and brains. Because the sun's position changes during the day, the insects must also have an internal clock that corrects for the time. On cloudy days, they may rely on the Earth's magnetic field as a backup.

Today the migration faces serious threats. Milkweed, the only plant on which monarch caterpillars can feed, has declined across much of North America as farmland and roadsides are cleared. Logging has also reduced the forests in Mexico where the butterflies spend the winter. Conservation groups now encourage people to plant milkweed in gardens, and parts of the wintering grounds have been declared protected areas.`,
    questions: [
      { q: "What is the passage mainly about?", o: ["How monarch caterpillars feed on milkweed", "The long-distance migration of monarch butterflies and the threats to it", "The forests of central Mexico", "Why butterflies live for only a few weeks"], a: 1, t: "main", e: "Seluruh bacaan membahas migrasi monarch: perjalanan, generasi, navigasi, dan ancaman." },
      { q: "According to paragraph 1, what is unusual about the migration?", o: ["The butterflies fly only at night", "No individual butterfly completes the entire round trip", "The butterflies travel in pairs", "The journey takes several years"], a: 1, t: "detail", e: "Paragraf 1: 'no single butterfly makes the round trip'." },
      { q: 'The word "remarkable" in paragraph 1 is closest in meaning to', o: ["dangerous", "extraordinary", "predictable", "brief"], a: 1, t: "vocab", e: "remarkable = luar biasa = extraordinary." },
      { q: "According to paragraph 2, diapause allows monarchs to", o: ["reproduce more quickly", "change color", "live much longer than summer monarchs", "fly at higher altitudes"], a: 2, t: "detail", e: "Diapause menunda reproduksi sehingga hidup hingga 8 bulan." },
      { q: 'The word "their" in paragraph 2 refers to', o: ["milkweed plants", "the butterflies traveling north", "eggs", "summer generations"], a: 1, t: "ref", e: "'it is their descendants' = keturunan kupu-kupu yang bermigrasi ke utara." },
      { q: "It can be inferred from paragraph 3 that a sun compass alone would be unreliable because", o: ["the sun moves across the sky during the day", "butterflies cannot see the sun", "the sun is too bright", "the Earth's magnetic field interferes with it"], a: 0, t: "infer", e: "Karena posisi matahari berubah, perlu jam internal untuk koreksi." },
      { q: "What do monarchs possibly use on cloudy days?", o: ["The position of the moon", "Landmarks such as rivers", "The Earth's magnetic field", "The smell of milkweed"], a: 2, t: "detail", e: "Paragraf 3: magnetic field sebagai cadangan." },
      { q: "All of the following are mentioned as threats to the migration EXCEPT", o: ["the loss of milkweed", "logging in Mexico", "the clearing of roadsides", "attacks by predators"], a: 3, t: "not", e: "Predator tidak disebut." },
      { q: "Why does the author mention gardens in paragraph 4?", o: ["To describe where monarchs spend the winter", "To give an example of a conservation effort", "To explain how milkweed spreads", "To criticize farmers"], a: 1, t: "purpose", e: "Menanam milkweed di kebun adalah upaya konservasi." },
      { q: "How is the passage organized?", o: ["A problem is described, followed by several unrelated solutions", "A phenomenon is described, explained, and then its threats are discussed", "Two theories are compared and one is rejected", "Events are listed in reverse chronological order"], a: 1, t: "org", e: "Deskripsi \u2192 penjelasan (generasi, navigasi) \u2192 ancaman." }
    ]
  },
  {
    id: "r02",
    title: "Continental Drift",
    topic: "Geologi",
    text: `In 1912 the German scientist Alfred Wegener proposed that the continents had once been joined in a single landmass, which he called Pangaea, and had slowly drifted apart. Wegener was not the first to notice that the coastlines of South America and Africa seem to fit together like pieces of a puzzle, but he was the first to gather a wide range of evidence to support the idea.

Wegener pointed out that identical fossils of plants and animals had been found on continents now separated by oceans. For example, fossils of Mesosaurus, a small freshwater reptile, appear in both Brazil and southern Africa. Because the animal could not have swum across a salty ocean, Wegener argued that the two regions must once have been connected. He also noted that rock layers and mountain ranges on opposite sides of the Atlantic matched closely, and that evidence of ancient glaciers existed in places that are now tropical.

Despite this evidence, most geologists rejected the theory. Their main objection was that Wegener could not explain what force was strong enough to move entire continents. His suggestion that continents plowed through the ocean floor was physically impossible, and critics pointed this out repeatedly.

The situation changed in the 1950s and 1960s, when new technology allowed scientists to map the ocean floor. They discovered long underwater mountain ranges where new crust was forming and spreading outward. This process, known as seafloor spreading, provided the missing mechanism. The modern theory of plate tectonics holds that the Earth's outer shell is broken into large plates that move on the hotter, softer layer beneath. Wegener, who died in 1930 during an expedition in Greenland, did not live to see his central idea accepted.`,
    questions: [
      { q: "What is the main idea of the passage?", o: ["Wegener's theory was ignored because of a lack of fossils", "Wegener's idea of drifting continents was rejected at first but later supported by new evidence", "Seafloor spreading was discovered by Wegener", "South America and Africa were once a single country"], a: 1, t: "main", e: "Bacaan menelusuri usulan Wegener, penolakannya, dan penerimaannya kemudian." },
      { q: "According to paragraph 1, what was new about Wegener's work?", o: ["He noticed that the coastlines fit together", "He collected many kinds of evidence for the idea", "He named the oceans", "He measured the speed of the continents"], a: 1, t: "detail", e: "Ia bukan yang pertama melihat kecocokan pantai, tetapi yang pertama mengumpulkan beragam bukti." },
      { q: "Why does the author mention Mesosaurus?", o: ["To show that reptiles could swim across oceans", "To give an example of fossil evidence supporting continental drift", "To describe the climate of Brazil", "To explain how glaciers formed"], a: 1, t: "purpose", e: "Fosil reptil air tawar di dua benua mendukung gagasan benua dulu bersatu." },
      { q: 'The word "identical" in paragraph 2 is closest in meaning to', o: ["ancient", "exactly alike", "unusual", "broken"], a: 1, t: "vocab", e: "identical = sama persis." },
      { q: "Which of the following is NOT mentioned as evidence Wegener used?", o: ["Matching rock layers", "Signs of glaciers in tropical regions", "Measurements of seafloor spreading", "Similar fossils on different continents"], a: 2, t: "not", e: "Seafloor spreading baru ditemukan 1950\u201360-an, setelah Wegener wafat." },
      { q: "According to paragraph 3, why did most geologists reject Wegener's theory?", o: ["He had no fossil evidence", "He could not explain what moved the continents", "His maps were inaccurate", "He refused to publish his data"], a: 1, t: "detail", e: "Keberatan utama: tidak ada mekanisme penggerak." },
      { q: 'The word "This" in paragraph 4 refers to', o: ["mapping the ocean floor", "new crust forming and spreading outward", "the death of Wegener", "the Earth's outer shell"], a: 1, t: "ref", e: "'This process' = kerak baru terbentuk dan menyebar." },
      { q: "It can be inferred that seafloor spreading was important because it", o: ["proved that Pangaea never existed", "explained how continents could move", "showed that the continents were not moving", "replaced the theory of plate tectonics"], a: 1, t: "infer", e: "Disebut sebagai 'the missing mechanism'." },
      { q: "According to the passage, the Earth's plates move on", o: ["the ocean surface", "a hotter, softer layer beneath them", "underground rivers", "the frozen core"], a: 1, t: "detail", e: "Paragraf 4." },
      { q: "What can be inferred about Wegener from the last sentence?", o: ["He changed his mind about his theory", "He was never fully recognized during his lifetime", "He discovered seafloor spreading in Greenland", "He disagreed with plate tectonics"], a: 1, t: "infer", e: "Ia wafat 1930 sebelum gagasannya diterima." }
    ]
  },
  {
    id: "r03",
    title: "The Erie Canal",
    topic: "Sejarah",
    text: `In the early nineteenth century, moving goods across the eastern United States was slow and expensive. The Appalachian Mountains separated the farms of the Great Lakes region from the port cities of the Atlantic coast, and shipping a ton of flour overland from Buffalo to New York City could cost more than the flour itself. Many people dreamed of a waterway that would connect the Great Lakes to the Hudson River.

When New York governor DeWitt Clinton proposed building such a canal, critics called it "Clinton's Ditch" and predicted that it would fail. The planned route was more than 580 kilometers long, and the United States had few trained engineers. Nevertheless, construction began in 1817. Workers, many of them recent immigrants from Ireland, dug the channel largely by hand, using shovels, horses, and simple machines. Engineers learned on the job and invented new tools, such as a device for pulling tree stumps out of the ground.

The canal opened in 1825 and was an immediate success. Shipping costs fell by about 90 percent, and the time needed to move goods from Buffalo to New York City dropped from several weeks to about one week. Tolls collected from boats paid for the construction cost within a decade. Towns along the route, including Rochester and Syracuse, grew rapidly into cities.

The canal's greatest effect, however, was on New York City. Goods from the expanding western states now flowed through its harbor, and it soon became the busiest port in the country. By the late nineteenth century, railroads had replaced the canal as the main way to transport freight, but by then New York's position as the nation's commercial center was secure.`,
    questions: [
      { q: "What does the passage mainly discuss?", o: ["The life of DeWitt Clinton", "The construction and impact of the Erie Canal", "The history of railroads in the United States", "Irish immigration to America"], a: 1, t: "main", e: "Fokus pada pembangunan dan dampak Kanal Erie." },
      { q: "According to paragraph 1, why was a canal needed?", o: ["Farmers wanted to travel to Europe", "Overland transportation was slow and expensive", "The Hudson River often flooded", "The Great Lakes were drying up"], a: 1, t: "detail", e: "Transport darat lambat dan mahal karena pegunungan." },
      { q: "Why does the author mention flour in paragraph 1?", o: ["To show that the region produced little food", "To illustrate how costly overland shipping was", "To describe the diet of early settlers", "To explain why Buffalo was founded"], a: 1, t: "purpose", e: "Ongkos kirim bisa melebihi harga tepungnya." },
      { q: `The phrase "Clinton's Ditch" suggests that critics`, o: ["admired the governor", "doubted the value of the project", "wanted the canal to be longer", "worked on the canal"], a: 1, t: "infer", e: "Julukan mengejek; kritikus memprediksi gagal." },
      { q: 'The word "Nevertheless" in paragraph 2 indicates', o: ["a result", "a contrast with the difficulties just described", "an example", "a time sequence"], a: 1, t: "vocab", e: "Nevertheless = meskipun demikian." },
      { q: "According to paragraph 2, how was most of the canal dug?", o: ["With steam-powered machines", "Largely by hand with simple tools", "By the army", "With explosives"], a: 1, t: "detail", e: "'dug the channel largely by hand'." },
      { q: "All of the following resulted from the canal's opening EXCEPT", o: ["lower shipping costs", "faster delivery of goods", "the growth of towns along the route", "the immediate end of railroad construction"], a: 3, t: "not", e: "Justru rel kereta kemudian menggantikan kanal." },
      { q: 'The word "its" in paragraph 4 refers to', o: ["the canal", "New York City", "the western states", "the country"], a: 1, t: "ref", e: "'its harbor' = pelabuhan New York City." },
      { q: "According to the passage, how long did it take for tolls to cover construction costs?", o: ["One year", "Less than ten years", "Fifty years", "The costs were never covered"], a: 1, t: "detail", e: "'within a decade'." },
      { q: "What can be inferred about the canal's importance after railroads became common?", o: ["New York City quickly lost its importance", "The canal had already helped establish New York's lasting economic position", "The canal was immediately closed", "Railroads followed a different route to the west"], a: 1, t: "infer", e: "Kalimat terakhir: posisi New York sudah aman." }
    ]
  },
  {
    id: "r04",
    title: "The Origins of Jazz",
    topic: "Seni & Musik",
    text: `Jazz is often described as America's most original contribution to music. It developed in the early twentieth century in New Orleans, a port city where many cultures met. African rhythms, European harmonies, and the musical traditions of the Caribbean all influenced the new style.

Several earlier forms of music contributed to jazz. The blues, which grew out of the work songs and spirituals of African Americans in the rural South, gave jazz its expressive "bent" notes and its emphasis on personal feeling. Ragtime, a popular piano style of the 1890s, contributed syncopation, a rhythm in which accents fall on beats that are normally weak. Brass bands, common at parades and funerals in New Orleans, provided the instruments\u2014trumpets, clarinets, and trombones\u2014that became central to early jazz groups.

What most clearly distinguished jazz from these earlier forms was improvisation. Instead of playing music exactly as written, jazz musicians created melodies spontaneously, often taking turns to play solos while the rest of the band continued the rhythm. Because much of the music was never written down, early jazz spread mainly through live performance and, later, through phonograph records.

During the 1920s, many musicians moved north to cities such as Chicago and New York in search of better opportunities. The trumpeter Louis Armstrong, who left New Orleans for Chicago in 1922, became one of the most influential figures in jazz history. His recordings showed that a solo could be the most important part of a performance rather than a short break between group passages. The popularity of jazz grew so quickly that the decade became known as the Jazz Age.`,
    questions: [
      { q: "What is the main topic of the passage?", o: ["The life of Louis Armstrong", "The development and features of early jazz", "Music education in New Orleans", "The decline of ragtime"], a: 1, t: "main", e: "Membahas asal-usul, pengaruh, ciri, dan penyebaran jazz awal." },
      { q: "According to paragraph 1, why did jazz develop in New Orleans?", o: ["It had the largest music school", "Many cultures came together there", "It was far from other cities", "The government supported musicians"], a: 1, t: "detail", e: "Kota pelabuhan tempat banyak budaya bertemu." },
      { q: "According to the passage, what did ragtime contribute to jazz?", o: ["Bent notes", "Syncopation", "Brass instruments", "Spirituals"], a: 1, t: "detail", e: "Ragtime \u2192 syncopation." },
      { q: 'The word "syncopation" is defined as', o: ["a type of brass instrument", "a rhythm with accents on normally weak beats", "a slow, sad song", "music written for funerals"], a: 1, t: "vocab", e: "Didefinisikan langsung di paragraf 2." },
      { q: "Which of the following best describes improvisation as explained in paragraph 3?", o: ["Reading music very quickly", "Creating music spontaneously while performing", "Copying records exactly", "Playing without any rhythm"], a: 1, t: "detail", e: "Menciptakan melodi secara spontan." },
      { q: 'The word "spontaneously" in paragraph 3 is closest in meaning to', o: ["carefully", "without planning", "loudly", "slowly"], a: 1, t: "vocab", e: "spontaneously = tanpa direncanakan." },
      { q: "It can be inferred from paragraph 3 that phonograph records were important because", o: ["they replaced live music completely", "much early jazz was not written down", "they were cheaper than sheet music in Europe", "musicians refused to perform live"], a: 1, t: "infer", e: "Karena tidak ditulis, penyebaran lewat pertunjukan dan rekaman." },
      { q: "Why did many musicians move north in the 1920s?", o: ["To escape the cold", "To find better opportunities", "To study classical music", "Because New Orleans banned jazz"], a: 1, t: "detail", e: "'in search of better opportunities'." },
      { q: "According to the passage, Louis Armstrong's recordings showed that", o: ["jazz should be played only in groups", "a solo could be the central part of a performance", "brass instruments were no longer necessary", "jazz was declining"], a: 1, t: "detail", e: "Paragraf 4." },
      { q: 'The word "His" in paragraph 4 refers to', o: ["Chicago's", "Louis Armstrong's", "the decade's", "New Orleans'"], a: 1, t: "ref", e: "His recordings = rekaman Armstrong." }
    ]
  },
  {
    id: "r05",
    title: "Sleep and Memory",
    topic: "Psikologi",
    text: `For much of history, sleep was considered a passive state in which the brain simply rested. Research over the past several decades has shown that this view is incorrect. During sleep, the brain remains highly active, and one of its most important tasks appears to be strengthening memories formed during the day.

Sleep consists of repeating cycles, each lasting about 90 minutes. Each cycle includes stages of non-rapid eye movement (NREM) sleep and a stage of rapid eye movement (REM) sleep, during which most vivid dreaming occurs. Scientists believe that different stages support different kinds of memory. Deep NREM sleep seems especially important for factual information, such as vocabulary or historical dates, while REM sleep may help with skills and emotional memories.

In one well-known type of experiment, participants learn a list of word pairs in the evening and are tested the next morning. Those who sleep normally remember significantly more pairs than those who are kept awake, even when both groups are tested at the same time of day. Brain recordings suggest that during deep sleep the hippocampus, a region involved in forming new memories, "replays" the day's experiences and transfers them to the cortex for long-term storage.

These findings have practical implications for students. Staying up all night before an exam may provide extra hours for review, but it can prevent the brain from consolidating what was studied. Studying over several days, with normal sleep in between, generally leads to better results than a single long session. Even a short nap after learning has been shown to improve recall in some studies.`,
    questions: [
      { q: "What is the passage mainly about?", o: ["The causes of dreams", "The role of sleep in strengthening memory", "How to fall asleep faster", "Differences between human and animal sleep"], a: 1, t: "main", e: "Fokus: sleep membantu konsolidasi memori." },
      { q: "According to paragraph 1, how did people traditionally view sleep?", o: ["As a time of intense brain activity", "As a passive state of rest", "As harmful to memory", "As a cause of illness"], a: 1, t: "detail", e: "'a passive state in which the brain simply rested'." },
      { q: "According to paragraph 2, how long does one sleep cycle last?", o: ["About 30 minutes", "About 90 minutes", "About three hours", "It varies from 5 to 10 hours"], a: 1, t: "detail", e: "'each lasting about 90 minutes'." },
      { q: "According to the passage, deep NREM sleep is especially important for", o: ["learning to ride a bicycle", "remembering facts such as vocabulary", "emotional memories only", "dreaming"], a: 1, t: "detail", e: "Paragraf 2." },
      { q: "Why does the author mention that both groups were tested at the same time of day?", o: ["To show that the test was unfair", "To rule out time of day as an explanation for the results", "To explain why participants were tired", "To describe the hippocampus"], a: 1, t: "purpose", e: "Menyingkirkan faktor jam tes sehingga perbedaan berasal dari tidur." },
      { q: 'The word "significantly" in paragraph 3 is closest in meaning to', o: ["slightly", "noticeably", "occasionally", "accidentally"], a: 1, t: "vocab", e: "significantly = secara berarti/jelas." },
      { q: "According to paragraph 3, what does the hippocampus do during deep sleep?", o: ["It shuts down completely", "It replays experiences and transfers them to the cortex", "It produces dreams", "It erases unimportant memories"], a: 1, t: "detail", e: "'replays' dan memindahkan ke korteks." },
      { q: 'The word "it" in paragraph 4 refers to', o: ["an exam", "staying up all night", "the brain", "review"], a: 1, t: "ref", e: "'it can prevent the brain\u2026' = begadang semalaman." },
      { q: "Which of the following would the author most likely recommend to a student?", o: ["Study for one long session the night before the test", "Spread study over several days with normal sleep", "Avoid napping after studying", "Study only in the morning"], a: 1, t: "infer", e: "Paragraf 4 menyarankan belajar beberapa hari dengan tidur normal." },
      { q: "Which of the following is NOT mentioned in the passage?", o: ["REM sleep", "Naps", "Word-pair experiments", "Sleep medication"], a: 3, t: "not", e: "Obat tidur tidak disebut." }
    ]
  },
  {
    id: "r06",
    title: "The Dust Bowl",
    topic: "Lingkungan",
    text: `During the 1930s, a series of severe dust storms struck the southern Great Plains of the United States, a region that included parts of Kansas, Oklahoma, Texas, Colorado, and New Mexico. The storms carried away millions of tons of topsoil and turned once-productive farmland into a desert-like landscape. The affected area became known as the Dust Bowl.

The disaster had both natural and human causes. The Great Plains naturally experience cycles of wet and dry years. In the early twentieth century, a period of unusually high rainfall, combined with high wheat prices, encouraged farmers to plow millions of acres of native grassland. The deep roots of the prairie grasses had held the soil in place for thousands of years. When the grasses were removed and a long drought began in 1931, nothing remained to protect the dry, loose soil from the strong winds of the plains.

The storms caused enormous hardship. Dust entered homes through every crack, covered furniture, and killed livestock. Many people developed a lung illness known as "dust pneumonia." Crops failed year after year, and thousands of families lost their farms. Roughly 2.5 million people eventually left the Plains states, many traveling west to California in search of work.

The Dust Bowl led to major changes in agricultural policy. In 1935 the federal government created the Soil Conservation Service, which taught farmers techniques such as contour plowing, crop rotation, and planting rows of trees to break the wind. These methods reduced erosion significantly. Although droughts have returned to the region since then, none has caused damage on the scale of the 1930s.`,
    questions: [
      { q: "What is the main purpose of the passage?", o: ["To describe the causes, effects, and response to the Dust Bowl", "To argue that farming should be banned on the Great Plains", "To explain how wheat is grown", "To compare droughts in different countries"], a: 0, t: "main", e: "Penyebab, dampak, dan respons kebijakan." },
      { q: "According to paragraph 2, what encouraged farmers to plow the grasslands?", o: ["Government orders", "High rainfall and high wheat prices", "A shortage of land in the east", "New types of grass"], a: 1, t: "detail", e: "Curah hujan tinggi dan harga gandum tinggi." },
      { q: "According to the passage, why were prairie grasses important?", o: ["They provided food for farmers", "Their roots held the soil in place", "They increased rainfall", "They attracted wildlife"], a: 1, t: "detail", e: "Akar dalam menahan tanah." },
      { q: 'The word "loose" in paragraph 2 is closest in meaning to', o: ["wet", "not firmly held together", "heavy", "fertile"], a: 1, t: "vocab", e: "loose = gembur, tidak padat." },
      { q: "All of the following are mentioned as effects of the storms EXCEPT", o: ["the death of livestock", "a lung illness", "people leaving the region", "a rise in wheat prices"], a: 3, t: "not", e: "Kenaikan harga gandum disebut sebagai penyebab sebelum bencana, bukan dampak." },
      { q: 'The word "Roughly" in paragraph 3 is closest in meaning to', o: ["exactly", "approximately", "violently", "fewer than"], a: 1, t: "vocab", e: "roughly = kira-kira." },
      { q: "According to paragraph 4, what did the Soil Conservation Service do?", o: ["It bought farms from families", "It taught farmers methods to reduce erosion", "It moved people to California", "It banned wheat farming"], a: 1, t: "detail", e: "Mengajarkan contour plowing, rotasi tanaman, penahan angin." },
      { q: 'The word "which" in paragraph 4 refers to', o: ["1935", "the federal government", "the Soil Conservation Service", "agricultural policy"], a: 2, t: "ref", e: "which taught farmers = Soil Conservation Service." },
      { q: "It can be inferred from the passage that the Dust Bowl", o: ["was caused only by bad weather", "might have been less severe if the grasslands had not been plowed", "affected only Kansas", "ended because farmers stopped growing crops"], a: 1, t: "infer", e: "Penghilangan rumput membuat tanah rentan." },
      { q: "What does the final sentence suggest?", o: ["Droughts no longer occur in the region", "Conservation methods have helped prevent a disaster of the same size", "The 1930s drought was the shortest on record", "Farmers have left the region completely"], a: 1, t: "infer", e: "Kekeringan kembali, tetapi kerusakan tidak sebesar 1930-an." }
    ]
  },
  {
    id: "r07",
    title: "Bioluminescence",
    topic: "Biologi",
    text: `Bioluminescence is the production of light by living organisms. Although a few land creatures, such as fireflies and certain fungi, can glow, the great majority of bioluminescent species live in the ocean. Scientists estimate that around three-quarters of animals in the deep sea produce their own light.

The light results from a chemical reaction. A molecule called luciferin reacts with oxygen, a process controlled by an enzyme called luciferase. The reaction releases energy in the form of light rather than heat, which is why bioluminescence is sometimes called "cold light." Most marine bioluminescence is blue or green, because these colors travel farthest through seawater.

Organisms use light for a variety of purposes. Some predators use it to attract prey. The anglerfish, for example, has a glowing lure that hangs in front of its mouth; small fish that approach the light are quickly eaten. Other animals use light for defense. Certain squid release a cloud of glowing fluid that confuses attackers, much as other squid release dark ink. Light can also serve as a form of camouflage. Many animals that live in the dim middle layers of the ocean have light-producing organs on their undersides. By matching the faint light coming from above, they avoid casting a shadow that predators below could see. This strategy is known as counter-illumination.

Bioluminescence also has uses for humans. Researchers have borrowed the genes responsible for light production to create tools that make cells visible under a microscope, allowing scientists to watch biological processes as they happen. Such tools have contributed to advances in the study of cancer and brain development.`,
    questions: [
      { q: "What is the passage mainly about?", o: ["Fireflies and fungi", "The nature, functions, and uses of bioluminescence", "The dangers of the deep sea", "How squid produce ink"], a: 1, t: "main", e: "Definisi, mekanisme, fungsi, dan manfaat bagi manusia." },
      { q: "According to paragraph 1, where do most bioluminescent species live?", o: ["In forests", "In the ocean", "In caves", "In deserts"], a: 1, t: "detail", e: "'the great majority \u2026 live in the ocean'." },
      { q: 'Why is bioluminescence called "cold light"?', o: ["It occurs only in cold water", "The reaction produces light rather than heat", "It is blue", "It lasts only a short time"], a: 1, t: "detail", e: "Energi dilepas sebagai cahaya, bukan panas." },
      { q: "According to the passage, why is most marine bioluminescence blue or green?", o: ["Those colors travel farthest in seawater", "Predators cannot see those colors", "Luciferin is blue", "Those colors require less oxygen"], a: 0, t: "detail", e: "Paragraf 2." },
      { q: "Why does the author mention the anglerfish?", o: ["To show how light is used to attract prey", "To describe a land animal", "To explain counter-illumination", "To give an example of defense"], a: 0, t: "purpose", e: "Umpan bercahaya menarik mangsa." },
      { q: 'The word "confuses" in paragraph 3 is closest in meaning to', o: ["attracts", "bewilders", "injures", "feeds"], a: 1, t: "vocab", e: "confuse = membingungkan = bewilder." },
      { q: "According to paragraph 3, counter-illumination helps animals", o: ["find mates", "avoid casting a visible shadow", "attract prey from below", "communicate over long distances"], a: 1, t: "detail", e: "Mencocokkan cahaya dari atas agar tidak membentuk bayangan." },
      { q: 'The word "they" in paragraph 3 refers to', o: ["predators", "animals in the middle layers of the ocean", "light-producing organs", "shadows"], a: 1, t: "ref", e: "they avoid casting a shadow = hewan di lapisan tengah." },
      { q: "It can be inferred from paragraph 4 that light-producing genes are useful to researchers because they", o: ["kill cancer cells", "make it possible to observe cells in action", "produce oxygen", "reduce the cost of microscopes"], a: 1, t: "infer", e: "Membuat sel terlihat sehingga proses dapat diamati." },
      { q: "Which of the following is NOT mentioned as a function of bioluminescence?", o: ["Attracting prey", "Defense", "Camouflage", "Keeping warm"], a: 3, t: "not", e: "Menghangatkan tubuh tidak disebut; justru 'cold light'." }
    ]
  },
  {
    id: "r08",
    title: "The Invention of Paper Money",
    topic: "Ekonomi",
    text: `For most of human history, trade depended on objects that had value in themselves, such as grain, cattle, or metal coins. Coins were convenient, but they had a serious disadvantage: large amounts were heavy and difficult to carry. The first society to solve this problem on a large scale was China.

During the Tang dynasty, in the ninth century, merchants began leaving their heavy coins with trusted dealers and receiving paper receipts in return. These receipts, sometimes called "flying money" because they could travel easily from place to place, could be exchanged for coins in another city. At first they were private arrangements between merchants rather than official currency.

By the early eleventh century, under the Song dynasty, the government recognized the advantages of paper and began issuing official notes. Printing technology, already well developed in China, made it possible to produce large numbers of notes with complex designs that were difficult to copy. The notes were initially backed by reserves of coins or precious metal, meaning that holders could, in theory, exchange them for something of fixed value.

Paper money created new problems, however. When governments needed funds, particularly during wars, they were tempted to print more notes than their reserves could support. As the supply of notes increased, each note bought less, a process now known as inflation. Later Chinese dynasties experienced periods of severe inflation, and at times paper money was abandoned altogether.

European travelers such as Marco Polo described Chinese paper money with amazement in the thirteenth century, but it was several hundred years before paper currency became common in Europe.`,
    questions: [
      { q: "What is the passage mainly about?", o: ["The life of Marco Polo", "The early history of paper money in China", "The design of metal coins", "Trade routes between China and Europe"], a: 1, t: "main", e: "Fokus pada kemunculan dan masalah uang kertas di Tiongkok." },
      { q: "According to paragraph 1, what was a disadvantage of coins?", o: ["They were easy to copy", "Large amounts were heavy", "They had no value", "They were made of paper"], a: 1, t: "detail", e: "Berat dalam jumlah besar." },
      { q: 'Why were the receipts called "flying money"?', o: ["They were made of feathers", "They could move easily between places", "They were printed by birds", "They quickly lost value"], a: 1, t: "detail", e: "'because they could travel easily from place to place'." },
      { q: "According to paragraph 2, the first receipts were", o: ["official government currency", "private arrangements between merchants", "made of metal", "used only in Europe"], a: 1, t: "detail", e: "Awalnya pengaturan pribadi antar pedagang." },
      { q: 'The word "issuing" in paragraph 3 is closest in meaning to', o: ["destroying", "distributing officially", "collecting", "hiding"], a: 1, t: "vocab", e: "issue notes = menerbitkan uang." },
      { q: "According to paragraph 3, why was printing technology important?", o: ["It made notes cheap to destroy", "It allowed many detailed notes that were hard to copy", "It replaced coins entirely", "It was invented by Marco Polo"], a: 1, t: "detail", e: "Memproduksi banyak lembar dengan desain rumit." },
      { q: 'The word "they" in paragraph 4 refers to', o: ["funds", "governments", "wars", "reserves"], a: 1, t: "ref", e: "they were tempted to print = pemerintah." },
      { q: "According to the passage, what causes inflation?", o: ["Printing more notes than reserves can support", "Using metal coins", "Trading with Europe", "Reducing the number of notes"], a: 0, t: "detail", e: "Paragraf 4." },
      { q: "It can be inferred that Marco Polo was amazed because", o: ["paper money was unfamiliar in Europe at the time", "he invented paper money", "Chinese coins were very large", "he disliked trade"], a: 0, t: "infer", e: "Uang kertas baru umum di Eropa ratusan tahun kemudian." },
      { q: "How does the author organize the discussion of paper money?", o: ["By comparing China and Europe point by point", "In chronological order, from its origins to its problems", "By listing advantages only", "From the present to the past"], a: 1, t: "org", e: "Tang \u2192 Song \u2192 masalah inflasi \u2192 pandangan Eropa." }
    ]
  }
];

// src/content/listening.js
var PART_A = [
  ["a01", "W: Are you going to the library tonight?|M: I'd go if I didn't have to work.", "What does the man mean?", ["He will go to the library tonight.", "He has to work, so he can't go.", "He works at the library.", "He doesn't like the library."], 1, "Kalimat pengandaian: 'I'd go if I didn't have to work' \u2192 kenyataannya ia harus bekerja."],
  ["a02", "M: This chemistry assignment is impossible.|W: Why don't you drop by Professor Lee's office hours?", "What does the woman suggest?", ["Dropping the course", "Visiting the professor for help", "Doing the assignment together", "Asking for an extension"], 1, "drop by = mampir; office hours = jam konsultasi."],
  ["a03", "W: I can't believe the test was postponed again.|M: Not again! I stayed up all night studying.", "What does the man imply?", ["He is happy about the delay.", "He is annoyed because he prepared for the test.", "He didn't study at all.", "He will take the test tomorrow."], 1, "'Not again!' menunjukkan kesal; ia sudah belajar semalaman."],
  ["a04", "M: Do you know where the biology lab is?|W: Beats me. I'm new here too.", "What does the woman mean?", ["The lab is nearby.", "She doesn't know where the lab is.", "She will show him the lab.", "The lab is closed."], 1, "Beats me = saya tidak tahu."],
  ["a05", "W: How was the concert last night?|M: I wish I had stayed home.", "What does the man mean?", ["He enjoyed the concert.", "He didn't enjoy the concert.", "He stayed home.", "He missed the concert."], 1, "Menyesal datang \u2192 konser tidak menyenangkan."],
  ["a06", "M: Could you lend me your notes from Monday's lecture?|W: Sure, but I'm afraid my handwriting is terrible.", "What does the woman imply?", ["She didn't attend the lecture.", "Her notes may be hard to read.", "She won't lend her notes.", "She typed her notes."], 1, "Tulisan tangannya jelek \u2192 sulit dibaca."],
  ["a07", "W: The bookstore is out of the textbook for our class.|M: You might try the library\u2014they usually keep a copy on reserve.", "What does the man suggest?", ["Buying the book online", "Checking the library", "Sharing his book", "Dropping the class"], 1, "Saran mencoba perpustakaan."],
  ["a08", "M: Did you finish the reading for history?|W: I'm only halfway through, and it's due tomorrow.", "What does the woman mean?", ["She has finished the reading.", "She hasn't finished the reading yet.", "The reading is due next week.", "She didn't start the reading."], 1, "Baru setengah jalan."],
  ["a09", "W: I'm thinking about taking five classes next semester.|M: Are you sure you can handle that and your job?", "What does the man imply?", ["Five classes is a good idea.", "Five classes may be too much with her job.", "She should quit her job.", "He is taking five classes too."], 1, "Ia meragukan beban kerja tersebut."],
  ["a10", "M: The cafeteria food has really improved this year.|W: You can say that again!", "What does the woman mean?", ["She disagrees with the man.", "She agrees with the man.", "She didn't hear the man.", "She never eats in the cafeteria."], 1, "You can say that again = sangat setuju."],
  ["a11", "W: Excuse me, does this bus go downtown?|M: No, you'll need the number twelve. It stops right across the street.", "What will the woman probably do?", ["Wait for the same bus", "Cross the street to catch another bus", "Walk downtown", "Take a taxi"], 1, "Bus nomor 12 berhenti di seberang jalan."],
  ["a12", "M: I heard you got the scholarship!|W: Yes, and just in time. I was about to look for a second job.", "What does the woman imply?", ["She already has two jobs.", "The scholarship means she won't need another job.", "She didn't apply for the scholarship.", "She will start a second job soon."], 1, "Beasiswa datang tepat waktu sehingga tidak perlu kerja kedua."],
  ["a13", "W: Is it okay if I open the window?|M: Be my guest.", "What does the man mean?", ["She shouldn't open the window.", "She may open the window.", "He will open it himself.", "The window is broken."], 1, "Be my guest = silakan."],
  ["a14", "M: Professor Davis's lectures are so hard to follow.|W: That makes two of us.", "What does the woman mean?", ["She also finds the lectures difficult.", "She enjoys the lectures.", "She has never attended the lectures.", "She will explain the lectures to him."], 0, "That makes two of us = saya juga."],
  ["a15", "W: I'm going to buy that laptop we saw yesterday.|M: Shouldn't you wait until the sale next week?", "What does the man suggest?", ["Buying the laptop today", "Waiting for a lower price", "Buying a different brand", "Borrowing his laptop"], 1, "Menunggu diskon minggu depan."],
  ["a16", "M: Do you want to see a movie tonight?|W: I'd love to, but I have a paper due tomorrow morning.", "What will the woman probably do tonight?", ["Go to the movies", "Work on her paper", "Go to class", "Meet her professor"], 1, "Ia harus mengerjakan makalah."],
  ["a17", "W: Have you seen my calculator? I need it for the exam.|M: Didn't you lend it to Tom yesterday?", "What does the man imply?", ["He has the calculator.", "Tom may have the calculator.", "The calculator is broken.", "She doesn't need a calculator."], 1, "Ia mengingatkan kalkulator dipinjam Tom."],
  ["a18", "M: I'll never finish this project by Friday.|W: Why not ask for an extension?", "What does the woman suggest?", ["Working all weekend", "Asking for more time", "Giving up the project", "Getting help from a tutor"], 1, "extension = perpanjangan waktu."],
  ["a19", "W: The line at the registration office is so long.|M: It's always like this the first week of classes.", "What does the man mean?", ["The line is unusually long.", "Long lines are common at this time.", "The office is closed.", "Registration ended last week."], 1, "Antrean panjang selalu terjadi di minggu pertama."],
  ["a20", "M: How did you like the guest speaker?|W: I couldn't have asked for a better presentation.", "What does the woman mean?", ["The presentation was excellent.", "She didn't attend.", "The speaker was boring.", "She asked many questions."], 0, "couldn't have asked for better = sangat baik."],
  ["a21", "W: I'd like to return this sweater. It's too small.|M: Do you have the receipt?", "Where does this conversation probably take place?", ["At a library", "In a clothing store", "At a post office", "In a classroom"], 1, "Mengembalikan sweater, struk \u2192 toko pakaian."],
  ["a22", "M: My roommate plays loud music every night.|W: Have you tried talking to him about it?", "What does the woman suggest?", ["Moving out", "Discussing the problem with the roommate", "Complaining to the dean", "Buying headphones"], 1, "Saran berbicara langsung."],
  ["a23", "W: Are you coming to the study group tonight?|M: I wouldn't miss it for the world.", "What does the man mean?", ["He definitely will come.", "He can't come.", "He hasn't decided.", "He forgot about it."], 0, "wouldn't miss it = pasti datang."],
  ["a24", "M: The weather forecast says it might snow tomorrow.|W: Then I'd better leave for the airport early.", "What will the woman probably do?", ["Cancel her flight", "Leave early for the airport", "Stay home", "Check the forecast again"], 1, "had better leave early."],
  ["a25", "W: Did Sarah get the job at the museum?|M: She hasn't heard back yet, but the interview went well.", "What do we learn about Sarah?", ["She got the job.", "She is still waiting for an answer.", "She didn't apply.", "Her interview went badly."], 1, "Belum ada kabar."],
  ["a26", "M: I can't decide between economics and political science.|W: Why not take an introductory course in each first?", "What does the woman suggest?", ["Choosing economics", "Trying both subjects before deciding", "Asking his parents", "Taking a year off"], 1, "Mencoba kelas pengantar keduanya."],
  ["a27", "W: This coffee is cold.|M: Sorry, the machine has been acting up all morning.", "What does the man imply?", ["The coffee is supposed to be cold.", "The coffee machine isn't working properly.", "He made the coffee himself.", "The woman ordered iced coffee."], 1, "acting up = rusak/bermasalah."],
  ["a28", "M: Have you started packing for the field trip?|W: Packing? I thought it was next month!", "What had the woman assumed?", ["The trip was canceled.", "The trip was later than it is.", "She was not invited.", "She had already packed."], 1, "Ia mengira perjalanan bulan depan."],
  ["a29", "W: You look exhausted.|M: I pulled an all-nighter for my statistics exam.", "What does the man mean?", ["He slept well.", "He stayed up all night studying.", "He missed the exam.", "He works at night."], 1, "pull an all-nighter = begadang."],
  ["a30", "M: Is the swimming pool open on weekends?|W: Only on Saturdays during the winter.", "What does the woman mean?", ["The pool is open every weekend day.", "In winter the pool opens only on Saturdays.", "The pool is closed all winter.", "The pool is open only on Sundays."], 1, "Hanya Sabtu selama musim dingin."],
  ["a31", "W: Can you believe the price of these textbooks?|M: I know. They cost an arm and a leg.", "What does the man mean?", ["The textbooks are cheap.", "The textbooks are very expensive.", "He lost his textbooks.", "He hurt his arm."], 1, "cost an arm and a leg = sangat mahal."],
  ["a32", "M: Do you mind if I sit here?|W: Not at all.", "What does the woman mean?", ["He may sit there.", "The seat is taken.", "She minds a lot.", "She is leaving."], 0, "Not at all (tidak keberatan) \u2192 boleh."],
  ["a33", "W: Professor Kim canceled class today.|M: That's a first. She never misses class.", "What does the man imply?", ["Professor Kim often cancels class.", "Canceling class is unusual for Professor Kim.", "He is glad class was canceled.", "He didn't know Professor Kim."], 1, "That's a first = belum pernah terjadi."],
  ["a34", "M: I've been looking for an apartment near campus for weeks.|W: Have you checked the bulletin board in the student center?", "What does the woman suggest?", ["Living on campus", "Looking at notices in the student center", "Asking a real estate agent", "Moving in with her"], 1, "Memeriksa papan pengumuman."],
  ["a35", "W: I heard the math final is open-book.|M: That doesn't mean it'll be easy.", "What does the man mean?", ["The exam will be easy.", "An open-book exam can still be difficult.", "He has no books.", "The exam is canceled."], 1, "Open-book tidak berarti mudah."],
  ["a36", "M: Would you like to join us for lunch?|W: Thanks, but I've already eaten.", "What does the woman mean?", ["She will join them.", "She isn't hungry because she has eaten.", "She is too busy to eat.", "She doesn't like the restaurant."], 1, "Sudah makan."],
  ["a37", "W: The printer in the computer lab is out of paper again.|M: I'll let the lab assistant know.", "What will the man probably do?", ["Buy paper", "Tell the lab assistant", "Fix the printer himself", "Use another lab"], 1, "Memberi tahu asisten lab."],
  ["a38", "M: You're taking organic chemistry this semester? I heard it's really tough.|W: It's no picnic, but I'm managing.", "What does the woman mean?", ["The course is easy.", "The course is difficult, but she is doing okay.", "She dropped the course.", "She is going on a picnic."], 1, "no picnic = tidak mudah; managing = bisa mengatasi."],
  ["a39", "W: Did you remember to call the dentist?|M: Oh no, it completely slipped my mind.", "What does the man mean?", ["He called the dentist.", "He forgot to call.", "He has a dentist appointment today.", "He doesn't like the dentist."], 1, "slipped my mind = lupa."],
  ["a40", "M: I can't find a seat anywhere in the library.|W: It's always packed during finals week.", "What does the woman mean?", ["The library is usually empty.", "The library is crowded during exams.", "The library is closed for finals.", "He should study at home."], 1, "packed = penuh."]
];
var LONG_LISTENING = [
  {
    id: "b01",
    part: "B",
    title: "Choosing a Research Topic",
    script: `M: Hi, Professor Allen. Do you have a minute?
R: Of course, Daniel. What can I do for you?
M: It's about the research paper for your environmental science class. I'm having trouble choosing a topic.
R: Well, what interests you?
M: I was thinking about climate change, but that seems too big.
R: You're right. Climate change is a huge subject. You need to narrow it down. Is there a particular effect that interests you?
M: Actually, I grew up near the coast, and I've seen the beaches getting smaller every year.
R: That's a great starting point. Coastal erosion is a specific, manageable topic. You could look at how rising sea levels and storms are affecting a particular beach.
M: That sounds good. Where should I start looking for sources?
R: Begin with the university's online database. Search for articles from the last ten years. And talk to the reference librarian on the second floor. She's very helpful.
M: Thanks. When is the proposal due again?
R: Next Friday. Just one page describing your topic and three possible sources.`,
    questions: [
      { q: "Why does the student go to see the professor?", o: ["To ask about his grade", "To get help choosing a research topic", "To turn in his paper", "To ask for a job"], a: 1, e: "Ia kesulitan memilih topik makalah." },
      { q: "What does the professor say about climate change as a topic?", o: ["It is too broad", "It is too difficult", "It is not related to the course", "It has been chosen by another student"], a: 0, e: "'Climate change is a huge subject. You need to narrow it down.'" },
      { q: "Why does the student mention growing up near the coast?", o: ["To explain his interest in coastal erosion", "To describe his vacation", "To complain about the weather", "To explain why he is late"], a: 0, e: "Pengalaman melihat pantai menyusut memicu minat topik erosi pantai." },
      { q: "What must the student submit next Friday?", o: ["The complete paper", "A one-page proposal with three sources", "A list of ten articles", "A presentation"], a: 1, e: "Proposal satu halaman + tiga sumber." }
    ]
  },
  {
    id: "b02",
    part: "B",
    title: "A Problem with Housing",
    script: `W: Hi, I'm here about my dorm room. I'm having a problem with the heating.
M: I'm sorry to hear that. What's the room number?
W: It's 314 in Baker Hall. The heater makes a loud noise all night, and the room never gets warm.
M: Have you reported it before?
W: Yes, I filled out a maintenance form two weeks ago, but nobody came.
M: Hmm, let me check the system. Oh, I see the problem. Your request was sent to the wrong building. I apologize.
W: That explains it. Is there any way it could be fixed soon? It's been really cold at night.
M: I'll mark it as urgent. A technician should be there tomorrow morning between nine and eleven. Will you be in your room?
W: I have a class at ten. Can they come in without me?
M: Yes, as long as you sign this permission form. In the meantime, I can lend you a portable heater.
W: That would be wonderful. Thank you so much.`,
    questions: [
      { q: "What is the woman's problem?", o: ["Her roommate is noisy", "The heater in her room isn't working properly", "She lost her room key", "Her room is too small"], a: 1, e: "Pemanas berisik dan ruangan tidak hangat." },
      { q: "Why wasn't the problem fixed earlier?", o: ["The technician was sick", "Her request was sent to the wrong building", "She never reported it", "The office was closed"], a: 1, e: "Permintaan terkirim ke gedung yang salah." },
      { q: "What will happen tomorrow morning?", o: ["The woman will move to a new room", "A technician will repair the heater", "The woman will fill out another form", "The building will be closed"], a: 1, e: "Teknisi datang jam 9\u201311." },
      { q: "What does the man offer to do?", o: ["Give her a refund", "Lend her a portable heater", "Change her class schedule", "Call her professor"], a: 1, e: "Meminjamkan pemanas portabel." }
    ]
  },
  {
    id: "b03",
    part: "B",
    title: "Joining the Debate Club",
    script: `M: Hey, Lisa. I saw your name on the debate club list. When did you join?
W: Just last week. I've always been nervous about speaking in public, so I thought it would be good practice.
M: Really? You always seem so confident in class.
W: That's because I prepare a lot. But speaking without notes terrifies me. In debate, you have to respond quickly to the other team's arguments.
M: How often does the club meet?
W: Twice a week, on Tuesdays and Thursdays in the evening. And there's a tournament at another university next month.
M: Are you going to compete?
W: I'm not sure yet. The coach said beginners can go as observers first. I think I'll do that so I can see how it works.
M: That sounds smart. Maybe I'll come to a meeting too. I need to improve my presentation skills for my business classes.
W: You should! The next meeting is on Thursday. They're discussing whether universities should require community service.`,
    questions: [
      { q: "Why did the woman join the debate club?", o: ["To meet new friends", "To become more comfortable speaking in public", "Because it is required for her major", "To travel to other universities"], a: 1, e: "Ia gugup berbicara di depan umum." },
      { q: "According to the woman, what is most difficult for her?", o: ["Preparing notes", "Speaking without notes and responding quickly", "Researching topics", "Attending evening meetings"], a: 1, e: "Berbicara tanpa catatan menakutkannya." },
      { q: "What will the woman probably do at the tournament?", o: ["Compete in every round", "Attend as an observer", "Coach the team", "Skip it entirely"], a: 1, e: "Pemula boleh ikut sebagai pengamat; ia memilih itu." },
      { q: "What will be discussed at the next meeting?", o: ["Whether universities should require community service", "How to win tournaments", "Business presentation skills", "The club's budget"], a: 0, e: "Topik pertemuan Kamis." }
    ]
  },
  {
    id: "c01",
    part: "C",
    title: "How Bees Make Honey",
    script: `P: Today I want to talk about one of nature's most efficient food producers: the honeybee. A single hive can produce more than 25 kilograms of honey in a season, but each bee contributes only a tiny amount\u2014about one-twelfth of a teaspoon in its entire life.
P: The process begins when forager bees collect nectar, a sugary liquid, from flowers. They store the nectar in a special stomach, separate from the one they use for digestion. Back at the hive, the foragers pass the nectar to younger worker bees, who chew it and add enzymes. These enzymes break down complex sugars into simpler ones.
P: Next, the bees deposit the nectar into the cells of the honeycomb. At this point, the nectar is still very watery\u2014about 70 percent water. To thicken it, the bees fan their wings rapidly, creating air currents that cause the water to evaporate. When the water content drops to around 18 percent, the honey is ready. The bees then seal each cell with a thin layer of wax.
P: Why do bees go to all this trouble? Honey is their food supply for the winter, when there are no flowers. Because of its low water content and high sugar level, honey resists bacteria and can last for an extremely long time. In fact, archaeologists have found jars of honey in ancient Egyptian tombs that were still edible.`,
    questions: [
      { q: "What is the main topic of the talk?", o: ["The life cycle of flowers", "The process by which bees produce honey", "Ancient Egyptian food", "Different types of bees"], a: 1, e: "Kuliah menjelaskan proses pembuatan madu." },
      { q: "According to the speaker, what do younger worker bees do with the nectar?", o: ["They fan it with their wings immediately", "They chew it and add enzymes", "They store it outside the hive", "They feed it to flowers"], a: 1, e: "Mengunyah dan menambah enzim." },
      { q: "Why do bees fan their wings over the honeycomb?", o: ["To keep the hive warm", "To help water evaporate from the nectar", "To communicate with other bees", "To scare away predators"], a: 1, e: "Menguapkan air dari nektar." },
      { q: "Why does the speaker mention ancient Egyptian tombs?", o: ["To show how long honey can last", "To describe Egyptian beekeeping methods", "To explain where bees came from", "To discuss ancient medicine"], a: 0, e: "Madu masih layak makan setelah ribuan tahun." }
    ]
  },
  {
    id: "c02",
    part: "C",
    title: "The Development of Photography",
    script: `R: Good morning. Today we'll look at the early history of photography. Although people had known for centuries that light passing through a small hole could project an image, no one had found a way to make that image permanent.
R: The first lasting photograph was made in France in the 1820s by Nic\xE9phore Ni\xE9pce. He coated a metal plate with a substance that hardened when exposed to light. The exposure took many hours, possibly even days, so the result was a blurry view from his window.
R: Ni\xE9pce's partner, Louis Daguerre, continued the work after Ni\xE9pce died. In 1839 Daguerre announced a process that produced sharp, detailed images on silver-coated copper plates. These "daguerreotypes" became enormously popular, especially for portraits. However, each daguerreotype was unique\u2014it could not be copied.
R: At about the same time in England, William Henry Fox Talbot developed a different method. His process created a negative image on paper, from which any number of positive prints could be made. Talbot's images were less sharp than Daguerre's, but the ability to make copies turned out to be far more important for the future. Nearly all photography until the digital age was based on the negative-positive principle that Talbot introduced.`,
    questions: [
      { q: "What is the lecture mainly about?", o: ["How cameras work today", "The early inventors and processes of photography", "The life of Louis Daguerre", "Portrait painting in France"], a: 1, e: "Sejarah awal fotografi." },
      { q: "Why was Ni\xE9pce's first photograph blurry?", o: ["His camera was broken", "The exposure took a very long time", "He used paper instead of metal", "It was taken at night"], a: 1, e: "Eksposur berjam-jam bahkan berhari-hari." },
      { q: "What was a disadvantage of daguerreotypes?", o: ["They were not detailed", "They could not be copied", "They were too expensive to view", "They faded within days"], a: 1, e: "Setiap daguerreotype unik, tidak bisa digandakan." },
      { q: "According to the professor, why was Talbot's method important for the future?", o: ["It produced sharper images", "It allowed many prints to be made from one negative", "It used no light", "It was faster than digital photography"], a: 1, e: "Prinsip negatif-positif memungkinkan banyak salinan." }
    ]
  },
  {
    id: "c03",
    part: "C",
    title: "Urban Heat Islands",
    script: `P: Have you ever noticed that cities feel hotter than the surrounding countryside, especially on summer evenings? This effect is called an urban heat island, and the temperature difference can be as much as several degrees Celsius.
P: There are a few main causes. First, cities are covered with materials like asphalt, concrete, and dark roofs. These surfaces absorb a great deal of sunlight during the day and release the heat slowly at night. In contrast, fields and forests reflect more sunlight and stay cooler.
P: Second, cities have fewer plants. Trees and other vegetation cool the air through a process called evapotranspiration\u2014basically, they release water vapor, which absorbs heat. Third, cars, air conditioners, and factories all produce heat directly.
P: Urban heat islands are more than just uncomfortable. They increase energy use, because people run their air conditioners more, and they can be dangerous to elderly people during heat waves.
P: Fortunately, cities can reduce the effect. Planting trees along streets, creating parks, and installing so-called green roofs, which are covered with plants, all help. Some cities also require new buildings to use light-colored roofing materials that reflect sunlight instead of absorbing it.`,
    questions: [
      { q: "What is an urban heat island?", o: ["An island near a city", "A city area that is warmer than nearby rural areas", "A type of air conditioner", "A park in the center of a city"], a: 1, e: "Kota lebih panas dari pedesaan sekitarnya." },
      { q: "According to the lecture, why do asphalt and concrete raise city temperatures?", o: ["They produce electricity", "They absorb sunlight and release heat slowly", "They block the wind completely", "They contain water"], a: 1, e: "Menyerap panas siang hari, melepas perlahan malam hari." },
      { q: "How do trees help cool the air?", o: ["By releasing water vapor", "By producing shade only at night", "By absorbing car exhaust", "By reflecting all sunlight"], a: 0, e: "Evapotranspirasi melepaskan uap air." },
      { q: "Which solution is NOT mentioned by the professor?", o: ["Green roofs", "Light-colored roofing", "Planting trees", "Banning cars from cities"], a: 3, e: "Larangan mobil tidak disebut." }
    ]
  },
  {
    id: "c04",
    part: "C",
    title: "The Oral Tradition",
    script: `R: Before writing systems became widespread, how did societies preserve their history, laws, and stories? The answer is the oral tradition\u2014knowledge passed from one generation to the next through speech.
R: In many cultures, specialists were responsible for remembering this information. In parts of West Africa, for example, storytellers called griots memorized the histories of families and kingdoms, sometimes going back many centuries. Griots performed at important events and often accompanied their stories with music.
R: You might think that information passed by word of mouth would change quickly, like a message in a children's game. But oral traditions used several techniques to keep stories stable. Many were told in verse, with rhythm and repetition that made them easier to remember. Fixed phrases were repeated throughout a story. The ancient Greek poems the Iliad and the Odyssey, for instance, contain many repeated descriptions, such as "rosy-fingered dawn," which helped performers recall long passages.
R: Of course, oral traditions did change over time. Performers adapted stories for different audiences. But researchers have found that some oral histories have preserved accurate information for remarkably long periods. Some Aboriginal Australian stories appear to describe changes in coastlines that occurred thousands of years ago, when sea levels were lower.`,
    questions: [
      { q: "What is the main topic of the lecture?", o: ["The invention of writing", "How societies preserved knowledge through speech", "The music of West Africa", "Ancient Greek theater"], a: 1, e: "Tradisi lisan." },
      { q: "What were griots responsible for?", o: ["Writing laws", "Memorizing and performing histories", "Teaching children to write", "Building musical instruments"], a: 1, e: "Menghafal dan menampilkan sejarah." },
      { q: 'Why does the professor mention the phrase "rosy-fingered dawn"?', o: ["To show an example of a repeated phrase that aided memory", "To describe Greek weather", "To criticize Greek poetry", "To explain the meaning of dawn"], a: 0, e: "Frasa berulang membantu mengingat." },
      { q: "What does the professor suggest about some Aboriginal Australian stories?", o: ["They were recently invented", "They may preserve information from thousands of years ago", "They were copied from written records", "They describe ancient Greece"], a: 1, e: "Menggambarkan perubahan garis pantai ribuan tahun lalu." }
    ]
  },
  {
    id: "v01",
    part: "conv",
    title: "Library Late Fees",
    script: `W: Hi, I just tried to borrow a book, but the system says my account is blocked.
M: Let me take a look. Okay, it shows you have an overdue book from last month\u2014a statistics textbook.
W: Really? I'm sure I returned it. I put it in the drop box outside the building.
M: Sometimes books from the drop box take a few days to be scanned. Do you remember the date?
W: It was right before the holiday break, around the twentieth.
M: The library was closed for two weeks then, so it may have been processed late. I'll check the shelf.
M: You're right\u2014it's here, and it was checked in on the fifth. I'll remove the late fee since the delay was our fault.
W: Thank you! So can I borrow the book now?
M: Yes, your account is clear. Just remember that during breaks, it's better to return books at the front desk if you can.`,
    questions: [
      { q: "Why is the woman's account blocked?", o: ["She lost her student ID", "The system shows an overdue book", "She owes money for printing", "She has borrowed too many books"], a: 1, e: "Ada buku terlambat menurut sistem." },
      { q: "Why was the book processed late?", o: ["The woman returned it to the wrong library", "The library was closed during the break", "The book was damaged", "The scanner was broken"], a: 1, e: "Perpustakaan tutup dua minggu saat libur." },
      { q: "What does the man advise the woman to do in the future?", o: ["Pay fees online", "Return books at the front desk during breaks", "Borrow fewer books", "Renew books by phone"], a: 1, e: "Kembalikan di meja depan saat libur." }
    ]
  },
  {
    id: "v02",
    part: "conv",
    title: "Changing a Lab Section",
    script: `M: Excuse me, Professor Chen. I'm in your Tuesday biology lab, but I just got a part-time job that starts at two on Tuesdays.
R: I see. The Tuesday lab runs from one to four, so that would be a problem.
M: Exactly. Is there another section I could switch to?
R: There's a Thursday morning section, but I believe it's full. Let me check. Yes, it has twenty-four students, which is the maximum because of the number of microscopes.
M: Oh no. Is there anything else I can do?
R: Well, there's also a Wednesday evening section that a graduate assistant teaches. It covers exactly the same experiments.
M: That would work perfectly. How do I switch?
R: Fill out a section change form at the department office, and I'll sign it. Just make sure you do it by Friday, because that's the deadline for schedule changes.`,
    questions: [
      { q: "Why does the student want to change his lab section?", o: ["He doesn't like his lab partner", "He has a job that conflicts with the lab", "The lab is too difficult", "He wants a different professor"], a: 1, e: "Pekerjaan paruh waktu mulai jam dua hari Selasa." },
      { q: "Why is the Thursday section full?", o: ["It is the most popular time", "The number of microscopes limits the class size", "The professor wants small classes", "It is reserved for graduate students"], a: 1, e: "Maksimal 24 karena jumlah mikroskop." },
      { q: "What must the student do by Friday?", o: ["Quit his job", "Submit a section change form", "Talk to the graduate assistant", "Complete an experiment"], a: 1, e: "Batas perubahan jadwal hari Jumat." }
    ]
  },
  {
    id: "v03",
    part: "conv",
    title: "Planning a Study Abroad Semester",
    script: `W: Hi, I'm interested in studying abroad next spring. I'm not sure where to begin.
M: Great! Do you have a country in mind?
W: I'd like to go somewhere Spanish-speaking. I've taken three years of Spanish.
M: We have partner programs in Spain, Mexico, and Chile. With three years of Spanish, you could take regular classes taught in Spanish, not just language courses.
W: That's exciting. What about cost? I'm worried it will be too expensive.
M: For our exchange programs, you pay your normal tuition here, so the cost is about the same. You'd just need to cover your flight and living expenses. Living costs in Mexico and Chile are generally lower than here.
W: Oh, that's good to know. What's the application deadline?
M: October first for the spring semester. You'll need two recommendation letters and a short essay explaining your goals.
W: I'd better ask my professors soon, then.`,
    questions: [
      { q: "Why can the woman take regular classes taught in Spanish?", o: ["She was born in Spain", "She has studied Spanish for three years", "The classes are optional", "She passed a special exam"], a: 1, e: "Tiga tahun belajar bahasa Spanyol." },
      { q: "What does the man say about the cost of exchange programs?", o: ["They are much more expensive", "Students pay their normal tuition", "They are completely free", "Students must pay double tuition"], a: 1, e: "Membayar SPP normal di kampus asal." },
      { q: "What will the woman probably do next?", o: ["Book a flight", "Ask professors for recommendation letters", "Apply to a university in Chile directly", "Take another Spanish course"], a: 1, e: "'I'd better ask my professors soon.'" }
    ]
  },
  {
    id: "n01",
    part: "ann",
    title: "Library Renovation Notice",
    script: `N: Attention, students. Beginning next Monday, the second and third floors of the main library will be closed for renovation. The work is expected to last six weeks. During this time, books from those floors can be requested online and picked up at the front desk within twenty-four hours. Group study rooms will be temporarily moved to the student center, room 210. The first floor, including the computer lab and the caf\xE9, will remain open with normal hours. We apologize for any inconvenience.`,
    questions: [
      { q: "What is the main purpose of the announcement?", o: ["To announce new library hours", "To inform students about a renovation and its effects", "To advertise the library caf\xE9", "To introduce a new librarian"], a: 1, e: "Renovasi dan pengaturannya." },
      { q: "How can students get books from the closed floors?", o: ["Wait until the renovation ends", "Request them online and pick them up at the front desk", "Go to the student center", "Ask a professor"], a: 1, e: "Pesan online, ambil di meja depan." }
    ]
  },
  {
    id: "n02",
    part: "ann",
    title: "Career Fair",
    script: `N: Good morning, everyone. This is a reminder that the annual career fair will take place this Thursday from ten a.m. to three p.m. in the gymnasium. More than eighty companies will attend, including several that are hiring for summer internships. Students are encouraged to bring printed copies of their r\xE9sum\xE9s. If you'd like feedback on your r\xE9sum\xE9 before the fair, the career center is offering free fifteen-minute reviews on Tuesday and Wednesday afternoons. No appointment is necessary.`,
    questions: [
      { q: "What does the speaker encourage students to bring?", o: ["Their student ID only", "Printed copies of their r\xE9sum\xE9s", "A laptop", "A letter from a professor"], a: 1, e: "Salinan cetak r\xE9sum\xE9." },
      { q: "What is offered on Tuesday and Wednesday afternoons?", o: ["Interviews with companies", "Free r\xE9sum\xE9 reviews", "Internship applications", "A workshop on public speaking"], a: 1, e: "Review r\xE9sum\xE9 gratis 15 menit." }
    ]
  },
  {
    id: "n03",
    part: "ann",
    title: "Change to Biology Lecture",
    script: `R: Before we begin, a quick announcement. Next week's lecture will not be held in this hall. Because of a scheduling conflict, we'll meet in the science building, room 105. Also, the deadline for your lab report has been moved from Monday to Wednesday, since several of you said the equipment was unavailable last week. Please note that this is the only extension I'll be giving this semester, so plan ahead for the next report.`,
    questions: [
      { q: "Why was the lab report deadline changed?", o: ["The professor will be away", "Equipment was unavailable to some students", "The exam was moved", "Students requested a longer report"], a: 1, e: "Peralatan tidak tersedia minggu lalu." },
      { q: "What does the professor imply about future deadlines?", o: ["They will also be extended", "They will not be extended", "They will be canceled", "They will be decided by students"], a: 1, e: "Ini satu-satunya perpanjangan semester ini." }
    ]
  },
  {
    id: "n04",
    part: "ann",
    title: "Campus Shuttle Update",
    script: `N: Attention, please. Due to road construction on Maple Avenue, the campus shuttle will follow a temporary route starting tomorrow. The stop in front of the art building will be closed. Instead, riders should use the new stop on Oak Street, about two minutes' walk away. Shuttles will run every ten minutes during the day and every twenty minutes after six p.m. Updated maps are available on the transportation website and at the information desk.`,
    questions: [
      { q: "Why is the shuttle route changing?", o: ["A new building is opening", "There is road construction", "The shuttle company changed", "Fewer students ride the shuttle"], a: 1, e: "Konstruksi jalan di Maple Avenue." },
      { q: "How often will the shuttle run after 6 p.m.?", o: ["Every five minutes", "Every ten minutes", "Every twenty minutes", "Once an hour"], a: 2, e: "Setiap 20 menit setelah jam 6 sore." }
    ]
  }
];
var LCR = [
  ["l01", "W: Do you know when the library closes tonight?", ["It's on the second floor.", "I think it's open until ten.", "I returned the books yesterday.", "Yes, I read that book."], 1, "Pertanyaan 'when' \u2192 jawaban waktu."],
  ["l02", "M: Would you mind helping me move this table?", ["Not at all. Where should we put it?", "Yes, it's a nice table.", "I moved last year.", "The table is made of wood."], 0, "'Would you mind\u2026' \u2192 'Not at all' = bersedia."],
  ["l03", "W: I didn't see you in class this morning.", ["Class starts at nine.", "I had a doctor's appointment.", "The class is very interesting.", "I'll see you tomorrow morning."], 1, "Menjelaskan ketidakhadiran."],
  ["l04", "M: How did your presentation go?", ["It's due next week.", "Better than I expected, actually.", "I'm presenting on volcanoes.", "In room 204."], 1, "Menanyakan hasil presentasi."],
  ["l05", "W: Are you taking the bus or walking to the stadium?", ["The stadium is new.", "Probably walking, since it's so nice out.", "The game starts at seven.", "Yes, I am."], 1, "Pilihan \u2192 jawab salah satu."],
  ["l06", "M: The professor extended the deadline for our essay.", ["Great, now I have time to revise it.", "I wrote it in pen.", "The essay is about history.", "She teaches on Mondays."], 0, "Merespons kabar perpanjangan."],
  ["l07", "W: Why don't we study at the caf\xE9 instead of the library?", ["Because I studied yesterday.", "Sure, a change of scene would be nice.", "The library has many books.", "I don't drink coffee in the morning."], 1, "Menyetujui ajakan."],
  ["l08", "M: Have you met our new lab partner yet?", ["No, but I heard she's very organized.", "The lab is on the third floor.", "I prefer chemistry.", "We meet every Thursday."], 0, "Pertanyaan yes/no tentang orang."],
  ["l09", "W: I can't find my student ID anywhere.", ["Did you check your jacket pocket?", "My ID number is long.", "Student IDs are free.", "I found a good place to eat."], 0, "Membantu mencari."],
  ["l10", "M: Could you send me the notes from yesterday's lecture?", ["The lecture was long.", "Sure, I'll email them tonight.", "I didn't like the lecture hall.", "Yesterday was Tuesday."], 1, "Menyanggupi permintaan."],
  ["l11", "W: Is this seat taken?", ["No, go ahead.", "It's a comfortable seat.", "I took it yesterday.", "The seats are blue."], 0, "Menjawab boleh duduk."],
  ["l12", "M: What time does the shuttle leave for the airport?", ["Every hour on the hour.", "It's a large airport.", "I'm flying to Denver.", "The shuttle is free."], 0, "Pertanyaan waktu."],
  ["l13", "W: I'm thinking of changing my major to economics.", ["Really? What made you decide that?", "Economics is a subject.", "My major is history.", "The office closes at five."], 0, "Merespons dengan menanyakan alasan."],
  ["l14", "M: Did you get a chance to look at my r\xE9sum\xE9?", ["Yes, I made a few suggestions in the margins.", "I'm looking for a job too.", "R\xE9sum\xE9s should be one page.", "I don't have a chance."], 0, "Menjawab sudah memeriksa."],
  ["l15", "W: The heating in our dorm isn't working again.", ["You should report it to maintenance.", "It's a nice dorm.", "I live off campus.", "Winter is my favorite season."], 0, "Memberi saran solusi."],
  ["l16", "M: Where can I buy a parking permit?", ["At the campus security office.", "I parked near the gym.", "It costs too much.", "Permits are required."], 0, "Pertanyaan 'where'."],
  ["l17", "W: Do you want to join our study group for the final?", ["I'd love to. When do you meet?", "The final is difficult.", "I studied finance.", "Groups are small."], 0, "Menerima ajakan dan bertanya jadwal."],
  ["l18", "M: I'm sorry I'm late. The traffic was terrible.", ["Don't worry, we just started.", "Traffic lights are red.", "I drive to work.", "It's late at night."], 0, "Menanggapi permintaan maaf."],
  ["l19", "W: How long have you been working at the bookstore?", ["Since my first year.", "It closes at eight.", "I bought two books.", "The bookstore is big."], 0, "How long \u2192 durasi."],
  ["l20", "M: Wasn't the guest lecture fascinating?", ["Absolutely. I learned so much.", "The lecture hall is near.", "The guest arrived by train.", "I wasn't fascinating."], 0, "Negative question \u2192 setuju."],
  ["l21", "W: Should I print the report or just send it by email?", ["Email is fine\u2014it saves paper.", "The report is long.", "I printed my photos.", "Send it yesterday."], 0, "Memilih salah satu opsi."],
  ["l22", "M: You look tired. Did you stay up late?", ["Yes, I was finishing my lab report.", "I'm wearing a jacket.", "I go to bed early.", "Tired people should sleep."], 0, "Konfirmasi dan alasan."],
  ["l23", "W: Who's in charge of organizing the welcome party?", ["I think it's the student council.", "The party was fun.", "At seven o'clock.", "In the main hall."], 0, "Who \u2192 orang/lembaga."],
  ["l24", "M: I heard the cafeteria is closed for repairs.", ["Then let's eat at the food court.", "I repaired my bike.", "The cafeteria serves pizza.", "It opens at seven."], 0, "Merespons dengan alternatif."],
  ["l25", "W: Could you tell me how to get to the Admissions Office?", ["Go straight and turn left at the fountain.", "Admissions are competitive.", "I was admitted last year.", "The office has a new director."], 0, "Memberi arah."],
  ["l26", "M: Are the tickets for the concert still available?", ["Only a few left, so you should hurry.", "The concert was great.", "Tickets are paper.", "I like classical music."], 0, "Ketersediaan tiket."],
  ["l27", "W: I failed my chemistry quiz.", ["Oh no. Maybe the tutoring center can help.", "Chemistry is a science.", "Quizzes are short.", "I passed my driving test."], 0, "Simpati dan saran."],
  ["l28", "M: When is the application due?", ["By the end of the month.", "It's a long application.", "I applied online.", "To the graduate school."], 0, "When \u2192 waktu."],
  ["l29", "W: Which textbook do we need for this course?", ["The one listed on the syllabus.", "Textbooks are heavy.", "I read it twice.", "The course is full."], 0, "Which \u2192 menunjuk satu."],
  ["l30", "M: Why is the gym so crowded today?", ["There's a basketball tournament.", "I go to the gym daily.", "The gym is open.", "It's a big gym."], 0, "Why \u2192 alasan."],
  ["l31", "W: Can I borrow your calculator for a minute?", ["Sure, here you go.", "Calculators are useful.", "I calculated it already.", "A minute is short."], 0, "Meminjamkan."],
  ["l32", "M: I don't think I can finish this project alone.", ["I can help you this weekend if you want.", "Projects are hard.", "I finished mine alone.", "Alone is a word."], 0, "Menawarkan bantuan."],
  ["l33", "W: Has the professor posted our grades yet?", ["Not yet. Maybe tomorrow.", "Grades are important.", "She posted a letter.", "The professor is tall."], 0, "Menjawab belum."],
  ["l34", "M: How about going hiking this Saturday?", ["Sounds great, as long as it doesn't rain.", "Saturday is a weekday.", "Hiking boots are expensive.", "I hiked last year."], 0, "Menerima ajakan dengan syarat."],
  ["l35", "W: The printer keeps jamming.", ["Let's try the one in the other lab.", "Printers print paper.", "I bought ink.", "Jam is sweet."], 0, "Solusi praktis."],
  ["l36", "M: Do you know if the museum is free for students?", ["Yes, just show your student card.", "The museum is old.", "I'm a student.", "Museums have art."], 0, "Menjawab info gratis."],
  ["l37", "W: I've been offered an internship in Seattle.", ["Congratulations! When do you start?", "Seattle is in Washington.", "I applied for one too.", "Internships are unpaid."], 0, "Selamat + pertanyaan lanjutan."],
  ["l38", "M: Didn't you say you'd bring the projector?", ["Oops, I completely forgot. I'll get it now.", "Projectors are bright.", "I said hello.", "The projector is new."], 0, "Mengakui lupa."],
  ["l39", "W: What did you think of the novel we read?", ["The ending surprised me.", "I read it at night.", "Novels are long.", "It costs ten dollars."], 0, "Pendapat tentang novel."],
  ["l40", "M: Is it going to be cold tomorrow?", ["The forecast says it'll be below freezing.", "I'm cold now.", "Tomorrow is Friday.", "Coats are warm."], 0, "Prakiraan cuaca."]
];

// src/content/ibt.js
var CTW = [
  { id: "w01", topic: "Biologi", text: "Plants need light to make their own food. During photosynthesis, leaves capture energy from the sun and use it to turn water and carbon dioxide into sugar. This sugar gives the plant the energy it needs to grow, and oxygen is released into the air as a useful result of the process." },
  { id: "w02", topic: "Sejarah", text: "The ancient city of Rome grew from a small village into the center of a vast empire. Its leaders built roads that connected distant regions and allowed armies and traders to travel quickly. Many of these roads were so well made that parts of them are still used today, more than two thousand years later." },
  { id: "w03", topic: "Geologi", text: "Volcanoes form where hot melted rock rises from deep inside the Earth. When pressure builds up under the surface, the magma may break through the crust in an eruption. Ash and lava can destroy nearby towns, but over time the volcanic soil often becomes very rich and good for farming." },
  { id: "w04", topic: "Psikologi", text: "Habits are actions that people repeat so often that they become automatic. Researchers say that most habits follow a simple loop made of a cue, a routine, and a reward. When people want to change a bad habit, they often have more success if they keep the cue and the reward but replace the routine." },
  { id: "w05", topic: "Astronomi", text: "The Moon does not produce its own light. Instead, it reflects light that comes from the Sun, which is why we can see it at night. As the Moon travels around the Earth, different parts of its surface are lit, so its shape seems to change during the month in a regular pattern called phases." },
  { id: "w06", topic: "Ekonomi", text: "Prices in a market are shaped by supply and demand. When many people want a product but only a small amount is available, sellers can usually raise the price. If the supply becomes much larger than the demand, however, prices tend to fall because sellers must compete to attract buyers." },
  { id: "w07", topic: "Lingkungan", text: "Wetlands are areas where the ground is covered by shallow water for much of the year. They provide homes for many birds, fish, and plants that cannot live anywhere else. Wetlands also act like natural sponges, because they soak up extra rain and help protect nearby land from serious floods." },
  { id: "w08", topic: "Teknologi", text: "The first computers were so large that they filled entire rooms. Engineers built them with thousands of glass tubes that often became hot and broke down. The invention of the small transistor changed everything, since it made machines faster, cheaper, and small enough to fit on a desk at home." },
  { id: "w09", topic: "Seni", text: "Many early cave paintings show animals such as horses, deer, and bison. The artists made their colors from minerals, charcoal, and animal fat, and they sometimes blew paint through hollow bones. Scientists still debate why these images were created, but most agree that they had an important meaning for the people who made them." },
  { id: "w10", topic: "Kesehatan", text: "Regular exercise benefits both the body and the mind. Physical activity strengthens the heart and muscles, and it also helps people manage their weight. In addition, studies show that even a short walk can improve mood and memory, because movement increases the flow of blood and oxygen to the brain." },
  { id: "w11", topic: "Bahasa", text: "Languages change slowly over many generations. New words appear when people need names for new objects or ideas, while old words sometimes disappear from daily use. Even the sounds of a language can shift, so modern speakers may find it difficult to understand texts that were written only a few centuries ago." },
  { id: "w12", topic: "Zoologi", text: "Octopuses are among the most intelligent animals in the ocean. They can solve simple puzzles, open jars, and escape from tanks in laboratories. Each of their eight arms contains many nerve cells, which allows the arms to sense and react to objects almost independently of the brain." }
];
var DAILY = [
  {
    id: "d01",
    kind: "Email",
    title: "Room Change",
    text: "From: Student Housing Office\nTo: All residents of Hill Hall\nSubject: Water shut-off on Thursday\n\nDear residents,\nPlease be aware that water service in Hill Hall will be shut off this Thursday from 9 a.m. to 1 p.m. so that workers can replace old pipes on the second floor. Showers and sinks will not work during this time. Residents may use the facilities in the gym, which will open one hour early for this purpose. We apologize for the inconvenience and thank you for your patience.\n\nStudent Housing Office",
    questions: [
      { q: "Why will the water be shut off?", o: ["To clean the gym", "To replace old pipes", "To save money", "Because of a storm"], a: 1, e: "Mengganti pipa lama di lantai dua." },
      { q: "What can residents do during the shut-off?", o: ["Use facilities in the gym", "Move to another hall", "Get a refund", "Use the second floor showers"], a: 0, e: "Gym buka satu jam lebih awal." },
      { q: 'The word "inconvenience" is closest in meaning to', o: ["trouble", "danger", "cost", "noise"], a: 0, e: "inconvenience = ketidaknyamanan/repot." }
    ]
  },
  {
    id: "d02",
    kind: "Notice",
    title: "Bike Sale",
    text: "USED BIKE SALE \u2014 Saturday only!\nThe Campus Cycling Club is selling more than 40 used bicycles this Saturday from 10 a.m. to 2 p.m. in Parking Lot C. All bikes have been checked and repaired by club members. Prices start at $35. Cash and card accepted. A free lock comes with every bike purchased before noon. Questions? Email cycling@campus.edu.",
    questions: [
      { q: "What is being advertised?", o: ["A bike repair class", "A sale of used bicycles", "A cycling race", "New parking rules"], a: 1, e: "Penjualan sepeda bekas." },
      { q: "What do buyers receive if they purchase before noon?", o: ["A discount", "A free lock", "A helmet", "Free repairs for a year"], a: 1, e: "Gembok gratis sebelum jam 12." }
    ]
  },
  {
    id: "d03",
    kind: "Text messages",
    title: "Group Project",
    text: "Maya (3:12 PM): Hey, are we still meeting at 5 to work on the history project?\nLeo (3:15 PM): I might be 15 min late. My shift at the caf\xE9 ends at 5.\nMaya (3:16 PM): No problem. Sam and I will start on the slides.\nLeo (3:17 PM): Great. I finished the research notes, so I'll bring them on my laptop.\nMaya (3:18 PM): Perfect. Room 204 in the library, right?\nLeo (3:18 PM): Yep. See you there!",
    questions: [
      { q: "Why will Leo be late?", o: ["He has another class", "His work shift ends at 5", "He lost his laptop", "He is taking the bus"], a: 1, e: "Shift di kafe berakhir jam 5." },
      { q: "What will Leo bring to the meeting?", o: ["The slides", "His research notes", "Snacks", "A printer"], a: 1, e: "Catatan riset di laptop." },
      { q: "What will Maya and Sam do first?", o: ["Wait outside", "Start working on the slides", "Book a different room", "Go to the caf\xE9"], a: 1, e: "Mulai mengerjakan slide." }
    ]
  },
  {
    id: "d04",
    kind: "Web page",
    title: "Writing Center",
    text: "The University Writing Center\nNeed help with an essay, lab report, or application letter? Our trained peer tutors can help at any stage of the writing process, from brainstorming to final editing.\n\u2022 Sessions last 45 minutes.\n\u2022 Book online up to one week in advance.\n\u2022 Walk-in sessions are available Monday to Thursday, 4\u20136 p.m., if tutors are free.\n\u2022 Please bring your assignment instructions and any drafts.\nNote: Tutors will not proofread your paper for you. Instead, they will help you learn to identify and correct errors yourself.",
    questions: [
      { q: "How long is a session at the Writing Center?", o: ["30 minutes", "45 minutes", "One hour", "Two hours"], a: 1, e: "45 menit." },
      { q: "What will tutors NOT do?", o: ["Help with brainstorming", "Proofread the paper for the student", "Discuss lab reports", "Help with application letters"], a: 1, e: "Tutor tidak mengoreksi untuk mahasiswa." },
      { q: "What should students bring?", o: ["A laptop and printer", "Assignment instructions and drafts", "A payment receipt", "A letter from a professor"], a: 1, e: "Instruksi tugas dan draf." }
    ]
  },
  {
    id: "d05",
    kind: "Email",
    title: "Internship Interview",
    text: "Subject: Interview confirmation\n\nDear Ms. Rahman,\nThank you for applying for the summer marketing internship at GreenLeaf Foods. We are pleased to invite you to an online interview on Tuesday, March 12, at 2:00 p.m. The interview will last about 30 minutes and will be conducted by our marketing manager, Mr. Torres. Please prepare a short example of a social media post you have created, as you will be asked to discuss it. Kindly reply to this email by Friday to confirm your availability.\n\nBest regards,\nHannah Kim, Human Resources",
    questions: [
      { q: "What is the purpose of the email?", o: ["To offer Ms. Rahman a job", "To invite Ms. Rahman to an interview", "To reject an application", "To ask for a reference letter"], a: 1, e: "Undangan wawancara." },
      { q: "What should Ms. Rahman prepare?", o: ["A sales report", "An example of a social media post", "A list of references", "A cover letter"], a: 1, e: "Contoh unggahan media sosial." },
      { q: "What is Ms. Rahman asked to do by Friday?", o: ["Send her r\xE9sum\xE9", "Confirm her availability", "Visit the office", "Call Mr. Torres"], a: 1, e: "Membalas untuk konfirmasi." }
    ]
  },
  {
    id: "d06",
    kind: "Notice",
    title: "Lost and Found",
    text: "LOST & FOUND POLICY \u2014 Student Center\nItems found on campus are kept at the Student Center information desk for 30 days. After that, unclaimed clothing is donated to a local charity, and electronics are recycled. To claim an item, you must describe it accurately and show a valid student ID. Keys and ID cards are sent directly to Campus Security, located next to the main gate.",
    questions: [
      { q: "What happens to unclaimed clothing after 30 days?", o: ["It is thrown away", "It is donated to charity", "It is sold", "It is sent to Campus Security"], a: 1, e: "Didonasikan." },
      { q: "Where should a student go to find lost keys?", o: ["The information desk", "Campus Security", "The library", "A local charity"], a: 1, e: "Kunci dikirim ke Campus Security." }
    ]
  },
  {
    id: "d07",
    kind: "Menu / Sign",
    title: "Caf\xE9 Hours",
    text: "RIVERSIDE CAF\xC9 \u2014 New Hours\nMonday\u2013Friday: 7:00 a.m. \u2013 8:00 p.m.\nSaturday: 9:00 a.m. \u2013 5:00 p.m.\nSunday: Closed\n\nStudents who bring their own reusable cup receive 10% off any hot drink. Breakfast sandwiches are served until 11:00 a.m. on weekdays. Free Wi-Fi is available; please limit laptop use to two hours during the busy lunch period (11:30 a.m. \u2013 1:30 p.m.).",
    questions: [
      { q: "When is the caf\xE9 closed?", o: ["Saturday", "Sunday", "Monday", "Every evening after 5"], a: 1, e: "Minggu tutup." },
      { q: "How can students get a discount?", o: ["By ordering breakfast", "By bringing a reusable cup", "By coming on Saturday", "By using Wi-Fi"], a: 1, e: "Diskon 10% dengan cangkir sendiri." },
      { q: "What is requested during the lunch period?", o: ["Paying in cash", "Limiting laptop use to two hours", "Ordering only sandwiches", "Sitting outside"], a: 1, e: "Batas laptop dua jam." }
    ]
  },
  {
    id: "d08",
    kind: "Article",
    title: "Campus Garden",
    text: "Campus Garden Celebrates First Harvest\nThe new student-run garden behind the science building celebrated its first harvest last week. Volunteers grew tomatoes, lettuce, and herbs, most of which were donated to the university's food pantry. Garden coordinator Ana Lopez said the project has also become a popular place to relax between classes. The garden plans to expand next year and is looking for volunteers, especially students with experience in composting. No gardening experience is required to join the weekly Saturday work sessions.",
    questions: [
      { q: "What happened to most of the vegetables?", o: ["They were sold", "They were donated to the food pantry", "They were used in the cafeteria", "They were given to volunteers"], a: 1, e: "Disumbangkan ke food pantry." },
      { q: "What kind of volunteers is the garden especially looking for?", o: ["Students with composting experience", "Science majors only", "Professional farmers", "Students who can cook"], a: 0, e: "Pengalaman composting." },
      { q: "What can be inferred about the Saturday sessions?", o: ["Only experts may attend", "Beginners are welcome", "They are canceled next year", "They cost money"], a: 1, e: "Tidak perlu pengalaman berkebun." }
    ]
  }
];
var BAS = [
  ["b01", "Did you finish the reading for tomorrow?", "I / haven't / had / time / to start it / yet."],
  ["b02", "Where should we meet for the project?", "Let's / meet / in front of / the library / at noon."],
  ["b03", "Why weren't you in class yesterday?", "I / had / a doctor's appointment / in the morning."],
  ["b04", "How was your weekend?", "It was / relaxing, / but I / should have / studied more."],
  ["b05", "Can you help me with my presentation?", "I'd be happy / to help / after / my last class."],
  ["b06", "What did the professor say about the exam?", "She said / it will / cover / the first five chapters."],
  ["b07", "Is the cafeteria open on Sundays?", "It / opens / later / on weekends, / at ten."],
  ["b08", "Have you decided on a topic for your paper?", "I'm / thinking of / writing about / renewable energy."],
  ["b09", "Do you know where Professor Lee's office is?", "It's / on the third floor / next to / the elevator."],
  ["b10", "What did you think of the movie?", "The story / was interesting, / but / it was too long."],
  ["b11", "Why are you so tired today?", "I / stayed up / late / finishing my lab report."],
  ["b12", "Are you going to the career fair?", "I / want to go, / but I / have to work."],
  ["b13", "How long have you been learning English?", "I / have been / studying it / for six years."],
  ["b14", "Could you send me the lecture notes?", "I / will email / them to you / tonight."],
  ["b15", "What should I bring to the field trip?", "You / should bring / comfortable shoes / and water."],
  ["b16", "When is the application deadline?", "Applications / must be / submitted / by Friday."],
  ["b17", "Why did you choose this university?", "It / has / one of the best / biology programs."],
  ["b18", "What are your plans for the summer?", "I / am hoping / to find / an internship."],
  ["b19", "Did you enjoy the guest lecture?", "It was / more interesting / than / I expected."],
  ["b20", "How do you usually get to campus?", "I / usually / ride my bike / unless it rains."],
  ["b21", "Is the new library building finished?", "It / is expected / to open / next semester."],
  ["b22", "What did you learn in today's lab?", "We learned / how / to measure / the acidity of water."],
  ["b23", "Why don't you join the hiking club?", "I would, / if I / had / more free time."],
  ["b24", "Who is giving the talk tonight?", "A scientist / who studies / ocean currents / is speaking."],
  ["b25", "Did you get your test results?", "Not yet. / The grades / will be posted / on Monday."],
  ["b26", "What's the best way to prepare for the final?", "Reviewing / your notes / every day / is very helpful."],
  ["b27", "Are you living in the dorms this year?", "No, / I / moved into / an apartment near campus."],
  ["b28", "What did the advisor recommend?", "She / suggested that / I take / a statistics course."],
  ["b29", "Why was the meeting canceled?", "The speaker / could not / come / because of the storm."],
  ["b30", "How was the conference?", "I / met / several researchers / from other countries."],
  ["b31", "Can I borrow your textbook?", "You can / use it / as long as / you return it Friday."],
  ["b32", "What do you like most about your major?", "I / enjoy / working on / real-world problems."],
  ["b33", "Do you think it will rain today?", "The forecast / says / there is / a chance of storms."],
  ["b34", "What happened to your laptop?", "It / stopped / working / after I dropped it."],
  ["b35", "Why are you studying in the caf\xE9?", "The library / was too / crowded / this afternoon."],
  ["b36", "Have you visited the new museum?", "I / went there / last weekend / with my roommate."],
  ["b37", "What time does the shuttle leave?", "The last shuttle / leaves / at eleven / every night."],
  ["b38", "Is the group project going well?", "We / are / making progress, / but slowly."],
  ["b39", "How did you improve your writing?", "I / read / academic articles / every week."],
  ["b40", "Why did you drop the chemistry class?", "The schedule / conflicted / with / my part-time job."]
];
var LAR = [
  { id: "lr1", title: "Campus Tour", sentences: ["Welcome to the main campus.", "The library is on your left.", "Students can borrow up to ten books.", "The science building was renovated last year.", "Lunch is served in the dining hall from eleven to two.", "Please stay with the group during the tour.", "The tour will end at the student center in about an hour."] },
  { id: "lr2", title: "Science Museum", sentences: ["The museum opens at nine.", "This exhibit shows how volcanoes form.", "Please do not touch the fossils.", "The planetarium show starts every thirty minutes.", "Visitors can try the experiments on the second floor.", "Audio guides are available at the front desk for a small fee.", "Many of these objects were donated by local scientists over the past century."] },
  { id: "lr3", title: "Library Orientation", sentences: ["Quiet study rooms are upstairs.", "You need your ID to enter.", "Printing costs ten cents per page.", "Group study rooms can be reserved online.", "Laptops can be borrowed for up to four hours.", "If you need help finding a source, ask a librarian.", "During final exams, the library stays open twenty-four hours a day."] },
  { id: "lr4", title: "City Park", sentences: ["The park covers fifty acres.", "Dogs must be kept on a leash.", "The lake is home to many ducks.", "Bicycles are allowed on the main path only.", "A farmers market is held here every Saturday morning.", "The rose garden was planted more than one hundred years ago.", "Please help keep the park clean by using the recycling bins near the entrance."] },
  { id: "lr5", title: "First Day of Class", sentences: ["Please take a seat.", "My name is Professor Brown.", "This course meets twice a week.", "The syllabus is posted on the course website.", "Your final grade includes three exams and a research paper.", "Late assignments will lose ten percent for each day they are late.", "I encourage you to visit my office hours if you have any questions about the material."] },
  { id: "lr6", title: "Art Gallery", sentences: ["The gallery is free today.", "Photography is not allowed here.", "This painting is over three hundred years old.", "The artist used bright colors to show emotion.", "Our modern art collection is on the third floor.", "Guided tours in several languages begin every hour.", "The sculpture in the courtyard was created by a student who graduated in the nineteen seventies."] }
];
var INTERVIEW = [
  { id: "iv1", topic: "Study Habits", intro: "Thank you for taking part in our research study on how university students learn. I'd like to ask you a few questions.", questions: ["Where do you usually prefer to study, and why?", "Do you study better alone or with other people? Please explain.", "Some students use music while studying. Do you think this helps or hurts concentration?", "If you could change one thing about how universities teach, what would it be and why?"] },
  { id: "iv2", topic: "Technology", intro: "We're conducting a survey about technology use in daily life. Please answer the following questions.", questions: ["What piece of technology do you use most often, and what do you use it for?", "How has technology changed the way you communicate with friends and family?", "Some people say smartphones make us less social. Do you agree or disagree?", "What new technology do you think will change education the most in the next ten years?"] },
  { id: "iv3", topic: "Environment", intro: "Our university's sustainability office is gathering student opinions. I have a few questions for you.", questions: ["What do you personally do to protect the environment?", "Should universities ban single-use plastic on campus? Why or why not?", "Do you think individuals or governments are more responsible for solving environmental problems?", "Describe an environmental problem in your hometown and how it could be solved."] },
  { id: "iv4", topic: "Travel & Culture", intro: "We're researching the benefits of international experiences for students. Let's begin.", questions: ["Have you ever traveled to another region or country? What did you learn?", "What is one tradition from your culture that you would like people from other countries to know about?", "Do you think every student should study abroad at least once? Explain your opinion.", "What challenges might a student face when living in a new country, and how could they deal with them?"] },
  { id: "iv5", topic: "Health & Lifestyle", intro: "This interview is part of a study on student well-being. Please answer naturally.", questions: ["How do you usually deal with stress during exam periods?", "Do you think university students get enough sleep? Why or why not?", "What is one healthy habit you would like to develop?", "Should universities offer free exercise classes to all students? Explain."] },
  { id: "iv6", topic: "Work & Careers", intro: "We're interested in how students prepare for their careers. Here are my questions.", questions: ["What kind of job would you like to have in the future, and why?", "Is it better to have a part-time job while studying, or to focus only on classes?", "Which skill do you think is most important for success at work?", "Would you prefer to work for a large company or start your own business? Why?"] }
];
var EMAIL = [
  {
    id: "em1",
    situation: "You recently joined a university photography club. The club leader, Ms. Park, sent an email asking members for ideas for the club's first event of the semester.",
    tasks: ["Thank her for organizing the club", "Suggest an idea for the event", "Explain why your idea would attract new members"],
    sample: `Dear Ms. Park,

Thank you for organizing the photography club this semester. I'm excited to be a member and to learn from everyone.

For our first event, I suggest a "Campus Photo Walk" on a Saturday morning. Members could walk around campus together and take pictures of interesting buildings, nature, and student life. Afterward, we could choose the best photos and display them in the student center.

I think this event would attract new members because it is free, easy to join, and does not require expensive equipment. Even students with only a phone camera could participate. The photo display would also show other students what our club does.

Best regards,
Andi`
  },
  {
    id: "em2",
    situation: "You borrowed a laptop from the university library, but it stopped working after two days. You need to write to the library's technology desk.",
    tasks: ["Describe the problem with the laptop", "Explain how it affects your studies", "Ask what you should do next"],
    sample: "Dear Technology Desk,\n\nI borrowed a laptop from the library on Monday, but yesterday it stopped working. When I press the power button, the screen stays black, even after I charged it for several hours.\n\nThis is a problem for me because I have a research paper due on Friday, and all my notes are saved in an online folder that I need to access every day. Without a laptop, it is difficult to continue my work.\n\nCould you please tell me whether I should return the laptop to the front desk today? I would also like to know if another laptop is available so that I can finish my assignment on time.\n\nThank you for your help.\nSincerely,\nRina"
  },
  {
    id: "em3",
    situation: "Your professor, Dr. Lewis, has announced a group project. You will miss the first group meeting because of a family event.",
    tasks: ["Explain why you will miss the meeting", "Describe how you will contribute", "Ask a question about the project"],
    sample: "Dear Dr. Lewis,\n\nI am writing to let you know that I will not be able to attend our first group meeting on Thursday. My sister is getting married that day, and I will be traveling to my hometown.\n\nI still want to contribute fully to the project. Before Thursday, I will send my group a summary of two articles related to our topic, and I can take responsibility for designing the presentation slides after the meeting.\n\nI also have a question: should our final report include a reference list in a specific citation style? Knowing this early will help me prepare my part correctly.\n\nThank you for your understanding.\nBest regards,\nFajar"
  },
  {
    id: "em4",
    situation: "You have been offered a part-time job at the campus bookstore, but the schedule conflicts with one of your classes. Write to the manager, Mr. Grant.",
    tasks: ["Thank him for the job offer", "Explain the schedule problem", "Propose a solution"],
    sample: "Dear Mr. Grant,\n\nThank you very much for offering me the part-time position at the campus bookstore. I am excited about the opportunity to work with your team.\n\nUnfortunately, the proposed schedule includes Tuesday afternoons, when I have a required chemistry lab from one to four. I am not able to change the lab time this semester.\n\nWould it be possible for me to work on Wednesday or Friday afternoons instead? I am also available on Saturday mornings, which I understand can be busy at the beginning of the semester.\n\nThank you for considering my request.\nSincerely,\nNadia"
  },
  {
    id: "em5",
    situation: "You attended a workshop on time management organized by the student services office. Write to the organizer, Ms. Rivera.",
    tasks: ["Say what you found most useful", "Mention one thing that could be improved", "Suggest a topic for a future workshop"],
    sample: "Dear Ms. Rivera,\n\nThank you for organizing last week's workshop on time management. I found the part about breaking large assignments into small daily tasks especially useful. Since the workshop, I have used this method for my history paper, and I feel much less stressed.\n\nOne thing that could be improved is the length of the session. Ninety minutes without a break was a little tiring, so a short break in the middle might help participants stay focused.\n\nFor a future workshop, I suggest a session on preparing for exams, including how to review effectively and manage anxiety. Many of my friends would be interested in this topic.\n\nBest wishes,\nDimas"
  },
  {
    id: "em6",
    situation: "Your neighbor in the dormitory often plays loud music late at night. You decide to write a polite email to him.",
    tasks: ["Introduce yourself", "Describe the problem politely", "Suggest a solution that works for both of you"],
    sample: "Hi Chris,\n\nMy name is Sinta, and I live in room 208, right next to yours. I hope your semester is going well.\n\nI wanted to mention something politely. On some nights, music from your room is quite loud after midnight, and since I have early classes, it has been hard for me to fall asleep.\n\nWould you be willing to keep the volume lower or use headphones after eleven on weeknights? On weekends, I don't mind a later time. If the music ever bothers you from my side, please let me know too.\n\nThanks for understanding!\nSinta"
  },
  {
    id: "em7",
    situation: "You want to take an advanced economics course, but you have not completed the prerequisite. Write to the course instructor, Professor Adams.",
    tasks: ["Explain why you want to take the course", "Describe relevant experience", "Request permission to enroll"],
    sample: "Dear Professor Adams,\n\nI am a second-year student majoring in business, and I am very interested in enrolling in your Advanced Economics course next semester. The course topics, especially international trade, are closely related to my career goals.\n\nAlthough I have not taken Economics 201, I completed a similar course in macroeconomics at my previous college, where I received an A. I have also been reading the introductory textbook on my own this summer.\n\nWould you consider giving me permission to enroll? I would be happy to send my previous course syllabus or meet with you to discuss my preparation.\n\nThank you for your time.\nSincerely,\nKevin"
  },
  {
    id: "em8",
    situation: "A friend from another university is visiting your city next weekend and asked for your advice.",
    tasks: ["Recommend a place to visit", "Suggest a good place to eat", "Offer to help during the visit"],
    sample: "Hi Laura,\n\nI'm so glad you're coming to visit next weekend! You should definitely go to the old town area. It has beautiful historic buildings, a small museum about the city's history, and a lively market on Saturday mornings.\n\nFor food, I recommend a small family restaurant called Warung Sari near the river. Their noodle soup is famous, and the prices are very reasonable.\n\nI'm free on Saturday afternoon, so I could meet you at the train station and show you around. Just let me know what time you arrive.\n\nSee you soon!\nTika"
  }
];
var DISCUSSION = [
  {
    id: "ds1",
    professor: "Dr. Morgan (Education)",
    question: "Many universities now record lectures and post them online. Some people believe this helps students learn, while others think it encourages students to skip class. Should universities record all lectures? Why or why not?",
    posts: [{ name: "Kelly", text: "I think recording lectures is helpful. When I don't understand something the first time, I can watch it again. It's also useful for students who are sick or have jobs." }, { name: "Paul", text: "I disagree. If every lecture is recorded, many students will stop coming to class. They will miss discussions and the chance to ask questions in person." }],
    sample: "I understand Paul's concern, but I believe universities should record lectures as long as classes still include activities that require attendance. Recordings are especially valuable for students learning in a second language. In my experience, it is difficult to take notes and understand complex ideas at the same time, so being able to replay a difficult explanation makes a big difference. To address Paul's point, professors could use class time for discussions, quizzes, or group work that cannot be replaced by a video. In this way, recordings would support learning instead of replacing the classroom experience."
  },
  {
    id: "ds2",
    professor: "Dr. Hughes (Urban Planning)",
    question: "Cities around the world are trying to reduce traffic. One idea is to make public transportation completely free. Do you think free public transportation is a good idea? Explain your opinion.",
    posts: [{ name: "Andrea", text: "Free buses and trains would encourage more people to leave their cars at home. This would reduce pollution and traffic jams." }, { name: "Marcus", text: "It sounds nice, but someone has to pay for it. The city would need to raise taxes, and the service might become overcrowded." }],
    sample: "In my opinion, free public transportation is a good idea, but only if the city improves the service at the same time. Andrea is right that cost is a major reason people choose to drive. However, Marcus raises a fair point about overcrowding. If buses become free but remain slow and crowded, drivers will not switch. Therefore, the city should combine free fares with more frequent buses and dedicated bus lanes. Although this requires public money, the city could save on road repairs and health costs caused by pollution, so the long-term benefits would outweigh the expense."
  },
  {
    id: "ds3",
    professor: "Dr. Patel (Psychology)",
    question: "Some schools are considering a four-day school week to give students more time to rest and pursue personal interests. Would a four-day week benefit students? Why or why not?",
    posts: [{ name: "Jin", text: "A four-day week would reduce stress. Students could use the extra day for hobbies, part-time work, or catching up on homework." }, { name: "Sofia", text: "I'm worried that the school days would become too long. Younger students especially might find it hard to focus for so many hours." }],
    sample: "I think a four-day week could benefit older students, but it may not be suitable for younger children. Like Jin, I believe an extra free day would allow students to rest and develop interests outside the classroom, which can improve motivation. However, Sofia makes an important point about attention span. For high school and university students, longer days are manageable, especially if classes include breaks and active learning. For young children, though, long days could be exhausting, and parents might struggle to arrange childcare on the fifth day. So schools should decide based on the age of their students."
  },
  {
    id: "ds4",
    professor: "Dr. Nguyen (Business)",
    question: "More companies are allowing employees to work from home permanently. Is working from home better for employees than working in an office? Support your answer.",
    posts: [{ name: "Rachel", text: "Working from home saves time and money because there is no commute. People can also create a quieter work environment." }, { name: "Omar", text: "I think offices are better for teamwork. It's easier to solve problems quickly when colleagues are sitting nearby." }],
    sample: "I believe a combination of home and office work is better than either option alone. Rachel is correct that working from home saves commuting time, which can improve employees' well-being. Personally, I concentrate better when I can control the noise around me. On the other hand, Omar's point about teamwork is also valid. New employees in particular learn a lot by watching experienced colleagues. A hybrid schedule, such as three days at home and two in the office, would allow employees to focus on individual tasks at home and collaborate in person when it matters most."
  },
  {
    id: "ds5",
    professor: "Dr. Clark (Environmental Studies)",
    question: "Some people think the best way to protect the environment is through individual actions like recycling, while others believe only government laws can make a real difference. Which approach is more effective?",
    posts: [{ name: "Emma", text: "Individual actions matter. If millions of people reduce waste and save energy, the total impact is huge." }, { name: "Leo", text: "Individual actions are too small. Governments need to set strict rules for factories and energy companies, which produce most pollution." }],
    sample: "Although individual actions are valuable, I agree with Leo that government laws are more effective. A single factory can produce more pollution than thousands of households, so rules on emissions have a much greater impact than personal recycling. Laws also change behavior on a large scale; for example, when my city charged a fee for plastic bags, almost everyone started bringing reusable bags within months. That said, Emma's point is still important, because public pressure from individuals often pushes governments to pass these laws in the first place. Both are needed, but laws create the biggest change."
  },
  {
    id: "ds6",
    professor: "Dr. Roberts (Sociology)",
    question: "Should students be required to do community service, such as volunteering at a hospital or cleaning a park, in order to graduate from high school? Explain your view.",
    posts: [{ name: "Grace", text: "Yes. Community service teaches responsibility and helps students understand problems in their community." }, { name: "Daniel", text: "Volunteering should be voluntary. If students are forced to do it, they won't really care, and it adds pressure to busy schedules." }],
    sample: "I support required community service, but schools should let students choose the type of activity. Grace is right that service teaches responsibility, and many students would never discover these experiences otherwise. I volunteered at a library reading program and realized I enjoy teaching, which influenced my choice of major. Daniel's concern about motivation is reasonable, but giving students a choice among many projects would make them more interested. Schools could also require a modest number of hours, such as twenty per year, so that service does not interfere too much with academic work."
  },
  {
    id: "ds7",
    professor: "Dr. Kim (Media Studies)",
    question: "Social media platforms are now a major source of news for young people. Is this a positive or negative development? Give reasons for your answer.",
    posts: [{ name: "Tyler", text: "It's positive because news spreads quickly, and people can hear from many different voices, not just big newspapers." }, { name: "Nina", text: "It's negative. A lot of information on social media is false, and algorithms show people only what they already agree with." }],
    sample: "I think getting news from social media is mostly negative unless users learn to check their sources. Tyler is correct that social media gives a voice to people who are often ignored by traditional media, and it reports events very quickly. However, I share Nina's concern about false information. During an earthquake in my region, many fake posts spread faster than official warnings and caused panic. Schools should teach media literacy so that young people can recognize reliable sources. Without these skills, the speed of social media becomes a weakness rather than a strength."
  },
  {
    id: "ds8",
    professor: "Dr. Allen (Economics)",
    question: "Some universities charge the same tuition for all majors, while others charge more for majors that lead to high-paying jobs, such as engineering. Should tuition be the same for all majors?",
    posts: [{ name: "Hannah", text: "Tuition should be the same. Students should choose a major based on their interests, not on cost." }, { name: "Victor", text: "Majors like engineering cost more to teach because they need labs and equipment, so it's fair to charge more." }],
    sample: "I believe tuition should be the same for all majors. Although Victor is right that some programs are more expensive to run, charging different prices could discourage talented students from lower-income families from choosing fields like engineering or medicine. This would make those professions less diverse. As Hannah suggests, students should follow their interests and abilities. Universities can cover the extra costs of labs through government grants or partnerships with companies, which benefit from well-trained graduates. Equal tuition keeps opportunities open to everyone."
  }
];

// src/content/structure2.js
var STRUCTURE2 = [
  ["s081", "___ in the Arctic, polar bears depend on sea ice to hunt seals.", ["Living", "They live", "Lived", "Are living"], 0, "reduced", "Klausa tereduksi aktif (Because they live \u2192 Living)."],
  ["s082", "The Pacific Ocean is larger than ___ combined.", ["all the continents", "all the continents are", "are all the continents", "that of all continents"], 0, "compare", "Perbandingan: larger than + noun phrase."],
  ["s083", "Penicillin, ___ by Alexander Fleming, revolutionized medicine.", ["discovered", "which discovered", "was discovered", "discovering"], 0, "reduced", "which was discovered \u2192 discovered."],
  ["s084", "Not only ___ the fastest bird, but it is also one of the most widespread.", ["the peregrine falcon is", "is the peregrine falcon", "the peregrine falcon", "being the peregrine falcon"], 1, "inversion", "Not only di awal \u2192 inversi is + subjek."],
  ["s085", "The committee members could not agree on ___ the conference should be held.", ["where", "where should", "that where", "should where"], 0, "noun-clause", "Klausa nomina setelah preposisi: on where + S + V."],
  ["s086", "Many desert animals sleep during the day ___ the intense heat.", ["to avoid", "avoiding of", "for avoid", "avoided"], 0, "gerund-inf", "To + V1 menyatakan tujuan."],
  ["s087", "The human heart has four chambers, ___ pumps blood in a specific direction.", ["each of which", "each of them", "which each", "each it"], 0, "relative", "each of which = setiap dari ruang itu (klausa relatif)."],
  ["s088", "___ the invention of the steam engine, most goods were transported by horse or boat.", ["Prior to", "Prior", "Before it", "Previously"], 0, "connector", "Prior to + noun phrase."],
  ["s089", "So hot ___ that the asphalt began to melt.", ["the day was", "was the day", "the day", "being the day"], 1, "inversion", "So + adj di awal \u2192 inversi: was + subjek."],
  ["s090", "The city council approved the plan ___ strong opposition from residents.", ["despite", "although", "even though", "in spite"], 0, "connector", "despite + noun phrase."],
  ["s091", "Venus is often called Earth's twin because the two planets are ___ in size.", ["similar", "similarly", "similarity", "similar to"], 0, "adj-adv", "be + adjective: are similar in size."],
  ["s092", "___ the most popular sport in the world, soccer is played in over 200 countries.", ["As", "It is", "Being that", "Which is"], 0, "appositive", "As + noun phrase di awal kalimat."],
  ["s093", "The professor, along with her students, ___ the museum every spring.", ["visits", "visit", "are visiting", "have visited"], 0, "sva", "along with tidak mengubah subjek inti (the professor) \u2192 visits."],
  ["s094", "Had the scientists known about the side effects, they ___ the drug.", ["would not have approved", "will not approve", "would not approve", "had not approved"], 0, "conditional", "Inversi kondisional tipe 3 \u2192 would have + V3."],
  ["s095", "Coffee contains caffeine, a substance ___ the nervous system.", ["that stimulates", "stimulates", "it stimulates", "stimulating it"], 0, "relative", "Klausa relatif menerangkan 'substance'."],
  ["s096", "The more people exercise, ___ they tend to be.", ["the healthier", "healthier", "the more healthy than", "so healthier"], 0, "compare", "the more \u2026, the + comparative."],
  ["s097", "It was not until 1920 ___ women in the United States gained the right to vote.", ["that", "when", "which", "then"], 0, "noun-clause", "It was not until \u2026 that \u2026"],
  ["s098", "Dolphins use echolocation ___ objects in the water.", ["to locate", "locating", "locate", "for locate"], 0, "gerund-inf", "to + V1 untuk tujuan."],
  ["s099", "Neither the manager nor the employees ___ informed about the change.", ["were", "was", "has been", "is"], 0, "conjunction", "Neither \u2026 nor: kata kerja mengikuti subjek terdekat (employees \u2192 were)."],
  ["s100", "The Amazon River carries more water ___ any other river in the world.", ["than", "as", "than does", "then"], 0, "compare", "more \u2026 than."],
  ["s101", "Rarely ___ a total solar eclipse visible from the same place twice in a lifetime.", ["is", "it is", "there", "does"], 0, "inversion", "Rarely + inversi: is + subjek."],
  ["s102", "___ is unknown how the ancient builders moved such heavy stones.", ["It", "What", "That", "This"], 0, "clause", "It sebagai subjek antisipatif: It is unknown how \u2026"],
  ["s103", "The students were asked to submit their reports, ___ were due on Friday.", ["which", "they", "that", "what"], 0, "relative", "Setelah koma merujuk 'reports' \u2192 which."],
  ["s104", "Most of the information on the website ___ outdated.", ["is", "are", "were", "have been"], 0, "sva", "most of + noun tak terhitung (information) \u2192 is."],
  ["s105", "The new museum is ___ than the old one.", ["much more spacious", "more much spacious", "much spacious", "most spacious"], 0, "compare", "much + comparative: much more spacious."],
  ["s106", "Ancient Egyptians believed that the pharaoh ___ a living god.", ["was", "is being", "has been", "be"], 0, "tense", "Sekuens waktu lampau (believed) \u2192 was."],
  ["s107", "The bridge ___ since last year because of structural damage.", ["has been closed", "was closed", "is closed", "closed"], 0, "passive", "since \u2192 present perfect pasif."],
  ["s108", "Sunflowers turn their heads ___ the movement of the sun.", ["to follow", "follow", "following to", "for following of"], 0, "gerund-inf", "Tujuan \u2192 to follow."],
  ["s109", "The more carefully you proofread, ___ errors you will make.", ["the fewer", "fewer", "the less of", "less than"], 0, "compare", "errors terhitung \u2192 the fewer."],
  ["s110", "___ remains a mystery why some people are left-handed.", ["It", "That", "What", "There"], 0, "clause", "It sebagai subjek antisipatif."],
  ["s111", "Elephants have an excellent memory, ___ helps them find water during droughts.", ["which", "what", "it", "that it"], 0, "relative", "which merujuk seluruh klausa sebelumnya."],
  ["s112", "The report suggests that the factory ___ its emissions immediately.", ["reduce", "reduces", "reduced", "reducing"], 0, "subjunctive", "suggest that + V1."],
  ["s113", "Only by working together ___ solve the problem.", ["can we", "we can", "we", "can"], 0, "inversion", "Only by \u2026 di awal \u2192 inversi."],
  ["s114", "The library has ___ books on astronomy than the bookstore.", ["more", "much", "most", "many"], 0, "compare", "more + noun + than."],
  ["s115", "___ by heavy rain, the river overflowed its banks.", ["Swollen", "Swelling", "It swelled", "To swell"], 0, "reduced", "Sungai dibuat meluap (pasif) \u2192 Swollen."],
  ["s116", "Each of the paintings in the exhibition ___ a different season.", ["represents", "represent", "are representing", "have represented"], 0, "sva", "Each of \u2026 \u2192 tunggal."],
  ["s117", "Thomas Edison held more than 1,000 patents, ___ for the phonograph.", ["including one", "included one", "it included", "which including"], 0, "reduced", "Frasa V-ing keterangan: including one."],
  ["s118", "Some scientists believe that dinosaurs were warm-blooded, ___ others disagree.", ["while", "despite", "because of", "so that"], 0, "connector", "while = sedangkan (kontras dua klausa)."],
  ["s119", "The lecture was postponed ___ the speaker's illness.", ["because of", "because", "since", "as"], 0, "connector", "because of + noun phrase."],
  ["s120", "A good night's sleep helps the brain ___ new information.", ["store", "storing to", "stores", "stored"], 0, "gerund-inf", "help + object + V1."],
  ["s121", "The school requires that every student ___ a uniform.", ["wear", "wears", "wearing", "wore"], 0, "subjunctive", "require that + V1."],
  ["s122", "Seldom ___ such an enthusiastic audience.", ["have I seen", "I have seen", "I saw", "seen I have"], 0, "inversion", "Seldom + inversi present perfect."],
  ["s123", "The mountain was ___ high that few climbers reached the summit.", ["so", "such", "too", "very"], 0, "adj-adv", "so + adj + that."],
  ["s124", "The film was ___ interesting story that everyone stayed until the end.", ["such an", "so an", "so", "such"], 0, "adj-adv", "such + an + adj + noun + that."],
  ["s125", "Before ___ the house, they checked that all the windows were closed.", ["leaving", "they leaving", "leave", "to leave"], 0, "gerund-inf", "Setelah preposisi before \u2192 V-ing."],
  ["s126", "The orchestra consists ___ more than 80 musicians.", ["of", "in", "from", "with"], 0, "prep", "consist of."],
  ["s127", "The flowers in the garden need ___ every morning.", ["watering", "to watering", "water", "watered"], 0, "gerund-inf", "need + V-ing (makna pasif): need watering."],
  ["s128", "The professor's explanation was clear, ___ the students still had questions.", ["yet", "so", "because", "for"], 0, "connector", "yet = namun (kontras)."],
  ["s129", "Jupiter, ___ planet in our solar system, has a giant storm called the Great Red Spot.", ["the largest", "is the largest", "which largest", "it is the largest"], 0, "appositive", "Aposisi: the largest planet \u2026"],
  ["s130", "The baby elephant stayed close to ___ mother.", ["its", "it's", "their", "his own of"], 0, "pronoun", "Kepemilikan benda/hewan tunggal \u2192 its."],
  ["s131", "Not until the 1960s ___ widely used in homes.", ["were televisions", "televisions were", "televisions", "did televisions"], 0, "inversion", "Not until \u2026 \u2192 inversi were + subjek."],
  ["s132", "The equipment in the new lab is ___ modern than the old equipment.", ["far more", "far", "more far", "farther"], 0, "compare", "far + comparative = jauh lebih."],
  ["s133", "Students who ___ the exam must retake the course.", ["fail", "fails", "failing", "to fail"], 0, "sva", "who merujuk students (jamak) \u2192 fail."],
  ["s134", "The documents ___ in the safe were stolen.", ["kept", "keeping", "were kept", "which kept"], 0, "reduced", "which were kept \u2192 kept."],
  ["s135", "The scientist ___ the vaccine received a Nobel Prize.", ["who developed", "developed", "he developed", "whom developed"], 0, "relative", "Klausa relatif subjek orang \u2192 who developed."],
  ["s136", "Water covers about 71 percent of the Earth's surface, ___ most of it is salt water.", ["but", "and so", "despite", "because"], 0, "connector", "Kontras \u2192 but."],
  ["s137", "Few people realize ___ much energy is wasted every year.", ["how", "what", "that", "which"], 0, "noun-clause", "how + much + noun dalam klausa nomina."],
  ["s138", "The team practiced for months; ___, they lost the final match.", ["however", "therefore", "because", "so"], 0, "connector", "Transisi kontras \u2192 however."],
  ["s139", "A person ___ speaks two languages is called bilingual.", ["who", "which", "whose", "whom"], 0, "relative", "Orang + subjek klausa \u2192 who."],
  ["s140", "The museum will be closed ___ Monday for maintenance.", ["on", "in", "at", "by"], 0, "prep", "on + hari."]
];
var ERRORID2 = [
  ["e076", "The [A:researchers] [B:has] published [C:their] findings [D:in] a journal.", "B", "sva", "researchers jamak \u2192 have published."],
  ["e077", "Mount Kilimanjaro [A:is] the [B:higher] mountain [C:in] [D:Africa].", "B", "compare", "Lebih dari dua \u2192 the highest."],
  ["e078", "The [A:students] were [B:excited] [C:about] [D:visit] the observatory.", "D", "gerund-inf", "Setelah preposisi about \u2192 visiting."],
  ["e079", "[A:Despite] the heavy traffic, [B:but] we [C:arrived] on [D:time].", "B", "connector", "Despite sudah cukup; hapus but."],
  ["e080", "Each [A:of] the [B:participants] [C:were] given a [D:questionnaire].", "C", "sva", "Each of \u2192 was given."],
  ["e081", "The [A:scientist] [B:who] research focuses on whales [C:spoke] at [D:the] conference.", "B", "relative", "Kepemilikan \u2192 whose research."],
  ["e082", "She [A:has been] [B:working] at the company [C:since] [D:five years].", "C", "tense", "Durasi \u2192 for five years."],
  ["e083", "The [A:new] bridge is [B:more stronger] [C:than] the [D:old] one.", "B", "compare", "stronger (tanpa more)."],
  ["e084", "[A:Many] species of birds [B:migrates] [C:south] [D:in] winter.", "B", "sva", "species of birds (jamak) \u2192 migrate."],
  ["e085", "The [A:information] [B:are] available [C:on] the university [D:website].", "B", "sva", "information tunggal \u2192 is."],
  ["e086", "Water [A:freezes] [B:at] 0 degrees Celsius and [C:boiling] [D:at] 100 degrees.", "C", "parallel", "Paralel dengan freezes \u2192 boils."],
  ["e087", "The [A:professor] asked the students [B:to read] the chapter and [C:answering] the [D:questions].", "C", "parallel", "Paralel: to read \u2026 and (to) answer."],
  ["e088", "A [A:number] of [B:problem] [C:were] discussed [D:at] the meeting.", "B", "plural", "A number of + jamak \u2192 problems."],
  ["e089", "[A:Although] he was tired, he [B:continued] [C:to work] until he [D:finish] the report.", "D", "tense", "Kejadian lampau \u2192 until he finished."],
  ["e090", "The [A:museum] [B:closes] [C:at] 5 p.m. [D:in] Sundays.", "D", "prep", "on Sundays."],
  ["e091", "Neither the teacher [A:or] the students [B:knew] the [C:answer] [D:to] the riddle.", "A", "conjunction", "neither \u2026 nor."],
  ["e092", "The [A:baby] [B:sleeped] [C:peacefully] [D:through] the night.", "B", "tense", "sleep \u2192 slept (tak beraturan)."],
  ["e093", "It is [A:important] for students [B:to] manage [C:his] time [D:wisely].", "C", "pronoun", "students jamak \u2192 their time."],
  ["e094", "[A:The] Sahara Desert [B:is] [C:extremely] [D:dryness].", "D", "wordform", "be + adjective \u2192 dry."],
  ["e095", "The [A:city's] population [B:grew] [C:rapid] [D:during] the 1990s.", "C", "wordform", "Menerangkan verb grew \u2192 rapidly."],
  ["e096", "The [A:papers] [B:was] collected [C:by] the teacher [D:after] the test.", "B", "sva", "papers jamak \u2192 were collected."],
  ["e097", "The [A:children] [B:enjoyed] [C:themself] at the [D:party].", "C", "pronoun", "children jamak \u2192 themselves."],
  ["e098", "He [A:suggested] that she [B:takes] the [C:early] train [D:to avoid] traffic.", "B", "subjunctive", "suggest that + V1 \u2192 take."],
  ["e099", "[A:Most] of the [B:students] in the class [C:has] [D:passed] the exam.", "C", "sva", "most of the students (jamak) \u2192 have."],
  ["e100", "The [A:mountain] is [B:covering] with snow [C:all] [D:year].", "B", "passive", "Gunung tertutup salju (pasif) \u2192 is covered."],
  ["e101", "The [A:company] plans [B:expanding] [C:its] operations [D:overseas].", "B", "gerund-inf", "plan + to-infinitive \u2192 to expand."],
  ["e102", "[A:Unlike] other mammals, bats [B:can] fly [C:long] [D:distance].", "D", "plural", "long distances (jamak)."],
  ["e103", "The [A:old] house has [B:been] [C:empty] [D:since] ten years.", "D", "tense", "for ten years."],
  ["e104", "This book is [A:the] [B:most] [C:interesting] I [D:have ever read it].", "D", "redundancy", "Hapus 'it': the most interesting (book) I have ever read."],
  ["e105", "The [A:students] [B:discussed about] the [C:new] policy [D:yesterday].", "B", "prep", "discuss tidak memakai about \u2192 discussed the policy."],
  ["e106", "[A:Due to] the rain, [B:the] game [C:was] [D:postpone].", "D", "passive", "Pasif \u2192 was postponed."],
  ["e107", "The [A:Nile] is [B:longer] [C:than] [D:any river] in Africa.", "D", "compare", "Membandingkan dengan anggota kelompok sendiri \u2192 any other river."],
  ["e108", "She [A:speaks] English [B:very] [C:good] [D:for] a beginner.", "C", "adj-adv", "speak + adverb \u2192 well."],
  ["e109", "The [A:jury] reached [B:their] [C:verdict] [D:after] three days.", "B", "pronoun", "jury sebagai satu kelompok \u2192 its verdict."],
  ["e110", "[A:When] I [B:arrived], the meeting [C:has] already [D:begun].", "C", "tense", "Rujukan lampau \u2192 had already begun."],
  ["e111", "The [A:amount] of [B:cars] on the road [C:has increased] [D:dramatically].", "A", "quantifier", "cars terhitung \u2192 number."],
  ["e112", "[A:Few] people [B:know] that the tomato [C:is] [D:technical] a fruit.", "D", "wordform", "Menerangkan klausa/kata sifat \u2192 technically."],
  ["e113", "The [A:painting] was [B:sold] [C:for] [D:a millions] dollars.", "D", "article", "a million dollars (tanpa -s, dengan a)."],
  ["e114", "My [A:sister] and [B:me] went [C:to] the concert [D:together].", "B", "pronoun", "Subjek \u2192 I (My sister and I)."],
  ["e115", "The [A:report] must [B:be] [C:submit] by [D:Friday].", "C", "passive", "must be + V3 \u2192 submitted."],
  ["e116", "[A:Lightning] [B:is] [C:more hot] than the surface of the [D:sun].", "C", "compare", "hotter (satu suku kata)."],
  ["e117", "The [A:students] [B:who] [C:they] won the competition [D:received] medals.", "C", "redundancy", "who sudah subjek; hapus they."],
  ["e118", "There [A:are] [B:much] [C:reasons] to study [D:abroad].", "B", "quantifier", "reasons terhitung \u2192 many."],
  ["e119", "The [A:tourists] were [B:amazing] by the [C:beauty] of the [D:waterfall].", "B", "wordform", "Perasaan orang \u2192 amazed."],
  ["e120", "[A:Every] student [B:in] the class [C:have] a [D:laptop].", "C", "sva", "Every + tunggal \u2192 has."],
  ["e121", "Penguins [A:are] birds [B:that] cannot [C:flying] [D:but] can swim.", "C", "modal", "cannot + V1 \u2192 fly."],
  ["e122", "The [A:news] [B:were] [C:surprising] [D:to] everyone.", "B", "sva", "news tunggal \u2192 was."],
  ["e123", "The [A:river] [B:flows] [C:slowly] and [D:quiet] through the valley.", "D", "parallel", "Paralel adverb: slowly and quietly."],
  ["e124", "[A:If] I [B:was] you, I [C:would] apply [D:for] the scholarship.", "B", "conditional", "Pengandaian formal \u2192 If I were you."],
  ["e125", "The [A:company] [B:hired] [C:a] [D:engineer] last week.", "C", "article", "an engineer (bunyi vokal)."],
  ["e126", "She [A:is] [B:interesting] [C:in] [D:learning] Korean.", "B", "wordform", "Perasaan \u2192 interested in."],
  ["e127", "The [A:temperature] [B:rose] [C:steady] [D:throughout] the afternoon.", "C", "wordform", "Menerangkan verb rose \u2192 steadily."],
  ["e128", "[A:Both] the [B:library] [C:or] the cafeteria [D:are] closed today.", "C", "conjunction", "both \u2026 and."],
  ["e129", "The [A:man] [B:whom] [C:called] you is [D:my uncle].", "B", "relative", "Subjek klausa \u2192 who called."],
  ["e130", "[A:Before] [B:to leave], please [C:turn off] the [D:lights].", "B", "gerund-inf", "Setelah preposisi before \u2192 leaving."],
  ["e131", "The twin sisters [A:look] [B:exactly] [C:alike] and often [D:dresses] the same.", "D", "sva", "sisters jamak \u2192 dress."],
  ["e132", "The [A:Great] Lakes [B:contains] about 20 percent of the world's [C:fresh] [D:surface] water.", "B", "sva", "Great Lakes jamak \u2192 contain."],
  ["e133", "The [A:professor] [B:explained] the theory [C:clear] [D:to] the class.", "C", "wordform", "Menerangkan verb explained \u2192 clearly."],
  ["e134", "[A:Some] animals [B:hibernate] [C:during] winter [D:for survive].", "D", "gerund-inf", "Tujuan \u2192 to survive."],
  ["e135", "The [A:experiment] was [B:repeated] [C:again] [D:three times].", "C", "redundancy", "repeated sudah berarti mengulang; hapus again."]
];

// src/content/reading2.js
var READING2 = [
  {
    id: "r09",
    title: "Coral Bleaching",
    topic: "Kelautan",
    text: `Coral reefs cover less than one percent of the ocean floor, yet they support roughly a quarter of all marine species. Reefs are built by tiny animals called coral polyps, which secrete hard skeletons of calcium carbonate. Over thousands of years, these skeletons accumulate into enormous structures.

Most reef-building corals depend on a partnership with microscopic algae that live inside their tissues. The algae use sunlight to produce food through photosynthesis and share much of it with the coral. In return, the coral provides the algae with shelter and nutrients. The algae also give corals their bright colors.

When water becomes too warm, this partnership breaks down. Stressed corals expel the algae, and without them the coral tissue becomes transparent, revealing the white skeleton underneath. This process is known as bleaching. A bleached coral is not dead, but it is starving. If temperatures return to normal within a few weeks, the algae can recolonize the coral and it may recover. If the heat lasts longer, the coral is likely to die.

Bleaching events have become more frequent and more severe in recent decades as ocean temperatures have risen. Large bleaching events once occurred perhaps every 25 to 30 years; now they can happen every few years, leaving reefs little time to recover. Pollution and overfishing add further stress.

Scientists are exploring several responses. Some are breeding corals that tolerate higher temperatures, while others are growing coral fragments in underwater nurseries and transplanting them onto damaged reefs. Most researchers agree, however, that the long-term survival of reefs depends on limiting the warming of the oceans.`,
    questions: [
      { q: "What is the main topic of the passage?", o: ["How coral skeletons are formed", "The causes and effects of coral bleaching and possible responses", "The variety of species living on reefs", "The history of coral research"], a: 1, t: "main", e: "Bacaan menjelaskan kemitraan koral-alga, pemutihan, dan responsnya." },
      { q: "According to paragraph 1, coral reefs are significant because they", o: ["cover most of the ocean floor", "support about a quarter of marine species", "produce calcium for other animals", "grow very quickly"], a: 1, t: "detail", e: "'support roughly a quarter of all marine species'." },
      { q: 'The word "secrete" in paragraph 1 is closest in meaning to', o: ["hide", "produce and release", "destroy", "absorb"], a: 1, t: "vocab", e: "secrete = mengeluarkan (zat)." },
      { q: "According to paragraph 2, what do the algae receive from the coral?", o: ["Sunlight", "Food", "Shelter and nutrients", "Color"], a: 2, t: "detail", e: "Koral memberi tempat tinggal dan nutrisi." },
      { q: "Why does a bleached coral appear white?", o: ["It is covered with salt", "Its transparent tissue reveals the skeleton", "The algae turn white", "It has died"], a: 1, t: "detail", e: "Jaringan menjadi transparan sehingga kerangka putih terlihat." },
      { q: 'The word "it" in paragraph 3 ("it may recover") refers to', o: ["the algae", "the coral", "the temperature", "the skeleton"], a: 1, t: "ref", e: "Koral yang mungkin pulih." },
      { q: "It can be inferred from paragraph 3 that bleaching is", o: ["always fatal", "potentially reversible if conditions improve quickly", "caused by cold water", "beneficial to algae"], a: 1, t: "infer", e: "Bisa pulih bila suhu normal kembali dalam beberapa minggu." },
      { q: "According to paragraph 4, why are reefs now in greater danger?", o: ["Bleaching events occur more frequently", "Corals have stopped producing skeletons", "Algae have disappeared from the ocean", "Reefs are growing too large"], a: 0, t: "detail", e: "Peristiwa pemutihan makin sering." },
      { q: "All of the following are mentioned as responses EXCEPT", o: ["breeding heat-tolerant corals", "underwater nurseries", "transplanting coral fragments", "adding artificial algae"], a: 3, t: "not", e: "Alga buatan tidak disebut." },
      { q: "What does the author suggest in the final sentence?", o: ["Nurseries alone will save the reefs", "Controlling ocean warming is essential", "Research on reefs should stop", "Reefs will soon recover naturally"], a: 1, t: "infer", e: "Kelangsungan jangka panjang bergantung pada pembatasan pemanasan." }
    ]
  },
  {
    id: "r10",
    title: "The Silk Road",
    topic: "Sejarah",
    text: `The Silk Road was not a single road but a vast network of trade routes that connected China with Central Asia, the Middle East, and the Mediterranean world. It took its name from Chinese silk, a luxury product highly valued in Rome and elsewhere, but the routes carried far more than silk.

Merchants rarely traveled the entire distance. Instead, goods passed from trader to trader in a series of shorter journeys, with each merchant adding to the price. Caravans of camels crossed deserts and mountain passes, stopping at oasis cities such as Samarkand and Kashgar, which grew wealthy by providing food, water, and markets.

Westward-moving goods included silk, porcelain, tea, and paper, while horses, glassware, wool, and precious metals traveled east. Equally important was the exchange of ideas. Buddhism spread from India into China along these routes, and technologies such as papermaking gradually moved west. Mathematical knowledge, artistic styles, and new crops also crossed the continent.

The routes carried unwanted passengers as well. Historians believe that the plague known as the Black Death, which killed a large portion of Europe's population in the fourteenth century, spread partly along trade routes connecting Asia and Europe.

The importance of the overland routes declined after the fifteenth century, when European sailors developed sea routes to Asia. Ships could carry much larger cargoes at lower cost than camel caravans. Nevertheless, the Silk Road remains a powerful symbol of cultural exchange, and the term is still used today to describe projects that connect distant regions.`,
    questions: [
      { q: "What does the passage mainly discuss?", o: ["The production of silk in China", "The trade network known as the Silk Road and its effects", "The life of merchants in Samarkand", "The history of the Black Death"], a: 1, t: "main", e: "Fokus pada jaringan dagang dan dampaknya." },
      { q: "According to paragraph 1, why was the network called the Silk Road?", o: ["It was paved with silk", "Chinese silk was a highly valued product carried on it", "Only silk was traded", "Silk merchants built it"], a: 1, t: "detail", e: "Namanya dari sutra Tiongkok yang bernilai tinggi." },
      { q: "According to paragraph 2, how did most goods travel?", o: ["One merchant carried them the whole way", "They passed through many traders over shorter distances", "By sea", "By government messengers"], a: 1, t: "detail", e: "Berpindah dari pedagang ke pedagang." },
      { q: "Why does the author mention Samarkand and Kashgar?", o: ["As examples of oasis cities that prospered from trade", "As the starting points of the Silk Road", "To describe mountain passes", "To show where silk was made"], a: 0, t: "purpose", e: "Kota oasis yang makmur." },
      { q: 'The word "Equally" in paragraph 3 indicates that the exchange of ideas was', o: ["less important than trade", "as important as the exchange of goods", "unimportant", "completely separate from trade"], a: 1, t: "vocab", e: "Sama pentingnya dengan barang." },
      { q: "According to paragraph 3, which of the following moved from India into China?", o: ["Papermaking", "Buddhism", "Glassware", "Horses"], a: 1, t: "detail", e: "Buddhisme menyebar dari India ke Tiongkok." },
      { q: 'The phrase "unwanted passengers" in paragraph 4 refers to', o: ["thieves", "disease", "soldiers", "slaves"], a: 1, t: "ref", e: "Wabah (Black Death)." },
      { q: "According to paragraph 5, why did the overland routes decline?", o: ["The Black Death ended trade", "Sea routes became cheaper and could carry more", "China banned silk exports", "Camels became scarce"], a: 1, t: "detail", e: "Kapal membawa lebih banyak dengan biaya lebih rendah." },
      { q: 'The word "Nevertheless" in paragraph 5 is closest in meaning to', o: ["Therefore", "In spite of that", "For example", "Finally"], a: 1, t: "vocab", e: "Meskipun demikian." },
      { q: "Which of the following is NOT mentioned as a westward-moving good?", o: ["Silk", "Porcelain", "Wool", "Tea"], a: 2, t: "not", e: "Wol bergerak ke timur." }
    ]
  },
  {
    id: "r11",
    title: "Gutenberg and the Printing Press",
    topic: "Teknologi",
    text: `Before the middle of the fifteenth century, books in Europe were copied by hand, usually by monks or professional scribes. Producing a single book could take months, and as a result books were rare and expensive. Most people never owned one.

Around 1450, Johannes Gutenberg, a goldsmith from Mainz in present-day Germany, developed a printing system that transformed the production of books. Printing itself was not new; it had been practiced in East Asia for centuries, and movable type had been invented in China and Korea. Gutenberg's achievement was to combine several innovations into an efficient process suited to European alphabets.

His system used individual metal letters cast in a hand mold, which allowed large numbers of identical pieces of type to be produced quickly. He also developed an oil-based ink that stuck well to metal and adapted a screw press, similar to those used for making wine, to press paper evenly against the inked type. With this method, a small team could produce hundreds of copies of a page.

The effects were dramatic. By 1500, printing presses were operating in more than 200 European cities, and millions of books had been printed. Prices fell, and literacy gradually increased. Scientists could share their findings more quickly and accurately, since every copy of a printed text was the same. Some historians argue that printing helped make possible the scientific revolution and the religious reforms of the sixteenth century.

Not everyone welcomed the new technology. Some scribes lost their livelihoods, and authorities worried that printing would spread ideas they considered dangerous. Their fears were not unfounded: printed pamphlets became a powerful tool for spreading new political and religious ideas.`,
    questions: [
      { q: "What is the passage mainly about?", o: ["The life of monks in medieval Europe", "Gutenberg's printing system and its impact", "The invention of paper in China", "Wine-making technology"], a: 1, t: "main", e: "Sistem cetak Gutenberg dan dampaknya." },
      { q: "According to paragraph 1, why were books expensive before 1450?", o: ["Paper was not available", "They were copied by hand, which took a long time", "Only kings could buy them", "They were imported from Asia"], a: 1, t: "detail", e: "Disalin tangan berbulan-bulan." },
      { q: "According to paragraph 2, what was Gutenberg's main achievement?", o: ["Inventing printing", "Inventing movable type", "Combining several innovations into an efficient system", "Building the first library"], a: 2, t: "detail", e: "Menggabungkan beberapa inovasi." },
      { q: "Why does the author mention East Asia in paragraph 2?", o: ["To show that printing existed before Gutenberg", "To explain where Gutenberg studied", "To describe Asian alphabets", "To criticize Gutenberg"], a: 0, t: "purpose", e: "Percetakan sudah ada lebih dulu di Asia Timur." },
      { q: 'The word "identical" in paragraph 3 is closest in meaning to', o: ["different", "exactly the same", "heavy", "decorated"], a: 1, t: "vocab", e: "identical = sama persis." },
      { q: "According to paragraph 3, the screw press was adapted from", o: ["goldsmith tools", "wine-making equipment", "Korean machines", "weaving looms"], a: 1, t: "detail", e: "Mirip alat pembuat anggur." },
      { q: "According to paragraph 4, how did printing help scientists?", o: ["It paid them higher salaries", "Every copy of a text was the same, so findings spread accurately", "It replaced experiments", "It allowed them to work in monasteries"], a: 1, t: "detail", e: "Salinan identik \u2192 akurat." },
      { q: 'The word "Their" in paragraph 5 refers to', o: ["scribes'", "authorities'", "historians'", "scientists'"], a: 1, t: "ref", e: "Kekhawatiran pihak berwenang." },
      { q: "It can be inferred from paragraph 5 that some authorities", o: ["supported all new ideas", "tried to control what was printed", "worked as printers", "wanted more scribes"], a: 1, t: "infer", e: "Mereka khawatir ide berbahaya menyebar." },
      { q: "Which of the following is NOT mentioned as an effect of printing?", o: ["Lower book prices", "Increased literacy", "Faster sharing of scientific findings", "The end of handwriting"], a: 3, t: "not", e: "Tulisan tangan tidak berakhir." }
    ]
  },
  {
    id: "r12",
    title: "The Hawaiian Islands",
    topic: "Geologi",
    text: `The Hawaiian Islands lie in the middle of the Pacific Ocean, thousands of kilometers from the nearest continent. Unlike most volcanoes, which form near the edges of tectonic plates, the Hawaiian volcanoes rise from the middle of the Pacific Plate. Geologists explain their origin with the idea of a hot spot.

A hot spot is a place where an unusually hot plume of material rises from deep within the Earth's mantle. As the plume nears the surface, it melts rock and produces magma, which erupts on the seafloor. Over hundreds of thousands of years, repeated eruptions build a volcano tall enough to break the surface of the ocean and form an island.

The hot spot itself stays in roughly the same position, but the Pacific Plate moves slowly northwest, at a rate of several centimeters per year. As the plate moves, each volcano is carried away from the hot spot, and its supply of magma is cut off. A new volcano then begins to form over the hot spot. The result is a chain of islands that become progressively older toward the northwest.

This pattern can be seen clearly in the islands' geology. The Big Island of Hawaii, at the southeastern end of the chain, is the youngest and still has active volcanoes. Kauai, farther northwest, is several million years old and has been deeply carved by erosion. Beyond Kauai, older volcanoes have been worn down below sea level.

The process continues today. About 35 kilometers off the southeast coast of the Big Island, a new undersea volcano called Kama\u02BBehuakanaloa (formerly Loihi) is growing. Scientists estimate that it may reach the surface in tens of thousands of years.`,
    questions: [
      { q: "What is the main purpose of the passage?", o: ["To describe tourist attractions in Hawaii", "To explain how the Hawaiian Islands formed", "To compare Hawaii with other islands", "To warn about volcanic eruptions"], a: 1, t: "main", e: "Menjelaskan pembentukan kepulauan lewat hot spot." },
      { q: "According to paragraph 1, what is unusual about the Hawaiian volcanoes?", o: ["They are the tallest in the world", "They form in the middle of a plate", "They never erupt", "They are made of ice"], a: 1, t: "detail", e: "Terbentuk di tengah lempeng." },
      { q: "According to paragraph 2, a hot spot is", o: ["a hot area on the ocean surface", "a place where hot material rises from the mantle", "the edge of a tectonic plate", "an active island"], a: 1, t: "detail", e: "Tempat naiknya material panas dari mantel." },
      { q: 'The word "repeated" in paragraph 2 is closest in meaning to', o: ["occurring again and again", "powerful", "sudden", "rare"], a: 0, t: "vocab", e: "repeated = berulang." },
      { q: "According to paragraph 3, why does a volcano stop growing?", o: ["The ocean cools it", "The plate carries it away from the hot spot", "The hot spot moves away", "Erosion destroys it"], a: 1, t: "detail", e: "Lempeng membawanya menjauh." },
      { q: 'The word "its" in paragraph 3 refers to', o: ["the plate's", "each volcano's", "the hot spot's", "the island chain's"], a: 1, t: "ref", e: "Pasokan magma gunung itu." },
      { q: "According to paragraph 4, which island is the youngest?", o: ["Kauai", "The Big Island of Hawaii", "The islands beyond Kauai", "All are the same age"], a: 1, t: "detail", e: "Big Island paling muda." },
      { q: "It can be inferred that islands farther northwest are", o: ["more volcanically active", "older and more eroded", "higher above sea level", "closer to the hot spot"], a: 1, t: "infer", e: "Makin ke barat laut makin tua dan tererosi." },
      { q: "Why does the author mention Kama\u02BBehuakanaloa?", o: ["To show that the process is still continuing", "To describe a famous beach", "To explain erosion", "To give an example of an extinct volcano"], a: 0, t: "purpose", e: "Gunung bawah laut yang masih tumbuh." },
      { q: "How is the information in the passage organized?", o: ["A process is explained and supported with evidence", "Two opposing theories are compared", "Events are described in reverse order", "A problem is followed by solutions"], a: 0, t: "org", e: "Proses \u2192 bukti di pulau \u2192 proses masih berlanjut." }
    ]
  },
  {
    id: "r13",
    title: "How Salmon Find Their Way Home",
    topic: "Biologi",
    text: `Pacific salmon have one of the most remarkable life cycles in the animal world. They hatch in freshwater streams, migrate to the ocean, and spend several years feeding and growing there. Then, when they are ready to reproduce, most return to the very stream where they were born, sometimes traveling more than a thousand kilometers. After spawning, they die.

How salmon navigate such great distances has long fascinated scientists. Research suggests that they rely on different senses at different stages of the journey. In the open ocean, salmon appear to use the Earth's magnetic field. Experiments have shown that young salmon respond to magnetic conditions similar to those found at different locations in the ocean, which suggests that they inherit a kind of magnetic map.

Once salmon reach the coast and enter freshwater, their sense of smell takes over. Each stream has a distinctive chemical signature, shaped by the soil, plants, and rocks in the area. Young salmon appear to memorize this scent before they leave for the sea. Years later, they follow the familiar odor upstream, choosing the correct branch at each fork in the river. In one classic experiment, salmon whose sense of smell had been blocked were much less successful at finding their home streams.

The journey upstream is exhausting. Salmon stop eating once they enter freshwater and must swim against strong currents, leap waterfalls, and avoid predators such as bears and eagles. Dams create additional obstacles, and many rivers now have fish ladders\u2014a series of small pools that allow salmon to climb past the barriers.

The salmon's return also benefits the surrounding ecosystem. Their bodies bring nutrients from the ocean into forests, where they feed animals and fertilize the soil.`,
    questions: [
      { q: "What is the passage mainly about?", o: ["The diet of salmon in the ocean", "How salmon navigate back to their birthplace and the challenges they face", "The construction of dams", "Bears that hunt salmon"], a: 1, t: "main", e: "Navigasi dan perjalanan pulang salmon." },
      { q: "According to paragraph 1, what happens after salmon spawn?", o: ["They return to the ocean", "They die", "They migrate to another stream", "They hibernate"], a: 1, t: "detail", e: "Setelah bertelur, mati." },
      { q: "According to paragraph 2, salmon use the Earth's magnetic field mainly", o: ["in streams", "in the open ocean", "while spawning", "when avoiding predators"], a: 1, t: "detail", e: "Di laut lepas." },
      { q: 'The word "inherit" in paragraph 2 is closest in meaning to', o: ["learn from parents by watching", "are born with", "lose", "create"], a: 1, t: "vocab", e: "inherit = mewarisi (bawaan lahir)." },
      { q: "According to paragraph 3, each stream has a distinctive", o: ["temperature", "chemical signature", "color", "sound"], a: 1, t: "detail", e: "Tanda kimia khas." },
      { q: "Why does the author mention the experiment in paragraph 3?", o: ["To show that smell is important for finding home streams", "To explain how dams work", "To describe salmon diets", "To show that salmon are blind"], a: 0, t: "purpose", e: "Salmon tanpa penciuman lebih sulit menemukan sungai asal." },
      { q: 'The word "they" in paragraph 3 ("they follow the familiar odor") refers to', o: ["streams", "salmon", "scientists", "rocks"], a: 1, t: "ref", e: "Salmon." },
      { q: "According to paragraph 4, fish ladders are designed to", o: ["feed salmon", "help salmon pass dams", "protect salmon from bears", "measure salmon populations"], a: 1, t: "detail", e: "Membantu melewati bendungan." },
      { q: "Which of the following is NOT mentioned as a difficulty salmon face upstream?", o: ["Strong currents", "Predators", "Waterfalls", "Lack of oxygen"], a: 3, t: "not", e: "Kekurangan oksigen tidak disebut." },
      { q: "What can be inferred from the final paragraph?", o: ["Salmon harm forest ecosystems", "Salmon transfer ocean nutrients to land ecosystems", "Forests provide food for salmon", "Bears no longer eat salmon"], a: 1, t: "infer", e: "Tubuh salmon membawa nutrien laut ke hutan." }
    ]
  },
  {
    id: "r14",
    title: "The Harlem Renaissance",
    topic: "Seni & Sastra",
    text: `During the 1920s, the Harlem neighborhood of New York City became the center of an extraordinary flowering of African American art, literature, and music. This movement, later called the Harlem Renaissance, grew out of the Great Migration, in which hundreds of thousands of African Americans moved from the rural South to cities in the North in search of better jobs and greater freedom.

Harlem attracted writers, painters, musicians, and intellectuals from across the country and the Caribbean. Poets such as Langston Hughes celebrated everyday Black life and drew on the rhythms of jazz and the blues. Novelists including Zora Neale Hurston recorded the speech and folklore of Southern communities. Painters like Aaron Douglas developed a bold visual style that combined modern design with African themes.

Music was at the heart of the movement. Jazz clubs and theaters in Harlem drew large audiences, both Black and white, and performers such as Duke Ellington became nationally famous. Through radio and records, the music of Harlem reached listeners far beyond New York.

The movement was also shaped by a desire to challenge negative stereotypes. Many artists and thinkers believed that cultural achievement could change public attitudes and strengthen the demand for civil rights. Magazines and newspapers published by African American organizations gave young writers a place to publish their work and debate ideas.

The Great Depression, which began in 1929, brought hard times to Harlem, and the movement gradually lost its momentum during the 1930s. Its influence, however, proved lasting. The works of the Harlem Renaissance became part of the American literary canon, and the movement inspired later generations of artists and the civil rights activists of the 1950s and 1960s.`,
    questions: [
      { q: "What is the passage mainly about?", o: ["The history of jazz clubs", "A cultural movement centered in Harlem in the 1920s", "The life of Langston Hughes", "The Great Depression in New York"], a: 1, t: "main", e: "Gerakan budaya Harlem Renaissance." },
      { q: "According to paragraph 1, the Harlem Renaissance grew out of", o: ["the Great Depression", "the Great Migration", "a government program", "World War II"], a: 1, t: "detail", e: "Lahir dari Great Migration." },
      { q: "According to paragraph 2, Zora Neale Hurston is known for", o: ["painting murals", "recording the speech and folklore of Southern communities", "leading a jazz band", "publishing magazines"], a: 1, t: "detail", e: "Mencatat tuturan dan cerita rakyat Selatan." },
      { q: 'The word "bold" in paragraph 2 is closest in meaning to', o: ["striking", "faded", "traditional", "tiny"], a: 0, t: "vocab", e: "bold = mencolok, berani." },
      { q: "Why does the author mention radio and records in paragraph 3?", o: ["To explain how Harlem's music spread widely", "To criticize technology", "To describe Duke Ellington's childhood", "To show that clubs closed"], a: 0, t: "purpose", e: "Musik Harlem menjangkau pendengar jauh." },
      { q: "According to paragraph 4, many artists believed that cultural achievement could", o: ["make them wealthy", "change public attitudes and support civil rights", "end the Great Migration", "replace politics"], a: 1, t: "detail", e: "Mengubah sikap publik dan memperkuat tuntutan hak sipil." },
      { q: 'The word "Its" in paragraph 5 refers to', o: ["the Great Depression's", "the movement's", "Harlem's", "the canon's"], a: 1, t: "ref", e: "Pengaruh gerakan." },
      { q: "According to paragraph 5, why did the movement lose momentum?", o: ["Artists moved to Europe", "The Great Depression brought hard times", "Jazz became unpopular", "The government banned it"], a: 1, t: "detail", e: "Depresi Besar." },
      { q: "It can be inferred that the Harlem Renaissance", o: ["had little lasting effect", "influenced the civil rights movement", "was limited to music", "was supported mainly by Southern farmers"], a: 1, t: "infer", e: "Menginspirasi aktivis hak sipil." },
      { q: "Which of the following is NOT mentioned as part of the movement?", o: ["Poetry", "Painting", "Film directing", "Music"], a: 2, t: "not", e: "Penyutradaraan film tidak disebut." }
    ]
  },
  {
    id: "r15",
    title: "Vertical Farming",
    topic: "Pertanian",
    text: `By 2050, the world's population is expected to approach ten billion, and a growing share of people will live in cities. Feeding them will require producing more food without destroying more forests or using more scarce water. One proposed solution is vertical farming: growing crops in stacked layers inside buildings.

Most vertical farms do not use soil. Instead, plants grow in nutrient-rich water (hydroponics) or are sprayed with a fine nutrient mist (aeroponics). Light comes from energy-efficient LED lamps that can be adjusted to the wavelengths plants use most effectively. Sensors and computers monitor temperature, humidity, and nutrient levels around the clock.

Supporters point to several advantages. Because conditions are controlled, crops can be grown all year regardless of weather. Vertical farms use far less water than traditional fields, since water is recycled rather than lost to evaporation or runoff. Pesticides are rarely needed in a sealed indoor environment. And because farms can be located in or near cities, fresh produce travels shorter distances to consumers.

Critics, however, highlight the drawbacks. Artificial lighting and climate control consume large amounts of electricity, which can make vertical farming expensive and, depending on the energy source, not necessarily better for the climate. So far, the method works best for leafy greens and herbs, which grow quickly and are light; staple crops such as wheat and rice require too much space and light to be grown profitably indoors. Several high-profile vertical farming companies have closed because of high costs.

Most experts see vertical farming not as a replacement for traditional agriculture but as a complement to it. As LED technology improves and renewable energy becomes cheaper, its role may grow.`,
    questions: [
      { q: "What is the passage mainly about?", o: ["The history of agriculture", "The advantages and limitations of vertical farming", "How LED lamps are made", "Population growth in cities"], a: 1, t: "main", e: "Kelebihan dan keterbatasan vertical farming." },
      { q: "According to paragraph 2, hydroponics involves growing plants", o: ["in sand", "in nutrient-rich water", "on rooftops", "in the dark"], a: 1, t: "detail", e: "Dalam air kaya nutrisi." },
      { q: 'The word "monitor" in paragraph 2 is closest in meaning to', o: ["observe and check", "increase", "ignore", "replace"], a: 0, t: "vocab", e: "monitor = memantau." },
      { q: "According to paragraph 3, why do vertical farms use less water?", o: ["Plants need less water indoors", "Water is recycled", "They use seawater", "They grow only cacti"], a: 1, t: "detail", e: "Air didaur ulang." },
      { q: "Which of the following is NOT mentioned as an advantage?", o: ["Year-round production", "Less water use", "Lower electricity costs", "Shorter transport distances"], a: 2, t: "not", e: "Justru listriknya mahal." },
      { q: "According to paragraph 4, which crops are best suited to vertical farming?", o: ["Wheat and rice", "Leafy greens and herbs", "Fruit trees", "Potatoes"], a: 1, t: "detail", e: "Sayuran daun dan herba." },
      { q: 'The word "which" in paragraph 4 ("which grow quickly") refers to', o: ["staple crops", "leafy greens and herbs", "companies", "lights"], a: 1, t: "ref", e: "Sayuran daun dan herba." },
      { q: "Why does the author mention companies that have closed?", o: ["To show that high costs are a real challenge", "To praise their technology", "To explain hydroponics", "To compare cities"], a: 0, t: "purpose", e: "Biaya tinggi adalah tantangan nyata." },
      { q: "It can be inferred that vertical farming's climate benefit depends partly on", o: ["the source of electricity", "the color of the buildings", "the number of workers", "the type of soil"], a: 0, t: "infer", e: "Tergantung sumber energi." },
      { q: "What is the author's overall view?", o: ["Vertical farming will soon replace traditional farming", "Vertical farming is a useful complement with growing potential", "Vertical farming is a complete failure", "Vertical farming should be banned"], a: 1, t: "infer", e: "Pelengkap yang perannya bisa tumbuh." }
    ]
  },
  {
    id: "r16",
    title: "How Children Learn Language",
    topic: "Psikologi & Bahasa",
    text: `Children around the world learn to speak their native language with remarkable speed and without formal instruction. By the age of five, most children have mastered the basic grammar of their language and know thousands of words. How they accomplish this has been one of the central questions of linguistics and psychology.

Language development follows a similar sequence across cultures. In the first months of life, babies coo and then begin to babble, repeating syllables such as "ba-ba" or "da-da." Around their first birthday, many produce their first recognizable words. Between eighteen months and two years, vocabulary often grows rapidly, and children begin to combine words into short phrases such as "more milk."

As children start to form sentences, they make revealing errors. An English-speaking child might say "I goed" or "two mouses." These mistakes are interesting because children have probably never heard adults say them. Instead, the errors suggest that children are discovering rules, such as adding "-ed" for the past tense, and then applying them too broadly. This process is called overregularization.

Researchers disagree about how much of this ability is innate. The linguist Noam Chomsky argued that humans are born with a mental capacity specifically designed for language, which explains why children learn so quickly from limited input. Other researchers emphasize the role of experience, pointing out that children hear millions of words in their early years and are skilled at detecting statistical patterns in speech.

Most scientists now agree that both biology and environment matter. Studies show that children whose caregivers talk with them frequently tend to develop larger vocabularies, which highlights the importance of conversation in early childhood.`,
    questions: [
      { q: "What is the main topic of the passage?", o: ["How adults learn foreign languages", "How young children acquire their first language", "The life of Noam Chomsky", "Differences between English and other languages"], a: 1, t: "main", e: "Pemerolehan bahasa pertama pada anak." },
      { q: "According to paragraph 1, by age five most children", o: ["can read and write", "have mastered basic grammar", "speak two languages", "stop learning new words"], a: 1, t: "detail", e: "Menguasai tata bahasa dasar." },
      { q: "According to paragraph 2, babbling involves", o: ["forming complete sentences", "repeating syllables", "reading books", "crying"], a: 1, t: "detail", e: "Mengulang suku kata." },
      { q: 'Why does the author mention "I goed" and "two mouses"?', o: ["As examples of errors that show children are learning rules", "To show that children copy adults exactly", "To criticize parents", "To describe babbling"], a: 0, t: "purpose", e: "Contoh overregularization." },
      { q: 'The word "revealing" in paragraph 3 is closest in meaning to', o: ["informative", "embarrassing", "rare", "careless"], a: 0, t: "vocab", e: "revealing = mengungkapkan sesuatu." },
      { q: "According to paragraph 3, overregularization means", o: ["using rules too widely", "learning too many words", "speaking too quickly", "refusing to speak"], a: 0, t: "detail", e: "Menerapkan aturan terlalu luas." },
      { q: "According to paragraph 4, Chomsky believed that", o: ["language is learned only from experience", "humans are born with a capacity for language", "children learn slowly", "grammar is not important"], a: 1, t: "detail", e: "Manusia lahir dengan kapasitas bahasa." },
      { q: 'The word "which" in paragraph 4 ("which explains why") refers to', o: ["limited input", "an innate mental capacity for language", "experience", "statistical patterns"], a: 1, t: "ref", e: "Kapasitas mental bawaan." },
      { q: "It can be inferred from paragraph 5 that parents can support language development by", o: ["avoiding conversation", "talking with their children often", "teaching grammar rules formally", "using only simple words"], a: 1, t: "infer", e: "Sering mengajak bicara." },
      { q: "How does the author present the debate in paragraph 4?", o: ["By presenting two viewpoints", "By listing historical dates", "By describing an experiment step by step", "By rejecting both views"], a: 0, t: "org", e: "Dua sudut pandang: bawaan vs pengalaman." }
    ]
  }
];

// src/content/listening2.js
var PART_A2 = [
  ["a41", "M: Did you get the tickets for the concert?|W: They were sold out by the time I got there.", "What does the woman mean?", ["She bought the tickets.", "She couldn't get tickets.", "The concert was canceled.", "She didn't want to go."], 1, "sold out = habis terjual."],
  ["a42", "W: I'm going to the post office. Do you need anything?|M: Could you mail this package for me?", "What does the man want the woman to do?", ["Buy stamps for him", "Send a package for him", "Pick up his mail", "Go with him"], 1, "mail this package = mengirim paket."],
  ["a43", "M: Professor Grant's class is really hard.|W: Tell me about it. I spent six hours on the homework.", "What does the woman imply?", ["She agrees the class is hard.", "She wants to hear more about the class.", "She finished the homework quickly.", "She dropped the class."], 0, "Tell me about it = saya setuju (ungkapan)."],
  ["a44", "W: Have you decided what to do over the summer?|M: I'm torn between taking classes and getting a job.", "What does the man mean?", ["He has decided to work.", "He can't choose between two options.", "He will travel.", "He is tired of studying."], 1, "torn between = bingung memilih."],
  ["a45", "M: I left my umbrella in the classroom.|W: Better go back now before the building closes.", "What does the woman suggest?", ["Buying a new umbrella", "Returning to get it soon", "Asking the professor", "Waiting until tomorrow"], 1, "Saran kembali sekarang."],
  ["a46", "W: This soup is too salty.|M: You can say that again. I can hardly eat it.", "What does the man mean?", ["He likes the soup.", "He agrees the soup is too salty.", "He wants more salt.", "He didn't hear the woman."], 1, "You can say that again = setuju sekali."],
  ["a47", "M: How do you like your new apartment?|W: It's great, except that the walls are paper-thin.", "What does the woman imply?", ["The apartment is too expensive.", "She can hear her neighbors.", "The walls are being painted.", "She wants to move."], 1, "paper-thin walls \u2192 suara tetangga terdengar."],
  ["a48", "W: I can't open this jar.|M: Here, let me give it a try.", "What will the man probably do?", ["Buy another jar", "Try to open the jar", "Throw the jar away", "Ask someone else"], 1, "give it a try = mencoba."],
  ["a49", "M: Are you going to Lisa's party on Saturday?|W: I wouldn't miss it.", "What does the woman mean?", ["She will definitely go.", "She will miss the party.", "She wasn't invited.", "She hasn't decided."], 0, "wouldn't miss it = pasti datang."],
  ["a50", "W: The professor wants the paper double-spaced.|M: Oh no, I printed mine single-spaced.", "What will the man probably do?", ["Submit it anyway", "Print the paper again", "Ask for an extension", "Change his topic"], 1, "Harus mencetak ulang dengan spasi ganda."],
  ["a51", "M: I heard the biology exam was postponed.|W: Yes, until further notice.", "What does the woman mean?", ["The exam is tomorrow.", "No new date has been set.", "The exam was canceled permanently.", "She didn't hear about it."], 1, "until further notice = sampai ada pemberitahuan."],
  ["a52", "W: Do you think we should take a taxi?|M: The station is just around the corner.", "What does the man imply?", ["They should take a taxi.", "They can walk to the station.", "The station is closed.", "He doesn't know the way."], 1, "around the corner = dekat."],
  ["a53", "M: Can you believe it's already December?|W: I know. This semester flew by.", "What does the woman mean?", ["The semester passed quickly.", "She flew home.", "The semester was boring.", "She doesn't like December."], 0, "flew by = berlalu cepat."],
  ["a54", "W: Jim said he'd help us move on Saturday.|M: I'll believe it when I see it.", "What does the man imply?", ["Jim always helps.", "He doubts Jim will come.", "He will see Jim on Saturday.", "Jim is a good mover."], 1, "I'll believe it when I see it = ragu."],
  ["a55", "M: Is the cafeteria still serving breakfast?|W: Only until ten, and it's ten-fifteen now.", "What does the woman mean?", ["Breakfast is still available.", "Breakfast has ended.", "The cafeteria opens at ten.", "She will buy him breakfast."], 1, "Sudah lewat jam sepuluh."],
  ["a56", "W: Your presentation was excellent!|M: Thanks, but I was a nervous wreck.", "What does the man mean?", ["He felt very nervous.", "He wrecked his laptop.", "He didn't present.", "He wasn't nervous at all."], 0, "a nervous wreck = sangat gugup."],
  ["a57", "M: Should I bring anything to the picnic?|W: Just bring yourself.", "What does the woman mean?", ["The man doesn't need to bring anything.", "The man should bring food.", "The picnic is canceled.", "The man is not invited."], 0, "Cukup datang saja."],
  ["a58", "W: I've been trying to call Mark all morning.|M: His phone has been off since he started his exam.", "What can be inferred about Mark?", ["He is taking an exam.", "He lost his phone.", "He is angry.", "He is sleeping."], 0, "Ponsel mati sejak ujian dimulai."],
  ["a59", "M: That restaurant is always crowded.|W: That's because the food is out of this world.", "What does the woman mean?", ["The food is excellent.", "The food is strange.", "The restaurant is far away.", "The restaurant is expensive."], 0, "out of this world = luar biasa."],
  ["a60", "W: Did you finish the chemistry lab report?|M: I'm still crunching the numbers.", "What does the man mean?", ["He is still doing calculations.", "He finished the report.", "He lost his notes.", "He is eating."], 0, "crunching numbers = menghitung."],
  ["a61", "M: I'm thinking about buying a used car.|W: Make sure a mechanic looks at it first.", "What does the woman suggest?", ["Buying a new car", "Having the car inspected", "Borrowing her car", "Taking the bus"], 1, "Periksakan ke montir."],
  ["a62", "W: How was the hiking trip?|M: The view from the top made the climb worthwhile.", "What does the man mean?", ["The climb was not worth it.", "The view was worth the effort.", "He didn't reach the top.", "The trip was canceled."], 1, "worthwhile = sepadan."],
  ["a63", "M: Could you turn the music down a little?|W: Oh, sorry. I didn't realize it was bothering you.", "What will the woman probably do?", ["Turn the music up", "Lower the volume", "Leave the room", "Change the song"], 1, "Mengecilkan volume."],
  ["a64", "W: I heard you're moving to Chicago.|M: That's still up in the air.", "What does the man mean?", ["He has already moved.", "Nothing has been decided yet.", "He is flying to Chicago.", "He doesn't like Chicago."], 1, "up in the air = belum pasti."],
  ["a65", "M: Do you have change for a ten-dollar bill?|W: Let me check my wallet.", "What does the man want?", ["To borrow ten dollars", "Smaller bills or coins", "To pay a bill", "A new wallet"], 1, "change = uang kecil."],
  ["a66", "W: The new manager seems strict.|M: Give her a chance. It's only her first week.", "What does the man suggest?", ["Complaining about the manager", "Waiting before judging the manager", "Quitting the job", "Talking to the old manager"], 1, "Beri kesempatan."],
  ["a67", "M: I'm so hungry I could eat a horse.|W: Then let's grab lunch right away.", "What does the man mean?", ["He is very hungry.", "He likes horses.", "He already ate.", "He wants to ride a horse."], 0, "Ungkapan: sangat lapar."],
  ["a68", "W: Did you understand the lecture on quantum physics?|M: It went right over my head.", "What does the man mean?", ["He understood it well.", "He didn't understand it.", "He missed the lecture.", "He hurt his head."], 1, "went over my head = tidak paham."],
  ["a69", "M: Can I borrow your notes from yesterday?|W: Sure, as long as you give them back by Friday.", "What does the woman mean?", ["She won't lend her notes.", "He can borrow them if he returns them on time.", "She lost her notes.", "She needs them today."], 1, "as long as = asalkan."],
  ["a70", "W: The bus is late again.|M: We might as well walk.", "What does the man suggest?", ["Waiting longer", "Walking instead", "Taking a taxi", "Calling the bus company"], 1, "might as well = sebaiknya sekalian."],
  ["a71", "M: Have you seen the new art exhibit?|W: Not yet, but it's on my list.", "What does the woman mean?", ["She plans to see it.", "She didn't like it.", "She saw it twice.", "She doesn't know about it."], 0, "on my list = berencana."],
  ["a72", "W: My computer crashed and I lost my essay.|M: Didn't you save a backup?", "What does the man imply?", ["She should have saved a copy.", "He will fix the computer.", "The essay is not important.", "He also lost his essay."], 0, "Seharusnya ada cadangan."],
  ["a73", "M: Should we invite Tom to the study group?|W: The more, the merrier.", "What does the woman mean?", ["Tom should not come.", "It's good to have more people.", "The group is too large.", "Tom is always happy."], 1, "Makin banyak makin seru."],
  ["a74", "W: Do you know where the nearest pharmacy is?|M: There's one inside the supermarket on Main Street.", "Where will the woman probably go?", ["To a hospital", "To the supermarket on Main Street", "To the library", "To the post office"], 1, "Apotek di dalam supermarket."],
  ["a75", "M: The deadline for the scholarship is tomorrow.|W: Then you'd better get started on your application tonight.", "What does the woman suggest?", ["Waiting until next year", "Working on the application immediately", "Asking for more time", "Not applying"], 1, "Mulai malam ini."],
  ["a76", "W: Is Dr. Patel's class worth taking?|M: Absolutely. It's one of the best courses I've ever had.", "What does the man mean?", ["The class is excellent.", "The class is difficult.", "He never took the class.", "The class is full."], 0, "Salah satu kelas terbaik."],
  ["a77", "M: I can't find my glasses anywhere.|W: Have you checked the top of your head?", "What does the woman imply?", ["The glasses may be on his head.", "He should buy new glasses.", "She took his glasses.", "He doesn't need glasses."], 0, "Kacamata mungkin di atas kepalanya."],
  ["a78", "W: How much longer will the meeting last?|M: We're almost done\u2014just one more item on the agenda.", "What does the man mean?", ["The meeting will end soon.", "The meeting just started.", "The meeting was canceled.", "There are many items left."], 0, "Tinggal satu agenda."],
  ["a79", "M: That was a really tough exam.|W: I'll say. I'm not sure I passed.", "What does the woman mean?", ["She agrees the exam was difficult.", "She is sure she passed.", "She didn't take the exam.", "She thought it was easy."], 0, "I'll say = sangat setuju."],
  ["a80", "W: I'm thinking of joining the swim team.|M: Go for it! You're a great swimmer.", "What does the man mean?", ["He encourages her to join.", "He thinks she shouldn't join.", "He is on the swim team.", "He can't swim."], 0, "Go for it = lakukan saja."]
];
var LONG_LISTENING2 = [
  {
    id: "b04",
    part: "B",
    title: "A Missed Exam",
    script: `M: Professor Kim, I'm sorry to bother you. I missed the midterm yesterday.
R: I noticed. What happened, Ryan?
M: I had a high fever, and I went to the campus health center. I have a note from the doctor.
R: Good. Students with a medical excuse can take a make-up exam. Can you come next Tuesday at 3 p.m.?
M: Tuesday afternoon I have a lab, but I'm free Wednesday morning.
R: Wednesday at nine, then. The make-up will cover the same chapters, but the questions will be different.
M: That's fair. Will it be in your office?
R: No, in room 210 of the science building. And please bring a copy of the doctor's note for the department records.
M: I will. Thank you for understanding.`,
    questions: [
      { q: "Why did the student miss the midterm?", o: ["He overslept", "He was sick with a fever", "He had a lab", "He forgot the date"], a: 1, e: "Demam tinggi." },
      { q: "Why can't the student take the exam on Tuesday?", o: ["He has a lab", "He has to work", "The room is booked", "The professor is away"], a: 0, e: "Ada praktikum Selasa sore." },
      { q: "What does the professor say about the make-up exam?", o: ["It will be easier", "It covers the same chapters with different questions", "It will be oral", "It is optional"], a: 1, e: "Bab sama, soal berbeda." },
      { q: "What must the student bring?", o: ["His textbook", "A copy of the doctor's note", "A calculator", "His student ID only"], a: 1, e: "Salinan surat dokter." }
    ]
  },
  {
    id: "b05",
    part: "B",
    title: "Volunteering at the Food Bank",
    script: `W: Hi, Ahmed. You look busy.
M: I just signed up to volunteer at the community food bank. I'm organizing a food drive on campus.
W: That's great. How does it work?
M: We're putting collection boxes in every dormitory for two weeks. Students can donate canned food, rice, and pasta.
W: What about fresh food?
M: Unfortunately, we can't accept fresh food because we don't have refrigeration. But students can also donate money online, and the food bank uses it to buy fresh vegetables.
W: I'd like to help. Do you need volunteers?
M: Definitely. We need people to collect the boxes every Friday and drive them to the food bank.
W: I have a car, so I can do that on Fridays.
M: Perfect. I'll add you to the schedule.`,
    questions: [
      { q: "What is the man organizing?", o: ["A concert", "A campus food drive", "A cooking class", "A car wash"], a: 1, e: "Food drive di kampus." },
      { q: "Why can't the food bank accept fresh food?", o: ["It is too expensive", "There is no refrigeration", "Students don't buy it", "It is against the law"], a: 1, e: "Tidak ada pendingin." },
      { q: "How can students help buy fresh vegetables?", o: ["By donating money online", "By growing vegetables", "By visiting farms", "By cooking meals"], a: 0, e: "Donasi uang online." },
      { q: "What will the woman do?", o: ["Donate canned food only", "Collect and drive boxes on Fridays", "Organize another event", "Work in the dormitory"], a: 1, e: "Mengangkut kotak tiap Jumat." }
    ]
  },
  {
    id: "b06",
    part: "B",
    title: "Choosing a Major",
    script: `M: Hi, Ms. Ortiz. My advisor said you could help me think about majors.
W: Of course. What are you interested in?
M: I really enjoy my environmental science class, but I'm also good at computer programming. I don't know which to choose.
W: Have you heard of environmental data science? It's a fairly new program here.
M: No, what is it?
W: Students learn to use programming and statistics to analyze environmental data\u2014things like air quality, climate patterns, and wildlife populations.
M: That sounds perfect. What courses would I need to take first?
W: Introduction to Statistics and Programming Fundamentals. You've already taken programming, so you'd just need statistics.
M: Great. I'll sign up for statistics next semester.
W: And come to the program's information session next Thursday. You can meet the faculty there.`,
    questions: [
      { q: "What is the student's problem?", o: ["He is failing a class", "He can't decide between two interests", "He wants to transfer", "He needs a job"], a: 1, e: "Bingung memilih jurusan." },
      { q: "What does environmental data science involve?", o: ["Building houses", "Analyzing environmental data with programming and statistics", "Teaching science in schools", "Farming"], a: 1, e: "Analisis data lingkungan." },
      { q: "Which course does the student still need?", o: ["Programming Fundamentals", "Introduction to Statistics", "Environmental law", "Calculus"], a: 1, e: "Tinggal statistik." },
      { q: "What does the woman suggest he do next Thursday?", o: ["Take an exam", "Attend an information session", "Meet his advisor", "Visit a laboratory"], a: 1, e: "Sesi informasi." }
    ]
  },
  {
    id: "c05",
    part: "C",
    title: "The Water Cycle",
    script: `P: Today we're going to review the water cycle, the continuous movement of water between the Earth's surface and the atmosphere.
P: It begins with evaporation. Heat from the sun turns water from oceans, lakes, and rivers into water vapor, which rises into the air. Plants also release water vapor through their leaves in a process called transpiration.
P: As the warm, moist air rises, it cools. Cooler air can't hold as much water vapor, so the vapor condenses into tiny droplets that form clouds. This stage is called condensation.
P: When the droplets combine and become heavy enough, they fall as precipitation\u2014rain, snow, sleet, or hail, depending on the temperature.
P: Some of this water runs off the land into rivers and eventually returns to the ocean. Some soaks into the ground and becomes groundwater, which can stay underground for thousands of years. Then the cycle continues.
P: Remember, the total amount of water on Earth stays roughly the same. It just keeps changing form and location.`,
    questions: [
      { q: "What is the lecture mainly about?", o: ["Ocean currents", "The water cycle", "Weather forecasting", "Groundwater pollution"], a: 1, e: "Siklus air." },
      { q: "What is transpiration?", o: ["Rain falling on plants", "Plants releasing water vapor through their leaves", "Water flowing into rivers", "Clouds forming"], a: 1, e: "Pelepasan uap air oleh daun." },
      { q: "Why does water vapor condense as air rises?", o: ["The air becomes warmer", "Cooler air holds less water vapor", "The wind gets stronger", "Plants absorb it"], a: 1, e: "Udara dingin menampung lebih sedikit uap air." },
      { q: "What does the professor say about the total amount of water on Earth?", o: ["It is decreasing", "It stays roughly the same", "It is increasing", "It is unknown"], a: 1, e: "Kurang lebih tetap." }
    ]
  },
  {
    id: "c06",
    part: "C",
    title: "Animal Camouflage",
    script: `R: Many animals survive by not being seen. Today let's look at camouflage\u2014the ways animals blend into their surroundings.
R: The simplest form is background matching. A polar bear's white fur matches the snow, and many desert lizards are the color of sand.
R: Some animals can change color. The chameleon is famous for this, but the real experts are octopuses and cuttlefish. They have special skin cells that let them change color and pattern in less than a second.
R: Another strategy is disruptive coloration. Zebras are a classic example. Their bold stripes may make it harder for predators to pick out a single animal from a moving herd.
R: Finally, some animals use mimicry\u2014they look like something else. Stick insects look like twigs, and some harmless butterflies have the same colors as poisonous species, so predators avoid them.
R: So camouflage isn't just one trick. It's a whole set of strategies shaped by evolution.`,
    questions: [
      { q: "What is the main topic of the lecture?", o: ["Animal diets", "Strategies animals use to avoid being seen", "The life of chameleons", "Desert ecosystems"], a: 1, e: "Strategi kamuflase." },
      { q: "According to the professor, which animals are the best at changing color?", o: ["Chameleons", "Octopuses and cuttlefish", "Polar bears", "Zebras"], a: 1, e: "Gurita dan sotong." },
      { q: "Why does the professor mention zebras?", o: ["As an example of disruptive coloration", "As an example of mimicry", "To describe background matching", "To discuss poisonous animals"], a: 0, e: "Contoh disruptive coloration." },
      { q: "Why do predators avoid some harmless butterflies?", o: ["They taste bad", "They look like poisonous species", "They are too fast", "They are invisible"], a: 1, e: "Meniru spesies beracun." }
    ]
  },
  {
    id: "c07",
    part: "C",
    title: "The Origins of Money",
    script: `P: Why do we accept small pieces of paper or numbers on a screen in exchange for food and clothing? To answer that, let's look at the history of money.
P: Before money, people used barter\u2014trading goods directly. But barter has a problem economists call the "double coincidence of wants." If I have fish and want shoes, I need to find someone who has shoes and wants fish.
P: To solve this, societies began using commodity money\u2014objects with their own value, such as salt, shells, cattle, or metals. Metals were especially useful because they were durable and could be divided.
P: Eventually, governments began producing standardized coins, which guaranteed a certain weight and purity. Later, paper money appeared, first as receipts for metal stored somewhere else.
P: Today, most money is what we call fiat money. It isn't backed by gold or silver. It has value because governments declare it legal tender and because people trust that others will accept it.`,
    questions: [
      { q: "What problem of barter does the professor describe?", o: ["Goods spoil quickly", "Both people must want what the other has", "Barter is illegal", "Barter requires coins"], a: 1, e: "Double coincidence of wants." },
      { q: "Why were metals useful as commodity money?", o: ["They were rare and invisible", "They were durable and divisible", "They were light as paper", "They grew on trees"], a: 1, e: "Tahan lama dan bisa dibagi." },
      { q: "According to the professor, early paper money was", o: ["a receipt for stored metal", "printed by merchants for fun", "made of gold", "used only by kings"], a: 0, e: "Tanda terima logam yang disimpan." },
      { q: "Why does fiat money have value?", o: ["It is backed by gold", "Governments declare it legal and people trust it", "It is made of valuable paper", "It can be eaten"], a: 1, e: "Ditetapkan pemerintah dan dipercaya." }
    ]
  },
  {
    id: "c08",
    part: "C",
    title: "Sleep in Animals",
    script: `R: All animals that have been carefully studied appear to sleep in some form, but they do it in very different ways.
R: Some mammals sleep a lot. Bats and opossums can sleep up to twenty hours a day. Large grazing animals like giraffes and elephants sleep only two to four hours, probably because they need so much time to eat and must stay alert for predators.
R: Dolphins have an unusual solution. They practice what's called unihemispheric sleep\u2014one half of the brain sleeps while the other half stays awake. This allows them to keep swimming and come to the surface to breathe.
R: Some birds do the same thing. A duck at the edge of a group may sleep with one eye open, the one facing outward, watching for danger.
R: Why sleep is so universal is still debated. Leading theories suggest that sleep helps save energy, repair the body, and strengthen memories. Most likely, it serves several functions at once.`,
    questions: [
      { q: "Why do giraffes and elephants sleep so little?", o: ["They are always cold", "They need time to eat and must watch for predators", "They sleep underwater", "They are nocturnal"], a: 1, e: "Butuh waktu makan dan waspada predator." },
      { q: "What is unihemispheric sleep?", o: ["Sleeping only in winter", "One half of the brain sleeps while the other stays awake", "Sleeping upside down", "Sleeping in groups"], a: 1, e: "Separuh otak tidur." },
      { q: "Why does the professor mention a duck at the edge of a group?", o: ["To give an example of a bird sleeping with one eye open", "To show that ducks never sleep", "To describe migration", "To compare ducks and bats"], a: 0, e: "Tidur dengan satu mata terbuka." },
      { q: "What does the professor conclude about the purpose of sleep?", o: ["It has only one function", "It probably serves several functions", "It is unnecessary", "It is fully understood"], a: 1, e: "Kemungkinan beberapa fungsi sekaligus." }
    ]
  },
  {
    id: "v04",
    part: "conv",
    title: "Printing Problem",
    script: `M: Excuse me, I'm trying to print my essay, but the printer says my account balance is zero.
W: Each student gets a printing allowance of 200 pages per semester. It looks like you've used it all.
M: Already? I printed a lot of articles for my research.
W: You can add money to your account at the kiosk by the entrance. It's five cents a page.
M: Can I pay with my student card?
W: Yes, the kiosk accepts student cards and credit cards. Once you add money, the printer will work right away.
M: Thanks. Is there any way to print for free?
W: The library prints two pages free per day for short documents, but your essay is probably longer than that.`,
    questions: [
      { q: "Why can't the man print his essay?", o: ["The printer is broken", "He has used his printing allowance", "He forgot his file", "The library is closed"], a: 1, e: "Kuota cetak habis." },
      { q: "How much does printing cost after the allowance?", o: ["Two cents a page", "Five cents a page", "Ten cents a page", "It is free"], a: 1, e: "Lima sen per halaman." },
      { q: "What does the woman imply about the free library printing?", o: ["It is enough for his essay", "It probably won't cover his essay", "It is only for staff", "It costs extra"], a: 1, e: "Esainya lebih panjang dari 2 halaman." }
    ]
  },
  {
    id: "v05",
    part: "conv",
    title: "Joining a Research Project",
    script: `W: Professor Hall, I saw your notice about needing a research assistant.
P: Yes, we're studying bird populations around the lake. Are you interested?
W: Very. I'm a biology major, and I've taken an ornithology course.
P: That helps. The work involves counting birds early in the morning, usually starting at six, three days a week.
W: That's early, but I'm a morning person.
P: Good. You'd also enter the data into a spreadsheet. The position pays twelve dollars an hour and lasts through the spring semester.
W: Would I be able to use the data for my senior thesis?
P: Possibly, if you design your own research question. Let's discuss that once you've started.`,
    questions: [
      { q: "What is the research project about?", o: ["Fish in the lake", "Bird populations around the lake", "Water quality", "Plant growth"], a: 1, e: "Populasi burung." },
      { q: "Why does the woman mention her ornithology course?", o: ["To show she is qualified", "To complain about it", "To ask for credit", "To explain her schedule"], a: 0, e: "Menunjukkan kualifikasi." },
      { q: "What does the professor say about using the data for her thesis?", o: ["It is not allowed", "It may be possible if she designs her own question", "She must pay extra", "Only graduate students can"], a: 1, e: "Mungkin, jika punya pertanyaan riset sendiri." }
    ]
  },
  {
    id: "v06",
    part: "conv",
    title: "Housing Application",
    script: `M: Hi, I'd like to apply for on-campus housing for next year.
W: Sure. Applications open on March first and close on March thirty-first.
M: Is housing guaranteed?
W: It's guaranteed for first- and second-year students. You're a second-year student, so you're fine.
M: Can I choose my roommate?
W: Yes. Both of you just need to list each other's names on your applications.
M: And what about single rooms?
W: Singles are limited, so they go to students with the earliest applications. I'd apply on the first day if you want one.`,
    questions: [
      { q: "When do housing applications close?", o: ["March 1", "March 31", "April 1", "In the fall"], a: 1, e: "31 Maret." },
      { q: "How can the man live with a specific roommate?", o: ["Both must list each other's names", "Pay an extra fee", "Ask the dean", "Apply in person together"], a: 0, e: "Saling mencantumkan nama." },
      { q: "What does the woman advise if he wants a single room?", o: ["Apply on the first day", "Wait until summer", "Write a letter", "Live off campus"], a: 0, e: "Daftar di hari pertama." }
    ]
  },
  {
    id: "n05",
    part: "ann",
    title: "Fire Drill",
    script: `N: Attention, all residents. A fire drill will take place in Maple Hall tomorrow at 10 a.m. When the alarm sounds, please leave the building immediately using the nearest stairway. Do not use the elevators. Gather in the parking lot across from the main entrance, where resident advisors will check attendance. The drill should last about fifteen minutes. Thank you for your cooperation.`,
    questions: [
      { q: "Where should residents gather during the drill?", o: ["In the lobby", "In the parking lot across from the main entrance", "On the roof", "In the cafeteria"], a: 1, e: "Tempat parkir seberang pintu utama." },
      { q: "What are residents told NOT to do?", o: ["Use the stairs", "Use the elevators", "Talk to advisors", "Leave the building"], a: 1, e: "Jangan pakai lift." }
    ]
  },
  {
    id: "n06",
    part: "ann",
    title: "Study Abroad Fair",
    script: `N: Good afternoon. The Office of International Programs is holding a Study Abroad Fair next Wednesday from noon to four in the student center ballroom. Representatives from more than thirty partner universities will be there to answer questions. Students who attend will be entered into a drawing for a five-hundred-dollar travel scholarship. Please bring your student ID to register at the entrance.`,
    questions: [
      { q: "What will students who attend have a chance to win?", o: ["A free laptop", "A travel scholarship", "Free tuition", "A trip to the fair"], a: 1, e: "Beasiswa perjalanan $500." },
      { q: "What should students bring?", o: ["A passport", "Their student ID", "A r\xE9sum\xE9", "A letter of recommendation"], a: 1, e: "Kartu mahasiswa." }
    ]
  },
  {
    id: "n07",
    part: "ann",
    title: "Library Hours During Finals",
    script: `R: Before you leave, a quick note about finals week. The main library will be open twenty-four hours a day starting next Monday. However, the quiet floor on level three will be reserved for silent study only\u2014no group work and no phone calls. If you want to study in groups, you can book a study room online up to three days in advance. Rooms fill up quickly, so plan ahead.`,
    questions: [
      { q: "What change will take place during finals week?", o: ["The library will close early", "The library will be open 24 hours", "Group rooms will be removed", "Phones will be banned everywhere"], a: 1, e: "Buka 24 jam." },
      { q: "How can students reserve a group study room?", o: ["At the front desk only", "Online up to three days in advance", "By email to the professor", "They cannot reserve rooms"], a: 1, e: "Online hingga tiga hari sebelumnya." }
    ]
  },
  {
    id: "n08",
    part: "ann",
    title: "Lost Wallet",
    script: `N: This is an announcement from campus security. A brown leather wallet was found this morning in the science building near the vending machines. If you believe the wallet is yours, please come to the security office next to the main gate. You will be asked to describe the contents and show identification. The office is open until 8 p.m. today.`,
    questions: [
      { q: "Where was the wallet found?", o: ["In the library", "Near the vending machines in the science building", "At the main gate", "In the cafeteria"], a: 1, e: "Dekat mesin penjual otomatis di gedung sains." },
      { q: "What must the owner do to get the wallet back?", o: ["Pay a fee", "Describe the contents and show ID", "Fill out a long form", "Wait until tomorrow"], a: 1, e: "Menjelaskan isi dan menunjukkan identitas." }
    ]
  }
];
var LCR2 = [
  ["l41", "M: Do you know if the library has printers?", ["Yes, there are some on the first floor.", "I printed my essay yesterday.", "The library is quiet.", "Printers are expensive."], 0, "Menjawab keberadaan printer."],
  ["l42", "W: Why don't we take a break?", ["Good idea. I'm exhausted.", "I broke my pen.", "The break room is closed.", "We took a taxi."], 0, "Menerima ajakan istirahat."],
  ["l43", "M: How often do you go to the gym?", ["About three times a week.", "It's near the dorm.", "I went yesterday.", "The gym is big."], 0, "How often \u2192 frekuensi."],
  ["l44", "W: Could you help me carry these books?", ["Sure, where are you taking them?", "I like reading books.", "Books are heavy.", "I carried them yesterday."], 0, "Menyanggupi."],
  ["l45", "M: Have you finished the reading assignment?", ["Almost. I have one chapter left.", "Reading is fun.", "The assignment is long.", "I finished college."], 0, "Status penyelesaian."],
  ["l46", "W: Who's teaching the history course next term?", ["Professor Adams, I think.", "History is interesting.", "Next term starts in May.", "In room 101."], 0, "Who \u2192 orang."],
  ["l47", "M: Is it okay if I sit here?", ["Of course. Go ahead.", "It's a nice chair.", "I sat there yesterday.", "Here is the book."], 0, "Mengizinkan."],
  ["l48", "W: What's the weather supposed to be like tomorrow?", ["Sunny, with a high of 30 degrees.", "I like sunny days.", "Tomorrow is Sunday.", "The weather was bad."], 0, "Prakiraan cuaca."],
  ["l49", "M: I think I left my phone in your car.", ["Let me check. I'll call you if I find it.", "My car is blue.", "I called you yesterday.", "Phones are useful."], 0, "Menawarkan untuk mengecek."],
  ["l50", "W: Are you coming to the seminar this afternoon?", ["I'll try, but I have a meeting at three.", "The seminar was good.", "Seminars are long.", "This afternoon is sunny."], 0, "Jawaban tidak pasti dengan alasan."],
  ["l51", "M: How did you get to campus so early?", ["My roommate gave me a ride.", "Campus is big.", "I'll be early tomorrow.", "Early is better."], 0, "How \u2192 cara."],
  ["l52", "W: Which bus goes to the airport?", ["Number fifteen, from the main gate.", "The airport is busy.", "I flew last week.", "Buses are cheap."], 0, "Which \u2192 menunjuk."],
  ["l53", "M: I can't decide what to order.", ["The pasta here is excellent.", "I ordered yesterday.", "Decisions are hard.", "The menu is red."], 0, "Memberi saran."],
  ["l54", "W: Why was the class canceled?", ["The professor is at a conference.", "The class is in room 5.", "I like the class.", "It was canceled yesterday."], 0, "Why \u2192 alasan."],
  ["l55", "M: Would you like some coffee?", ["No, thanks. I've had two cups already.", "Coffee is from Brazil.", "I liked coffee yesterday.", "The coffee shop is closed."], 0, "Menolak dengan sopan."],
  ["l56", "W: When does the bookstore open?", ["At eight on weekdays.", "It sells textbooks.", "I opened the book.", "Near the library."], 0, "When \u2192 waktu."],
  ["l57", "M: Didn't you hear the announcement?", ["No, what did they say?", "I announced it.", "Announcements are loud.", "I hear music."], 0, "Belum dengar, bertanya balik."],
  ["l58", "W: I've lost my student ID card.", ["You can get a replacement at the registrar's office.", "IDs are small.", "I found my keys.", "Cards are plastic."], 0, "Memberi solusi."],
  ["l59", "M: How long does it take to walk to the station?", ["About ten minutes.", "The station is old.", "I walked yesterday.", "Trains are fast."], 0, "Durasi."],
  ["l60", "W: Do you mind if I open the window?", ["Not at all. It's warm in here.", "Windows are glass.", "I opened it last week.", "Yes, it's a window."], 0, "Not at all = silakan."],
  ["l61", "M: Who left these papers on the desk?", ["I think they're Maria's.", "Papers are white.", "On the desk.", "Yesterday afternoon."], 0, "Who \u2192 orang."],
  ["l62", "W: Where did you buy that jacket?", ["At the mall downtown.", "It's warm.", "I bought it last year.", "Jackets are useful."], 0, "Where \u2192 tempat."],
  ["l63", "M: Can you recommend a good dentist?", ["Dr. Lee on Pine Street is very good.", "Teeth are important.", "I went to the dentist.", "Dentists are busy."], 0, "Memberi rekomendasi."],
  ["l64", "W: I'm thinking about dropping my chemistry class.", ["Why? Is it too difficult?", "Chemistry is a science.", "I dropped my phone.", "The class is at nine."], 0, "Menanyakan alasan."],
  ["l65", "M: Are the lab results ready?", ["Not yet. Check back tomorrow.", "The lab is clean.", "Results are numbers.", "I'm ready."], 0, "Status hasil."],
  ["l66", "W: Shall we meet at the caf\xE9 or the library?", ["The caf\xE9 is closer to my class.", "Both are buildings.", "I met him there.", "Yes, we shall."], 0, "Memilih salah satu."],
  ["l67", "M: My laptop battery is almost dead.", ["There's an outlet behind that table.", "Batteries are small.", "My laptop is new.", "Dead batteries are bad."], 0, "Solusi praktis."],
  ["l68", "W: How was your trip to Bali?", ["Wonderful, but too short.", "Bali is an island.", "I'm going next month.", "By plane."], 0, "Pendapat tentang perjalanan."],
  ["l69", "M: Do we have to submit the assignment online?", ["Yes, through the course website.", "Assignments are long.", "I submitted it.", "Online is fast."], 0, "Konfirmasi cara pengumpulan."],
  ["l70", "W: You look worried. Is everything okay?", ["I have three exams this week.", "I look fine.", "Everything is a word.", "Okay is good."], 0, "Menjelaskan penyebab khawatir."],
  ["l71", "M: What time is your flight?", ["It leaves at 6:40 in the morning.", "I'm flying to Medan.", "The flight is long.", "At the airport."], 0, "Waktu penerbangan."],
  ["l72", "W: Has anyone seen my umbrella?", ["I think it's by the door.", "Umbrellas are useful.", "It's raining.", "I have one too."], 0, "Lokasi payung."],
  ["l73", "M: I got an A on my final paper!", ["Congratulations! You worked so hard.", "Papers are white.", "Finals are hard.", "A is a letter."], 0, "Memberi selamat."],
  ["l74", "W: Could you lower your voice a little?", ["Sorry, I didn't realize I was so loud.", "My voice is deep.", "Lower is down.", "I can sing."], 0, "Meminta maaf dan menyesuaikan."],
  ["l75", "M: Is there a pharmacy near here?", ["There's one across from the bank.", "I need medicine.", "Pharmacies sell drugs.", "Near is close."], 0, "Lokasi."],
  ["l76", "W: Why did you choose to study engineering?", ["I've always loved building things.", "Engineering is a major.", "I study at night.", "It's in the engineering building."], 0, "Alasan memilih."],
  ["l77", "M: How much does the textbook cost?", ["About eighty dollars new.", "It's a good textbook.", "I bought two.", "At the bookstore."], 0, "How much \u2192 harga."],
  ["l78", "W: The elevator is out of order again.", ["Then we'll have to take the stairs.", "Elevators go up.", "Order is important.", "Again and again."], 0, "Solusi alternatif."],
  ["l79", "M: Didn't Sarah say she'd join us?", ["She texted that she's running late.", "Sarah is tall.", "She said hello.", "Join the club."], 0, "Memberi info terbaru."],
  ["l80", "W: Do you want to split a pizza?", ["Sure, half pepperoni and half cheese?", "Pizza is Italian.", "I split my notes.", "I ate yesterday."], 0, "Menerima ajakan berbagi."]
];

// src/content/tenses.js
var TENSES = [
  {
    id: "pres-simple",
    name: "Simple Present",
    idName: "Kebiasaan & fakta umum",
    time: "pres",
    aspect: "simple",
    shape: "repeat",
    formula: { pos: "S + V1 (+s/es untuk he/she/it)", neg: "S + do/does + not + V1", q: "Do/Does + S + V1?", nominal: "S + am/is/are + kata sifat/benda" },
    uses: ["Kebiasaan atau rutinitas", "Fakta umum dan kebenaran ilmiah", "Jadwal tetap (kereta, kuliah)", "Perasaan, pendapat, dan kepemilikan (know, like, own)"],
    signals: ["always", "usually", "often", "sometimes", "rarely", "never", "every day", "on Mondays", "once a week"],
    examples: [["Water boils at 100 degrees Celsius.", "Air mendidih pada 100 derajat Celsius."], ["She usually studies in the library.", "Dia biasanya belajar di perpustakaan."], ["The train leaves at 7 a.m.", "Kereta berangkat pukul 7 pagi."], ["I don't drink coffee at night.", "Saya tidak minum kopi di malam hari."], ["Does he speak Japanese?", "Apakah dia berbicara bahasa Jepang?"], ["Bees produce honey.", "Lebah menghasilkan madu."]],
    mistakes: [["He go to campus by bus.", "He goes to campus by bus.", "Subjek he/she/it \u2192 V1 + s/es."], ["She doesn't likes tea.", "She doesn't like tea.", "Setelah does/doesn't kembali ke V1."]],
    tip: "Ingat aturan -s: he/she/it + V1-s. Setelah do/does, kata kerja selalu V1 tanpa -s."
  },
  {
    id: "pres-cont",
    name: "Present Continuous",
    idName: "Sedang berlangsung sekarang",
    time: "pres",
    aspect: "cont",
    shape: "ongoing",
    formula: { pos: "S + am/is/are + V-ing", neg: "S + am/is/are + not + V-ing", q: "Am/Is/Are + S + V-ing?" },
    uses: ["Kegiatan yang sedang terjadi saat bicara", "Kegiatan sementara di masa kini", "Rencana pasti di masa dekat", "Perubahan yang sedang berlangsung (getting, becoming)"],
    signals: ["now", "right now", "at the moment", "currently", "Look!", "Listen!", "this week", "these days"],
    examples: [["Look! It is raining.", "Lihat! Sedang hujan."], ["I am writing my thesis this semester.", "Saya sedang menulis skripsi semester ini."], ["They are meeting the dean tomorrow.", "Mereka akan bertemu dekan besok (sudah direncanakan)."], ["The climate is getting warmer.", "Iklim semakin hangat."], ["She isn't listening to the lecture.", "Dia tidak sedang mendengarkan kuliah."], ["What are you reading?", "Apa yang sedang kamu baca?"]],
    mistakes: [["I am knowing the answer.", "I know the answer.", "Stative verb (know, believe, own) jarang dipakai dalam bentuk -ing."], ["She studying now.", "She is studying now.", "Jangan lupa to be (am/is/are)."]],
    tip: "Stative verbs seperti know, like, want, belong, seem biasanya tidak memakai -ing."
  },
  {
    id: "pres-perf",
    name: "Present Perfect",
    idName: "Sudah terjadi, masih berhubungan dengan sekarang",
    time: "pres",
    aspect: "perf",
    shape: "until",
    formula: { pos: "S + have/has + V3", neg: "S + have/has + not + V3", q: "Have/Has + S + V3?" },
    uses: ["Pengalaman tanpa waktu spesifik (ever, never)", "Kejadian yang baru saja selesai (just, already, yet)", "Keadaan yang dimulai di masa lalu dan masih berlanjut (for, since)", "Hasil yang terasa sekarang"],
    signals: ["already", "just", "yet", "ever", "never", "for two years", "since 2020", "so far", "recently", "up to now"],
    examples: [["I have visited Bali three times.", "Saya sudah tiga kali mengunjungi Bali."], ["She has just finished her report.", "Dia baru saja menyelesaikan laporannya."], ["We have lived here since 2018.", "Kami tinggal di sini sejak 2018."], ["Have you ever seen a volcano erupt?", "Pernahkah kamu melihat gunung meletus?"], ["They haven't decided yet.", "Mereka belum memutuskan."], ["The population has doubled in twenty years.", "Populasi berlipat dua dalam dua puluh tahun."]],
    mistakes: [["I have seen him yesterday.", "I saw him yesterday.", "Waktu lampau spesifik (yesterday, in 2010) \u2192 Simple Past."], ["She has went home.", "She has gone home.", "have/has + V3 (gone), bukan V2."]],
    tip: "for + durasi, since + titik awal. Jangan gabungkan Present Perfect dengan yesterday, ago, last year."
  },
  {
    id: "pres-perf-cont",
    name: "Present Perfect Continuous",
    idName: "Sudah sedang berlangsung sampai sekarang",
    time: "pres",
    aspect: "perf-cont",
    shape: "until-ongoing",
    formula: { pos: "S + have/has + been + V-ing", neg: "S + have/has + not + been + V-ing", q: "Have/Has + S + been + V-ing?" },
    uses: ["Kegiatan yang dimulai di masa lalu dan masih berlangsung, menekankan durasi", "Kegiatan yang baru berhenti dan hasilnya masih terlihat"],
    signals: ["for three hours", "since this morning", "all day", "how long", "lately", "recently"],
    examples: [["I have been studying for three hours.", "Saya sudah belajar selama tiga jam (dan masih)."], ["It has been raining since morning.", "Hujan sudah turun sejak pagi."], ["How long have you been waiting?", "Sudah berapa lama kamu menunggu?"], ["She has been working on the project all week.", "Dia mengerjakan proyek itu sepanjang minggu."], ["Your eyes are red. Have you been crying?", "Matamu merah. Apakah kamu habis menangis?"], ["They haven't been sleeping well lately.", "Akhir-akhir ini mereka kurang tidur nyenyak."]],
    mistakes: [["I have been knowing her for years.", "I have known her for years.", "Stative verb memakai Present Perfect biasa."], ["She has been study all night.", "She has been studying all night.", "Setelah been \u2192 V-ing."]],
    tip: "Pakai bentuk ini untuk menekankan 'sudah berapa lama'. Untuk 'sudah berapa banyak', pakai Present Perfect biasa."
  },
  {
    id: "past-simple",
    name: "Simple Past",
    idName: "Terjadi dan selesai di masa lalu",
    time: "past",
    aspect: "simple",
    shape: "point",
    formula: { pos: "S + V2", neg: "S + did + not + V1", q: "Did + S + V1?", nominal: "S + was/were + kata sifat/benda" },
    uses: ["Kejadian selesai pada waktu tertentu di masa lalu", "Rangkaian kejadian di masa lalu", "Kebiasaan masa lalu (juga dengan used to)"],
    signals: ["yesterday", "last week", "two days ago", "in 1998", "when I was a child", "this morning (sudah lewat)"],
    examples: [["The Wright brothers flew the first airplane in 1903.", "Wright bersaudara menerbangkan pesawat pertama pada 1903."], ["I met my advisor yesterday.", "Saya bertemu pembimbing kemarin."], ["She didn't attend the seminar.", "Dia tidak menghadiri seminar."], ["Did you finish the assignment?", "Apakah kamu sudah menyelesaikan tugas itu?"], ["The ancient Romans built many roads.", "Bangsa Romawi kuno membangun banyak jalan."], ["We were tired after the exam.", "Kami lelah setelah ujian."]],
    mistakes: [["I didn't went to class.", "I didn't go to class.", "Setelah did/didn't \u2192 V1."], ["She buyed a new laptop.", "She bought a new laptop.", "Buy adalah kata kerja tak beraturan (bought)."]],
    tip: "Hafalkan kata kerja tak beraturan (go\u2013went, buy\u2013bought). Gunakan menu Kata Kerja Tak Beraturan untuk drill."
  },
  {
    id: "past-cont",
    name: "Past Continuous",
    idName: "Sedang berlangsung di masa lalu",
    time: "past",
    aspect: "cont",
    shape: "ongoing",
    formula: { pos: "S + was/were + V-ing", neg: "S + was/were + not + V-ing", q: "Was/Were + S + V-ing?" },
    uses: ["Kegiatan yang sedang berlangsung pada waktu tertentu di masa lalu", "Kegiatan yang terpotong kejadian lain (when + Simple Past)", "Dua kegiatan berlangsung bersamaan (while)"],
    signals: ["at 8 p.m. yesterday", "while", "when", "at that time", "all evening"],
    examples: [["I was reading when the power went out.", "Saya sedang membaca ketika listrik padam."], ["At 9 p.m. last night, they were studying.", "Pukul 9 tadi malam, mereka sedang belajar."], ["While she was cooking, he was cleaning.", "Sementara dia memasak, dia (laki-laki) membersihkan."], ["Were you sleeping when I called?", "Apakah kamu sedang tidur ketika saya menelepon?"], ["The students weren't paying attention.", "Para mahasiswa tidak sedang memperhatikan."], ["It was snowing all morning.", "Salju turun sepanjang pagi."]],
    mistakes: [["When I arrived, she cooked dinner.", "When I arrived, she was cooking dinner.", "Kegiatan yang sedang berlangsung saat terpotong \u2192 Past Continuous."], ["They was playing football.", "They were playing football.", "They/we/you \u2192 were."]],
    tip: "Pola klasik: kegiatan panjang (Past Continuous) + kejadian singkat yang memotong (Simple Past)."
  },
  {
    id: "past-perf",
    name: "Past Perfect",
    idName: "Sudah terjadi sebelum kejadian lain di masa lalu",
    time: "past",
    aspect: "perf",
    shape: "before",
    formula: { pos: "S + had + V3", neg: "S + had + not + V3", q: "Had + S + V3?" },
    uses: ["Kejadian yang lebih dulu dari kejadian lampau lain", "Pengandaian tipe 3 (If I had known\u2026)", "Kalimat tidak langsung dari Simple Past/Present Perfect"],
    signals: ["before", "after", "by the time", "already", "when (kejadian kedua)", "until then"],
    examples: [["When we arrived, the movie had already started.", "Ketika kami tiba, film sudah dimulai."], ["She had finished her essay before the deadline.", "Dia sudah menyelesaikan esainya sebelum tenggat."], ["By the time the firefighters came, the house had burned down.", "Saat pemadam datang, rumah itu sudah terbakar habis."], ["Had you ever traveled abroad before 2020?", "Apakah kamu pernah ke luar negeri sebelum 2020?"], ["I hadn't seen snow until I moved to Canada.", "Saya belum pernah melihat salju sampai pindah ke Kanada."], ["He said he had lost his ID card.", "Dia bilang dia telah kehilangan kartu identitasnya."]],
    mistakes: [["By the time I arrived, the class has started.", "By the time I arrived, the class had started.", "Rujukan lampau (arrived) \u2192 had + V3."], ["She had went home.", "She had gone home.", "had + V3."]],
    tip: "Past Perfect = 'masa lalunya masa lalu'. Pikirkan dua kejadian lampau: yang lebih dulu memakai had + V3."
  },
  {
    id: "past-perf-cont",
    name: "Past Perfect Continuous",
    idName: "Sudah sedang berlangsung sebelum kejadian lampau",
    time: "past",
    aspect: "perf-cont",
    shape: "before-ongoing",
    formula: { pos: "S + had + been + V-ing", neg: "S + had + not + been + V-ing", q: "Had + S + been + V-ing?" },
    uses: ["Kegiatan yang berlangsung selama periode tertentu sebelum kejadian lampau lain", "Menjelaskan penyebab keadaan di masa lalu"],
    signals: ["for two hours (before\u2026)", "since (sebelum kejadian lampau)", "how long", "before", "when"],
    examples: [["She had been waiting for an hour when the bus finally came.", "Dia sudah menunggu sejam ketika bus akhirnya datang."], ["They were tired because they had been hiking all day.", "Mereka lelah karena sudah mendaki seharian."], ["I had been studying English for five years before I took the TOEFL.", "Saya sudah belajar bahasa Inggris lima tahun sebelum mengambil TOEFL."], ["How long had you been living there?", "Sudah berapa lama kamu tinggal di sana (waktu itu)?"], ["The ground was wet; it had been raining.", "Tanahnya basah; tadi hujan."], ["He hadn't been sleeping well before the exam.", "Dia kurang tidur sebelum ujian."]],
    mistakes: [["She had been wait for an hour.", "She had been waiting for an hour.", "had been + V-ing."], ["I had been knowing him for years.", "I had known him for years.", "Stative verb \u2192 Past Perfect biasa."]],
    tip: "Versi 'lampau' dari Present Perfect Continuous: menekankan durasi sebelum titik di masa lalu."
  },
  {
    id: "fut-simple",
    name: "Simple Future",
    idName: "Akan terjadi",
    time: "fut",
    aspect: "simple",
    shape: "point",
    formula: { pos: "S + will + V1", neg: "S + will + not (won't) + V1", q: "Will + S + V1?", nominal: "S + will + be + kata sifat/benda" },
    uses: ["Prediksi", "Keputusan spontan saat bicara", "Janji, tawaran, ancaman", "Rencana tanpa persiapan (be going to untuk rencana/bukti)"],
    signals: ["tomorrow", "next week", "in 2030", "soon", "later", "I think", "probably", "tonight"],
    examples: [["I think it will rain tomorrow.", "Saya rasa besok akan hujan."], ["I'll help you with your bags.", "Saya akan membantu membawa tasmu."], ["The results will be announced next week.", "Hasilnya akan diumumkan minggu depan."], ["Will you join the study group?", "Apakah kamu akan ikut kelompok belajar?"], ["She won't be late, I promise.", "Dia tidak akan terlambat, saya janji."], ["Scientists predict that sea levels will rise.", "Ilmuwan memprediksi permukaan laut akan naik."]],
    mistakes: [["I will to call you.", "I will call you.", "Setelah will \u2192 V1 tanpa to."], ["If it will rain, we will stay home.", "If it rains, we will stay home.", "Klausa if/when untuk masa depan memakai Simple Present."]],
    tip: "Di klausa if, when, before, after, as soon as yang merujuk masa depan, pakai Simple Present, bukan will."
  },
  {
    id: "fut-cont",
    name: "Future Continuous",
    idName: "Akan sedang berlangsung",
    time: "fut",
    aspect: "cont",
    shape: "ongoing",
    formula: { pos: "S + will + be + V-ing", neg: "S + will not + be + V-ing", q: "Will + S + be + V-ing?" },
    uses: ["Kegiatan yang akan sedang berlangsung pada waktu tertentu di masa depan", "Bertanya rencana dengan sopan"],
    signals: ["at this time tomorrow", "at 10 a.m. next Monday", "this time next year", "when you arrive"],
    examples: [["At this time tomorrow, I will be taking the exam.", "Besok jam segini, saya sedang mengikuti ujian."], ["Don't call at 8; we will be having dinner.", "Jangan menelepon jam 8; kami sedang makan malam."], ["This time next year, she will be studying in Australia.", "Tahun depan saat ini, dia sedang kuliah di Australia."], ["Will you be using the lab this afternoon?", "Apakah kamu akan memakai lab sore ini?"], ["They won't be working on Sunday.", "Mereka tidak akan sedang bekerja hari Minggu."], ["When you land, I will be waiting at the gate.", "Saat kamu mendarat, saya sudah menunggu di gerbang."]],
    mistakes: [["At 9 tomorrow I will studying.", "At 9 tomorrow I will be studying.", "will + be + V-ing."], ["When you will arrive, I will be waiting.", "When you arrive, I will be waiting.", "Klausa when \u2192 Simple Present."]],
    tip: "Bayangkan dirimu di titik masa depan sambil melihat kegiatan yang sedang berjalan."
  },
  {
    id: "fut-perf",
    name: "Future Perfect",
    idName: "Akan sudah selesai",
    time: "fut",
    aspect: "perf",
    shape: "before",
    formula: { pos: "S + will + have + V3", neg: "S + will not + have + V3", q: "Will + S + have + V3?" },
    uses: ["Kegiatan yang akan sudah selesai sebelum waktu tertentu di masa depan"],
    signals: ["by tomorrow", "by the end of the month", "by 2030", "by the time", "before"],
    examples: [["By next June, I will have graduated.", "Juni depan, saya sudah lulus."], ["She will have finished the report by Friday.", "Dia sudah menyelesaikan laporan pada hari Jumat."], ["By the time you arrive, we will have eaten.", "Saat kamu tiba, kami sudah makan."], ["Will they have completed the bridge by 2028?", "Apakah jembatan itu sudah selesai pada 2028?"], ["I won't have read the whole book by Monday.", "Saya belum akan selesai membaca seluruh buku pada Senin."], ["By the end of this course, you will have learned 500 words.", "Pada akhir kursus ini, kamu sudah mempelajari 500 kata."]],
    mistakes: [["By 2030, they will finish the project.", "By 2030, they will have finished the project.", "by + waktu masa depan \u2192 will have + V3."], ["She will have went.", "She will have gone.", "will have + V3."]],
    tip: "Kata kunci 'by' + waktu masa depan hampir selalu menandakan Future Perfect."
  },
  {
    id: "fut-perf-cont",
    name: "Future Perfect Continuous",
    idName: "Akan sudah sedang berlangsung selama\u2026",
    time: "fut",
    aspect: "perf-cont",
    shape: "before-ongoing",
    formula: { pos: "S + will + have + been + V-ing", neg: "S + will not + have + been + V-ing", q: "Will + S + have + been + V-ing?" },
    uses: ["Menekankan durasi kegiatan sampai titik tertentu di masa depan"],
    signals: ["for ten years (by\u2026)", "by next month", "by the time", "how long"],
    examples: [["By December, I will have been working here for five years.", "Pada Desember, saya sudah bekerja di sini lima tahun."], ["By the time she graduates, she will have been studying for six years.", "Saat dia lulus, dia sudah kuliah selama enam tahun."], ["In an hour, we will have been driving for ten hours.", "Sejam lagi, kami sudah menyetir sepuluh jam."], ["How long will you have been learning English by then?", "Saat itu, sudah berapa lama kamu belajar bahasa Inggris?"], ["Next year they will have been living in Jakarta for a decade.", "Tahun depan mereka sudah tinggal di Jakarta sepuluh tahun."], ["By noon, the team will have been testing the system for six hours.", "Pada siang hari, tim sudah menguji sistem selama enam jam."]],
    mistakes: [["By May I will have been work here for a year.", "By May I will have been working here for a year.", "will have been + V-ing."], ["She will has been studying.", "She will have been studying.", "Setelah will selalu have."]],
    tip: "Jarang dipakai sehari-hari, tetapi muncul di soal grammar: will + have + been + V-ing."
  },
  {
    id: "pf-simple",
    name: "Past Future",
    idName: "Akan (dilihat dari masa lalu)",
    time: "pf",
    aspect: "simple",
    shape: "point",
    formula: { pos: "S + would + V1", neg: "S + would + not + V1", q: "Would + S + V1?" },
    uses: ["Masa depan dilihat dari sudut pandang masa lalu (kalimat tidak langsung)", "Pengandaian tipe 2 (If I had\u2026, I would\u2026)", "Kebiasaan di masa lalu", "Permintaan sopan"],
    signals: ["said that", "thought that", "the next day", "if (tipe 2)", "promised"],
    examples: [["She said she would call me later.", "Dia bilang dia akan meneleponku nanti."], ["I knew the exam would be difficult.", "Saya tahu ujiannya akan sulit."], ["If I had more time, I would learn Korean.", "Kalau saya punya lebih banyak waktu, saya akan belajar bahasa Korea."], ["When I was a child, my father would read to me every night.", "Waktu kecil, ayah selalu membacakan cerita setiap malam."], ["He promised he wouldn't be late.", "Dia berjanji tidak akan terlambat."], ["Would you open the window, please?", "Bisakah kamu membuka jendela?"]],
    mistakes: [["She said she will come.", "She said she would come.", "Kalimat tidak langsung lampau \u2192 would."], ["If I had a car, I will drive to campus.", "If I had a car, I would drive to campus.", "Pengandaian tipe 2 \u2192 would + V1."]],
    tip: "Would adalah bentuk lampau dari will. Pakai setelah said/thought/knew dan di pengandaian tipe 2."
  },
  {
    id: "pf-cont",
    name: "Past Future Continuous",
    idName: "Akan sedang (dilihat dari masa lalu)",
    time: "pf",
    aspect: "cont",
    shape: "ongoing",
    formula: { pos: "S + would + be + V-ing", neg: "S + would + not + be + V-ing", q: "Would + S + be + V-ing?" },
    uses: ["Kegiatan yang akan sedang berlangsung, dilihat dari masa lalu", "Pengandaian tentang kegiatan yang sedang berlangsung"],
    signals: ["said that \u2026 at that time", "if (tipe 2)", "would be + -ing"],
    examples: [["He said he would be working late that night.", "Dia bilang dia akan bekerja lembur malam itu."], ["I knew they would be waiting for us at the station.", "Saya tahu mereka akan menunggu kami di stasiun."], ["If I weren't sick, I would be playing football now.", "Kalau saya tidak sakit, saya sedang bermain sepak bola sekarang."], ["She told me she would be traveling in July.", "Dia bilang dia akan sedang bepergian pada Juli."], ["We thought the team would be practicing all afternoon.", "Kami kira tim akan berlatih sepanjang sore."], ["They said they wouldn't be using the car.", "Mereka bilang mereka tidak akan memakai mobil."]],
    mistakes: [["She said she would being busy.", "She said she would be busy.", "would + be."], ["He said he will be working.", "He said he would be working.", "Setelah said \u2192 would."]],
    tip: "Pasangan lampau dari Future Continuous; sering muncul dalam kalimat tidak langsung."
  },
  {
    id: "pf-perf",
    name: "Past Future Perfect",
    idName: "Akan sudah (dilihat dari masa lalu) / pengandaian lampau",
    time: "pf",
    aspect: "perf",
    shape: "before",
    formula: { pos: "S + would + have + V3", neg: "S + would + not + have + V3", q: "Would + S + have + V3?" },
    uses: ["Pengandaian tipe 3 (If I had\u2026, I would have\u2026)", "Sesuatu yang diperkirakan akan sudah selesai, dilihat dari masa lalu"],
    signals: ["if + had + V3", "would have", "by then (lampau)", "otherwise"],
    examples: [["If I had studied harder, I would have passed the test.", "Seandainya saya belajar lebih giat, saya pasti sudah lulus tes."], ["She would have come, but she was sick.", "Dia pasti sudah datang, tetapi dia sakit."], ["He said he would have finished the work by noon.", "Dia bilang dia sudah akan menyelesaikan pekerjaan sebelum siang."], ["We would have missed the flight without your help.", "Tanpa bantuanmu, kami pasti ketinggalan pesawat."], ["Would you have accepted the offer?", "Apakah kamu akan menerima tawaran itu (seandainya)?"], ["They wouldn't have known the answer anyway.", "Mereka toh tidak akan tahu jawabannya."]],
    mistakes: [["If I had known, I would told you.", "If I had known, I would have told you.", "would + have + V3."], ["If I would have known, I would have come.", "If I had known, I would have come.", "Klausa if tipe 3 memakai had + V3."]],
    tip: "Paling sering keluar sebagai pengandaian tipe 3: If + had + V3, would have + V3."
  },
  {
    id: "pf-perf-cont",
    name: "Past Future Perfect Continuous",
    idName: "Akan sudah sedang (dilihat dari masa lalu)",
    time: "pf",
    aspect: "perf-cont",
    shape: "before-ongoing",
    formula: { pos: "S + would + have + been + V-ing", neg: "S + would + not + have + been + V-ing", q: "Would + S + have + been + V-ing?" },
    uses: ["Durasi kegiatan yang diandaikan atau dilihat dari masa lalu", "Pengandaian tipe 3 yang menekankan proses"],
    signals: ["would have been", "if + had + V3", "for \u2026 by then"],
    examples: [["If the bus hadn't broken down, we would have been traveling for only two hours.", "Kalau bus tidak mogok, kami baru dua jam di perjalanan."], ["She said that by June she would have been teaching for ten years.", "Dia bilang pada Juni dia sudah mengajar selama sepuluh tahun."], ["I would have been sleeping if the phone hadn't rung.", "Saya pasti sedang tidur kalau telepon tidak berdering."], ["They would have been working all night without the new machine.", "Tanpa mesin baru, mereka pasti bekerja semalaman."], ["He thought he would have been living abroad by then.", "Dia mengira saat itu dia sudah tinggal di luar negeri."], ["We wouldn't have been waiting so long if you had called.", "Kami tidak akan menunggu selama itu kalau kamu menelepon."]],
    mistakes: [["I would have be sleeping.", "I would have been sleeping.", "would have + been + V-ing."], ["She would has been working.", "She would have been working.", "Setelah would selalu have."]],
    tip: "Bentuk paling panjang: would + have + been + V-ing. Cukup kenali polanya."
  }
];
var TENSE_FILL = [
  // Simple Present
  ["My roommate ___ coffee every morning before class.", "drink", "he", "pres-simple", "every morning \u2192 kebiasaan; subjek tunggal \u2192 drinks."],
  ["Water ___ at 0 degrees Celsius.", "freeze", "it", "pres-simple", "Fakta ilmiah \u2192 Simple Present."],
  ["The library ___ at 10 p.m. on weekdays.", "close", "it", "pres-simple", "Jadwal tetap \u2192 Simple Present."],
  ["Most students ___ the shuttle bus to campus.", "take", "they", "pres-simple", "Kebiasaan umum, subjek jamak \u2192 V1."],
  ["She ___ meat; she is a vegetarian.", "eat", "she", "pres-simple", "Fakta tentang dirinya, negatif \u2192 doesn't eat.", "neg"],
  ["The Earth ___ around the Sun once a year.", "go", "it", "pres-simple", "Fakta \u2192 goes (o \u2192 es)."],
  ["My brother ___ in a hospital in Surabaya.", "work", "he", "pres-simple", "Keadaan permanen \u2192 works."],
  ["Bats ___ insects at night.", "catch", "they", "pres-simple", "Fakta umum, subjek jamak."],
  ["Professor Lim always ___ the lecture with a short quiz.", "start", "he", "pres-simple", "always \u2192 kebiasaan."],
  ["I ___ the answer to that question.", "know", "I", "pres-simple", "Stative verb know \u2192 Simple Present."],
  ["He rarely ___ his homework late.", "submit", "he", "pres-simple", "rarely \u2192 frekuensi; he \u2192 submits."],
  ["This plant ___ a lot of water.", "need", "it", "pres-simple", "need adalah stative verb."],
  // Present Continuous
  ["Be quiet! The baby ___.", "sleep", "it", "pres-cont", "Sedang terjadi saat bicara \u2192 is sleeping."],
  ["Right now, the students ___ a group project.", "discuss", "they", "pres-cont", "Right now \u2192 are discussing."],
  ["Look! The volcano ___ smoke.", "release", "it", "pres-cont", "Look! \u2192 sedang terjadi."],
  ["I ___ at my aunt's house this month until I find an apartment.", "stay", "I", "pres-cont", "Situasi sementara \u2192 am staying."],
  ["Global temperatures ___ every decade.", "rise", "they", "pres-cont", "Perubahan yang sedang berlangsung \u2192 are rising."],
  ["She ___ to the lecture; she is texting her friend.", "listen", "she", "pres-cont", "Negatif, sedang terjadi \u2192 isn't listening.", "neg"],
  ["We ___ the dean at 3 p.m. tomorrow; it's all arranged.", "meet", "we", "pres-cont", "Rencana pasti \u2192 are meeting."],
  ["Currently, scientists ___ a new vaccine.", "develop", "they", "pres-cont", "Currently \u2192 are developing."],
  ["Listen! Someone ___ the piano.", "play", "he", "pres-cont", "Listen! \u2192 is playing."],
  ["The city ___ a new subway line these days.", "build", "it", "pres-cont", "these days \u2192 proses berlangsung."],
  // Present Perfect
  ["I ___ that movie three times.", "see", "I", "pres-perf", "Pengalaman (three times) tanpa waktu \u2192 have seen."],
  ["She ___ in Bandung since 2019.", "live", "she", "pres-perf", "since 2019 \u2192 has lived."],
  ["They ___ the experiment yet.", "finish", "they", "pres-perf", "yet (negatif) \u2192 haven't finished.", "neg"],
  ["The professor ___ just ___ our grades.", "post", "he", "pres-perf", "just \u2192 has posted."],
  ["We ___ each other for ten years.", "know", "we", "pres-perf", "for ten years + stative \u2192 have known."],
  ["The number of online students ___ dramatically.", "increase", "it", "pres-perf", "Hasil yang terasa sekarang \u2192 has increased."],
  ["He ___ his wallet, so he can't pay for lunch.", "lose", "he", "pres-perf", "Hasil sekarang \u2192 has lost."],
  ["I ___ already ___ my application.", "submit", "I", "pres-perf", "already \u2192 have submitted."],
  ["Scientists ___ more than 8,000 species of ants so far.", "identify", "they", "pres-perf", "so far \u2192 have identified."],
  ["She ___ never ___ abroad.", "travel", "she", "pres-perf", "never (pengalaman) \u2192 has traveled."],
  ["My parents ___ to Europe twice.", "be", "they", "pres-perf", "Pengalaman \u2192 have been."],
  // Present Perfect Continuous
  ["I ___ for the bus for forty minutes.", "wait", "I", "pres-perf-cont", "Durasi sampai sekarang \u2192 have been waiting."],
  ["It ___ since early this morning.", "rain", "it", "pres-perf-cont", "since + masih berlangsung \u2192 has been raining."],
  ["She ___ on her thesis all week.", "work", "she", "pres-perf-cont", "all week (durasi) \u2192 has been working."],
  ["They ___ English for three years.", "study", "they", "pres-perf-cont", "Durasi \u2192 have been studying."],
  ["Your hands are dirty. ___ you ___ in the garden?", "dig", "you", "pres-perf-cont", "Hasil terlihat \u2192 have been digging (bentuk tanya: Have you been digging)."],
  ["He ___ well lately because of stress.", "sleep", "he", "pres-perf-cont", "lately (negatif) \u2192 hasn't been sleeping.", "neg"],
  ["We ___ about this issue for months.", "talk", "we", "pres-perf-cont", "for months \u2192 have been talking."],
  ["The team ___ the data since Monday.", "analyze", "it", "pres-perf-cont", "since Monday \u2192 has been analyzing."],
  ["My neighbor ___ the drums since noon.", "play", "he", "pres-perf-cont", "since noon \u2192 has been playing."],
  ["I ___ to reach you all day!", "try", "I", "pres-perf-cont", "all day \u2192 have been trying."],
  // Simple Past
  ["Columbus ___ the Atlantic in 1492.", "cross", "he", "past-simple", "in 1492 \u2192 Simple Past."],
  ["I ___ my keys at the cafeteria yesterday.", "leave", "I", "past-simple", "yesterday \u2192 left."],
  ["The museum ___ in 1902.", "open", "it", "past-simple", "in 1902 \u2192 opened."],
  ["She ___ the meeting last Friday.", "attend", "she", "past-simple", "last Friday, negatif \u2192 didn't attend.", "neg"],
  ["We ___ a documentary about whales last night.", "watch", "we", "past-simple", "last night \u2192 watched."],
  ["Shakespeare ___ about 39 plays.", "write", "he", "past-simple", "Tokoh yang sudah wafat \u2192 wrote."],
  ["The ancient Egyptians ___ the pyramids as tombs.", "build", "they", "past-simple", "Masa lampau \u2192 built."],
  ["He ___ a new laptop two weeks ago.", "buy", "he", "past-simple", "ago \u2192 bought."],
  ["The temperature ___ below zero last winter.", "fall", "it", "past-simple", "last winter \u2192 fell."],
  ["When I was a child, I ___ afraid of the dark.", "be", "I", "past-simple", "when I was a child \u2192 was."],
  ["They ___ the bus because they woke up late.", "catch", "they", "past-simple", "Kejadian lampau, negatif \u2192 didn't catch.", "neg"],
  ["Marie Curie ___ the Nobel Prize twice.", "win", "she", "past-simple", "Sejarah \u2192 won."],
  // Past Continuous
  ["I ___ dinner when the phone rang.", "cook", "I", "past-cont", "Sedang berlangsung lalu terpotong \u2192 was cooking."],
  ["At 10 p.m. yesterday, they ___ for the exam.", "study", "they", "past-cont", "Titik waktu lampau \u2192 were studying."],
  ["While she ___, her roommate was cleaning the room.", "read", "she", "past-cont", "while \u2192 dua kegiatan bersamaan \u2192 was reading."],
  ["It ___ heavily when we left the stadium.", "snow", "it", "past-cont", "Latar kejadian \u2192 was snowing."],
  ["The students ___ attention, so they missed the instructions.", "pay", "they", "past-cont", "Negatif \u2192 weren't paying.", "neg"],
  ["He ___ his bike when he fell.", "ride", "he", "past-cont", "Terpotong \u2192 was riding."],
  ["We ___ in the park at sunset.", "walk", "we", "past-cont", "Sedang berlangsung pada waktu lampau."],
  ["The professor ___ when the fire alarm went off.", "speak", "he", "past-cont", "Terpotong \u2192 was speaking."],
  ["You ___ very fast when the police stopped you.", "drive", "you", "past-cont", "Terpotong \u2192 were driving."],
  ["At that time, the company ___ a new product.", "test", "it", "past-cont", "At that time \u2192 was testing."],
  // Past Perfect
  ["When we arrived, the film ___ already ___.", "start", "it", "past-perf", "Lebih dulu dari arrived \u2192 had started."],
  ["She ___ the book before she watched the movie.", "read", "she", "past-perf", "before + kejadian lampau \u2192 had read."],
  ["By the time the ambulance came, the man ___ consciousness.", "lose", "he", "past-perf", "By the time + past \u2192 had lost."],
  ["I ___ snow until I visited Japan.", "see", "I", "past-perf", "Pengalaman sebelum titik lampau, negatif \u2192 hadn't seen.", "neg"],
  ["They ___ dinner when I called.", "finish", "they", "past-perf", "Sudah selesai sebelum called \u2192 had finished."],
  ["He told me that he ___ his passport.", "lose", "he", "past-perf", "Kalimat tidak langsung \u2192 had lost."],
  ["The dinosaurs ___ extinct long before humans appeared.", "become", "they", "past-perf", "Lebih dulu \u2192 had become."],
  ["After she ___ her exams, she went on vacation.", "take", "she", "past-perf", "After + kejadian pertama \u2192 had taken."],
  ["We realized that we ___ the wrong train.", "take", "we", "past-perf", "Kejadian lebih dulu \u2192 had taken."],
  ["If you ___ me, I would have helped.", "ask", "you", "past-perf", "Pengandaian tipe 3 \u2192 had asked."],
  // Past Perfect Continuous
  ["She ___ for an hour when the doctor finally arrived.", "wait", "she", "past-perf-cont", "Durasi sebelum titik lampau \u2192 had been waiting."],
  ["They were exhausted because they ___ all day.", "hike", "they", "past-perf-cont", "Penyebab keadaan lampau \u2192 had been hiking."],
  ["I ___ English for five years before I moved to London.", "learn", "I", "past-perf-cont", "Durasi sebelum moved \u2192 had been learning."],
  ["The streets were wet; it ___.", "rain", "it", "past-perf-cont", "Penyebab terlihat \u2192 had been raining."],
  ["He ___ well before the competition.", "sleep", "he", "past-perf-cont", "Negatif \u2192 hadn't been sleeping.", "neg"],
  ["We ___ for three hours when the car broke down.", "drive", "we", "past-perf-cont", "Durasi sebelum broke down."],
  ["The company ___ losses for years before it closed.", "suffer", "it", "past-perf-cont", "for years before \u2192 had been suffering."],
  ["She was tired because she ___ late every night.", "work", "she", "past-perf-cont", "Penyebab \u2192 had been working."],
  // Simple Future
  ["I think it ___ tomorrow.", "rain", "it", "fut-simple", "Prediksi dengan I think \u2192 will rain."],
  ["Don't worry. I ___ you with your luggage.", "help", "I", "fut-simple", "Tawaran spontan \u2192 will help."],
  ["The results ___ next Monday.", "announce", "they", "fut-simple", "Hasil diumumkan (pasif) di masa depan \u2192 will be announced.", "pass"],
  ["She ___ late; she promised.", "be", "she", "fut-simple", "Janji, negatif \u2192 won't be.", "neg"],
  ["Scientists predict that sea levels ___ by one meter.", "rise", "they", "fut-simple", "Prediksi \u2192 will rise."],
  ["We ___ you as soon as we arrive.", "call", "we", "fut-simple", "Klausa utama masa depan \u2192 will call."],
  ["Robots ___ many routine jobs in the future.", "do", "they", "fut-simple", "Prediksi \u2192 will do."],
  ["He ___ his degree next year.", "finish", "he", "fut-simple", "next year \u2192 will finish."],
  ["I'm sure you ___ the test.", "pass", "you", "fut-simple", "Prediksi keyakinan \u2192 will pass."],
  ["The new library ___ in 2027.", "open", "it", "fut-simple", "in 2027 \u2192 will open."],
  // Future Continuous
  ["At this time tomorrow, I ___ the TOEFL test.", "take", "I", "fut-cont", "At this time tomorrow \u2192 will be taking."],
  ["Don't call at 8 p.m.; we ___ dinner.", "have", "we", "fut-cont", "Akan sedang berlangsung \u2192 will be having."],
  ["This time next year, she ___ in Australia.", "study", "she", "fut-cont", "This time next year \u2192 will be studying."],
  ["When you land, I ___ for you at the gate.", "wait", "I", "fut-cont", "Akan sedang terjadi saat itu \u2192 will be waiting."],
  ["They ___ on Sunday, so they can join the trip.", "work", "they", "fut-cont", "Negatif \u2192 won't be working.", "neg"],
  ["At noon tomorrow, the team ___ the new software.", "test", "it", "fut-cont", "Titik masa depan \u2192 will be testing."],
  ["He ___ the conference all next week.", "attend", "he", "fut-cont", "Kegiatan berjalan di masa depan."],
  ["In ten minutes, the plane ___ over the ocean.", "fly", "it", "fut-cont", "In ten minutes \u2192 will be flying."],
  // Future Perfect
  ["By next June, I ___ from university.", "graduate", "I", "fut-perf", "by + masa depan \u2192 will have graduated."],
  ["She ___ the report by Friday.", "finish", "she", "fut-perf", "by Friday \u2192 will have finished."],
  ["By the time you arrive, we ___ dinner.", "eat", "we", "fut-perf", "By the time \u2192 will have eaten."],
  ["By 2030, scientists ___ a cure, many hope.", "find", "they", "fut-perf", "by 2030 \u2192 will have found."],
  ["I ___ the whole book by Monday; it's too long.", "read", "I", "fut-perf", "Negatif \u2192 won't have read.", "neg"],
  ["By the end of this course, you ___ 500 new words.", "learn", "you", "fut-perf", "by the end \u2192 will have learned."],
  ["The workers ___ the bridge before the rainy season.", "complete", "they", "fut-perf", "before + masa depan \u2192 will have completed."],
  ["By midnight, he ___ for 20 hours straight.", "drive", "he", "fut-perf", "Total sampai titik masa depan \u2192 will have driven."],
  // Future Perfect Continuous
  ["By December, I ___ here for five years.", "work", "I", "fut-perf-cont", "Durasi sampai masa depan \u2192 will have been working."],
  ["By the time she graduates, she ___ for six years.", "study", "she", "fut-perf-cont", "Durasi \u2192 will have been studying."],
  ["In an hour, we ___ for ten hours.", "drive", "we", "fut-perf-cont", "Durasi \u2192 will have been driving."],
  ["Next month, they ___ in Jakarta for a decade.", "live", "they", "fut-perf-cont", "Durasi \u2192 will have been living."],
  ["By noon, the engineers ___ the system for six hours.", "test", "they", "fut-perf-cont", "Durasi \u2192 will have been testing."],
  ["By the end of the year, he ___ at the company for 25 years.", "teach", "he", "fut-perf-cont", "Durasi \u2192 will have been teaching."],
  // Past Future
  ["She said she ___ me later.", "call", "she", "pf-simple", "Kalimat tidak langsung lampau \u2192 would call."],
  ["If I had more money, I ___ a new laptop.", "buy", "I", "pf-simple", "Pengandaian tipe 2 \u2192 would buy."],
  ["I knew the test ___ difficult.", "be", "it", "pf-simple", "Setelah knew \u2192 would be."],
  ["He promised he ___ late again.", "be", "he", "pf-simple", "Janji lampau, negatif \u2192 wouldn't be.", "neg"],
  ["When I was young, my grandmother ___ stories every night.", "tell", "she", "pf-simple", "Kebiasaan lampau \u2192 would tell."],
  ["If she studied harder, she ___ a scholarship.", "get", "she", "pf-simple", "Tipe 2 \u2192 would get."],
  ["They thought the train ___ on time.", "arrive", "it", "pf-simple", "Setelah thought \u2192 would arrive."],
  ["If we lived closer, we ___ more often.", "visit", "we", "pf-simple", "Tipe 2 \u2192 would visit."],
  // Past Future Continuous
  ["He said he ___ late that night.", "work", "he", "pf-cont", "Kalimat tidak langsung \u2192 would be working."],
  ["I knew they ___ for us at the station.", "wait", "they", "pf-cont", "Setelah knew \u2192 would be waiting."],
  ["If I weren't sick, I ___ football right now.", "play", "I", "pf-cont", "Pengandaian kegiatan berlangsung \u2192 would be playing."],
  ["She told us she ___ in July.", "travel", "she", "pf-cont", "Kalimat tidak langsung \u2192 would be traveling."],
  ["We thought the team ___ all afternoon.", "practice", "they", "pf-cont", "Setelah thought \u2192 would be practicing."],
  ["They said they ___ the car that weekend.", "use", "they", "pf-cont", "Negatif \u2192 wouldn't be using.", "neg"],
  // Past Future Perfect
  ["If I had studied harder, I ___ the exam.", "pass", "I", "pf-perf", "Pengandaian tipe 3 \u2192 would have passed."],
  ["She ___ to the party yesterday, but she was sick.", "come", "she", "pf-perf", "Seharusnya terjadi di masa lalu \u2192 would have come."],
  ["If you hadn't helped us, we ___ the flight.", "miss", "we", "pf-perf", "Pengandaian tipe 3 \u2192 would have missed."],
  ["If they had left earlier, they ___ the traffic.", "avoid", "they", "pf-perf", "Tipe 3 \u2192 would have avoided."],
  ["Even if we had asked him yesterday, he ___ the answer.", "know", "he", "pf-perf", "Tipe 3, negatif \u2192 wouldn't have known.", "neg"],
  ["If it hadn't rained, the team ___ the match.", "win", "it", "pf-perf", "Tipe 3 \u2192 would have won."],
  ["I ___ you if I had known you were in town.", "visit", "I", "pf-perf", "Tipe 3 \u2192 would have visited."],
  ["If the scientists had had more data, they ___ a different conclusion.", "reach", "they", "pf-perf", "Tipe 3 \u2192 would have reached."],
  // Past Future Perfect Continuous
  ["I ___ if the phone hadn't rung.", "sleep", "I", "pf-perf-cont", "Pengandaian proses \u2192 would have been sleeping."],
  ["If the new machine hadn't arrived, they ___ all night.", "work", "they", "pf-perf-cont", "Proses yang diandaikan (tipe 3) \u2192 would have been working."],
  ["She said that by June she ___ for ten years.", "teach", "she", "pf-perf-cont", "Durasi dilihat dari masa lalu \u2192 would have been teaching."],
  ["We ___ so long if you had called.", "wait", "we", "pf-perf-cont", "Negatif \u2192 wouldn't have been waiting.", "neg"],
  ["He thought he ___ abroad by then.", "live", "he", "pf-perf-cont", "would have been living."],
  ["If we hadn't taken the detour, we ___ for only two hours when the storm began.", "travel", "we", "pf-perf-cont", "Durasi yang diandaikan \u2192 would have been traveling."]
];

// src/content/irregular.js
var IRREGULAR_RAW = `
arise|arose|arisen|muncul, timbul
awake|awoke|awoken|bangun
be|was/were|been|adalah, berada
bear|bore|borne/born|menanggung; melahirkan
beat|beat|beaten|memukul; mengalahkan
become|became|become|menjadi
begin|began|begun|memulai
bend|bent|bent|membengkokkan
bet|bet|bet|bertaruh
bind|bound|bound|mengikat
bite|bit|bitten|menggigit
bleed|bled|bled|berdarah
blow|blew|blown|meniup
break|broke|broken|memecahkan
breed|bred|bred|mengembangbiakkan
bring|brought|brought|membawa
broadcast|broadcast|broadcast|menyiarkan
build|built|built|membangun
burn|burned/burnt|burned/burnt|membakar
burst|burst|burst|meledak
buy|bought|bought|membeli
cast|cast|cast|melempar; memerankan
catch|caught|caught|menangkap
choose|chose|chosen|memilih
cling|clung|clung|berpegang erat
come|came|come|datang
cost|cost|cost|berharga, menghabiskan biaya
creep|crept|crept|merayap
cut|cut|cut|memotong
deal|dealt|dealt|menangani
dig|dug|dug|menggali
do|did|done|melakukan
draw|drew|drawn|menggambar; menarik
dream|dreamed/dreamt|dreamed/dreamt|bermimpi
drink|drank|drunk|minum
drive|drove|driven|mengemudi
dwell|dwelt/dwelled|dwelt/dwelled|tinggal, berdiam
eat|ate|eaten|makan
fall|fell|fallen|jatuh
feed|fed|fed|memberi makan
feel|felt|felt|merasa
fight|fought|fought|berkelahi, berjuang
find|found|found|menemukan
flee|fled|fled|melarikan diri
fling|flung|flung|melemparkan
fly|flew|flown|terbang
forbid|forbade|forbidden|melarang
forecast|forecast|forecast|meramalkan
foresee|foresaw|foreseen|meramalkan
forget|forgot|forgotten|lupa
forgive|forgave|forgiven|memaafkan
freeze|froze|frozen|membeku
get|got|got/gotten|mendapat
give|gave|given|memberi
go|went|gone|pergi
grind|ground|ground|menggiling
grow|grew|grown|tumbuh
hang|hung|hung|menggantung
have|had|had|mempunyai
hear|heard|heard|mendengar
hide|hid|hidden|bersembunyi
hit|hit|hit|memukul
hold|held|held|memegang
hurt|hurt|hurt|melukai
keep|kept|kept|menyimpan, menjaga
kneel|knelt/kneeled|knelt/kneeled|berlutut
know|knew|known|mengetahui
lay|laid|laid|meletakkan
lead|led|led|memimpin
lean|leaned/leant|leaned/leant|bersandar
leap|leaped/leapt|leaped/leapt|melompat
learn|learned/learnt|learned/learnt|belajar
leave|left|left|meninggalkan
lend|lent|lent|meminjamkan
let|let|let|membiarkan
lie|lay|lain|berbaring
light|lit/lighted|lit/lighted|menyalakan
lose|lost|lost|kehilangan
make|made|made|membuat
mean|meant|meant|bermaksud
meet|met|met|bertemu
mislead|misled|misled|menyesatkan
mistake|mistook|mistaken|salah mengira
misunderstand|misunderstood|misunderstood|salah paham
overcome|overcame|overcome|mengatasi
overtake|overtook|overtaken|menyalip
pay|paid|paid|membayar
prove|proved|proven/proved|membuktikan
put|put|put|meletakkan
quit|quit|quit|berhenti
read|read|read|membaca
rid|rid|rid|menyingkirkan
ride|rode|ridden|mengendarai
ring|rang|rung|berdering
rise|rose|risen|naik, terbit
run|ran|run|berlari
say|said|said|berkata
see|saw|seen|melihat
seek|sought|sought|mencari
sell|sold|sold|menjual
send|sent|sent|mengirim
set|set|set|mengatur, menetapkan
sew|sewed|sewn/sewed|menjahit
shake|shook|shaken|menggoyang
shed|shed|shed|melepaskan, merontokkan
shine|shone|shone|bersinar
shoot|shot|shot|menembak
show|showed|shown|menunjukkan
shrink|shrank|shrunk|menyusut
shut|shut|shut|menutup
sing|sang|sung|bernyanyi
sink|sank|sunk|tenggelam
sit|sat|sat|duduk
sleep|slept|slept|tidur
slide|slid|slid|meluncur
sling|slung|slung|menyandang
smell|smelled/smelt|smelled/smelt|mencium bau
speak|spoke|spoken|berbicara
speed|sped|sped|melaju
spell|spelled/spelt|spelled/spelt|mengeja
spend|spent|spent|menghabiskan
spill|spilled/spilt|spilled/spilt|menumpahkan
spin|spun|spun|berputar
spit|spat/spit|spat/spit|meludah
split|split|split|membelah
spoil|spoiled/spoilt|spoiled/spoilt|merusak, memanjakan
spread|spread|spread|menyebarkan
spring|sprang|sprung|melompat, memancar
stand|stood|stood|berdiri
steal|stole|stolen|mencuri
stick|stuck|stuck|menempel
sting|stung|stung|menyengat
stink|stank|stunk|berbau busuk
strike|struck|struck|memukul; mogok
string|strung|strung|merangkai
strive|strove|striven|berusaha keras
swear|swore|sworn|bersumpah
sweep|swept|swept|menyapu
swell|swelled|swollen|membengkak
swim|swam|swum|berenang
swing|swung|swung|berayun
take|took|taken|mengambil
teach|taught|taught|mengajar
tear|tore|torn|merobek
tell|told|told|memberi tahu
think|thought|thought|berpikir
throw|threw|thrown|melempar
thrust|thrust|thrust|mendorong
tread|trod|trodden|menginjak
undergo|underwent|undergone|mengalami
understand|understood|understood|memahami
undertake|undertook|undertaken|melaksanakan
upset|upset|upset|membuat kecewa
wake|woke|woken|bangun
wear|wore|worn|memakai
weave|wove|woven|menenun
weep|wept|wept|menangis
win|won|won|menang
wind|wound|wound|memutar, melilit
withdraw|withdrew|withdrawn|menarik (mundur)
withstand|withstood|withstood|menahan
wring|wrung|wrung|memeras
write|wrote|written|menulis
`;
function parseIrregular() {
  const out = [];
  for (const raw of IRREGULAR_RAW.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const [v1, v22, v32, m] = line.split("|");
    const pattern = v1 === v22.split("/")[0] && v22.split("/")[0] === v32.split("/")[0] ? "AAA" : v22.split("/")[0] === v32.split("/")[0] ? "ABB" : v1 === v32.split("/")[0] ? "ABA" : "ABC";
    out.push({ id: "ir:" + v1, v1, v2: v22, v3: v32, m, pattern });
  }
  return out;
}

// src/conjugate.js
var IRR = {};
for (const v of parseIrregular()) IRR[v.v1] = v;
var DOUBLE = new Set("quit admit begin commit compel control equip forget occur omit patrol permit prefer propel rebel refer regret submit transfer upset".split(" "));
var NO_DOUBLE_END = /[wxy]$/;
function isCVC(v) {
  if (DOUBLE.has(v)) return true;
  if (NO_DOUBLE_END.test(v)) return false;
  const groups = v.match(/[aeiou]+/g) || [];
  return groups.length === 1 && groups[0].length === 1 && /[aeiou][^aeiou]$/.test(v) && !/^qu/.test(v);
}
function ing(v) {
  if (v === "be") return "being";
  if (/ie$/.test(v)) return v.slice(0, -2) + "ying";
  if (/[^eoy]e$/.test(v) && v !== "be") return v.slice(0, -1) + "ing";
  if (isCVC(v)) return v + v.slice(-1) + "ing";
  return v + "ing";
}
function third(v) {
  if (v === "be") return "is";
  if (v === "have") return "has";
  if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + "ies";
  if (/(s|sh|ch|x|z|o)$/.test(v)) return v + "es";
  return v + "s";
}
function regPast(v) {
  if (/e$/.test(v)) return v + "d";
  if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + "ied";
  if (isCVC(v)) return v + v.slice(-1) + "ed";
  return v + "ed";
}
var first = (s) => s.split("/")[0];
function v2(v) {
  return IRR[v] ? first(IRR[v].v2) : regPast(v);
}
function v3(v) {
  return IRR[v] ? first(IRR[v].v3) : regPast(v);
}
function isIrregular(v) {
  return !!IRR[v];
}
var PERSONS = [
  { id: "I", label: "I" },
  { id: "you", label: "You" },
  { id: "he", label: "He" },
  { id: "she", label: "She" },
  { id: "it", label: "It" },
  { id: "we", label: "We" },
  { id: "they", label: "They" }
];
var is3 = (p) => p === "he" || p === "she" || p === "it" || p === "3s";
var beNow = (p) => p === "I" ? "am" : is3(p) ? "is" : "are";
var bePast = (p) => p === "I" || is3(p) ? "was" : "were";
var TENSE_ORDER = [
  "pres-simple",
  "pres-cont",
  "pres-perf",
  "pres-perf-cont",
  "past-simple",
  "past-cont",
  "past-perf",
  "past-perf-cont",
  "fut-simple",
  "fut-cont",
  "fut-perf",
  "fut-perf-cont",
  "pf-simple",
  "pf-cont",
  "pf-perf",
  "pf-perf-cont"
];
function verbPhrase(verb, person, tense, opts) {
  opts = opts || {};
  const neg = !!opts.neg, passive = !!opts.passive;
  verb = (verb || "").trim().toLowerCase();
  const A = (w) => ({ w, role: "aux" }), M = (w) => ({ w, role: "main" }), N = { w: "not", role: "not" };
  let parts;
  const [time, aspect] = splitTense(tense);
  if (passive) {
    const pp = v3(verb);
    const be = {
      "pres-simple": [beNow(person)],
      "pres-cont": [beNow(person), "being"],
      "pres-perf": [is3(person) ? "has" : "have", "been"],
      "pres-perf-cont": null,
      "past-simple": [bePast(person)],
      "past-cont": [bePast(person), "being"],
      "past-perf": ["had", "been"],
      "past-perf-cont": null,
      "fut-simple": ["will", "be"],
      "fut-cont": null,
      "fut-perf": ["will", "have", "been"],
      "fut-perf-cont": null,
      "pf-simple": ["would", "be"],
      "pf-cont": null,
      "pf-perf": ["would", "have", "been"],
      "pf-perf-cont": null
    }[tense];
    if (!be) return null;
    parts = be.map(A).concat([M(pp)]);
  } else if (verb === "be" && aspect === "simple" && (time === "pres" || time === "past")) {
    parts = [M(time === "pres" ? beNow(person) : bePast(person))];
    if (neg) parts.push(N);
    return parts;
  } else {
    const vi = ing(verb), vpp = v3(verb);
    switch (tense) {
      case "pres-simple":
        parts = neg ? [A(is3(person) ? "does" : "do"), M(verb)] : [M(is3(person) ? third(verb) : verb)];
        break;
      case "past-simple":
        parts = neg ? [A("did"), M(verb)] : [M(verb === "be" ? bePast(person) : v2(verb))];
        break;
      case "pres-cont":
        parts = [A(beNow(person)), M(vi)];
        break;
      case "past-cont":
        parts = [A(bePast(person)), M(vi)];
        break;
      case "pres-perf":
        parts = [A(is3(person) ? "has" : "have"), M(vpp)];
        break;
      case "past-perf":
        parts = [A("had"), M(vpp)];
        break;
      case "pres-perf-cont":
        parts = [A(is3(person) ? "has" : "have"), A("been"), M(vi)];
        break;
      case "past-perf-cont":
        parts = [A("had"), A("been"), M(vi)];
        break;
      case "fut-simple":
        parts = [A("will"), M(verb)];
        break;
      case "fut-cont":
        parts = [A("will"), A("be"), M(vi)];
        break;
      case "fut-perf":
        parts = [A("will"), A("have"), M(vpp)];
        break;
      case "fut-perf-cont":
        parts = [A("will"), A("have"), A("been"), M(vi)];
        break;
      case "pf-simple":
        parts = [A("would"), M(verb)];
        break;
      case "pf-cont":
        parts = [A("would"), A("be"), M(vi)];
        break;
      case "pf-perf":
        parts = [A("would"), A("have"), M(vpp)];
        break;
      case "pf-perf-cont":
        parts = [A("would"), A("have"), A("been"), M(vi)];
        break;
      default:
        parts = [M(verb)];
    }
  }
  if (neg) parts.splice(1, 0, N);
  return parts;
}
function splitTense(t) {
  const [time, ...rest] = t.split("-");
  return [time, rest.join("-") || "simple"];
}
function phraseText(parts) {
  return parts ? parts.map((p) => p.w).join(" ") : "";
}
function sentence(subject, verb, person, tense, opts) {
  opts = opts || {};
  const parts = verbPhrase(verb, person, tense, opts);
  if (!parts) return null;
  const subj = subject || PERSONS.find((p) => p.id === person).label;
  const tail = opts.object ? " " + opts.object : "";
  if (opts.question) {
    let ps = parts.slice();
    if (ps.length === 1 || ps[0].role === "main" && !(verb === "be")) {
      const [time] = splitTense(tense);
      const aux = time === "past" ? "did" : is3(person) ? "does" : "do";
      ps = [{ w: aux, role: "aux" }, { w: verb, role: "main" }];
      if (opts.neg) ps.splice(1, 0, { w: "not", role: "not" });
    }
    const [head, ...rest] = ps;
    const restNoNot = rest.filter((p) => p.role !== "not");
    const hasNot = rest.some((p) => p.role === "not");
    const subjW = { w: subj === "I" ? "I" : subj.toLowerCase(), role: "subj" };
    let words2;
    if (hasNot && head.w === "am") words2 = [{ w: "Am", role: "aux" }, subjW, { w: "not", role: "not" }, ...restNoNot];
    else if (hasNot) words2 = [{ w: head.w === "will" ? "Won't" : cap(head.w) + "n't", role: head.role }, subjW, ...restNoNot];
    else words2 = [{ w: cap(head.w), role: head.role }, subjW, ...restNoNot];
    return { parts: words2, text: words2.map((p) => p.w).join(" ") + tail + "?" };
  }
  const words = [{ w: subj, role: "subj" }, ...parts];
  return { parts: words, text: words.map((p) => p.w).join(" ") + tail + "." };
}
var cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
var CONTR = [[/\bwon't\b/g, "will not"], [/\bcan't\b/g, "cannot"], [/\bshan't\b/g, "shall not"], [/n't\b/g, " not"], [/'ll\b/g, " will"], [/'ve\b/g, " have"], [/'re\b/g, " are"], [/'m\b/g, " am"], [/'d\b/g, " would"]];
function expand(s) {
  let x = (s || "").toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z' ]/g, " ");
  for (const [re, rep] of CONTR) x = x.replace(re, rep);
  return x.replace(/\s+/g, " ").trim();
}
function sameAnswer(a, b) {
  const A = expand(a), B = expand(b);
  if (A === B) return true;
  return false;
}

// src/tensebank.js
var TENSE_BY_ID = Object.fromEntries(TENSES.map((t) => [t.id, t]));
var CONFUSABLE = {
  "pres-simple": ["pres-cont", "fut-simple"],
  "pres-cont": ["pres-simple", "fut-simple", "fut-cont"],
  "pres-perf": ["pres-perf-cont", "past-simple"],
  "pres-perf-cont": ["pres-perf", "pres-cont"],
  "past-simple": ["past-cont", "pf-simple", "pres-perf"],
  "past-cont": ["past-simple", "past-perf-cont"],
  "past-perf": ["past-perf-cont", "past-simple", "pres-perf"],
  "past-perf-cont": ["past-perf", "past-cont"],
  "fut-simple": ["fut-cont", "pres-simple", "pres-cont"],
  "fut-cont": ["fut-simple", "pres-cont"],
  "fut-perf": ["fut-perf-cont", "fut-simple"],
  "fut-perf-cont": ["fut-perf", "fut-cont"],
  "pf-simple": ["pf-cont", "past-simple"],
  "pf-cont": ["pf-simple", "past-cont"],
  "pf-perf": ["pf-perf-cont", "past-perf"],
  "pf-perf-cont": ["pf-perf", "past-perf-cont"]
};
var SIBLING = { "pres-perf": "pres-perf-cont", "pres-perf-cont": "pres-perf", "past-perf": "past-perf-cont", "past-perf-cont": "past-perf", "fut-perf": "fut-perf-cont", "fut-perf-cont": "fut-perf", "pf-perf": "pf-perf-cont", "pf-perf-cont": "pf-perf" };
function pickDistractors(target, rnd, filter) {
  const t = TENSE_BY_ID[target];
  const sameTime = TENSE_ORDER.filter((x) => x !== target && TENSE_BY_ID[x].time === t.time);
  const sameAsp = TENSE_ORDER.filter((x) => x !== target && TENSE_BY_ID[x].aspect === t.aspect);
  const others = TENSE_ORDER.filter((x) => x !== target);
  let pool = shuffle(sameTime, rnd).slice(0, 2).concat(shuffle(sameAsp, rnd).slice(0, 2), shuffle(others, rnd));
  if (filter) pool = pool.filter(filter);
  return [...new Set(pool)];
}
var split2 = (s) => {
  const i = s.indexOf(" ");
  return i < 0 ? s : s.slice(0, i) + " \u2026 " + s.slice(i + 1);
};
var capFirst = (s) => s.charAt(0).toUpperCase() + s.slice(1);
function buildTenseItems(bank) {
  TENSE_FILL.forEach(([sent, verb, person, tense, expl, flag], i) => {
    const opts = { neg: flag === "neg", passive: flag === "pass" };
    const correct = phraseText(verbPhrase(verb, person, tense, opts));
    const blanks = (sent.match(/___/g) || []).length;
    const starts = sent.startsWith("___");
    const fmt2 = (s) => {
      let x = blanks >= 2 ? split2(s) : s;
      return starts ? capFirst(x) : x;
    };
    const rnd = seeded(parseInt(hash("tf" + i), 36));
    const options = [fmt2(correct)];
    for (const d of pickDistractors(tense, rnd, (x) => !(CONFUSABLE[tense] || []).includes(x))) {
      const ph = verbPhrase(verb, person, d, opts);
      if (!ph) continue;
      const txt = fmt2(phraseText(ph));
      if (!options.includes(txt)) options.push(txt);
      if (options.length === 4) break;
    }
    const prompt = sent.replace(/___/g, "_____") + "  (" + verb + ")";
    const tName = TENSE_BY_ID[tense].name;
    bank.add("tenseFill", { id: "tf" + (i + 1), kind: "mcq", prompt, options, answer: 0, explanation: tName + ": " + expl, topic: tense });
    const alts = [];
    if (SIBLING[tense] && /\b(for|since|all)\b/.test(sent)) {
      const ph = verbPhrase(verb, person, SIBLING[tense], opts);
      if (ph) alts.push(phraseText(ph));
    }
    if (tense === "past-perf" && /\b(before|after)\b/i.test(sent)) alts.push(phraseText(verbPhrase(verb, person, "past-simple", opts)));
    bank.add("tenseType", { id: "tt" + (i + 1), kind: "typein", prompt, answer: correct, alts, explanation: tName + ": " + expl, topic: tense, hint: blanks >= 2 ? 'Ketik semua bagian kata kerja secara berurutan (mis. "' + correct + '").' : "" });
  });
  const VO = [["read", "the article"], ["write", "a report"], ["visit", "the museum"], ["study", "biology"], ["play", "the guitar"], ["clean", "the laboratory"], ["watch", "a documentary"], ["cook", "dinner"], ["build", "a model bridge"], ["teach", "statistics"], ["take", "notes"], ["review", "the chapter"], ["practice", "pronunciation"], ["prepare", "the presentation"], ["analyze", "the data"], ["paint", "the classroom"], ["learn", "Japanese"], ["design", "a website"], ["plant", "trees"], ["repair", "the bicycle"]];
  const SUBJ = [["I", "I", "I"], ["She", "she", "she"], ["He", "he", "he"], ["They", "they", "they"], ["We", "we", "we"], ["My roommate", "my roommate", "he"], ["The students", "the students", "they"], ["Professor Rahman", "Professor Rahman", "he"], ["Our team", "our team", "it"], ["You", "you", "you"]];
  const TIME = {
    "pres-simple": [["", " every morning"], ["", " on weekends"], ["", " twice a week"]],
    "pres-cont": [["", " right now"], ["", " at the moment"], ["Look! ", " now"]],
    "pres-perf": [["", " several times"], ["", " recently"], ["", " three times this year"]],
    "pres-perf-cont": [["", " for two hours"], ["", " since this morning"], ["", " all day"]],
    "past-simple": [["", " yesterday"], ["", " last week"], ["", " two days ago"]],
    "past-cont": [["At 8 p.m. last night, ", ""], ["When the power went out, ", ""], ["", " when I called"]],
    "past-perf": [["By the time the class started, ", ""], ["", " before the deadline passed"], ["When we arrived, ", " already"]],
    "past-perf-cont": [["", " for an hour before the meeting began"], ["Before the exam, ", " for weeks"], ["", " for a long time when the alarm rang"]],
    "fut-simple": [["", " tomorrow"], ["", " next week"], ["I think ", " soon"]],
    "fut-cont": [["At this time tomorrow, ", ""], ["At 9 a.m. next Monday, ", ""], ["", " when you arrive"]],
    "fut-perf": [["By next Friday, ", ""], ["", " by the end of the month"], ["By the time you arrive, ", ""]],
    "fut-perf-cont": [["By noon tomorrow, ", " for three hours"], ["By December, ", " for a year"], ["", " for six hours by the time you wake up"]],
    "pf-simple": [["Yesterday I was sure that ", " the next day"], ["Last week she said that ", " soon"], ["We knew that ", " later"]],
    "pf-cont": [["He said that ", " that evening"], ["They told me that ", " at noon the next day"], ["I thought that ", " all afternoon"]],
    "pf-perf": [["If there had been time, ", ""], ["With more help, ", " earlier"], ["If it had not rained, ", ""]],
    "pf-perf-cont": [["If the bus had come, ", " for an hour already"], ["Without the delay, ", " for two hours by then"], ["If the lights had worked, ", " all night"]]
  };
  let n = 0;
  for (const tense of TENSE_ORDER) {
    for (let k = 0; k < 10; k++) {
      const rnd = seeded(parseInt(hash("ti" + tense + k), 36));
      const [verb, obj] = VO[Math.floor(rnd() * VO.length)];
      const [subjStart, subjMid, person] = SUBJ[Math.floor(rnd() * SUBJ.length)];
      const [pre, post] = TIME[tense][k % 3];
      const ph = verbPhrase(verb, person, tense, {});
      const subjFinal = pre ? subjMid : subjStart;
      let vp = phraseText(ph);
      if (post === " already" && vp.startsWith("had ")) vp = "had already " + vp.slice(4);
      const s = capFirst(pre + subjFinal + " \xAB" + vp + "\xBB " + obj + (post === " already" ? "" : post) + ".");
      const rnd2 = seeded(parseInt(hash("tio" + tense + k), 36));
      const ds = pickDistractors(tense, rnd2).slice(0, 3);
      n++;
      bank.add("tenseId", { id: "ti" + n, kind: "mcq", prompt: "Tense apa yang dipakai pada bagian yang disorot?\n" + s, options: [TENSE_BY_ID[tense].name, ...ds.map((d) => TENSE_BY_ID[d].name)], answer: 0, explanation: TENSE_BY_ID[tense].name + " \u2014 rumus: " + TENSE_BY_ID[tense].formula.pos + ".", topic: tense, mark: true });
    }
  }
  const SIGNAL = [["every day", "pres-simple"], ["usually", "pres-simple"], ["once a week", "pres-simple"], ["at the moment", "pres-cont"], ["right now", "pres-cont"], ["Look! / Listen!", "pres-cont"], ["already / yet", "pres-perf"], ["ever / never (pengalaman)", "pres-perf"], ["so far", "pres-perf"], ["yesterday", "past-simple"], ["two years ago", "past-simple"], ["last night", "past-simple"], ["in 1945", "past-simple"], ["at 8 p.m. yesterday", "past-cont"], ["while (kegiatan lampau yang sedang berlangsung)", "past-cont"], ["by the time + kejadian lampau", "past-perf"], ["tomorrow", "fut-simple"], ["next year", "fut-simple"], ["at this time tomorrow", "fut-cont"], ["this time next year", "fut-cont"], ["by next month (sudah selesai)", "fut-perf"], ["by 2030 \u2026 for ten years (durasi)", "fut-perf-cont"], ["said that \u2026 (masa depan dilihat dari masa lalu)", "pf-simple"], ["If + had + V3, \u2026", "pf-perf"]];
  SIGNAL.forEach(([sig, tense], i) => {
    const rnd = seeded(parseInt(hash("sg" + i), 36));
    const t = TENSE_BY_ID[tense];
    const ds = pickDistractors(tense, rnd, (x) => TENSE_BY_ID[x].time !== t.time).slice(0, 3);
    bank.add("tenseSignal", { id: "sg" + (i + 1), kind: "mcq", prompt: "Penanda waktu \xAB" + sig + "\xBB paling khas dipakai dengan tense\u2026", options: [t.name, ...ds.map((d) => TENSE_BY_ID[d].name)], answer: 0, explanation: t.name + ": " + t.uses[0] + ".", topic: tense, mark: true });
  });
  for (const v of parseIrregular()) bank.add("irregular", { id: "irq:" + v.v1, kind: "irregular", v1: v.v1, v2: v.v2, v3: v.v3, m: v.m, pattern: v.pattern, topic: v.pattern });
}

// src/content/toefl3.js
var STRUCTURE3 = [
  ["s141", "___ that regular handwashing can prevent many infections.", ["It is well known", "Well known", "It well known", "Being well known"], 0, "clause", "Butuh subjek + verba: It is well known that\u2026"],
  ["s142", "Vaccines work by training the immune system ___ specific pathogens.", ["recognize", "to recognize", "recognizing", "recognized"], 1, "gerund-inf", "train someone to do something."],
  ["s143", "The World Health Organization, ___ in 1948, coordinates international health efforts.", ["founded", "was founded", "which founded", "founding"], 0, "reduced", "which was founded \u2192 founded."],
  ["s144", "Not until the nineteenth century ___ that germs cause disease.", ["scientists proved", "did scientists prove", "scientists did prove", "proved scientists"], 1, "inversion", "Not until\u2026 di awal \u2192 inversi did + S + V1."],
  ["s145", "Malaria is transmitted by mosquitoes, ___ dengue fever.", ["as is", "as does", "so is", "which"], 0, "conjunction", "as is (dengue fever) = begitu juga dengue."],
  ["s146", "The more physically active people are, ___ their risk of heart disease.", ["the lower", "lower", "the lowest", "more low"], 0, "compare", "The more\u2026, the + comparative."],
  ["s147", "___ the high cost of treatment, many patients delay seeing a doctor.", ["Because", "Because of", "Although", "Since"], 1, "connector", "Diikuti frasa benda \u2192 because of."],
  ["s148", "The study found that people who sleep less than six hours ___ more likely to catch colds.", ["is", "are", "being", "to be"], 1, "sva", "Subjek people (jamak) \u2192 are."],
  ["s149", "It is essential that every child ___ vaccinated against measles.", ["is", "be", "will be", "being"], 1, "subjunctive", "essential that + S + V1 dasar (be)."],
  ["s150", "Clean water, adequate nutrition, and ___ are the foundations of good health.", ["having proper sanitation", "proper sanitation", "sanitation is proper", "to sanitize properly"], 1, "parallel", "Paralel kata benda: water, nutrition, sanitation."],
  ["s151", "Antibiotics, ___ effective against bacteria, cannot kill viruses.", ["although", "which are", "they are", "are"], 1, "relative", "Klausa relatif non-defining: which are effective."],
  ["s152", "The number of people with diabetes ___ rapidly over the past two decades.", ["has risen", "have risen", "rising", "rose up"], 0, "sva", "The number of\u2026 (tunggal) + present perfect (over the past)."],
  ["s153", "___ more doctors were trained, rural clinics would not lack staff.", ["If", "Unless", "Had", "Were"], 0, "conditional", "Conditional tipe 2: If + past, would + V1."],
  ["s154", "Only after the outbreak was contained ___ to reopen.", ["were schools allowed", "schools were allowed", "allowed schools", "schools allowing"], 0, "inversion", "Only after\u2026 di awal \u2192 inversi."],
  ["s155", "Researchers are interested in ___ air pollution affects children's lungs.", ["how", "that", "what", "which"], 0, "noun-clause", "Klausa nomina: how (bagaimana) air pollution affects\u2026"],
  ["s156", "Exercise reduces stress and ___ sleep quality.", ["improving", "improves", "improved", "to improve"], 1, "parallel", "reduces \u2026 and improves (paralel verba)."],
  ["s157", "Much of the research on sleep ___ in laboratories.", ["has been conducted", "have been conducted", "has conducted", "conducting"], 0, "passive", "Much of + noun tak terhitung (tunggal) + pasif."],
  ["s158", "Breastfeeding provides infants with ___ they need for the first six months.", ["all the nutrients", "all of nutrients", "the all nutrients", "nutrients all"], 0, "quantifier", "all the + plural noun."],
  ["s159", "Hippocrates, ___ the father of medicine, lived in ancient Greece.", ["is often called", "often called", "who often called", "calling often"], 1, "appositive", "Aposisi tereduksi: (who is) often called."],
  ["s160", "The new hospital is ___ than the old one.", ["far more spacious", "far spacious", "more far spacious", "farther spacious"], 0, "compare", "far + more + adj (penguat comparative)."],
  ["s161", "Smoking is responsible for ___ of all lung cancer cases.", ["the majority", "a majority of", "majority", "the most"], 0, "article", "responsible for the majority of\u2026"],
  ["s162", "___ by the results, the team decided to expand the study.", ["Encouraging", "Encouraged", "To encourage", "Encourage"], 1, "reduced", "Pasif (tim didorong oleh hasil) \u2192 V3."],
  ["s163", "A balanced diet should include fruits, vegetables, and ___.", ["whole grains", "to eat whole grains", "eating whole grains", "whole grains should be"], 0, "parallel", "Daftar kata benda paralel."],
  ["s164", "Neither the patients nor the doctor ___ aware of the error.", ["were", "was", "are", "have been"], 1, "sva", "Neither\u2026nor: verba mengikuti subjek terdekat (doctor \u2192 was)."],
  ["s165", "The epidemic spread so quickly ___ hospitals were overwhelmed.", ["that", "than", "so", "as"], 0, "connector", "so + adj/adv + that."],
  ["s166", "Not only ___ lives, but vaccines also save money.", ["vaccines save", "do vaccines save", "vaccines do save", "saving vaccines"], 1, "inversion", "Not only di awal \u2192 do + S + V1."],
  ["s167", "Patients ___ symptoms appear suddenly should go to the emergency room.", ["whose", "who", "which", "whom"], 0, "relative", "Kepemilikan: patients whose symptoms."],
  ["s168", "The doctor recommended ___ salt from her diet.", ["to reduce", "reducing", "reduce", "reduced"], 1, "gerund-inf", "recommend + V-ing."],
  ["s169", "___ is a disease caused by a deficiency of vitamin C.", ["Scurvy", "Scurvy, which", "It is scurvy", "That scurvy"], 0, "clause", "Kalimat butuh subjek tunggal: Scurvy is a disease\u2026"],
  ["s170", "By 2030, the government ___ malaria in most provinces.", ["will have eliminated", "has eliminated", "eliminates", "will eliminating"], 0, "tense", "By + waktu mendatang \u2192 future perfect."],
  ["s171", "The clinic is open every day ___ Sunday.", ["except", "except for to", "beside", "without"], 0, "prep", "except = kecuali."],
  ["s172", "So contagious ___ that the whole school was closed.", ["was the virus", "the virus was", "the virus", "being the virus"], 0, "inversion", "So + adj di awal \u2192 inversi."],
  ["s173", "Very ___ is known about the long-term effects of the new drug.", ["little", "few", "less", "a few"], 0, "quantifier", "Tak terhitung (information/knowledge) \u2192 little."],
  ["s174", "The nurse spoke ___ to calm the frightened child.", ["gentle", "gently", "gentleness", "more gentle"], 1, "adj-adv", "Menerangkan verba spoke \u2192 adverb."],
  ["s175", "Life expectancy in Japan is among ___ in the world.", ["the highest", "higher", "the higher", "highest than"], 0, "compare", "among the + superlative."],
  ["s176", "The report suggests ___ more nurses in rural areas.", ["hiring", "to hire", "hire", "hired"], 0, "gerund-inf", "suggest + V-ing."],
  ["s177", "___ the patient had recovered, the doctors kept him for observation.", ["Even though", "Despite", "Because of", "In spite"], 0, "connector", "Diikuti klausa lengkap \u2192 even though."],
  ["s178", "One of the most effective ways to prevent dengue ___ removing standing water.", ["is", "are", "being", "have been"], 0, "sva", "One of the \u2026 ways (subjek inti: one) \u2192 is."],
  ["s179", "Each of the participants ___ a questionnaire before the interview.", ["completes", "complete", "were completing", "have completed"], 0, "sva", "Each of + plural \u2192 verba tunggal."],
  ["s180", "Had the outbreak been detected earlier, fewer people ___.", ["would have died", "would die", "had died", "will die"], 0, "conditional", "Had + S + V3 (tipe 3) \u2192 would have + V3."]
];
var ERRORID3 = [
  ["e136", "Tuberculosis [A:are] a disease [B:that] mainly [C:affects] the [D:lungs].", "A", "sva", "Tuberculosis tunggal \u2192 is."],
  ["e137", "The [A:researchers] asked the participants [B:recording] [C:what] they ate [D:each day].", "B", "gerund-inf", "ask someone to do \u2192 to record."],
  ["e138", "Vitamin D [A:helps] the body [B:absorb] calcium, [C:which] is important for [D:strongly] bones.", "D", "adj-adv", "Menerangkan noun bones \u2192 strong."],
  ["e139", "Despite [A:of] the warnings, many people [B:continue] [C:to smoke] [D:in public].", "A", "connector", "Despite tanpa of (in spite of)."],
  ["e140", "The [A:amount] of patients [B:visiting] the clinic [C:has increased] [D:sharply].", "A", "quantifier", "Patients terhitung \u2192 number."],
  ["e141", "Mosquitoes [A:who] carry malaria [B:are] most active [C:between] dusk [D:and] dawn.", "A", "relative", "Untuk hewan \u2192 which/that."],
  ["e142", "The vaccine was [A:tested] on [B:thousand] of volunteers [C:before] it [D:was approved].", "B", "plural", "thousands of volunteers."],
  ["e143", "Eating too [A:many] sugar [B:can lead] to tooth decay [C:and] [D:weight gain].", "A", "quantifier", "Sugar tak terhitung \u2192 much."],
  ["e144", "The [A:new] policy aims [B:to reduce] smoking, [C:improving] air quality, and [D:protect] children.", "C", "parallel", "Paralel to reduce\u2026, improve\u2026, and protect."],
  ["e145", "Every one of the nurses [A:have] [B:completed] the training [C:required] [D:by law].", "A", "sva", "Every one (tunggal) \u2192 has."],
  ["e146", "[A:The] Semmelweis was a doctor [B:who] [C:discovered] the importance of [D:handwashing].", "A", "article", "Nama orang tanpa artikel."],
  ["e147", "The [A:hospital's] budget is [B:more large] [C:than] it was [D:last year].", "B", "compare", "large \u2192 larger."],
  ["e148", "If the clinic [A:had] more staff, patients [B:will] not [C:have to] wait so [D:long].", "B", "conditional", "Tipe 2 \u2192 would not."],
  ["e149", "Air pollution [A:causes] [B:respiratory] problems, [C:especially] among [D:child].", "D", "plural", "among + jamak \u2192 children."],
  ["e150", "The doctor [A:insisted] that the patient [B:takes] the medicine [C:three times] [D:a day].", "B", "subjunctive", "insist that + V1 dasar \u2192 take."],
  ["e151", "[A:Although] the treatment is effective, [B:but] it has [C:several] [D:side effects].", "B", "redundancy", "Although tidak dipasangkan dengan but."],
  ["e152", "The [A:results] of the trial [B:was] published [C:in] a [D:leading] journal.", "B", "sva", "results jamak \u2192 were."],
  ["e153", "Children [A:which] are [B:vaccinated] are [C:less likely] to [D:spread] measles.", "A", "relative", "Orang \u2192 who."],
  ["e154", "Regular exercise [A:can] [B:lowering] blood pressure [C:and] improve [D:mood].", "B", "modal", "Modal + V1 \u2192 lower."],
  ["e155", "The [A:spread] of the disease [B:was] [C:slowed] by [D:strictly] quarantine measures.", "D", "adj-adv", "Menerangkan noun measures \u2192 strict."],
  ["e156", "She has worked as a midwife [A:since] ten years [B:in] a [C:small] [D:village].", "A", "prep", "Durasi \u2192 for ten years."],
  ["e157", "[A:Most] of the [B:informations] in the leaflet [C:was] [D:accurate].", "B", "plural", "information tak terhitung."],
  ["e158", "The study [A:investigated] [B:whether] coffee [C:affect] the risk [D:of] diabetes.", "C", "sva", "coffee tunggal \u2192 affects."],
  ["e159", "The patient was [A:too] weak [B:that] he could not [C:stand] [D:without help].", "B", "connector", "so weak that / too weak to stand."],
  ["e160", "[A:It] was the [B:most] [C:large] outbreak the country [D:had] ever seen.", "C", "compare", "the largest (bukan most large)."],
  ["e161", "Nurses [A:play] an important role [B:in] [C:educate] patients [D:about] their medications.", "C", "gerund-inf", "Setelah preposisi in \u2192 educating."],
  ["e162", "The clinic, [A:that] opened in 2010, [B:serves] more than [C:five thousand] [D:families].", "A", "relative", "Klausa non-defining (dengan koma) \u2192 which."],
  ["e163", "The [A:effect] of the [B:drug] [C:were] [D:carefully] monitored.", "C", "sva", "effect tunggal \u2192 was."],
  ["e164", "Doctors [A:recommend] that adults [B:get] at least seven hours [C:of] sleep [D:every nights].", "D", "plural", "every + singular \u2192 every night."],
  ["e165", "The [A:number] of [B:people] who [C:smokes] has [D:declined] in recent years.", "C", "sva", "who merujuk people (jamak) \u2192 smoke."]
];
var PART_A3 = [
  ["a81", "W: I've had this headache for three days now.|M: Maybe it's time you saw a doctor.", "What does the man suggest?", ["She should rest more.", "She should see a doctor.", "She should take more medicine.", "She should go home."], 1, "It's time you saw a doctor = saran ke dokter."],
  ["a82", "M: Are you going to the health talk this evening?|W: I wouldn't miss it for the world.", "What does the woman mean?", ["She will definitely go.", "She is too busy to go.", "She has never been to one.", "She wants to travel."], 0, "wouldn't miss it for the world = pasti datang."],
  ["a83", "W: Did you finish your lab report?|M: I'm still waiting for the results from the experiment.", "What can be inferred about the man?", ["He has finished the report.", "He cannot complete the report yet.", "He lost the results.", "He doesn't like experiments."], 1, "Masih menunggu hasil \u2192 belum bisa selesai."],
  ["a84", "M: The pharmacy closes at six, doesn't it?|W: Not on Thursdays. It's open late then.", "What does the woman say about the pharmacy?", ["It is closed on Thursdays.", "It stays open later on Thursdays.", "It closes at six every day.", "It has moved."], 1, "Kamis buka lebih lama."],
  ["a85", "W: I can't believe how crowded the clinic was today.|M: It's flu season, after all.", "What does the man imply?", ["The clinic is always empty.", "Many people are sick at this time of year.", "He did not go to the clinic.", "The clinic needs more staff."], 1, "Musim flu \u2192 banyak yang sakit."],
  ["a86", "M: Could you lend me your notes from the epidemiology lecture?|W: I would if I hadn't left them on the bus.", "What does the woman mean?", ["She will lend him the notes.", "She lost her notes.", "She didn't attend the lecture.", "She takes the bus to class."], 1, "Kondisional: catatan tertinggal di bus \u2192 hilang."],
  ["a87", "W: Professor Lin's statistics exam was much easier than I expected.|M: You can say that again!", "What does the man mean?", ["He didn't hear her.", "He agrees with her.", "He thought it was difficult.", "He hasn't taken it."], 1, "You can say that again = setuju sekali."],
  ["a88", "M: Do you want to join our study group for the biostatistics exam?|W: I'd love to, but I've already promised to help my roommate move.", "What will the woman probably do?", ["Join the study group", "Help her roommate", "Take the exam early", "Move to a new apartment herself"], 1, "Sudah janji membantu pindahan."],
  ["a89", "W: Have you been exercising? You look great.|M: I've started cycling to campus instead of taking the bus.", "What has the man changed?", ["His diet", "The way he gets to campus", "His major", "His sleeping habits"], 1, "Bersepeda ke kampus."],
  ["a90", "M: I heard the scholarship deadline was extended.|W: Really? Then I'll have time to retake the IELTS.", "What does the woman plan to do?", ["Apply for a different scholarship", "Take the IELTS again", "Ask for an extension", "Give up her application"], 1, "Ingin ikut IELTS lagi."],
  ["a91", "W: How was the volunteer trip to the village?|M: Exhausting, but I'd go again in a heartbeat.", "What does the man mean?", ["He would gladly go again.", "He had heart problems.", "He didn't enjoy it.", "He will never volunteer again."], 0, "in a heartbeat = tanpa ragu."],
  ["a92", "M: I can't find a seat anywhere in the library.|W: Why not try the reading room on the fourth floor?", "What does the woman suggest?", ["Studying at home", "Going to another floor", "Coming back later", "Asking a librarian"], 1, "Saran: ruang baca lantai empat."],
  ["a93", "W: Are you taking Dr. Patel's nutrition course next term?|M: If it fits into my schedule.", "What does the man mean?", ["He has already registered.", "He might take the course.", "He dislikes nutrition.", "He has no schedule."], 1, "Bergantung jadwal \u2192 mungkin."],
  ["a94", "M: That documentary about vaccines was fascinating.|W: I found it a bit one-sided, to be honest.", "What does the woman think of the documentary?", ["It was balanced.", "It didn't present all views fairly.", "It was too long.", "It was boring."], 1, "one-sided = berat sebelah."],
  ["a95", "W: I'm worried I won't get a high enough score for the scholarship.|M: With all the practice you've done, you'll pass with flying colors.", "What does the man mean?", ["She will do very well.", "She should practice more.", "She needs a different test.", "The scholarship is difficult to get."], 0, "pass with flying colors = lulus dengan gemilang."],
  ["a96", "M: Did you remember to bring your vaccination card?|W: Oh no, it completely slipped my mind.", "What does the woman mean?", ["She brought it.", "She forgot it.", "She lost it on the way.", "She doesn't have one."], 1, "slipped my mind = lupa."],
  ["a97", "W: This survey has fifty questions!|M: Don't worry. Most of them only take a few seconds.", "What does the man imply?", ["The survey will not take long.", "The survey is too difficult.", "She should skip it.", "He wrote the survey."], 0, "Sebagian besar cepat dijawab."],
  ["a98", "M: Is Dr. Adams in her office?|W: She's at a conference until Friday.", "What does the woman mean?", ["Dr. Adams is in her office.", "Dr. Adams is away until Friday.", "Dr. Adams left on Friday.", "The conference is canceled."], 1, "Sedang konferensi sampai Jumat."],
  ["a99", "W: I'm thinking of switching my major to public health.|M: That's a big decision. Have you talked to your advisor?", "What does the man suggest?", ["Changing her major immediately", "Consulting her advisor", "Staying in her current major", "Taking a break from school"], 1, "Saran: bicara dengan pembimbing akademik."],
  ["a100", "M: Do you mind if I open the window?|W: Not at all. It's quite stuffy in here.", "What does the woman mean?", ["She doesn't want the window opened.", "She agrees the room needs fresh air.", "She feels cold.", "She is leaving."], 1, "Not at all = silakan; ruangan pengap."]
];
var LCR3 = [
  ["l81", "W: Where can I get a flu shot on campus?", ["At the health center next to the gym.", "I had the flu last year.", "Shots are usually quick.", "It's cold today."], 0, "Menjawab lokasi."],
  ["l82", "M: Would you like to review the article together?", ["Sure, how about after lunch?", "I reviewed a movie.", "The article is long.", "Together is a nice word."], 0, "Menerima ajakan + usul waktu."],
  ["l83", "W: How long does the scholarship interview take?", ["About thirty minutes.", "It's in Room 4.", "I got the scholarship.", "Next Monday."], 0, "How long \u2192 durasi."],
  ["l84", "M: I'm sorry I missed your presentation.", ["Don't worry, I'll send you the slides.", "I presented it well.", "Yes, it was missing.", "Sorry is a nice word."], 0, "Menanggapi permintaan maaf dengan solusi."],
  ["l85", "W: Have you decided which university to apply to?", ["I'm still choosing between two.", "I applied a cream.", "Universities are large.", "The deadline was yesterday."], 0, "Menjawab status keputusan."],
  ["l86", "M: Could you tell me when the lab closes?", ["At nine on weekdays.", "Yes, I can tell.", "The lab is near the library.", "It closed the door."], 0, "When \u2192 waktu."],
  ["l87", "W: Why was the seminar postponed?", ["The speaker's flight was delayed.", "It was postponed to Friday.", "The seminar is interesting.", "I postponed my trip."], 0, "Why \u2192 alasan."],
  ["l88", "M: Is this seat taken?", ["No, go ahead.", "I took a seat yesterday.", "Seats are comfortable.", "Yes, I'm seated."], 0, "Respons wajar: silakan."],
  ["l89", "W: Did you get your IELTS results yet?", ["Yes, I got a 7.", "IELTS is an English test.", "I'll take it next year.", "Results are important."], 0, "Menjawab hasil."],
  ["l90", "M: What did you think of the guest lecture?", ["It was really thought-provoking.", "I thought about lunch.", "The lecturer was a guest.", "It's at three."], 0, "Meminta pendapat \u2192 opini."],
  ["l91", "W: Would you mind proofreading my personal statement?", ["Not at all. Send it to me.", "Yes, I'm a person.", "Statements are personal.", "I mind my business."], 0, "Not at all = bersedia."],
  ["l92", "M: How often should I take this medicine?", ["Twice a day after meals.", "It's in the cabinet.", "The pharmacy is open.", "It tastes bitter."], 0, "How often \u2192 frekuensi."],
  ["l93", "W: Who's in charge of the research project?", ["Dr. Rahman is leading it.", "It's charged at the bank.", "The project is new.", "Research is hard."], 0, "Who \u2192 orang."],
  ["l94", "M: I can't decide whether to take statistics this term.", ["You could ask students who've taken it.", "Statistics are numbers.", "This term is long.", "I decided yesterday."], 0, "Memberi saran."],
  ["l95", "W: Do you know where the international office is?", ["It's on the second floor of the main building.", "I'm international.", "Offices are busy.", "Yes, I know."], 0, "Lokasi (menjawab yang tersirat)."],
  ["l96", "M: Shall we start the meeting now or wait for Anna?", ["Let's give her five more minutes.", "Anna is a nice name.", "The meeting room is big.", "I waited last week."], 0, "Memilih salah satu opsi."],
  ["l97", "W: You look tired. Are you okay?", ["I stayed up late finishing my essay.", "Yes, I look.", "Tired is an adjective.", "I'm going to the gym."], 0, "Menjelaskan penyebab lelah."],
  ["l98", "M: Have you ever been to a medical conference?", ["Once, in Singapore last year.", "Medicine is expensive.", "The conference starts at nine.", "I have a conference call."], 0, "Pengalaman (have you ever)."],
  ["l99", "W: Can I borrow your calculator for the exam?", ["Sure, but I need it back by noon.", "Calculators are useful.", "The exam is hard.", "I borrowed a book."], 0, "Mengizinkan dengan syarat."],
  ["l100", "M: Why don't we take the bus instead of a taxi?", ["Good idea, it's much cheaper.", "The taxi was yellow.", "I don't like buses because they're buses.", "We took it yesterday."], 0, "Menerima saran dengan alasan."]
];
var READING3 = [
  {
    id: "r17",
    title: "The Discovery of Vitamins",
    topic: "Kesehatan",
    text: `For much of human history, sailors on long voyages suffered from a mysterious illness. Their gums bled, their teeth loosened, old wounds reopened, and many eventually died. The disease, known as scurvy, killed more sailors in the age of exploration than storms and battles combined. Although some captains noticed that fresh fruit seemed to help, the cause remained unknown.

In 1747, a Scottish naval surgeon named James Lind conducted what is often described as one of the first controlled clinical trials. He divided twelve sailors with scurvy into pairs and gave each pair a different treatment, including vinegar, seawater, and citrus fruit. Within days, the two sailors who received oranges and lemons had recovered dramatically, while the others showed little improvement. Surprisingly, it took the British navy several more decades to make citrus juice a standard part of sailors' rations.

The idea that certain diseases were caused not by germs or poisons but by the absence of something in the diet was slow to gain acceptance. In the late nineteenth century, a Dutch doctor working in Java, Christiaan Eijkman, observed that chickens fed polished white rice developed a paralysis similar to the human disease beriberi, whereas chickens fed unpolished brown rice remained healthy. He initially believed the white rice contained a toxin, but later researchers realized that the outer layer removed during polishing contained an essential nutrient.

In 1912, the Polish biochemist Casimir Funk proposed the term "vitamine," combining "vital" and "amine," because he believed these substances were amines, a type of chemical compound. When it was later discovered that not all of them were amines, the final "e" was dropped, giving us the modern word "vitamin."

Today, scientists have identified thirteen vitamins that the human body needs. Deficiencies are now rare in wealthy countries, but they remain a serious problem in many parts of the world. Vitamin A deficiency, for example, is a leading cause of preventable blindness in children, and it also weakens the immune system.`,
    questions: [
      { q: "What is the passage mainly about?", o: ["The dangers of sea travel", "How vitamins were discovered", "The life of James Lind", "Diseases of chickens"], a: 1, t: "main", e: "Seluruh bacaan menelusuri penemuan vitamin." },
      { q: "According to the passage, scurvy killed more sailors than", o: ["beriberi", "storms and battles", "food poisoning", "other diseases combined"], a: 1, t: "detail", e: "'killed more sailors... than storms and battles combined'." },
      { q: 'The word "dramatically" in paragraph 2 is closest in meaning to', o: ["slowly", "strikingly", "partly", "secretly"], a: 1, t: "vocab", e: "dramatically = secara mencolok/strikingly." },
      { q: "Why does the author mention that Lind divided sailors into pairs?", o: ["To show that his study was carefully controlled", "To criticize his method", "To explain why the sailors died", "To describe life on ships"], a: 0, t: "purpose", e: "Menunjukkan desain uji terkontrol." },
      { q: "What can be inferred about the British navy?", o: ["It adopted Lind's findings immediately", "It was slow to act on Lind's results", "It rejected citrus fruit entirely", "It funded Eijkman's research"], a: 1, t: "infer", e: "'took... several more decades'." },
      { q: 'The word "He" in paragraph 3 refers to', o: ["a chicken", "Eijkman", "Lind", "Funk"], a: 1, t: "ref", e: "He initially believed\u2026 = Eijkman." },
      { q: "According to paragraph 3, what did Eijkman first believe about white rice?", o: ["It lacked an essential nutrient", "It contained a toxin", "It cured beriberi", "It was healthier than brown rice"], a: 1, t: "detail", e: "Awalnya mengira ada racun (toxin)." },
      { q: 'Why was the final "e" removed from "vitamine"?', o: ["It was difficult to pronounce", "Not all vitamins turned out to be amines", "Funk changed his mind", "It was a spelling mistake"], a: 1, t: "detail", e: "Tidak semuanya amina." },
      { q: "All of the following are mentioned as symptoms of scurvy EXCEPT", o: ["bleeding gums", "loose teeth", "reopened wounds", "blindness"], a: 3, t: "not", e: "Kebutaan terkait vitamin A, bukan gejala skorbut di bacaan." },
      { q: "How is the information in the passage organized?", o: ["In chronological order", "By comparing two theories", "From effect to cause only", "As a list of definitions"], a: 0, t: "org", e: "Urutan waktu: 1747 \u2192 akhir abad 19 \u2192 1912 \u2192 kini." }
    ]
  },
  {
    id: "r18",
    title: "Measuring the Health of Nations",
    topic: "Kesehatan Masyarakat",
    text: `How can we tell whether one country is healthier than another? For much of the twentieth century, the most common measure was life expectancy at birth, the average number of years a newborn baby could expect to live if current death rates remained the same. Life expectancy is easy to understand and allows comparisons over time, and it rose dramatically almost everywhere as vaccines, antibiotics, and clean water reduced deaths in childhood.

However, life expectancy has an important limitation: it tells us how long people live but not how well they live. Two countries might have the same life expectancy, yet in one of them people may spend many of their later years with chronic pain, disability, or dementia. As populations age and non-communicable diseases become more common, this distinction has become increasingly important.

To address this problem, researchers developed measures that combine length and quality of life. One of the best known is the disability-adjusted life year, or DALY. One DALY represents the loss of one year of healthy life, whether through early death or through living with illness or disability. By adding up DALYs across a population, health planners can estimate the total burden of different diseases. This approach revealed, for example, that mental health conditions and back pain cause enormous suffering, even though they rarely appear on lists of leading causes of death.

A related measure, healthy life expectancy, estimates the number of years a person can expect to live in good health. In many countries, the gap between total life expectancy and healthy life expectancy is around ten years, meaning that people typically spend about a decade of their lives in poor health.

These measures are not without critics. Calculating DALYs requires assigning weights to different conditions, such as deciding how much worse blindness is than deafness, and such judgments can be controversial. Nonetheless, they have helped governments and international organizations direct limited resources toward the problems that cause the greatest harm.`,
    questions: [
      { q: "What is the main topic of the passage?", o: ["Ways of measuring population health", "The history of vaccines", "Why people live longer", "Mental health in rich countries"], a: 0, t: "main", e: "Membahas ukuran kesehatan suatu bangsa." },
      { q: "According to the passage, why did life expectancy rise dramatically?", o: ["Because people exercised more", "Because childhood deaths decreased", "Because of new hospitals", "Because of better pensions"], a: 1, t: "detail", e: "Vaksin, antibiotik, air bersih menurunkan kematian anak." },
      { q: 'The word "distinction" in paragraph 2 is closest in meaning to', o: ["difference", "decision", "description", "disease"], a: 0, t: "vocab", e: "distinction = perbedaan." },
      { q: "What is the main limitation of life expectancy mentioned in paragraph 2?", o: ["It is hard to calculate", "It does not reflect quality of life", "It cannot be compared over time", "It only measures child deaths"], a: 1, t: "detail", e: "Tidak menggambarkan seberapa baik orang hidup." },
      { q: "One DALY represents", o: ["one year of healthy life lost", "one death", "one year of life gained", "one hospital admission"], a: 0, t: "detail", e: "Kehilangan satu tahun hidup sehat." },
      { q: "Why does the author mention back pain?", o: ["To show it is a leading cause of death", "To illustrate a condition that causes great suffering but few deaths", "To criticize doctors", "To explain how DALYs are calculated"], a: 1, t: "purpose", e: "Contoh beban besar meski jarang menyebabkan kematian." },
      { q: 'The word "they" in paragraph 3 refers to', o: ["health planners", "mental health conditions and back pain", "DALYs", "researchers"], a: 1, t: "ref", e: "they rarely appear on lists\u2026 = mental health conditions and back pain." },
      { q: "It can be inferred from paragraph 4 that people typically", o: ["are healthy until death", "spend about ten years in poor health", "live ten years longer than expected", "stop working at sixty"], a: 1, t: "infer", e: "Selisih sekitar sepuluh tahun." },
      { q: "What criticism of DALYs does the author mention?", o: ["They are too simple", "They require controversial value judgments", "They ignore death", "They are only used in rich countries"], a: 1, t: "detail", e: "Penetapan bobot kondisi bisa kontroversial." },
      { q: "What is the author's attitude toward DALYs?", o: ["Completely negative", "Generally positive despite limitations", "Indifferent", "Confused"], a: 1, t: "infer", e: "'Nonetheless, they have helped\u2026'" }
    ]
  }
];

// src/content/ielts_listening.js
var IELTS_LISTENING = [
  {
    id: "il01",
    part: 1,
    title: "Part 1 \xB7 Joining a Sports Centre",
    script: `W: Good morning, Riverside Sports Centre. How can I help you?
M: Hi, I'd like to become a member, please.
W: Certainly. Can I take your name?
M: Yes, it's Daniel Brandon. That's B-R-A-N-D-O-N.
W: Thank you. And your address?
M: Flat 4, 27 Harbour Road.
W: Is that Harbour with a U?
M: Yes, the British spelling.
W: Lovely. And a contact number?
M: It's 07745 219 386.
W: Great. Now, we have three types of membership. Off-peak is 28 pounds a month and lets you use the gym before 4 pm on weekdays. Standard is 39 pounds and covers the gym at any time. And Premium is 52 pounds, which includes the swimming pool and all classes.
M: I mainly want to swim, so I suppose it has to be Premium.
W: That's right. There's also a one-off joining fee of 15 pounds, but it's waived if you sign up for twelve months.
M: I'll do twelve months then.
W: Perfect. Before you can use the gym, you'll need an induction session with one of our trainers. That lasts about forty-five minutes. Are evenings good for you?
M: Actually, Saturday mornings are better.
W: We have a slot at 9.30 this Saturday.
M: That's fine.
W: Please bring a towel and a padlock for the lockers. Oh, and one more thing. To collect your membership card, you'll need to show some photo ID, such as a passport or driving licence.
M: No problem. Is there parking?
W: Yes, parking is free for members, but please register your car at reception.`,
    questions: [
      { k: "gap", q: "Name: Daniel ______", a: "Brandon", e: "Nama dieja B-R-A-N-D-O-N." },
      { k: "gap", q: "Address: Flat 4, 27 ______ Road", a: "Harbour", alts: ["Harbor"], e: "Ejaan British dengan U: Harbour." },
      { k: "gap", q: "Premium membership costs \xA3______ per month", a: "52", alts: ["fifty two", "fifty-two"], e: "Off-peak 28, Standard 39, Premium 52." },
      { k: "gap", q: "Premium includes the gym, all classes and the ______", a: "swimming pool", alts: ["pool"], e: "'includes the swimming pool and all classes'." },
      { k: "gap", q: "The joining fee is free for a contract of ______ months", a: "12", alts: ["twelve"], e: "Biaya pendaftaran dihapus untuk 12 bulan." },
      { k: "gap", q: "Induction day: ______ morning", a: "Saturday", e: "Pria memilih Saturday mornings." },
      { k: "gap", q: "Bring a towel and a ______", a: "padlock", e: "'Please bring a towel and a padlock'." },
      { k: "gap", q: "To collect the card, show photo ______", a: "ID", alts: ["identification"], e: "photo ID, misalnya paspor." }
    ]
  },
  {
    id: "il02",
    part: 1,
    title: "Part 1 \xB7 Booking a Health Screening",
    script: `M: Good afternoon, Greenfield Community Clinic.
W: Hello. I saw a poster about free health screenings for staff at local businesses. I'd like to book a group session.
M: Of course. What's the name of your company?
W: Lotus Printing.
M: And how many employees would attend?
W: Twenty-three.
M: Fine. The screening includes blood pressure, blood sugar and a short eye test. We used to offer cholesterol tests too, but that's now only available by referral from a doctor.
W: I see. Which days are available?
M: We do group sessions on Tuesdays and Thursdays. The earliest Thursday we have is the 14th of March.
W: The 14th would be good.
M: Could the staff avoid eating for about eight hours before? That's for the blood sugar test. They can drink water, of course.
W: So no breakfast. I'll tell them. Where exactly is the clinic? I know it's on Mill Street.
M: Yes, we're opposite the library, next to a bakery.
W: And who should I list as the contact person?
M: That would be our nurse coordinator, Mrs Okafor. O-K-A-F-O-R.
W: Thanks. Will staff receive their results on the day?
M: Most results are given immediately, but a written report is sent by email within five working days.
W: Wonderful. Is there any cost at all?
M: The screening is free, but we ask each company to pay a small administration fee of 30 pounds.`,
    questions: [
      { k: "gap", q: "Company name: ______ Printing", a: "Lotus", e: "Nama perusahaan: Lotus Printing." },
      { k: "gap", q: "Number of staff attending: ______", a: "23", alts: ["twenty three", "twenty-three"], e: "Twenty-three employees." },
      { k: "mcq", q: "Which test is NO LONGER part of the free screening?", o: ["Eye test", "Cholesterol test", "Blood sugar test"], a: 1, e: "Kolesterol kini hanya lewat rujukan dokter." },
      { k: "gap", q: "Date of session: Thursday ______ March", a: "14th", alts: ["14", "the 14th", "fourteenth"], e: "Thursday the 14th of March." },
      { k: "gap", q: "Staff should not eat for ______ hours beforehand", a: "8", alts: ["eight"], e: "Puasa sekitar delapan jam." },
      { k: "gap", q: "The clinic is opposite the ______", a: "library", e: "'opposite the library, next to a bakery'." },
      { k: "gap", q: "Contact: Mrs ______ (nurse coordinator)", a: "Okafor", e: "Dieja O-K-A-F-O-R." },
      { k: "gap", q: "Written report sent within ______ working days", a: "5", alts: ["five"], e: "Laporan tertulis via email dalam lima hari kerja." }
    ]
  },
  {
    id: "il03",
    part: 2,
    title: "Part 2 \xB7 Welcome to Coastal Heritage Park",
    script: `N: You will hear a guide talking to visitors at a heritage park.
P: Good morning, everyone, and welcome to Coastal Heritage Park. Before you set off, let me give you a quick overview. The park was opened in 1998 on the site of an old fishing village, and most of the buildings you'll see are original, although the lighthouse was rebuilt after a storm in 2005.
P: If you look at your map, we're standing at the main gate in the south. Directly ahead of you is the Visitor Centre, where you can watch a short film about the village. The film runs every half hour and lasts twelve minutes.
P: To the east of the Visitor Centre is the Net Shed. This is where fishermen used to repair their nets, and today it's our hands-on area for children. Just beyond it, along the shore, you'll find the Smokehouse. Please note it's closed this week for repairs to the roof.
P: Heading north along the cliff path, you'll reach the lighthouse. There are 112 steps to the top, so it's not suitable for everyone, but the view is spectacular. For safety reasons, children under eight aren't allowed to climb.
P: On the western side of the park is the Harbour Caf\xE9. It serves local seafood, and if you show your entry ticket, you'll get ten percent off. Next to the caf\xE9 is the gift shop, which closes half an hour before the park.
P: A few practical points. The park closes at 5.30 today. First-aid staff wear green jackets, and if you lose a child, the meeting point is the flagpole outside the Visitor Centre. Finally, we're running a guided walk about local birds at 2 o'clock, starting from the lighthouse. It's free, but places are limited, so please sign up at the information desk.`,
    questions: [
      { k: "mcq", q: "Which building in the park is NOT original?", o: ["The Net Shed", "The lighthouse", "The Smokehouse"], a: 1, e: "Mercusuar dibangun ulang setelah badai 2005." },
      { k: "gap", q: "The film in the Visitor Centre lasts ______ minutes", a: "12", alts: ["twelve"], e: "'lasts twelve minutes'." },
      { k: "mcq", q: "What is the Net Shed used for today?", o: ["Repairing fishing nets", "Activities for children", "Selling local crafts"], a: 1, e: "Kini menjadi area hands-on untuk anak-anak." },
      { k: "mcq", q: "Why is the Smokehouse closed?", o: ["The roof is being repaired", "It is only open at weekends", "It is too dangerous for visitors"], a: 0, e: "Ditutup minggu ini untuk perbaikan atap." },
      { k: "gap", q: "Number of steps to the top of the lighthouse: ______", a: "112", alts: ["one hundred and twelve", "one hundred twelve"], e: "112 anak tangga." },
      { k: "gap", q: "Discount at the caf\xE9 with a ticket: ______ percent", a: "10", alts: ["ten"], e: "Diskon sepuluh persen." },
      { k: "gap", q: "Lost children meeting point: the ______", a: "flagpole", alts: ["flag pole"], e: "Titik temu: tiang bendera di luar Visitor Centre." },
      { k: "gap", q: "The bird walk starts from the ______", a: "lighthouse", e: "'starting from the lighthouse' pukul 2." }
    ]
  },
  {
    id: "il04",
    part: 2,
    title: "Part 2 \xB7 Volunteer Briefing: Mobile Health Unit",
    script: `N: You will hear a coordinator briefing new volunteers at a mobile health unit.
W: Hello, and thank you all for volunteering with the Mobile Health Unit. I'm Sarah, the volunteer coordinator. Let me explain what you'll be doing.
W: Our unit is a converted bus that visits six villages each week. Our main services are checking children's growth, giving vaccinations and offering advice on nutrition to mothers. Volunteers don't give any medical treatment, of course. Your job is mainly registration and helping families find the right station.
W: Each visit begins with registration at the front of the bus. You'll record each child's name, age and the village they live in, using a tablet. Please remember that the tablets must never leave the bus, as they contain private health information.
W: After registration, families move to the weighing station, where a nurse measures height and weight. Then, if a child is due for a vaccine, they go to the back of the bus.
W: Now, about timing. The bus leaves the depot at 7 am sharp, so please arrive by 6.45. We usually return around 3 in the afternoon. Lunch is provided by the village we're visiting, which is a lovely tradition, but do bring your own water bottle, as it gets extremely hot.
W: Regarding clothing, wear comfortable shoes and the blue T-shirt we'll give you today, so families can recognize you. Please don't wear any jewellery.
W: Finally, the most common problem volunteers face is not the work itself but communicating with families who speak only the local language. So in your first week, we'll pair you with an experienced volunteer who can translate. Any questions? No? Then let's collect your T-shirts.`,
    questions: [
      { k: "gap", q: "The unit visits ______ villages each week", a: "6", alts: ["six"], e: "'visits six villages each week'." },
      { k: "mcq", q: "What is the volunteers' main role?", o: ["Giving vaccinations", "Registration and guiding families", "Measuring children's height"], a: 1, e: "Tugas utama: registrasi dan mengarahkan keluarga." },
      { k: "gap", q: "Information is recorded on a ______", a: "tablet", e: "Data dicatat di tablet." },
      { k: "mcq", q: "Why must the tablets stay on the bus?", o: ["They are expensive", "They contain private information", "They need to be charged"], a: 1, e: "Berisi data kesehatan pribadi." },
      { k: "gap", q: "Volunteers should arrive by ______ am", a: "6.45", alts: ["6:45", "645", "quarter to seven"], e: "Bus berangkat 7.00, datang paling lambat 6.45." },
      { k: "gap", q: "Volunteers must bring their own ______", a: "water bottle", alts: ["water"], e: "Makan siang disediakan, botol minum bawa sendiri." },
      { k: "gap", q: "Volunteers wear a ______ T-shirt", a: "blue", e: "Kaus biru agar dikenali keluarga." },
      { k: "mcq", q: "What is the most common difficulty for volunteers?", o: ["The heat", "The long hours", "Language barriers"], a: 2, e: "Komunikasi dengan keluarga yang hanya berbahasa lokal." }
    ]
  },
  {
    id: "il05",
    part: 3,
    title: "Part 3 \xB7 Planning a Research Project on Sleep",
    script: `N: You will hear two students, Maya and Tom, discussing a research project with their tutor.
P: So, Maya and Tom, how is your project on student sleep going?
W: Quite well, I think. We decided to focus on first-year students, because they've just moved away from home and their routines change a lot.
M: We originally wanted to compare first-years with final-year students, but that would have doubled the work.
P: Sensible. How are you collecting data?
W: We're using a sleep diary for two weeks. Students write down when they go to bed, when they wake up and how rested they feel.
M: We did consider using fitness trackers, which would be more accurate, but they're too expensive for a student project.
P: True. What about the diaries? Students can forget to fill them in.
W: That was our main worry. So we're sending a short reminder by text message every morning.
P: Good. And how many participants do you have?
M: We hoped for fifty, but so far only thirty-two have signed up.
P: That's still enough for a pilot study. What have you found so far?
W: Well, the most surprising thing is that the students who go to bed latest aren't the most tired. The most tired are the ones whose bedtime changes the most from night to night.
P: Interesting, so irregularity matters more than lateness.
M: Exactly. Although we need to be careful, because our sample is small.
P: Absolutely. For the presentation, I'd suggest a line graph showing bedtimes over the two weeks. And make sure you include a section on limitations.
W: We were planning to put that at the end.
P: That's fine. When are you presenting?
M: Next Wednesday.
P: Then send me your slides by Monday, please.`,
    questions: [
      { k: "mcq", q: "Why did the students choose first-year students?", o: ["They are easier to contact", "Their routines change a lot", "They sleep the least"], a: 1, e: "Baru pindah dari rumah sehingga rutinitas berubah." },
      { k: "mcq", q: "Why did they not use fitness trackers?", o: ["They are inaccurate", "Students dislike wearing them", "They cost too much"], a: 2, e: "'too expensive for a student project'." },
      { k: "gap", q: "Data method: a ______ kept for two weeks", a: "sleep diary", alts: ["diary"], e: "Buku harian tidur (sleep diary)." },
      { k: "gap", q: "Participants receive a reminder by ______ every morning", a: "text message", alts: ["text", "sms"], e: "Pengingat via text message." },
      { k: "gap", q: "Number of participants so far: ______", a: "32", alts: ["thirty two", "thirty-two"], e: "Baru 32 dari target 50." },
      { k: "mcq", q: "What was the most surprising finding?", o: ["Late sleepers are the most tired", "Irregular bedtimes cause the most tiredness", "First-years sleep more than expected"], a: 1, e: "Ketidakteraturan jam tidur lebih berpengaruh." },
      { k: "gap", q: "The tutor suggests a ______ graph", a: "line", e: "'I'd suggest a line graph'." },
      { k: "gap", q: "Slides must be sent by ______", a: "Monday", e: "Kirim slide paling lambat Senin." }
    ]
  },
  {
    id: "il06",
    part: 3,
    title: "Part 3 \xB7 Seminar Prep: Urban Green Spaces",
    script: `N: You will hear two students, Aisha and Ben, preparing for a seminar on urban green spaces.
W: Ben, have you finished reading the article on parks and health?
M: Mostly. The main argument is that green spaces improve mental health more than physical health.
W: That's what I understood too. Though I thought the evidence for physical activity was weaker than they claimed.
M: Agreed. People living near parks don't necessarily exercise more. It's more about stress reduction.
W: What did you think of the study from Copenhagen they mentioned?
M: It was impressive because it followed nearly a million people over many years. But it only looked at childhood exposure to green space.
W: Right, so we can't say much about adults. Shall we divide the seminar? I could present the background and definitions.
M: Fine. I'll take the case studies. I was thinking of using the rooftop gardens in Singapore.
W: Good, but don't forget the cost. A lot of critics say rooftop gardens are only possible in wealthy cities.
M: Fair point. I'll add a slide on low-cost options, like community gardens on unused land.
W: And we need a discussion question at the end. How about asking whether developers should be required to include green space?
M: I like that. It's controversial, so people will have plenty to say.
W: Okay. One more thing: the handout. Should we print it or just share it online?
M: Online. The tutor said she wants to reduce paper this term.
W: Then I'll upload it to the course page on Thursday.`,
    questions: [
      { k: "mcq", q: "According to the article, green spaces mainly improve", o: ["mental health", "physical fitness", "air quality"], a: 0, e: "Argumen utama: kesehatan mental." },
      { k: "mcq", q: "What do the students think about the evidence for physical activity?", o: ["It is convincing", "It is weaker than claimed", "It was not discussed"], a: 1, e: "Aisha menganggap buktinya lebih lemah dari klaim." },
      { k: "mcq", q: "What is the limitation of the Copenhagen study?", o: ["The sample was too small", "It only looked at childhood exposure", "It did not last long enough"], a: 1, e: "Hanya meneliti paparan masa kanak-kanak." },
      { k: "gap", q: "Aisha will present the background and ______", a: "definitions", e: "'I could present the background and definitions'." },
      { k: "gap", q: "Ben's case study: rooftop gardens in ______", a: "Singapore", e: "Studi kasus taman atap Singapura." },
      { k: "gap", q: "Low-cost option: community gardens on ______ land", a: "unused", alts: ["empty", "vacant"], e: "'community gardens on unused land'." },
      { k: "mcq", q: "Why do they choose the final discussion question?", o: ["It is easy to answer", "It is controversial", "The tutor suggested it"], a: 1, e: "Kontroversial sehingga memancing diskusi." },
      { k: "gap", q: "The handout will be uploaded on ______", a: "Thursday", e: "Diunggah ke laman kuliah hari Kamis." }
    ]
  },
  {
    id: "il07",
    part: 4,
    title: "Part 4 \xB7 Lecture: The History of Handwashing in Hospitals",
    script: `N: You will hear a lecture on the history of handwashing in medicine.
P: Today I want to look at one of the simplest yet most important practices in medicine: handwashing. It may surprise you that for most of history, doctors did not wash their hands between patients.
P: Our story begins in Vienna in the 1840s with a Hungarian doctor named Ignaz Semmelweis. He worked in a hospital with two maternity wards. In the first ward, run by doctors and medical students, around ten percent of mothers died from a disease called childbed fever. In the second ward, run by midwives, the death rate was much lower.
P: Semmelweis noticed that the doctors often came straight from performing autopsies. He suspected that they carried what he called "cadaverous particles" on their hands. So he introduced a rule: everyone had to wash their hands in a chlorine solution before examining patients. Within months, the death rate in the first ward fell to around one percent.
P: You might expect him to have been celebrated. In fact, many senior doctors rejected his ideas. One reason was that the germ theory of disease had not yet been established, so there was no explanation of why handwashing worked. Another was that doctors were offended by the suggestion that they themselves were causing deaths.
P: It was only decades later, through the work of Louis Pasteur and Joseph Lister, that the scientific basis became clear. Lister, a surgeon in Glasgow, began using carbolic acid to clean wounds and instruments, and surgical infections dropped dramatically.
P: Today, hand hygiene is a cornerstone of infection control. The World Health Organization promotes "five moments" when health workers should clean their hands. Yet studies still show that compliance in many hospitals is below fifty percent. The barriers are often practical: busy staff, a lack of sinks, or skin irritation from frequent washing. Alcohol-based hand rub has helped, because it is faster than soap and water and can be placed right next to the bed.
P: The lesson from history is that evidence alone is not enough. Changing behavior requires convenience, leadership and constant reminders.`,
    questions: [
      { k: "gap", q: "Semmelweis worked in the city of ______", a: "Vienna", e: "Wina, 1840-an." },
      { k: "gap", q: "Death rate in the doctors' ward was about ______ percent", a: "10", alts: ["ten"], e: "Sekitar sepuluh persen ibu meninggal." },
      { k: "mcq", q: "Why did Semmelweis suspect the doctors?", o: ["They worked longer hours", "They came straight from autopsies", "They used dirty water"], a: 1, e: "Dokter datang langsung dari autopsi." },
      { k: "gap", q: "Hands were washed in a ______ solution", a: "chlorine", e: "Larutan klorin." },
      { k: "mcq", q: "One reason his ideas were rejected was that", o: ["germ theory did not yet exist", "chlorine was too expensive", "midwives disagreed with him"], a: 0, e: "Teori kuman belum mapan sehingga tak ada penjelasan." },
      { k: "gap", q: "Lister used ______ acid to clean wounds", a: "carbolic", e: "Asam karbolat (carbolic acid)." },
      { k: "gap", q: "Hand hygiene compliance in many hospitals is below ______ percent", a: "50", alts: ["fifty"], e: "Kepatuhan masih di bawah 50%." },
      { k: "mcq", q: "Why has alcohol-based hand rub helped?", o: ["It is cheaper than soap", "It is faster and can be kept by the bed", "It never irritates the skin"], a: 1, e: "Lebih cepat dan bisa ditaruh di samping tempat tidur." }
    ]
  },
  {
    id: "il08",
    part: 4,
    title: "Part 4 \xB7 Lecture: Fighting Dengue with Bacteria",
    script: `N: You will hear part of a lecture about a new method of controlling dengue fever.
P: Dengue fever infects hundreds of millions of people every year, mostly in tropical cities. It is spread by the Aedes aegypti mosquito. For decades, the main tools against dengue were insecticide spraying and removing standing water where mosquitoes breed. These methods help, but mosquitoes develop resistance to insecticides, and it's almost impossible to remove every container of water in a crowded city.
P: Today I'll describe a different approach that uses a natural bacterium called Wolbachia. Wolbachia lives inside many insect species, but not normally in Aedes aegypti. Scientists discovered that when this mosquito carries Wolbachia, the dengue virus has great difficulty multiplying inside it. As a result, the mosquito is far less able to pass the virus to people.
P: Importantly, this method does not aim to kill mosquitoes. Instead, researchers release mosquitoes carrying Wolbachia, which then breed with the local population. Because of the way the bacterium is passed from mother to offspring, after several months most of the local mosquitoes carry it. The effect is self-sustaining, so releases don't need to continue forever.
P: One of the most important trials took place in Yogyakarta, Indonesia. The city was divided into twenty-four areas. In half of them, Wolbachia mosquitoes were released; the other half served as a comparison. The results were striking: dengue cases were reduced by about seventy-seven percent in the treated areas, and hospital admissions for dengue fell even more.
P: Community acceptance was crucial. Before any releases, the team held meetings with residents, and families volunteered to keep small containers of mosquito eggs in their homes.
P: Of course, there are challenges. Producing large numbers of mosquitoes is costly, and scientists continue to monitor whether the virus could evolve to overcome the bacterium. But for now, Wolbachia offers a promising complement to traditional methods rather than a replacement for them.`,
    questions: [
      { k: "gap", q: "Dengue is spread by the ______ aegypti mosquito", a: "Aedes", e: "Nyamuk Aedes aegypti." },
      { k: "mcq", q: "What is one problem with traditional methods?", o: ["Mosquitoes become resistant to insecticides", "They harm other insects", "They are too slow to organize"], a: 0, e: "Nyamuk menjadi resisten terhadap insektisida." },
      { k: "gap", q: "Wolbachia is a natural ______", a: "bacterium", alts: ["bacteria"], e: "Wolbachia adalah bakteri alami." },
      { k: "mcq", q: "What is the aim of releasing Wolbachia mosquitoes?", o: ["To kill local mosquitoes", "To reduce the mosquitoes' ability to transmit dengue", "To make mosquitoes infertile"], a: 1, e: "Bukan membunuh nyamuk, tapi menekan kemampuan menularkan virus." },
      { k: "gap", q: "The Yogyakarta trial divided the city into ______ areas", a: "24", alts: ["twenty four", "twenty-four"], e: "Dua puluh empat area." },
      { k: "gap", q: "Dengue cases fell by about ______ percent", a: "77", alts: ["seventy seven", "seventy-seven"], e: "Turun sekitar 77%." },
      { k: "gap", q: "Families kept containers of mosquito ______ at home", a: "eggs", e: "Wadah kecil berisi telur nyamuk." },
      { k: "mcq", q: "The speaker's conclusion is that Wolbachia should", o: ["replace traditional methods", "be used alongside traditional methods", "only be used in Indonesia"], a: 1, e: "Pelengkap, bukan pengganti metode lama." }
    ]
  },
  {
    id: "il09",
    part: 1,
    title: "Part 1 \xB7 Renting a Student Room",
    script: `W: Hello, Eastgate Lettings, Priya speaking.
M: Hi. I'm calling about the room advertised near the university.
W: The one on Elm Close? It's still available. It's a single room in a shared house with three other students.
M: How much is the rent?
W: It's 410 pounds a month. That includes water and internet, but electricity is shared between the tenants.
M: Okay. Is there a deposit?
W: Yes, one month's rent, so 410 again. It's held by a government scheme, so it's protected.
M: Good. What's the room like?
W: It's on the top floor, quite bright, and it has a desk and a large wardrobe. The only thing is there's no washing machine in the house, but there's a launderette two minutes away.
M: That's fine. How far is it from campus?
W: About fifteen minutes on foot, or five by bike. There's a bike shed in the garden.
M: Great. Could I see it?
W: Of course. Would Friday afternoon suit you?
M: Friday's difficult. What about Saturday?
W: Saturday at 11 works. Can I have your name?
M: Kenji Watanabe. W-A-T-A-N-A-B-E.
W: And can you tell me what you're studying?
M: Nursing. I'm starting in September.
W: Lovely. Please bring a reference from a previous landlord or your college if you can.`,
    questions: [
      { k: "gap", q: "Street: ______ Close", a: "Elm", e: "Kamar di Elm Close." },
      { k: "gap", q: "Rent: \xA3______ per month", a: "410", alts: ["four hundred and ten", "four hundred ten"], e: "410 pound per bulan." },
      { k: "gap", q: "Rent includes water and ______", a: "internet", alts: ["the internet", "wifi"], e: "Termasuk air dan internet; listrik dibagi." },
      { k: "mcq", q: "What does the house NOT have?", o: ["A bike shed", "A washing machine", "A desk in the room"], a: 1, e: "Tidak ada mesin cuci, ada launderette dekat." },
      { k: "gap", q: "Walking time to campus: ______ minutes", a: "15", alts: ["fifteen"], e: "Lima belas menit jalan kaki." },
      { k: "gap", q: "Viewing day: ______ at 11", a: "Saturday", e: "Jumat sulit, dipilih Sabtu pukul 11." },
      { k: "gap", q: "Name: Kenji ______", a: "Watanabe", e: "Dieja W-A-T-A-N-A-B-E." },
      { k: "gap", q: "Course: ______", a: "Nursing", e: "Kuliah keperawatan mulai September." }
    ]
  },
  {
    id: "il10",
    part: 4,
    title: "Part 4 \xB7 Lecture: Why Stunting Matters",
    script: `N: You will hear a lecture on childhood stunting.
P: In today's lecture, I'll discuss stunting, which is one of the most important indicators of child health in low- and middle-income countries. A child is considered stunted when their height is significantly below the average for their age, specifically more than two standard deviations below the international growth standard.
P: Stunting is not simply about being short. It reflects chronic undernutrition, usually during the first one thousand days of life, from conception to a child's second birthday. During this period, the brain and body develop extremely fast, and the damage caused by poor nutrition is largely irreversible.
P: The consequences are serious. Stunted children are more likely to fall ill, they tend to perform worse at school, and as adults they earn less on average. Economists estimate that stunting can reduce a country's economic output by several percent.
P: What causes it? Inadequate food is part of the story, but it's not the whole picture. Repeated infections, especially diarrhea, prevent children from absorbing nutrients. That's why clean water and sanitation are so important. In fact, some studies have found that ending open defecation in a community is associated with taller children, even without changes in diet. The mother's health matters too: a mother who is anemic or very young is more likely to have a baby with low birth weight.
P: So the solutions must be multisectoral. Health services can promote exclusive breastfeeding for six months and provide iron supplements for pregnant women. But agriculture, education and infrastructure all have a role. Indonesia, for example, has made stunting reduction a national priority and coordinates programs across many ministries, with village funds supporting local nutrition activities.
P: Finally, a word on measurement. Height must be measured accurately, which requires proper equipment and training. A measuring error of just one or two centimeters can change whether a child is classified as stunted.`,
    questions: [
      { k: "gap", q: "Stunted: height more than two standard ______ below the standard", a: "deviations", e: "Lebih dari dua simpangan baku (standard deviations)." },
      { k: "gap", q: "Critical period: the first ______ days of life", a: "1000", alts: ["one thousand", "thousand", "1,000"], e: "Seribu hari pertama kehidupan." },
      { k: "mcq", q: "Why is damage in this period serious?", o: ["It is largely irreversible", "It affects only height", "It is difficult to detect"], a: 0, e: "Kerusakannya sebagian besar tidak dapat dipulihkan." },
      { k: "mcq", q: "According to the lecture, stunted adults tend to", o: ["live in cities", "earn less", "have smaller families"], a: 1, e: "Saat dewasa rata-rata berpenghasilan lebih rendah." },
      { k: "gap", q: "Repeated infections, especially ______, prevent nutrient absorption", a: "diarrhea", alts: ["diarrhoea"], e: "Infeksi berulang terutama diare." },
      { k: "gap", q: "Recommended: exclusive breastfeeding for ______ months", a: "6", alts: ["six"], e: "ASI eksklusif enam bulan." },
      { k: "mcq", q: "What does the speaker say about Indonesia?", o: ["It relies only on the health ministry", "It coordinates programs across ministries", "It has eliminated stunting"], a: 1, e: "Program dikoordinasikan lintas kementerian, didukung dana desa." },
      { k: "gap", q: "A measuring error of one or two ______ can change the classification", a: "centimeters", alts: ["centimetres", "cm"], e: "Kesalahan 1\u20132 cm." }
    ]
  }
];

// src/content/ielts_reading.js
var IELTS_READING = [
  {
    id: "ir01",
    title: "The Urban Heat Island",
    headings: ["Measuring the problem from above", "Why cities trap heat", "A danger to human health", "Cooling through colour", "The value of trees", "Costs and trade-offs of cooling", "A history of city planning", "Rural areas also warming"],
    text: `On a summer afternoon, the centre of a large city can be several degrees warmer than the surrounding countryside. This phenomenon, known as the urban heat island, was first described in the early nineteenth century by Luke Howard, an amateur meteorologist who noticed that London was consistently warmer than nearby villages. Today the effect is recognised in cities on every continent, and it is becoming more significant as urban populations grow and the global climate warms.

The causes are well understood. Natural surfaces such as soil and vegetation absorb sunlight but also release moisture, which cools the air as it evaporates. Cities replace these surfaces with asphalt, concrete and brick, materials that absorb large amounts of solar energy during the day and release it slowly at night. Tall buildings trap heat between them and reduce wind speeds, while cars, air conditioners and factories add waste heat directly to the air. As a result, the difference between urban and rural temperatures is often greatest after sunset.

This matters because heat is a serious threat to health. During heatwaves, death rates rise sharply, particularly among elderly people, young children and those with heart or lung conditions. Night-time temperatures are especially important: when the body cannot cool down during sleep, the strain accumulates over several days. Studies of past heatwaves in Europe have found that neighbourhoods with less vegetation recorded more heat-related deaths than greener districts in the same city.

One of the simplest responses is to change the colour of surfaces. Dark roofs can reach temperatures of over 80\xB0C in direct sunlight, whereas roofs painted white or covered with reflective coatings may stay more than 30 degrees cooler. Several cities now require or subsidise "cool roofs" on new buildings. Similar materials are being tested on roads and pavements, although engineers caution that very bright surfaces can cause glare for drivers and pedestrians.

Trees and parks offer additional benefits. A mature tree can shade buildings and streets, and through a process called transpiration, it releases water vapour that cools the surrounding air. Research suggests that increasing tree cover in a neighbourhood by ten percent can lower local summer temperatures noticeably. Green spaces also absorb rainwater, reduce noise and provide places for people to exercise and relax, which explains why urban planners increasingly regard them as essential infrastructure rather than decoration.

Nevertheless, cooling cities is not free of difficulties. Trees need space, water and maintenance, and in dense older districts there may be little room to plant them. Green roofs are heavier than conventional roofs and may require structural reinforcement. There is also a risk that greening projects raise property values and rents, pushing out the low-income residents who were most exposed to heat in the first place. Planners therefore argue that cooling strategies should be designed together with housing policy.`,
    questions: [
      { k: "head", para: "B", a: 1, e: "Paragraf B menjelaskan penyebab kota memerangkap panas." },
      { k: "head", para: "C", a: 2, e: "Paragraf C: ancaman bagi kesehatan manusia." },
      { k: "head", para: "D", a: 3, e: "Paragraf D: mengubah warna permukaan (cool roofs)." },
      { k: "head", para: "E", a: 4, e: "Paragraf E: manfaat pohon dan taman." },
      { k: "head", para: "F", a: 5, e: "Paragraf F: biaya dan kompromi (trade-offs)." },
      { k: "tfng", q: "Luke Howard was a professional scientist employed by the government.", a: "F", e: "Ia disebut 'amateur meteorologist' \u2014 bertentangan." },
      { k: "tfng", q: "The temperature gap between cities and the countryside is often largest at night.", a: "T", e: "'often greatest after sunset'." },
      { k: "tfng", q: "Air conditioners are the largest single source of waste heat in cities.", a: "NG", e: "Disebut sebagai sumber panas, tetapi tidak dinyatakan yang terbesar." },
      { k: "tfng", q: "In European heatwaves, greener districts had fewer heat-related deaths.", a: "T", e: "Lingkungan yang lebih sedikit vegetasi mencatat lebih banyak kematian." },
      { k: "gap", q: "Very bright road surfaces may cause ______ for road users. (ONE WORD)", a: "glare", e: "'can cause glare for drivers and pedestrians'." },
      { k: "gap", q: "Trees cool the air through a process called ______. (ONE WORD)", a: "transpiration", e: "Transpirasi melepaskan uap air." },
      { k: "gap", q: "Green roofs may need structural ______ because of their weight. (ONE WORD)", a: "reinforcement", e: "'may require structural reinforcement'." },
      { k: "mcq", q: "What concern do planners raise about greening projects?", o: ["They use too much water", "They may push low-income residents out", "They increase noise levels", "They are unpopular with tourists"], a: 1, e: "Kenaikan harga properti/sewa bisa menggusur warga berpenghasilan rendah." }
    ]
  },
  {
    id: "ir02",
    title: "Sugar Taxes: Do They Work?",
    text: `Over the past decade, more than fifty countries and cities have introduced taxes on sugar-sweetened beverages. The logic is straightforward: if sugary drinks become more expensive, people will buy fewer of them, and rates of obesity, diabetes and tooth decay should eventually fall. Yet the policy remains controversial, and the debate reveals much about how governments attempt to change behaviour.

Supporters point to encouraging early evidence. In Mexico, which introduced a tax of roughly ten percent in 2014, purchases of taxed drinks fell by several percent in the first two years, with the largest reductions among poorer households. In the United Kingdom, the levy was designed differently: rather than taxing consumers directly, it charged manufacturers according to the sugar content of their products. Many companies responded by reformulating their drinks before the tax even came into force, removing large quantities of sugar from the national diet without consumers necessarily noticing.

In my view, this second approach is the more intelligent one. A tax that rewards companies for changing their recipes avoids the accusation that the government is simply punishing consumers. It also targets the supply of sugar rather than relying entirely on individual willpower, which public health research has repeatedly shown to be an unreliable basis for policy.

Critics raise several objections. The most common is that such taxes are regressive: because poorer families spend a larger share of their income on food and drink, they bear a heavier burden. This argument deserves to be taken seriously, but I believe it is overstated. The same households also suffer disproportionately from diet-related disease, so they stand to gain the most from reduced consumption. Moreover, if the revenue is spent on school meals or sports facilities, the overall effect can be progressive.

A second objection is that consumers will simply switch to other unhealthy products, such as sweets or untaxed fruit juices. Some substitution certainly occurs. However, it is unrealistic to expect any single measure to solve a problem as complex as obesity. Sugar taxes should be judged as one part of a wider strategy that includes clearer food labelling, restrictions on advertising to children and better access to fresh food.

Finally, opponents argue that it is too early to know whether these taxes reduce disease. This is partly true, since conditions like diabetes develop over many years. But waiting for perfect evidence before acting would mean waiting indefinitely. Governments routinely make decisions on the basis of the best available information, and the information available on sugar taxes is, on balance, positive.`,
    questions: [
      { k: "ynng", q: "The writer believes the UK approach is better than taxing consumers directly.", a: "Y", e: "'this second approach is the more intelligent one'." },
      { k: "ynng", q: "The writer thinks individual willpower is a reliable basis for health policy.", a: "N", e: "Ia menyebut willpower 'an unreliable basis for policy'." },
      { k: "ynng", q: "The writer considers the argument that sugar taxes are regressive to be completely without merit.", a: "N", e: "'deserves to be taken seriously, but... overstated' \u2014 tidak sepenuhnya tanpa dasar." },
      { k: "ynng", q: "The writer believes revenue from sugar taxes should be spent mainly on hospitals.", a: "NG", e: "Penulis mencontohkan makan siang sekolah dan fasilitas olahraga, bukan rumah sakit; tidak ada pendapat soal rumah sakit." },
      { k: "ynng", q: "The writer accepts that some consumers switch to other sugary products.", a: "Y", e: "'Some substitution certainly occurs.'" },
      { k: "ynng", q: "The writer thinks governments should wait for conclusive evidence before introducing sugar taxes.", a: "N", e: "'waiting for perfect evidence... would mean waiting indefinitely'." },
      { k: "gap", q: "Mexico's tax was introduced in ______. (A NUMBER)", a: "2014", e: "Tahun 2014." },
      { k: "gap", q: "In Mexico, the biggest reductions in purchases were among ______ households. (ONE WORD)", a: "poorer", alts: ["poor"], e: "'largest reductions among poorer households'." },
      { k: "gap", q: "Many UK companies changed their recipes, a process called ______. (ONE WORD)", a: "reformulating", alts: ["reformulation"], e: "Reformulasi produk sebelum pajak berlaku." },
      { k: "mcq", q: "According to the writer, why may sugar taxes be progressive overall?", o: ["Rich families pay more tax", "Revenue can fund school meals and sports", "Prices of fruit fall", "Companies lower their profits"], a: 1, e: "Jika pendapatan dipakai untuk makan sekolah/olahraga." },
      { k: "mcq", q: "What is the writer's overall attitude to sugar taxes?", o: ["Strongly opposed", "Neutral", "Cautiously supportive", "Uninterested"], a: 2, e: "Mendukung dengan mengakui keterbatasan \u2014 'on balance, positive'." },
      { k: "mcq", q: "Which of the following does the writer mention as part of a wider strategy?", o: ["Banning all sweets", "Restrictions on advertising to children", "Free gym membership", "Higher income taxes"], a: 1, e: "Disebut pembatasan iklan ke anak, label, akses makanan segar." }
    ]
  },
  {
    id: "ir03",
    title: "Bamboo: Building Material of the Future?",
    headings: ["An ancient material rediscovered", "Remarkable growth", "Strength compared with steel", "Weaknesses that must be overcome", "Engineered bamboo products", "Environmental credentials examined", "Bamboo in the kitchen", "Prospects for the industry"],
    text: `For thousands of years, bamboo has been used across Asia, Africa and Latin America to build houses, bridges and scaffolding. In many places it was regarded as the material of the poor, gradually replaced by concrete and steel as incomes rose. Recently, however, architects and engineers have begun to look at bamboo again, attracted by its environmental advantages and by a new generation of processing techniques.

Bamboo is technically a grass, not a tree, and some species are among the fastest-growing plants on Earth, adding up to a metre in a single day under ideal conditions. A bamboo culm can reach its full height within a few months and be ready for construction in three to five years, compared with several decades for most timber trees. Because bamboo regrows from its root system after harvesting, plantations do not need to be replanted.

Its mechanical properties are impressive. Relative to its weight, bamboo has a tensile strength comparable to that of mild steel, meaning it resists being pulled apart extremely well. Its hollow, segmented structure also makes it flexible, which is why bamboo buildings have often survived earthquakes that destroyed heavier structures nearby.

Yet raw bamboo has serious limitations. Untreated culms are vulnerable to insects and fungi and may last only a few years outdoors. Bamboo also varies greatly in diameter and wall thickness, which makes it difficult for engineers to calculate loads precisely, and its round shape is awkward to join to other components. For these reasons, building codes in many countries do not yet recognise bamboo as a structural material.

To overcome these problems, manufacturers have developed engineered bamboo. Culms are split into strips, treated to remove sugars that attract insects, and then glued and pressed into beams, panels and boards of standard sizes. These products behave far more predictably than raw bamboo and can be used in much the same way as conventional timber. Engineered bamboo flooring is already widely sold in Europe and North America.

Bamboo is often described as carbon-negative, but the picture is more complicated. Growing bamboo absorbs carbon dioxide, yet processing it requires energy, and the adhesives used in engineered products are often derived from fossil fuels. Transporting bamboo from Asia to other continents adds further emissions. Life-cycle studies suggest that bamboo products can still compare favourably with steel and concrete, but only when they are produced and used relatively close to where the bamboo is grown.`,
    questions: [
      { k: "head", para: "A", a: 0, e: "Paragraf A: material kuno yang ditemukan kembali." },
      { k: "head", para: "B", a: 1, e: "Paragraf B: pertumbuhan yang luar biasa cepat." },
      { k: "head", para: "C", a: 2, e: "Paragraf C: kekuatan dibandingkan baja." },
      { k: "head", para: "D", a: 3, e: "Paragraf D: kelemahan yang harus diatasi." },
      { k: "head", para: "E", a: 4, e: "Paragraf E: produk bambu rekayasa." },
      { k: "head", para: "F", a: 5, e: "Paragraf F: klaim lingkungan diperiksa ulang." },
      { k: "tfng", q: "Bamboo is a type of tree.", a: "F", e: "'Bamboo is technically a grass, not a tree.'" },
      { k: "tfng", q: "Bamboo plantations must be replanted after each harvest.", a: "F", e: "Tumbuh kembali dari akar, tidak perlu ditanam ulang." },
      { k: "tfng", q: "Bamboo buildings have sometimes survived earthquakes better than heavier structures.", a: "T", e: "Fleksibel sehingga selamat dari gempa." },
      { k: "tfng", q: "Most architects now prefer bamboo to steel.", a: "NG", e: "Tidak disebutkan preferensi mayoritas arsitek." },
      { k: "gap", q: "Untreated bamboo is attacked by insects and ______. (ONE WORD)", a: "fungi", alts: ["fungus"], e: "'vulnerable to insects and fungi'." },
      { k: "gap", q: "In engineered bamboo, ______ are removed because they attract insects. (ONE WORD)", a: "sugars", alts: ["sugar"], e: "Gula dihilangkan." },
      { k: "mcq", q: "According to the passage, bamboo products are environmentally better than steel when", o: ["they use more adhesive", "they are produced and used near where bamboo grows", "they are exported to Europe", "they are left untreated"], a: 1, e: "Hanya bila diproduksi & dipakai dekat lokasi tumbuh." }
    ]
  },
  {
    id: "ir04",
    title: "Teenagers and the Science of Sleep",
    text: `Parents around the world complain that teenagers stay up late and are impossible to wake in the morning. For a long time, this behaviour was blamed on laziness or the attractions of television and, later, smartphones. Research over the past three decades, however, has shown that there is a biological explanation.

Human sleep is regulated partly by an internal body clock, known as the circadian rhythm, which is influenced by a hormone called melatonin. Melatonin levels rise in the evening, making us feel sleepy. During adolescence, the timing of melatonin release shifts later by as much as two hours. As a result, many teenagers genuinely do not feel tired until eleven o'clock at night or later, even if they are exhausted.

At the same time, teenagers still need around eight to ten hours of sleep per night, more than most adults. When school starts early, the combination of a late body clock and an early alarm produces chronic sleep deprivation. Surveys in several countries have found that a majority of secondary school students sleep less than the recommended amount on school nights.

The consequences extend beyond tiredness. Lack of sleep impairs memory and concentration, which are essential for learning. It has also been linked to poorer mental health, including higher rates of anxiety and depression, and to an increased risk of car accidents among young drivers. Some researchers believe that insufficient sleep may contribute to weight gain, because it affects the hormones that regulate appetite.

These findings have led some education authorities to experiment with later school start times. In one well-known study in the United States, two high schools in Seattle delayed their start time by almost an hour. Students obtained an average of thirty-four minutes more sleep per night, and their grades and attendance improved. Similar results have been reported elsewhere, although not every study has found academic benefits.

Changing school schedules is not simple. Later start times affect bus timetables, parents' working hours and after-school sports. Critics also argue that teenagers will simply go to bed even later. So far, however, the evidence suggests that most students use the extra time to sleep. Meanwhile, experts recommend that families limit the use of bright screens in the hour before bed, since light can further delay the release of melatonin.`,
    questions: [
      { k: "tfng", q: "Scientists now believe teenage sleep patterns are mainly caused by laziness.", a: "F", e: "Ada penjelasan biologis, bukan kemalasan." },
      { k: "tfng", q: "During adolescence, melatonin is released up to two hours later than before.", a: "T", e: "'shifts later by as much as two hours'." },
      { k: "tfng", q: "Teenagers need less sleep than adults.", a: "F", e: "8\u201310 jam, lebih banyak dari orang dewasa." },
      { k: "tfng", q: "Most secondary students in some countries sleep less than recommended on school nights.", a: "T", e: "'a majority... sleep less than the recommended amount'." },
      { k: "tfng", q: "Lack of sleep is the main cause of car accidents among young drivers.", a: "NG", e: "Hanya disebut meningkatkan risiko, bukan penyebab utama." },
      { k: "tfng", q: "Every study of later start times has shown better academic results.", a: "F", e: "'not every study has found academic benefits'." },
      { k: "gap", q: "The body clock is also called the ______ rhythm. (ONE WORD)", a: "circadian", e: "Ritme sirkadian." },
      { k: "gap", q: "Lack of sleep may cause weight gain by affecting hormones that control ______. (ONE WORD)", a: "appetite", e: "Hormon pengatur nafsu makan." },
      { k: "gap", q: "In the Seattle study, students gained ______ minutes of sleep per night. (A NUMBER)", a: "34", alts: ["thirty four", "thirty-four"], e: "Rata-rata 34 menit." },
      { k: "gap", q: "Experts advise limiting bright ______ before bed. (ONE WORD)", a: "screens", alts: ["screen"], e: "Batasi layar terang sejam sebelum tidur." },
      { k: "mcq", q: "Which is mentioned as a practical difficulty of later start times?", o: ["Higher teacher salaries", "Effects on bus timetables", "Shorter holidays", "Lack of classrooms"], a: 1, e: "Jadwal bus, jam kerja orang tua, olahraga." },
      { k: "mcq", q: "What is the main purpose of the passage?", o: ["To criticise teenagers' habits", "To explain the biology of teenage sleep and its implications", "To promote a sleep medicine", "To compare schools in different countries"], a: 1, e: "Menjelaskan dasar biologis dan implikasinya." }
    ]
  },
  {
    id: "ir05",
    title: "Rebuilding Coral Reefs",
    headings: ["The scale of the loss", "Gardening under the sea", "Breeding heat-resistant coral", "Using sound to attract fish", "Why restoration is not enough", "Tourism as a source of funds", "The role of local communities", "Coral as medicine"],
    text: `Coral reefs occupy a tiny fraction of the ocean floor but support around a quarter of all marine species and provide food and income for hundreds of millions of people. Over recent decades, reefs have suffered severe damage from pollution, overfishing and, above all, rising sea temperatures, which cause corals to expel the algae they depend on and turn white, a process known as bleaching. Some scientists estimate that half of the world's living coral has been lost since the 1950s.

In response, a growing movement is attempting to restore damaged reefs. The most common method resembles gardening. Divers collect small fragments of healthy coral and grow them in underwater nurseries, often on ropes or metal frames, where they are protected from predators. After several months, when the fragments have grown, they are attached to damaged areas of reef using cement or cable ties.

Other researchers are trying to make coral itself more resilient. Because some coral colonies survive bleaching events that kill their neighbours, scientists can select these individuals and breed them in laboratories, hoping to produce offspring that tolerate higher temperatures. This approach, sometimes called assisted evolution, is still experimental, and there are concerns about reducing the genetic diversity of reefs.

A more surprising technique involves sound. Healthy reefs are noisy places, full of the clicks and grunts of fish and shrimp. Experiments in Australia found that playing recordings of healthy reef sounds through underwater speakers attracted significantly more young fish to degraded reefs. Since fish help keep reefs clean by grazing on seaweed, their presence may help coral recover.

Despite these innovations, many marine biologists warn that restoration cannot keep pace with destruction. Even the largest projects cover only a few hectares, while bleaching events can affect thousands of square kilometres at once. Restored reefs are also vulnerable to the next heatwave. Without major reductions in greenhouse gas emissions, they argue, restoration will merely buy time.

Successful projects usually involve people who live near the reefs. In parts of Indonesia, fishing communities have been trained to run coral nurseries and monitor reef health, which provides them with income and encourages them to protect the reefs from destructive fishing practices. Researchers have found that projects led by local people tend to last longer than those run entirely by outside organisations.`,
    questions: [
      { k: "head", para: "A", a: 0, e: "Paragraf A: skala kerusakan/kehilangan." },
      { k: "head", para: "B", a: 1, e: "Paragraf B: 'berkebun' di bawah laut." },
      { k: "head", para: "C", a: 2, e: "Paragraf C: membiakkan karang tahan panas." },
      { k: "head", para: "D", a: 3, e: "Paragraf D: menggunakan suara untuk menarik ikan." },
      { k: "head", para: "E", a: 4, e: "Paragraf E: mengapa restorasi saja tidak cukup." },
      { k: "head", para: "F", a: 6, e: "Paragraf F: peran masyarakat lokal." },
      { k: "tfng", q: "Bleaching happens when corals lose the algae living inside them.", a: "T", e: "Karang mengeluarkan alga sehingga memutih." },
      { k: "tfng", q: "Coral fragments are usually attached to reefs within a week of collection.", a: "F", e: "Ditanam setelah beberapa bulan." },
      { k: "tfng", q: "Assisted evolution has already been used successfully on a large scale.", a: "F", e: "'still experimental'." },
      { k: "tfng", q: "The Australian sound experiments used recordings from Indonesian reefs.", a: "NG", e: "Asal rekaman tidak disebutkan." },
      { k: "gap", q: "Fish help reefs by grazing on ______. (ONE WORD)", a: "seaweed", e: "'grazing on seaweed'." },
      { k: "gap", q: "Even the largest restoration projects cover only a few ______. (ONE WORD)", a: "hectares", e: "Hanya beberapa hektar." },
      { k: "mcq", q: "What advantage of locally led projects is mentioned?", o: ["They are cheaper to start", "They tend to last longer", "They use more advanced technology", "They attract more tourists"], a: 1, e: "Proyek yang dipimpin warga lokal bertahan lebih lama." }
    ]
  },
  {
    id: "ir06",
    title: "The Rise of Telemedicine",
    text: `The idea of consulting a doctor without visiting a clinic is not new. In the early twentieth century, ships at sea used radio to obtain medical advice, and in the 1960s, space agencies monitored astronauts' heart rates from Earth. What has changed is scale. The spread of smartphones and fast internet, followed by the COVID-19 pandemic, transformed telemedicine from a niche service into a routine part of health care in many countries.

The benefits are clearest for people who live far from medical facilities. In an archipelago such as Indonesia, a specialist may be several hours away by boat. Video consultations allow village health workers to seek advice on difficult cases, and some programmes send images of skin conditions or eye examinations to specialists in distant cities. Patients avoid the cost and time of travel, which for the poorest families can amount to several days' income.

Telemedicine can also improve the management of chronic conditions. Patients with diabetes or high blood pressure can send readings from home devices, allowing nurses to adjust treatment between visits and identify warning signs early. Mental health services have proved particularly suited to remote delivery, since many consultations depend on conversation rather than physical examination, and some patients find it easier to speak openly from their own homes.

However, the technology has clear limitations. Many conditions cannot be diagnosed without touching the patient, listening to the chest or performing tests. Doctors also report that it is harder to notice subtle signs, such as a patient's general appearance or smell, over a video link. There is a risk that conditions will be missed or that patients will be asked to come in person anyway, doubling the burden on the system.

Equity is another concern. The people who would benefit most from telemedicine, such as elderly people and those in remote rural areas, are often the least likely to own smartphones or have reliable internet connections. Unless governments invest in connectivity and digital skills, telemedicine could widen rather than narrow health inequalities. Data security also requires attention, as medical records are valuable targets for criminals.

Most experts therefore see telemedicine as a complement to face-to-face care rather than a replacement for it. The challenge for health systems is to decide which services are best delivered remotely and to ensure that the convenience of technology does not come at the expense of quality or fairness.`,
    questions: [
      { k: "tfng", q: "Telemedicine was first developed during the COVID-19 pandemic.", a: "F", e: "Sudah ada sejak awal abad ke-20 (radio kapal)." },
      { k: "tfng", q: "In the 1960s, astronauts' heart rates were monitored from Earth.", a: "T", e: "Disebutkan langsung." },
      { k: "tfng", q: "Travel costs for the poorest families can equal several days' income.", a: "T", e: "'can amount to several days' income'." },
      { k: "tfng", q: "Mental health consultations are less effective online than in person.", a: "NG", e: "Disebut cocok, tetapi tidak dibandingkan efektivitasnya." },
      { k: "tfng", q: "Doctors find it equally easy to notice subtle signs over video.", a: "F", e: "'harder to notice subtle signs'." },
      { k: "gap", q: "Village health workers use ______ consultations to get advice on difficult cases. (ONE WORD)", a: "video", e: "Konsultasi video." },
      { k: "gap", q: "Patients with diabetes can send readings from home ______. (ONE WORD)", a: "devices", e: "'readings from home devices'." },
      { k: "gap", q: "Medical records are valuable targets for ______. (ONE WORD)", a: "criminals", e: "Keamanan data: target penjahat." },
      { k: "mcq", q: "Why might telemedicine widen health inequalities?", o: ["It is more expensive than clinics", "Those who need it most often lack devices or internet", "Doctors prefer urban patients", "It is only available in English"], a: 1, e: "Lansia dan warga terpencil sering tak punya ponsel/internet." },
      { k: "mcq", q: "What risk of remote diagnosis is mentioned?", o: ["Patients may need to visit anyway, doubling the burden", "Doctors may lose their licences", "Video calls are too short", "Patients refuse to pay"], a: 0, e: "Pasien diminta datang langsung juga \u2014 beban ganda." },
      { k: "mcq", q: "What is the main conclusion of the passage?", o: ["Telemedicine should replace clinics", "Telemedicine should complement face-to-face care", "Telemedicine has failed", "Telemedicine is only useful for mental health"], a: 1, e: "Pelengkap, bukan pengganti tatap muka." }
    ]
  }
];

// src/content/ielts_ws.js
var IELTS_W1 = [
  {
    id: "w101",
    chart: { type: "line", title: "Percentage of adults who smoke, 2000\u20132020", unit: "%", labels: ["2000", "2005", "2010", "2015", "2020"], series: [{ name: "Country A", values: [42, 39, 35, 31, 27] }, { name: "Country B", values: [30, 29, 27, 24, 20] }, { name: "Country C", values: [18, 21, 23, 22, 19] }] },
    prompt: "The line graph shows the percentage of adults who smoked in three countries between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    sample: `The line graph compares the proportion of adult smokers in three countries over a twenty-year period from 2000 to 2020.

Overall, smoking rates fell in Countries A and B, with the most dramatic decline in Country A, whereas the figure for Country C rose before returning to roughly its original level. Despite these changes, Country A consistently had the highest rate.

In 2000, 42% of adults in Country A smoked, compared with 30% in Country B and just 18% in Country C. Over the following two decades, the rate in Country A dropped steadily by around four percentage points every five years, reaching 27% in 2020. Country B showed a similar but slower downward trend, falling only slightly to 27% by 2010 before declining more sharply to 20% at the end of the period.

Country C followed a different pattern. Its smoking rate climbed to a peak of 23% in 2010, then decreased gradually to 19% in 2020. As a result, the gap between the three countries narrowed considerably, from 24 percentage points in 2000 to only 8 in 2020.`
  },
  {
    id: "w102",
    chart: { type: "bar", title: "Average hours per week spent on three activities, by age group", unit: "hours", labels: ["16\u201324", "25\u201344", "45\u201364", "65+"], series: [{ name: "Exercise", values: [6, 4, 3, 4] }, { name: "Social media", values: [21, 12, 7, 3] }, { name: "Reading", values: [3, 3, 5, 8] }] },
    prompt: "The bar chart shows the average number of hours per week that people in four age groups spent on exercise, social media and reading. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    sample: `The bar chart illustrates how many hours per week people of different ages spent on exercise, social media and reading.

Overall, time spent on social media decreased markedly with age, while reading showed the opposite trend. Exercise remained relatively low and stable across all groups, although the youngest people exercised the most.

The most striking feature is the amount of time young people spent on social media. Those aged 16 to 24 used it for 21 hours a week, almost double the figure for 25- to 44-year-olds (12 hours). The number fell further to 7 hours among 45- to 64-year-olds and to just 3 hours for people over 65.

Reading, by contrast, became more popular with age. The two youngest groups each read for only 3 hours a week, but this rose to 5 hours for middle-aged people and peaked at 8 hours among the oldest group, making it their most time-consuming activity of the three.

As for exercise, the youngest group spent 6 hours a week on physical activity, compared with 3 to 4 hours for the other age groups.`
  },
  {
    id: "w103",
    chart: { type: "pie", title: "Household spending in Country D", unit: "%", labels: ["Food", "Housing", "Transport", "Health", "Other"], series: [{ name: "1990", values: [45, 20, 10, 5, 20] }, { name: "2020", values: [28, 30, 15, 9, 18] }] },
    prompt: "The pie charts show how average household spending in Country D was divided in 1990 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    sample: `The two pie charts compare the proportions of household expenditure allocated to five categories in Country D in 1990 and 2020.

Overall, the share of spending on food fell substantially over the thirty years, while housing became the largest expense. Spending on transport and health also increased.

In 1990, food accounted for the largest portion of household budgets at 45%, more than twice the share spent on housing (20%). By 2020, however, the proportion spent on food had dropped to 28%, and housing had risen to 30%, overtaking food as the main category of expenditure.

The remaining categories were much smaller. Transport rose from 10% to 15%, and health spending almost doubled from 5% to 9%, although it remained the smallest category in both years. The share classified as "other" changed little, falling only slightly from 20% to 18%.

These changes suggest that, while families in Country D spent proportionally less on basic food, the costs of accommodation, travel and health care became more significant.`
  },
  {
    id: "w104",
    chart: { type: "table", title: "Measles vaccination coverage among children (%)", unit: "%", labels: ["Region", "2005", "2015", "2025"], rows: [["North", "62", "78", "91"], ["South", "85", "88", "86"], ["East", "48", "70", "83"], ["West", "90", "93", "95"], ["Central", "71", "69", "80"]] },
    prompt: "The table shows the percentage of children vaccinated against measles in five regions of a country in 2005, 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    sample: `The table shows the proportion of children who received the measles vaccine in five regions in 2005, 2015 and 2025.

Overall, coverage improved in most regions, and the differences between them became much smaller. The West had the highest rate throughout, while the East made the most progress.

In 2005, coverage varied widely, from 90% in the West to only 48% in the East. Over the next twenty years, the East's rate rose dramatically, by 35 percentage points, to reach 83%. The North also saw a significant increase, from 62% to 91%, overtaking the South by 2025.

The other regions showed less change. The West's already high coverage rose gradually to 95%. In contrast, the South's figure remained relatively stable, peaking at 88% in 2015 before dipping to 86%. The Central region was the only one to record a fall between 2005 and 2015, from 71% to 69%, although it recovered to 80% by 2025.

By the end of the period, all five regions had achieved coverage of at least 80%.`
  },
  {
    id: "w105",
    chart: { type: "process", title: "How drinking water is treated", steps: ["Collection from reservoir", "Screening: large debris removed", "Coagulation: chemicals added", "Sedimentation: particles settle", "Filtration through sand and gravel", "Disinfection with chlorine", "Storage in covered tanks", "Distribution to homes"] },
    prompt: "The diagram shows the process by which drinking water is treated before it reaches homes. Summarise the information by selecting and reporting the main features.",
    sample: `The diagram illustrates the stages involved in treating water so that it is safe to drink.

Overall, the process consists of eight steps, beginning with the collection of water from a reservoir and ending with its distribution to households. The water is cleaned both physically and chemically along the way.

First, water is taken from a reservoir and passed through screens, which remove large debris such as leaves and plastic. Chemicals are then added in a stage called coagulation, causing small particles to stick together. These larger particles are heavy enough to sink to the bottom during sedimentation, after which the clearer water above is moved on.

Next, the water is filtered through layers of sand and gravel to remove any remaining fine particles. It is then disinfected with chlorine to kill bacteria and other harmful micro-organisms.

Finally, the treated water is stored in covered tanks to prevent contamination, before being distributed through pipes to homes.`
  },
  {
    id: "w106",
    chart: { type: "bar", title: "Doctors per 10,000 people in five regions", unit: "doctors", labels: ["Region P", "Region Q", "Region R", "Region S", "Region T"], series: [{ name: "2005", values: [8, 15, 4, 11, 6] }, { name: "2025", values: [14, 18, 9, 10, 13] }] },
    prompt: "The bar chart shows the number of doctors per 10,000 people in five regions in 2005 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    sample: `The bar chart compares the number of doctors for every 10,000 people in five regions in 2005 and 2025.

Overall, the availability of doctors improved in four of the five regions, with Region Q having the most doctors in both years. Region S was the only area where the figure declined.

In 2005, Region Q had 15 doctors per 10,000 people, followed by Region S with 11. The remaining regions had far fewer, with Region R recording the lowest figure of just 4.

By 2025, the picture had changed considerably. The number of doctors in Region T more than doubled, from 6 to 13, and Region R also saw a significant rise to 9, although it remained the region with the fewest doctors. Region P increased from 8 to 14, overtaking Region S, whose figure fell slightly to 10. Region Q continued to lead, rising modestly to 18.

As a result, the gap between the best- and worst-served regions narrowed from 11 to 9 doctors per 10,000 people.`
  },
  {
    id: "w107",
    chart: { type: "line", title: "Monthly visitors to a national park (thousands)", unit: "thousand", labels: ["Jan", "Mar", "May", "Jul", "Sep", "Nov"], series: [{ name: "2015", values: [12, 18, 30, 45, 28, 10] }, { name: "2025", values: [20, 25, 38, 41, 36, 22] }] },
    prompt: "The line graph shows the number of visitors to a national park in different months of 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    sample: `The line graph compares the number of people who visited a national park at different times of the year in 2015 and 2025.

Overall, visitor numbers were higher in 2025 for most of the year, and the seasonal pattern became less extreme. In both years, the park was busiest in July.

In 2015, the number of visitors rose sharply from 12,000 in January to a peak of 45,000 in July, before falling steeply to just 10,000 in November. This shows a strong concentration of visitors in the summer months.

In 2025, the pattern was much more even. Visitor numbers started at 20,000 in January, climbed to 41,000 in July, which was slightly lower than the peak in 2015, and then declined more gradually to 22,000 in November. In September, for example, 36,000 people visited, compared with 28,000 ten years earlier.

In summary, while total visitor numbers grew, the park became less dependent on the summer peak.`
  },
  {
    id: "w108",
    chart: { type: "bar", title: "Main causes of death in Country E (% of all deaths)", unit: "%", labels: ["Infectious", "Heart disease", "Cancer", "Injuries", "Other"], series: [{ name: "1980", values: [40, 18, 10, 12, 20] }, { name: "2020", values: [12, 31, 19, 9, 29] }] },
    prompt: "The bar chart shows the main causes of death in Country E as a percentage of all deaths in 1980 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    sample: `The bar chart illustrates the proportion of deaths attributed to five causes in Country E in 1980 and 2020.

Overall, there was a major shift from infectious diseases to non-communicable diseases over the forty years. Infectious diseases were the leading cause of death in 1980, but heart disease had taken this position by 2020.

In 1980, infectious diseases accounted for 40% of all deaths, more than twice the share of heart disease (18%). By 2020, however, the figure for infectious diseases had fallen dramatically to 12%, while heart disease had risen to 31%, making it the single largest cause.

Cancer followed a similar upward trend, almost doubling from 10% to 19%. In contrast, the proportion of deaths caused by injuries decreased slightly from 12% to 9%. The category labelled "other" grew from 20% to 29%.

These figures reflect what is often called an epidemiological transition, as control of infections improved and chronic diseases became more common.`
  }
];
var IELTS_W2 = [
  {
    id: "w201",
    kind: "Opinion (agree/disagree)",
    prompt: "Some people believe that governments should spend more money on preventing illness than on treating people who are already ill. To what extent do you agree or disagree?",
    sample: `It is often argued that public health budgets should prioritise prevention over treatment. While I agree that prevention deserves far more investment than it currently receives, I believe it would be wrong to reduce funding for treatment, as both are essential parts of a fair health system.

There are strong reasons to increase spending on prevention. Many of the most common causes of death today, such as heart disease, diabetes and some cancers, are closely linked to lifestyle factors like smoking, poor diet and lack of exercise. Programmes that discourage smoking or make healthy food more affordable can prevent thousands of cases of disease at a fraction of the cost of treating them. Vaccination is another clear example: immunising a child against measles costs very little compared with hospital care for a child who becomes seriously ill. In the long run, therefore, prevention saves money and lives.

However, prevention cannot replace treatment. No matter how effective public health campaigns are, people will still have accidents, develop genetic conditions or fall ill for reasons beyond their control. A government that neglected hospitals in favour of prevention would be abandoning these patients, which would be both unethical and politically unacceptable. Furthermore, the benefits of prevention often take decades to appear, whereas the need for treatment is immediate.

In conclusion, I agree that governments should spend more on preventing illness, because it is cost-effective and reduces suffering. Nevertheless, this additional investment should not come at the expense of treatment. The ideal approach is to increase the overall health budget so that both prevention and care receive the resources they need.`
  },
  {
    id: "w202",
    kind: "Discussion (both views + opinion)",
    prompt: "Some people think that the best way to reduce traffic accidents is to increase the minimum legal age for driving. Others believe that better driver training is more effective. Discuss both views and give your own opinion.",
    sample: `Road accidents kill and injure large numbers of young people every year, and there is disagreement about how best to address this problem. Some argue that the minimum driving age should be raised, while others favour improving driver education. In my view, better training is the more effective long-term solution, although age restrictions can play a supporting role.

Those who support raising the driving age point out that young drivers are involved in a disproportionate number of crashes. Research suggests that the part of the brain responsible for judging risk continues to develop into the mid-twenties, which may explain why teenagers are more likely to speed or take dangerous risks. Delaying the age at which people can drive would, in theory, keep the most risk-prone drivers off the roads.

On the other hand, many experts believe the problem is inexperience rather than age itself. A new driver of thirty is also more likely to have an accident than an experienced one. Comprehensive training, including practice in difficult conditions such as night-time and heavy rain, and education about the dangers of using a phone while driving, could make all new drivers safer. In addition, raising the driving age could cause hardship in rural areas where public transport is limited and young people depend on cars to reach school or work.

Personally, I believe that improving driver training, combined with a graduated licence system that restricts new drivers from carrying passengers or driving late at night for their first year, would be more effective than simply increasing the age limit. This approach addresses the real cause of accidents while still allowing young people independence.`
  },
  {
    id: "w203",
    kind: "Problem & solution",
    prompt: "In many countries, the number of people who are overweight is increasing rapidly. What are the causes of this problem, and what measures could be taken to solve it?",
    sample: `Rising obesity rates have become a serious public health concern in both developed and developing nations. This essay will examine the main causes of this trend and suggest measures that governments and individuals could take to address it.

The first major cause is a change in diet. Processed foods and sugary drinks are now cheap, widely available and heavily advertised, particularly to children. These products are high in calories but low in nutrients, so people can consume far more energy than they need without feeling full. The second cause is a decline in physical activity. Many jobs are now office-based, people travel by car or motorbike rather than walking, and leisure time is increasingly spent in front of screens. Together, these changes mean that many people take in more energy than they use.

Several measures could help to reverse this trend. Governments could introduce taxes on sugary drinks and use the revenue to subsidise fruit and vegetables, making healthy choices more affordable. Restrictions on advertising unhealthy food to children, together with clear warning labels on packaging, would also help consumers make informed decisions. In addition, urban planning has a role: building safe pavements, cycle lanes and parks encourages people to be active as part of their daily routine. Schools are another important setting, since providing nutritious meals and daily physical education can establish healthy habits early in life.

In conclusion, obesity is caused mainly by unhealthy diets and sedentary lifestyles, which are themselves shaped by economic and environmental factors. Tackling the problem therefore requires coordinated action, including fiscal policies, regulation and investment in healthy environments, rather than relying solely on individual willpower.`
  },
  {
    id: "w204",
    kind: "Advantages & disadvantages",
    prompt: "More and more people are using online consultations with doctors instead of visiting a clinic. Do the advantages of this development outweigh the disadvantages?",
    sample: `Online medical consultations have grown rapidly in recent years, especially since the pandemic. Although this trend has some drawbacks, I believe its advantages outweigh them, provided that it is used appropriately.

The main advantage of online consultations is convenience and access. Patients no longer need to travel long distances, take time off work or wait for hours in crowded clinics. This is particularly important for people living in remote areas, where the nearest specialist may be several hours away, and for those with mobility problems. Online services can also reduce the spread of infectious diseases, since patients with minor illnesses do not need to sit in waiting rooms with vulnerable people. Furthermore, follow-up appointments for chronic conditions, such as reviewing blood pressure readings, can often be carried out effectively by video.

Nevertheless, there are clear disadvantages. A doctor cannot physically examine a patient online, which may lead to incorrect diagnoses or delays in identifying serious conditions. There are also concerns about privacy and data security, as medical information transmitted over the internet could be hacked. In addition, older people and those on low incomes may lack the devices or digital skills needed to use these services, so they risk being left behind.

On balance, I believe the benefits are greater, because these problems can be managed. Online consultations should be used for suitable cases, such as minor illnesses and routine follow-ups, while patients who need examinations are referred to clinics. If governments also invest in digital literacy and secure systems, online healthcare can make medical services more accessible for everyone.`
  },
  {
    id: "w205",
    kind: "Two-part question",
    prompt: "Many young people today are suffering from stress and anxiety. Why is this the case? What can be done to improve their mental health?",
    sample: `Mental health problems among young people appear to be increasing in many parts of the world. This essay will discuss some of the reasons for this and propose ways in which families, schools and governments can help.

One important reason is academic and economic pressure. Competition for university places and well-paid jobs has intensified, and many students feel that their future depends entirely on exam results. Long hours of study, combined with high expectations from parents, can leave little time for rest or hobbies. Another factor is social media. Although it allows young people to stay connected, it also exposes them to constant comparison with others' apparently perfect lives, as well as to online bullying. Excessive screen use late at night can also disrupt sleep, which is closely linked to emotional wellbeing.

Several steps could improve the situation. Schools could include mental health education in the curriculum, teaching students how to recognise signs of stress and where to find help. Providing trained counsellors in every school would ensure that support is available early, before problems become severe. Families also play a key role: parents who talk openly about feelings and set realistic expectations can reduce pressure on their children. At the national level, governments should make mental health services affordable and reduce the stigma that discourages many young people from seeking help.

In conclusion, the rise in stress and anxiety among young people is largely caused by academic pressure and the effects of social media. Addressing it requires a combination of education, accessible professional support and changes in attitudes at home and in society.`
  },
  {
    id: "w206",
    kind: "Opinion (agree/disagree)",
    prompt: "University education should be free for all students. To what extent do you agree or disagree?",
    sample: `Whether university education should be free is a subject of intense debate. Although I recognise the arguments in favour, I disagree that it should be free for everyone, and I believe a system of targeted support is fairer and more sustainable.

Supporters of free higher education argue that it promotes equal opportunity. When fees are high, talented students from poor families may be unable to attend university, which wastes their potential and reinforces inequality. Moreover, society as a whole benefits from a highly educated workforce, since graduates contribute to economic growth, innovation and public services such as health care. From this perspective, education is a public good that should be funded by the state.

However, making university completely free has significant drawbacks. Higher education is expensive, and paying for it entirely through taxes means that people who never attend university, many of whom earn less than graduates, subsidise those who will later enjoy higher incomes. In addition, when funding is limited, free tuition may lead to overcrowded classes and lower quality, or force governments to restrict the number of places available.

In my opinion, a better approach is to combine moderate fees with generous scholarships and income-contingent loans. Students from low-income families would receive grants covering both tuition and living costs, while others would repay loans only once they earn above a certain salary. Scholarships such as Indonesia's LPDP show how public funds can be directed towards capable students who need support.

In conclusion, while access to university should not depend on family wealth, I believe free education for all is not the most effective way to achieve this goal.`
  },
  { id: "w207", kind: "Opinion (agree/disagree)", prompt: "The best way to improve public health is to increase the number of sports facilities. To what extent do you agree or disagree?", outline: "Posisi: tidak sepenuhnya setuju.\nP1 (setuju sebagian): fasilitas olahraga mendorong aktivitas fisik \u2192 menekan obesitas & PTM; contoh taman kota/car free day.\nP2 (keberatan): fasilitas sering dipakai orang yang sudah aktif; faktor lain lebih besar \u2014 pola makan, rokok, sanitasi, akses layanan primer.\nP3 (alternatif): kebijakan gabungan \u2014 pajak gula, kawasan tanpa rokok, sekolah sehat, tata kota ramah pejalan kaki.\nKesimpulan: fasilitas olahraga berguna tetapi bukan cara terbaik; perlu strategi multisektor." },
  { id: "w208", kind: "Discussion (both views + opinion)", prompt: "Some people believe that unhealthy foods should be banned in schools, while others think children should learn to make their own choices. Discuss both views and give your opinion.", outline: "Pendahuluan: parafrase + opini (larangan di sekolah + edukasi gizi).\nView 1 (larangan): anak belum matang mengambil keputusan; sekolah tempat pembentukan kebiasaan; menekan obesitas anak.\nView 2 (kebebasan): belajar memilih penting untuk hidup dewasa; larangan bisa memicu anak membeli di luar gerbang.\nOpini: batasi makanan tidak sehat di kantin + kurikulum gizi + libatkan orang tua.\nKesimpulan." },
  { id: "w209", kind: "Problem & solution", prompt: "In many cities, air pollution has reached dangerous levels. What problems does this cause, and what solutions can you suggest?", outline: "Masalah: penyakit pernapasan (ISPA, asma), kardiovaskular, kematian dini; produktivitas turun; beban biaya kesehatan.\nSolusi pemerintah: transportasi publik, standar emisi kendaraan & industri, uji emisi, energi terbarukan, ruang hijau.\nSolusi individu: kurangi kendaraan pribadi, masker saat polusi tinggi, pantau indeks kualitas udara.\nContoh: hari bebas kendaraan, zona emisi rendah.\nKesimpulan: perlu kebijakan tegas + perubahan perilaku." },
  { id: "w210", kind: "Advantages & disadvantages", prompt: "An increasing number of students choose to study abroad. Do the advantages of this outweigh the disadvantages?", outline: "Opini: kelebihan lebih besar.\nKelebihan: kualitas pendidikan & riset, kemampuan bahasa, jejaring internasional, kemandirian, transfer pengetahuan saat kembali (contoh alumni beasiswa).\nKekurangan: biaya tinggi, culture shock & kesepian, brain drain.\nMitigasi: beasiswa dengan kewajiban kembali (LPDP), dukungan kampus untuk mahasiswa internasional.\nKesimpulan." },
  { id: "w211", kind: "Two-part question", prompt: "In some countries, people are living longer than ever before. What problems does this cause for individuals and society? How can these problems be solved?", outline: "Masalah: beban pensiun & layanan kesehatan, kekurangan tenaga kerja, penyakit kronis & demensia, kesepian lansia.\nSolusi: usia pensiun fleksibel, asuransi kesehatan & perawatan jangka panjang, layanan primer berbasis komunitas, gaya hidup sehat sejak muda, teknologi bantu.\nKesimpulan: harapan hidup panjang adalah keberhasilan; perlu persiapan sistem." },
  { id: "w212", kind: "Opinion (agree/disagree)", prompt: "Governments should make it illegal for people to smoke in all public places. To what extent do you agree or disagree?", outline: "Posisi: sangat setuju.\nArgumen 1: melindungi perokok pasif (anak, pekerja).\nArgumen 2: mengubah norma sosial, membantu perokok berhenti, menekan inisiasi remaja.\nKontra: kebebasan pribadi & dampak ekonomi warung/kafe \u2192 bantahan: kesehatan publik > kebebasan merugikan orang lain; bukti bisnis tetap berjalan.\nKesimpulan + saran penegakan hukum." },
  { id: "w213", kind: "Discussion (both views + opinion)", prompt: "Some people say that the main environmental problem of our time is the loss of particular species of plants and animals. Others say that there are more important environmental problems. Discuss both views and give your opinion.", outline: "View 1: hilangnya keanekaragaman hayati mengganggu ekosistem, pangan, obat-obatan.\nView 2: perubahan iklim & polusi lebih mendesak dan juga penyebab kepunahan.\nOpini: perubahan iklim akar masalah; keduanya saling terkait (One Health).\nKesimpulan." },
  { id: "w214", kind: "Two-part question", prompt: "Nowadays many people work long hours and have little free time. Why is this happening? What effects does it have on individuals and families?", outline: "Sebab: biaya hidup, persaingan kerja, teknologi membuat kerja tanpa batas waktu, budaya lembur.\nDampak individu: stres, burnout, kurang tidur, penyakit.\nDampak keluarga: waktu bersama berkurang, pengasuhan anak terganggu.\nKesimpulan + saran singkat (hak untuk disconnect, kerja fleksibel)." },
  { id: "w215", kind: "Advantages & disadvantages", prompt: "Some countries are encouraging people to use artificial intelligence to diagnose diseases. Do the advantages of this development outweigh the disadvantages?", outline: "Kelebihan: cepat, akurat untuk citra (rontgen, retina), membantu daerah kekurangan dokter, skrining massal.\nKekurangan: bias data, kesalahan tanpa akuntabilitas jelas, privasi, ketergantungan berlebih.\nOpini: lebih banyak manfaat bila AI sebagai alat bantu dokter, dengan regulasi & validasi lokal.\nKesimpulan." },
  { id: "w216", kind: "Opinion (agree/disagree)", prompt: "Some people believe that it is the responsibility of individuals, not governments, to look after their own health. To what extent do you agree or disagree?", outline: "Posisi: tidak setuju \u2014 tanggung jawab bersama.\nArgumen individu: pilihan gaya hidup memang personal.\nArgumen pemerintah: determinan sosial (pendapatan, lingkungan, pendidikan) di luar kendali individu; air bersih, vaksin, regulasi makanan butuh negara.\nContoh: JKN, cukai rokok.\nKesimpulan." }
];
var IELTS_P1 = [
  { id: "p101", topic: "Work or Study", questions: ["Do you work or are you a student?", "What do you like most about your studies or job?", "Is there anything you would like to change about it?", "Do you plan to continue studying in the future?"] },
  { id: "p102", topic: "Hometown", questions: ["Where is your hometown?", "What do you like about living there?", "Has your hometown changed much in recent years?", "Would you recommend it to tourists? Why?"] },
  { id: "p103", topic: "Health & Exercise", questions: ["How do you usually keep fit?", "Did you do much sport when you were a child?", "Do you think people in your country are healthier than in the past?", "What is one healthy habit you would like to start?"] },
  { id: "p104", topic: "Food", questions: ["What kind of food do you like to eat?", "Do you prefer eating at home or in restaurants?", "Is there any food you disliked as a child but like now?", "Do you think it is important to eat breakfast?"] },
  { id: "p105", topic: "Sleep", questions: ["How many hours do you usually sleep?", "Do you ever take a nap during the day?", "What do you do if you can't fall asleep?", "Do you think people sleep less nowadays than in the past?"] },
  { id: "p106", topic: "Mobile Phones", questions: ["How often do you use your mobile phone?", "What do you mainly use it for?", "Could you live without a phone for a week?", "Do you think children should have smartphones?"] },
  { id: "p107", topic: "Weather", questions: ["What's the weather like where you live?", "What is your favourite kind of weather?", "Does the weather affect your mood?", "Has the weather in your country changed in recent years?"] },
  { id: "p108", topic: "Reading", questions: ["Do you like reading?", "What kinds of books do you read?", "Do you prefer printed books or e-books?", "Did your parents read to you when you were young?"] },
  { id: "p109", topic: "Transport", questions: ["How do you usually travel to work or school?", "Is public transport good in your city?", "Do you prefer travelling by car or by train?", "What would make you use public transport more often?"] },
  { id: "p110", topic: "Friends", questions: ["Do you prefer having a few close friends or many friends?", "How often do you meet your friends?", "What do you usually do together?", "Is it easy to make new friends as an adult?"] },
  { id: "p111", topic: "Music", questions: ["What kind of music do you enjoy?", "Do you listen to music while studying?", "Have you ever learned to play an instrument?", "Is traditional music still popular in your country?"] },
  { id: "p112", topic: "Holidays", questions: ["What do you usually do during holidays?", "Do you prefer relaxing or active holidays?", "Where did you go on your last holiday?", "Would you like to travel abroad in the future?"] }
];
var IELTS_P2 = [
  { id: "p201", card: "Describe a time when you helped someone who was ill.", bullets: ["who the person was", "what was wrong with them", "what you did to help"], explain: "and explain how you felt about helping them.", p3: ["Who should be responsible for caring for elderly people: families or the government?", "Why do some people choose to become nurses or doctors?", "How has health care in your country changed in the last twenty years?"] },
  { id: "p202", card: "Describe a healthy habit you have.", bullets: ["what the habit is", "when you started it", "how often you do it"], explain: "and explain why you think it is good for you.", p3: ["Why do many people find it hard to change unhealthy habits?", "Should governments tax unhealthy food and drinks?", "How can schools encourage children to live healthily?"] },
  { id: "p203", card: "Describe a teacher who influenced you.", bullets: ["who the teacher was", "what subject they taught", "what they were like"], explain: "and explain how they influenced you.", p3: ["What qualities make a good teacher?", "Will technology replace teachers in the future?", "Should teachers be paid more?"] },
  { id: "p204", card: "Describe a place in your city where people go to relax.", bullets: ["where it is", "what people do there", "how often you go there"], explain: "and explain why it is a good place to relax.", p3: ["Why are green spaces important in cities?", "Do people today have less free time than in the past?", "How could cities be designed to be healthier?"] },
  { id: "p205", card: "Describe a goal you hope to achieve in the future.", bullets: ["what the goal is", "why you chose it", "what you are doing to achieve it"], explain: "and explain how you will feel when you achieve it.", p3: ["Is it important for young people to set goals?", "Why do some people give up on their goals?", "Do you think success depends more on hard work or luck?"] },
  { id: "p206", card: "Describe a piece of technology you find useful.", bullets: ["what it is", "when you got it", "what you use it for"], explain: "and explain why it is useful to you.", p3: ["How has technology changed the way people communicate?", "Are there any disadvantages to relying on technology?", "How might technology change health care in the future?"] },
  { id: "p207", card: "Describe a time when you learned something new.", bullets: ["what you learned", "when and where you learned it", "who taught you"], explain: "and explain how you felt about learning it.", p3: ["Is it easier for children or adults to learn new skills?", "What are the advantages of online learning?", "Should people keep learning throughout their lives?"] },
  { id: "p208", card: "Describe a problem in your community that you would like to solve.", bullets: ["what the problem is", "who it affects", "why it exists"], explain: "and explain how you would solve it.", p3: ["Whose responsibility is it to solve local problems?", "How can ordinary citizens influence government decisions?", "Why do some people not get involved in their community?"] },
  { id: "p209", card: "Describe a book or article you read that taught you something important.", bullets: ["what it was", "when you read it", "what it was about"], explain: "and explain what you learned from it.", p3: ["Do people read less nowadays?", "How can parents encourage children to read?", "Is it important to read news every day?"] },
  { id: "p210", card: "Describe a journey you remember well.", bullets: ["where you went", "how you travelled", "who you went with"], explain: "and explain why you remember it.", p3: ["Why do people enjoy travelling?", "What are the effects of tourism on local communities?", "Should flying be more expensive to protect the environment?"] },
  { id: "p211", card: "Describe a person you admire who works in health or science.", bullets: ["who the person is", "what they do", "how you know about them"], explain: "and explain why you admire them.", p3: ["Why are scientists important to society?", "Should governments spend more on scientific research?", "How can young people be encouraged to study science?"] },
  { id: "p212", card: "Describe an occasion when you had to wait a long time.", bullets: ["when and where it was", "what you were waiting for", "what you did while waiting"], explain: "and explain how you felt.", p3: ["Are people today less patient than in the past?", "How could waiting times in hospitals be reduced?", "Is patience an important quality for success?"] },
  { id: "p213", card: "Describe a successful project you worked on in a team.", bullets: ["what the project was", "who was in the team", "what your role was"], explain: "and explain why it was successful.", p3: ["What makes a good team leader?", "Is it better to work alone or in a team?", "How do schools teach teamwork?"] },
  { id: "p214", card: "Describe a website or app you use to learn English.", bullets: ["what it is", "how you found it", "how often you use it"], explain: "and explain how it helps you.", p3: ["Why is English so widely learned around the world?", "Will translation apps make learning languages unnecessary?", "What is the best age to start learning a foreign language?"] },
  { id: "p215", card: "Describe a traditional festival in your country.", bullets: ["what the festival is", "when it takes place", "what people do"], explain: "and explain why it is important to people.", p3: ["Why is it important to preserve traditions?", "How has globalisation affected local cultures?", "Should young people be required to learn about their cultural heritage?"] },
  { id: "p216", card: "Describe a time you received good advice.", bullets: ["what the advice was", "who gave it to you", "why they gave it"], explain: "and explain how it helped you.", p3: ["Who do young people usually ask for advice?", "Is advice from the internet reliable?", "Why do some people refuse to take advice?"] }
];

// src/vocabdrill.js
var posKey = (p) => String(p || "").split(/[ ,/]/)[0].toLowerCase();
var rawChunks = (s) => String(s || "").split(/[,;]/).map((x) => x.trim()).filter(Boolean);
var chunks = (s) => String(s || "").toLowerCase().split(/[,;]/).map((x) => x.trim()).filter(Boolean);
var escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function buildVocabItems(bank) {
  const vocab = bank.vocab;
  const byPos = {};
  vocab.forEach((v) => (byPos[posKey(v.pos)] = byPos[posKey(v.pos)] || []).push(v));
  function pickDistractors2(v, n, ok, salt) {
    const rnd = seeded(parseInt(hash(salt + v.id), 36));
    const same = shuffle((byPos[posKey(v.pos)] || []).filter((x) => x !== v && x.topic === v.topic), rnd);
    const samePos = shuffle((byPos[posKey(v.pos)] || []).filter((x) => x !== v && x.topic !== v.topic), rnd);
    const out = [];
    for (const x of same.concat(samePos)) {
      if (out.length >= n) break;
      if (ok(x, out)) out.push(x);
    }
    return out.length === n ? out : null;
  }
  const expl = (v) => v.w + " (" + v.pos + "): " + v.m + (v.ex ? ". Contoh: " + v.ex : "") + (v.syn ? " \xB7 Sinonim: " + v.syn : "");
  for (const v of vocab) {
    const vm = chunks(v.m);
    const dm = pickDistractors2(v, 3, (x, out) => x.m !== v.m && !chunks(x.m).some((c) => vm.includes(c)) && !out.some((o) => o.m === x.m), "vm");
    if (dm) bank.add("vocabMeaning", { id: "vm-" + v.id, kind: "mcq", prompt: "Apa arti \xAB" + v.w + "\xBB (" + v.pos + ")?", options: [v.m].concat(dm.map((x) => x.m)), answer: 0, explanation: expl(v), topic: v.topic, word: v.w });
    const dr = pickDistractors2(v, 3, (x, out) => x.w.toLowerCase() !== v.w.toLowerCase() && !chunks(x.m).some((c) => vm.includes(c)) && !out.some((o) => o.w === x.w), "vr");
    if (dr) bank.add("vocabReverse", { id: "vr-" + v.id, kind: "mcq", prompt: "Kata bahasa Inggris untuk \xAB" + v.m + "\xBB?", options: [v.w].concat(dr.map((x) => x.w)), answer: 0, explanation: expl(v), topic: v.topic, word: v.w });
    const syns = chunks(v.syn);
    if (syns.length) {
      const target = syns[0];
      const banned = new Set(syns.concat([v.w.toLowerCase()]));
      const ds = pickDistractors2(v, 3, (x, out) => {
        const xs = chunks(x.syn);
        if (!xs.length) return false;
        if (banned.has(xs[0]) || xs.some((s) => banned.has(s)) || banned.has(x.w.toLowerCase())) return false;
        if (chunks(x.m).some((c) => vm.includes(c))) return false;
        return !out.some((o) => chunks(o.syn)[0] === xs[0]);
      }, "vs");
      if (ds) bank.add("vocabSyn", { id: "vs-" + v.id, kind: "mcq", prompt: "Sinonim terdekat untuk \xAB" + v.w + "\xBB?", options: [rawChunks(v.syn)[0]].concat(ds.map((x) => rawChunks(x.syn)[0])), answer: 0, explanation: expl(v), topic: v.topic, word: v.w });
    }
    if (v.ex) {
      const re = new RegExp("\\b" + escapeRe(v.w) + "\\b", "i");
      const m = v.ex.match(re);
      if (m) {
        const sentence2 = v.ex.replace(re, "_____");
        const art = (sentence2.match(/\b(a|an)\s+_____/i) || [])[1];
        const vowel = (w) => /^[aeiou]/i.test(w);
        const artOk = (w) => !art || vowel(w) === vowel(m[0]);
        const dc = pickDistractors2(v, 3, (x, out) => artOk(x.w) && x.w.toLowerCase() !== v.w.toLowerCase() && !new RegExp("\\b" + escapeRe(x.w) + "\\b", "i").test(v.ex) && !chunks(x.m).some((c) => vm.includes(c)) && !out.some((o) => o.w === x.w), "vc");
        const keepCase = (w) => /^[A-Z]/.test(m[0]) ? w.charAt(0).toUpperCase() + w.slice(1) : w;
        if (dc) bank.add("vocabCloze", { id: "vc-" + v.id, kind: "mcq", prompt: "Lengkapi kalimat:\n" + sentence2, options: [keepCase(m[0])].concat(dc.map((x) => keepCase(x.w))), answer: 0, explanation: expl(v), topic: v.topic, word: v.w });
      }
    }
  }
}

// src/bank.js
function shuffleOptions(it) {
  const rnd = seeded(parseInt(hash("opt" + it.id), 36));
  const order = shuffle(it.options.map((_, i) => i), rnd);
  it.options = order.map((i) => it.options[i]);
  it.answer = order.indexOf(it.answer);
}
var TYPE_INFO = {
  itpA: { name: "Part A \xB7 Dialog Pendek", skill: "listening", fmt: "itp", desc: "Dua orang bercakap singkat, lalu narator bertanya maksudnya.", set: 10 },
  itpB: { name: "Part B \xB7 Percakapan Panjang", skill: "listening", fmt: "itp", desc: "Percakapan 1\u20132 menit dengan 3\u20134 soal.", groups: 2 },
  itpC: { name: "Part C \xB7 Kuliah / Talk", skill: "listening", fmt: "itp", desc: "Kuliah singkat dengan 4 soal.", groups: 2 },
  lcr: { name: "Listen and Choose a Response", skill: "listening", fmt: "ibt", desc: "Dengar satu kalimat, pilih balasan paling tepat.", set: 10 },
  conv: { name: "Listen to a Conversation", skill: "listening", fmt: "ibt", desc: "Percakapan kampus, 3 soal.", groups: 2 },
  ann: { name: "Listen to an Announcement", skill: "listening", fmt: "ibt", desc: "Pengumuman kampus, 2 soal.", groups: 2 },
  talk: { name: "Listen to an Academic Talk", skill: "listening", fmt: "ibt", desc: "Kuliah singkat, 4 soal.", groups: 1 },
  dict: { name: "Dikte", skill: "listening", fmt: "both", desc: "Dengarkan kalimat, ketik ulang persis.", set: 10 },
  structure: { name: "Structure \xB7 Sentence Completion", skill: "structure", fmt: "itp", desc: "Pilih bagian yang melengkapi kalimat.", set: 10 },
  errorid: { name: "Written Expression \xB7 Cari Kesalahan", skill: "structure", fmt: "itp", desc: "Klik bagian kalimat yang salah.", set: 10 },
  reading: { name: "Reading Comprehension (ITP)", skill: "reading", fmt: "itp", desc: "Bacaan akademik \xB1350 kata, 10 soal.", groups: 1 },
  academic: { name: "Read an Academic Passage", skill: "reading", fmt: "ibt", desc: "Bacaan akademik, 5 soal.", groups: 1 },
  ctw: { name: "Complete the Words", skill: "reading", fmt: "ibt", desc: "Lengkapi huruf yang hilang pada paragraf.", set: 2 },
  daily: { name: "Read in Daily Life", skill: "reading", fmt: "ibt", desc: "Email, pengumuman, pesan singkat.", groups: 2 },
  bas: { name: "Build a Sentence", skill: "writing", fmt: "ibt", desc: "Susun potongan kata menjadi kalimat.", set: 10 },
  email: { name: "Write an Email", skill: "writing", fmt: "ibt", desc: "Email \xB17 menit untuk situasi nyata.", set: 1 },
  disc: { name: "Write for an Academic Discussion", skill: "writing", fmt: "ibt", desc: "Tanggapi diskusi kelas daring \xB110 menit.", set: 1 },
  lar: { name: "Listen and Repeat", skill: "speaking", fmt: "ibt", desc: "Dengar kalimat lalu tirukan (rekam).", set: 7 },
  interview: { name: "Take an Interview", skill: "speaking", fmt: "ibt", desc: "4 pertanyaan, jawab \xB145 detik tanpa persiapan.", set: 4 },
  tenseFill: { name: "Tense \xB7 Pilih Bentuk yang Benar", skill: "tense", fmt: "both", desc: "Lengkapi kalimat dengan bentuk kata kerja yang tepat.", set: 10 },
  tenseType: { name: "Tense \xB7 Ketik Bentuk Kata Kerja", skill: "tense", fmt: "both", desc: "Ketik sendiri bentuk kata kerjanya \u2014 lebih menantang.", set: 10 },
  tenseId: { name: "Tense \xB7 Tebak Tense", skill: "tense", fmt: "both", desc: "Kenali tense dari frasa kata kerja yang disorot.", set: 10 },
  tenseSignal: { name: "Tense \xB7 Kata Penanda Waktu", skill: "tense", fmt: "both", desc: "Hubungkan penanda waktu dengan tense-nya.", set: 10 },
  irregular: { name: "Kata Kerja Tak Beraturan (V1\u2013V2\u2013V3)", skill: "tense", fmt: "both", desc: "Ketik bentuk V2 dan V3.", set: 10 },
  ieltsL: { name: "IELTS Listening \xB7 Section", skill: "listening", fmt: "ielts", desc: "Form/note completion & pilihan ganda (Part 1\u20134), aksen bisa diatur ke UK.", groups: 1 },
  ieltsR: { name: "IELTS Academic Reading", skill: "reading", fmt: "ielts", desc: "TRUE/FALSE/NOT GIVEN, YES/NO/NOT GIVEN, matching headings, isian, pilihan ganda.", groups: 1 },
  ieltsW1: { name: "IELTS Writing Task 1 (grafik)", skill: "writing", fmt: "ielts", desc: "Deskripsikan grafik/tabel/proses minimal 150 kata dalam 20 menit.", set: 1 },
  ieltsW2: { name: "IELTS Writing Task 2 (esai)", skill: "writing", fmt: "ielts", desc: "Esai argumentatif minimal 250 kata dalam 40 menit.", set: 1 },
  ieltsS1: { name: "IELTS Speaking Part 1", skill: "speaking", fmt: "ielts", desc: "Pertanyaan ringan tentang diri dan keseharian.", set: 4 },
  ieltsS2: { name: "IELTS Speaking Part 2 (cue card)", skill: "speaking", fmt: "ielts", desc: "1 menit persiapan, bicara 1\u20132 menit.", set: 1 },
  ieltsS3: { name: "IELTS Speaking Part 3", skill: "speaking", fmt: "ielts", desc: "Diskusi abstrak lanjutan dari topik Part 2.", set: 3 },
  vocabMeaning: { name: "Kosakata \xB7 Tebak Arti", skill: "vocab", fmt: "both", desc: "Pilih arti bahasa Indonesia yang tepat.", set: 10 },
  vocabReverse: { name: "Kosakata \xB7 Inggris-nya Apa?", skill: "vocab", fmt: "both", desc: "Dari arti Indonesia, pilih kata Inggris-nya.", set: 10 },
  vocabSyn: { name: "Kosakata \xB7 Sinonim", skill: "vocab", fmt: "both", desc: "Pilih sinonim terdekat \u2014 penting untuk paraphrase IELTS & soal vocab TOEFL.", set: 10 },
  vocabCloze: { name: "Kosakata \xB7 Lengkapi Kalimat", skill: "vocab", fmt: "both", desc: "Pilih kata yang pas untuk kalimat rumpang.", set: 10 }
};
var SKILLS = {
  listening: { name: "Listening", icon: "headphones", types: ["itpA", "itpB", "itpC", "lcr", "conv", "ann", "talk", "ieltsL", "dict"] },
  structure: { name: "Structure", icon: "puzzle", types: ["structure", "errorid"] },
  reading: { name: "Reading", icon: "book", types: ["reading", "academic", "ctw", "daily", "ieltsR"] },
  writing: { name: "Writing", icon: "pen", types: ["bas", "email", "disc", "ieltsW1", "ieltsW2"] },
  speaking: { name: "Speaking", icon: "mic", types: ["lar", "interview", "ieltsS1", "ieltsS2", "ieltsS3"] },
  vocab: { name: "Kosakata", icon: "cards", types: ["vocabMeaning", "vocabReverse", "vocabSyn", "vocabCloze"] },
  tense: { name: "Tense", icon: "clock", types: ["tenseFill", "tenseType", "tenseId", "tenseSignal", "irregular"] }
};
var QTYPE_LABEL = { main: "Ide pokok", detail: "Detail", vocab: "Kosakata", ref: "Rujukan", infer: "Inferensi", purpose: "Tujuan penulis", not: "EXCEPT/NOT", org: "Organisasi" };
var Bank = class {
  constructor() {
    this.vocab = parseVocab();
    this.idioms = parseIdioms();
    this.irregular = parseIrregular();
    this.grammar = GRAMMAR;
    this.byId = /* @__PURE__ */ new Map();
    this.types = {};
    this.groups = {};
    this.build();
  }
  add(type, item) {
    item.type = type;
    if (item.kind === "mcq" && !item.fixedOrder) shuffleOptions(item);
    item.skill = item.skill || TYPE_INFO[type].skill;
    (this.types[type] = this.types[type] || []).push(item);
    if (!this.byId.has(item.id)) this.byId.set(item.id, item);
    return item;
  }
  addGroup(type, group, items) {
    (this.groups[type] = this.groups[type] || []).push({ group, items });
    items.forEach((it) => {
      it.group = group;
      this.add(type, it);
    });
  }
  build() {
    for (const [id, script, q, o, a, e] of PART_A.concat(PART_A2, PART_A3))
      this.add("itpA", { id, kind: "mcq", script, prompt: q, options: o, answer: a, explanation: e, topic: "Part A", speakQuestion: true });
    for (const L of LONG_LISTENING.concat(LONG_LISTENING2)) {
      const type = { B: "itpB", C: "itpC", conv: "conv", ann: "ann" }[L.part];
      const group = { id: L.id, kind: "audio", title: L.title, script: L.script };
      this.addGroup(type, group, L.questions.map((q, i) => ({ id: L.id + "-q" + (i + 1), kind: "mcq", prompt: q.q, options: q.o, answer: q.a, explanation: q.e, topic: type, speakQuestion: type === "itpB" || type === "itpC" })));
      if (L.part === "C") {
        const g2 = { id: L.id + "t", kind: "audio", title: L.title, script: L.script };
        this.addGroup("talk", g2, L.questions.map((q, i) => ({ id: L.id + "t-q" + (i + 1), kind: "mcq", prompt: q.q, options: q.o, answer: q.a, explanation: q.e, topic: "talk" })));
      }
    }
    for (const [id, line, o, a, e] of LCR.concat(LCR2, LCR3))
      this.add("lcr", { id, kind: "mcq", script: line, prompt: "Pilih respons yang paling tepat.", options: o, answer: a, explanation: e, topic: "lcr", hideScript: true });
    for (const [id, sentence2, o, a, topic, e] of STRUCTURE.concat(STRUCTURE2, STRUCTURE3))
      this.add("structure", { id, kind: "mcq", prompt: sentence2, options: o, answer: a, explanation: e, topic });
    for (const [id, sentence2, ans, topic, e] of ERRORID.concat(ERRORID2, ERRORID3))
      this.add("errorid", { id, kind: "errorid", sentence: sentence2, answer: ans, explanation: e, topic });
    for (const R of READING.concat(READING2, READING3)) {
      const group = { id: R.id, kind: "passage", title: R.title, text: R.text, topic: R.topic };
      this.addGroup("reading", group, R.questions.map((q, i) => ({ id: R.id + "-q" + (i + 1), kind: "mcq", prompt: q.q, options: q.o, answer: q.a, explanation: q.e, topic: q.t })));
      const pick = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((i) => R.questions[i] && ["main", "detail", "vocab", "infer", "ref"].includes(R.questions[i].t)).slice(0, 5);
      const g2 = { id: R.id + "a", kind: "passage", title: R.title, text: R.text, topic: R.topic };
      this.addGroup("academic", g2, pick.map((i) => {
        const q = R.questions[i];
        return { id: R.id + "a-q" + (i + 1), kind: "mcq", prompt: q.q, options: q.o, answer: q.a, explanation: q.e, topic: q.t };
      }));
    }
    for (const D of DAILY.concat(DAILY2)) {
      const group = { id: D.id, kind: "passage", title: D.kind + " \xB7 " + D.title, text: D.text, small: true };
      this.addGroup("daily", group, D.questions.map((q, i) => ({ id: D.id + "-q" + (i + 1), kind: "mcq", prompt: q.q, options: q.o, answer: q.a, explanation: q.e, topic: "daily" })));
    }
    for (const C of CTW.concat(CTW2)) this.add("ctw", { id: C.id, kind: "ctw", text: C.text, title: C.topic, topic: "ctw" });
    for (const [id, ctx2, ans] of BAS.concat(BAS2)) this.add("bas", { id, kind: "bas", context: ctx2, answer: ans, topic: "bas" });
    for (const S of LAR.concat(LAR2)) S.sentences.forEach((s, i) => this.add("lar", { id: S.id + "-" + (i + 1), kind: "lar", sentence: s, title: S.title, setId: S.id, topic: "lar" }));
    for (const I of INTERVIEW.concat(INTERVIEW2)) I.questions.forEach((q, i) => this.add("interview", { id: I.id + "-" + (i + 1), kind: "interview", question: q, intro: i === 0 ? I.intro : "", title: I.topic, setId: I.id, topic: "interview" }));
    for (const E of EMAIL.concat(EMAIL2)) this.add("email", { id: E.id, kind: "write", mode: "email", situation: E.situation, tasks: E.tasks, sample: E.sample, minutes: 7, minWords: 80, topic: "email" });
    for (const D of DISCUSSION.concat(DISCUSSION2)) this.add("disc", { id: D.id, kind: "write", mode: "disc", professor: D.professor, question: D.question, posts: D.posts, sample: D.sample, minutes: 10, minWords: 100, topic: "disc" });
    const dicts = [];
    for (const S of LAR.concat(LAR2)) S.sentences.forEach((s, i) => dicts.push({ id: "dx-" + S.id + "-" + (i + 1), sentence: s }));
    for (const v of this.vocab) {
      const n = v.ex.split(/\s+/).length;
      if (v.ex && n >= 5 && n <= 11) dicts.push({ id: "dx-" + v.id, sentence: v.ex });
    }
    for (const d of dicts) this.add("dict", { id: d.id, kind: "dict", sentence: d.sentence, topic: "dict" });
    buildTenseItems(this);
    this.buildIelts();
    buildVocabItems(this);
  }
  buildIelts() {
    const GAP_L = "Tulis NO MORE THAN TWO WORDS AND/OR A NUMBER.";
    for (const L of IELTS_LISTENING) {
      const group = { id: L.id, kind: "audio", title: L.title, script: L.script, part: L.part };
      this.addGroup("ieltsL", group, L.questions.map((q, i) => {
        const base = { id: L.id + "-q" + (i + 1), explanation: q.e, topic: q.k === "gap" ? "ielts-gap" : "ielts-mcq" };
        if (q.k === "gap") return Object.assign(base, { kind: "typein", prompt: q.q, answer: q.a, alts: q.alts || [], cmp: "gap", instr: GAP_L, placeholder: "jawaban\u2026" });
        return Object.assign(base, { kind: "mcq", prompt: q.q, options: q.o, answer: q.a });
      }));
    }
    const TF = { T: 0, F: 1, NG: 2, Y: 0, N: 1 };
    for (const R of IELTS_READING) {
      const group = { id: R.id, kind: "passage", title: R.title, text: R.text, letters: true };
      const roman = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"];
      this.addGroup("ieltsR", group, R.questions.map((q, i) => {
        const base = { id: R.id + "-q" + (i + 1), explanation: q.e, topic: "ielts-" + q.k };
        if (q.k === "tfng") return Object.assign(base, { kind: "mcq", fixedOrder: true, prompt: "Do the following statements agree with the information in the passage?\n" + q.q, options: ["TRUE", "FALSE", "NOT GIVEN"], answer: TF[q.a] });
        if (q.k === "ynng") return Object.assign(base, { kind: "mcq", fixedOrder: true, prompt: "Do the following statements agree with the views of the writer?\n" + q.q, options: ["YES", "NO", "NOT GIVEN"], answer: TF[q.a] });
        if (q.k === "head") return Object.assign(base, { kind: "mcq", fixedOrder: true, prompt: "Choose the correct heading for paragraph " + q.para + ".", options: R.headings.slice(), optKeys: roman.slice(0, R.headings.length), answer: q.a });
        if (q.k === "gap") return Object.assign(base, { kind: "typein", prompt: q.q, answer: q.a, alts: q.alts || [], cmp: "gap", instr: "Lengkapi dengan kata dari bacaan (ikuti batas kata).", placeholder: "kata dari bacaan\u2026" });
        return Object.assign(base, { kind: "mcq", prompt: q.q, options: q.o, answer: q.a });
      }));
    }
    for (const T of IELTS_W1) this.add("ieltsW1", { id: T.id, kind: "write", mode: "task1", chart: T.chart, prompt: T.prompt, sample: T.sample, minutes: 20, minWords: 150, topic: "ielts-w1" });
    for (const T of IELTS_W2) this.add("ieltsW2", { id: T.id, kind: "write", mode: "task2", essayKind: T.kind, prompt: T.prompt, sample: T.sample || "", outline: T.outline || "", minutes: 40, minWords: 250, topic: "ielts-w2" });
    for (const P of IELTS_P1) P.questions.forEach((q, i) => this.add("ieltsS1", { id: P.id + "-" + (i + 1), kind: "interview", ielts: true, maxSec: 30, question: q, title: "Part 1 \xB7 " + P.topic, setId: P.id, topic: "ielts-s1" }));
    for (const P of IELTS_P2) {
      this.add("ieltsS2", { id: P.id, kind: "cuecard", card: P.card, bullets: P.bullets, explainLine: P.explain, setId: P.id, topic: "ielts-s2" });
      P.p3.forEach((q, i) => this.add("ieltsS3", { id: P.id + "-p3-" + (i + 1), kind: "interview", ielts: true, maxSec: 60, question: q, title: "Part 3 \xB7 " + P.card.replace(/^Describe /, "").replace(/\.$/, ""), setId: P.id + "-p3", topic: "ielts-s3" }));
    }
  }
  count(type) {
    return (this.types[type] || []).length;
  }
  get(id) {
    return this.byId.get(id);
  }
  // Prioritaskan item yang belum pernah dikerjakan, lalu yang paling jarang.
  rank(items, store) {
    const seen = store && store.data.seen || {};
    return shuffle(items).sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0));
  }
  rankGroups(groups, store) {
    const seen = store && store.data.seen || {};
    const score = (g) => g.items.reduce((s, it) => s + (seen[it.id] || 0), 0) / g.items.length;
    return shuffle(groups).sort((a, b) => score(a) - score(b));
  }
  buildSet(type, store, opts) {
    opts = opts || {};
    const info = TYPE_INFO[type];
    if (this.groups[type]) {
      let gs = this.rankGroups(this.groups[type], store);
      if (opts.groupId) gs = gs.filter((g) => g.group.id === opts.groupId);
      const n2 = opts.groups || info.groups || 1;
      return gs.slice(0, n2).flatMap((g) => g.items);
    }
    let items = this.types[type] || [];
    if (opts.topic) items = items.filter((it) => it.topic === opts.topic);
    if (opts.vocabTopic) items = items.filter((it) => it.topic === opts.vocabTopic);
    if (type === "lar" || type === "interview" || type === "ieltsS1" || type === "ieltsS3") {
      const sets = {};
      items.forEach((it) => (sets[it.setId] = sets[it.setId] || []).push(it));
      const seen = store && store.data.seen || {};
      const ordered = shuffle(Object.values(sets)).sort((a, b) => a.reduce((s, x) => s + (seen[x.id] || 0), 0) - b.reduce((s, x) => s + (seen[x.id] || 0), 0));
      return ordered[0] || [];
    }
    const n = opts.n || info.set || 10;
    return this.rank(items, store).slice(0, n);
  }
  // Set campuran untuk mock test
  mockITP(store, full) {
    const pick = (type, n) => this.rank(this.types[type], store).slice(0, n);
    const pickGroups = (type, n) => this.rankGroups(this.groups[type], store).slice(0, n).flatMap((g) => g.items);
    if (full) {
      return [
        { name: "Listening Comprehension", sec: "L", minutes: 35, items: [...pick("itpA", 30), ...pickGroups("itpB", 2), ...pickGroups("itpC", 3)] },
        { name: "Structure & Written Expression", sec: "S", minutes: 25, items: [...pick("structure", 15), ...pick("errorid", 25)] },
        { name: "Reading Comprehension", sec: "R", minutes: 55, items: pickGroups("reading", 5) }
      ];
    }
    return [
      { name: "Listening Comprehension", sec: "L", minutes: 12, items: [...pick("itpA", 10), ...pickGroups("itpB", 1), ...pickGroups("itpC", 1)] },
      { name: "Structure & Written Expression", sec: "S", minutes: 10, items: [...pick("structure", 6), ...pick("errorid", 10)] },
      { name: "Reading Comprehension", sec: "R", minutes: 22, items: pickGroups("reading", 2) }
    ];
  }
  mockIELTS(store) {
    const pick = (type, n) => this.rank(this.types[type], store).slice(0, n);
    const pickGroups = (type, n) => this.rankGroups(this.groups[type], store).slice(0, n).flatMap((g) => g.items);
    const byPart = (p) => this.rankGroups(this.groups.ieltsL.filter((g) => g.group.part === p), store).slice(0, 1).flatMap((g) => g.items);
    const cue = pick("ieltsS2", 1);
    const p3 = cue.length ? this.types.ieltsS3.filter((it) => it.setId === cue[0].setId + "-p3") : [];
    return [
      { name: "Listening", sec: "ielts-listening", minutes: 30, items: [1, 2, 3, 4].flatMap((p) => byPart(p)) },
      { name: "Academic Reading", sec: "ielts-reading", minutes: 60, items: pickGroups("ieltsR", 3) },
      { name: "Writing", sec: "ielts-writing", minutes: 60, items: [...pick("ieltsW1", 1), ...pick("ieltsW2", 1)] },
      { name: "Speaking", sec: "ielts-speaking", minutes: 14, items: [...this.buildSet("ieltsS1", store), ...cue, ...p3] }
    ];
  }
  mockIBT(store) {
    const pick = (type, n) => this.rank(this.types[type], store).slice(0, n);
    const pickGroups = (type, n) => this.rankGroups(this.groups[type], store).slice(0, n).flatMap((g) => g.items);
    return [
      { name: "Reading", sec: "reading", minutes: 18, items: [...pick("ctw", 1), ...pickGroups("daily", 2), ...pickGroups("academic", 1)] },
      { name: "Listening", sec: "listening", minutes: 16, items: [...pick("lcr", 8), ...pickGroups("conv", 1), ...pickGroups("ann", 1), ...pickGroups("talk", 1)] },
      { name: "Writing", sec: "writing", minutes: 23, items: [...pick("bas", 10), ...pick("email", 1), ...pick("disc", 1)] },
      { name: "Speaking", sec: "speaking", minutes: 8, items: [...this.buildSet("lar", store), ...this.buildSet("interview", store)] }
    ];
  }
};
function makeCTW(text, maxGaps) {
  maxGaps = maxGaps || 10;
  const m = text.match(/^.*?[.!?](\s|$)/);
  const first2 = m ? m[0] : "";
  const rest = text.slice(first2.length);
  const tokens = [{ t: first2 }];
  const parts = rest.split(/(\s+)/);
  let wordIdx = 0, gaps = 0;
  for (const p of parts) {
    if (!p) continue;
    if (/^\s+$/.test(p)) {
      tokens.push({ t: p });
      continue;
    }
    const mm = p.match(/^([^A-Za-z]*)([A-Za-z][A-Za-z'-]*)([^A-Za-z]*)$/);
    if (!mm) {
      tokens.push({ t: p });
      continue;
    }
    const [, pre, word, post] = mm;
    wordIdx++;
    if (gaps < maxGaps && wordIdx % 2 === 0 && word.length >= 2) {
      const keep = Math.max(1, Math.floor(word.length / 2));
      tokens.push({ t: pre });
      tokens.push({ gap: true, prefix: word.slice(0, keep), missing: word.slice(keep), full: word });
      tokens.push({ t: post });
      gaps++;
    } else tokens.push({ t: p });
  }
  return tokens.filter((x) => x.gap || x.t);
}
function parseErrorSentence(s) {
  const out = [];
  const re = /\[([A-D]):([^\]]+)\]/g;
  let last = 0, m;
  while (m = re.exec(s)) {
    if (m.index > last) out.push({ t: s.slice(last, m.index) });
    out.push({ letter: m[1], t: m[2] });
    last = re.lastIndex;
  }
  if (last < s.length) out.push({ t: s.slice(last) });
  return out;
}
function basChunks(answer) {
  const chunks2 = answer.split(" / ").map((c) => c.trim());
  const last = chunks2[chunks2.length - 1];
  const pm = last.match(/[.?!]$/);
  const punct = pm ? pm[0] : "";
  if (punct) chunks2[chunks2.length - 1] = last.slice(0, -1);
  return { chunks: chunks2, punct };
}

// src/tts.js
var FEMALE = /(female|woman|zira|samantha|victoria|karen|susan|jenny|aria|hazel|libby|sonia|serena|moira|tessa|fiona|allison|ava|joanna|kimberly|salli|emma|natasha|michelle|google us english|google uk english female)/i;
var MALE = /(male|man\b|david|mark|daniel|alex|fred|guy|george|ryan|thomas|oliver|arthur|aaron|matthew|joey|justin|brian|christopher|eric|google uk english male)/i;
var TTS = class {
  constructor(getSettings) {
    this.getSettings = getSettings;
    this.voices = [];
    this.token = 0;
    this.speaking = false;
    if (this.available()) {
      this.loadVoices();
      try {
        window.speechSynthesis.addEventListener("voiceschanged", () => this.loadVoices());
      } catch (e) {
      }
    }
  }
  available() {
    return typeof window !== "undefined" && "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance !== "undefined";
  }
  hasVoices() {
    if (!this.voices.length) this.loadVoices();
    return this.voices.length > 0;
  }
  loadVoices() {
    try {
      this.voices = window.speechSynthesis.getVoices() || [];
    } catch (e) {
      this.voices = [];
    }
  }
  englishVoices() {
    if (!this.voices.length) this.loadVoices();
    return this.voices.filter((v) => /^en([-_]|$)/i.test(v.lang || ""));
  }
  pickVoices() {
    const st = this.getSettings();
    const accent = (st.accent || "en-US").toLowerCase().replace("_", "-");
    const en = this.englishVoices();
    const acc = en.filter((v) => (v.lang || "").toLowerCase().replace("_", "-").startsWith(accent));
    const pool = acc.length ? acc : en;
    let main = pool.find((v) => v.name === st.voice) || pool.find((v) => v.default) || pool[0] || null;
    if (st.voice) {
      const chosen = en.find((v) => v.name === st.voice);
      if (chosen) main = chosen;
    }
    const female = pool.find((v) => FEMALE.test(v.name)) || en.find((v) => FEMALE.test(v.name));
    const male = pool.find((v) => MALE.test(v.name) && !FEMALE.test(v.name)) || en.find((v) => MALE.test(v.name) && !FEMALE.test(v.name));
    return { main, female: female || main, male: male || main, distinct: !!(female && male && female !== male) };
  }
  stop() {
    this.token++;
    this.speaking = false;
    if (this.available()) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {
      }
    }
  }
  // Bicara satu teks; teks panjang dipecah per kalimat (menghindari bug pemotongan Chrome).
  speak(text, opts) {
    opts = opts || {};
    if (!this.available() || !text) return Promise.resolve(false);
    const myToken = opts.keep ? this.token : ++this.token;
    if (!opts.keep) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {
      }
    }
    const st = this.getSettings();
    const v = this.pickVoices();
    const voice = opts.voice || v.main;
    const parts = String(text).match(/[^.!?]+[.!?]*["')\]]*\s*/g) || [String(text)];
    this.speaking = true;
    const run = (i) => new Promise((resolve) => {
      if (i >= parts.length || myToken !== this.token) return resolve(myToken === this.token);
      const u = new window.SpeechSynthesisUtterance(parts[i].trim());
      if (voice) {
        u.voice = voice;
        u.lang = voice.lang;
      } else u.lang = st.accent || "en-US";
      u.rate = (opts.rate || st.rate || 0.95) * (opts.rateMul || 1);
      u.pitch = opts.pitch || 1;
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve(run(i + 1));
      };
      u.onend = finish;
      u.onerror = finish;
      const timer = setTimeout(finish, 2500 + parts[i].length * 110 / (u.rate || 1));
      try {
        window.speechSynthesis.speak(u);
      } catch (e) {
        finish();
      }
    });
    return run(0).then((r) => {
      if (myToken === this.token) this.speaking = false;
      return r;
    });
  }
  // Skrip dialog: baris "W: teks". Suara pria/wanita dibedakan; jika hanya ada satu suara, nada dibedakan.
  async speakScript(script, opts) {
    opts = opts || {};
    const lines = parseScript(script);
    const v = this.pickVoices();
    const myToken = ++this.token;
    try {
      window.speechSynthesis.cancel();
    } catch (e) {
    }
    for (let i = 0; i < lines.length; i++) {
      if (myToken !== this.token) return false;
      const ln = lines[i];
      if (opts.onLine) opts.onLine(i, ln);
      const femaleSp = ln.sp === "W" || ln.sp === "R";
      const maleSp = ln.sp === "M" || ln.sp === "P";
      const voice = femaleSp ? v.female : maleSp ? v.male : v.main;
      const pitch = v.distinct ? 1 : femaleSp ? 1.25 : maleSp ? 0.8 : 1;
      this.token = myToken;
      const ok = await this.speak(ln.text, { voice, pitch, keep: true, rateMul: opts.rateMul });
      if (!ok || myToken !== this.token) return false;
      await new Promise((r) => setTimeout(r, opts.gap != null ? opts.gap : 350));
    }
    if (opts.onLine) opts.onLine(-1, null);
    return true;
  }
};
function parseScript(script) {
  return String(script).split(/\n|\|/).map((s) => s.trim()).filter(Boolean).map((s) => {
    const m = s.match(/^([WMPRN]):\s*(.*)$/);
    return m ? { sp: m[1], text: m[2] } : { sp: "N", text: s };
  });
}
var SPEAKER_LABEL = { W: "Wanita", M: "Pria", P: "Profesor", R: "Profesor", N: "Narator" };

// src/view.js
var import_obsidian2 = require("obsidian");

// src/screens/practice.js
var SEC_PER_ITEM = { itpA: 40, itpB: 45, itpC: 45, lcr: 25, conv: 45, ann: 45, talk: 45, dict: 40, structure: 37, errorid: 37, reading: 66, academic: 60, ctw: 180, daily: 50, bas: 40, email: 420, disc: 600, lar: 25, interview: 75, ieltsL: 45, ieltsR: 90, ieltsW1: 1200, ieltsW2: 2400, ieltsS1: 50, ieltsS2: 200, ieltsS3: 80, vocabMeaning: 15, vocabReverse: 15, vocabSyn: 15, vocabCloze: 20 };
var FMT_TAG = { itp: "ITP", ibt: "iBT 2026", ielts: "IELTS", both: "Umum" };
function startSet(ctx2, type, opts) {
  opts = opts || {};
  const items = opts.items || ctx2.bank.buildSet(type, ctx2.store, opts);
  if (!items.length) {
    ctx2.notify("Belum ada soal untuk tipe ini.");
    return;
  }
  const exam = opts.mode === "exam";
  const tl = exam ? items.reduce((s, it) => s + (SEC_PER_ITEM[it.type] || 45), 0) : null;
  ctx2.go("runner", { title: opts.title || TYPE_INFO[type].name, items, mode: exam ? "exam" : "practice", timeLimit: tl, type });
}
function renderPractice(ctx2, params) {
  const { root, store, bank } = ctx2;
  const skill = params.skill || "listening";
  const S = SKILLS[skill];
  const acc = store.skillAccuracy(skill);
  ctx2.header(S.name, { sub: acc.acc == null ? "Belum ada data latihan" : "Akurasi " + pct(acc.acc) + " \xB7 " + acc.n + " soal terakhir" });
  const fmt2 = store.settings.format;
  const byType = store.accuracyBy((a) => a.y, (a) => a.k === skill);
  const types = S.types.slice().sort((a, b) => rankFmt(TYPE_INFO[a].fmt, fmt2) - rankFmt(TYPE_INFO[b].fmt, fmt2));
  const errIds = Object.keys(store.data.errors).filter((id) => store.data.errors[id].k === skill && bank.get(id));
  if (errIds.length) {
    root.append(el("div", { cls: "tsh-card tsh-card-warn" }, [
      el("div", { cls: "tsh-row tsh-row-between" }, [
        el("div", {}, [el("div", { cls: "tsh-card-title" }, [iconEl("alert"), el("span", { text: "Buku kesalahan " + S.name })]), el("div", { cls: "tsh-muted", text: errIds.length + " soal yang pernah salah. Jawab benar 2\xD7 untuk menghapusnya." })]),
        btn("Ulangi kesalahan", () => startSet(ctx2, null, { items: errIds.slice(0, 15).map((id) => bank.get(id)), title: "Ulangi kesalahan \xB7 " + S.name }), "mod-cta")
      ])
    ]));
  }
  for (const type of types) {
    const info = TYPE_INFO[type];
    const st = byType[type];
    const tag = FMT_TAG[info.fmt] || "Umum";
    const count = bank.groups[type] ? bank.groups[type].length + " set" : bank.count(type) + " soal";
    const card = el("div", { cls: "tsh-card tsh-type" }, [
      el("div", { cls: "tsh-type-head" }, [
        el("div", {}, [el("div", { cls: "tsh-type-name" }, [el("span", { text: info.name }), el("span", { cls: "tsh-tag tsh-tag-" + info.fmt, text: tag })]), el("div", { cls: "tsh-muted", text: info.desc })]),
        el("div", { cls: "tsh-type-stat" }, [el("div", { cls: "tsh-type-acc", text: st ? pct(st.acc) : "\u2014" }), el("div", { cls: "tsh-muted", text: st ? st.n + " dikerjakan" : count })])
      ])
    ]);
    if (st) card.append(progress(st.acc));
    const actions = el("div", { cls: "tsh-row" }, [
      btn("Latihan", () => startSet(ctx2, type), "mod-cta", "play"),
      ["email", "disc", "lar", "interview", "ieltsW1", "ieltsW2", "ieltsS1", "ieltsS2", "ieltsS3"].includes(type) ? null : btn("Mode ujian", () => startSet(ctx2, type, { mode: "exam" }), "", "clock")
    ]);
    card.append(actions);
    if (bank.groups[type] && ["reading", "academic", "itpB", "itpC", "talk", "conv", "ieltsL", "ieltsR"].includes(type)) {
      const chips = el("div", { cls: "tsh-chips tsh-chips-sm" });
      for (const g of bank.groups[type]) {
        const done = g.items.every((it) => store.data.seen[it.id]);
        chips.append(el("button", { cls: "tsh-chip" + (done ? " is-done" : ""), text: g.group.title, title: done ? "Sudah dikerjakan" : "Belum dikerjakan", on: { click: () => startSet(ctx2, type, { groupId: g.group.id, title: g.group.title }) } }));
      }
      card.append(chips);
    }
    if (type.startsWith("vocab")) {
      const chips = el("div", { cls: "tsh-chips tsh-chips-sm" });
      const topics = {};
      bank.types[type].forEach((it) => topics[it.topic] = (topics[it.topic] || 0) + 1);
      Object.entries(topics).forEach(([t, n]) => chips.append(el("button", { cls: "tsh-chip", text: t + " (" + n + ")", on: { click: () => startSet(ctx2, type, { vocabTopic: t, n: 10, title: info.name + " \xB7 " + t }) } })));
      card.append(el("details", { cls: "tsh-details" }, [el("summary", { text: "Pilih topik (mis. Kesehatan Masyarakat, IELTS)" }), chips]));
    }
    if (type === "structure" || type === "errorid") {
      const chips = el("div", { cls: "tsh-chips tsh-chips-sm" });
      const topics = {};
      bank.types[type].forEach((it) => topics[it.topic] = (topics[it.topic] || 0) + 1);
      for (const g of bank.grammar) {
        if (!topics[g.id]) continue;
        chips.append(el("button", { cls: "tsh-chip", text: g.name + " (" + topics[g.id] + ")", on: { click: () => startSet(ctx2, type, { topic: g.id, n: 10, title: g.name }) } }));
      }
      const det = el("details", { cls: "tsh-details" }, [el("summary", { text: "Latih per pola grammar" }), chips]);
      card.append(det);
    }
    root.append(card);
  }
  if (skill === "listening") {
    root.append(el("div", { cls: "tsh-help", text: "Audio dibuat oleh suara sintetis (TTS) bawaan perangkatmu, jadi berjalan offline. Atur aksen US/UK dan kecepatan di Pengaturan. Bila perangkat punya suara pria dan wanita, keduanya dipakai untuk dialog." }));
  }
  if (skill === "speaking") {
    root.append(el("div", { cls: "tsh-help", text: "Rekaman memakai mikrofon perangkat dan tidak dikirim ke mana pun. Aktifkan 'Simpan rekaman ke vault' di Pengaturan untuk menyimpan file .webm dan mendengarkan kemajuanmu." }));
  }
}
function rankFmt(f, fmt2) {
  return f === fmt2 ? 0 : f === "both" ? 1 : 2;
}

// src/screens/insights.js
var TARGET_SEC = { structure: 37, errorid: 37, reading: 66, academic: 60, daily: 50, itpA: 40, lcr: 25, bas: 40 };
function autoInsights(ctx2) {
  const { store, bank, plugin } = ctx2;
  const out = [];
  const fmt2 = store.settings.format;
  const est = store.estimates();
  if (fmt2 === "itp" && est.itp.total) {
    const gap = store.settings.targetItp - est.itp.total;
    out.push({ text: gap > 0 ? "Butuh +" + gap + " poin lagi untuk target ITP " + store.settings.targetItp + "." : "Estimasi ITP-mu sudah melewati target " + store.settings.targetItp + ". Pertahankan!" });
  } else if (fmt2 === "ielts" && est.ielts.overall) {
    const tg = store.settings.targetIelts || 6.5, gap = tg - est.ielts.overall;
    out.push({ text: gap > 0 ? "Butuh +" + gap.toFixed(1) + " band untuk target IELTS " + tg.toFixed(1) + "." : "Estimasi IELTS sudah mencapai target " + tg.toFixed(1) + ". Cek kelayakan beasiswa!", action: gap > 0 ? { label: "Latihan IELTS", run: () => ctx2.go("ielts") } : { label: "Lihat beasiswa", run: () => ctx2.go("scholarships", {}) } });
  } else if (fmt2 === "ibt" && est.ibt.total) {
    const gap = store.settings.targetIbt - est.ibt.total;
    out.push({ text: gap > 0 ? "Butuh +" + gap.toFixed(1) + " band untuk target iBT " + store.settings.targetIbt.toFixed(1) + "." : "Estimasi band sudah mencapai target. Kerja bagus!" });
  }
  const byType = store.accuracyBy((a) => a.k === "reading" && QTYPE_LABEL[a.tp] ? "rq:" + a.tp : a.y);
  const weak = Object.entries(byType).filter(([, v]) => v.n >= 5).sort((a, b) => a[1].acc - b[1].acc)[0];
  if (weak && weak[1].acc < 0.75) {
    const [k, v] = weak;
    if (k.startsWith("rq:")) out.push({ text: "Soal Reading tipe " + QTYPE_LABEL[k.slice(3)] + " paling lemah (" + pct(v.acc) + ").", action: { label: "Latih Reading", run: () => startSet(ctx2, fmt2 === "itp" ? "reading" : "academic") } });
    else if (TYPE_INFO[k]) out.push({ text: TYPE_INFO[k].name + " paling lemah: akurasi " + pct(v.acc) + " dari " + v.n + " soal.", action: { label: "Latih sekarang", run: () => startSet(ctx2, k) } });
  }
  const gram = store.accuracyBy((a) => a.k === "structure" ? a.tp : null);
  const gw = Object.entries(gram).filter(([, v]) => v.n >= 3 && v.acc < 0.6).sort((a, b) => a[1].acc - b[1].acc)[0];
  if (gw) {
    const g = bank.grammar.find((x) => x.id === gw[0]);
    if (g) out.push({ text: "Pola " + g.name + " sering salah (" + pct(gw[1].acc) + ").", action: { label: "Pelajari pola", run: () => ctx2.go("grammar", { open: g.id }) } });
  }
  const cc = plugin.cardCounts();
  if (cc.due >= 30) out.push({ text: cc.due + " kartu menumpuk. Selesaikan ulasan dulu sebelum menambah kartu baru.", action: { label: "Ulas", run: () => ctx2.go("review", { deck: "all", mode: "en-id" }) } });
  const ret = store.retention30();
  if (ret != null && ret < 0.8) out.push({ text: "Retensi kartu 30 hari terakhir " + pct(ret) + ". Coba kurangi kartu baru per hari." });
  for (const [t, target] of Object.entries(TARGET_SEC)) {
    const v = byType[t];
    if (v && v.n >= 8 && v.avgMs / 1e3 > target * 1.2) {
      out.push({ text: TYPE_INFO[t].name + ": rata-rata " + Math.round(v.avgMs / 1e3) + " detik/soal, batas aman " + target + " detik." });
      break;
    }
  }
  if (!store.data.attempts.length && !store.data.reviews.length) out.push({ text: "Selamat datang! Mulai dengan 1 sesi flashcard dan 10 soal latihan agar estimasi skor bisa dihitung.", action: { label: "Mulai flashcard", run: () => ctx2.go("review", { deck: "all", mode: "en-id" }) } });
  return out;
}
function renderInsights(ctx2) {
  const { root, store, plugin } = ctx2;
  ctx2.header("Wawasan & Nilai", { sub: "Semua dihitung dari riwayat latihanmu di perangkat ini" });
  const est = store.estimates();
  const g = el("div", { cls: "tsh-grid tsh-grid-2" });
  root.append(g);
  const itp = est.itp;
  g.append(el("div", { cls: "tsh-card" }, [
    el("div", { cls: "tsh-card-title" }, [iconEl("target"), el("span", { text: "Estimasi TOEFL ITP" })]),
    el("div", { cls: "tsh-big", text: itp.total ? String(itp.total) : itp.partial ? itp.partial + "*" : "\u2014" }),
    el("div", { cls: "tsh-muted", text: itp.total ? "CEFR " + itp.cefr + " \xB7 target " + store.settings.targetItp : "*sementara \u2014 butuh \u226510 soal di tiap bagian" }),
    sectionRow("Listening", itp.L.scaled, itp.L.n, 31, 68),
    sectionRow("Structure", itp.S.scaled, itp.S.n, 31, 68),
    sectionRow("Reading", itp.R.scaled, itp.R.n, 31, 67)
  ]));
  const ibt = est.ibt;
  g.append(el("div", { cls: "tsh-card" }, [
    el("div", { cls: "tsh-card-title" }, [iconEl("target"), el("span", { text: "Estimasi TOEFL iBT 2026 (band 1\u20136)" })]),
    el("div", { cls: "tsh-big", text: ibt.total ? ibt.total.toFixed(1) : ibt.partial ? ibt.partial.toFixed(1) + "*" : "\u2014" }),
    el("div", { cls: "tsh-muted", text: ibt.total ? "CEFR " + ibt.cefr + " \xB7 target " + store.settings.targetIbt.toFixed(1) : "*sementara \u2014 butuh data di 4 skill" }),
    ...["reading", "listening", "writing", "speaking"].map((k) => sectionRow(SKILLS[k].name, ibt[k].band, ibt[k].n, 1, 6, true))
  ]));
  const ie = est.ielts;
  root.append(el("div", { cls: "tsh-card" }, [
    el("div", { cls: "tsh-card-title" }, [iconEl("globe"), el("span", { text: "Estimasi IELTS Academic (band 1\u20139)" })]),
    el("div", { cls: "tsh-big", text: ie.overall ? ie.overall.toFixed(1) : ie.partial ? ie.partial.toFixed(1) + "*" : "\u2014" }),
    el("div", { cls: "tsh-muted", text: ie.overall ? "CEFR " + ie.cefr + " \xB7 target " + (store.settings.targetIelts || 6.5).toFixed(1) : "*sementara \u2014 butuh data di 4 bagian IELTS" }),
    ...["listening", "reading", "writing", "speaking"].map((k) => sectionRow(SKILLS[k].name, ie[k].band, ie[k].n, 1, 9, true)),
    el("div", { cls: "tsh-row" }, [btn("Buka modul IELTS", () => ctx2.go("ielts"), "tsh-btn-small"), btn("Cek kelayakan beasiswa", () => ctx2.go("scholarships", {}), "tsh-btn-small")])
  ]));
  const ins = autoInsights(ctx2);
  if (ins.length) {
    const box = el("div", { cls: "tsh-card tsh-insight" }, [el("div", { cls: "tsh-card-title" }, [iconEl("bolt"), el("span", { text: "Wawasan otomatis" })])]);
    ins.forEach((t) => box.append(el("div", { cls: "tsh-insight-line" }, [el("span", { text: t.text }), t.action ? btn(t.action.label, t.action.run, "tsh-btn-small") : null])));
    root.append(box);
  }
  const fmt2 = store.settings.format;
  const trend = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("chart"), el("span", { text: "Tren estimasi " + ({ itp: "ITP", ibt: "iBT", ielts: "IELTS" }[fmt2] || "ITP") + " (90 hari)" })])]);
  const range = fmt2 === "itp" ? [310, 677] : fmt2 === "ielts" ? [1, 9] : [1, 6];
  const tgt = fmt2 === "itp" ? store.settings.targetItp : fmt2 === "ielts" ? store.settings.targetIelts || 6.5 : store.settings.targetIbt;
  const pts = [];
  const today2 = dayKey();
  for (let i = 89; i >= 0; i--) {
    const k = addDays(today2, -i);
    const sn = store.data.snaps[k];
    if (sn && sn[fmt2]) pts.push({ k, v: sn[fmt2] });
  }
  if (pts.length >= 2) {
    trend.append(lineChart(pts, range, tgt));
    const proj = projection(pts, tgt);
    trend.append(el("div", { cls: "tsh-muted", text: proj }));
  } else trend.append(el("div", { cls: "tsh-muted", text: "Grafik muncul setelah ada data estimasi minimal 2 hari." }));
  root.append(trend);
  const accCard = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("list"), el("span", { text: "Akurasi per tipe soal" })])]);
  const byType = store.accuracyBy((a) => a.y);
  const rows = Object.entries(byType).filter(([k]) => TYPE_INFO[k]).sort((a, b) => a[1].acc - b[1].acc);
  if (!rows.length) accCard.append(el("div", { cls: "tsh-muted", text: "Belum ada data." }));
  rows.forEach(([k, v]) => accCard.append(barRow(TYPE_INFO[k].name, v.acc, v.n + " soal \xB7 " + Math.round(v.avgMs / 1e3) + " dtk")));
  const rq = store.accuracyBy((a) => a.k === "reading" && QTYPE_LABEL[a.tp] ? a.tp : null);
  if (Object.keys(rq).length) {
    accCard.append(el("div", { cls: "tsh-subtitle", text: "Reading per jenis pertanyaan" }));
    Object.entries(rq).sort((a, b) => a[1].acc - b[1].acc).forEach(([k, v]) => accCard.append(barRow(QTYPE_LABEL[k], v.acc, v.n + " soal")));
  }
  root.append(accCard);
  const hm = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("calendar"), el("span", { text: "Aktivitas belajar (26 minggu)" })])]);
  hm.append(heatmap(store));
  const st = store.streak();
  const activeDays = Object.values(store.data.daily).filter((d) => d.xp > 0).length;
  hm.append(el("div", { cls: "tsh-muted", text: "Streak " + st.count + " hari \xB7 " + activeDays + " hari aktif \xB7 total " + store.data.xp + " XP" + (st.freezesUsed ? " \xB7 " + st.freezesUsed + " pembeku streak terpakai" : "") }));
  root.append(hm);
  const ids = plugin.deckCards("all").map((c) => c.id);
  const mat = store.countMaturity(ids);
  const vc = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("cards"), el("span", { text: "Kesehatan kosakata" })])]);
  const total = ids.length || 1;
  const stack = el("div", { cls: "tsh-stack" });
  [["mature", "Matang"], ["young", "Muda"], ["learning", "Belajar"], ["new", "Baru"]].forEach(([k, label]) => stack.append(el("div", { cls: "tsh-stack-seg is-" + k, style: { width: mat[k] / total * 100 + "%" }, title: label + ": " + mat[k] })));
  vc.append(stack);
  vc.append(el("div", { cls: "tsh-legend" }, [["mature", "Matang"], ["young", "Muda"], ["learning", "Belajar"], ["new", "Baru"]].map(([k, l]) => el("span", {}, [el("i", { cls: "is-" + k }), l + " " + mat[k]]))));
  const ret = store.retention30();
  vc.append(el("div", { cls: "tsh-muted", text: "Retensi 30 hari: " + (ret == null ? "\u2014" : pct(ret)) + " \xB7 ulasan total " + store.data.reviews.length }));
  const leeches = Object.entries(store.data.cards).filter(([, c]) => c.lapses >= 4).sort((a, b) => b[1].lapses - a[1].lapses).slice(0, 12);
  if (leeches.length) {
    vc.append(el("div", { cls: "tsh-subtitle", text: "Kata paling sering lupa" }));
    vc.append(el("div", { cls: "tsh-chips" }, leeches.map(([id, c]) => {
      const card = plugin.cardById(id);
      return el("span", { cls: "tsh-chip", text: (card ? card.w || card.front.slice(0, 30) : id) + " \xD7" + c.lapses });
    })));
  }
  root.append(vc);
  const errs = Object.values(store.data.errors);
  const byTopic = {};
  errs.forEach((e) => {
    if (e.tp) byTopic[e.tp] = (byTopic[e.tp] || 0) + e.n;
  });
  const top = Object.entries(byTopic).sort((a, b) => b[1] - a[1]).slice(0, 8);
  if (top.length) {
    const ec = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("alert"), el("span", { text: "Kesalahan berulang" })])]);
    const max = top[0][1];
    top.forEach(([k, n]) => {
      const g2 = ctx2.bank.grammar.find((x) => x.id === k);
      ec.append(barRow(g2 ? g2.name : QTYPE_LABEL[k] || (TYPE_INFO[k] ? TYPE_INFO[k].name : k), n / max, n + "\xD7 salah", true));
    });
    ec.append(btn("Buka buku kesalahan", () => ctx2.go("errors"), "tsh-btn-small"));
    root.append(ec);
  }
}
function sectionRow(name, val, n, lo, hi, band) {
  return el("div", { cls: "tsh-bar-row" }, [
    el("span", { cls: "tsh-bar-label", text: name }),
    progress(val ? (val - lo) / (hi - lo) : 0),
    el("span", { cls: "tsh-bar-val", text: val ? (band ? val.toFixed(1) : String(val)) + " \xB7 " + n + " soal" : n + " soal" })
  ]);
}
function barRow(label, frac, meta, warn) {
  return el("div", { cls: "tsh-bar-row" }, [el("span", { cls: "tsh-bar-label", text: label }), progress(frac, warn ? "is-warn" : frac < 0.6 ? "is-bad" : frac < 0.8 ? "is-mid" : "is-good"), el("span", { cls: "tsh-bar-val", text: (warn ? "" : pct(frac) + " \xB7 ") + meta })]);
}
function lineChart(pts, range, target) {
  const W3 = 900, H2 = 240, P = 40;
  const vals = pts.map((p) => p.v).concat([target]);
  let lo = Math.min(...vals), hi = Math.max(...vals);
  const pad3 = (hi - lo) * 0.15 || (range[1] - range[0]) * 0.05;
  lo = Math.max(range[0], lo - pad3);
  hi = Math.min(range[1], hi + pad3);
  const d0 = parseDay(pts[0].k), d1 = parseDay(pts[pts.length - 1].k);
  const span = Math.max(1, (d1 - d0) / 864e5);
  const X2 = (k) => P + (parseDay(k) - d0) / 864e5 / span * (W3 - P * 2);
  const Y = (v) => H2 - P + 10 - (v - lo) / (hi - lo || 1) * (H2 - P * 1.6);
  const s = svg("svg", { viewBox: "0 0 " + W3 + " " + H2, class: "tsh-chart", role: "img", "aria-label": "Tren estimasi skor" });
  for (let i = 0; i <= 4; i++) {
    const v = lo + (hi - lo) * i / 4;
    s.append(svg("line", { x1: P, x2: W3 - P, y1: Y(v), y2: Y(v), class: "tsh-grid-line" }));
    s.append(svg("text", { x: P - 6, y: Y(v) + 4, "text-anchor": "end", class: "tsh-axis" }, [range[1] > 10 ? String(Math.round(v)) : v.toFixed(1)]));
  }
  if (target >= lo && target <= hi) {
    s.append(svg("line", { x1: P, x2: W3 - P, y1: Y(target), y2: Y(target), class: "tsh-target-line" }));
    s.append(svg("text", { x: W3 - P, y: Y(target) - 6, "text-anchor": "end", class: "tsh-axis tsh-target-text" }, ["target " + target]));
  }
  const d = pts.map((p, i) => (i ? "L" : "M") + X2(p.k).toFixed(1) + " " + Y(p.v).toFixed(1)).join(" ");
  s.append(svg("path", { d, class: "tsh-line" }));
  pts.forEach((p, i) => {
    if (i === pts.length - 1 || pts.length < 25) {
      const c = svg("circle", { cx: X2(p.k), cy: Y(p.v), r: i === pts.length - 1 ? 4.5 : 3, class: "tsh-dot" });
      c.append(svg("title", {}, [p.k + ": " + p.v]));
      s.append(c);
    }
  });
  s.append(svg("text", { x: P, y: H2 - 6, class: "tsh-axis" }, [fmtShort(pts[0].k)]));
  s.append(svg("text", { x: W3 - P, y: H2 - 6, "text-anchor": "end", class: "tsh-axis" }, [fmtShort(pts[pts.length - 1].k)]));
  return s;
}
function fmtShort(k) {
  return parseDay(k).toLocaleDateString("id-ID", { day: "numeric", month: "short" });
}
function projection(pts, target) {
  const recent = pts.slice(-30);
  if (recent.length < 3) return "Proyeksi muncul setelah ada data minimal 3 hari.";
  const x0 = parseDay(recent[0].k);
  const xs = recent.map((p) => (parseDay(p.k) - x0) / 864e5), ys = recent.map((p) => p.v);
  const mx = mean(xs), my = mean(ys);
  let num = 0, den = 0;
  xs.forEach((x, i) => {
    num += (x - mx) * (ys[i] - my);
    den += (x - mx) * (x - mx);
  });
  const slope = den ? num / den : 0;
  const last = ys[ys.length - 1];
  if (last >= target) return "Estimasi saat ini sudah memenuhi target.";
  if (slope <= 1e-4) return "Tren 30 hari terakhir datar. Tambah porsi latihan pada skill terlemah.";
  const days = Math.ceil((target - last) / slope);
  const date = addDays(dayKey(), days);
  return "Dengan laju sekarang (+" + (slope * 7).toFixed(target > 10 ? 1 : 2) + "/minggu), target diperkirakan tercapai sekitar " + fmtShort(date) + " " + parseDay(date).getFullYear() + " (" + days + " hari lagi).";
}
function heatmap(store) {
  const weeks = 26, cell = 12, gap = 3;
  const W3 = weeks * (cell + gap) + 30, H2 = 7 * (cell + gap) + 20;
  const s = svg("svg", { viewBox: "0 0 " + W3 + " " + H2, class: "tsh-heatmap", role: "img", "aria-label": "Heatmap aktivitas" });
  const today2 = dayKey();
  const dow = (parseDay(today2).getDay() + 6) % 7;
  const start = addDays(today2, -(weeks - 1) * 7 - dow);
  const goal = store.settings.dailyXp || 100;
  ["Sen", "Rab", "Jum"].forEach((t, i) => s.append(svg("text", { x: 0, y: 20 + i * 2 * (cell + gap) + cell - 2, class: "tsh-axis" }, [t])));
  for (let w = 0; w < weeks; w++) {
    for (let d = 0; d < 7; d++) {
      const k = addDays(start, w * 7 + d);
      if (daysBetween(k, today2) < 0) continue;
      const xp = store.data.daily[k] && store.data.daily[k].xp || 0;
      const lvl = xp <= 0 ? 0 : xp < goal * 0.5 ? 1 : xp < goal ? 2 : xp < goal * 2 ? 3 : 4;
      const r = svg("rect", { x: 30 + w * (cell + gap), y: 14 + d * (cell + gap), width: cell, height: cell, rx: 2, class: "tsh-hm l" + lvl });
      r.append(svg("title", {}, [k + ": " + xp + " XP"]));
      s.append(r);
    }
  }
  return s;
}

// src/fx.js
var COLORS = ["#7f6df2", "#44cf6e", "#e9973f", "#53dfdd", "#fb464c", "#e0de71", "#a882ff"];
function confetti(n) {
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
  setTimeout(() => layer.remove(), 4e3);
}
function floatText(anchor, text, cls) {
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
function shake(elm) {
  if (!elm) return;
  elm.classList.remove("tsh-shake");
  void elm.offsetWidth;
  elm.classList.add("tsh-shake");
  setTimeout(() => elm.classList.remove("tsh-shake"), 500);
}
function pop(elm) {
  if (!elm) return;
  elm.classList.remove("tsh-pop-anim");
  void elm.offsetWidth;
  elm.classList.add("tsh-pop-anim");
}
function countUp(elm, to, ms, fmt2) {
  if (!elm) return;
  const start = performance.now ? performance.now() : Date.now();
  const from = 0;
  ms = ms || 700;
  fmt2 = fmt2 || ((x) => String(Math.round(x)));
  const step = (t) => {
    const now = performance.now ? performance.now() : Date.now();
    const k = Math.min(1, (now - start) / ms);
    const e = 1 - Math.pow(1 - k, 3);
    elm.textContent = fmt2(from + (to - from) * e);
    if (k < 1 && elm.isConnected) requestAnimationFrame(step);
  };
  if (typeof requestAnimationFrame === "function") requestAnimationFrame(step);
  else elm.textContent = fmt2(to);
}

// src/dotmatrix.js
var F = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["11111", "00010", "00100", "00010", "00001", "10001", "01110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  C: ["01110", "10001", "10000", "10000", "10000", "10001", "01110"],
  D: ["11100", "10010", "10001", "10001", "10001", "10010", "11100"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
  G: ["01110", "10001", "10000", "10111", "10001", "10001", "01111"],
  H: ["10001", "10001", "10001", "11111", "10001", "10001", "10001"],
  I: ["01110", "00100", "00100", "00100", "00100", "00100", "01110"],
  K: ["10001", "10010", "10100", "11000", "10100", "10010", "10001"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  N: ["10001", "10001", "11001", "10101", "10011", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  V: ["10001", "10001", "10001", "10001", "10001", "01010", "00100"],
  W: ["10001", "10001", "10001", "10101", "10101", "10101", "01010"],
  X: ["10001", "10001", "01010", "00100", "01010", "10001", "10001"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  ".": ["00000", "00000", "00000", "00000", "00000", "01100", "01100"],
  ":": ["00000", "01100", "01100", "00000", "01100", "01100", "00000"],
  "-": ["00000", "00000", "00000", "11111", "00000", "00000", "00000"],
  "/": ["00001", "00010", "00010", "00100", "01000", "01000", "10000"],
  "%": ["11001", "11010", "00010", "00100", "01000", "01011", "10011"],
  " ": ["00000", "00000", "00000", "00000", "00000", "00000", "00000"]
};
var NARROW = { ".": 2, ":": 2, " ": 3 };
function dotMatrix(text, opts = {}) {
  const chars = String(text).toUpperCase().split("");
  const cols = [];
  chars.forEach((ch, i) => {
    const g = F[ch] || F[" "];
    const w = NARROW[ch] || 5;
    const off = NARROW[ch] ? ch === " " ? 0 : 1 : 0;
    for (let c = 0; c < w; c++) cols.push(g.map((row) => row[c + off] === "1"));
    if (i < chars.length - 1) cols.push(new Array(7).fill(false));
  });
  const p = opts.pitch || 6, r = p * 0.36;
  const W3 = cols.length * p, H2 = 7 * p;
  const s = svg("svg", { viewBox: "0 0 " + W3 + " " + H2, class: "tsh-dm" + (opts.cls ? " " + opts.cls : ""), role: "img", "aria-label": String(text) });
  cols.forEach((col, x) => col.forEach((on, y) => {
    if (on || opts.dim !== false) s.append(svg("circle", { cx: x * p + p / 2, cy: y * p + p / 2, r, class: on ? "tsh-dm-on" : "tsh-dm-off" }));
  }));
  if (opts.height) s.style.height = opts.height + "px";
  return s;
}

// src/screens/home.js
var SKILL_ROUTE = { tense: () => ["tenses", {}], ielts: () => ["ielts", {}] };
function renderHome(ctx2) {
  const { root, store, plugin } = ctx2;
  const s = store.settings;
  const fmt2 = s.format;
  const seg = el("div", { cls: "tsh-seg" }, [
    el("button", { cls: fmt2 === "itp" ? "is-active" : "", text: "ITP", on: { click: () => {
      s.format = "itp";
      store.save();
      ctx2.refresh();
    } } }),
    el("button", { cls: fmt2 === "ibt" ? "is-active" : "", text: "iBT 2026", on: { click: () => {
      s.format = "ibt";
      store.save();
      ctx2.refresh();
    } } }),
    el("button", { cls: fmt2 === "ielts" ? "is-active" : "", text: "IELTS", on: { click: () => {
      s.format = "ielts";
      store.save();
      ctx2.refresh();
    } } })
  ]);
  ctx2.header("TOEFL Study Hub", {
    noBack: true,
    sub: greeting(),
    right: [seg, el("button", { cls: "tsh-iconbtn", title: "Wawasan", on: { click: () => ctx2.go("insights") } }, [iconEl("chart", 18)]), el("button", { cls: "tsh-iconbtn", title: "Pengaturan", on: { click: () => plugin.openSettings() } }, [iconEl("gear", 18)])]
  });
  const hl = store.headline();
  const lv = store.level();
  const st = store.streak();
  const dayXp = store.day().xp || 0;
  const due = plugin.cardCounts();
  const weak = plugin.weakestSkill();
  const val = hl.val;
  const target = hl.target;
  const frac = val ? (val - hl.range[0]) / (target - hl.range[0]) : 0;
  const scoreNum = el("div", { cls: "tsh-hero-score-num", text: "\u2014" });
  const hero = el("div", { cls: "tsh-hero tsh-hero-home" }, [
    el("div", { cls: "tsh-hero-text" }, [
      el("div", { cls: "tsh-hero-kicker", text: "LEVEL " + lv.level + " \xB7 " + lv.xp + " XP" }),
      el("div", { cls: "tsh-hero-title", text: heroLine(st, dayXp, s.dailyXp) }),
      el("div", { cls: "tsh-hero-xp" }, [el("div", { cls: "tsh-hero-xp-bar", style: { width: Math.min(100, lv.cur / lv.need * 100) + "%" } })]),
      el("div", { cls: "tsh-hero-sub", text: lv.cur + " / " + lv.need + " XP menuju level " + (lv.level + 1) }),
      el("div", { cls: "tsh-hero-chips" }, [
        heroChip("flame", st.count + " hari streak", st.todayMet ? "is-lit" : ""),
        heroChip("target", dayXp + "/" + s.dailyXp + " XP hari ini", dayXp >= s.dailyXp ? "is-lit" : ""),
        heroChip("cards", due.due + " kartu jatuh tempo", due.due ? "" : "is-lit")
      ]),
      el("div", { cls: "tsh-hero-actions" }, [
        btn(due.due + due.newAvail > 0 ? "Lanjutkan belajar" : "Latihan " + SKILLS[weak.skill].name, () => due.due + due.newAvail > 0 ? ctx2.go("review", { deck: "all", mode: plugin.lastMode || "en-id" }) : plugin.quickPractice(weak.skill, ctx2), "tsh-btn-hero", "play"),
        btn("Arena Game", () => ctx2.go("arena"), "tsh-btn-glass", "bolt"),
        fmt2 === "ielts" ? btn("IELTS", () => ctx2.go("ielts"), "tsh-btn-glass", "target") : btn("Tense", () => ctx2.go("tenses"), "tsh-btn-glass", "clock"),
        btn("Beasiswa", () => ctx2.go("scholarships", {}), "tsh-btn-glass", "cap")
      ])
    ]),
    el("button", { cls: "tsh-hero-score", title: "Buka Wawasan", on: { click: () => ctx2.go("insights") } }, [
      ringBig(Math.max(0, Math.min(1, frac)), scoreNum),
      el("div", { cls: "tsh-hero-score-label", text: hl.label + (val && !hl.ready ? " (sementara)" : "") }),
      el("div", { cls: "tsh-hero-score-sub", text: val ? "target " + hl.show(target) : "kerjakan \u226510 soal/bagian" })
    ])
  ]);
  root.append(hero);
  const medpro = (s.ui || "medpro") === "medpro";
  if (medpro) {
    hero.classList.add("tsh-hero-device");
    scoreNum.replaceChildren(dotMatrix(val ? hl.show(val) : "--", { pitch: 5 }));
    scoreNum.classList.add("tsh-hero-dm");
  } else if (val) countUp(scoreNum, val, 900, hl.show);
  const stats = el("div", { cls: "tsh-grid tsh-grid-4" });
  stats.append(countdownCard(ctx2));
  stats.append(statCard("cards", "Kosakata dikuasai", String(store.countMaturity().mature), "kartu matang \xB7 " + store.countMaturity().young + " muda", "", () => ctx2.go("vocab")));
  const tacc = store.skillAccuracy("tense");
  stats.append(statCard("clock", "Tense", tacc.acc == null ? "\u2014" : pct(tacc.acc), tacc.acc == null ? "Mulai peta 16 tense" : tacc.n + " soal terakhir", "", () => ctx2.go("tenses")));
  stats.append(statCard("trophy", "Lencana", Object.keys(store.data.badges).length + "", "terbuka \xB7 lihat semua", "", () => ctx2.go("badges")));
  root.append(stats);
  if (medpro) root.append(bookshelf(ctx2));
  const ins = autoInsights(ctx2);
  if (ins.length) {
    const box = el("div", { cls: "tsh-card tsh-insight" }, [el("div", { cls: "tsh-card-title" }, [iconEl("bolt"), el("span", { text: "Wawasan hari ini" })])]);
    ins.slice(0, 3).forEach((t) => box.append(el("div", { cls: "tsh-insight-line" }, [el("span", { text: t.text }), t.action ? btn(t.action.label, t.action.run, "tsh-btn-small") : null])));
    root.append(box);
  }
  const todayCard = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("calendar"), el("span", { text: "Misi hari ini" })])]);
  root.append(todayCard);
  todayCard.append(todoRow("cards", "Flashcard", due.due + " jatuh tempo \xB7 " + due.newAvail + " kartu baru tersedia", due.due + due.newAvail > 0 ? btn("Mulai ulasan", () => ctx2.go("review", { deck: "all", mode: plugin.lastMode || "en-id" }), "mod-cta") : el("span", { cls: "tsh-done-tag", text: "Selesai \u2713" })));
  todayCard.append(todoRow(SKILLS[weak.skill].icon, "Skill terlemah: " + SKILLS[weak.skill].name, weak.acc == null ? "Belum ada data \u2014 mulai dari sini" : "Akurasi " + pct(weak.acc) + " dari " + weak.n + " soal terakhir", btn("Latihan 10 soal", () => plugin.quickPractice(weak.skill, ctx2), "")));
  const ch = store.challenge();
  const chRow = todoRow("bolt", "Tantangan: " + ch.ch.text, ch.cur + " / " + ch.ch.target + (ch.claimed ? " \xB7 +50 XP diklaim" : ""), ch.done && !ch.claimed ? btn("Klaim +50 XP", () => {
    store.claimChallenge();
    ctx2.afterActivity();
    ctx2.refresh();
  }, "mod-cta") : ch.claimed ? el("span", { cls: "tsh-done-tag", text: "Selesai \u2713" }) : null);
  chRow.append(progress(ch.cur / ch.ch.target));
  todayCard.append(chRow);
  root.append(el("div", { cls: "tsh-section-title", text: "Latihan per skill" }));
  const grid = el("div", { cls: "tsh-grid tsh-grid-8" });
  root.append(grid);
  const skillList = fmt2 === "itp" ? ["listening", "structure", "reading", "vocab", "tense", "writing", "speaking", "ielts"] : fmt2 === "ielts" ? ["ielts", "listening", "reading", "writing", "speaking", "vocab", "structure", "tense"] : ["reading", "listening", "writing", "speaking", "vocab", "tense", "structure", "ielts"];
  for (const sk of skillList) {
    if (sk === "ielts") {
      const ie = store.estimates().ielts;
      const b = ie.overall || ie.partial;
      grid.append(el("button", { cls: "tsh-tile tsh-skill-tile tsh-sk-ielts", on: { click: () => ctx2.go("ielts") } }, [
        el("div", { cls: "tsh-skill-top" }, [el("div", { cls: "tsh-tile-icon" }, [iconEl("globe", 22)]), el("div", { cls: "tsh-band-badge", text: b ? b.toFixed(1) : "\u2013" })]),
        el("div", { cls: "tsh-tile-name", text: "IELTS" }),
        el("div", { cls: "tsh-tile-meta", text: b ? "band perkiraan" : "4 bagian + simulasi" })
      ]));
      continue;
    }
    const a = store.skillAccuracy(sk);
    const go = SKILL_ROUTE[sk] ? () => ctx2.go(...SKILL_ROUTE[sk]()) : () => ctx2.go("practice", { skill: sk });
    grid.append(el("button", { cls: "tsh-tile tsh-skill-tile tsh-sk-" + sk, on: { click: go } }, [
      el("div", { cls: "tsh-skill-top" }, [el("div", { cls: "tsh-tile-icon" }, [iconEl(SKILLS[sk].icon, 22)]), miniRing(a.acc)]),
      el("div", { cls: "tsh-tile-name", text: SKILLS[sk].name }),
      el("div", { cls: "tsh-tile-meta", text: a.acc == null ? "Belum mulai" : a.n + " soal terakhir" })
    ]));
  }
  root.append(el("div", { cls: "tsh-section-title", text: "Alat belajar" }));
  const tools = el("div", { cls: "tsh-grid tsh-grid-4" });
  root.append(tools);
  const errN = Object.keys(store.data.errors).length;
  const tool = (icon, name, meta, fn, cls) => tools.append(el("button", { cls: "tsh-tile tsh-tile-row " + (cls || ""), on: { click: fn } }, [el("div", { cls: "tsh-tile-icon" }, [iconEl(icon, 20)]), el("div", {}, [el("div", { cls: "tsh-tile-name", text: name }), el("div", { cls: "tsh-tile-meta", text: meta })])]));
  tool("bolt", "Arena Game", "6 game kosakata & tense", () => ctx2.go("arena"), "is-feature");
  tool("clock", "Mock Test", fmt2 === "itp" ? "ITP penuh / mini" : fmt2 === "ielts" ? "Simulasi IELTS Academic" : "Simulasi iBT 2026", () => ctx2.go("mockMenu"));
  tool("cap", "Beasiswa & Syarat", "LPDP, Fulbright, AAS, Chevening\u2026", () => ctx2.go("scholarships", {}), "is-feature");
  tool("map", "Tempat Tes & Bimbel", "IIEF, IDP, British Council, Pare\u2026", () => ctx2.go("bimbel"));
  tool("cards", "Dek Flashcard", ctx2.bank.vocab.length + " kata \xB7 " + ctx2.bank.idioms.length + " idiom", () => ctx2.go("decks"));
  tool("book", "Kamus Kosakata", "Cari, dengar, tandai", () => ctx2.go("vocab"));
  tool("repeat", "Konjugator", "16 tense untuk kata kerja apa pun", () => ctx2.go("conjugator", {}));
  tool("puzzle", "Pola Grammar", ctx2.bank.grammar.length + " pola + latihan", () => ctx2.go("grammar"));
  tool("alert", "Buku Kesalahan", errN + " soal perlu diulang", () => ctx2.go("errors"));
  tool("calendar", "Rencana Belajar", s.testDate ? "Tes " + s.testDate : "Atur target & tanggal", () => ctx2.go("plan"));
  const w = plugin.wordOfDay();
  if (w) {
    root.append(el("div", { cls: "tsh-card tsh-wotd" }, [
      el("div", { cls: "tsh-card-title" }, [iconEl("star"), el("span", { text: "Kata hari ini" })]),
      el("div", { cls: "tsh-wotd-row" }, [
        el("button", { cls: "tsh-play", title: "Dengarkan", on: { click: () => ctx2.tts.speak(w.w) } }, [iconEl("play", 18)]),
        el("div", {}, [el("span", { cls: "tsh-wotd-word", text: w.w }), el("span", { cls: "tsh-pos", text: " " + w.pos }), el("div", { text: w.m })])
      ]),
      w.ex ? el("div", { cls: "tsh-example" }, [el("button", { cls: "tsh-play tsh-play-sm", on: { click: () => ctx2.tts.speak(w.ex) } }, [iconEl("play", 12)]), el("span", { text: w.ex })]) : null
    ]));
  }
}
function heroLine(st, xp, goal) {
  if (xp >= goal) return "Target hari ini tercapai. Mantap!";
  if (st.count >= 3) return "Jaga streak " + st.count + " harimu!";
  if (xp > 0) return "Lanjutkan, " + (goal - xp) + " XP lagi hari ini.";
  return "Siap belajar hari ini?";
}
function heroChip(icon, text, cls) {
  return el("span", { cls: "tsh-hero-chip " + (cls || "") }, [iconEl(icon, 14), el("span", { text })]);
}
function ringBig(frac, numEl) {
  const size = 132, r = 56, c = 2 * Math.PI * r;
  const wrap = el("div", { cls: "tsh-ring-big" });
  const s = svg("svg", { viewBox: "0 0 " + size + " " + size, width: size, height: size });
  s.append(svg("circle", { cx: size / 2, cy: size / 2, r, class: "tsh-ringb-bg" }));
  const fg = svg("circle", { cx: size / 2, cy: size / 2, r, class: "tsh-ringb-fg", "stroke-dasharray": c, "stroke-dashoffset": c, transform: "rotate(-90 " + size / 2 + " " + size / 2 + ")" });
  s.append(fg);
  setTimeout(() => fg.setAttribute("stroke-dashoffset", c * (1 - frac)), 60);
  wrap.append(s, numEl);
  return wrap;
}
function miniRing(acc) {
  const size = 36, r = 14, c = 2 * Math.PI * r;
  const s = svg("svg", { viewBox: "0 0 36 36", width: size, height: size, class: "tsh-mini-ring" });
  s.append(svg("circle", { cx: 18, cy: 18, r, class: "tsh-mr-bg" }));
  if (acc != null) s.append(svg("circle", { cx: 18, cy: 18, r, class: "tsh-mr-fg", "stroke-dasharray": c, "stroke-dashoffset": c * (1 - acc), transform: "rotate(-90 18 18)" }));
  s.append(svg("text", { x: 18, y: 22, "text-anchor": "middle", class: "tsh-mr-text" }, [acc == null ? "\u2013" : String(Math.round(acc * 100))]));
  return s;
}
function greeting() {
  const h = (/* @__PURE__ */ new Date()).getHours();
  const g = h < 11 ? "Selamat pagi" : h < 15 ? "Selamat siang" : h < 19 ? "Selamat sore" : "Selamat malam";
  return g + " \u2014 " + (/* @__PURE__ */ new Date()).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" });
}
function countdownCard(ctx2) {
  const s = ctx2.store.settings;
  if (!s.testDate) return statCard("calendar", "Tanggal tes", "Belum diatur", "Atur target & tanggal tes", "", () => ctx2.go("plan"));
  const d = daysBetween(dayKey(), s.testDate);
  return statCard("calendar", "Menuju tes", d >= 0 ? d + " hari" : "Selesai", s.testDate + " \xB7 " + s.minutesPerDay + " mnt/hari", d <= 14 && d >= 0 ? "is-warn" : "", () => ctx2.go("plan"));
}
function statCard(icon, label, value, meta, cls, onClick) {
  return el("button", { cls: "tsh-card tsh-stat " + (cls || ""), on: { click: onClick } }, [
    el("div", { cls: "tsh-stat-label" }, [iconEl(icon), el("span", { text: label })]),
    el("div", { cls: "tsh-stat-value", text: value }),
    el("div", { cls: "tsh-stat-meta", text: meta })
  ]);
}
function todoRow(icon, title, meta, action) {
  return el("div", { cls: "tsh-todo" }, [
    el("div", { cls: "tsh-todo-icon" }, [iconEl(icon, 18)]),
    el("div", { cls: "tsh-todo-body" }, [el("div", { cls: "tsh-todo-title", text: title }), el("div", { cls: "tsh-todo-meta", text: meta })]),
    action ? el("div", { cls: "tsh-todo-action" }, [action]) : null
  ]);
}
function progress(frac, cls) {
  const f = Math.max(0, Math.min(1, frac || 0));
  return el("div", { cls: "tsh-progress " + (cls || "") }, [el("div", { cls: "tsh-progress-bar", style: { width: (f * 100).toFixed(1) + "%" } })]);
}
var BOOKS = [
  ["Tense", "16 tense", "#e4572e", () => ["tenses", {}]],
  ["Grammar", "25 pola", "#2f4858", () => ["grammar", {}]],
  ["Kosakata", "1.447 kata", "#f3a712", () => ["vocab", {}]],
  ["IELTS", "4 bagian", "#c3423f", () => ["ielts", {}]],
  ["Listening", "TOEFL", "#5b8e7d", () => ["practice", { skill: "listening" }]],
  ["Reading", "TOEFL", "#3d5a80", () => ["practice", { skill: "reading" }]],
  ["Structure", "ITP", "#8d6a9f", () => ["practice", { skill: "structure" }]],
  ["Writing", "iBT/IELTS", "#7a6c5d", () => ["practice", { skill: "writing" }]],
  ["Speaking", "rekam", "#0f7173", () => ["practice", { skill: "speaking" }]],
  ["Beasiswa", "S2/S3", "#1b998b", () => ["scholarships", {}]],
  ["Bimbel", "tes & kursus", "#9c6644", () => ["bimbel", {}]],
  ["Irregular", "V1-V2-V3", "#4a4e69", () => ["irregularTable", {}]]
];
function bookshelf(ctx2) {
  const shelf = el("div", { cls: "tsh-shelf" }, [el("div", { cls: "tsh-shelf-title" }, [iconEl("shelf", 16), el("span", { text: "Rak materi" })])]);
  const row = el("div", { cls: "tsh-shelf-row" });
  BOOKS.forEach(([name, meta, color, route], i) => {
    const h = 128 + i * 37 % 5 * 8;
    const b = el("button", { cls: "tsh-book", title: name + " \xB7 " + meta, style: { height: h + "px" }, on: { click: () => ctx2.go(...route()) } }, [
      el("span", { cls: "tsh-book-band" }),
      el("span", { cls: "tsh-book-title", text: name }),
      el("span", { cls: "tsh-book-meta", text: meta })
    ]);
    b.style.setProperty("--book", color);
    row.append(b);
  });
  shelf.append(row, el("div", { cls: "tsh-shelf-board" }));
  return shelf;
}

// src/screens/review.js
var import_obsidian = require("obsidian");

// src/media.js
var Recorder = class {
  static supported() {
    return typeof navigator !== "undefined" && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof window.MediaRecorder !== "undefined";
  }
  async start() {
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.chunks = [];
    let mime = "";
    for (const m of ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"]) {
      try {
        if (window.MediaRecorder.isTypeSupported && window.MediaRecorder.isTypeSupported(m)) {
          mime = m;
          break;
        }
      } catch (e) {
      }
    }
    this.mr = mime ? new window.MediaRecorder(this.stream, { mimeType: mime }) : new window.MediaRecorder(this.stream);
    this.mime = this.mr.mimeType || mime || "audio/webm";
    this.mr.ondataavailable = (e) => {
      if (e.data && e.data.size) this.chunks.push(e.data);
    };
    this.mr.start();
    this.startedAt = Date.now();
  }
  stop() {
    return new Promise((resolve) => {
      if (!this.mr || this.mr.state === "inactive") return resolve(null);
      this.mr.onstop = () => {
        const blob = new Blob(this.chunks, { type: this.mime });
        this.release();
        resolve(blob);
      };
      try {
        this.mr.stop();
      } catch (e) {
        this.release();
        resolve(null);
      }
    });
  }
  release() {
    if (this.stream) this.stream.getTracks().forEach((t) => t.stop());
    this.stream = null;
  }
  get ext() {
    return /mp4/.test(this.mime || "") ? "m4a" : /ogg/.test(this.mime || "") ? "ogg" : "webm";
  }
};
var ctx = null;
function audioCtx() {
  if (ctx) return ctx;
  const C = typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext);
  if (!C) return null;
  try {
    ctx = new C();
  } catch (e) {
    ctx = null;
  }
  return ctx;
}
function beep(kind) {
  const ac = audioCtx();
  if (!ac) return;
  const notes = kind === "good" ? [660, 880] : kind === "bad" ? [300, 220] : kind === "done" ? [523, 659, 784] : [440];
  const t0 = ac.currentTime;
  notes.forEach((f, i) => {
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = "sine";
    o.frequency.value = f;
    g.gain.setValueAtTime(1e-4, t0 + i * 0.11);
    g.gain.exponentialRampToValueAtTime(0.12, t0 + i * 0.11 + 0.02);
    g.gain.exponentialRampToValueAtTime(1e-4, t0 + i * 0.11 + 0.16);
    o.connect(g);
    g.connect(ac.destination);
    o.start(t0 + i * 0.11);
    o.stop(t0 + i * 0.11 + 0.18);
  });
}

// src/screens/review.js
var MODES = [
  { id: "en-id", name: "Inggris \u2192 Indonesia", desc: "Lihat kata, ingat artinya" },
  { id: "id-en", name: "Indonesia \u2192 Inggris", desc: "Lihat arti, ingat katanya" },
  { id: "listen", name: "Dengar \u2192 Arti", desc: "Hanya audio, tebak kata & artinya" },
  { id: "dict", name: "Dengar \u2192 Ketik", desc: "Dikte ejaan kata" }
];
function renderDeckMenu(ctx2) {
  const { root, plugin, store } = ctx2;
  ctx2.header("Dek Flashcard", { sub: "Pengulangan berjarak FSRS \xB7 retensi target " + Math.round(store.settings.retention * 100) + "%" });
  let mode = plugin.lastMode || "en-id";
  const modeWrap = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("eye"), el("span", { text: "Mode ulasan" })])]);
  const modeRow = el("div", { cls: "tsh-chips" });
  const drawModes = () => {
    modeRow.replaceChildren(...MODES.map((m) => el("button", { cls: "tsh-chip " + (m.id === mode ? "is-active" : ""), title: m.desc, text: m.name, on: { click: () => {
      mode = m.id;
      plugin.lastMode = m.id;
      drawModes();
    } } })));
  };
  drawModes();
  modeWrap.append(modeRow);
  root.append(modeWrap);
  const list = el("div", { cls: "tsh-decks" });
  root.append(list);
  const draw = () => {
    list.replaceChildren();
    const decks = plugin.deckList();
    for (const d of decks) {
      const cards = plugin.deckCards(d.id);
      const c = plugin.countDeck(cards);
      const mat = store.countMaturity(cards.map((x) => x.id));
      const row = el("div", { cls: "tsh-deck" }, [
        el("div", { cls: "tsh-deck-main" }, [
          el("div", { cls: "tsh-deck-name", text: d.name }),
          el("div", { cls: "tsh-deck-meta" }, [
            el("span", { cls: "tsh-badge is-due", text: c.due + " jatuh tempo" }),
            el("span", { cls: "tsh-badge is-new", text: c.newCount + " baru" }),
            el("span", { cls: "tsh-muted", text: cards.length + " kartu \xB7 " + mat.mature + " matang" })
          ]),
          progress(cards.length ? (mat.mature + mat.young * 0.5) / cards.length : 0)
        ]),
        el("div", { cls: "tsh-deck-actions" }, [
          btn("Mulai", () => ctx2.go("review", { deck: d.id, mode }), "mod-cta"),
          btn("", () => ctx2.go("review", { deck: d.id, mode, cram: true }), "tsh-btn-ghost", "shuffle")
        ])
      ]);
      row.querySelector(".tsh-deck-actions .tsh-btn-ghost").title = "Latihan bebas (tanpa memengaruhi jadwal)";
      list.append(row);
    }
    if (!plugin.vaultCardsLoaded) list.append(el("div", { cls: "tsh-muted", text: "Memuat kartu dari vault\u2026" }));
  };
  draw();
  plugin.loadVaultCards().then(() => {
    if (list.isConnected) draw();
  });
  root.append(el("div", { cls: "tsh-help" }, [
    el("div", { text: "Tambahkan kartu sendiri di catatan mana pun dengan tag #" + store.settings.cardTag + ". Sintaks: " }),
    el("code", { text: "word :: arti" }),
    " \xB7 ",
    el("code", { text: "istilah ::: definisi" }),
    " \xB7 ",
    el("code", { text: "kalimat {{kata}}" }),
    " \xB7 blok dengan baris ",
    el("code", { text: "?" })
  ]));
}
function renderReview(ctx2, params) {
  const { root, plugin, store, tts } = ctx2;
  const deckId = params.deck || "all";
  const mode = params.mode || "en-id";
  const cram = !!params.cram;
  const deck = plugin.deckList().find((d) => d.id === deckId) || { name: "Flashcard" };
  ctx2.header(deck.name, { sub: (MODES.find((m) => m.id === mode) || MODES[0]).name + (cram ? " \xB7 latihan bebas" : "") });
  const now = Date.now();
  const all = plugin.deckCards(deckId);
  let queue;
  if (cram) queue = shuffle(all).slice(0, 20);
  else {
    const due = all.filter((c) => {
      const s = store.data.cards[c.id];
      return s && s.state > 0 && s.due <= now;
    }).sort((a, b) => store.data.cards[a.id].due - store.data.cards[b.id].due);
    const extraNew = params.extraNew || 0;
    const newLimit = store.newLeftToday() + extraNew;
    const fresh = all.filter((c) => !store.data.cards[c.id] || store.data.cards[c.id].state === 0).slice(0, newLimit);
    queue = [];
    let i = 0, j = 0;
    while (i < due.length || j < fresh.length) {
      for (let k = 0; k < 3 && i < due.length; k++) queue.push(due[i++]);
      if (j < fresh.length) queue.push(fresh[j++]);
    }
  }
  const total = queue.length;
  const stats = { done: 0, again: 0, good: 0, startedAt: Date.now(), xp0: store.data.xp };
  const bar = progress(0);
  const counter = el("div", { cls: "tsh-review-counter" });
  root.append(el("div", { cls: "tsh-review-top" }, [bar, counter]));
  const stage = el("div", { cls: "tsh-review-stage" });
  root.append(stage);
  ctx2.onCleanup(() => tts.stop());
  if (!total) return finish(true);
  let current = null, flipped = false, dictInput = null, dictResult = null, busy = false, flipAnimating = false;
  function counts() {
    let n = 0, l = 0, r = 0;
    for (const c of queue) {
      const s = store.data.cards[c.id];
      if (!s || s.state === 0) n++;
      else if (s.state === 1 || s.state === 3) l++;
      else r++;
    }
    counter.replaceChildren(el("span", { cls: "tsh-c-new", text: "Baru " + n }), el("span", { cls: "tsh-c-learn", text: "Belajar " + l }), el("span", { cls: "tsh-c-rev", text: "Ulas " + r }));
    bar.firstChild.style.width = Math.min(100, stats.done / Math.max(1, stats.done + queue.length) * 100) + "%";
  }
  function next() {
    if (!queue.length) return finish(false);
    current = queue.shift();
    flipped = false;
    dictResult = null;
    counts();
    drawFront();
  }
  function speakWord() {
    if (current.kind === "vocab") tts.speak(current.w);
  }
  function drawFront() {
    stage.replaceChildren();
    const card = el("div", { cls: "tsh-flash" });
    stage.append(card);
    const c = current;
    if (c.ctx || c.topic) card.append(el("div", { cls: "tsh-flash-ctx", text: c.topic || c.ctx }));
    if (c.kind === "vocab") {
      if (mode === "en-id") {
        card.append(el("div", { cls: "tsh-flash-word", text: c.w }), el("div", { cls: "tsh-pos", text: c.pos }), playBtn(() => speakWord()));
        if (store.settings.autoPlay) setTimeout(speakWord, 150);
      } else if (mode === "id-en") {
        card.append(el("div", { cls: "tsh-flash-meaning", text: c.m }), el("div", { cls: "tsh-pos", text: c.pos }));
      } else if (mode === "listen") {
        card.append(el("div", { cls: "tsh-muted", text: "Dengarkan, lalu ingat kata dan artinya" }), playBtn(() => speakWord(), true));
        setTimeout(speakWord, 150);
      } else {
        card.append(el("div", { cls: "tsh-muted", text: "Dengarkan lalu ketik kata yang diucapkan" }), playBtn(() => speakWord(), true));
        dictInput = el("input", { cls: "tsh-input tsh-dict-input", attr: { type: "text", placeholder: "Ketik di sini lalu Enter", autocomplete: "off", spellcheck: "false" } });
        dictInput.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            flip();
          }
        });
        card.append(dictInput);
        setTimeout(() => {
          speakWord();
          dictInput.focus();
        }, 150);
      }
    } else {
      const f = el("div", { cls: "tsh-flash-md" });
      renderMd(ctx2, c.front, f, c.src);
      card.append(f);
    }
    card.addEventListener("click", (e) => {
      if (e.target.closest("button, input")) return;
      flip();
    });
    card.classList.add("is-clickable");
    stage.append(el("div", { cls: "tsh-flash-actions" }, [btn("Tampilkan jawaban", flip, "mod-cta tsh-btn-wide")]));
    stage.append(el("div", { cls: "tsh-kbd-hint", text: "Ketuk kartu atau Spasi untuk membalik \xB7 1\u20134: nilai \xB7 R: putar audio" }));
  }
  function flip() {
    if (flipped || busy) return;
    const front = stage.querySelector(".tsh-flash");
    if (front && !flipAnimating) {
      flipAnimating = true;
      front.classList.add("tsh-flip-out");
      setTimeout(() => {
        flipAnimating = false;
        doFlip();
      }, 170);
      flipped = true;
      return;
    }
    flipped = true;
    doFlip();
  }
  function doFlip() {
    stage.replaceChildren();
    const c = current;
    const card = el("div", { cls: "tsh-flash is-back" });
    stage.append(card);
    let suggest = null;
    if (c.kind === "vocab") {
      if (mode === "dict" && dictInput) {
        const typed = normWord(dictInput.value), target = normWord(c.w);
        const dist = levenshtein(typed, target);
        dictResult = dist === 0 ? "ok" : dist <= 1 && target.length > 3 ? "close" : "bad";
        suggest = dictResult === "ok" ? 3 : dictResult === "close" ? 2 : 1;
        card.append(el("div", { cls: "tsh-dict-result is-" + dictResult, text: dictResult === "ok" ? "Tepat!" : dictResult === "close" ? "Hampir \u2014 ejaanmu: " + (dictInput.value || "(kosong)") : "Ejaanmu: " + (dictInput.value || "(kosong)") }));
        if (store.settings.sounds) beep(dictResult === "ok" ? "good" : "bad");
      }
      card.append(el("div", { cls: "tsh-flash-word-row" }, [el("span", { cls: "tsh-flash-word", text: c.w }), el("span", { cls: "tsh-pos", text: " " + c.pos }), playBtn(() => speakWord())]));
      card.append(el("div", { cls: "tsh-flash-meaning", text: c.m }));
      if (c.ex) card.append(el("div", { cls: "tsh-example" }, [el("button", { cls: "tsh-play tsh-play-sm", on: { click: () => tts.speak(c.ex) } }, [iconEl("play", 12)]), el("span", { text: c.ex })]));
      if (c.syn) card.append(el("div", { cls: "tsh-syn" }, [el("b", { text: "Sinonim: " }), c.syn]));
      if (mode !== "en-id" && store.settings.autoPlay) setTimeout(speakWord, 100);
    } else {
      const q = el("div", { cls: "tsh-flash-md tsh-muted-md" });
      renderMd(ctx2, c.front, q, c.src);
      const a = el("div", { cls: "tsh-flash-md" });
      renderMd(ctx2, c.back, a, c.src);
      card.append(q, el("hr"), a);
      if (c.src) card.append(el("a", { cls: "tsh-src", text: c.src, on: { click: () => ctx2.app.workspace.openLinkText(c.src, "", true) } }));
    }
    const st = store.data.cards[c.id] || newCard();
    const iv = previewIntervals(st, Date.now(), store.settings.retention);
    const labels = { 1: "Lagi", 2: "Sulit", 3: "Bagus", 4: "Mudah" };
    const row = el("div", { cls: "tsh-rate" });
    for (const g of [1, 2, 3, 4]) {
      row.append(el("button", { cls: "tsh-rate-btn g" + g + (suggest === g ? " is-suggest" : ""), on: { click: () => rate(g) } }, [el("div", { cls: "tsh-rate-label", text: labels[g] }), el("div", { cls: "tsh-rate-iv", text: cram ? g + "" : fmtInterval(iv[g]) })]));
    }
    stage.append(row);
    stage.append(el("div", { cls: "tsh-kbd-hint", text: "1 Lagi \xB7 2 Sulit \xB7 3 Bagus \xB7 4 Mudah \xB7 geser kartu: kanan = Bagus, kiri = Lagi" }));
    attachSwipe(card);
  }
  function attachSwipe(card) {
    let x0 = null, dx = 0, id = null;
    const lblL = el("div", { cls: "tsh-swipe-label is-left", text: "LAGI" });
    const lblR = el("div", { cls: "tsh-swipe-label is-right", text: "BAGUS" });
    card.append(lblL, lblR);
    card.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, a")) return;
      x0 = e.clientX;
      dx = 0;
      id = e.pointerId;
      try {
        card.setPointerCapture(id);
      } catch (er) {
      }
      card.classList.add("is-dragging");
    });
    card.addEventListener("pointermove", (e) => {
      if (x0 == null) return;
      dx = e.clientX - x0;
      card.style.transform = "translateX(" + dx + "px) rotate(" + dx / 18 + "deg)";
      lblR.style.opacity = Math.max(0, Math.min(1, dx / 90));
      lblL.style.opacity = Math.max(0, Math.min(1, -dx / 90));
    });
    const end = () => {
      if (x0 == null) return;
      x0 = null;
      card.classList.remove("is-dragging");
      if (dx > 90) rate(3);
      else if (dx < -90) rate(1);
      else {
        card.style.transform = "";
        lblR.style.opacity = 0;
        lblL.style.opacity = 0;
      }
    };
    card.addEventListener("pointerup", end);
    card.addEventListener("pointercancel", end);
  }
  function rate(g) {
    if (busy || !flipped || flipAnimating) return;
    const c = current;
    const cardEl = stage.querySelector(".tsh-flash");
    if (cardEl) {
      cardEl.classList.add(g >= 3 ? "tsh-fly-right" : g === 1 ? "tsh-fly-left" : "tsh-fly-down");
    }
    busy = true;
    setTimeout(() => {
      busy = false;
      afterRate(g, c);
    }, 200);
  }
  function afterRate(g, c) {
    stats.done++;
    if (g === 1) stats.again++;
    else stats.good++;
    if (cram) {
      store.addXP(1);
      store.save();
      if (g === 1) queue.splice(Math.min(queue.length, 3), 0, c);
    } else {
      const prev = store.data.cards[c.id] || newCard();
      const res = schedule(prev, g, Date.now(), store.settings.retention);
      store.data.cards[c.id] = res.card;
      store.logReview(c.id, g, res.prevState);
      if (res.card.due - Date.now() < 20 * 6e4) {
        const pos = Math.min(queue.length, g === 1 ? 3 : 6);
        queue.splice(pos, 0, c);
      }
    }
    next();
  }
  function finish(empty) {
    tts.stop();
    stage.replaceChildren();
    counter.replaceChildren();
    bar.firstChild.style.width = "100%";
    const box = el("div", { cls: "tsh-card tsh-done" });
    stage.append(box);
    if (empty && !stats.done) {
      box.append(el("div", { cls: "tsh-done-icon" }, [iconEl("check", 40)]), el("div", { cls: "tsh-h2", text: "Tidak ada kartu jatuh tempo di dek ini" }), el("div", { cls: "tsh-muted", text: "Kamu bisa menambah kartu baru atau latihan bebas." }));
    } else {
      const mins = Math.max(1, Math.round((Date.now() - stats.startedAt) / 6e4));
      box.append(
        el("div", { cls: "tsh-done-icon" }, [iconEl("trophy", 40)]),
        el("div", { cls: "tsh-h2", text: "Sesi selesai!" }),
        el("div", { cls: "tsh-done-stats" }, [stat("Kartu", stats.done), stat("Ingat", pct(stats.good / Math.max(1, stats.done))), stat("Menit", mins), stat("XP", "+" + (store.data.xp - stats.xp0))])
      );
      if (store.settings.sounds) beep("done");
      ctx2.afterActivity();
    }
    box.append(el("div", { cls: "tsh-row" }, [
      btn("Tambah 10 kartu baru", () => ctx2.replace("review", { deck: deckId, mode, extraNew: 10 }), ""),
      btn("Latihan bebas", () => ctx2.replace("review", { deck: deckId, mode, cram: true }), ""),
      btn("Beranda", () => ctx2.home(), "mod-cta")
    ]));
    ctx2.onKey(null);
  }
  ctx2.onKey((e) => {
    if (e.key === " " || e.key === "Enter") {
      if (!flipped) flip();
      else rate(3);
      return true;
    }
    if (flipped && ["1", "2", "3", "4"].includes(e.key)) {
      rate(Number(e.key));
      return true;
    }
    if (e.key === "r" || e.key === "R") {
      speakWord();
      return true;
    }
    return false;
  });
  next();
}
function stat(label, v) {
  return el("div", { cls: "tsh-mini-stat" }, [el("div", { cls: "tsh-mini-val", text: String(v) }), el("div", { cls: "tsh-mini-label", text: label })]);
}
function playBtn(fn, big) {
  return el("button", { cls: "tsh-play" + (big ? " tsh-play-lg" : ""), title: "Putar (R)", on: { click: fn } }, [iconEl("play", big ? 30 : 18)]);
}
function renderMd(ctx2, md, target, src) {
  try {
    import_obsidian.MarkdownRenderer.render(ctx2.app, md, target, src || "", ctx2.view);
  } catch (e) {
    target.textContent = md.replace(/\*\*|==/g, "");
  }
}

// src/chart.js
var W2 = 560;
var H = 300;
var PAD = { l: 46, r: 16, t: 16, b: 46 };
function renderChart(spec) {
  const box = el("figure", { cls: "tsh-chart" });
  box.append(el("figcaption", { cls: "tsh-chart-title", text: spec.title }));
  if (spec.type === "table") box.append(table(spec));
  else if (spec.type === "process") box.append(processDiagram(spec));
  else if (spec.type === "pie") box.append(pies(spec));
  else box.append(xyChart(spec));
  if (spec.series && spec.type !== "pie") box.append(legend(spec.series));
  box.append(el("div", { cls: "tsh-chart-note", text: "Data ilustratif untuk latihan." }));
  return box;
}
function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v || 1)));
  for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * p >= v) return m * p;
  return 10 * p;
}
function xyChart(spec) {
  const all = spec.series.flatMap((s2) => s2.values);
  const max = niceMax(Math.max(...all) * 1.05);
  const iw = W2 - PAD.l - PAD.r, ih = H - PAD.t - PAD.b;
  const s = svg("svg", { viewBox: "0 0 " + W2 + " " + H, class: "tsh-chart-svg", role: "img" });
  const y = (v) => PAD.t + ih - v / max * ih;
  for (let i = 0; i <= 5; i++) {
    const v = max / 5 * i, yy = y(v);
    s.append(svg("line", { x1: PAD.l, x2: W2 - PAD.r, y1: yy, y2: yy, class: "tsh-grid-line" }));
    s.append(svg("text", { x: PAD.l - 6, y: yy + 4, "text-anchor": "end", class: "tsh-axis-text" }, [fmt(v)]));
  }
  const n = spec.labels.length;
  if (spec.type === "line") {
    const x = (i) => PAD.l + (n === 1 ? iw / 2 : iw * i / (n - 1));
    spec.labels.forEach((lb, i) => s.append(svg("text", { x: x(i), y: H - PAD.b + 18, "text-anchor": "middle", class: "tsh-axis-text" }, [lb])));
    spec.series.forEach((se, k) => {
      const d = se.values.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join(" ");
      s.append(svg("path", { d, class: "tsh-line tsh-c" + k }));
      se.values.forEach((v, i) => {
        const c = svg("circle", { cx: x(i), cy: y(v), r: 3.5, class: "tsh-dot tsh-c" + k });
        c.append(svg("title", {}, [se.name + " \xB7 " + spec.labels[i] + ": " + v + " " + (spec.unit || "")]));
        s.append(c);
      });
    });
  } else {
    const gw = iw / n, m = spec.series.length, bw = Math.min(28, gw * 0.75 / m);
    spec.labels.forEach((lb, i) => {
      const gx = PAD.l + gw * i + gw / 2;
      s.append(svg("text", { x: gx, y: H - PAD.b + 18, "text-anchor": "middle", class: "tsh-axis-text" }, [lb]));
      spec.series.forEach((se, k) => {
        const v = se.values[i], bx = gx - m * bw / 2 + k * bw;
        const r = svg("rect", { x: bx + 1, y: y(v), width: bw - 2, height: Math.max(0, PAD.t + ih - y(v)), rx: 2, class: "tsh-bar tsh-c" + k });
        r.append(svg("title", {}, [se.name + " \xB7 " + lb + ": " + v + " " + (spec.unit || "")]));
        s.append(r);
        if (bw >= 16) s.append(svg("text", { x: bx + bw / 2, y: y(v) - 4, "text-anchor": "middle", class: "tsh-bar-val-text" }, [fmt(v)]));
      });
    });
  }
  s.append(svg("line", { x1: PAD.l, x2: W2 - PAD.r, y1: PAD.t + ih, y2: PAD.t + ih, class: "tsh-axis-line" }));
  if (spec.unit) s.append(svg("text", { x: 8, y: PAD.t + 4, class: "tsh-axis-text" }, [spec.unit]));
  return s;
}
function pies(spec) {
  const wrap = el("div", { cls: "tsh-pies" });
  spec.series.forEach((se) => {
    const total = se.values.reduce((a, b) => a + b, 0) || 1;
    const s = svg("svg", { viewBox: "0 0 220 220", class: "tsh-pie-svg" });
    let a0 = -Math.PI / 2;
    se.values.forEach((v, i) => {
      const a1 = a0 + v / total * Math.PI * 2;
      const large = a1 - a0 > Math.PI ? 1 : 0;
      const p = (a) => (110 + 90 * Math.cos(a)).toFixed(2) + " " + (110 + 90 * Math.sin(a)).toFixed(2);
      const path = svg("path", { d: "M110 110 L" + p(a0) + " A90 90 0 " + large + " 1 " + p(a1) + " Z", class: "tsh-slice tsh-c" + i });
      path.append(svg("title", {}, [spec.labels[i] + ": " + v + "%"]));
      s.append(path);
      const mid = (a0 + a1) / 2;
      if (v / total > 0.06) s.append(svg("text", { x: 110 + 58 * Math.cos(mid), y: 114 + 58 * Math.sin(mid), "text-anchor": "middle", class: "tsh-pie-text" }, [v + "%"]));
      a0 = a1;
    });
    wrap.append(el("div", { cls: "tsh-pie" }, [el("div", { cls: "tsh-pie-name", text: se.name }), s]));
  });
  wrap.append(legend(spec.labels.map((name) => ({ name }))));
  return wrap;
}
function table(spec) {
  const t = el("table", { cls: "tsh-table tsh-chart-table" });
  t.append(el("tr", {}, spec.labels.map((h) => el("th", { text: h }))));
  spec.rows.forEach((r) => t.append(el("tr", {}, r.map((c) => el("td", { text: c })))));
  return t;
}
function processDiagram(spec) {
  const wrap = el("div", { cls: "tsh-process" });
  spec.steps.forEach((st, i) => {
    wrap.append(el("div", { cls: "tsh-process-step" }, [el("span", { cls: "tsh-process-n", text: String(i + 1) }), el("span", { text: st })]));
    if (i < spec.steps.length - 1) wrap.append(el("div", { cls: "tsh-process-arrow", text: "\u2192" }));
  });
  return wrap;
}
function legend(series) {
  return el("div", { cls: "tsh-legend" }, series.map((se, k) => el("span", { cls: "tsh-legend-item" }, [el("span", { cls: "tsh-swatch tsh-c" + k }), el("span", { text: se.name })])));
}
function fmt(v) {
  return Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : v.toFixed(1);
}

// src/screens/runner.js
var LETTERS = "ABCDEFGHIJ";
function renderRunner(ctx2, params) {
  const { root, store, tts, plugin } = ctx2;
  const items = params.items || [];
  const exam = params.mode === "exam";
  const results = [];
  let idx = 0, itemStart = 0, finished = false, current = null, feedbackShown = false;
  const playCounts = {};
  const startedAt = Date.now();
  const xp0 = store.data.xp;
  const timerEl = el("span", { cls: "tsh-timer" });
  const countEl = el("span", { cls: "tsh-count" });
  const comboEl = el("span", { cls: "tsh-combo" });
  let combo = 0, bestCombo = 0;
  ctx2.header(params.title || "Latihan", {
    sub: params.sub || (exam ? "Mode ujian \xB7 tanpa pembahasan sampai selesai" : "Mode latihan \xB7 pembahasan langsung"),
    onBack: async () => {
      if (results.length && !finished && !await plugin.confirm("Keluar dari sesi ini? Jawaban yang sudah dikerjakan tetap tersimpan.")) return;
      finished = true;
      ctx2.back();
    },
    right: [exam ? null : comboEl, countEl, params.timeLimit ? timerEl : null]
  });
  const prog = progress(0, "tsh-progress-thin");
  root.append(prog);
  const body = el("div", { cls: "tsh-runner" });
  root.append(body);
  let deadline = params.timeLimit ? Date.now() + params.timeLimit * 1e3 : null;
  if (deadline) {
    const tick = () => {
      const left = (deadline - Date.now()) / 1e3;
      timerEl.replaceChildren(iconEl("clock", 14), document.createTextNode(" " + fmtClock(left)));
      timerEl.classList.toggle("is-low", left < 60);
      if (left <= 0 && !finished) {
        ctx2.notify("Waktu habis!");
        finish(true);
      }
    };
    const iv = setInterval(tick, 500);
    ctx2.onCleanup(() => clearInterval(iv));
    tick();
  }
  ctx2.onCleanup(() => {
    tts.stop();
    if (current && current.cleanup) current.cleanup();
  });
  const R = {
    exam,
    ctx: ctx2,
    store,
    tts,
    plugin,
    settings: store.settings,
    submit(c, given, extra) {
      if (finished) return;
      extra = extra || {};
      const it = items[idx];
      const ms = Date.now() - itemStart;
      const rec = { item: it, c, given, ms, correct: extra.correct, explanation: extra.explanation != null ? extra.explanation : it.explanation };
      results.push(rec);
      store.logAttempt({ k: it.skill, y: it.type, c, ms, m: exam ? "x" : "p", q: it.id, topic: it.topic });
      if (store.settings.sounds && !exam && c != null && !extra.silent) beep(c >= 0.99 ? "good" : c >= 0.5 ? "" : "bad");
      if (!extra.silent) {
        if (c >= 0.99) {
          combo++;
          bestCombo = Math.max(bestCombo, combo);
        } else combo = 0;
      }
      comboEl.textContent = combo >= 2 ? "Combo \xD7" + combo : "";
      comboEl.classList.toggle("is-hot", combo >= 5);
      if (combo >= 2) pop(comboEl);
      if (exam) {
        advance();
        return;
      }
      showFeedback(rec, extra);
    },
    audioPanel: (it, opts) => audioPanel(it, opts)
  };
  function advance() {
    if (current && current.cleanup) current.cleanup();
    idx++;
    show();
  }
  function show() {
    tts.stop();
    feedbackShown = false;
    if (idx >= items.length) return finish(false);
    const it = items[idx];
    itemStart = Date.now();
    countEl.textContent = idx + 1 + " / " + items.length;
    prog.firstChild.style.width = idx / items.length * 100 + "%";
    body.replaceChildren();
    const hasPassage = it.group && it.group.kind === "passage";
    const layout = el("div", { cls: "tsh-q-layout" + (hasPassage ? " has-passage" : "") });
    body.append(layout);
    if (hasPassage) layout.append(passagePanel(it.group));
    const qcol = el("div", { cls: "tsh-q-col" });
    layout.append(qcol);
    if (TYPE_INFO[it.type]) qcol.append(el("div", { cls: "tsh-q-type" }, [el("span", { text: TYPE_INFO[it.type].name }), it.topic && QTYPE_LABEL[it.topic] ? el("span", { cls: "tsh-tag", text: QTYPE_LABEL[it.topic] }) : null]));
    if (it.group && it.group.kind === "audio" || it.script) qcol.append(audioPanel(it));
    ctx2.view.currentItem = it;
    R.replay = null;
    const fn = KINDS[it.kind];
    current = fn ? fn(R, it, qcol) : null;
    body.scrollTop = 0;
    ctx2.root.parentElement && (ctx2.root.parentElement.scrollTop = 0);
  }
  function showFeedback(rec, extra) {
    feedbackShown = true;
    const it = rec.item;
    const c = rec.c;
    const verdict = c >= 0.99 ? "Benar!" : c <= 0.01 ? "Kurang tepat" : "Skor " + pct(c);
    const box = el("div", { cls: "tsh-feedback " + (c >= 0.99 ? "is-good" : c >= 0.5 ? "is-mid" : "is-bad") }, [
      el("div", { cls: "tsh-feedback-verdict" }, [iconEl(c >= 0.99 ? "check" : c >= 0.5 ? "star" : "x", 18), el("span", { text: verdict })])
    ]);
    if (rec.correct && c < 0.99) box.append(el("div", { cls: "tsh-feedback-correct" }, [el("b", { text: "Jawaban: " }), rec.correct]));
    if (rec.explanation) box.append(el("div", { cls: "tsh-feedback-expl", text: rec.explanation }));
    if (extra.node) box.append(extra.node);
    const script = it.group && it.group.kind === "audio" && it.group.script || it.script;
    if (script) {
      const tr = transcript(script);
      tr.style.display = "none";
      box.append(btn("Lihat transkrip", (e) => {
        tr.style.display = tr.style.display === "none" ? "" : "none";
      }, "tsh-btn-ghost tsh-btn-small", "eye"), tr);
    }
    const nextB = btn(idx + 1 >= items.length ? "Lihat hasil" : "Lanjut", () => advance(), "mod-cta", null);
    nextB.append(el("span", { cls: "tsh-kbd", text: "Enter" }));
    box.append(el("div", { cls: "tsh-q-actions" }, [nextB]));
    const host = body.querySelector(".tsh-q-col") || body;
    host.append(box);
    const verdictEl = box.querySelector(".tsh-feedback-verdict");
    if (c >= 0.99) floatText(verdictEl, combo >= 3 ? "+10 XP \xB7 combo \xD7" + combo : "+10 XP", "is-good");
    else if (c < 0.5) shake(box);
    if (combo > 0 && combo % 5 === 0) confetti(50);
    setTimeout(() => box.scrollIntoView && box.scrollIntoView({ block: "nearest", behavior: "smooth" }), 30);
  }
  function audioPanel(it) {
    const g = it.group && it.group.kind === "audio" ? it.group : null;
    const key = g ? g.id : it.id;
    const script = g ? g.script : it.script;
    const limit = exam ? Math.max(1, store.settings.examPlays || 1) : Infinity;
    const panel = el("div", { cls: "tsh-audio" });
    const status = el("div", { cls: "tsh-audio-status" });
    const lineEl = el("div", { cls: "tsh-audio-line" });
    const playB = el("button", { cls: "tsh-play tsh-play-lg", title: "Putar audio (R)" }, [iconEl("play", 26)]);
    const update = () => {
      const n = playCounts[key] || 0;
      status.textContent = exam ? "Diputar " + n + " / " + limit + " kali" : n ? "Boleh diputar ulang (R)" : "Tekan untuk memutar";
      playB.disabled = n >= limit;
    };
    const play = async (withQ) => {
      if ((playCounts[key] || 0) >= limit) return;
      playCounts[key] = (playCounts[key] || 0) + 1;
      update();
      panel.classList.add("is-playing");
      await tts.speakScript(script, { onLine: (i, ln) => {
        lineEl.textContent = ln ? SPEAKER_LABEL[ln.sp] + " berbicara\u2026" : "";
      } });
      if (withQ && it.speakQuestion && panel.isConnected) await tts.speak("Question. " + it.prompt);
      panel.classList.remove("is-playing");
      lineEl.textContent = "";
    };
    playB.addEventListener("click", () => play(true));
    panel.append(playB, el("div", { cls: "tsh-audio-info" }, [el("div", { cls: "tsh-audio-title", text: g ? g.title : it.type === "lcr" ? "Dengarkan kalimatnya" : "Dengarkan percakapan" }), status, lineEl]));
    if (!tts.available() || !tts.hasVoices()) {
      const tr = transcript(script);
      if (!exam) tr.style.display = "none";
      panel.append(el("div", { cls: "tsh-warn" }, ["Suara bahasa Inggris belum terdeteksi di perangkat ini (umum di Android). ", !exam ? btn("Tampilkan transkrip", () => {
        tr.style.display = "";
      }, "tsh-btn-small tsh-btn-ghost") : "Transkrip ditampilkan."]), tr);
    }
    update();
    R.replay = () => play(false);
    const already = playCounts[key] > 0;
    setTimeout(() => {
      if (!panel.isConnected) return;
      if (!already && (store.settings.autoPlay || exam)) play(true);
      else if (already && it.speakQuestion) tts.speak("Question. " + it.prompt);
    }, 250);
    return panel;
  }
  function passagePanel(group) {
    const p = el("div", { cls: "tsh-passage" + (group.small ? " is-small" : "") });
    const save = el("button", { cls: "tsh-iconbtn", title: "Jadikan kata terpilih flashcard", on: { click: () => {
      const s = window.getSelection ? String(window.getSelection()) : "";
      plugin.addCardFromSelection(s.trim(), sentenceOf(group.text, s.trim()));
    } } }, [iconEl("cards", 16)]);
    const speak = el("button", { cls: "tsh-iconbtn", title: "Bacakan teks terpilih / seluruh bacaan", on: { click: () => {
      const s = window.getSelection ? String(window.getSelection()).trim() : "";
      if (tts.speaking) tts.stop();
      else tts.speak(s || group.text);
    } } }, [iconEl("play", 16)]);
    p.append(el("div", { cls: "tsh-passage-head" }, [el("div", { cls: "tsh-passage-title", text: group.title }), el("div", { cls: "tsh-row" }, [speak, save])]));
    const paras = group.text.split(/\n\n+/);
    paras.forEach((para, i) => {
      const lines = para.split("\n");
      const pe = el("p", { cls: "tsh-para" });
      if (paras.length > 1 && !group.small) pe.append(el("span", { cls: "tsh-para-num" + (group.letters ? " is-letter" : ""), text: group.letters ? LETTERS[i] || String(i + 1) : String(i + 1) }));
      lines.forEach((ln, j) => {
        if (j) pe.append(el("br"));
        pe.append(document.createTextNode(ln));
      });
      p.append(pe);
    });
    return p;
  }
  function finish(timeout) {
    if (finished) return;
    finished = true;
    tts.stop();
    if (current && current.cleanup) current.cleanup();
    if (exam) {
      for (let i = results.length; i < items.length; i++) {
        const it = items[i];
        results.push({ item: it, c: 0, given: null, ms: 0, skipped: true, explanation: it.explanation });
        store.logAttempt({ k: it.skill, y: it.type, c: 0, ms: 0, m: "x", q: it.id, topic: it.topic });
      }
    }
    const perfect = results.length >= 10 && results.every((r) => r.c >= 0.99);
    const summary = { title: params.title, results, mode: params.mode, type: params.type, timeout, elapsed: (Date.now() - startedAt) / 1e3, xp: store.data.xp - xp0, bestCombo };
    ctx2.afterActivity({ perfect });
    if (params.onDone) params.onDone(summary);
    else ctx2.replace("results", summary);
  }
  ctx2.onKey((e) => {
    if (feedbackShown && e.key === "Enter") {
      advance();
      return true;
    }
    if ((e.key === "r" || e.key === "R") && R.replay && !feedbackShown) {
      R.replay();
      return true;
    }
    if (current && current.key && !feedbackShown) return current.key(e);
    return false;
  });
  if (!items.length) {
    body.append(el("div", { cls: "tsh-card", text: "Tidak ada soal." }));
    return;
  }
  show();
}
function transcript(script) {
  const box = el("div", { cls: "tsh-transcript" });
  for (const ln of parseScript(script)) box.append(el("div", { cls: "tsh-tr-line" }, [el("b", { text: SPEAKER_LABEL[ln.sp] + ": " }), ln.text]));
  return box;
}
function sentenceOf(text, word) {
  if (!word) return "";
  const sents = text.replace(/\n+/g, " ").match(/[^.!?]+[.!?]/g) || [];
  return (sents.find((s) => s.toLowerCase().includes(word.toLowerCase())) || "").trim();
}
var KINDS = {};
function promptEl(text) {
  const d = el("div", { cls: "tsh-q-prompt" });
  String(text).split("\n").forEach((line, li) => {
    if (li) d.append(el("br"));
    line.split(/(«[^»]+»)/).forEach((seg) => {
      if (/^«.*»$/.test(seg)) d.append(el("mark", { cls: "tsh-mark", text: seg.slice(1, -1) }));
      else if (seg) d.append(document.createTextNode(seg));
    });
  });
  return d;
}
KINDS.mcq = (R, it, box) => {
  box.append(promptEl(it.prompt));
  let sel = -1, locked = false;
  const opts = it.options.map((o, i) => el("button", { cls: "tsh-opt" + (it.options.length > 4 ? " is-compact" : ""), on: { click: () => choose(i) } }, [el("span", { cls: "tsh-opt-key", text: it.optKeys ? it.optKeys[i] : LETTERS[i] }), el("span", { cls: "tsh-opt-text", text: o })]));
  const keyOf = (i) => it.optKeys ? it.optKeys[i] : LETTERS[i];
  box.append(el("div", { cls: "tsh-opts" }, opts));
  const confirmB = btn(R.exam ? "Berikutnya" : "Periksa", () => confirm(), "mod-cta");
  confirmB.disabled = true;
  box.append(el("div", { cls: "tsh-q-actions" }, [confirmB]));
  function choose(i) {
    if (locked) return;
    sel = i;
    opts.forEach((b, j) => b.classList.toggle("is-selected", j === i));
    confirmB.disabled = false;
  }
  function confirm() {
    if (locked || sel < 0) return;
    locked = true;
    const ok = sel === it.answer;
    if (!R.exam) {
      opts[it.answer].classList.add("is-correct");
      if (!ok) opts[sel].classList.add("is-wrong");
      opts.forEach((b) => b.disabled = true);
    }
    confirmB.remove();
    R.submit(ok ? 1 : 0, keyOf(sel) + ". " + it.options[sel], { correct: keyOf(it.answer) + ". " + it.options[it.answer] });
  }
  return {
    key(e) {
      const k = e.key.toLowerCase();
      let ix = "123456789".indexOf(k);
      if (ix < 0 && k.length === 1) ix = "abcdefghij".indexOf(k);
      if (ix >= 0 && ix < it.options.length && !locked) {
        choose(ix);
        return true;
      }
      if (e.key === "Enter" && !locked && sel >= 0) {
        confirm();
        return true;
      }
      return false;
    }
  };
};
KINDS.errorid = (R, it, box) => {
  box.append(el("div", { cls: "tsh-q-instr", text: "Klik bagian bergaris bawah yang SALAH." }));
  const parts = parseErrorSentence(it.sentence);
  let sel = null, locked = false;
  const segs = {};
  const sent = el("div", { cls: "tsh-err-sentence" });
  for (const p of parts) {
    if (!p.letter) {
      sent.append(document.createTextNode(p.t));
      continue;
    }
    const s = el("button", { cls: "tsh-err-seg", on: { click: () => choose(p.letter) } }, [el("span", { cls: "tsh-err-text", text: p.t }), el("span", { cls: "tsh-err-letter", text: p.letter })]);
    segs[p.letter] = s;
    sent.append(s);
  }
  box.append(sent);
  const confirmB = btn(R.exam ? "Berikutnya" : "Periksa", () => confirm(), "mod-cta");
  confirmB.disabled = true;
  box.append(el("div", { cls: "tsh-q-actions" }, [confirmB]));
  function choose(l) {
    if (locked) return;
    sel = l;
    for (const k in segs) segs[k].classList.toggle("is-selected", k === l);
    confirmB.disabled = false;
  }
  function confirm() {
    if (locked || !sel) return;
    locked = true;
    const ok = sel === it.answer;
    if (!R.exam) {
      segs[it.answer].classList.add("is-correct");
      if (!ok) segs[sel].classList.add("is-wrong");
    }
    confirmB.remove();
    const txt = (parts.find((p) => p.letter === it.answer) || {}).t;
    R.submit(ok ? 1 : 0, sel, { correct: it.answer + " (" + txt + ")" });
  }
  return {
    key(e) {
      const k = e.key.toUpperCase();
      if ("ABCD".includes(k) && k.length === 1 && !locked) {
        choose(k);
        return true;
      }
      if ("1234".includes(e.key) && !locked) {
        choose("ABCD"["1234".indexOf(e.key)]);
        return true;
      }
      if (e.key === "Enter" && sel && !locked) {
        confirm();
        return true;
      }
      return false;
    }
  };
};
KINDS.typein = (R, it, box) => {
  box.append(el("div", { cls: "tsh-q-instr", text: (it.instr || "Ketik bentuk kata kerja yang tepat untuk mengisi bagian kosong.") + (it.hint ? " " + it.hint : "") }));
  box.append(promptEl(it.prompt));
  const inp = el("input", { cls: "tsh-input tsh-type-input", attr: { type: "text", placeholder: it.placeholder || "mis. has finished", autocomplete: "off", spellcheck: "false", autocapitalize: "off" } });
  inp.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      confirm();
    }
  });
  box.append(inp);
  const confirmB = btn(R.exam ? "Berikutnya" : "Periksa", () => confirm(), "mod-cta");
  box.append(el("div", { cls: "tsh-q-actions" }, [confirmB]));
  setTimeout(() => inp.focus(), 50);
  let locked = false;
  function confirm() {
    if (locked || !inp.value.trim()) return;
    locked = true;
    const cmp = it.cmp === "gap" ? gapSame : sameAnswer;
    const ok = [it.answer].concat(it.alts || []).some((a) => cmp(inp.value, a));
    inp.disabled = true;
    inp.classList.add(ok ? "is-correct" : "is-wrong");
    confirmB.remove();
    R.submit(ok ? 1 : 0, inp.value, { correct: it.answer + (it.alts && it.alts.length ? " (juga diterima: " + it.alts.join(", ") + ")" : "") });
  }
  return { key() {
    return false;
  } };
};
KINDS.irregular = (R, it, box) => {
  box.append(el("div", { cls: "tsh-irr-card" }, [
    el("div", { cls: "tsh-muted", text: "Kata kerja dasar (V1)" }),
    el("div", { cls: "tsh-irr-v1" }, [el("span", { text: it.v1 }), el("button", { cls: "tsh-play tsh-play-sm", on: { click: () => R.tts.speak(it.v1) } }, [iconEl("play", 12)])]),
    el("div", { cls: "tsh-muted", text: it.m })
  ]));
  const i2 = el("input", { cls: "tsh-input", attr: { type: "text", placeholder: "V2 (past)", autocomplete: "off", spellcheck: "false", autocapitalize: "off" } });
  const i3 = el("input", { cls: "tsh-input", attr: { type: "text", placeholder: "V3 (past participle)", autocomplete: "off", spellcheck: "false", autocapitalize: "off" } });
  i2.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      i3.focus();
    }
  });
  i3.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      confirm();
    }
  });
  box.append(el("div", { cls: "tsh-irr-inputs" }, [el("label", {}, [el("span", { text: "V2" }), i2]), el("label", {}, [el("span", { text: "V3" }), i3])]));
  const confirmB = btn(R.exam ? "Berikutnya" : "Periksa", () => confirm(), "mod-cta");
  box.append(el("div", { cls: "tsh-q-actions" }, [confirmB]));
  setTimeout(() => i2.focus(), 50);
  let locked = false;
  const okForm = (val, forms) => forms.split("/").some((f) => f.toLowerCase() === val.trim().toLowerCase());
  function confirm() {
    if (locked) return;
    locked = true;
    const a = okForm(i2.value, it.v2), b = okForm(i3.value, it.v3);
    [[i2, a], [i3, b]].forEach(([x, ok]) => {
      x.disabled = true;
      x.classList.add(ok ? "is-correct" : "is-wrong");
    });
    confirmB.remove();
    R.submit((a ? 0.5 : 0) + (b ? 0.5 : 0), i2.value + " \u2013 " + i3.value, { correct: it.v1 + " \u2013 " + it.v2 + " \u2013 " + it.v3, explanation: "Pola " + it.pattern + " \xB7 " + it.m });
    if (!R.exam) R.tts.speak(it.v1 + ", " + it.v2.split("/")[0] + ", " + it.v3.split("/")[0]);
  }
  return { key() {
    return false;
  } };
};
KINDS.ctw = (R, it, box) => {
  box.append(el("div", { cls: "tsh-q-instr", text: "Lengkapi huruf yang hilang pada setiap kata." }));
  const tokens = makeCTW(it.text);
  const inputs = [];
  const para = el("div", { cls: "tsh-ctw" });
  for (const t of tokens) {
    if (!t.gap) {
      para.append(document.createTextNode(t.t));
      continue;
    }
    const inp = el("input", { cls: "tsh-ctw-input", attr: { type: "text", maxlength: String(t.missing.length + 2), autocomplete: "off", spellcheck: "false", autocapitalize: "off" }, style: { width: Math.max(2, t.missing.length + 1) + "ch" } });
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        confirm();
      }
    });
    inputs.push({ inp, t });
    para.append(el("span", { cls: "tsh-ctw-word" }, [el("span", { text: t.prefix }), inp]));
  }
  box.append(para);
  const confirmB = btn(R.exam ? "Berikutnya" : "Periksa", () => confirm(), "mod-cta");
  box.append(el("div", { cls: "tsh-q-actions" }, [confirmB]));
  setTimeout(() => inputs[0] && inputs[0].inp.focus(), 50);
  let locked = false;
  function confirm() {
    if (locked) return;
    locked = true;
    let ok = 0;
    const given = [];
    for (const { inp, t } of inputs) {
      const v = inp.value.trim().toLowerCase();
      const good = v === t.missing.toLowerCase();
      given.push(t.prefix + v);
      if (good) ok++;
      if (!R.exam) {
        inp.classList.add(good ? "is-correct" : "is-wrong");
        inp.disabled = true;
        if (!good) inp.parentElement.append(el("span", { cls: "tsh-ctw-fix", text: t.full }));
      }
    }
    confirmB.remove();
    R.submit(inputs.length ? ok / inputs.length : 0, given.join(", "), { correct: inputs.map((x) => x.t.full).join(", "), explanation: ok + " dari " + inputs.length + " kata tepat." });
  }
  return { key() {
    return false;
  } };
};
KINDS.bas = (R, it, box) => {
  const { chunks: chunks2, punct } = basChunks(it.answer);
  box.append(el("div", { cls: "tsh-bas-context" }, [el("button", { cls: "tsh-play tsh-play-sm", on: { click: () => R.tts.speak(it.context) } }, [iconEl("play", 12)]), el("span", { cls: "tsh-bas-speaker", text: "A: " }), el("span", { text: it.context })]));
  box.append(el("div", { cls: "tsh-q-instr", text: "Susun potongan di bawah menjadi balasan yang benar (klik atau tekan angka)." }));
  let order = shuffle(chunks2.map((c, i) => i));
  if (order.every((v, i) => v === i) && chunks2.length > 1) order = order.reverse();
  const placed = [];
  const answerEl = el("div", { cls: "tsh-bas-answer" });
  const poolEl = el("div", { cls: "tsh-bas-pool" });
  box.append(el("div", { cls: "tsh-bas-b" }, [el("span", { cls: "tsh-bas-speaker", text: "B: " }), answerEl, el("span", { cls: "tsh-bas-punct", text: punct })]), poolEl);
  const confirmB = btn(R.exam ? "Berikutnya" : "Periksa", () => confirm(), "mod-cta");
  confirmB.disabled = true;
  const resetB = btn("Ulang", () => {
    placed.length = 0;
    draw();
  }, "tsh-btn-ghost", "repeat");
  box.append(el("div", { cls: "tsh-q-actions" }, [resetB, confirmB]));
  let locked = false;
  function draw() {
    answerEl.replaceChildren(...placed.length ? placed.map((ci, k) => el("button", { cls: "tsh-chunk is-placed", text: chunks2[ci], on: { click: () => {
      if (locked) return;
      placed.splice(k, 1);
      draw();
    } } })) : [el("span", { cls: "tsh-muted", text: "\u2026" })]);
    const remaining = order.filter((ci) => !placed.includes(ci));
    poolEl.replaceChildren(...remaining.map((ci, k) => el("button", { cls: "tsh-chunk", on: { click: () => {
      if (locked) return;
      placed.push(ci);
      draw();
    } } }, [el("span", { cls: "tsh-chunk-n", text: String(k + 1) }), chunks2[ci]])));
    confirmB.disabled = placed.length !== chunks2.length;
  }
  draw();
  function confirm() {
    if (locked || placed.length !== chunks2.length) return;
    locked = true;
    const built = placed.map((ci) => chunks2[ci]).join(" ");
    const ok = built === chunks2.join(" ");
    if (!R.exam) answerEl.classList.add(ok ? "is-correct" : "is-wrong");
    confirmB.remove();
    resetB.remove();
    R.submit(ok ? 1 : 0, built + punct, { correct: chunks2.join(" ") + punct, explanation: "" });
    if (!R.exam) R.tts.speak(chunks2.join(" ") + punct);
  }
  return {
    key(e) {
      if (locked) return false;
      const remaining = order.filter((ci) => !placed.includes(ci));
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= remaining.length) {
        placed.push(remaining[n - 1]);
        draw();
        return true;
      }
      if (e.key === "Backspace" && placed.length) {
        placed.pop();
        draw();
        return true;
      }
      if (e.key === "Enter") {
        confirm();
        return true;
      }
      return false;
    }
  };
};
KINDS.dict = (R, it, box) => {
  let plays = 0;
  const limit = R.exam ? 2 : Infinity;
  const status = el("span", { cls: "tsh-muted" });
  const play = () => {
    if (plays >= limit) return;
    plays++;
    status.textContent = R.exam ? "Diputar " + plays + "/" + limit : "";
    R.tts.speak(it.sentence);
  };
  const slow = () => {
    R.tts.speak(it.sentence, { rateMul: 0.7 });
  };
  box.append(el("div", { cls: "tsh-audio" }, [el("button", { cls: "tsh-play tsh-play-lg", on: { click: play } }, [iconEl("play", 26)]), el("div", { cls: "tsh-audio-info" }, [el("div", { cls: "tsh-audio-title", text: "Dengarkan lalu ketik kalimatnya" }), status, R.exam ? null : btn("Putar pelan", slow, "tsh-btn-ghost tsh-btn-small")])]));
  const ta = el("textarea", { cls: "tsh-input tsh-dict-area", attr: { rows: "2", placeholder: "Ketik kalimat yang kamu dengar\u2026 (Enter untuk periksa)", spellcheck: "false" } });
  ta.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      confirm();
    }
  });
  box.append(ta);
  const confirmB = btn(R.exam ? "Berikutnya" : "Periksa", () => confirm(), "mod-cta");
  box.append(el("div", { cls: "tsh-q-actions" }, [confirmB]));
  R.replay = play;
  setTimeout(() => {
    play();
    ta.focus();
  }, 250);
  let locked = false;
  function confirm() {
    if (locked) return;
    locked = true;
    const d = diffWords(it.sentence, ta.value);
    const node = el("div", { cls: "tsh-diff" }, d.words.map((w) => el("span", { cls: w.ok ? "is-ok" : "is-miss", text: w.w + " " })));
    ta.disabled = true;
    confirmB.remove();
    const c = d.score >= 0.999 ? 1 : Math.round(d.score * 100) / 100;
    R.submit(c, ta.value, { correct: it.sentence, explanation: "Kata hijau = tepat, merah = terlewat/salah.", node });
  }
  return { key() {
    return false;
  } };
};
function recorderWidget(R, opts) {
  const wrap = el("div", { cls: "tsh-rec" });
  const supported = Recorder.supported();
  const bar = progress(0, "tsh-progress-thin");
  const label = el("span", { cls: "tsh-rec-label" });
  const audioHost = el("div", { cls: "tsh-rec-audio" });
  const recB = btn("Rekam", () => toggle(), "tsh-btn-rec", "mic");
  let rec = null, timer = null, t0 = 0, url = null, stopped = false;
  wrap.append(el("div", { cls: "tsh-row" }, [recB, label]), bar, audioHost);
  if (!supported) {
    recB.disabled = true;
    label.textContent = "Mikrofon/perekam tidak didukung di perangkat ini. Ucapkan jawabanmu dengan lantang, lalu nilai sendiri.";
  } else label.textContent = "Maks " + opts.maxSec + " detik";
  async function start() {
    try {
      rec = new Recorder();
      await rec.start();
    } catch (e) {
      label.textContent = "Tidak bisa mengakses mikrofon: " + (e.message || e) + ". Ucapkan dengan lantang lalu nilai sendiri.";
      rec = null;
      if (opts.onDone) opts.onDone(null);
      return;
    }
    t0 = Date.now();
    wrap.classList.add("is-recording");
    recB.querySelector("span").textContent = "Berhenti";
    timer = setInterval(() => {
      const s = (Date.now() - t0) / 1e3;
      bar.firstChild.style.width = Math.min(100, s / opts.maxSec * 100) + "%";
      label.textContent = "Merekam\u2026 " + fmtClock(opts.maxSec - s);
      if (s >= opts.maxSec) stop();
    }, 200);
  }
  async function stop() {
    if (!rec) return;
    clearInterval(timer);
    const r = rec;
    rec = null;
    const blob = await r.stop();
    wrap.classList.remove("is-recording");
    recB.querySelector("span").textContent = "Rekam ulang";
    label.textContent = "Selesai (" + Math.round((Date.now() - t0) / 1e3) + " detik)";
    if (blob) {
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(blob);
      audioHost.replaceChildren(el("audio", { attr: { controls: "", src: url } }));
      if (R.settings.saveRecordings && opts.name) R.plugin.saveRecording(blob, opts.name, r.ext);
    }
    if (!stopped && opts.onDone) opts.onDone(blob);
  }
  function toggle() {
    if (rec) stop();
    else start();
  }
  return {
    el: wrap,
    start,
    stop,
    cleanup() {
      stopped = true;
      clearInterval(timer);
      if (rec) {
        rec.release();
        rec = null;
      }
      if (url) URL.revokeObjectURL(url);
    }
  };
}
function selfRate(choices, onPick) {
  const row = el("div", { cls: "tsh-selfrate" });
  choices.forEach(([label, val, cls]) => row.append(el("button", { cls: "tsh-btn " + (cls || ""), text: label, on: { click: () => {
    row.querySelectorAll("button").forEach((b) => b.disabled = true);
    onPick(val, label);
  } } })));
  return row;
}
KINDS.lar = (R, it, box) => {
  const words = it.sentence.split(/\s+/).length;
  const maxSec = Math.max(6, Math.round(4 + words * 0.7));
  box.append(el("div", { cls: "tsh-q-instr", text: (it.title ? it.title + " \u2014 " : "") + "Dengarkan kalimat sekali, lalu ulangi persis seperti yang kamu dengar." }));
  const textEl = el("div", { cls: "tsh-lar-text is-hidden", text: it.sentence });
  const play = () => R.tts.speak(it.sentence);
  box.append(el("div", { cls: "tsh-audio" }, [el("button", { cls: "tsh-play tsh-play-lg", on: { click: play } }, [iconEl("play", 26)]), el("div", { cls: "tsh-audio-info" }, [el("div", { cls: "tsh-audio-title", text: "Kalimat " + it.id.split("-").pop() + " dari 7" }), R.exam ? null : btn("Tampilkan teks", () => textEl.classList.toggle("is-hidden"), "tsh-btn-ghost tsh-btn-small", "eye")])]));
  box.append(textEl);
  R.replay = R.exam ? null : play;
  const rw = recorderWidget(R, { maxSec, name: "listen-repeat-" + it.id, onDone: () => askRate() });
  box.append(rw.el);
  const rateHost = el("div");
  box.append(rateHost);
  let asked = false;
  if (!Recorder.supported()) askRate();
  else if (!R.exam) rateHost.append(btn("Lewati rekaman, nilai sendiri", () => askRate(), "tsh-btn-ghost tsh-btn-small"));
  function askRate() {
    if (asked) return;
    asked = true;
    textEl.classList.remove("is-hidden");
    rateHost.replaceChildren(
      el("div", { cls: "tsh-q-instr", text: "Bandingkan dengan teks/audio. Seberapa tepat ulanganmu?" }),
      el("div", { cls: "tsh-row" }, [btn("Putar contoh", play, "tsh-btn-ghost", "play")]),
      selfRate([["Tepat semua", 1, "mod-cta"], ["1\u20132 kata meleset", 0.7], ["Banyak yang meleset", 0.3]], (v) => R.submit(v, "penilaian diri", { explanation: "Tips: tirukan juga tekanan kata dan intonasinya, bukan hanya kata-katanya.", silent: true }))
    );
  }
  setTimeout(async () => {
    await play();
    if (R.exam && box.isConnected && Recorder.supported()) rw.start();
  }, 300);
  return { cleanup: () => rw.cleanup(), key() {
    return false;
  } };
};
KINDS.interview = (R, it, box) => {
  box.append(el("div", { cls: "tsh-interview" }, [
    el("div", { cls: "tsh-avatar" }, [iconEl("speech", 22)]),
    el("div", {}, [el("div", { cls: "tsh-muted", text: "Wawancara \xB7 " + it.title }), it.intro ? el("div", { cls: "tsh-intro", text: it.intro }) : null, el("div", { cls: "tsh-q-prompt", text: it.question })])
  ]));
  const play = async () => {
    if (it.intro) await R.tts.speak(it.intro);
    await R.tts.speak(it.question, { keep: !!it.intro });
  };
  box.append(el("div", { cls: "tsh-row" }, [btn("Dengar pertanyaan", () => play(), "tsh-btn-ghost", "play")]));
  const maxSec = it.maxSec || 45;
  const rw = recorderWidget(R, { maxSec, name: "interview-" + it.id, onDone: () => askRate() });
  box.append(rw.el);
  const tipsList = it.ielts && maxSec <= 30 ? ["Jawab langsung, lalu kembangkan 1\u20132 kalimat (alasan/contoh).", "Hindari jawaban satu kata 'Yes/No'.", "Pakai variasi: 'I'd say\u2026', 'To be honest\u2026', 'Generally speaking\u2026'."] : it.ielts ? ["Beri pendapat yang jelas.", "Jelaskan alasan + contoh (pribadi, negara, global).", "Bandingkan sudut pandang: 'On the other hand\u2026'.", "Spekulasi masa depan: 'In the future, I imagine\u2026'."] : ["Jawab langsung (1 kalimat).", "Beri 1\u20132 alasan.", "Tambahkan contoh nyata dari pengalamanmu.", "Tutup dengan kalimat ringkas yang menegaskan pendapat."];
  box.append(el("details", { cls: "tsh-details" }, [el("summary", { text: "Kerangka jawaban " + maxSec + " detik" }), el("ol", {}, tipsList.map((t) => el("li", { text: t })))]));
  const rateHost = el("div");
  box.append(rateHost);
  let asked = false;
  if (!Recorder.supported()) askRate();
  else if (!R.exam) rateHost.append(btn("Lewati rekaman, nilai sendiri", () => askRate(), "tsh-btn-ghost tsh-btn-small"));
  function askRate() {
    if (asked) return;
    asked = true;
    if (it.ielts) {
      rateHost.replaceChildren(ieltsRubric(R, IELTS_SPEAK_CRIT, "Dengarkan rekamanmu, lalu nilai dengan band IELTS (4\u20139):"));
      return;
    }
    const crit = [["Kelancaran", "Bicara tanpa banyak jeda/pengulangan"], ["Pengucapan", "Mudah dipahami, tekanan kata tepat"], ["Isi & organisasi", "Menjawab pertanyaan, ada alasan & contoh"]];
    const vals = [3, 3, 3];
    const host = el("div", { cls: "tsh-rubric" });
    crit.forEach(([name, desc], i) => {
      const row = el("div", { cls: "tsh-rubric-row" }, [el("div", {}, [el("b", { text: name }), el("div", { cls: "tsh-muted", text: desc })])]);
      const scale = el("div", { cls: "tsh-scale" });
      for (let v = 0; v <= 5; v++) scale.append(el("button", { cls: "tsh-scale-btn" + (v === vals[i] ? " is-active" : ""), text: String(v), on: { click: (e) => {
        vals[i] = v;
        scale.querySelectorAll("button").forEach((b, k) => b.classList.toggle("is-active", k === v));
      } } }));
      row.append(scale);
      host.append(row);
    });
    rateHost.replaceChildren(el("div", { cls: "tsh-q-instr", text: "Dengarkan rekamanmu, lalu nilai dengan jujur (0\u20135):" }), host, el("div", { cls: "tsh-q-actions" }, [btn(R.exam ? "Berikutnya" : "Simpan penilaian", () => R.submit(mean(vals) / 5, "rubrik " + vals.join("/"), { explanation: "Skor rubrik rata-rata " + mean(vals).toFixed(1) + " / 5.", silent: true }), "mod-cta")]));
  }
  setTimeout(async () => {
    await play();
    if (R.exam && box.isConnected && Recorder.supported()) rw.start();
  }, 300);
  return { cleanup: () => rw.cleanup(), key() {
    return false;
  } };
};
var IELTS_SPEAK_CRIT = [["Fluency & Coherence", "Lancar, jarang berhenti, ide runtut"], ["Lexical Resource", "Variasi kosakata, parafrase, kolokasi"], ["Grammatical Range & Accuracy", "Variasi struktur, sedikit kesalahan"], ["Pronunciation", "Jelas, intonasi & tekanan kata alami"]];
var IELTS_WRITE_CRIT = {
  task1: [["Task Achievement", "Ada overview, fitur utama, data akurat"], ["Coherence & Cohesion", "Paragraf logis, penghubung tepat"], ["Lexical Resource", "Kosakata tren/perbandingan bervariasi"], ["Grammatical Range & Accuracy", "Struktur beragam, sedikit kesalahan"]],
  task2: [["Task Response", "Menjawab semua bagian soal, posisi jelas"], ["Coherence & Cohesion", "Paragraf logis, satu ide pokok per paragraf"], ["Lexical Resource", "Kosakata akademik tepat & bervariasi"], ["Grammatical Range & Accuracy", "Kalimat kompleks, sedikit kesalahan"]]
};
var BAND_HINT = { 4: "terbatas", 5: "cukup", 6: "kompeten", 7: "baik", 8: "sangat baik", 9: "ahli" };
function ieltsRubric(R, crit, title, init, extraBefore, onSave) {
  const vals = crit.map(() => init || 6);
  const host = el("div", { cls: "tsh-rubric" });
  const out = el("div", { cls: "tsh-band-out" });
  const upd = () => {
    const b = Math.round(mean(vals) * 2) / 2;
    out.replaceChildren(el("span", { text: "Band rata-rata " }), el("b", { text: b.toFixed(1) }), el("span", { cls: "tsh-muted", text: " \xB7 " + (BAND_HINT[Math.floor(b)] || "") }));
  };
  crit.forEach(([name, desc], i) => {
    const row = el("div", { cls: "tsh-rubric-row" }, [el("div", {}, [el("b", { text: name }), el("div", { cls: "tsh-muted", text: desc })])]);
    const scale = el("div", { cls: "tsh-scale" });
    for (let v = 4; v <= 9; v++) scale.append(el("button", { cls: "tsh-scale-btn" + (v === vals[i] ? " is-active" : ""), text: String(v), title: BAND_HINT[v], on: { click: () => {
      vals[i] = v;
      scale.querySelectorAll("button").forEach((b, k) => b.classList.toggle("is-active", k === v - 4));
      upd();
    } } }));
    row.append(scale);
    host.append(row);
  });
  upd();
  const save = () => {
    const b = mean(vals);
    if (onSave) onSave(b);
    R.submit(b / 9, "band " + vals.join("/"), { explanation: "Band rata-rata " + (Math.round(b * 2) / 2).toFixed(1) + " (penilaian diri berdasarkan descriptor IELTS).", silent: true });
  };
  return el("div", { cls: "tsh-ielts-rubric" }, [el("div", { cls: "tsh-q-instr", text: title }), extraBefore || null, host, out, el("div", { cls: "tsh-q-actions" }, [btn(R.exam ? "Berikutnya" : "Simpan band", save, "mod-cta")])]);
}
KINDS.cuecard = (R, it, box) => {
  box.append(el("div", { cls: "tsh-cuecard" }, [
    el("div", { cls: "tsh-cuecard-kicker", text: "IELTS Speaking \xB7 Part 2" }),
    el("div", { cls: "tsh-cuecard-title", text: it.card }),
    el("div", { cls: "tsh-muted", text: "You should say:" }),
    el("ul", {}, it.bullets.map((b) => el("li", { text: b }))),
    el("div", { cls: "tsh-cuecard-explain", text: it.explainLine })
  ]));
  const notes = el("textarea", { cls: "tsh-input tsh-cue-notes", attr: { rows: "4", placeholder: "Catatan kata kunci (1 menit)\u2026", spellcheck: "false" } });
  const phase = el("div", { cls: "tsh-cue-phase" });
  const bar = progress(0, "tsh-progress-thin");
  const recHost = el("div");
  const rateHost = el("div");
  box.append(phase, bar, notes, recHost, rateHost);
  let iv = null, rw = null, asked = false;
  const rate = () => {
    if (asked) return;
    asked = true;
    clearInterval(iv);
    rateHost.replaceChildren(ieltsRubric(R, IELTS_SPEAK_CRIT, "Dengarkan rekamanmu dan nilai dengan band IELTS (4\u20139):"));
  };
  function startTalk() {
    clearInterval(iv);
    phase.replaceChildren(iconEl("mic", 16), el("span", { text: " Bicara 1\u20132 menit. Usahakan minimal 1 menit 30 detik." }));
    bar.firstChild.style.width = "0%";
    rw = recorderWidget(R, { maxSec: 120, name: "cuecard-" + it.id, onDone: () => rate() });
    recHost.replaceChildren(rw.el);
    if (Recorder.supported()) rw.start();
    else rate();
    if (!R.exam && Recorder.supported()) rateHost.replaceChildren(btn("Lewati rekaman, nilai sendiri", () => rate(), "tsh-btn-ghost tsh-btn-small"));
  }
  const t0 = Date.now(), prep = 60;
  phase.replaceChildren(iconEl("clock", 16), el("span", { text: " Waktu persiapan 1:00" }));
  const skip = btn("Mulai bicara sekarang", () => startTalk(), "tsh-btn-small");
  recHost.append(skip);
  iv = setInterval(() => {
    const left = prep - (Date.now() - t0) / 1e3;
    bar.firstChild.style.width = Math.min(100, (prep - left) / prep * 100) + "%";
    phase.replaceChildren(iconEl("clock", 16), el("span", { text: " Waktu persiapan " + fmtClock(left) }));
    if (left <= 0) {
      if (R.settings.sounds) beep("");
      startTalk();
    }
  }, 250);
  setTimeout(() => notes.focus(), 60);
  setTimeout(() => R.tts.speak(it.card), 200);
  return { cleanup: () => {
    clearInterval(iv);
    if (rw) rw.cleanup();
  }, key() {
    return false;
  } };
};
var TRANSITIONS = ["however", "therefore", "for example", "for instance", "in addition", "moreover", "furthermore", "although", "because", "first", "second", "finally", "on the other hand", "in my opinion", "i believe", "as a result", "in conclusion", "while", "whereas", "instead", "also", "such as", "consequently", "that said", "overall"];
function writingHeuristic(text, it, academicSet) {
  const words = countWords(text);
  const lower = " " + text.toLowerCase().replace(/\s+/g, " ") + " ";
  const sentences = (text.match(/[^.!?]+[.!?]/g) || []).length || (words ? 1 : 0);
  const avgLen = sentences ? words / sentences : 0;
  const trans = TRANSITIONS.filter((t) => lower.includes(" " + t + " ") || lower.includes(" " + t + ",")).length;
  const tokens = new Set(text.toLowerCase().match(/[a-z]+/g) || []);
  const acad = [...tokens].filter((w) => academicSet.has(w));
  let s = 0;
  const notes = [];
  const wr = Math.min(1, words / it.minWords);
  s += wr * 1.5;
  notes.push("Panjang: " + words + " kata (min " + it.minWords + ")");
  const sl = avgLen >= 10 && avgLen <= 26 ? 1 : avgLen > 0 ? 0.5 : 0;
  s += sl;
  notes.push("Rata-rata " + avgLen.toFixed(1) + " kata/kalimat");
  const tr = trans >= 3 ? 1 : trans >= 1 ? 0.5 : 0;
  s += tr;
  notes.push("Kata transisi: " + trans);
  const ac = acad.length >= 5 ? 1 : acad.length >= 2 ? 0.5 : 0;
  s += ac;
  notes.push("Kosakata akademik: " + acad.length + (acad.length ? " (" + acad.slice(0, 8).join(", ") + ")" : ""));
  if (it.mode === "task1") {
    const ov = /\b(overall|in general|it is clear that|it is evident|generally speaking)\b/i.test(text);
    const nums = (text.match(/\d+(\.\d+)?\s*(%|percent|per cent|percentage points|thousand|million|hours|years|doctors)?/gi) || []).length;
    s += (ov ? 0.25 : 0) + (nums >= 4 ? 0.25 : nums >= 2 ? 0.1 : 0);
    notes.push("Overview ('Overall\u2026'): " + (ov ? "ada" : "BELUM ada \u2014 wajib untuk band 6+"));
    notes.push("Data/angka dikutip: " + nums);
    if (/\b(i think|i believe|in my opinion)\b/i.test(text)) notes.push("Hindari opini pribadi di Task 1.");
  } else if (it.mode === "task2") {
    const pos = /\b(i (strongly )?(agree|disagree|believe|would argue)|in my (view|opinion)|this essay (will|argues))\b/i.test(text);
    const concl = /\b(in conclusion|to conclude|to sum up|in summary|overall,)\b/i.test(text);
    const paras = text.split(/\n\s*\n/).filter((p) => p.trim().split(/\s+/).length >= 25).length;
    s += (pos ? 0.2 : 0) + (concl ? 0.15 : 0) + (paras >= 4 ? 0.15 : 0);
    notes.push("Posisi/opini jelas: " + (pos ? "ya" : "belum terlihat"));
    notes.push("Kesimpulan: " + (concl ? "ada" : "belum ada"));
    notes.push("Paragraf (\u226525 kata): " + paras + " (ideal 4\u20135)");
  } else if (it.mode === "email") {
    const greet = /\b(dear|hi|hello)\b/i.test(text), close = /(regards|sincerely|best wishes|thank you|thanks|see you)/i.test(text);
    s += (greet ? 0.25 : 0) + (close ? 0.25 : 0);
    notes.push("Salam pembuka/penutup: " + (greet ? "ada" : "tidak ada") + " / " + (close ? "ada" : "tidak ada"));
  } else {
    const names = (it.posts || []).map((p) => p.name.toLowerCase());
    const ref = names.some((n) => lower.includes(n));
    s += ref ? 0.5 : 0;
    notes.push("Merespons teman diskusi: " + (ref ? "ya" : "belum"));
  }
  return { score: Math.min(5, s), words, notes, acad };
}
KINDS.write = (R, it, box) => {
  const academic = R.plugin.academicWordSet();
  if (it.mode === "task1" || it.mode === "task2") {
    box.append(el("div", { cls: "tsh-write-prompt" }, [
      el("div", { cls: "tsh-q-instr", text: (it.mode === "task1" ? "IELTS Writing Task 1" : "IELTS Writing Task 2 \xB7 " + it.essayKind) + " \xB7 " + it.minutes + " menit \xB7 min. " + it.minWords + " kata" }),
      el("p", { cls: "tsh-ielts-prompt", text: it.prompt }),
      it.mode === "task1" ? renderChart(it.chart) : null
    ]));
  } else if (it.mode === "email") {
    box.append(el("div", { cls: "tsh-write-prompt" }, [el("div", { cls: "tsh-q-instr", text: "Write an Email \xB7 " + it.minutes + " menit" }), el("p", { text: it.situation }), el("div", { text: "Dalam email-mu, lakukan:" }), el("ul", {}, it.tasks.map((t) => el("li", { text: t })))]));
  } else {
    const posts = el("div", { cls: "tsh-posts" }, it.posts.map((p) => el("div", { cls: "tsh-post" }, [el("div", { cls: "tsh-post-name", text: p.name }), el("div", { text: p.text })])));
    box.append(el("div", { cls: "tsh-write-prompt" }, [el("div", { cls: "tsh-q-instr", text: "Academic Discussion \xB7 " + it.minutes + " menit \xB7 min. " + it.minWords + " kata" }), el("div", { cls: "tsh-prof" }, [el("b", { text: it.professor + ": " }), it.question]), posts]));
  }
  const ta = el("textarea", { cls: "tsh-input tsh-write-area", attr: { rows: it.mode === "task2" ? "16" : "12", placeholder: it.mode === "email" ? "Dear \u2026," : it.mode === "task1" ? "The chart shows\u2026 Overall, \u2026" : it.mode === "task2" ? "Pendahuluan (parafrase + posisi)\u2026" : "Tulis tanggapanmu di sini\u2026", spellcheck: "false" } });
  const statsEl = el("div", { cls: "tsh-write-stats" });
  const timerEl = el("span", { cls: "tsh-timer" });
  box.append(el("div", { cls: "tsh-row tsh-row-between" }, [statsEl, timerEl]), ta);
  const checklist = el("div", { cls: "tsh-checklist" });
  const checks = it.mode === "email" ? it.tasks : it.mode === "task1" ? ["Kalimat pembuka memparafrase soal", "Paragraf overview (tren/fitur utama)", "2 paragraf detail dengan angka", "Membandingkan, tanpa opini pribadi"] : it.mode === "task2" ? ["Pendahuluan: parafrase + posisi jelas", "2 paragraf isi: ide pokok + penjelasan + contoh", "Menjawab SEMUA bagian pertanyaan", "Kesimpulan menegaskan posisi"] : ["Menyatakan pendapat dengan jelas", "Menanggapi minimal satu teman", "Memberi alasan dan contoh", "Menambah gagasan baru"];
  checks.forEach((c) => checklist.append(el("label", { cls: "tsh-check" }, [el("input", { attr: { type: "checkbox" } }), el("span", { text: c })])));
  box.append(checklist);
  const submitB = btn(R.exam ? "Kirim & lanjut" : "Selesai menulis", () => submit(), "mod-cta");
  box.append(el("div", { cls: "tsh-q-actions" }, [submitB]));
  const end = Date.now() + it.minutes * 6e4;
  const tick = () => {
    const left = (end - Date.now()) / 1e3;
    timerEl.replaceChildren(iconEl("clock", 14), document.createTextNode(" " + fmtClock(left)));
    timerEl.classList.toggle("is-low", left < 60);
    if (left <= 0 && R.exam && !locked) submit();
  };
  const iv = setInterval(tick, 500);
  tick();
  const upd = () => {
    const w = countWords(ta.value);
    statsEl.textContent = w + " kata" + (w < it.minWords ? " \xB7 target " + it.minWords : " \u2713");
    statsEl.classList.toggle("is-ok", w >= it.minWords);
  };
  ta.addEventListener("input", upd);
  upd();
  setTimeout(() => ta.focus(), 50);
  let locked = false;
  function submit() {
    if (locked) return;
    locked = true;
    clearInterval(iv);
    ta.disabled = true;
    submitB.remove();
    const h = writingHeuristic(ta.value, it, academic);
    R.store.data.writings.push({ t: Date.now(), id: it.id, type: it.mode, text: ta.value, score: h.score });
    if (R.store.data.writings.length > 60) R.store.data.writings.shift();
    const isIelts = it.mode === "task1" || it.mode === "task2";
    const hBand = Math.max(3, Math.min(9, Math.round((3 + h.score * 1.2) * 2) / 2));
    if (R.exam) {
      if (isIelts) R.submit(hBand / 9, ta.value, { explanation: "Perkiraan band otomatis " + hBand.toFixed(1) + " (heuristik)." });
      else R.submit(h.score / 5, ta.value, { explanation: "Skor otomatis " + h.score.toFixed(1) + "/5." });
      return;
    }
    if (isIelts) {
      const panel2 = el("div", { cls: "tsh-card tsh-write-review" }, [
        el("div", { cls: "tsh-card-title" }, [iconEl("chart"), el("span", { text: "Analisis otomatis: perkiraan band " + hBand.toFixed(1) })]),
        el("ul", {}, h.notes.map((n) => el("li", { text: n })))
      ]);
      const sampleText = it.sample || it.outline;
      const sample2 = el("div", { cls: "tsh-sample" }, [el("div", { cls: "tsh-card-title", text: it.sample ? "Contoh jawaban (target band 7+)" : "Kerangka jawaban band 7+" }), ...sampleText.split("\n").map((l) => el("div", { text: l || " " }))]);
      panel2.append(el("details", { cls: "tsh-details", attr: { open: "" } }, [el("summary", { text: it.sample ? "Lihat contoh jawaban" : "Lihat kerangka" }), sample2]));
      panel2.append(ieltsRubric(R, IELTS_WRITE_CRIT[it.mode], "Bandingkan dengan contoh, lalu nilai tulisanmu per kriteria (band 4\u20139):", Math.max(4, Math.min(9, Math.round(hBand))), btn("Simpan ke vault", () => R.plugin.saveWriting(it, ta.value, h), "tsh-btn-ghost tsh-btn-small", "save")));
      box.append(panel2);
      return;
    }
    const vals = [Math.round(h.score), Math.round(h.score), Math.round(h.score)];
    const panel = el("div", { cls: "tsh-card tsh-write-review" }, [
      el("div", { cls: "tsh-card-title" }, [iconEl("chart"), el("span", { text: "Analisis otomatis: " + h.score.toFixed(1) + " / 5" })]),
      el("ul", {}, h.notes.map((n) => el("li", { text: n }))),
      el("div", { cls: "tsh-q-instr", text: "Bandingkan dengan contoh jawaban, lalu sesuaikan nilai rubrik (0\u20135):" })
    ]);
    const crit = ["Tugas terpenuhi", "Organisasi & alur", "Tata bahasa & kosakata"];
    crit.forEach((name, i) => {
      const scale = el("div", { cls: "tsh-scale" });
      for (let v = 0; v <= 5; v++) scale.append(el("button", { cls: "tsh-scale-btn" + (v === vals[i] ? " is-active" : ""), text: String(v), on: { click: () => {
        vals[i] = v;
        scale.querySelectorAll("button").forEach((b, k) => b.classList.toggle("is-active", k === v));
      } } }));
      panel.append(el("div", { cls: "tsh-rubric-row" }, [el("b", { text: name }), scale]));
    });
    const sample = el("div", { cls: "tsh-sample" }, [el("div", { cls: "tsh-card-title", text: "Contoh jawaban skor tinggi" }), ...it.sample.split("\n").map((l) => el("div", { text: l || "\xA0" }))]);
    panel.append(el("details", { cls: "tsh-details", attr: { open: "" } }, [el("summary", { text: "Lihat contoh jawaban" }), sample]));
    panel.append(el("div", { cls: "tsh-q-actions" }, [
      btn("Simpan ke vault", () => R.plugin.saveWriting(it, ta.value, h), "tsh-btn-ghost", "save"),
      btn("Simpan nilai", () => R.submit(mean(vals) / 5, ta.value, { explanation: "Nilai rubrik " + mean(vals).toFixed(1) + " / 5.", silent: true }), "mod-cta")
    ]));
    box.append(panel);
  }
  return { cleanup: () => clearInterval(iv), key() {
    return false;
  } };
};
function renderResults(ctx2, sum) {
  const { root, store } = ctx2;
  const res = sum.results || [];
  const acc = res.length ? mean(res.map((r) => r.c)) : 0;
  ctx2.header("Hasil: " + (sum.title || "Latihan"), { onBack: () => sum.section ? ctx2.back() : ctx2.home(), sub: sum.timeout ? "Waktu habis" : sum.mode === "exam" ? "Mode ujian" : "Mode latihan" });
  const correct = res.filter((r) => r.c >= 0.99).length;
  const top = el("div", { cls: "tsh-card tsh-result-top" }, [
    ring(acc),
    el("div", { cls: "tsh-result-stats" }, [
      el("div", { cls: "tsh-h2", text: correct + " / " + res.length + " benar" }),
      el("div", { cls: "tsh-muted", text: "Waktu " + fmtClock(sum.elapsed || 0) + " \xB7 rata-rata " + Math.round((sum.elapsed || 0) / Math.max(1, res.length)) + " detik/soal \xB7 +" + (sum.xp || 0) + " XP" }),
      estLine(res)
    ])
  ]);
  root.append(top);
  if (res.length >= 5 && acc >= 0.8) setTimeout(() => confetti(), 200);
  if (sum.bestCombo >= 3) top.querySelector(".tsh-result-stats").append(el("div", { cls: "tsh-combo is-static", text: "Combo terbaik \xD7" + sum.bestCombo }));
  const byTopic = {};
  res.forEach((r) => {
    const k = QTYPE_LABEL[r.item.topic] || topicName(ctx2, r.item.topic) || TYPE_INFO[r.item.type].name;
    (byTopic[k] = byTopic[k] || []).push(r.c);
  });
  if (Object.keys(byTopic).length > 1) {
    const box = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title", text: "Rincian per jenis" })]);
    Object.entries(byTopic).sort((a, b) => mean(a[1]) - mean(b[1])).forEach(([k, xs]) => box.append(el("div", { cls: "tsh-bar-row" }, [el("span", { cls: "tsh-bar-label", text: k }), progress(mean(xs)), el("span", { cls: "tsh-bar-val", text: pct(mean(xs)) + " (" + xs.length + ")" })])));
    root.append(box);
  }
  const wrong = res.filter((r) => r.c < 0.99 && r.item.kind !== "write" && r.item.kind !== "lar" && r.item.kind !== "interview" && r.item.kind !== "cuecard");
  root.append(el("div", { cls: "tsh-row" }, [
    wrong.length ? btn("Ulangi yang salah (" + wrong.length + ")", () => startSet(ctx2, null, { items: wrong.map((r) => r.item), title: "Ulangi yang salah" }), "mod-cta", "repeat") : null,
    sum.type ? btn("Set baru", () => {
      ctx2.back();
      startSet(ctx2, sum.type, sum.mode === "exam" ? { mode: "exam" } : {});
    }, "", "play") : null,
    btn("Beranda", () => ctx2.home(), "")
  ]));
  const list = el("div", { cls: "tsh-review-list" });
  res.forEach((r, i) => {
    const it = r.item;
    const q = (it.v1 ? it.v1 + " (" + it.m + ")" : it.card || it.prompt || it.sentence || it.question || it.context || (it.text ? it.text.slice(0, 90) + "\u2026" : TYPE_INFO[it.type].name)).replace(/[«»]/g, "");
    const det = el("details", { cls: "tsh-review-item " + (r.c >= 0.99 ? "is-good" : r.c >= 0.5 ? "is-mid" : "is-bad") }, [
      el("summary", {}, [el("span", { cls: "tsh-review-n", text: String(i + 1) }), el("span", { cls: "tsh-review-q", text: q.replace(/\[([A-D]):([^\]]+)\]/g, "$2") }), el("span", { cls: "tsh-review-c", text: r.skipped ? "kosong" : r.c >= 0.99 ? "\u2713" : r.c <= 0.01 ? "\u2717" : pct(r.c) })])
    ]);
    if (r.given != null && it.kind !== "write") det.append(el("div", {}, [el("b", { text: "Jawabanmu: " }), String(r.given)]));
    if (r.correct) det.append(el("div", {}, [el("b", { text: "Kunci: " }), r.correct]));
    if (r.explanation) det.append(el("div", { cls: "tsh-muted", text: r.explanation }));
    list.append(det);
  });
  root.append(el("div", { cls: "tsh-section-title", text: "Pembahasan" }), list);
}
function topicName(ctx2, t) {
  const g = ctx2.bank.grammar.find((x) => x.id === t);
  return g ? g.name : null;
}
function estLine(res) {
  const types = new Set(res.map((r) => r.item.type));
  const acc = mean(res.map((r) => r.c));
  if (res.length < 5) return null;
  const parts = [];
  if ([...types].every((t) => ["itpA", "itpB", "itpC"].includes(t))) parts.push("Setara Listening ITP \u2248 " + itpSection("L", acc));
  else if ([...types].every((t) => ["structure", "errorid"].includes(t))) parts.push("Setara Structure ITP \u2248 " + itpSection("S", acc));
  else if ([...types].every((t) => t === "reading")) parts.push("Setara Reading ITP \u2248 " + itpSection("R", acc));
  else if ([...types].every((t) => t === "ieltsL")) {
    parts.push("Setara IELTS Listening \u2248 band " + ieltsBandLR("L", acc).toFixed(1));
    return el("div", { cls: "tsh-est-line", text: parts.join(" \xB7 ") + " (perkiraan)" });
  } else if ([...types].every((t) => t === "ieltsR")) {
    parts.push("Setara IELTS Academic Reading \u2248 band " + ieltsBandLR("R", acc).toFixed(1));
    return el("div", { cls: "tsh-est-line", text: parts.join(" \xB7 ") + " (perkiraan)" });
  } else if ([...types].every((t) => /^ielts[WS]/.test(t))) {
    parts.push("Band IELTS \u2248 " + ieltsBandWS(acc).toFixed(1));
    return el("div", { cls: "tsh-est-line", text: parts.join(" \xB7 ") + " (penilaian diri)" });
  } else if ([...types].every((t) => t.startsWith("vocab"))) return el("div", { cls: "tsh-est-line", text: "Latihan kosakata \xB7 akurasi " + pct(acc) });
  parts.push("band iBT \u2248 " + bandFromAccuracy(acc).toFixed(1));
  return el("div", { cls: "tsh-est-line", text: parts.join(" \xB7 ") + " (perkiraan)" });
}
function ring(frac, size) {
  size = size || 92;
  const r = size / 2 - 8, c = 2 * Math.PI * r;
  const wrap = el("div", { cls: "tsh-ring", style: { width: size + "px", height: size + "px" } });
  const ns = "http://www.w3.org/2000/svg";
  const s = document.createElementNS(ns, "svg");
  s.setAttribute("viewBox", "0 0 " + size + " " + size);
  s.setAttribute("width", size);
  s.setAttribute("height", size);
  const bg = document.createElementNS(ns, "circle");
  [["cx", size / 2], ["cy", size / 2], ["r", r], ["class", "tsh-ring-bg"]].forEach(([k, v]) => bg.setAttribute(k, v));
  const fg = document.createElementNS(ns, "circle");
  [["cx", size / 2], ["cy", size / 2], ["r", r], ["class", "tsh-ring-fg"], ["stroke-dasharray", c], ["stroke-dashoffset", c * (1 - Math.max(0, Math.min(1, frac)))], ["transform", "rotate(-90 " + size / 2 + " " + size / 2 + ")"]].forEach(([k, v]) => fg.setAttribute(k, v));
  s.append(bg, fg);
  wrap.append(s, el("div", { cls: "tsh-ring-label", text: pct(frac) }));
  return wrap;
}

// src/screens/mock.js
var KINDS2 = {
  "itp-mini": { name: "ITP Mini", desc: "\xB144 menit \xB7 3 bagian \xB7 \xB145 soal", fmt: "itp" },
  "itp-full": { name: "ITP Penuh", desc: "115 menit \xB7 140 soal \xB7 urutan & waktu seperti tes asli", fmt: "itp" },
  "ibt": { name: "iBT 2026 Simulasi", desc: "\xB165 menit \xB7 Reading, Listening, Writing, Speaking", fmt: "ibt" },
  "ielts": { name: "IELTS Academic Simulasi", desc: "\xB12 jam 45 menit \xB7 Listening 4 bagian, Reading 3 bacaan, Writing Task 1+2, Speaking 3 part", fmt: "ielts" }
};
function renderMockMenu(ctx2) {
  const { root, store } = ctx2;
  ctx2.header("Mock Test", { sub: "Simulasi berwaktu, tanpa pembahasan sampai selesai" });
  const grid = el("div", { cls: "tsh-grid tsh-grid-4" });
  root.append(grid);
  for (const [id, k] of Object.entries(KINDS2)) {
    grid.append(el("div", { cls: "tsh-card tsh-mock-card" + (k.fmt === store.settings.format ? " is-rec" : "") }, [
      el("div", { cls: "tsh-tile-icon" }, [iconEl("clock", 22)]),
      el("div", { cls: "tsh-h2", text: k.name }),
      el("div", { cls: "tsh-muted", text: k.desc }),
      btn("Mulai", () => ctx2.go("mock", { kind: id }), "mod-cta")
    ]));
  }
  root.append(el("div", { cls: "tsh-help", text: "Tips: kerjakan di tempat tenang dengan headphone. Audio hanya diputar " + store.settings.examPlays + "\xD7 di mode ujian. Kamu bisa keluar kapan saja; jawaban yang sudah dikerjakan tetap tercatat." }));
  const hist = store.data.mocks.slice().reverse();
  if (hist.length) {
    const box = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("list"), el("span", { text: "Riwayat mock test" })])]);
    const tbl = el("table", { cls: "tsh-table" }, [el("tr", {}, ["Tanggal", "Jenis", "Rincian", "Skor"].map((h) => el("th", { text: h })))]);
    hist.slice(0, 15).forEach((m) => tbl.append(el("tr", {}, [
      el("td", { text: new Date(m.t).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) }),
      el("td", { text: (KINDS2[m.kind] || {}).name || m.kind }),
      el("td", { text: Object.entries(m.sections).map(([k, v]) => k + " " + v).join(" \xB7 ") }),
      el("td", { cls: "tsh-strong", text: String(m.total) })
    ])));
    box.append(tbl);
    root.append(box);
  }
}
function renderMock(ctx2, params) {
  const { root, store, bank } = ctx2;
  const kind = params.kind || "itp-mini";
  if (!params.sections) {
    params.sections = kind === "ielts" ? bank.mockIELTS(store) : kind === "ibt" ? bank.mockIBT(store) : bank.mockITP(store, kind === "itp-full");
    params.secIdx = 0;
    params.secResults = [];
  }
  const secs = params.sections;
  if (params.secIdx >= secs.length) return finalResults(ctx2, params, kind);
  const sec = secs[params.secIdx];
  if (!params.inSection) {
    ctx2.header(KINDS2[kind].name, { sub: "Bagian " + (params.secIdx + 1) + " dari " + secs.length });
    const box = el("div", { cls: "tsh-card tsh-mock-intro" }, [
      el("div", { cls: "tsh-steps" }, secs.map((s, i) => el("div", { cls: "tsh-step" + (i < params.secIdx ? " is-done" : i === params.secIdx ? " is-active" : "") }, [el("span", { text: String(i + 1) }), el("div", { text: s.name })]))),
      el("div", { cls: "tsh-h2", text: sec.name }),
      el("div", { cls: "tsh-muted", text: sec.items.length + " soal \xB7 " + sec.minutes + " menit" }),
      el("ul", {}, instructions(sec).map((t) => el("li", { text: t }))),
      btn("Mulai bagian ini", () => {
        params.inSection = true;
        ctx2.view.render();
      }, "mod-cta tsh-btn-wide")
    ]);
    root.append(box);
    ctx2.onKey((e) => {
      if (e.key === "Enter") {
        params.inSection = true;
        ctx2.view.render();
        return true;
      }
      return false;
    });
    return;
  }
  renderRunner(ctx2, {
    title: KINDS2[kind].name + " \xB7 " + sec.name,
    sub: "Bagian " + (params.secIdx + 1) + "/" + secs.length,
    items: sec.items,
    mode: "exam",
    timeLimit: sec.minutes * 60,
    onDone: (summary) => {
      summary.section = sec.sec;
      summary.name = sec.name;
      params.secResults.push(summary);
      params.secIdx++;
      params.inSection = false;
      ctx2.view.render();
    }
  });
}
function instructions(sec) {
  const m = {
    L: ["Audio diputar otomatis; perhatikan baik-baik karena hanya bisa diputar terbatas.", "Part A: dialog pendek. Part B: percakapan panjang. Part C: kuliah.", "Pilih jawaban lalu tekan Berikutnya (atau Enter)."],
    S: ["Sentence Completion: pilih yang melengkapi kalimat.", "Written Expression: klik bagian kalimat yang salah.", "Rata-rata \xB137 detik per soal."],
    R: ["Bacaan tampil di samping soal.", "Kelola waktu: \xB111 menit per bacaan.", "Gunakan tombol kartu untuk menyimpan kata baru setelah tes."],
    reading: ["Complete the Words, Read in Daily Life, dan Read an Academic Passage.", "Ketik huruf yang hilang langsung di paragraf."],
    listening: ["Choose a Response, Conversation, Announcement, Academic Talk.", "Audio diputar terbatas."],
    writing: ["Build a Sentence: susun potongan kata.", "Write an Email (7 menit) dan Academic Discussion (10 menit) dinilai otomatis secara heuristik."],
    speaking: ["Listen and Repeat lalu Take an Interview.", "Rekaman otomatis dimulai setelah audio; nilai dirimu setelah merekam."],
    "ielts-listening": ["4 bagian: percakapan sehari-hari, monolog, diskusi akademik, kuliah.", "Audio hanya diputar terbatas (sesuai Pengaturan; tes asli: 1\xD7).", "Isian: perhatikan batas kata (NO MORE THAN TWO WORDS AND/OR A NUMBER) dan ejaan."],
    "ielts-reading": ["3 bacaan, \xB120 menit per bacaan.", "TRUE/FALSE/NOT GIVEN: NOT GIVEN bila informasinya tidak ada di teks.", "Matching headings: baca kalimat pertama & terakhir paragraf."],
    "ielts-writing": ["Task 1: \xB120 menit, minimal 150 kata \u2014 wajib ada overview.", "Task 2: \xB140 menit, minimal 250 kata \u2014 Task 2 bernilai dua kali Task 1.", "Dinilai otomatis secara heuristik (perkiraan kasar)."],
    "ielts-speaking": ["Part 1: pertanyaan ringan (\xB130 detik/jawaban).", "Part 2: 1 menit persiapan, bicara hingga 2 menit.", "Part 3: diskusi lebih abstrak (\xB160 detik/jawaban). Nilai dirimu dengan band 4\u20139."]
  };
  return m[sec.sec] || [];
}
function finalResults(ctx2, params, kind) {
  const { root, store } = ctx2;
  ctx2.header("Hasil " + KINDS2[kind].name, { onBack: () => ctx2.home() });
  const sections = {};
  let total, cefr, frac;
  if (kind === "ielts") {
    const b = {};
    for (const s of params.secResults) {
      const acc = mean(s.results.map((r) => r.c));
      let band;
      if (s.section === "ielts-listening") band = ieltsBandLR("L", acc);
      else if (s.section === "ielts-reading") band = ieltsBandLR("R", acc);
      else if (s.section === "ielts-writing") {
        const t1 = s.results.find((r) => r.item.type === "ieltsW1"), t2 = s.results.find((r) => r.item.type === "ieltsW2");
        band = ieltsBandWS(((t1 ? t1.c : 0) + 2 * (t2 ? t2.c : 0)) / 3);
      } else band = ieltsBandWS(acc);
      b[s.name] = band;
      sections[s.name] = band.toFixed(1);
    }
    const vals = Object.values(b);
    const ov = ieltsOverall(vals);
    total = ov.toFixed(1);
    cefr = ieltsCefr(ov);
    frac = ov / 9;
  } else if (kind === "ibt") {
    const bands = [];
    for (const s of params.secResults) {
      const b = bandFromAccuracy(mean(s.results.map((r) => r.c)));
      sections[s.name] = b.toFixed(1);
      bands.push(b);
    }
    total = roundHalf(mean(bands)).toFixed(1);
    cefr = bandCefr(Number(total));
    frac = Number(total) / 6;
  } else {
    const sc = {};
    for (const s of params.secResults) {
      const v = itpSection(s.section, mean(s.results.map((r) => r.c)));
      sc[s.section] = v;
      sections[s.section] = v;
    }
    total = itpTotal(sc.L || 31, sc.S || 31, sc.R || 31);
    cefr = itpCefr(total);
    frac = (total - 310) / (677 - 310);
  }
  if (!params.saved) {
    store.data.mocks.push({ t: Date.now(), kind, sections, total });
    store.save();
    params.saved = true;
    ctx2.afterActivity();
  }
  root.append(el("div", { cls: "tsh-card tsh-result-top" }, [
    ring(frac, 110),
    el("div", {}, [
      el("div", { cls: "tsh-muted", text: "Skor perkiraan" }),
      el("div", { cls: "tsh-big", text: String(total) }),
      el("div", { cls: "tsh-h2", text: "CEFR " + cefr }),
      el("div", { cls: "tsh-muted", text: kind === "ielts" ? "Estimasi dari tabel konversi perkiraan & penilaian diri, bukan skor resmi IELTS." : "Estimasi dari tabel konversi perkiraan, bukan skor resmi ETS." })
    ])
  ]));
  const box = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title", text: "Per bagian" })]);
  params.secResults.forEach((s) => {
    const acc = mean(s.results.map((r) => r.c));
    box.append(el("div", { cls: "tsh-bar-row" }, [
      el("span", { cls: "tsh-bar-label", text: s.name }),
      el("span", { cls: "tsh-bar-val", text: Math.round(acc * 100) + "% \xB7 " + (kind === "ibt" || kind === "ielts" ? "band " + sections[s.name] : "skor " + sections[s.section]) + " \xB7 " + fmtClock(s.elapsed) }),
      btn("Pembahasan", () => ctx2.go("results", s), "tsh-btn-small")
    ]));
  });
  root.append(box);
  root.append(el("div", { cls: "tsh-row" }, [btn("Mock lagi", () => ctx2.replace("mock", { kind }), ""), btn("Lihat wawasan", () => ctx2.go("insights"), ""), btn("Beranda", () => ctx2.home(), "mod-cta")]));
}

// src/screens/library.js
var MAT_LABEL = { new: "Baru", learning: "Belajar", young: "Muda", mature: "Matang" };
function renderVocab(ctx2, params) {
  const { root, bank, store, tts } = ctx2;
  ctx2.header("Kamus Kosakata", { sub: bank.vocab.length + " kata akademik + " + bank.idioms.length + " idiom" });
  const all = bank.vocab.concat(bank.idioms);
  const topics = ["Semua"].concat([...new Set(all.map((v) => v.topic))]);
  let topic = params.topic || "Semua", q = "", status = "all";
  const search = el("input", { cls: "tsh-input", attr: { type: "search", placeholder: "Cari kata Inggris atau arti Indonesia\u2026" } });
  const chips = el("div", { cls: "tsh-chips tsh-chips-sm" });
  const statusChips = el("div", { cls: "tsh-chips tsh-chips-sm" });
  const list = el("div", { cls: "tsh-vocab-list" });
  const countEl = el("div", { cls: "tsh-muted" });
  root.append(el("div", { cls: "tsh-card tsh-sticky" }, [search, chips, statusChips, el("div", { cls: "tsh-row tsh-row-between" }, [countEl, btn("Ulas topik ini", () => ctx2.go("review", { deck: topic === "Semua" ? "all" : topic === "Idiom & Ungkapan Lisan" ? "idiom" : "topic:" + topic, mode: "en-id" }), "tsh-btn-small mod-cta", "cards")])]), list);
  const drawChips = () => {
    chips.replaceChildren(...topics.map((t) => el("button", { cls: "tsh-chip" + (t === topic ? " is-active" : ""), text: t, on: { click: () => {
      topic = t;
      drawChips();
      draw();
    } } })));
    statusChips.replaceChildren(...[["all", "Semua status"], ["new", "Baru"], ["learning", "Belajar"], ["young", "Muda"], ["mature", "Matang"]].map(([k, l]) => el("button", { cls: "tsh-chip" + (k === status ? " is-active" : ""), text: l, on: { click: () => {
      status = k;
      drawChips();
      draw();
    } } })));
  };
  let limit = 80;
  const draw = () => {
    const qq = q.toLowerCase();
    const xs = all.filter((v) => (topic === "Semua" || v.topic === topic) && (!qq || v.w.toLowerCase().includes(qq) || v.m.toLowerCase().includes(qq)) && (status === "all" || cardMaturity(store.data.cards[v.id]) === status));
    countEl.textContent = xs.length + " kata";
    list.replaceChildren();
    xs.slice(0, limit).forEach((v) => {
      const m = cardMaturity(store.data.cards[v.id]);
      const det = el("details", { cls: "tsh-vocab" }, [
        el("summary", {}, [
          el("button", { cls: "tsh-play tsh-play-sm", on: { click: (e) => {
            e.preventDefault();
            tts.speak(v.w);
          } } }, [iconEl("play", 12)]),
          el("span", { cls: "tsh-vocab-w", text: v.w }),
          el("span", { cls: "tsh-pos", text: v.pos }),
          el("span", { cls: "tsh-vocab-m", text: v.m }),
          el("span", { cls: "tsh-mat is-" + m, text: MAT_LABEL[m] })
        ]),
        v.ex ? el("div", { cls: "tsh-example" }, [el("button", { cls: "tsh-play tsh-play-sm", on: { click: () => tts.speak(v.ex) } }, [iconEl("play", 12)]), el("span", { text: v.ex })]) : null,
        v.syn ? el("div", { cls: "tsh-syn" }, [el("b", { text: "Sinonim: " }), v.syn]) : null,
        el("div", { cls: "tsh-muted", text: v.topic + (store.data.cards[v.id] && store.data.cards[v.id].state ? " \xB7 jatuh tempo " + new Date(store.data.cards[v.id].due).toLocaleDateString("id-ID") : "") })
      ]);
      list.append(det);
    });
    if (xs.length > limit) list.append(btn("Tampilkan lebih banyak", () => {
      limit += 120;
      draw();
    }, "tsh-btn-wide"));
  };
  search.addEventListener("input", () => {
    q = search.value;
    limit = 80;
    draw();
  });
  drawChips();
  draw();
}
function renderGrammar(ctx2, params) {
  const { root, bank, store } = ctx2;
  ctx2.header("Pola Grammar", { sub: bank.grammar.length + " pola yang sering diuji di Structure & Written Expression" });
  const acc = store.accuracyBy((a) => a.k === "structure" ? a.tp : null);
  for (const g of bank.grammar) {
    const n1 = (bank.types.structure || []).filter((x) => x.topic === g.id).length;
    const n2 = (bank.types.errorid || []).filter((x) => x.topic === g.id).length;
    const a = acc[g.id];
    const det = el("details", { cls: "tsh-card tsh-grammar", attr: params.open === g.id ? { open: "" } : {} }, [
      el("summary", {}, [el("span", { cls: "tsh-grammar-name", text: g.name }), el("span", { cls: "tsh-muted", text: n1 + n2 + " soal" + (a ? " \xB7 akurasi " + pct(a.acc) : "") })]),
      el("p", { text: g.explain }),
      el("ul", {}, g.rules.map((r) => el("li", { text: r }))),
      el("div", { cls: "tsh-examples" }, g.examples.map(([w, r]) => el("div", { cls: "tsh-ex-pair" }, [el("div", { cls: "tsh-ex-wrong" }, [iconEl("x", 14), el("span", { text: w })]), el("div", { cls: "tsh-ex-right" }, [iconEl("check", 14), el("span", { text: r })])]))),
      el("div", { cls: "tsh-row" }, [
        n1 ? btn("Latih Sentence Completion (" + n1 + ")", () => startSet(ctx2, "structure", { topic: g.id, n: 10, title: g.name }), "tsh-btn-small mod-cta") : null,
        n2 ? btn("Latih Cari Kesalahan (" + n2 + ")", () => startSet(ctx2, "errorid", { topic: g.id, n: 10, title: g.name }), "tsh-btn-small") : null
      ])
    ]);
    if (a) det.querySelector("summary").append(progress(a.acc));
    root.append(det);
    if (params.open === g.id) setTimeout(() => det.scrollIntoView && det.scrollIntoView({ block: "start" }), 50);
  }
}
function renderErrors(ctx2) {
  const { root, bank, store } = ctx2;
  const ids = Object.keys(store.data.errors).filter((id) => bank.get(id));
  ctx2.header("Buku Kesalahan", { sub: ids.length + " soal \xB7 jawab benar 2\xD7 untuk menghapus dari daftar" });
  if (!ids.length) {
    root.append(el("div", { cls: "tsh-card tsh-done" }, [el("div", { cls: "tsh-done-icon" }, [iconEl("check", 40)]), el("div", { cls: "tsh-h2", text: "Tidak ada kesalahan yang perlu diulang" })]));
    return;
  }
  root.append(el("div", { cls: "tsh-row" }, [
    btn("Ulangi semua (maks 20)", () => startSet(ctx2, null, { items: ids.sort((a, b) => store.data.errors[b].n - store.data.errors[a].n).slice(0, 20).map((id) => bank.get(id)), title: "Ulangi kesalahan" }), "mod-cta", "repeat"),
    btn("Ekspor ke catatan", () => ctx2.plugin.exportErrors(), "", "save")
  ]));
  const by = {};
  ids.forEach((id) => {
    const e = store.data.errors[id];
    (by[e.k] = by[e.k] || []).push(id);
  });
  for (const [k, xs] of Object.entries(by)) {
    const box = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-row tsh-row-between" }, [el("div", { cls: "tsh-card-title" }, [iconEl(SKILLS[k] ? SKILLS[k].icon : "alert"), el("span", { text: (SKILLS[k] ? SKILLS[k].name : k) + " (" + xs.length + ")" })]), btn("Ulangi", () => startSet(ctx2, null, { items: xs.slice(0, 15).map((id) => bank.get(id)), title: "Ulangi kesalahan " + (SKILLS[k] ? SKILLS[k].name : "") }), "tsh-btn-small")])]);
    xs.slice(0, 40).forEach((id) => {
      const it = bank.get(id);
      const e = store.data.errors[id];
      const q = (it.v1 ? it.v1 + " \u2013 ? \u2013 ?" : it.prompt || it.sentence || it.question || it.context || it.text || "").replace(/\[([A-D]):([^\]]+)\]/g, "$2").replace(/[«»]/g, "");
      box.append(el("div", { cls: "tsh-err-row" }, [el("span", { cls: "tsh-tag", text: TYPE_INFO[it.type].name.split("\xB7")[0].trim() }), el("span", { cls: "tsh-err-q", text: q.length > 140 ? q.slice(0, 140) + "\u2026" : q }), el("span", { cls: "tsh-muted", text: e.n + "\xD7 salah" })]));
    });
    root.append(box);
  }
}
function renderBadges(ctx2) {
  const { root, store } = ctx2;
  const lv = store.level();
  const st = store.streak();
  ctx2.header("Lencana & Progres", { sub: "Level " + lv.level + " \xB7 " + lv.xp + " XP \xB7 streak " + st.count + " hari" });
  const top = el("div", { cls: "tsh-grid tsh-grid-3" }, [
    el("div", { cls: "tsh-card tsh-stat" }, [el("div", { cls: "tsh-stat-label" }, [iconEl("star"), el("span", { text: "Level " + lv.level })]), el("div", { cls: "tsh-stat-value", text: lv.xp + " XP" }), progress(lv.cur / lv.need), el("div", { cls: "tsh-stat-meta", text: lv.need - lv.cur + " XP lagi ke level " + (lv.level + 1) })]),
    el("div", { cls: "tsh-card tsh-stat" }, [el("div", { cls: "tsh-stat-label" }, [iconEl("flame"), el("span", { text: "Streak" })]), el("div", { cls: "tsh-stat-value", text: st.count + " hari" }), el("div", { cls: "tsh-stat-meta", text: "Hari dihitung bila mencapai " + store.settings.dailyXp + " XP. 1 pembeku streak otomatis per minggu." })]),
    el("div", { cls: "tsh-card tsh-stat" }, [el("div", { cls: "tsh-stat-label" }, [iconEl("trophy"), el("span", { text: "Lencana" })]), el("div", { cls: "tsh-stat-value", text: Object.keys(store.data.badges).length + " / " + BADGES.length }), el("div", { cls: "tsh-stat-meta", text: Object.keys(store.data.claimed).length + " tantangan harian selesai" })])
  ]);
  root.append(top);
  const grid = el("div", { cls: "tsh-badges" });
  for (const b of BADGES) {
    const got = store.data.badges[b.id];
    grid.append(el("div", { cls: "tsh-badge-card" + (got ? " is-got" : "") }, [
      el("div", { cls: "tsh-badge-icon" }, [iconEl(b.icon, 26)]),
      el("div", { cls: "tsh-badge-name", text: b.name }),
      el("div", { cls: "tsh-muted", text: b.desc }),
      got ? el("div", { cls: "tsh-badge-date", text: new Date(got).toLocaleDateString("id-ID") }) : null
    ]));
  }
  root.append(el("div", { cls: "tsh-section-title", text: "Semua lencana" }), grid);
}
function renderPlan(ctx2) {
  const { root, store, plugin } = ctx2;
  const s = store.settings;
  ctx2.header("Rencana Belajar", { sub: "Atur target, tanggal tes, dan waktu harian" });
  const form = el("div", { cls: "tsh-card tsh-form" });
  const field = (label, input, hint) => form.append(el("label", { cls: "tsh-field" }, [el("span", { cls: "tsh-field-label", text: label }), input, hint ? el("span", { cls: "tsh-muted", text: hint }) : null]));
  const fmt2 = el("select", { cls: "tsh-input" }, [el("option", { attr: { value: "itp" }, text: "TOEFL ITP (310\u2013677)" }), el("option", { attr: { value: "ibt" }, text: "TOEFL iBT 2026 (band 1\u20136)" }), el("option", { attr: { value: "ielts" }, text: "IELTS Academic (band 1\u20139)" })]);
  fmt2.value = s.format;
  const tItp = el("input", { cls: "tsh-input", attr: { type: "number", min: "310", max: "677", step: "1" } });
  tItp.value = s.targetItp;
  const tIbt = el("input", { cls: "tsh-input", attr: { type: "number", min: "1", max: "6", step: "0.5" } });
  tIbt.value = s.targetIbt;
  const tIe = el("input", { cls: "tsh-input", attr: { type: "number", min: "1", max: "9", step: "0.5" } });
  tIe.value = s.targetIelts || 6.5;
  const date = el("input", { cls: "tsh-input", attr: { type: "date" } });
  date.value = s.testDate || "";
  const mins = el("input", { cls: "tsh-input", attr: { type: "number", min: "5", max: "300", step: "5" } });
  mins.value = s.minutesPerDay;
  field("Format tes", fmt2);
  field("Target skor ITP", tItp, "Umumnya beasiswa dalam negeri meminta 500\u2013550.");
  field("Target band iBT", tIbt, "Band 4.0 \u2248 B2, 5.0 \u2248 C1.");
  field("Target band IELTS", tIe, "LPDP Magister LN 6.5 \xB7 Doktor LN 7.0 \xB7 LSHTM MSc Public Health 7.5.");
  field("Tanggal tes", date);
  field("Menit belajar per hari", mins);
  form.append(btn("Simpan rencana", () => {
    s.format = fmt2.value;
    s.targetItp = Number(tItp.value) || 550;
    s.targetIbt = Number(tIbt.value) || 4.5;
    s.targetIelts = Number(tIe.value) || 6.5;
    s.testDate = date.value;
    s.minutesPerDay = Number(mins.value) || 30;
    const m2 = s.minutesPerDay;
    s.newPerDay = m2 >= 60 ? 30 : m2 >= 30 ? 20 : 10;
    s.dailyXp = Math.max(50, Math.round(m2 * 3.5 / 10) * 10);
    store.save();
    ctx2.notify("Rencana disimpan");
    ctx2.refresh();
  }, "mod-cta"));
  root.append(form);
  const m = s.minutesPerDay;
  const weak = plugin.weakestSkill();
  const days = s.testDate ? daysBetween(dayKey(), s.testDate) : null;
  const rec = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("calendar"), el("span", { text: "Rencana harian yang disarankan (" + m + " menit)" })])]);
  const cardMin = Math.round(m * 0.3), skillMin = Math.round(m * 0.5), audioMin = m - cardMin - skillMin;
  const ul = el("ol", {}, [
    el("li", { text: "Flashcard \xB1" + cardMin + " menit: semua kartu jatuh tempo + " + s.newPerDay + " kartu baru." }),
    el("li", { text: "Latihan skill \xB1" + skillMin + " menit: fokus " + SKILLS[weak.skill].name + " (skill terlemah), lalu bergantian dengan skill lain." }),
    el("li", { text: "Audio \xB1" + audioMin + " menit: dikte, shadowing, atau Listen and Repeat." }),
    el("li", { text: "Setiap akhir pekan: 1 mock test " + (s.format === "itp" ? "ITP Mini (atau Penuh 2 minggu sekali)" : s.format === "ielts" ? "IELTS Academic (atau per bagian bila waktu terbatas)" : "iBT") + "." })
  ]);
  rec.append(ul);
  if (days != null) {
    let phase;
    if (days < 0) phase = "Tanggal tes sudah lewat. Atur tanggal baru untuk rencana berikutnya.";
    else if (days <= 7) phase = "Minggu terakhir: kurangi kartu baru, ulangi buku kesalahan, dan kerjakan 2 mock test penuh.";
    else if (days <= 30) phase = "Fase pemantapan: 2 mock test per minggu, fokus kecepatan dan tipe soal terlemah.";
    else phase = "Fase membangun dasar: perbanyak kosakata dan pola grammar, mock test seminggu sekali.";
    rec.append(el("div", { cls: "tsh-callout", text: (days >= 0 ? days + " hari menuju tes. " : "") + phase }));
  }
  root.append(rec);
}

// src/screens/tenses.js
var TIMES = [["pres", "Present", "Sekarang"], ["past", "Past", "Lampau"], ["fut", "Future", "Akan datang"], ["pf", "Past Future", "Akan, dilihat dari lampau"]];
var ASPECTS = [["simple", "Simple"], ["cont", "Continuous"], ["perf", "Perfect"], ["perf-cont", "Perfect Continuous"]];
function mastery(store) {
  return store.accuracyBy((a) => a.k === "tense" && TENSE_BY_ID[a.tp] ? a.tp : null);
}
function renderTenseHub(ctx2) {
  const { root, store, bank } = ctx2;
  const acc = store.skillAccuracy("tense");
  ctx2.header("Tense & Kata Kerja", { sub: "16 tense \xB7 " + bank.irregular.length + " kata kerja tak beraturan \xB7 " + (acc.acc == null ? "belum ada latihan" : "akurasi " + pct(acc.acc)) });
  const hero = el("div", { cls: "tsh-hero tsh-hero-tense" }, [
    el("div", { cls: "tsh-hero-text" }, [
      el("div", { cls: "tsh-hero-kicker", text: "PETA 16 TENSE" }),
      el("div", { cls: "tsh-hero-title", text: "Waktu \xD7 Aspek = Tense" }),
      el("div", { cls: "tsh-hero-sub", text: "Klik kotak mana pun untuk melihat rumus, timeline animasi, contoh beraudio, dan kesalahan umum. Warna bar menunjukkan penguasaanmu." })
    ]),
    el("div", { cls: "tsh-hero-actions" }, [
      btn("Konjugator", () => ctx2.go("conjugator", {}), "tsh-btn-glass", "repeat"),
      btn("Tense Dash", () => ctx2.go("game", { id: "tensedash" }), "tsh-btn-glass", "bolt")
    ])
  ]);
  root.append(hero);
  const m = mastery(store);
  const grid = el("div", { cls: "tsh-tmatrix" });
  grid.append(el("div", { cls: "tsh-tm-corner" }));
  TIMES.forEach(([t, name, sub]) => grid.append(el("div", { cls: "tsh-tm-col tsh-time-" + t }, [el("b", { text: name }), el("span", { text: sub })])));
  ASPECTS.forEach(([a, aname]) => {
    grid.append(el("div", { cls: "tsh-tm-row", text: aname }));
    TIMES.forEach(([t]) => {
      const T = TENSES.find((x) => x.time === t && x.aspect === a);
      const mm = m[T.id];
      const cell = el("button", { cls: "tsh-tm-cell tsh-time-" + t, on: { click: () => ctx2.go("tense", { id: T.id }) } }, [
        el("div", { cls: "tsh-tm-name", text: T.name }),
        el("div", { cls: "tsh-tm-formula", text: T.formula.pos }),
        miniTimeline(T),
        el("div", { cls: "tsh-tm-foot" }, [progress(mm ? mm.acc : 0, mm ? mm.acc >= 0.8 ? "is-good" : mm.acc >= 0.5 ? "is-mid" : "is-bad" : ""), el("span", { text: mm ? pct(mm.acc) : "\u2014" })])
      ]);
      grid.append(cell);
    });
  });
  root.append(el("div", { cls: "tsh-card tsh-card-flush" }, [grid]));
  root.append(el("div", { cls: "tsh-section-title", text: "Latihan tense" }));
  const pg = el("div", { cls: "tsh-grid tsh-grid-3" });
  const byType = store.accuracyBy((a) => a.y, (a) => a.k === "tense");
  for (const type of ["tenseFill", "tenseType", "tenseId", "tenseSignal", "irregular"]) {
    const info = TYPE_INFO[type];
    const st = byType[type];
    pg.append(el("div", { cls: "tsh-card tsh-practice-card" }, [
      el("div", { cls: "tsh-type-name", text: info.name }),
      el("div", { cls: "tsh-muted", text: info.desc + " \xB7 " + bank.count(type) + " soal" }),
      st ? progress(st.acc) : null,
      el("div", { cls: "tsh-row" }, [btn("Latihan", () => startSet(ctx2, type), "mod-cta tsh-btn-small", "play"), btn("Ujian", () => startSet(ctx2, type, { mode: "exam" }), "tsh-btn-small", "clock"), st ? el("span", { cls: "tsh-muted", text: pct(st.acc) + " \xB7 " + st.n }) : null])
    ]));
  }
  root.append(pg);
  root.append(el("div", { cls: "tsh-section-title", text: "Alat bantu" }));
  const tools = el("div", { cls: "tsh-grid tsh-grid-3" });
  const tool = (icon, name, meta, fn) => tools.append(el("button", { cls: "tsh-tile tsh-tile-row", on: { click: fn } }, [el("div", { cls: "tsh-tile-icon" }, [iconEl(icon, 20)]), el("div", {}, [el("div", { cls: "tsh-tile-name", text: name }), el("div", { cls: "tsh-tile-meta", text: meta })])]));
  tool("repeat", "Konjugator 16 tense", "Ketik kata kerja apa pun, lihat semua bentuknya", () => ctx2.go("conjugator", {}));
  tool("list", "Tabel kata kerja tak beraturan", bank.irregular.length + " kata \xB7 pola AAA/ABB/ABA/ABC", () => ctx2.go("irregularTable", {}));
  tool("cards", "Flashcard V1\u2013V2\u2013V3", "Hafalkan dengan pengulangan berjarak", () => ctx2.go("review", { deck: "irregular", mode: "en-id" }));
}
function renderTenseDetail(ctx2, params) {
  const { root, tts, store } = ctx2;
  const T = TENSE_BY_ID[params.id] || TENSES[0];
  const idx = TENSE_ORDER.indexOf(T.id);
  const prev = TENSE_ORDER[(idx + 15) % 16], next = TENSE_ORDER[(idx + 1) % 16];
  ctx2.header(T.name, { sub: T.idName, right: [
    el("button", { cls: "tsh-iconbtn", title: TENSE_BY_ID[prev].name, on: { click: () => ctx2.replace("tense", { id: prev }) } }, [iconEl("back", 18)]),
    el("button", { cls: "tsh-iconbtn tsh-flip-x", title: TENSE_BY_ID[next].name, on: { click: () => ctx2.replace("tense", { id: next }) } }, [iconEl("back", 18)])
  ] });
  const tl = el("div", { cls: "tsh-card tsh-timeline-card tsh-time-" + T.time }, [
    el("div", { cls: "tsh-card-title" }, [iconEl("clock"), el("span", { text: "Timeline" })]),
    timeline(T),
    el("div", { cls: "tsh-row tsh-row-between" }, [el("div", { cls: "tsh-muted", text: T.uses[0] + "." }), btn("Putar ulang animasi", () => {
      const n = timeline(T);
      tl.replaceChild(n, tl.children[1]);
    }, "tsh-btn-small tsh-btn-ghost", "repeat")])
  ]);
  root.append(tl);
  const f = el("div", { cls: "tsh-grid tsh-grid-3" });
  [["pos", "+", "Positif", "is-good"], ["neg", "\u2212", "Negatif", "is-bad"], ["q", "?", "Tanya", "is-info"]].forEach(([k, sym, label, cls]) => {
    f.append(el("div", { cls: "tsh-formula " + cls }, [el("div", { cls: "tsh-formula-sym", text: sym }), el("div", {}, [el("div", { cls: "tsh-muted", text: label }), el("div", { cls: "tsh-formula-text" }, colorFormula(T.formula[k]))])]));
  });
  root.append(f);
  if (T.formula.nominal) root.append(el("div", { cls: "tsh-callout", text: "Kalimat nominal (tanpa kata kerja utama): " + T.formula.nominal }));
  const g = el("div", { cls: "tsh-grid tsh-grid-2" });
  g.append(el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("target"), el("span", { text: "Kapan dipakai" })]), el("ul", { cls: "tsh-uses" }, T.uses.map((u) => el("li", { text: u })))]));
  g.append(el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("bolt"), el("span", { text: "Kata penanda waktu" })]), el("div", { cls: "tsh-chips" }, T.signals.map((s) => el("span", { cls: "tsh-chip tsh-chip-static", text: s }))), el("div", { cls: "tsh-callout", text: T.tip })]));
  root.append(g);
  const ex = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-row tsh-row-between" }, [el("div", { cls: "tsh-card-title" }, [iconEl("speech"), el("span", { text: "Contoh kalimat" })]), btn("Putar semua", async () => {
    for (const [en] of T.examples) {
      const ok = await tts.speak(en, { keep: true });
      if (!ok) break;
      await new Promise((r) => setTimeout(r, 400));
    }
  }, "tsh-btn-small tsh-btn-ghost", "play")])]);
  T.examples.forEach(([en, idn]) => {
    const tr = el("div", { cls: "tsh-ex-id", text: idn });
    ex.append(el("div", { cls: "tsh-ex-row" }, [
      el("button", { cls: "tsh-play tsh-play-sm", on: { click: () => tts.speak(en) } }, [iconEl("play", 12)]),
      el("div", { cls: "tsh-ex-body", on: { click: () => tr.classList.toggle("is-open") } }, [el("div", { cls: "tsh-ex-en", text: en }), tr])
    ]));
  });
  ex.append(el("div", { cls: "tsh-muted", text: "Klik kalimat untuk melihat terjemahannya." }));
  root.append(ex);
  const mk = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("alert"), el("span", { text: "Kesalahan umum" })])]);
  T.mistakes.forEach(([w, r, note]) => mk.append(el("div", { cls: "tsh-ex-pair" }, [el("div", { cls: "tsh-ex-wrong" }, [iconEl("x", 14), el("span", { text: w })]), el("div", { cls: "tsh-ex-right" }, [iconEl("check", 14), el("span", { text: r })])]), el("div", { cls: "tsh-muted tsh-note", text: note })));
  root.append(mk);
  const n1 = (ctx2.bank.types.tenseFill || []).filter((x) => x.topic === T.id).length;
  root.append(el("div", { cls: "tsh-row" }, [
    btn("Latih " + T.name + " (" + n1 + " soal)", () => startSet(ctx2, "tenseFill", { topic: T.id, n: 12, title: T.name }), "mod-cta", "play"),
    btn("Versi ketik", () => startSet(ctx2, "tenseType", { topic: T.id, n: 12, title: T.name + " \xB7 ketik" }), "", "pen"),
    btn("Lihat di konjugator", () => ctx2.go("conjugator", { tense: T.id }), "", "repeat")
  ]));
}
function colorFormula(text) {
  return text.split(/(\+)/).map((p) => {
    const t = p.trim();
    if (p === "+") return el("span", { cls: "tsh-f-plus", text: " + " });
    if (/^S$/.test(t)) return el("span", { cls: "tsh-f-subj", text: t });
    if (/V1|V2|V3|V-ing/.test(t)) return el("span", { cls: "tsh-f-main", text: t });
    if (/not/.test(t)) return el("span", { cls: "tsh-f-not", text: t });
    return el("span", { cls: "tsh-f-aux", text: t });
  });
}
var X = { past: 150, now: 300, fut: 450 };
function refX(T) {
  return T.time === "pres" ? X.now : T.time === "past" ? X.past + 20 : T.time === "fut" ? X.fut - 20 : 210;
}
function timeline(T, mini2) {
  const W3 = 600, H2 = mini2 ? 70 : 170, Y = mini2 ? 40 : 100;
  const s = svg("svg", { viewBox: "0 0 " + W3 + " " + H2, class: "tsh-tl" + (mini2 ? " is-mini" : ""), role: "img", "aria-label": "Timeline " + T.name });
  s.append(svg("defs", {}, [svg("marker", { id: "tsh-arr-" + T.id + (mini2 ? "m" : ""), viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" }, [svg("path", { d: "M0 0L10 5L0 10z", class: "tsh-tl-arrowhead" })])]));
  const mid = "url(#tsh-arr-" + T.id + (mini2 ? "m" : "") + ")";
  s.append(svg("line", { x1: 30, x2: 575, y1: Y, y2: Y, class: "tsh-tl-axis", "marker-end": mid }));
  s.append(svg("line", { x1: X.now, x2: X.now, y1: Y - (mini2 ? 14 : 30), y2: Y + (mini2 ? 14 : 30), class: "tsh-tl-now" }));
  if (!mini2) {
    s.append(svg("text", { x: 90, y: Y + 50, class: "tsh-tl-label" }, ["Lampau"]));
    s.append(svg("text", { x: X.now, y: Y + 50, "text-anchor": "middle", class: "tsh-tl-label tsh-tl-label-now" }, ["SEKARANG"]));
    s.append(svg("text", { x: 510, y: Y + 50, "text-anchor": "end", class: "tsh-tl-label" }, ["Akan datang"]));
  }
  const r = refX(T);
  const ev = (x, label) => {
    const g = svg("g", { class: "tsh-tl-pop" });
    g.append(svg("circle", { cx: x, cy: Y, r: mini2 ? 5 : 9, class: "tsh-tl-event" }));
    if (label && !mini2) g.append(svg("text", { x, y: Y - 22, "text-anchor": "middle", class: "tsh-tl-ev-label" }, [label]));
    return g;
  };
  const ref = (x, label) => {
    const g = svg("g", { class: "tsh-tl-pop" });
    g.append(svg("path", { d: `M${x} ${Y - (mini2 ? 10 : 18)} L${x + (mini2 ? 6 : 10)} ${Y} L${x} ${Y + (mini2 ? 10 : 18)} L${x - (mini2 ? 6 : 10)} ${Y}Z`, class: "tsh-tl-ref" }));
    if (label && !mini2) g.append(svg("text", { x, y: Y + 34, "text-anchor": "middle", class: "tsh-tl-ref-label" }, [label]));
    return g;
  };
  const wave = (x1, x2) => {
    let d = `M${x1} ${Y}`;
    const step = mini2 ? 8 : 12, amp = mini2 ? 4 : 7;
    for (let x = x1, i = 0; x < x2; x += step, i++) d += ` Q${x + step / 2} ${Y + (i % 2 ? amp : -amp)} ${Math.min(x2, x + step)} ${Y}`;
    return svg("path", { d, class: "tsh-tl-wave tsh-tl-draw" });
  };
  const bar = (x1, x2) => svg("line", { x1, x2, y1: Y, y2: Y, class: "tsh-tl-bar tsh-tl-draw" });
  const dashArrow = (x1, x2) => svg("path", { d: `M${x1} ${Y - (mini2 ? 14 : 26)} Q${(x1 + x2) / 2} ${Y - (mini2 ? 30 : 60)} ${x2} ${Y - (mini2 ? 14 : 26)}`, class: "tsh-tl-dash tsh-tl-draw", "marker-end": mid });
  const shape = T.shape;
  if (T.time === "pf") {
    s.append(ref(X.past - 10, "saat itu (lampau)"));
    s.append(dashArrow(X.past - 10, r + 30));
    const e = r + 30;
    if (shape === "point") s.append(ev(e, "kejadian"));
    else if (shape === "ongoing") s.append(wave(e - 30, e + 30), ev(e));
    else if (shape === "before") {
      s.append(ev(e - 30, "selesai"), ref(e + 25));
    } else s.append(wave(e - 70, e + 25), ref(e + 25));
  } else if (shape === "repeat") {
    [170, 215, 260, 300, 340, 385, 430].forEach((x, i) => {
      const c = ev(x);
      c.style.animationDelay = i * 0.08 + "s";
      s.append(c);
    });
    if (!mini2) s.append(svg("text", { x: X.now, y: Y - 26, "text-anchor": "middle", class: "tsh-tl-ev-label" }, ["berulang / selalu benar"]));
  } else if (shape === "point") {
    s.append(ev(r, T.time === "past" ? "selesai" : "akan terjadi"));
  } else if (shape === "ongoing") {
    s.append(wave(r - 60, r + 60), ref(r, T.time === "pres" ? "" : "titik waktu"));
    if (!mini2) s.append(svg("text", { x: r, y: Y - 22, "text-anchor": "middle", class: "tsh-tl-ev-label" }, ["sedang berlangsung"]));
  } else if (shape === "until") {
    s.append(bar(r - 150, r), ev(r - 150, "mulai / pernah"), ref(r));
  } else if (shape === "until-ongoing") {
    s.append(wave(r - 150, r + 40), ev(r - 150, "mulai"), ref(r));
  } else if (shape === "before") {
    s.append(ev(r - 70, "selesai lebih dulu"), ref(r + 20, T.time === "past" ? "kejadian lampau lain" : "batas waktu"));
  } else if (shape === "before-ongoing") {
    s.append(wave(r - 160, r + 20), ev(r - 160, "mulai"), ref(r + 20, T.time === "past" ? "kejadian lampau lain" : "batas waktu"));
  }
  return s;
}
function miniTimeline(T) {
  return timeline(T, true);
}
var COMMON_VERBS = ["study", "work", "play", "watch", "visit", "travel", "stop", "plan", "try", "carry", "finish", "listen", "open", "prefer", "admit", "dance", "live", "agree", "die", "lie"];
function renderConjugator(ctx2, params) {
  const { root, tts, bank } = ctx2;
  ctx2.header("Konjugator 16 Tense", { sub: "Ketik kata kerja bahasa Inggris apa pun" });
  const state = { verb: params.verb || "write", person: "she", obj: "a report", neg: false, q: false, passive: false };
  const verbIn = el("input", { cls: "tsh-input tsh-conj-verb", attr: { type: "text", list: "tsh-verbs", value: state.verb, placeholder: "mis. go, study, write", autocomplete: "off", spellcheck: "false", autocapitalize: "off" } });
  const dl = el("datalist", { attr: { id: "tsh-verbs" } }, bank.irregular.map((v) => el("option", { attr: { value: v.v1 } })).concat(COMMON_VERBS.map((v) => el("option", { attr: { value: v } }))));
  const objIn = el("input", { cls: "tsh-input", attr: { type: "text", value: state.obj, placeholder: "objek/keterangan (opsional)" } });
  const persons = el("div", { cls: "tsh-seg tsh-seg-wrap" });
  const toggles = el("div", { cls: "tsh-row" });
  const forms = el("div", { cls: "tsh-forms" });
  const grid = el("div", { cls: "tsh-conj-grid" });
  root.append(el("div", { cls: "tsh-card tsh-conj-controls" }, [
    el("div", { cls: "tsh-conj-inputs" }, [el("label", { cls: "tsh-field" }, [el("span", { cls: "tsh-field-label", text: "Kata kerja (V1)" }), verbIn, dl]), el("label", { cls: "tsh-field" }, [el("span", { cls: "tsh-field-label", text: "Objek / keterangan" }), objIn])]),
    el("div", { cls: "tsh-field-label", text: "Subjek" }),
    persons,
    toggles,
    forms
  ]), grid);
  const drawControls = () => {
    persons.replaceChildren(...PERSONS.map((p) => el("button", { cls: p.id === state.person ? "is-active" : "", text: p.label, on: { click: () => {
      state.person = p.id;
      drawControls();
      draw();
    } } })));
    const tg = (label, key, cls) => el("button", { cls: "tsh-chip " + (state[key] ? "is-active " : "") + (cls || ""), text: label, on: { click: () => {
      state[key] = !state[key];
      drawControls();
      draw();
    } } });
    toggles.replaceChildren(
      tg("Negatif (\u2212)", "neg"),
      tg("Pertanyaan (?)", "q"),
      tg("Pasif", "passive"),
      btn("Putar semua", async () => {
        for (const t of TENSE_ORDER) {
          const sen = make(t);
          if (!sen) continue;
          const ok = await tts.speak(sen.text, { keep: true });
          if (!ok) break;
          await new Promise((r) => setTimeout(r, 300));
        }
      }, "tsh-btn-small tsh-btn-ghost", "play"),
      btn("Stop", () => tts.stop(), "tsh-btn-small tsh-btn-ghost", "stop")
    );
  };
  const make = (t) => {
    const v = state.verb.trim().toLowerCase().replace(/^to\s+/, "");
    if (!/^[a-z]+$/.test(v)) return null;
    return sentence(null, v, state.person, t, { neg: state.neg, question: state.q, passive: state.passive, object: state.passive ? "" : state.obj.trim() });
  };
  const draw = () => {
    const v = state.verb.trim().toLowerCase().replace(/^to\s+/, "");
    if (!/^[a-z]+$/.test(v)) {
      forms.replaceChildren(el("span", { cls: "tsh-warn", text: "Masukkan satu kata kerja (huruf saja)." }));
      grid.replaceChildren();
      return;
    }
    forms.replaceChildren(
      chip("V1", v),
      chip("V2", v === "be" ? "was/were" : v2(v)),
      chip("V3", v3(v)),
      chip("V-ing", ing(v)),
      chip("V-s", third(v)),
      el("span", { cls: "tsh-badge " + (isIrregular(v) ? "is-due" : "is-new"), text: isIrregular(v) ? "tak beraturan" : "beraturan" })
    );
    grid.replaceChildren();
    grid.append(el("div", { cls: "tsh-tm-corner" }));
    TIMES.forEach(([t, name]) => grid.append(el("div", { cls: "tsh-tm-col tsh-time-" + t }, [el("b", { text: name })])));
    ASPECTS.forEach(([a, aname]) => {
      grid.append(el("div", { cls: "tsh-tm-row", text: aname }));
      TIMES.forEach(([t]) => {
        const id = TENSE_ORDER.find((x) => TENSE_BY_ID[x].time === t && TENSE_BY_ID[x].aspect === a);
        const sen = make(id);
        const cell = el("div", { cls: "tsh-conj-cell tsh-time-" + t + (params.tense === id ? " is-hl" : "") });
        cell.append(el("div", { cls: "tsh-conj-name" }, [el("span", { text: TENSE_BY_ID[id].name }), sen ? el("button", { cls: "tsh-play tsh-play-sm", on: { click: () => tts.speak(sen.text) } }, [iconEl("play", 11)]) : null]));
        if (!sen) cell.append(el("div", { cls: "tsh-muted", text: "Bentuk pasif ini jarang/tidak dipakai." }));
        else cell.append(el("div", { cls: "tsh-conj-sent" }, sen.parts.map((p, k) => el("span", { cls: "tsh-w-" + p.role, text: (k ? " " : "") + p.w })).concat([el("span", { cls: "tsh-w-obj", text: (state.obj.trim() && !state.passive ? " " + state.obj.trim() : "") + (state.q ? "?" : ".") })])));
        cell.addEventListener("dblclick", () => ctx2.go("tense", { id }));
        grid.append(cell);
      });
    });
  };
  const chip = (k, v) => el("span", { cls: "tsh-form-chip" }, [el("b", { text: k }), " " + v]);
  verbIn.addEventListener("input", () => {
    state.verb = verbIn.value;
    draw();
  });
  objIn.addEventListener("input", () => {
    state.obj = objIn.value;
    draw();
  });
  drawControls();
  draw();
  root.append(el("div", { cls: "tsh-legend" }, [el("span", {}, [el("i", { cls: "tsh-w-subj-bg" }), "Subjek"]), el("span", {}, [el("i", { cls: "tsh-w-aux-bg" }), "Kata bantu"]), el("span", {}, [el("i", { cls: "tsh-w-not-bg" }), "not"]), el("span", {}, [el("i", { cls: "tsh-w-main-bg" }), "Kata kerja utama"]), el("span", { text: "\xB7 klik dua kali kotak untuk membuka detail tense" })]));
}
function renderIrregularTable(ctx2) {
  const { root, bank, tts } = ctx2;
  ctx2.header("Kata Kerja Tak Beraturan", { sub: bank.irregular.length + " kata kerja \xB7 klik baris untuk mendengar" });
  let q = "", pat = "all";
  const search = el("input", { cls: "tsh-input", attr: { type: "search", placeholder: "Cari kata kerja atau arti\u2026" } });
  const chips = el("div", { cls: "tsh-chips tsh-chips-sm" });
  const counts = { all: bank.irregular.length };
  bank.irregular.forEach((v) => counts[v.pattern] = (counts[v.pattern] || 0) + 1);
  const PAT = [["all", "Semua"], ["AAA", "AAA (cut\u2013cut\u2013cut)"], ["ABB", "ABB (buy\u2013bought\u2013bought)"], ["ABA", "ABA (come\u2013came\u2013come)"], ["ABC", "ABC (go\u2013went\u2013gone)"]];
  const tbl = el("table", { cls: "tsh-table tsh-irr-table" });
  root.append(el("div", { cls: "tsh-card tsh-sticky" }, [search, chips, el("div", { cls: "tsh-row" }, [btn("Drill 10 kata", () => startSet(ctx2, "irregular"), "mod-cta tsh-btn-small", "pen"), btn("Flashcard", () => ctx2.go("review", { deck: "irregular", mode: "en-id" }), "tsh-btn-small", "cards")])]), el("div", { cls: "tsh-card" }, [tbl]));
  const draw = () => {
    chips.replaceChildren(...PAT.map(([k, l]) => el("button", { cls: "tsh-chip" + (k === pat ? " is-active" : ""), text: l + " \xB7 " + (counts[k] || 0), on: { click: () => {
      pat = k;
      draw();
    } } })));
    const qq = q.toLowerCase();
    tbl.replaceChildren(el("tr", {}, ["", "V1", "V2", "V3", "Arti", "Pola"].map((h) => el("th", { text: h }))));
    bank.irregular.filter((v) => (pat === "all" || v.pattern === pat) && (!qq || (v.v1 + v.v2 + v.v3 + v.m).toLowerCase().includes(qq))).forEach((v) => {
      const say = () => tts.speak(v.v1 + ", " + v.v2.split("/")[0] + ", " + v.v3.split("/")[0]);
      tbl.append(el("tr", { cls: "tsh-irr-row", on: { click: say } }, [el("td", {}, [el("button", { cls: "tsh-play tsh-play-sm" }, [iconEl("play", 11)])]), el("td", { cls: "tsh-strong", text: v.v1 }), el("td", { text: v.v2 }), el("td", { text: v.v3 }), el("td", { cls: "tsh-muted", text: v.m }), el("td", {}, [el("span", { cls: "tsh-tag", text: v.pattern })])]));
    });
  };
  search.addEventListener("input", () => {
    q = search.value;
    draw();
  });
  draw();
}

// src/screens/games.js
var GAMES = [
  { id: "kilat", name: "Kilat 60 Detik", icon: "bolt", desc: "Tebak arti kata secepat mungkin. Jawaban beruntun melipatgandakan poin.", color: "a" },
  { id: "match", name: "Cocokkan Pasangan", icon: "puzzle", desc: "Pasangkan kata Inggris dengan artinya. 3 ronde, adu waktu.", color: "b" },
  { id: "scramble", name: "Susun Huruf", icon: "shuffle", desc: "Susun huruf acak menjadi kata yang benar dari petunjuk artinya.", color: "c" },
  { id: "spelling", name: "Lebah Ejaan", icon: "headphones", desc: "Dengarkan kata, ketik ejaannya. 3 nyawa.", color: "d" },
  { id: "tensedash", name: "Tense Dash", icon: "clock", desc: "Pilih bentuk kata kerja yang tepat dalam 60 detik.", color: "e" },
  { id: "irrush", name: "Irregular Rush", icon: "repeat", desc: "Pilih pasangan V2\u2013V3 yang benar secepat kilat.", color: "f" }
];
function renderArena(ctx2) {
  const { root, store } = ctx2;
  const best = store.data.best || {};
  ctx2.header("Arena Game", { sub: "Belajar sambil bermain \xB7 skor terbaik tersimpan" });
  root.append(el("div", { cls: "tsh-hero tsh-hero-arena" }, [el("div", { cls: "tsh-hero-text" }, [el("div", { cls: "tsh-hero-kicker", text: "ARENA" }), el("div", { cls: "tsh-hero-title", text: "Pecahkan rekormu sendiri" }), el("div", { cls: "tsh-hero-sub", text: "Setiap game memberi XP yang dihitung ke target harian dan streak." })])]));
  const grid = el("div", { cls: "tsh-grid tsh-grid-3" });
  for (const g of GAMES) {
    grid.append(el("button", { cls: "tsh-game-card tsh-g-" + g.color, on: { click: () => ctx2.go("game", { id: g.id }) } }, [
      el("div", { cls: "tsh-game-icon" }, [iconEl(g.icon, 26)]),
      el("div", { cls: "tsh-game-name", text: g.name }),
      el("div", { cls: "tsh-game-desc", text: g.desc }),
      el("div", { cls: "tsh-game-best" }, [iconEl("trophy", 14), el("span", { text: best[g.id] ? "Rekor " + best[g.id] : "Belum ada rekor" })])
    ]));
  }
  root.append(grid);
}
function shell(ctx2, g) {
  const scoreEl = el("span", { cls: "tsh-game-score", text: "0" });
  const comboEl = el("span", { cls: "tsh-combo" });
  const timerEl = el("span", { cls: "tsh-timer" });
  ctx2.header(g.name, { sub: g.desc, right: [comboEl, timerEl, el("span", { cls: "tsh-game-score-wrap" }, [iconEl("star", 14), scoreEl])] });
  const stage = el("div", { cls: "tsh-game-stage" });
  ctx2.root.append(stage);
  return { scoreEl, comboEl, timerEl, stage };
}
function finishGame(ctx2, g, score, detail) {
  const { store } = ctx2;
  store.data.best = store.data.best || {};
  const prev = store.data.best[g.id] || 0;
  const isBest = score > prev;
  if (isBest) store.data.best[g.id] = score;
  const xp = Math.min(80, Math.max(2, Math.round(score / 2)));
  store.addXP(xp);
  store.save();
  ctx2.afterActivity();
  if (isBest && score > 0) confetti();
  if (store.settings.sounds) beep("done");
  ctx2.tts.stop();
  const st = ctx2.root.querySelector(".tsh-game-stage");
  st.replaceChildren(el("div", { cls: "tsh-card tsh-done tsh-game-over" }, [
    el("div", { cls: "tsh-done-icon" }, [iconEl(isBest ? "trophy" : "star", 44)]),
    el("div", { cls: "tsh-h2", text: isBest && score > 0 ? "Rekor baru!" : "Permainan selesai" }),
    el("div", { cls: "tsh-big", text: String(score) }),
    el("div", { cls: "tsh-muted", text: (detail || "") + " \xB7 rekor sebelumnya " + prev + " \xB7 +" + xp + " XP" }),
    el("div", { cls: "tsh-row" }, [btn("Main lagi", () => ctx2.replace("game", { id: g.id }), "mod-cta", "repeat"), btn("Arena", () => ctx2.back(), "", "list")])
  ]));
  ctx2.onKey(null);
}
function countdown(ctx2, seconds, timerEl, onEnd) {
  const end = Date.now() + seconds * 1e3;
  let extra = 0, stopped = false;
  const tick = () => {
    if (stopped) return;
    const left = (end + extra - Date.now()) / 1e3;
    timerEl.replaceChildren(iconEl("clock", 14), document.createTextNode(" " + fmtClock(left)));
    timerEl.classList.toggle("is-low", left < 10);
    if (left <= 0) {
      stopped = true;
      clearInterval(iv);
      onEnd();
    }
  };
  const iv = setInterval(tick, 200);
  ctx2.onCleanup(() => {
    stopped = true;
    clearInterval(iv);
  });
  tick();
  return { penalty: (s) => {
    extra -= s * 1e3;
    tick();
  }, stop: () => {
    stopped = true;
    clearInterval(iv);
  } };
}
function comboShow(comboEl, combo) {
  comboEl.textContent = combo >= 2 ? "Combo \xD7" + combo : "";
  comboEl.classList.toggle("is-hot", combo >= 5);
  if (combo >= 2) pop(comboEl);
}
function wordPool(ctx2) {
  return ctx2.bank.vocab.filter((v) => !v.w.includes(" ") && v.m.length < 48);
}
function renderGame(ctx2, params) {
  const g = GAMES.find((x) => x.id === params.id) || GAMES[0];
  ({ kilat, match, scramble, spelling, tensedash, irrush })[g.id](ctx2, g);
}
function kilat(ctx2, g) {
  const ui = shell(ctx2, g);
  const pool = shuffle(wordPool(ctx2));
  let i = 0, score = 0, combo = 0, right = 0, total = 0, done = false;
  const t = countdown(ctx2, 60, ui.timerEl, () => {
    done = true;
    finishGame(ctx2, g, score, right + "/" + total + " benar");
  });
  const next = () => {
    if (done) return;
    const w = pool[i++ % pool.length];
    const same = pool.filter((x) => x.topic === w.topic && x.m !== w.m);
    const opts = shuffle([w, ...shuffle(same.length >= 3 ? same : pool.filter((x) => x.m !== w.m)).slice(0, 3)]);
    ui.stage.replaceChildren(
      el("div", { cls: "tsh-game-q" }, [el("div", { cls: "tsh-game-word", text: w.w }), el("div", { cls: "tsh-pos", text: w.pos + " \xB7 " + w.topic })]),
      el("div", { cls: "tsh-game-opts" }, opts.map((o, k) => el("button", { cls: "tsh-opt tsh-game-opt", on: { click: (e) => answer(o === w, e.currentTarget) } }, [el("span", { cls: "tsh-opt-key", text: "ABCD"[k] }), el("span", { text: o.m })])))
    );
    ctx2.onKey((e) => {
      const k = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
      if (k != null) {
        const b = ui.stage.querySelectorAll(".tsh-game-opt")[k];
        answer(opts[k] === w, b);
        return true;
      }
      return false;
    });
    function answer(ok, b) {
      if (done) return;
      total++;
      if (ok) {
        right++;
        combo++;
        const pts = 1 + Math.floor(combo / 3);
        score += pts;
        b.classList.add("is-correct");
        floatText(b, "+" + pts, "is-good");
        if (ctx2.settings.sounds) beep("good");
      } else {
        combo = 0;
        b.classList.add("is-wrong");
        const ci = opts.indexOf(w);
        const cb = ui.stage.querySelectorAll(".tsh-game-opt")[ci];
        if (cb) cb.classList.add("is-correct");
        shake(b);
        t.penalty(2);
        floatText(b, "\u22122 dtk", "is-bad");
        if (ctx2.settings.sounds) beep("bad");
      }
      ui.scoreEl.textContent = score;
      comboShow(ui.comboEl, combo);
      setTimeout(next, ok ? 250 : 900);
    }
  };
  next();
}
function match(ctx2, g) {
  const ui = shell(ctx2, g);
  const pool = shuffle(wordPool(ctx2));
  let round = 0, score = 0, mistakes = 0;
  const started = Date.now();
  const tick = setInterval(() => {
    ui.timerEl.replaceChildren(iconEl("clock", 14), document.createTextNode(" " + fmtClock((Date.now() - started) / 1e3)));
  }, 300);
  ctx2.onCleanup(() => clearInterval(tick));
  const playRound = () => {
    if (round >= 3) {
      clearInterval(tick);
      const secs = Math.round((Date.now() - started) / 1e3);
      const final = Math.max(0, 180 - secs - mistakes * 5 + score);
      return finishGame(ctx2, g, final, secs + " detik \xB7 " + mistakes + " salah");
    }
    const words = pool.slice(round * 6, round * 6 + 6);
    round++;
    const tiles = shuffle([...words.map((w) => ({ w, side: "en", text: w.w })), ...words.map((w) => ({ w, side: "id", text: w.m }))]);
    let sel = null, left = words.length;
    const board = el("div", { cls: "tsh-match-board" });
    ui.stage.replaceChildren(el("div", { cls: "tsh-muted tsh-center", text: "Ronde " + round + " dari 3" }), board);
    tiles.forEach((t) => {
      const b = el("button", { cls: "tsh-match-tile is-" + t.side, text: t.text, on: { click: () => choose(t, b) } });
      t.el = b;
      board.append(b);
    });
    function choose(t, b) {
      if (b.classList.contains("is-done")) return;
      if (t.side === "en") ctx2.tts.speak(t.w.w);
      if (!sel) {
        sel = t;
        b.classList.add("is-selected");
        return;
      }
      if (sel === t) {
        b.classList.remove("is-selected");
        sel = null;
        return;
      }
      if (sel.side !== t.side && sel.w === t.w) {
        [sel.el, b].forEach((x) => {
          x.classList.remove("is-selected");
          x.classList.add("is-done");
        });
        score += 5;
        ui.scoreEl.textContent = score;
        floatText(b, "+5", "is-good");
        if (ctx2.settings.sounds) beep("good");
        sel = null;
        left--;
        if (!left) setTimeout(playRound, 500);
      } else {
        mistakes++;
        shake(b);
        shake(sel.el);
        sel.el.classList.remove("is-selected");
        sel = null;
        if (ctx2.settings.sounds) beep("bad");
      }
    }
  };
  playRound();
}
function scramble(ctx2, g) {
  const ui = shell(ctx2, g);
  const pool = shuffle(wordPool(ctx2).filter((v) => v.w.length >= 4 && v.w.length <= 10)).slice(0, 10);
  let idx = 0, score = 0, combo = 0;
  ui.timerEl.textContent = "";
  const next = () => {
    if (idx >= pool.length) return finishGame(ctx2, g, score, pool.length + " kata");
    const w = pool[idx++];
    let letters = shuffle(w.w.split("").map((c, i) => ({ c, i })));
    if (letters.map((x) => x.c).join("") === w.w) letters = letters.reverse();
    const picked = [];
    let hints = 0;
    const ans = el("div", { cls: "tsh-scr-answer" });
    const pool2 = el("div", { cls: "tsh-scr-pool" });
    ui.stage.replaceChildren(
      el("div", { cls: "tsh-muted tsh-center", text: "Kata " + idx + " dari " + pool.length }),
      el("div", { cls: "tsh-game-q" }, [el("div", { cls: "tsh-scr-hint", text: w.m }), el("div", { cls: "tsh-pos", text: w.pos + " \xB7 " + w.w.length + " huruf" })]),
      ans,
      pool2,
      el("div", { cls: "tsh-row tsh-row-center" }, [btn("Dengar", () => {
        hints++;
        ctx2.tts.speak(w.w);
      }, "tsh-btn-ghost", "play"), btn("Hapus", () => {
        picked.pop();
        draw();
      }, "tsh-btn-ghost", "back"), btn("Lewati", () => {
        combo = 0;
        comboShow(ui.comboEl, combo);
        next();
      }, "tsh-btn-ghost", "x")])
    );
    const draw = () => {
      ans.replaceChildren(...w.w.split("").map((_, k) => el("span", { cls: "tsh-scr-slot" + (picked[k] ? " is-filled" : ""), text: picked[k] ? picked[k].c : "" })));
      pool2.replaceChildren(...letters.map((l) => el("button", { cls: "tsh-scr-letter" + (picked.includes(l) ? " is-used" : ""), text: l.c, on: { click: () => {
        if (picked.includes(l)) return;
        picked.push(l);
        draw();
        check();
      } } })));
    };
    const check = () => {
      if (picked.length !== w.w.length) return;
      const word = picked.map((l) => l.c).join("");
      if (word === w.w) {
        combo++;
        const pts = Math.max(2, 10 - hints * 3) + combo;
        score += pts;
        ui.scoreEl.textContent = score;
        comboShow(ui.comboEl, combo);
        ans.classList.add("is-correct");
        floatText(ans, "+" + pts, "is-good");
        ctx2.tts.speak(w.w);
        if (ctx2.settings.sounds) beep("good");
        setTimeout(next, 700);
      } else {
        shake(ans);
        combo = 0;
        comboShow(ui.comboEl, combo);
        if (ctx2.settings.sounds) beep("bad");
        setTimeout(() => {
          picked.length = 0;
          draw();
        }, 450);
      }
    };
    ctx2.onKey((e) => {
      if (e.key === "Backspace") {
        picked.pop();
        draw();
        return true;
      }
      const ch = e.key.toLowerCase();
      if (ch.length === 1 && /[a-z]/.test(ch)) {
        const l = letters.find((x) => x.c === ch && !picked.includes(x));
        if (l) {
          picked.push(l);
          draw();
          check();
          return true;
        }
      }
      return false;
    });
    draw();
  };
  next();
}
function spelling(ctx2, g) {
  const ui = shell(ctx2, g);
  const pool = shuffle(wordPool(ctx2).filter((v) => v.w.length >= 5));
  let i = 0, score = 0, lives = 3, combo = 0;
  const livesEl = el("span", { cls: "tsh-lives" });
  ui.timerEl.replaceWith(livesEl);
  const drawLives = () => livesEl.replaceChildren(...[0, 1, 2].map((k) => el("span", { cls: "tsh-heart" + (k < lives ? "" : " is-lost"), text: "\u2665" })));
  drawLives();
  const next = () => {
    if (lives <= 0) return finishGame(ctx2, g, score, i - 1 + " kata dicoba");
    const w = pool[i++ % pool.length];
    const inp = el("input", { cls: "tsh-input tsh-spell-input", attr: { type: "text", autocomplete: "off", spellcheck: "false", autocapitalize: "off", placeholder: "ketik ejaannya\u2026" } });
    const fb = el("div", { cls: "tsh-center" });
    ui.stage.replaceChildren(
      el("div", { cls: "tsh-game-q" }, [el("button", { cls: "tsh-play tsh-play-lg", on: { click: () => ctx2.tts.speak(w.w) } }, [iconEl("play", 30)]), el("div", { cls: "tsh-muted", text: "Petunjuk arti: " + w.m })]),
      inp,
      el("div", { cls: "tsh-row tsh-row-center" }, [btn("Ucapkan dalam kalimat", () => ctx2.tts.speak(w.ex || w.w), "tsh-btn-ghost", "speech"), btn("Periksa", () => check(), "mod-cta")]),
      fb
    );
    setTimeout(() => {
      ctx2.tts.speak(w.w);
      inp.focus();
    }, 200);
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        check();
      }
    });
    let locked = false;
    function check() {
      if (locked) return;
      locked = true;
      if (normWord(inp.value) === normWord(w.w)) {
        combo++;
        const pts = 5 + combo;
        score += pts;
        ui.scoreEl.textContent = score;
        comboShow(ui.comboEl, combo);
        inp.classList.add("is-correct");
        floatText(inp, "+" + pts, "is-good");
        if (ctx2.settings.sounds) beep("good");
        setTimeout(next, 600);
      } else {
        lives--;
        combo = 0;
        drawLives();
        comboShow(ui.comboEl, combo);
        inp.classList.add("is-wrong");
        shake(inp);
        if (ctx2.settings.sounds) beep("bad");
        fb.replaceChildren(el("div", { cls: "tsh-feedback-correct" }, [el("b", { text: "Ejaan benar: " }), w.w]));
        setTimeout(next, 1500);
      }
    }
  };
  next();
}
function tensedash(ctx2, g) {
  const ui = shell(ctx2, g);
  const pool = shuffle(ctx2.bank.types.tenseFill || []);
  let i = 0, score = 0, combo = 0, right = 0, total = 0, done = false;
  const t = countdown(ctx2, 60, ui.timerEl, () => {
    done = true;
    finishGame(ctx2, g, score, right + "/" + total + " benar");
  });
  const next = () => {
    if (done) return;
    const it = pool[i++ % pool.length];
    const tname = TENSE_BY_ID[it.topic] ? TENSE_BY_ID[it.topic].name : "";
    ui.stage.replaceChildren(
      el("div", { cls: "tsh-game-q" }, [el("div", { cls: "tsh-game-sentence", text: it.prompt })]),
      el("div", { cls: "tsh-game-opts" }, it.options.map((o, k) => el("button", { cls: "tsh-opt tsh-game-opt", on: { click: (e) => answer(k === it.answer, e.currentTarget, k) } }, [el("span", { cls: "tsh-opt-key", text: "ABCD"[k] }), el("span", { text: o })])))
    );
    ctx2.onKey((e) => {
      const k = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
      if (k != null && k < it.options.length) {
        answer(k === it.answer, ui.stage.querySelectorAll(".tsh-game-opt")[k], k);
        return true;
      }
      return false;
    });
    function answer(ok, b) {
      if (done) return;
      total++;
      const btns = ui.stage.querySelectorAll(".tsh-game-opt");
      if (ok) {
        right++;
        combo++;
        const pts = 2 + Math.floor(combo / 2);
        score += pts;
        b.classList.add("is-correct");
        floatText(b, "+" + pts, "is-good");
        if (ctx2.settings.sounds) beep("good");
      } else {
        combo = 0;
        b.classList.add("is-wrong");
        btns[it.answer].classList.add("is-correct");
        shake(b);
        t.penalty(3);
        floatText(b, tname, "is-bad");
        if (ctx2.settings.sounds) beep("bad");
      }
      ui.scoreEl.textContent = score;
      comboShow(ui.comboEl, combo);
      setTimeout(next, ok ? 300 : 1100);
    }
  };
  next();
}
function irrush(ctx2, g) {
  const ui = shell(ctx2, g);
  const pool = shuffle(ctx2.bank.irregular);
  let i = 0, score = 0, combo = 0, right = 0, total = 0, done = false;
  const t = countdown(ctx2, 60, ui.timerEl, () => {
    done = true;
    finishGame(ctx2, g, score, right + "/" + total + " benar");
  });
  const fake = (v) => {
    const reg = v.v1.replace(/e$/, "") + "ed";
    return shuffle([[reg, reg], [v.v2.split("/")[0], reg], [reg, v.v3.split("/")[0]], [v.v3.split("/")[0], v.v2.split("/")[0]], [v.v1, v.v2.split("/")[0]]]).filter(([a, b]) => !(a === v.v2.split("/")[0] && b === v.v3.split("/")[0]));
  };
  const next = () => {
    if (done) return;
    const v = pool[i++ % pool.length];
    const correct = v.v2.split("/")[0] + " \u2013 " + v.v3.split("/")[0];
    const opts = shuffle([correct, ...[...new Set(fake(v).map(([a, b]) => a + " \u2013 " + b))].filter((x) => x !== correct).slice(0, 3)]);
    ui.stage.replaceChildren(
      el("div", { cls: "tsh-game-q" }, [el("div", { cls: "tsh-game-word", text: v.v1 }), el("div", { cls: "tsh-muted", text: v.m })]),
      el("div", { cls: "tsh-game-opts" }, opts.map((o, k) => el("button", { cls: "tsh-opt tsh-game-opt", on: { click: (e) => answer(o === correct, e.currentTarget) } }, [el("span", { cls: "tsh-opt-key", text: "ABCD"[k] }), el("span", { text: o })])))
    );
    ctx2.onKey((e) => {
      const k = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
      if (k != null && k < opts.length) {
        answer(opts[k] === correct, ui.stage.querySelectorAll(".tsh-game-opt")[k]);
        return true;
      }
      return false;
    });
    function answer(ok, b) {
      if (done) return;
      total++;
      if (ok) {
        right++;
        combo++;
        const pts = 1 + Math.floor(combo / 3);
        score += pts;
        b.classList.add("is-correct");
        floatText(b, "+" + pts, "is-good");
        if (ctx2.settings.sounds) beep("good");
        ctx2.tts.speak(v.v1 + ", " + correct.replace(" \u2013 ", ", "));
      } else {
        combo = 0;
        b.classList.add("is-wrong");
        shake(b);
        t.penalty(2);
        floatText(b, correct, "is-bad");
        if (ctx2.settings.sounds) beep("bad");
      }
      ui.scoreEl.textContent = score;
      comboShow(ui.comboEl, combo);
      setTimeout(next, ok ? 350 : 1e3);
    }
  };
  next();
}

// src/screens/ielts.js
var SECTIONS = [
  { k: "listening", name: "Listening", icon: "headphones", meta: "\xB130 menit \xB7 40 soal \xB7 4 bagian", types: ["ieltsL"], desc: "Part 1 percakapan sehari-hari (form), Part 2 monolog (tur/pengumuman), Part 3 diskusi akademik, Part 4 kuliah. Audio diputar sekali di tes asli." },
  { k: "reading", name: "Academic Reading", icon: "book", meta: "60 menit \xB7 40 soal \xB7 3 bacaan", types: ["ieltsR"], desc: "Bacaan panjang dari jurnal/buku/majalah. Tipe soal: T/F/NG, Y/N/NG, headings, isian, pilihan ganda, matching." },
  { k: "writing", name: "Academic Writing", icon: "pen", meta: "60 menit \xB7 2 tugas", types: ["ieltsW1", "ieltsW2"], desc: "Task 1: deskripsi grafik/tabel/proses (\u2265150 kata). Task 2: esai (\u2265250 kata), bobotnya dua kali Task 1." },
  { k: "speaking", name: "Speaking", icon: "mic", meta: "11\u201314 menit \xB7 3 part", types: ["ieltsS1", "ieltsS2", "ieltsS3"], desc: "Wawancara tatap muka dengan penguji. Part 1 perkenalan, Part 2 cue card (1 menit persiapan, bicara 2 menit), Part 3 diskusi." }
];
var EQUIV = [["9.0", "118\u2013120"], ["8.5", "115\u2013117"], ["8.0", "110\u2013114"], ["7.5", "102\u2013109"], ["7.0", "94\u2013101"], ["6.5", "79\u201393"], ["6.0", "60\u201378"], ["5.5", "46\u201359"], ["5.0", "35\u201345"], ["4.5", "32\u201334"]];
var STRATEGY = [
  ["TRUE / FALSE / NOT GIVEN", ["TRUE: teks menyatakan hal yang sama (sering dengan parafrase).", "FALSE: teks menyatakan kebalikannya.", "NOT GIVEN: informasinya tidak ada \u2014 jangan pakai pengetahuan umummu.", "Waspadai kata pembatas: all, some, only, always, mainly."]],
  ["Matching Headings", ["Kerjakan di awal per bacaan \u2014 membantu memahami struktur.", "Baca kalimat pertama & terakhir paragraf untuk ide pokok.", "Judul yang hanya cocok dengan satu detail biasanya jebakan."]],
  ["Isian (Completion)", ["Patuhi batas kata: 'NO MORE THAN TWO WORDS' \u2014 tiga kata = salah.", "Ejaan harus benar; British/American umumnya diterima.", "Prediksi jenis kata (angka, nama, kata benda) sebelum audio diputar."]],
  ["Writing Task 1", ["Paragraf 1: parafrase soal. Paragraf 2: OVERVIEW (tren/fitur utama, tanpa angka detail).", "Paragraf 3\u20134: detail dengan angka & perbandingan.", "Tanpa opini atau penjelasan penyebab.", "Kosakata tren: rose steadily, peaked at, plummeted, remained stable, accounted for."]],
  ["Writing Task 2", ["Jawab SEMUA bagian pertanyaan (mis. causes AND solutions).", "Struktur 4\u20135 paragraf: intro + posisi \u2192 2\u20133 body \u2192 kesimpulan.", "Satu ide pokok per paragraf: topic sentence \u2192 penjelasan \u2192 contoh.", "Posisi konsisten dari awal sampai akhir."]],
  ["Speaking", ["Part 1: jawab lalu kembangkan 2\u20133 kalimat.", "Part 2: catat 4\u20136 kata kunci; ceritakan dengan urutan waktu; bicara sampai penguji menghentikan.", "Part 3: opini + alasan + contoh + perbandingan; gunakan 'It depends\u2026', 'On the other hand\u2026'.", "Boleh meminta pengulangan: 'Could you repeat the question, please?'"]]
];
function renderIelts(ctx2) {
  const { root, store, bank } = ctx2;
  const s = store.settings;
  const est = store.estimates().ielts;
  ctx2.header("IELTS Academic", { sub: "Latihan lengkap 4 bagian \xB7 estimasi band 1\u20139" });
  const val = est.overall || est.partial;
  const hero = el("div", { cls: "tsh-hero tsh-hero-ielts" }, [
    el("div", { cls: "tsh-hero-text" }, [
      el("div", { cls: "tsh-hero-kicker", text: "ESTIMASI BAND IELTS" + (val && !est.ready ? " (SEMENTARA)" : "") }),
      el("div", { cls: "tsh-hero-title", text: val ? "Band " + val.toFixed(1) + " \xB7 CEFR " + ieltsCefr(val) : "Belum ada data \u2014 mulai dari Listening atau Reading" }),
      el("div", { cls: "tsh-hero-sub", text: "Target band " + (s.targetIelts || 6.5).toFixed(1) + (val ? val >= (s.targetIelts || 6.5) ? " \xB7 sudah tercapai \u{1F389}" : " \xB7 kurang " + ((s.targetIelts || 6.5) - val).toFixed(1) : "") }),
      el("div", { cls: "tsh-band-row" }, SECTIONS.map((sec) => {
        const b = est[sec.k];
        return el("div", { cls: "tsh-band-pill" }, [el("span", { text: sec.name.replace("Academic ", "") }), el("b", { text: b && b.band ? b.band.toFixed(1) : "\u2013" })]);
      })),
      el("div", { cls: "tsh-hero-actions" }, [
        btn("Simulasi IELTS lengkap", () => ctx2.go("mock", { kind: "ielts" }), "tsh-btn-hero", "clock"),
        btn("Syarat beasiswa", () => ctx2.go("scholarships", {}), "tsh-btn-glass", "cap")
      ])
    ])
  ]);
  root.append(hero);
  const grid = el("div", { cls: "tsh-grid tsh-grid-2" });
  root.append(el("div", { cls: "tsh-section-title", text: "Latihan per bagian" }), grid);
  for (const sec of SECTIONS) {
    const card = el("div", { cls: "tsh-card tsh-ielts-sec" }, [
      el("div", { cls: "tsh-row tsh-row-between" }, [el("div", { cls: "tsh-card-title" }, [iconEl(sec.icon), el("span", { text: sec.name })]), el("span", { cls: "tsh-tag tsh-tag-ielts", text: sec.meta })]),
      el("div", { cls: "tsh-muted", text: sec.desc })
    ]);
    for (const t of sec.types) {
      const st = store.accuracyBy((a) => a.y, (a) => a.y === t)[t];
      const count = bank.groups[t] ? bank.groups[t].length + " set" : bank.count(t) + " soal";
      card.append(el("div", { cls: "tsh-ielts-type" }, [
        el("div", {}, [el("div", { cls: "tsh-strong", text: TYPE_INFO[t].name }), el("div", { cls: "tsh-muted", text: count + (st ? " \xB7 akurasi " + pct(st.acc) + " (" + st.n + ")" : "") })]),
        el("div", { cls: "tsh-row" }, [btn("Latihan", () => startSet(ctx2, t), "mod-cta tsh-btn-small", "play"), t === "ieltsL" || t === "ieltsR" ? btn("Ujian", () => startSet(ctx2, t, { mode: "exam" }), "tsh-btn-small", "clock") : null])
      ]));
      if (st) card.append(progress(st.acc, "tsh-progress-thin"));
    }
    if (bank.groups[sec.types[0]]) {
      const chips = el("div", { cls: "tsh-chips tsh-chips-sm" });
      bank.groups[sec.types[0]].forEach((g) => {
        const done = g.items.every((it) => store.data.seen[it.id]);
        chips.append(el("button", { cls: "tsh-chip" + (done ? " is-done" : ""), text: g.group.title.replace(/^Part \d · /, (m) => m), on: { click: () => startSet(ctx2, sec.types[0], { groupId: g.group.id, title: g.group.title }) } }));
      });
      card.append(el("details", { cls: "tsh-details" }, [el("summary", { text: "Pilih set tertentu" }), chips]));
    }
    grid.append(card);
  }
  const calc = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("chart"), el("span", { text: "Kalkulator band" })])]);
  const mk = (ph, step, max) => {
    const i = el("input", { cls: "tsh-input", attr: { type: "number", step, min: "0", max, placeholder: ph } });
    return i;
  };
  const lRaw = mk("L benar /40", "1", "40"), rRaw = mk("R benar /40", "1", "40");
  const conv = el("div", { cls: "tsh-band-out" });
  const updConv = () => {
    const parts = [];
    if (lRaw.value !== "") parts.push("Listening " + ieltsBandLR("L", Number(lRaw.value) / 40).toFixed(1));
    if (rRaw.value !== "") parts.push("Academic Reading " + ieltsBandLR("R", Number(rRaw.value) / 40).toFixed(1));
    conv.textContent = parts.length ? "\u2248 " + parts.join(" \xB7 ") : "Masukkan jumlah jawaban benar (dari 40).";
  };
  lRaw.addEventListener("input", updConv);
  rRaw.addEventListener("input", updConv);
  updConv();
  const bands = ["L", "R", "W", "S"].map((k) => mk(k, "0.5", "9"));
  const ov = el("div", { cls: "tsh-band-out" });
  const updOv = () => {
    const xs = bands.map((b) => b.value).filter((v) => v !== "").map(Number);
    ov.replaceChildren(xs.length === 4 ? el("span", {}, ["Overall band: ", el("b", { text: ieltsOverall(xs).toFixed(1) }), " (rata-rata " + (xs.reduce((a, b) => a + b, 0) / 4).toFixed(2) + ", dibulatkan ke 0.5 terdekat; .25 \u2192 naik ke .5, .75 \u2192 naik ke bilangan bulat)"]) : el("span", { cls: "tsh-muted", text: "Isi keempat band untuk menghitung overall." }));
  };
  bands.forEach((b) => b.addEventListener("input", updOv));
  updOv();
  calc.append(el("div", { cls: "tsh-subtitle", text: "Jawaban benar \u2192 band (perkiraan)" }), el("div", { cls: "tsh-myscore-row" }, [lRaw, rRaw]), conv, el("div", { cls: "tsh-subtitle", text: "Overall band" }), el("div", { cls: "tsh-myscore-row" }, bands), ov);
  root.append(calc);
  const eq = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("repeat"), el("span", { text: "Perkiraan kesetaraan IELTS \u2194 TOEFL iBT" })])]);
  const tbl = el("table", { cls: "tsh-table tsh-equiv" }, [el("tr", {}, [el("th", { text: "IELTS" }), el("th", { text: "TOEFL iBT (0\u2013120)" })])]);
  EQUIV.forEach(([a, b]) => tbl.append(el("tr", {}, [el("td", { cls: "tsh-strong", text: a }), el("td", { text: b })])));
  eq.append(tbl, el("div", { cls: "tsh-help", text: "Berdasarkan tabel komparasi ETS (skala lama). Perhatikan pola syarat beasiswa: iBT 80 \u2248 IELTS 6.5, iBT 94 \u2248 IELTS 7.0. Kampus/beasiswa bisa menetapkan konversi sendiri." }));
  root.append(eq);
  const strat = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("bolt"), el("span", { text: "Strategi per tipe soal" })])]);
  STRATEGY.forEach(([name, tips]) => strat.append(el("details", { cls: "tsh-details" }, [el("summary", { text: name }), el("ul", {}, tips.map((t) => el("li", { text: t })))])));
  root.append(strat);
  root.append(el("div", { cls: "tsh-row" }, [
    btn("Kosakata IELTS & Public Health", () => ctx2.go("practice", { skill: "vocab" }), "", "cards"),
    btn("Tempat tes & bimbel", () => ctx2.go("bimbel"), "", "map")
  ]));
  root.append(el("div", { cls: "tsh-help", text: "Tips audio: atur aksen ke English (UK) di Pengaturan agar lebih mirip IELTS. Band Writing/Speaking berasal dari penilaian diri dengan rubrik resmi (4 kriteria), jadi jujurlah saat menilai." }));
}

// src/content/info.js
var INFO_ASOF = "18 November 2026";
var SCHOLARSHIPS = [
  {
    id: "lpdp",
    name: "LPDP Reguler (STEM & SHARE) 2026",
    provider: "Kementerian Keuangan RI",
    scope: ["DN", "LN"],
    levels: ["S2", "S3"],
    tracks: [
      { label: "Magister Dalam Negeri", scope: "DN", level: "S2", req: { itp: 500, ibt: 61, pte: 50, ielts: 6 } },
      { label: "Magister Luar Negeri", scope: "LN", level: "S2", req: { ibt: 80, pte: 58, ielts: 6.5, note: "TOEFL ITP tidak diterima untuk luar negeri (non-afirmasi)." } },
      { label: "Doktor Dalam Negeri", scope: "DN", level: "S3", req: { itp: 530, ibt: 70, pte: 50, ielts: 6 } },
      { label: "Doktor Luar Negeri", scope: "LN", level: "S3", req: { ibt: 94, pte: 65, ielts: 7 } }
    ],
    notes: ["Sertifikat berlaku maksimal 2 tahun sampai tanggal pengumuman hasil sanggah.", "Duolingo English Test menjadi opsi resmi mulai STEM & SHARE Tahap 2 2026 \u2014 cek skor minimal di panduan terbaru.", "TOEFL Prediction / TOEFL-like tidak diterima.", "Public health masuk rumpun yang dapat dipilih; cek daftar perguruan tinggi tujuan LPDP."],
    ph: "Banyak penerima LPDP mengambil MPH/MSc Public Health di Inggris, Australia, Belanda, dan AS. Perhatikan: syarat kampus (mis. LSHTM IELTS 7.5) sering lebih tinggi dari syarat LPDP.",
    sources: [["IDP Indonesia \u2014 skor minimum LPDP 2026", "https://ielts.idp.com/indonesia/about/news-and-articles/article-minimum-toefl-pte-ielts-requirement-lpdp-scholarship"], ["Dealls \u2014 syarat LPDP 2026", "https://dealls.com/pengembangan-karir/pendaftaran-beasiswa-lpdp"], ["Blog ITERA \u2014 LPDP 2026 Tahap 2", "https://blog.itera.ac.id/syarat-beasiswa-lpdp-2026-tahap-2-skor-toefl-format-esai-dan-tips-lolos-seleksi/"], ["Portal LPDP", "https://lpdp.kemenkeu.go.id"]]
  },
  {
    id: "lpdp-afirmasi",
    name: "LPDP Afirmasi",
    provider: "Kementerian Keuangan RI",
    scope: ["DN", "LN"],
    levels: ["S2", "S3"],
    tracks: [
      { label: "Afirmasi Luar Negeri", scope: "LN", level: "S2/S3", req: { itp: 500, ibt: 61, pte: 50, ielts: 6, det: 95, toep: 500 } },
      { label: "Afirmasi Dalam Negeri", scope: "DN", level: "S2/S3", req: { note: "Tidak wajib sertifikat bahasa Inggris; LPDP menyediakan pelatihan bahasa \xB13 bulan setelah lolos." } }
    ],
    notes: ["Untuk kelompok afirmasi (daerah 3T, prasejahtera, penyandang disabilitas, dll.) \u2014 cek kriteria resmi."],
    ph: "Jalur bagus bagi tenaga kesehatan dari daerah 3T yang ingin mengambil S2 Kesehatan Masyarakat di dalam negeri.",
    sources: [["detikEdu \u2014 Afirmasi DN tanpa sertifikat", "https://www.detik.com/edu/beasiswa/d-8134324/kini-daftar-beasiswa-lpdp-afirmasi-dalam-negeri-tak-perlu-lagi-sertifikat-bahasa-inggris"]]
  },
  {
    id: "lpdp-spesialis",
    name: "LPDP Dokter Spesialis/Subspesialis",
    provider: "Kemenkeu & Kemenkes",
    scope: ["DN"],
    levels: ["Spesialis"],
    tracks: [{ label: "PPDS Dalam Negeri", scope: "DN", level: "Spesialis", req: { itp: 475, ibt: 57, pte: 43, ielts: 5.5 } }],
    notes: ["Khusus dokter/dokter gigi untuk pendidikan spesialis."],
    ph: "Bukan untuk MPH, tetapi relevan bagi dokter yang berkarier klinis.",
    sources: [["IDP Indonesia \u2014 skor minimum LPDP 2026", "https://ielts.idp.com/indonesia/about/news-and-articles/article-minimum-toefl-pte-ielts-requirement-lpdp-scholarship"]]
  },
  {
    id: "bib",
    name: "Beasiswa Indonesia Bangkit (BIB) Kemenag\u2013LPDP",
    provider: "Kementerian Agama & LPDP",
    scope: ["DN", "LN"],
    levels: ["S2", "S3"],
    tracks: [
      { label: "Magister Dalam Negeri (pesantren)", scope: "DN", level: "S2", req: { itp: 450, det: 80, ielts: 5 } },
      { label: "Doktor Dalam Negeri (pesantren)", scope: "DN", level: "S3", req: { itp: 500, det: 90, ielts: 5.5 } },
      { label: "Magister Luar Negeri (pesantren)", scope: "LN", level: "S2", req: { itp: 520, ibt: 61, det: 110, ielts: 6 } }
    ],
    notes: ["Skor di atas untuk skema Beasiswa Pesantren 2026; skema lain (mis. studi Islam, Timur Tengah) bisa memakai sertifikat bahasa Arab.", "Ada juga program Magister Lanjut Doktor (Studi Islam)."],
    ph: "Bisa dipakai untuk prodi umum termasuk kesehatan bila sesuai daftar prodi BIB.",
    sources: [["NU Online \u2014 BIB 2026", "https://nu.or.id/nasional/beasiswa-bib-buka-program-magister-lanjut-doktor-0XQGT"]]
  },
  {
    id: "bu",
    name: "Beasiswa Unggulan 2026",
    provider: "Kemendikdasmen",
    scope: ["DN", "LN"],
    levels: ["S1", "S2", "S3"],
    tracks: [{ label: "Studi luar negeri", scope: "LN", level: "S2/S3", req: { note: "Wajib sertifikat bahasa Inggris untuk tujuan luar negeri; skor minimal mengikuti pedoman tahun berjalan. Juga wajib sertifikat UKBI." } }],
    notes: ["Pendaftaran 2026 dibuka mulai 20 Agustus 2026.", "Perlu sertifikat UKBI (Uji Kemahiran Berbahasa Indonesia)."],
    ph: "Alternatif untuk S2 Kesehatan Masyarakat di PTN dalam negeri.",
    sources: [["Katadata \u2014 Beasiswa Unggulan 2026", "https://katadata.co.id/lifestyle/varia/6a87f61e78d2f/link-pendaftaran-beasiswa-unggulan-2026-syarat-s1-s3-dan-jadwal"]]
  },
  {
    id: "fulbright",
    name: "Fulbright Master's & PhD (AMINEF)",
    provider: "Pemerintah AS via AMINEF",
    scope: ["LN"],
    levels: ["S2", "S3"],
    tracks: [
      { label: "Master's (AS)", scope: "LN", level: "S2", req: { itp: 550, ibt: 80, ibtNew: 4, ielts: 6.5, det: 125 } },
      { label: "PhD (AS)", scope: "LN", level: "S3", req: { itp: 575, ibt: 90, ibtNew: 4.5, ielts: 7, det: 135 } }
    ],
    notes: ["Pendaftar yang lolos seleksi awal akan mengikuti TOEFL iBT dengan voucher AMINEF.", "Program Master tidak untuk bidang klinis yang melibatkan perawatan pasien langsung.", "Periode pendaftaran siklus berjalan dibuka hingga Februari 2027 \u2014 cek aminef.or.id."],
    ph: "MPH/MSPH (non-klinis) di AS memenuhi syarat. Kampus top seperti Johns Hopkins meminta iBT 100 / IELTS 7.0, jauh di atas syarat minimal Fulbright.",
    sources: [["AMINEF", "https://www.aminef.or.id"], ["AMINEF \u2014 tes", "https://www.aminef.or.id/tests"]]
  },
  {
    id: "aas",
    name: "Australia Awards Scholarships (AAS)",
    provider: "Pemerintah Australia (DFAT)",
    scope: ["LN"],
    levels: ["S2", "S3"],
    tracks: [
      { label: "Pegawai pemerintah / kelompok target ekuitas", scope: "LN", level: "S2/S3", req: { ielts: 6, itp: 552, ibt: 80, pte: 56 } },
      { label: "Non-target (umum)", scope: "LN", level: "S2/S3", req: { ielts: 6.5, itp: 570, ibt: 88, pte: 61 } }
    ],
    notes: ["TOEFL prediction tidak diterima; cek tanggal berlaku sertifikat pada laman siklus terbaru.", "Setelah pelatihan pra-keberangkatan, umumnya dibutuhkan IELTS 6.5 untuk mobilisasi.", "Kesehatan termasuk bidang prioritas.", "Angka per kategori sempat berbeda antar-halaman \u2014 wajib cek ulang tabel resmi siklus yang kamu ikuti."],
    ph: "Sangat cocok untuk MPH di University of Melbourne, UQ, Monash, UNSW, ANU (IELTS umumnya 6.5, tiap band \u22656.0).",
    sources: [["Australia Awards Indonesia \u2014 persyaratan", "https://www.australiaawardsindonesia.org/content/158/12/general?lang=en"]]
  },
  {
    id: "chevening",
    name: "Chevening (Inggris)",
    provider: "Pemerintah Inggris (FCDO)",
    scope: ["LN"],
    levels: ["S2"],
    tracks: [{ label: "Master 1 tahun (UK)", scope: "LN", level: "S2", req: { note: "Tidak ada syarat tes bahasa dari Chevening sendiri, tetapi wajib memenuhi syarat bahasa kampus untuk mendapat unconditional offer (umumnya IELTS 6.5\u20137.5)." } }],
    notes: ["Siklus 2027/28: pendaftaran 4 Agustus\u20136 Oktober 2026 (sudah tutup); batas unconditional offer 8 Juli 2027.", "Minimal 2.800 jam pengalaman kerja.", "Siklus 2028/29 diperkirakan dibuka sekitar Agustus 2027."],
    ph: "Target populer: MSc Public Health LSHTM (IELTS 7.5, Writing 7.0), Global Health di UCL/KCL/Edinburgh.",
    sources: [["Prospects \u2014 Chevening", "https://www.prospects.ac.uk/postgraduate-study/funding-postgraduate-study/chevening-scholarships/"], ["Chevening", "https://www.chevening.org"]]
  },
  {
    id: "lpdp-aas",
    name: "Kerja sama LPDP\u2013Australia Awards",
    provider: "LPDP & DFAT",
    scope: ["LN"],
    levels: ["S2", "S3"],
    tracks: [{ label: "Co-funding Australia", scope: "LN", level: "S2/S3", req: { ielts: 6.5, ibt: 84, pte: 58, note: "IELTS tanpa band di bawah 6.0; iBT min. 21 per bagian." } }],
    notes: ["Skema kemitraan; cek ketersediaan di siklus berjalan."],
    ph: "Untuk kampus Australia mitra.",
    sources: [["Australia Awards Indonesia", "https://www.australiaawardsindonesia.org"]]
  },
  {
    id: "mext",
    name: "MEXT Research Student (Jepang, jalur Kedutaan)",
    provider: "Pemerintah Jepang",
    scope: ["LN"],
    levels: ["S2", "S3"],
    tracks: [{ label: "Research Student", scope: "LN", level: "S2/S3", req: { ibt: 72, ielts: 5.5, note: "Alternatif: TOEIC L&R 785, TOEIC S&W 310, atau JLPT N2. Hanya sertifikat resmi ETS (bukan TOEFL Prediction/Like)." } }],
    notes: ["Pendaftaran untuk keberangkatan 2027 ditutup April 2026; siklus berikutnya biasanya dibuka awal tahun.", "Ada ujian tulis bahasa Inggris (setara \xB1iBT 70)."],
    ph: "Kesehatan masyarakat tersedia di banyak universitas Jepang (mis. program berbahasa Inggris).",
    sources: [["Indbeasiswa \u2014 MEXT 2027", "https://indbeasiswa.com/?p=3700"], ["Kedutaan Jepang", "https://www.id.emb-japan.go.jp"]]
  },
  {
    id: "daad-epos",
    name: "DAAD EPOS (Jerman) \u2014 program Public Health",
    provider: "DAAD",
    scope: ["LN"],
    levels: ["S2"],
    tracks: [{ label: "Master terkait pembangunan", scope: "LN", level: "S2", req: { ielts: 6.5, ibt: 92, note: "Contoh: MSc International Health Heidelberg (IELTS 6.5 / iBT 92). TOEFL institusional (ITP) tidak diterima." } }],
    notes: ["Syarat: minimal 2 tahun pengalaman kerja relevan.", "Program kesehatan: International Health (Heidelberg, Charit\xE9 Berlin), Global Urban Health (Freiburg), dll. Banyak tenggat sekitar Agustus\u2013Oktober."],
    ph: "Pilihan kuat bagi praktisi kesehatan berpengalaman.",
    sources: [["DAAD EPOS FAQ", "https://www2.daad.de/medien/deutschland/stipendien/formulare/epos_faq_en.pdf"], ["Heidelberg MScIH", "https://www.klinikum.uni-heidelberg.de/heidelberger-institut-fuer-global-health/education/master-of-science-in-international-health/how-to-apply"]]
  },
  {
    id: "erasmus",
    name: "Erasmus Mundus \u2014 Europubhealth+",
    provider: "Uni Eropa (konsorsium)",
    scope: ["LN"],
    levels: ["S2"],
    tracks: [{ label: "Joint Master Public Health (Eropa)", scope: "LN", level: "S2", req: { note: "Wajib bukti kemampuan bahasa Inggris sesuai ketentuan konsorsium (umumnya IELTS \xB16.5). Cek europubhealth.org." } }],
    notes: ["Tenggat siklus berikutnya dilaporkan sekitar 8 Januari 2027 \u2014 verifikasi di situs resmi.", "Belajar di 2+ negara Eropa."],
    ph: "Program master public health lintas negara Eropa, beasiswa penuh.",
    sources: [["Europubhealth+ \u2014 admission", "https://www.europubhealth.org/admission-requirements/"]]
  }
];
var PH_PROGRAMS = [
  { name: "Johns Hopkins Bloomberg School of Public Health (AS) \u2014 MPH/MSPH/PhD", country: "AS", req: "TOEFL iBT 100 \xB7 IELTS 7.0 \xB7 Duolingo 130 \xB7 PTE 68", url: "https://publichealth.jhu.edu/offices-and-services/office-of-admissions-services/international-applicants" },
  { name: "Harvard T.H. Chan School of Public Health (AS)", country: "AS", req: "TOEFL iBT \u2265100 \xB7 IELTS \u22657.0 (beberapa program/listing menyebut 7.5) \xB7 Duolingo juga diterima", url: "https://hsph.harvard.edu/admissions/applying-to-a-degree-program/application-requirements/" },
  { name: "London School of Hygiene & Tropical Medicine (UK) \u2014 MSc Public Health", country: "UK", req: "Band A: IELTS 7.5 (Writing 7.0) \xB7 PTE 80. Program Band B (mis. DrPH): IELTS 7.0 \xB7 PTE 76", url: "https://ielts.org/receiving-organisations/london-school-of-hygiene-and-tropical-medicine" },
  { name: "University of Melbourne (AU) \u2014 Master of Public Health", country: "AU", req: "IELTS 6.5 (tiap band \u22656.0) \xB7 TOEFL iBT 79 (W21, S18, R13, L13) \xB7 PTE 58", url: "https://study.unimelb.edu.au/find/courses/graduate/master-of-public-health/entry-requirements/" },
  { name: "Heidelberg University (DE) \u2014 MSc International Health", country: "DE", req: "IELTS 6.5 atau TOEFL iBT 92 (B2 minimum)", url: "https://www.klinikum.uni-heidelberg.de/heidelberger-institut-fuer-global-health/education/master-of-science-in-international-health/how-to-apply" },
  { name: "FKM Universitas Indonesia \u2014 S2/S3 Kesehatan Masyarakat & Epidemiologi", country: "ID", req: "Seleksi SIMAK UI Pascasarjana (ada komponen bahasa Inggris). Linimasa 2026: daftar 28 Sep\u201323 Okt, ujian 1 Nov, pengumuman 4 Des 2026", url: "https://fkm.ui.ac.id" },
  { name: "FK-KMK UGM \u2014 S2 Ilmu Kesehatan Masyarakat", country: "ID", req: "Minimal prodi: TOEFL ITP 400 \xB7 iBT 30 \xB7 AcEPT UGM 149 (sertifikat \u22642 tahun)", url: "https://ph.fkkmk.ugm.ac.id" }
];
var TEST_CENTERS = [
  { name: "IIEF (Indonesian International Education Foundation)", tests: "TOEFL ITP\xAE", desc: "Perwakilan resmi ETS untuk TOEFL ITP di Indonesia. Meluncurkan jaringan TOEFL ITP Authorized Test Center (ATC) dengan \xB1150 universitas & lembaga bahasa di 38 provinsi. Cek keaslian lembaga di iief.or.id.", url: "https://www.iief.or.id" },
  { name: "ITC (International Test Center)", tests: "TOEFL iBT\xAE, TOEIC\xAE, TOEFL Junior/Primary", desc: "Country Master Distributor ETS untuk beberapa tes di Indonesia.", url: "https://www.itc-indonesia.com" },
  { name: "IDP Education Indonesia", tests: "IELTS (komputer & kertas)", desc: "Co-owner IELTS. Banyak kota; ada persiapan gratis (masterclass, practice test).", url: "https://ielts.idp.com/indonesia" },
  { name: "British Council Indonesia Foundation", tests: "IELTS (komputer), IELTS for UKVI", desc: "Mulai 21 Juni 2026 tidak lagi menyelenggarakan IELTS kertas di Indonesia; tidak menyediakan IELTS Online di Indonesia. Biaya mulai tes Agustus 2026 \xB1Rp3,6 juta (UKVI \xB1Rp4,06 juta).", url: "https://www.britishcouncilfoundation.id/en/exam/ielts" },
  { name: "IALF (Indonesia Australia Language Foundation)", tests: "IELTS", desc: "Pusat tes & kursus di Jakarta, Bali, Surabaya.", url: "https://www.ialf.edu" }
];
var PREP_COURSES = [
  { name: "British Council Indonesia", type: "IELTS", mode: "Online & tatap muka", city: "Jakarta (SCBD) & online", note: "Kelas interaktif online, materi self-study, workshop. Ada paket persiapan gratis 'IELTS Ready' untuk peserta tes.", tags: ["Resmi", "IELTS"] },
  { name: "IDP Indonesia", type: "IELTS", mode: "Online & tatap muka", city: "Banyak kota", note: "Masterclass, workshop, dan practice test \u2014 sebagian gratis bagi pendaftar tes IDP.", tags: ["Resmi", "Gratis sebagian"] },
  { name: "IALF", type: "IELTS & General English", mode: "Tatap muka & online", city: "Jakarta, Bali, Surabaya", note: "Lembaga bahasa Australia-Indonesia; juga pusat tes IELTS.", tags: ["Resmi", "IELTS"] },
  { name: "EF English First", type: "TOEFL iBT & IELTS", mode: "Online & tatap muka", city: "Banyak kota", note: "Persiapan TOEFL iBT online dengan tutor internasional.", tags: ["TOEFL iBT"] },
  { name: "LBI FIB Universitas Indonesia", type: "TOEFL & IELTS", mode: "Tatap muka", city: "Depok & Salemba", note: "Kursus TOEFL, simulasi tes; penyelenggara tes TOEFL ITP resmi; juga lokasi tes IELTS British Council.", tags: ["Kampus", "TOEFL ITP"] },
  { name: "LB LIA", type: "TOEFL & IELTS", mode: "Tatap muka & online", city: "Banyak cabang", note: "Berdiri sejak 1959; kursus dan tes TOEFL.", tags: ["TOEFL ITP"] },
  { name: "Pusat bahasa kampus (UPT Bahasa)", type: "TOEFL ITP/iBT", mode: "Tatap muka/online", city: "Di kampus masing-masing", note: "Contoh: Language Center Telkom University \u2014 TOEFL iBT Preparation 36 pertemuan (\xB1Rp2,4 juta umum, syarat ITP \u2265500). Sering lebih murah & menyediakan tes ITP resmi.", tags: ["Hemat", "Kampus"] },
  { name: "Kampung Inggris Pare (Kediri)", type: "TOEFL, IELTS, Speaking, Grammar", mode: "Imersi (asrama) & online", city: "Pare, Kediri, Jawa Timur", note: "Lebih dari 350 lembaga. Nama yang sering disebut: BEC (tertua), Elfast (TOEFL camp), Mahesa Institute (terakreditasi A BAN-PNF), Global English (45 program), Warung IELTS (fokus IELTS). Cek ulasan & akreditasi sebelum daftar.", tags: ["Imersi", "Hemat"] },
  { name: "Ruangguru Privat", type: "TOEFL iBT privat", mode: "Online/offline 1:1", city: "Banyak kota", note: "Tarif dilaporkan \xB1Rp187.500/sesi online dan \xB1Rp207.500/sesi offline.", tags: ["Privat"] },
  { name: "PREP (prepedu.com)", type: "IELTS/TOEIC", mode: "Online (AI)", city: "Online", note: "Platform latihan berbasis AI untuk Speaking & Writing.", tags: ["Online", "AI"] }
];
var PREP_TIPS = [
  "Pastikan tes yang kamu ambil resmi: TOEFL ITP lewat lembaga ATC IIEF (cek di iief.or.id), sertifikat ber-logo ETS. TOEFL Prediction/Like tidak diterima LPDP, AAS, maupun MEXT.",
  "Cocokkan jenis tes dengan tujuan: ITP hanya untuk beasiswa/kampus dalam negeri; luar negeri butuh iBT/IELTS/PTE (kadang Duolingo).",
  "Minta kelas percobaan, silabus, jumlah tryout, dan ukuran kelas (ideal \u226412 orang untuk IELTS Speaking/Writing).",
  "Tanyakan kualifikasi pengajar (mis. CELTA/TESOL, pengalaman skor IELTS \u22658) dan apakah ada koreksi Writing per esai.",
  "Waspadai 'garansi skor' \u2014 baca syaratnya. Skor ditentukan latihan rutin, bukan janji lembaga.",
  "Jadwalkan tes 2\u20133 bulan sebelum tenggat beasiswa agar ada waktu tes ulang. Cek masa berlaku sertifikat (umumnya 2 tahun)."
];

// src/screens/info.js
var TESTS = [["itp", "ITP"], ["ibt", "iBT"], ["ielts", "IELTS"], ["pte", "PTE"], ["det", "Duolingo"]];
function link(text, url) {
  return el("a", { cls: "tsh-link", text, attr: { href: url, target: "_blank", rel: "noopener" } });
}
function checkTrack(req, my) {
  const keys = TESTS.map(([k]) => k).filter((k) => req[k] != null);
  if (!keys.length) return { status: "info" };
  const have = keys.filter((k) => my[k] != null && my[k] !== "" && !isNaN(Number(my[k])));
  if (!have.length) return { status: "unknown" };
  const ok = have.find((k) => Number(my[k]) >= req[k]);
  if (ok) return { status: "ok", via: ok };
  const gaps = have.map((k) => [k, req[k] - Number(my[k])]);
  return { status: "short", gaps };
}
function renderScholarships(ctx2, params) {
  const { root, store } = ctx2;
  const s = store.settings;
  s.myScores = s.myScores || {};
  const est = store.estimates();
  ctx2.header("Beasiswa & Syarat Bahasa", { sub: "S2/S3 dalam & luar negeri \xB7 data per " + INFO_ASOF });
  let scope = params.scope || "all", level = params.level || "all", ph = !!params.ph;
  const my = Object.assign({}, s.myScores);
  const inputs = {};
  const scoreCard = el("div", { cls: "tsh-card tsh-myscore" }, [
    el("div", { cls: "tsh-card-title" }, [iconEl("target"), el("span", { text: "Skor saya (resmi atau target) \u2014 dipakai untuk mengecek kelayakan" })])
  ]);
  const row = el("div", { cls: "tsh-myscore-row" });
  TESTS.forEach(([k, label]) => {
    const inp = el("input", { cls: "tsh-input", attr: { type: "number", step: k === "ielts" ? "0.5" : "1", placeholder: label } });
    inp.value = my[k] != null ? my[k] : "";
    inp.addEventListener("input", () => {
      my[k] = inp.value === "" ? null : Number(inp.value);
      s.myScores = Object.assign({}, my);
      store.save();
      draw();
    });
    inputs[k] = inp;
    row.append(el("label", { cls: "tsh-myscore-field" }, [el("span", { text: label }), inp]));
  });
  scoreCard.append(row);
  const estBtns = el("div", { cls: "tsh-row" });
  if (est.itp.total || est.itp.partial) estBtns.append(btn("Pakai estimasi ITP (" + (est.itp.total || est.itp.partial) + ")", () => {
    inputs.itp.value = est.itp.total || est.itp.partial;
    inputs.itp.dispatchEvent(new Event("input"));
  }, "tsh-btn-small"));
  if (est.ielts.overall || est.ielts.partial) estBtns.append(btn("Pakai estimasi IELTS (" + (est.ielts.overall || est.ielts.partial).toFixed(1) + ")", () => {
    inputs.ielts.value = est.ielts.overall || est.ielts.partial;
    inputs.ielts.dispatchEvent(new Event("input"));
  }, "tsh-btn-small"));
  estBtns.append(el("span", { cls: "tsh-muted", text: "Estimasi plugin hanya perkiraan; syarat beasiswa memakai sertifikat resmi." }));
  scoreCard.append(estBtns);
  root.append(scoreCard);
  const filters = el("div", { cls: "tsh-card tsh-sticky tsh-filterbar" });
  root.append(filters);
  const list = el("div", { cls: "tsh-schol-list" });
  root.append(list);
  const drawFilters = () => {
    const chip = (label, active, fn) => el("button", { cls: "tsh-chip" + (active ? " is-active" : ""), text: label, on: { click: fn } });
    filters.replaceChildren(
      el("div", { cls: "tsh-chips tsh-chips-sm" }, [
        chip("Semua", scope === "all", () => {
          scope = "all";
          drawFilters();
          draw();
        }),
        chip("Dalam negeri", scope === "DN", () => {
          scope = "DN";
          drawFilters();
          draw();
        }),
        chip("Luar negeri", scope === "LN", () => {
          scope = "LN";
          drawFilters();
          draw();
        }),
        el("span", { cls: "tsh-chip-sep" }),
        chip("Semua jenjang", level === "all", () => {
          level = "all";
          drawFilters();
          draw();
        }),
        chip("Magister (S2)", level === "S2", () => {
          level = "S2";
          drawFilters();
          draw();
        }),
        chip("Doktor (S3)", level === "S3", () => {
          level = "S3";
          drawFilters();
          draw();
        }),
        el("span", { cls: "tsh-chip-sep" }),
        chip("Catatan Public Health", ph, () => {
          ph = !ph;
          drawFilters();
          draw();
        })
      ])
    );
  };
  const fmtReq = (r, k) => r[k] == null ? "\u2014" : k === "ielts" ? Number(r[k]).toFixed(1) : String(r[k]) + (k === "ibt" && r.ibtNew ? " (" + r.ibtNew.toFixed(1) + ")" : "");
  function draw() {
    list.replaceChildren();
    let shown = 0;
    for (const sc of SCHOLARSHIPS) {
      const tracks = sc.tracks.filter((t) => (scope === "all" || t.scope === scope) && (level === "all" || t.level.includes(level)));
      if (!tracks.length) continue;
      shown++;
      const card = el("div", { cls: "tsh-card tsh-schol" });
      card.append(el("div", { cls: "tsh-schol-head" }, [
        el("div", {}, [el("div", { cls: "tsh-h2", text: sc.name }), el("div", { cls: "tsh-muted", text: sc.provider })]),
        el("div", { cls: "tsh-row" }, sc.scope.map((x) => el("span", { cls: "tsh-tag tsh-tag-" + (x === "DN" ? "itp" : "ielts"), text: x === "DN" ? "Dalam negeri" : "Luar negeri" })))
      ]));
      const tbl2 = el("table", { cls: "tsh-table tsh-req-table" }, [el("tr", {}, ["Jalur", ...TESTS.map(([, l]) => l), "Status"].map((h) => el("th", { text: h })))]);
      for (const t of tracks) {
        const chk = checkTrack(t.req, my);
        const status = chk.status === "ok" ? el("span", { cls: "tsh-req-ok", text: "\u2713 memenuhi (" + TESTS.find(([k]) => k === chk.via)[1] + ")" }) : chk.status === "short" ? el("span", { cls: "tsh-req-short", text: "kurang " + chk.gaps.map(([k, g]) => (k === "ielts" ? g.toFixed(1) : Math.ceil(g)) + " " + TESTS.find(([kk]) => kk === k)[1]).join(" / ") }) : chk.status === "info" ? el("span", { cls: "tsh-muted", text: "lihat catatan" }) : el("span", { cls: "tsh-muted", text: "isi skor" });
        tbl2.append(el("tr", {}, [el("td", { cls: "tsh-strong", text: t.label + " \xB7 " + t.level }), ...TESTS.map(([k]) => el("td", { text: fmtReq(t.req, k) })), el("td", {}, [status])]));
        if (t.req.note || t.req.toep) tbl2.append(el("tr", { cls: "tsh-req-note" }, [el("td", { attr: { colspan: String(TESTS.length + 2) }, text: (t.req.toep ? "TOEP " + t.req.toep + ". " : "") + (t.req.note || "") })]));
      }
      card.append(el("div", { cls: "tsh-table-wrap" }, [tbl2]));
      card.append(el("ul", { cls: "tsh-schol-notes" }, sc.notes.map((n) => el("li", { text: n }))));
      if (ph && sc.ph) card.append(el("div", { cls: "tsh-callout tsh-callout-ph" }, [iconEl("heart", 14), el("span", { text: " Public Health: " + sc.ph })]));
      card.append(el("div", { cls: "tsh-schol-src" }, [el("span", { cls: "tsh-muted", text: "Sumber: " }), ...sc.sources.flatMap(([n, u], i) => [i ? el("span", { text: " \xB7 " }) : null, link(n, u)])]));
      list.append(card);
    }
    if (!shown) list.append(el("div", { cls: "tsh-card tsh-muted", text: "Tidak ada beasiswa untuk filter ini." }));
  }
  drawFilters();
  draw();
  const phBox = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("heart"), el("span", { text: "Syarat bahasa program Public Health populer" })])]);
  const tbl = el("table", { cls: "tsh-table" }, [el("tr", {}, ["Program", "Syarat bahasa", ""].map((h) => el("th", { text: h })))]);
  PH_PROGRAMS.forEach((p) => tbl.append(el("tr", {}, [el("td", { text: p.name }), el("td", { text: p.req }), el("td", {}, [link("laman", p.url)])])));
  phBox.append(el("div", { cls: "tsh-table-wrap" }, [tbl]));
  phBox.append(el("div", { cls: "tsh-help", text: "Ingat: syarat beasiswa dan syarat kampus harus sama-sama terpenuhi \u2014 pakai yang lebih tinggi. Contoh: LPDP Magister LN cukup IELTS 6.5, tetapi MSc Public Health LSHTM meminta IELTS 7.5 (Writing 7.0)." }));
  root.append(phBox);
  root.append(el("div", { cls: "tsh-row" }, [btn("Latihan IELTS", () => ctx2.go("ielts"), "mod-cta", "target"), btn("Tempat tes & bimbel", () => ctx2.go("bimbel"), "", "map"), btn("Kosakata Public Health", () => ctx2.go("vocab", { topic: "Kesehatan Masyarakat" }), "", "cards")]));
  root.append(el("div", { cls: "tsh-help", text: "Data dikumpulkan dari laman resmi & media per " + INFO_ASOF + ". Persyaratan bisa berubah setiap siklus \u2014 selalu cek pedoman resmi sebelum mendaftar. Skor iBT dalam kurung = skala baru 1\u20136 (berlaku sejak Januari 2026)." }));
}
function renderBimbel(ctx2) {
  const { root } = ctx2;
  ctx2.header("Tempat Tes & Bimbel TOEFL/IELTS", { sub: "Pusat tes resmi + lembaga kursus populer di Indonesia" });
  root.append(el("div", { cls: "tsh-section-title", text: "Penyelenggara tes resmi" }));
  const g = el("div", { cls: "tsh-grid tsh-grid-2" });
  TEST_CENTERS.forEach((t) => g.append(el("div", { cls: "tsh-card tsh-testcenter" }, [
    el("div", { cls: "tsh-row tsh-row-between" }, [el("div", { cls: "tsh-h3", text: t.name }), el("span", { cls: "tsh-tag", text: t.tests })]),
    el("div", { text: t.desc }),
    link(t.url.replace(/^https?:\/\//, ""), t.url)
  ])));
  root.append(g);
  root.append(el("div", { cls: "tsh-section-title", text: "Tempat bimbel / kursus" }));
  const tags = [...new Set(PREP_COURSES.flatMap((c) => c.tags))];
  let tag = "Semua", q = "";
  const search = el("input", { cls: "tsh-input", attr: { type: "search", placeholder: "Cari nama, kota, atau jenis tes\u2026" } });
  const chips = el("div", { cls: "tsh-chips tsh-chips-sm" });
  const list = el("div", { cls: "tsh-grid tsh-grid-2" });
  root.append(el("div", { cls: "tsh-card tsh-sticky" }, [search, chips]), list);
  const drawChips = () => chips.replaceChildren(...["Semua"].concat(tags).map((t) => el("button", { cls: "tsh-chip" + (t === tag ? " is-active" : ""), text: t, on: { click: () => {
    tag = t;
    drawChips();
    draw();
  } } })));
  const draw = () => {
    const qq = q.toLowerCase();
    list.replaceChildren(...PREP_COURSES.filter((c) => (tag === "Semua" || c.tags.includes(tag)) && (!qq || (c.name + " " + c.city + " " + c.type + " " + c.note).toLowerCase().includes(qq))).map((c) => el("div", { cls: "tsh-card tsh-course" }, [
      el("div", { cls: "tsh-h3", text: c.name }),
      el("div", { cls: "tsh-course-meta" }, [el("span", { text: c.type }), el("span", { text: c.mode }), el("span", { text: c.city })]),
      el("div", { text: c.note }),
      el("div", { cls: "tsh-row" }, c.tags.map((t) => el("span", { cls: "tsh-tag", text: t })))
    ])));
  };
  search.addEventListener("input", () => {
    q = search.value;
    draw();
  });
  drawChips();
  draw();
  root.append(el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("check"), el("span", { text: "Tips memilih bimbel & tes" })]), el("ol", {}, PREP_TIPS.map((t) => el("li", { text: t })))]));
  root.append(el("div", { cls: "tsh-help", text: "Daftar ini bukan endorsement dan urutannya bukan peringkat. Disusun dari sumber publik per " + INFO_ASOF + "; harga & program dapat berubah. Plugin ini sendiri sudah berisi latihan offline gratis \u2014 gunakan bimbel untuk koreksi Writing/Speaking oleh pengajar." }));
}

// src/dock.js
var DOCK_ITEMS = [
  ["home", "Beranda", "home", {}],
  ["review", "Ulasan kartu", "cards", { deck: "all", mode: "en-id" }],
  ["mockMenu", "Mock test", "clock", {}],
  ["ielts", "IELTS", "globe", {}],
  ["tenses", "Tense", "repeat", {}],
  ["vocab", "Kosakata", "book", {}],
  ["insights", "Wawasan", "chart", {}],
  ["scholarships", "Beasiswa", "cap", {}],
  ["arena", "Arena game", "bolt", {}]
];
var pad = (n) => String(n).padStart(2, "0");
function pomoState(plugin) {
  if (!plugin.pomo) plugin.pomo = { mode: "focus", running: false, left: 25 * 60, end: 0, cycles: 0 };
  return plugin.pomo;
}
function pomoLeft(p) {
  return p.running ? Math.max(0, Math.round((p.end - Date.now()) / 1e3)) : p.left;
}
function buildDock(view, current) {
  const plugin = view.plugin;
  const dock = el("nav", { cls: "tsh-dock", attr: { "aria-label": "Navigasi TOEFL Study Hub" } });
  const clock = el("div", { cls: "tsh-dock-clock", title: "Jam" });
  dock.append(clock);
  dock.append(el("div", { cls: "tsh-dock-sep" }));
  for (const [name, label, icon, params] of DOCK_ITEMS) {
    const active = current === name || name === "home" && !current;
    dock.append(el("button", {
      cls: "tsh-dock-btn" + (active ? " is-active" : ""),
      title: label,
      attr: { "aria-label": label },
      on: { click: () => name === "home" ? view.home() : view.go(name, Object.assign({}, params, name === "review" ? { mode: plugin.lastMode || "en-id" } : {})) }
    }, [iconEl(icon, 18), el("span", { cls: "tsh-dock-label", text: label })]));
  }
  dock.append(el("div", { cls: "tsh-dock-sep" }));
  const pomoScreen = el("div", { cls: "tsh-pomo-screen" });
  const pomoBtn = el("button", { cls: "tsh-dock-pomo", title: "Pomodoro 25/5 \u2014 klik untuk mulai/jeda, klik kanan untuk reset", on: {
    click: () => togglePomo(view),
    contextmenu: (e) => {
      e.preventDefault();
      resetPomo(view);
    }
  } }, [pomoScreen, el("span", { cls: "tsh-pomo-led" })]);
  dock.append(pomoBtn);
  view.dockParts = { clock, pomoScreen, pomoBtn };
  tickDock(view, true);
  return dock;
}
function togglePomo(view) {
  const p = pomoState(view.plugin);
  if (p.running) {
    p.left = pomoLeft(p);
    p.running = false;
  } else {
    p.end = Date.now() + p.left * 1e3;
    p.running = true;
  }
  tickDock(view, true);
}
function resetPomo(view) {
  const p = pomoState(view.plugin);
  p.running = false;
  p.mode = "focus";
  p.left = 25 * 60;
  tickDock(view, true);
}
function tickDock(view, force) {
  const parts = view.dockParts;
  if (!parts || !parts.clock.isConnected) return;
  const d = /* @__PURE__ */ new Date();
  const hm = pad(d.getHours()) + ":" + pad(d.getMinutes());
  if (force || parts.clock.dataset.v !== hm) {
    parts.clock.dataset.v = hm;
    parts.clock.replaceChildren(dotMatrix(hm, { pitch: 4 }));
  }
  const p = pomoState(view.plugin);
  let left = pomoLeft(p);
  if (p.running && left <= 0) {
    const wasFocus = p.mode === "focus";
    if (wasFocus) p.cycles++;
    p.mode = wasFocus ? "break" : "focus";
    p.left = (p.mode === "focus" ? 25 : p.cycles % 4 === 0 ? 15 : 5) * 60;
    p.end = Date.now() + p.left * 1e3;
    left = p.left;
    try {
      view.plugin.notify(wasFocus ? "Pomodoro selesai \u2014 istirahat dulu \u2615" : "Istirahat selesai \u2014 ayo fokus lagi!");
    } catch (e) {
    }
  }
  const txt = pad(Math.floor(left / 60)) + ":" + pad(left % 60);
  if (force || parts.pomoScreen.dataset.v !== txt) {
    parts.pomoScreen.dataset.v = txt;
    parts.pomoScreen.replaceChildren(dotMatrix(txt, { pitch: 3.4 }));
  }
  parts.pomoBtn.classList.toggle("is-running", !!p.running);
  parts.pomoBtn.classList.toggle("is-break", p.mode === "break");
}

// src/view.js
var VIEW_TYPE = "toefl-study-hub";
var SCREENS = {
  home: renderHome,
  decks: renderDeckMenu,
  review: renderReview,
  practice: renderPractice,
  runner: renderRunner,
  results: renderResults,
  mockMenu: renderMockMenu,
  mock: renderMock,
  insights: renderInsights,
  vocab: renderVocab,
  grammar: renderGrammar,
  errors: renderErrors,
  badges: renderBadges,
  plan: renderPlan,
  tenses: renderTenseHub,
  tense: renderTenseDetail,
  conjugator: renderConjugator,
  irregularTable: renderIrregularTable,
  arena: renderArena,
  game: renderGame,
  ielts: renderIelts,
  scholarships: renderScholarships,
  bimbel: renderBimbel
};
var HubView = class _HubView extends import_obsidian2.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.stack = [];
    this.cleanups = [];
    this.keyHandler = null;
  }
  getViewType() {
    return VIEW_TYPE;
  }
  getDisplayText() {
    return "TOEFL Study Hub";
  }
  getIcon() {
    return "graduation-cap";
  }
  async onOpen() {
    this.contentEl.classList.add("tsh-root");
    this.registerInterval(window.setInterval(() => tickDock(this), 1e3));
    this.contentEl.setAttribute("tabindex", "-1");
    this.registerDomEvent(document, "keydown", (e) => this.onKey(e));
    const pending = this.plugin.pendingRoute;
    this.plugin.pendingRoute = null;
    if (pending) this.go(pending.name, pending.params, true);
    else this.go("home", {}, true);
  }
  async onClose() {
    this.runCleanups();
    this.plugin.tts.stop();
  }
  onKey(e) {
    if (!this.keyHandler) return;
    const active = this.app.workspace.getActiveViewOfType ? this.app.workspace.getActiveViewOfType(_HubView) : this;
    if (active !== this) return;
    const t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (this.keyHandler(e) === true) e.preventDefault();
  }
  runCleanups() {
    const cs = this.cleanups;
    this.cleanups = [];
    cs.forEach((f) => {
      try {
        f();
      } catch (err) {
        console.error(err);
      }
    });
    this.keyHandler = null;
  }
  go(name, params, replace) {
    if (replace && this.stack.length) this.stack.pop();
    if (replace && !this.stack.length) this.stack = [];
    this.stack.push({ name, params: params || {} });
    if (this.stack.length > 30) this.stack.shift();
    this.render();
  }
  back() {
    if (this.stack.length > 1) this.stack.pop();
    this.render();
  }
  home() {
    this.stack = [{ name: "home", params: {} }];
    this.render();
  }
  refresh() {
    this.render();
  }
  render() {
    this.runCleanups();
    this.plugin.tts.stop();
    const root = this.contentEl;
    clear(root);
    const top = this.stack[this.stack.length - 1] || { name: "home", params: {} };
    const medpro = (this.plugin.store.settings.ui || "medpro") === "medpro";
    root.classList.toggle("tsh-ui-medpro", medpro);
    root.classList.toggle("tsh-ui-classic", !medpro);
    this.dockParts = null;
    if (medpro && top.name !== "runner" && top.name !== "mock" && top.name !== "review" && top.name !== "game") {
      root.append(buildDock(this, top.name));
      tickDock(this, true);
    }
    const wrap = el("div", { cls: "tsh-screen tsh-screen-" + top.name });
    root.append(wrap);
    const ctx2 = this.makeCtx(wrap);
    try {
      (SCREENS[top.name] || renderHome)(ctx2, top.params);
    } catch (err) {
      console.error(err);
      wrap.append(el("div", { cls: "tsh-card tsh-error", text: "Terjadi kesalahan: " + err.message }));
    }
    root.scrollTop = 0;
  }
  makeCtx(root) {
    const view = this;
    const plugin = this.plugin;
    return {
      view,
      plugin,
      root,
      app: this.app,
      store: plugin.store,
      bank: plugin.bank,
      tts: plugin.tts,
      settings: plugin.store.settings,
      go: (n, p) => view.go(n, p),
      replace: (n, p) => view.go(n, p, true),
      back: () => view.back(),
      home: () => view.home(),
      refresh: () => view.refresh(),
      onKey: (f) => {
        view.keyHandler = f;
      },
      onCleanup: (f) => view.cleanups.push(f),
      header: (title, opts) => header(view, root, title, opts || {}),
      notify: (m) => plugin.notify(m),
      afterActivity: (extra) => plugin.afterActivity(extra)
    };
  }
};
function header(view, root, title, opts) {
  const bar = el("div", { cls: "tsh-header" });
  if (!opts.noBack) {
    bar.append(el("button", { cls: "tsh-iconbtn", title: "Kembali", on: { click: () => opts.onBack ? opts.onBack() : view.back() } }, [iconEl("back", 18)]));
  }
  bar.append(el("div", { cls: "tsh-header-title" }, [el("div", { cls: "tsh-h1", text: title }), opts.sub ? el("div", { cls: "tsh-sub", text: opts.sub }) : null]));
  const right = el("div", { cls: "tsh-header-right" });
  if (opts.right) [].concat(opts.right).forEach((r) => r && right.append(r));
  bar.append(right);
  root.append(bar);
  return bar;
}

// src/vaultcards.js
function parseNoteCards(content, path) {
  const cards = [];
  let text = content.replace(/^---\n[\s\S]*?\n---\n?/, "");
  const lines = text.split("\n");
  let inCode = false, ctx2 = "";
  const blocks = [];
  let cur = [];
  const flush = () => {
    if (cur.length) blocks.push({ lines: cur, ctx: ctx2 });
    cur = [];
  };
  for (const raw of lines) {
    const line = raw.replace(/\s+$/, "");
    if (/^```/.test(line)) {
      inCode = !inCode;
      flush();
      continue;
    }
    if (inCode) continue;
    const h = line.match(/^#{1,6}\s+(.*)$/);
    if (h) {
      flush();
      ctx2 = h[1].trim();
      continue;
    }
    if (!line.trim()) {
      flush();
      continue;
    }
    cur.push(line);
  }
  flush();
  const mk = (front, back, kind, c) => cards.push({ id: "n:" + hash(path + "|" + kind + "|" + front), front, back, kind, ctx: c, src: path });
  for (const b of blocks) {
    const qi = b.lines.findIndex((l) => l.trim() === "?" || l.trim() === "??");
    if (qi > 0 && qi < b.lines.length - 1) {
      const q = b.lines.slice(0, qi).join("\n");
      const a = b.lines.slice(qi + 1).join("\n");
      mk(q, a, "multi", b.ctx);
      if (b.lines[qi].trim() === "??") mk(a, q, "multi-r", b.ctx);
      continue;
    }
    for (const l of b.lines) {
      if (l.includes(":::")) {
        const [q, a] = l.split(":::").map((s) => s.trim());
        if (q && a) {
          mk(q, a, "two", b.ctx);
          mk(a, q, "two-r", b.ctx);
        }
      } else if (l.includes("::")) {
        const idx = l.indexOf("::");
        const q = l.slice(0, idx).trim(), a = l.slice(idx + 2).trim();
        if (q && a) mk(q.replace(/^[-*]\s+/, ""), a, "line", b.ctx);
      } else if (/\{\{[^}]+\}\}/.test(l)) {
        const matches = [...l.matchAll(/\{\{([^}|]+)(?:\|([^}]+))?\}\}/g)];
        matches.forEach((m, i) => {
          let k = -1;
          const front = l.replace(/\{\{([^}|]+)(?:\|([^}]+))?\}\}/g, (all, ans, hint) => {
            k++;
            return k === i ? "[" + (hint || "...") + "]" : ans;
          });
          let k2 = -1;
          const back = l.replace(/\{\{([^}|]+)(?:\|([^}]+))?\}\}/g, (all, ans) => {
            k2++;
            return k2 === i ? "**" + ans + "**" : ans;
          });
          mk(front, back, "cloze" + i, b.ctx);
        });
      }
    }
  }
  return cards;
}

// src/main.js
var ToeflStudyHub = class extends import_obsidian3.Plugin {
  async onload() {
    this.store = new Store(this);
    await this.store.load();
    this.bank = new Bank();
    this.tts = new TTS(() => this.store.settings);
    this.vaultCards = [];
    this.vaultCardsLoaded = false;
    this.pendingRoute = null;
    this.lastMode = "en-id";
    this._cardMap = null;
    this.registerView(VIEW_TYPE, (leaf) => new HubView(leaf, this));
    this.addRibbonIcon("graduation-cap", "TOEFL Study Hub", () => this.activateView());
    this.addCommand({ id: "open-hub", name: "Buka TOEFL Study Hub", callback: () => this.activateView() });
    this.addCommand({ id: "start-review", name: "Mulai ulasan flashcard", callback: () => this.activateView({ name: "review", params: { deck: "all", mode: this.lastMode } }) });
    this.addCommand({ id: "quick-practice", name: "Latihan cepat: skill terlemah", callback: () => this.withView((v) => this.quickPractice(this.weakestSkill().skill, this.lightCtx(v))) });
    this.addCommand({ id: "mock-itp", name: "Mulai mock test ITP Mini", callback: () => this.activateView({ name: "mock", params: { kind: "itp-mini" } }) });
    this.addCommand({ id: "mock-itp-full", name: "Mulai mock test ITP Penuh", callback: () => this.activateView({ name: "mock", params: { kind: "itp-full" } }) });
    this.addCommand({ id: "mock-ibt", name: "Mulai simulasi iBT 2026", callback: () => this.activateView({ name: "mock", params: { kind: "ibt" } }) });
    this.addCommand({ id: "toggle-ui", name: "Ganti tampilan MedPro / Klasik", callback: () => {
      const st = this.store.settings;
      st.ui = (st.ui || "medpro") === "medpro" ? "classic" : "medpro";
      this.store.save();
      this.refreshViews();
      new import_obsidian3.Notice("Tampilan: " + (st.ui === "medpro" ? "MedPro" : "Klasik"));
    } });
    this.addCommand({ id: "mock-ielts", name: "Mulai simulasi IELTS Academic", callback: () => this.activateView({ name: "mock", params: { kind: "ielts" } }) });
    this.addCommand({ id: "open-ielts", name: "Buka modul IELTS", callback: () => this.activateView({ name: "ielts", params: {} }) });
    this.addCommand({ id: "open-scholarships", name: "Buka info beasiswa & syarat bahasa", callback: () => this.activateView({ name: "scholarships", params: {} }) });
    this.addCommand({ id: "open-bimbel", name: "Buka tempat tes & bimbel", callback: () => this.activateView({ name: "bimbel", params: {} }) });
    this.addCommand({ id: "vocab-drill", name: "Latihan kosakata (10 soal)", callback: () => this.withView((v) => startSet(this.lightCtx(v), ["vocabMeaning", "vocabSyn", "vocabCloze", "vocabReverse"][Math.floor(Math.random() * 4)])) });
    this.addCommand({ id: "open-insights", name: "Buka dasbor wawasan", callback: () => this.activateView({ name: "insights", params: {} }) });
    this.addCommand({ id: "open-vocab", name: "Buka kamus kosakata", callback: () => this.activateView({ name: "vocab", params: {} }) });
    this.addCommand({ id: "open-tenses", name: "Buka peta 16 tense", callback: () => this.activateView({ name: "tenses", params: {} }) });
    this.addCommand({ id: "open-conjugator", name: "Buka konjugator", callback: () => this.activateView({ name: "conjugator", params: {} }) });
    this.addCommand({ id: "open-arena", name: "Buka Arena Game", callback: () => this.activateView({ name: "arena", params: {} }) });
    this.addCommand({
      id: "speak-selection",
      name: "Ucapkan teks terpilih (TTS)",
      editorCallback: (editor) => {
        const s = editor.getSelection() || editor.getLine(editor.getCursor().line);
        this.tts.speak(s.replace(/[#*_=>`[\]]/g, " "));
      }
    });
    this.addCommand({ id: "stop-speech", name: "Hentikan suara", callback: () => this.tts.stop() });
    this.addCommand({
      id: "add-card",
      name: "Jadikan kata terpilih flashcard",
      editorCallback: (editor) => {
        const s = editor.getSelection().trim();
        const line = editor.getLine(editor.getCursor().line);
        this.addCardFromSelection(s, line);
      }
    });
    this.addCommand({
      id: "lookup",
      name: "Cari arti kata terpilih",
      editorCallback: (editor) => this.lookup(editor.getSelection().trim())
    });
    this.addCommand({ id: "install-content", name: "Pasang materi bacaan (grammar, kosakata, panduan) ke vault", callback: () => this.installContent() });
    this.addSettingTab(new HubSettingTab(this.app, this));
    this.statusEl = this.addStatusBarItem();
    this.statusEl.classList.add("tsh-status");
    this.statusEl.addEventListener("click", () => {
      const w = this.wordOfDay();
      if (w) {
        this.tts.speak(w.w);
        new import_obsidian3.Notice(w.w + " (" + w.pos + "): " + w.m + (w.ex ? "\n" + w.ex : ""), 8e3);
      }
    });
    this.updateStatus();
    this.registerInterval(window.setInterval(() => this.updateStatus(), 10 * 60 * 1e3));
    this.registerMarkdownCodeBlockProcessor("toefl-stats", (src, elx) => this.renderStatsBlock(elx));
    this.registerMarkdownCodeBlockProcessor("toefl-audio", (src, elx) => this.renderAudioBlock(src, elx));
    this.registerMarkdownCodeBlockProcessor("toefl-quiz", (src, elx, c) => this.renderQuizBlock(src, elx, c));
    this.registerEvent(this.app.vault.on("modify", () => {
      this.vaultCardsLoaded = false;
    }));
    this.registerEvent(this.app.metadataCache.on("resolved", () => {
      this.vaultCardsLoaded = false;
    }));
  }
  async onunload() {
    this.tts.stop();
    await this.store.flush();
  }
  // ===== Navigasi =====
  refreshViews() {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) if (leaf.view && typeof leaf.view.refresh === "function") leaf.view.refresh();
  }
  async activateView(route) {
    const { workspace } = this.app;
    let leaf = workspace.getLeavesOfType(VIEW_TYPE)[0];
    if (!leaf) {
      this.pendingRoute = route || null;
      leaf = workspace.getLeaf("tab");
      await leaf.setViewState({ type: VIEW_TYPE, active: true });
    } else {
      if (leaf.loadIfDeferred) {
        try {
          await leaf.loadIfDeferred();
        } catch (e) {
        }
      }
      if (!leaf.view || typeof leaf.view.go !== "function") {
        this.pendingRoute = route || null;
        await leaf.setViewState({ type: VIEW_TYPE, active: true });
      } else if (route) leaf.view.go(route.name, route.params);
    }
    workspace.revealLeaf(leaf);
    return leaf.view;
  }
  async withView(fn) {
    const v = await this.activateView();
    if (v) fn(v);
  }
  lightCtx(view) {
    return { bank: this.bank, store: this.store, go: (n, p) => view.go(n, p), notify: (m) => this.notify(m) };
  }
  openSettings() {
    try {
      this.app.setting.open();
      this.app.setting.openTabById(this.manifest.id);
    } catch (e) {
      new import_obsidian3.Notice("Buka Pengaturan \u2192 Community plugins \u2192 TOEFL Study Hub");
    }
  }
  notify(msg) {
    new import_obsidian3.Notice(msg);
  }
  confirm(msg) {
    return new Promise((resolve) => {
      const m = new import_obsidian3.Modal(this.app);
      m.titleEl.setText ? m.titleEl.setText("Konfirmasi") : m.titleEl.textContent = "Konfirmasi";
      m.contentEl.append(el("p", { text: msg }), el("div", { cls: "tsh-row tsh-row-end" }, [
        btn("Batal", () => {
          resolve(false);
          m.close();
        }, ""),
        btn("Ya", () => {
          resolve(true);
          m.close();
        }, "mod-cta")
      ]));
      m.onClose = () => resolve(false);
      m.open();
    });
  }
  afterActivity(extra) {
    const badges = this.store.checkBadges(extra);
    if (badges.length) confetti(120);
    badges.forEach((b) => new import_obsidian3.Notice("\u{1F3C6} Lencana baru: " + b.name + " \u2014 " + b.desc, 6e3));
    if (badges.length && this.store.settings.sounds) beep("done");
    const c = this.store.challenge();
    if (c.done && !c.claimed && this.store.settings.gamification) {
      this.store.claimChallenge();
      new import_obsidian3.Notice("\u26A1 Tantangan harian selesai! +50 XP", 5e3);
    }
    this.updateStatus();
  }
  updateStatus() {
    if (!this.statusEl) return;
    const w = this.wordOfDay();
    const st = this.store.streak();
    this.statusEl.textContent = (st.count ? "\u{1F525}" + st.count + " \xB7 " : "") + (w ? "\u2726 " + w.w : "");
    this.statusEl.title = w ? "Kata hari ini: " + w.w + " \u2014 " + w.m + " (klik untuk mendengar)" : "";
  }
  // ===== Kartu =====
  allBuiltinCards() {
    const irr = this.bank.irregular.map((v) => ({ kind: "vocab", id: v.id, w: v.v1 + " \u2013 " + v.v2 + " \u2013 " + v.v3, pos: "verb", m: v.m, ex: "", syn: "", topic: "Kata Kerja Tak Beraturan" }));
    return this.bank.vocab.map((v) => Object.assign({ kind: "vocab" }, v)).concat(this.bank.idioms.map((v) => Object.assign({ kind: "vocab" }, v)), irr);
  }
  deckList() {
    const topics = [...new Set(this.bank.vocab.map((v) => v.topic))];
    const decks = [{ id: "all", name: "Semua kosakata & idiom" }];
    topics.forEach((t) => decks.push({ id: "topic:" + t, name: "Kosakata \xB7 " + t }));
    decks.push({ id: "idiom", name: "Idiom & Ungkapan Lisan" });
    decks.push({ id: "irregular", name: "Kata Kerja Tak Beraturan (V1\u2013V2\u2013V3)" });
    decks.push({ id: "vault", name: "Kartu dari vault (#" + this.store.settings.cardTag + ")" });
    decks.push({ id: "leech", name: "Kartu bandel (sering lupa)" });
    return decks;
  }
  deckCards(id) {
    if (!this._builtin) this._builtin = this.allBuiltinCards();
    if (id === "all") return this._builtin.concat(this.vaultCards.map((c) => Object.assign({ kind: "note" }, c)));
    if (id === "idiom") return this._builtin.filter((c) => c.pos === "idiom");
    if (id === "irregular") return this._builtin.filter((c) => c.topic === "Kata Kerja Tak Beraturan");
    if (id === "vault") return this.vaultCards.map((c) => Object.assign({ kind: "note" }, c));
    if (id === "leech") return this.deckCards("all").filter((c) => {
      const s = this.store.data.cards[c.id];
      return s && s.lapses >= 4;
    });
    if (id.startsWith("topic:")) {
      const t = id.slice(6);
      return this._builtin.filter((c) => c.topic === t);
    }
    return this._builtin;
  }
  cardById(id) {
    if (!this._cardMap || this._cardMapN !== this.vaultCards.length) {
      this._cardMap = new Map(this.deckCards("all").map((c) => [c.id, c]));
      this._cardMapN = this.vaultCards.length;
    }
    return this._cardMap.get(id);
  }
  countDeck(cards) {
    const now = Date.now();
    let due = 0, newCount = 0;
    for (const c of cards) {
      const s = this.store.data.cards[c.id];
      if (!s || s.state === 0) newCount++;
      else if (s.due <= now) due++;
    }
    return { due, newCount };
  }
  cardCounts() {
    const c = this.countDeck(this.deckCards("all"));
    return { due: c.due, newAvail: Math.min(c.newCount, this.store.newLeftToday()) };
  }
  async loadVaultCards() {
    if (this.vaultCardsLoaded) return this.vaultCards;
    const tag = "#" + (this.store.settings.cardTag || "toefl-cards").replace(/^#/, "").toLowerCase();
    const out = [];
    for (const f of this.app.vault.getMarkdownFiles()) {
      const cache = this.app.metadataCache.getFileCache(f);
      if (!cache) continue;
      const tags = ((0, import_obsidian3.getAllTags)(cache) || []).map((t) => t.toLowerCase());
      if (!tags.some((t) => t === tag || t.startsWith(tag + "/"))) continue;
      try {
        const txt = await this.app.vault.cachedRead(f);
        out.push(...parseNoteCards(txt, f.path));
      } catch (e) {
        console.error(e);
      }
    }
    this.vaultCards = out;
    this.vaultCardsLoaded = true;
    return out;
  }
  // ===== Latihan =====
  weakestSkill() {
    const fmt2 = this.store.settings.format;
    const skills = fmt2 === "itp" ? ["listening", "structure", "reading"] : ["reading", "listening", "writing", "speaking"];
    if (fmt2 === "ielts") {
      const ie = this.store.estimates().ielts;
      let best2 = null;
      for (const sk of skills) {
        const b = ie[sk];
        const score = b.band == null ? -1 : b.band;
        if (!best2 || score < best2.score) best2 = { skill: sk, acc: b.n ? b.acc : null, n: b.n, score };
      }
      return best2;
    }
    let best = null;
    for (const sk of skills) {
      const a = this.store.skillAccuracy(sk);
      const score = a.acc == null ? -1 : a.acc;
      if (!best || score < best.score) best = { skill: sk, acc: a.acc, n: a.n, score };
    }
    return best;
  }
  quickPractice(skill, ctx2) {
    const fmt2 = this.store.settings.format;
    const map = fmt2 === "itp" ? { listening: ["itpA"], structure: ["structure", "errorid"], reading: ["reading"], writing: ["bas"], speaking: ["lar"], vocab: ["vocabMeaning", "vocabCloze"] } : fmt2 === "ielts" ? { listening: ["ieltsL"], structure: ["structure"], reading: ["ieltsR"], writing: ["ieltsW1", "ieltsW2"], speaking: ["ieltsS1", "ieltsS2"], vocab: ["vocabSyn", "vocabCloze"] } : { listening: ["lcr", "conv"], structure: ["structure"], reading: ["daily", "ctw", "academic"], writing: ["bas"], speaking: ["lar"], vocab: ["vocabSyn", "vocabMeaning"] };
    const opts = map[skill] || ["structure"];
    const type = opts[Math.floor(Math.random() * opts.length)];
    startSet(ctx2, type);
  }
  wordOfDay() {
    const v = this.bank.vocab;
    if (!v.length) return null;
    return v[parseInt(hash("wotd" + dayKey()), 36) % v.length];
  }
  academicWordSet() {
    if (!this._acad) this._acad = new Set(this.bank.vocab.filter((v) => !v.w.includes(" ")).map((v) => v.w.toLowerCase()));
    return this._acad;
  }
  lookup(word) {
    if (!word) {
      new import_obsidian3.Notice("Pilih (blok) sebuah kata terlebih dahulu.");
      return;
    }
    const w = word.toLowerCase().replace(/[^a-z' -]/g, "").trim();
    const all = this.allBuiltinCards();
    const hit = all.find((v) => v.w.toLowerCase() === w) || all.find((v) => w.length > 3 && (w.startsWith(v.w.toLowerCase()) || v.w.toLowerCase().startsWith(w)));
    const m = new import_obsidian3.Modal(this.app);
    m.titleEl.textContent = word;
    if (hit) {
      m.contentEl.append(
        el("div", { cls: "tsh-row" }, [btn("", () => this.tts.speak(hit.w), "tsh-play", "play"), el("b", { text: hit.w }), el("span", { cls: "tsh-pos", text: " " + hit.pos })]),
        el("p", { text: hit.m }),
        hit.ex ? el("p", { cls: "tsh-example", text: hit.ex }) : null,
        hit.syn ? el("p", { cls: "tsh-muted", text: "Sinonim: " + hit.syn }) : null,
        el("p", { cls: "tsh-muted", text: "Topik: " + hit.topic })
      );
    } else {
      m.contentEl.append(el("p", { text: "Kata ini belum ada di kamus bawaan (offline)." }), btn("Dengarkan", () => this.tts.speak(word), "", "play"), btn("Jadikan kartu", () => {
        m.close();
        this.addCardFromSelection(word, "");
      }, "mod-cta"));
    }
    m.open();
    this.tts.speak(hit ? hit.w : word);
  }
  addCardFromSelection(word, sentence2) {
    if (!word) {
      new import_obsidian3.Notice("Blok kata atau frasa terlebih dahulu.");
      return;
    }
    const hit = this.allBuiltinCards().find((v) => v.w.toLowerCase() === word.toLowerCase());
    new AddCardModal(this.app, this, word, hit ? hit.m : "", (sentence2 || "").trim()).open();
  }
  async appendCard(front, back, context) {
    const folder = this.store.settings.contentFolder || "TOEFL";
    await this.ensureFolder(folder);
    const path = (0, import_obsidian3.normalizePath)(folder + "/Kartu Saya.md");
    let f = this.app.vault.getAbstractFileByPath(path);
    const line = front + " :: " + back + (context ? " \u2014 _" + context.replace(/::/g, ":") + "_" : "");
    if (!(f instanceof import_obsidian3.TFile)) {
      await this.app.vault.create(path, "---\ntags:\n  - " + this.store.settings.cardTag + "\n---\n# Kartu Saya\n\nKartu yang kamu simpan dari bacaan dan latihan.\n\n" + line + "\n");
    } else {
      const txt = await this.app.vault.read(f);
      await this.app.vault.modify(f, txt.replace(/\s*$/, "\n") + line + "\n");
    }
    this.vaultCardsLoaded = false;
    new import_obsidian3.Notice("Kartu disimpan ke " + path);
  }
  async ensureFolder(path) {
    const parts = (0, import_obsidian3.normalizePath)(path).split("/");
    let cur = "";
    for (const p of parts) {
      cur = cur ? cur + "/" + p : p;
      const f = this.app.vault.getAbstractFileByPath(cur);
      if (!f) {
        try {
          await this.app.vault.createFolder(cur);
        } catch (e) {
        }
      }
    }
  }
  async saveRecording(blob, name, ext) {
    try {
      const folder = this.store.settings.recFolder || "TOEFL/Rekaman";
      await this.ensureFolder(folder);
      const d = /* @__PURE__ */ new Date();
      const stamp = dayKey(d) + "-" + String(d.getHours()).padStart(2, "0") + String(d.getMinutes()).padStart(2, "0") + String(d.getSeconds()).padStart(2, "0");
      const path = (0, import_obsidian3.normalizePath)(folder + "/" + stamp + "-" + name + "." + (ext || "webm"));
      await this.app.vault.createBinary(path, await blob.arrayBuffer());
      new import_obsidian3.Notice("Rekaman disimpan: " + path);
    } catch (e) {
      new import_obsidian3.Notice("Gagal menyimpan rekaman: " + e.message);
    }
  }
  async saveWriting(it, text, h) {
    const folder = (this.store.settings.contentFolder || "TOEFL") + "/Writing";
    await this.ensureFolder(folder);
    const d = /* @__PURE__ */ new Date();
    const label = { email: "Email", disc: "Diskusi", task1: "IELTS Task 1", task2: "IELTS Task 2" }[it.mode] || "Writing";
    const title = { email: "Write an Email", disc: "Academic Discussion", task1: "IELTS Writing Task 1", task2: "IELTS Writing Task 2" }[it.mode] || "Writing";
    const base = (0, import_obsidian3.normalizePath)(folder + "/" + dayKey(d) + " " + label + " " + it.id + " " + d.getHours() + d.getMinutes());
    const prompt = it.mode === "email" ? it.situation + "\n\n" + it.tasks.map((t) => "- " + t).join("\n") : it.mode === "task1" || it.mode === "task2" ? it.prompt + (it.chart ? "\n\n_Grafik: " + it.chart.title + "_" : "") : "**" + it.professor + ":** " + it.question + "\n\n" + it.posts.map((p) => "> **" + p.name + ":** " + p.text).join("\n>\n");
    const md = "---\ntags:\n  - toefl/writing\n---\n# " + title + "\n\n## Soal\n\n" + prompt + "\n\n## Jawabanku (" + h.words + " kata)\n\n" + text + "\n\n## Analisis otomatis: " + h.score.toFixed(1) + " / 5\n\n" + h.notes.map((n) => "- " + n).join("\n") + "\n\n## " + (it.sample ? "Contoh jawaban" : "Kerangka jawaban") + "\n\n" + (it.sample || it.outline || "") + "\n";
    let path = base + ".md", i = 2;
    while (this.app.vault.getAbstractFileByPath(path)) path = base + " (" + i++ + ").md";
    await this.app.vault.create(path, md);
    new import_obsidian3.Notice("Tulisan disimpan ke " + path);
  }
  async exportErrors() {
    const ids = Object.keys(this.store.data.errors).filter((id) => this.bank.get(id));
    const lines = ["# Buku Kesalahan TOEFL", "", "Diekspor " + (/* @__PURE__ */ new Date()).toLocaleString("id-ID") + ". Soal pilihan ganda di bawah bisa dikerjakan langsung (blok `toefl-quiz`).", ""];
    for (const id of ids) {
      const it = this.bank.get(id);
      if (it.kind === "mcq") {
        if (it.group && it.group.kind === "passage") lines.push("> Dari bacaan: **" + it.group.title + "**");
        if (it.script || it.group && it.group.script) lines.push("> Listening \u2014 skrip: " + (it.script || it.group.script).replace(/\n/g, " / "));
        lines.push("```toefl-quiz", it.prompt, ...it.options.map((o, i) => "- [" + (i === it.answer ? "x" : " ") + "] " + o), it.explanation || "", "```", "");
      } else if (it.kind === "errorid") {
        lines.push("- " + it.sentence.replace(/\[([A-D]):([^\]]+)\]/g, "_$2_ ($1)") + " \u2192 salah: **" + it.answer + "**. " + it.explanation, "");
      } else if (it.kind === "bas") lines.push("- " + it.context + " \u2192 " + it.answer.replace(/ \/ /g, " "), "");
      else if (it.kind === "dict") lines.push("- Dikte: " + it.sentence, "");
      else if (it.kind === "ctw") lines.push("- Complete the Words: " + it.text, "");
    }
    const folder = this.store.settings.contentFolder || "TOEFL";
    await this.ensureFolder(folder);
    const path = (0, import_obsidian3.normalizePath)(folder + "/Buku Kesalahan.md");
    const f = this.app.vault.getAbstractFileByPath(path);
    if (f instanceof import_obsidian3.TFile) await this.app.vault.modify(f, lines.join("\n"));
    else await this.app.vault.create(path, lines.join("\n"));
    new import_obsidian3.Notice("Diekspor ke " + path);
    this.app.workspace.openLinkText(path, "", true);
  }
  async installContent() {
    const root = this.store.settings.contentFolder || "TOEFL";
    let made = 0, skipped = 0;
    const write = async (rel, content) => {
      const path = (0, import_obsidian3.normalizePath)(root + "/" + rel);
      if (this.app.vault.getAbstractFileByPath(path)) {
        skipped++;
        return;
      }
      const dir = path.split("/").slice(0, -1).join("/");
      if (dir) await this.ensureFolder(dir);
      await this.app.vault.create(path, content);
      made++;
    };
    await write("Panduan TOEFL Study Hub.md", GUIDE(this.store.settings.cardTag));
    await write("Dasbor.md", "# Dasbor TOEFL\n\n```toefl-stats\n```\n\nBuka plugin lewat ikon topi wisuda di ribbon atau perintah **Buka TOEFL Study Hub**.\n");
    await write("Kartu Saya.md", "---\ntags:\n  - " + this.store.settings.cardTag + "\n---\n# Kartu Saya\n\nTulis kartu sendiri di sini. Contoh:\n\nmitigate :: mengurangi dampak\nubiquitous ::: ada di mana-mana\nThe theory was {{corroborated|verb}} by new evidence.\n\nSebutkan 3 tipe soal Reading ITP\n?\n- Main idea\n- Detail\n- Vocabulary in context\n");
    await write("Beasiswa & Syarat Bahasa.md", scholarshipNote());
    await write("Tempat Tes & Bimbel.md", bimbelNote());
    for (let i = 0; i < GRAMMAR.length; i++) {
      const g = GRAMMAR[i];
      const qs = (this.bank.types.structure || []).filter((x) => x.topic === g.id).slice(0, 3);
      const quiz = qs.length ? "\n## Latihan cepat\n\n" + qs.map((q) => "```toefl-quiz\n" + q.prompt + "\n" + q.options.map((o, k) => "- [" + (k === q.answer ? "x" : " ") + "] " + o).join("\n") + "\n" + q.explanation + "\n```").join("\n\n") + "\n" : "";
      await write(
        "Grammar/" + String(i + 1).padStart(2, "0") + " " + g.name.replace(/[\\/:*?"<>|]/g, "-") + ".md",
        "---\ntags:\n  - toefl/grammar\n---\n# " + g.name + "\n\n" + g.explain + "\n\n## Aturan\n\n" + g.rules.map((r) => "- " + r).join("\n") + "\n\n## Contoh\n\n| Salah | Benar |\n| --- | --- |\n" + g.examples.map(([w, r]) => "| " + w + " | " + r + " |").join("\n") + "\n" + quiz
      );
    }
    for (let i = 0; i < TENSES.length; i++) {
      const T = TENSES[i];
      const qs = (this.bank.types.tenseFill || []).filter((x) => x.topic === T.id).slice(0, 3);
      const quiz = qs.length ? "\n## Latihan cepat\n\n" + qs.map((q) => "```toefl-quiz\n" + q.prompt + "\n" + q.options.map((o, k) => "- [" + (k === q.answer ? "x" : " ") + "] " + o).join("\n") + "\n" + q.explanation + "\n```").join("\n\n") + "\n" : "";
      await write(
        "Tense/" + String(i + 1).padStart(2, "0") + " " + T.name + ".md",
        "---\ntags:\n  - toefl/tense\n---\n# " + T.name + "\n\n_" + T.idName + "_\n\n## Rumus\n\n| | Rumus |\n| --- | --- |\n| (+) | " + T.formula.pos + " |\n| (\u2212) | " + T.formula.neg + " |\n| (?) | " + T.formula.q + " |\n" + (T.formula.nominal ? "| Nominal | " + T.formula.nominal + " |\n" : "") + "\n## Kapan dipakai\n\n" + T.uses.map((u) => "- " + u).join("\n") + "\n\n## Kata penanda waktu\n\n" + T.signals.map((x) => "`" + x + "`").join(" \xB7 ") + "\n\n## Contoh (klik putar)\n\n```toefl-audio\n" + T.examples.map(([en]) => en).join("\n") + "\n```\n\n" + T.examples.map(([en, idn]) => "- " + en + " \u2014 _" + idn + "_").join("\n") + "\n\n## Kesalahan umum\n\n| Salah | Benar | Catatan |\n| --- | --- | --- |\n" + T.mistakes.map(([w, r, n]) => "| " + w + " | " + r + " | " + n + " |").join("\n") + "\n\n> " + T.tip + "\n" + quiz
      );
    }
    await write("Tense/Kata Kerja Tak Beraturan.md", "---\ntags:\n  - toefl/tense\n---\n# Kata Kerja Tak Beraturan\n\n| V1 | V2 | V3 | Arti | Pola |\n| --- | --- | --- | --- | --- |\n" + this.bank.irregular.map((v) => "| **" + v.v1 + "** | " + v.v2 + " | " + v.v3 + " | " + v.m + " | " + v.pattern + " |").join("\n") + "\n");
    const topics = {};
    this.bank.vocab.forEach((v) => (topics[v.topic] = topics[v.topic] || []).push(v));
    for (const [t, vs] of Object.entries(topics)) {
      await write(
        "Kosakata/" + t.replace(/[\\/:*?"<>|&]/g, "-") + ".md",
        "---\ntags:\n  - toefl/kosakata\n---\n# Kosakata \xB7 " + t + "\n\n" + vs.length + " kata. Blok kata lalu jalankan perintah **Ucapkan teks terpilih** untuk mendengar.\n\n| Kata | Kelas | Arti | Contoh |\n| --- | --- | --- | --- |\n" + vs.map((v) => "| **" + v.w + "** | " + v.pos + " | " + v.m + " | " + v.ex + " |").join("\n") + "\n"
      );
    }
    await write("Kosakata/Idiom & Ungkapan Lisan.md", "---\ntags:\n  - toefl/kosakata\n---\n# Idiom & Ungkapan Lisan\n\n| Ungkapan | Arti | Contoh |\n| --- | --- | --- |\n" + this.bank.idioms.map((v) => "| **" + v.w + "** | " + v.m + " | " + v.ex + " |").join("\n") + "\n");
    new import_obsidian3.Notice("Materi terpasang di folder " + root + ": " + made + " catatan baru" + (skipped ? ", " + skipped + " sudah ada (tidak ditimpa)" : "") + ".", 8e3);
  }
  // ===== Blok kode =====
  renderStatsBlock(host) {
    host.classList.add("tsh-root", "tsh-block");
    const draw = () => {
      host.replaceChildren();
      const s = this.store.settings, est = this.store.estimates(), st = this.store.streak(), cc = this.cardCounts(), lv = this.store.level();
      const hl = this.store.headline();
      const box = el("div", { cls: "tsh-mini-dash" }, [
        mini("Estimasi " + hl.name, hl.val ? hl.show(hl.val) : "\u2014"),
        mini("Streak", st.count + " hari"),
        mini("Kartu jatuh tempo", String(cc.due)),
        mini("XP hari ini", (this.store.day().xp || 0) + "/" + s.dailyXp),
        mini("Level", String(lv.level))
      ]);
      host.append(box, el("div", { cls: "tsh-row" }, [btn("Buka Study Hub", () => this.activateView(), "mod-cta tsh-btn-small"), btn("Ulas kartu", () => this.activateView({ name: "review", params: { deck: "all", mode: this.lastMode } }), "tsh-btn-small")]));
    };
    draw();
  }
  renderAudioBlock(src, host) {
    host.classList.add("tsh-root", "tsh-block");
    const lines = src.split("\n").map((l) => l.trim()).filter(Boolean);
    const box = el("div", { cls: "tsh-audio-block" });
    if (lines.some((l) => /^[WMPRN]:/.test(l))) {
      box.append(el("div", { cls: "tsh-row" }, [btn("Putar dialog", () => this.tts.speakScript(lines.join("\n")), "mod-cta tsh-btn-small", "play"), btn("Stop", () => this.tts.stop(), "tsh-btn-small", "stop")]));
    }
    lines.forEach((l) => box.append(el("div", { cls: "tsh-audio-row" }, [el("button", { cls: "tsh-play tsh-play-sm", on: { click: () => this.tts.speak(l.replace(/^[WMPRN]:\s*/, "")) } }, [iconEl("play", 12)]), el("span", { text: l })])));
    host.append(box);
  }
  renderQuizBlock(src, host) {
    host.classList.add("tsh-root", "tsh-block");
    const blocks = src.split(/\n\s*\n/).map((b) => b.split("\n").filter((l) => l.trim()));
    blocks.forEach((lines, bi) => {
      const firstOpt = lines.findIndex((l) => /^\s*[-*]\s*\[[ xX]\]/.test(l));
      if (firstOpt < 1) return;
      let lastOpt = firstOpt;
      while (lastOpt + 1 < lines.length && /^\s*[-*]\s*\[[ xX]\]/.test(lines[lastOpt + 1])) lastOpt++;
      const q = lines.slice(0, firstOpt).join(" ");
      const opts = lines.slice(firstOpt, lastOpt + 1).map((l) => ({ text: l.replace(/^\s*[-*]\s*\[[ xX]\]\s*/, ""), ok: /\[[xX]\]/.test(l) }));
      const expl = lines.slice(lastOpt + 1).join(" ");
      const card = el("div", { cls: "tsh-quiz" }, [el("div", { cls: "tsh-q-prompt", text: q })]);
      const fb = el("div", { cls: "tsh-quiz-fb" });
      let done = false;
      const buttons = opts.map((o, i) => el("button", { cls: "tsh-opt", on: { click: () => {
        if (done) return;
        done = true;
        buttons.forEach((b, j) => {
          if (opts[j].ok) b.classList.add("is-correct");
        });
        if (!o.ok) buttons[i].classList.add("is-wrong");
        fb.replaceChildren(el("b", { text: o.ok ? "Benar! " : "Kurang tepat. " }), expl);
        if (this.store.settings.sounds) beep(o.ok ? "good" : "bad");
        this.store.addXP(o.ok ? 5 : 1);
        this.store.save();
      } } }, [el("span", { cls: "tsh-opt-key", text: "ABCDEF"[i] || "?" }), el("span", { text: o.text })]));
      card.append(el("div", { cls: "tsh-opts" }, buttons), fb);
      host.append(card);
    });
    if (!host.childElementCount) host.append(el("div", { cls: "tsh-muted", text: "Format toefl-quiz: pertanyaan, lalu opsi '- [ ]' / '- [x]', lalu penjelasan." }));
  }
};
function mini(label, val) {
  return el("div", { cls: "tsh-mini-stat" }, [el("div", { cls: "tsh-mini-val", text: val }), el("div", { cls: "tsh-mini-label", text: label })]);
}
var AddCardModal = class extends import_obsidian3.Modal {
  constructor(app, plugin, word, meaning, context) {
    super(app);
    this.plugin = plugin;
    this.word = word;
    this.meaning = meaning;
    this.context = context;
  }
  onOpen() {
    this.titleEl.textContent = "Simpan sebagai flashcard";
    const w = el("input", { cls: "tsh-input", attr: { type: "text" } });
    w.value = this.word;
    const m = el("input", { cls: "tsh-input", attr: { type: "text", placeholder: "Arti dalam bahasa Indonesia" } });
    m.value = this.meaning;
    const c = el("textarea", { cls: "tsh-input", attr: { rows: "2", placeholder: "Kalimat konteks (opsional)" } });
    c.value = this.context.length > 240 ? this.context.slice(0, 240) + "\u2026" : this.context;
    this.contentEl.append(
      el("label", { cls: "tsh-field" }, [el("span", { cls: "tsh-field-label", text: "Kata/frasa" }), w]),
      el("label", { cls: "tsh-field" }, [el("span", { cls: "tsh-field-label", text: "Arti" }), m]),
      el("label", { cls: "tsh-field" }, [el("span", { cls: "tsh-field-label", text: "Konteks" }), c]),
      el("div", { cls: "tsh-row tsh-row-end" }, [btn("Dengar", () => this.plugin.tts.speak(w.value), "", "play"), btn("Simpan", async () => {
        if (!w.value.trim() || !m.value.trim()) {
          new import_obsidian3.Notice("Isi kata dan artinya.");
          return;
        }
        await this.plugin.appendCard(w.value.trim(), m.value.trim(), c.value.trim());
        this.close();
      }, "mod-cta")])
    );
    setTimeout(() => (this.meaning ? w : m).focus(), 30);
  }
  onClose() {
    this.contentEl.replaceChildren();
  }
};
var HubSettingTab = class extends import_obsidian3.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    const p = this.plugin, s = p.store.settings;
    containerEl.replaceChildren();
    const save = () => p.store.save();
    containerEl.append(el("h2", { text: "TOEFL Study Hub" }));
    containerEl.append(el("p", { cls: "setting-item-description", text: "Semua fitur berjalan offline. Suara memakai TTS bawaan perangkat; rekaman memakai mikrofon dan tidak dikirim ke mana pun." }));
    containerEl.append(el("h3", { text: "Target" }));
    new import_obsidian3.Setting(containerEl).setName("Tampilan").setDesc("MedPro (Neo-Braun: dok mengambang, layar dot-matrix, rak materi, Pomodoro) atau Klasik (mengikuti tema Obsidian).").addDropdown((d) => d.addOption("medpro", "MedPro (Neo-Braun)").addOption("classic", "Klasik").setValue(s.ui || "medpro").onChange((v) => {
      s.ui = v;
      save();
      this.plugin.refreshViews && this.plugin.refreshViews();
    }));
    new import_obsidian3.Setting(containerEl).setName("Format tes").addDropdown((d) => d.addOption("itp", "TOEFL ITP").addOption("ibt", "TOEFL iBT 2026").addOption("ielts", "IELTS Academic").setValue(s.format).onChange((v) => {
      s.format = v;
      save();
    }));
    new import_obsidian3.Setting(containerEl).setName("Target skor ITP").setDesc("310\u2013677").addText((t) => t.setValue(String(s.targetItp)).onChange((v) => {
      s.targetItp = Number(v) || 550;
      save();
    }));
    new import_obsidian3.Setting(containerEl).setName("Target band iBT").setDesc("1.0\u20136.0").addText((t) => t.setValue(String(s.targetIbt)).onChange((v) => {
      s.targetIbt = Number(v) || 4.5;
      save();
    }));
    new import_obsidian3.Setting(containerEl).setName("Target band IELTS").setDesc("1.0\u20139.0 (LPDP Magister LN 6.5, Doktor LN 7.0)").addText((t) => t.setValue(String(s.targetIelts || 6.5)).onChange((v) => {
      s.targetIelts = Number(v) || 6.5;
      save();
    }));
    new import_obsidian3.Setting(containerEl).setName("Tanggal tes").setDesc("Format YYYY-MM-DD").addText((t) => t.setPlaceholder("2027-01-15").setValue(s.testDate).onChange((v) => {
      s.testDate = /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "";
      save();
    }));
    new import_obsidian3.Setting(containerEl).setName("Menit belajar per hari").addText((t) => t.setValue(String(s.minutesPerDay)).onChange((v) => {
      s.minutesPerDay = Number(v) || 30;
      save();
    }));
    new import_obsidian3.Setting(containerEl).setName("Target XP harian").setDesc("Hari dihitung dalam streak bila XP ini tercapai.").addText((t) => t.setValue(String(s.dailyXp)).onChange((v) => {
      s.dailyXp = Math.max(10, Number(v) || 100);
      save();
    }));
    containerEl.append(el("h3", { text: "Suara (TTS)" }));
    new import_obsidian3.Setting(containerEl).setName("Aksen").addDropdown((d) => d.addOption("en-US", "Amerika (US)").addOption("en-GB", "Inggris (UK)").addOption("en-AU", "Australia").setValue(s.accent).onChange((v) => {
      s.accent = v;
      save();
    }));
    const voices = p.tts.englishVoices();
    new import_obsidian3.Setting(containerEl).setName("Suara utama").setDesc(voices.length ? voices.length + " suara bahasa Inggris ditemukan di perangkat." : "Belum ada suara terdeteksi. Pasang paket suara bahasa Inggris di pengaturan sistem operasi.").addDropdown((d) => {
      d.addOption("", "Otomatis");
      voices.forEach((v) => d.addOption(v.name, v.name + " (" + v.lang + ")"));
      d.setValue(s.voice || "").onChange((v) => {
        s.voice = v;
        save();
      });
    }).addButton((b) => b.setButtonText("Tes").onClick(() => p.tts.speakScript("W: Excuse me, is this seat taken?\nM: No, go ahead. I'm just waiting for a friend.")));
    new import_obsidian3.Setting(containerEl).setName("Kecepatan bicara").setDesc("0.6 (pelan) \u2013 1.3 (cepat)").addSlider((sl) => sl.setLimits(0.6, 1.3, 0.05).setValue(s.rate).setDynamicTooltip().onChange((v) => {
      s.rate = v;
      save();
    }));
    new import_obsidian3.Setting(containerEl).setName("Putar audio otomatis").addToggle((t) => t.setValue(s.autoPlay).onChange((v) => {
      s.autoPlay = v;
      save();
    }));
    new import_obsidian3.Setting(containerEl).setName("Batas putar audio di mode ujian").addDropdown((d) => d.addOption("1", "1 kali (seperti tes asli)").addOption("2", "2 kali").addOption("3", "3 kali").setValue(String(s.examPlays)).onChange((v) => {
      s.examPlays = Number(v);
      save();
    }));
    containerEl.append(el("h3", { text: "Flashcard" }));
    new import_obsidian3.Setting(containerEl).setName("Kartu baru per hari").addSlider((sl) => sl.setLimits(0, 100, 5).setValue(s.newPerDay).setDynamicTooltip().onChange((v) => {
      s.newPerDay = v;
      save();
    }));
    new import_obsidian3.Setting(containerEl).setName("Retensi target FSRS").setDesc("Makin tinggi, makin sering diulang. Bawaan 0.90.").addSlider((sl) => sl.setLimits(0.8, 0.97, 0.01).setValue(s.retention).setDynamicTooltip().onChange((v) => {
      s.retention = v;
      save();
    }));
    new import_obsidian3.Setting(containerEl).setName("Tag kartu di vault").setDesc("Catatan dengan tag ini dibaca sebagai flashcard (tanpa #).").addText((t) => t.setValue(s.cardTag).onChange((v) => {
      s.cardTag = v.replace(/^#/, "").trim() || "toefl-cards";
      p.vaultCardsLoaded = false;
      save();
    }));
    containerEl.append(el("h3", { text: "File & rekaman" }));
    new import_obsidian3.Setting(containerEl).setName("Folder materi").setDesc("Tempat materi, kartu, tulisan, dan buku kesalahan disimpan.").addText((t) => t.setValue(s.contentFolder).onChange((v) => {
      s.contentFolder = v.trim() || "TOEFL";
      save();
    }));
    new import_obsidian3.Setting(containerEl).setName("Simpan rekaman ke vault").setDesc("Simpan setiap rekaman speaking sebagai file audio.").addToggle((t) => t.setValue(s.saveRecordings).onChange((v) => {
      s.saveRecordings = v;
      save();
    }));
    new import_obsidian3.Setting(containerEl).setName("Folder rekaman").addText((t) => t.setValue(s.recFolder).onChange((v) => {
      s.recFolder = v.trim() || "TOEFL/Rekaman";
      save();
    }));
    new import_obsidian3.Setting(containerEl).setName("Pasang materi bacaan").setDesc("Membuat catatan grammar, daftar kosakata per topik, panduan, dan dasbor di folder materi. File yang sudah ada tidak ditimpa.").addButton((b) => b.setButtonText("Pasang").setCta().onClick(() => p.installContent()));
    containerEl.append(el("h3", { text: "Motivasi" }));
    new import_obsidian3.Setting(containerEl).setName("Gamifikasi (lencana, tantangan)").addToggle((t) => t.setValue(s.gamification).onChange((v) => {
      s.gamification = v;
      save();
    }));
    new import_obsidian3.Setting(containerEl).setName("Efek suara").addToggle((t) => t.setValue(s.sounds).onChange((v) => {
      s.sounds = v;
      save();
    }));
    containerEl.append(el("h3", { text: "Data" }));
    new import_obsidian3.Setting(containerEl).setName("Ringkasan data").setDesc(p.store.data.attempts.length + " jawaban soal \xB7 " + p.store.data.reviews.length + " ulasan kartu \xB7 " + Object.keys(p.store.data.cards).length + " kartu terjadwal");
    new import_obsidian3.Setting(containerEl).setName("Reset semua progres").setDesc("Menghapus riwayat, jadwal kartu, XP, dan lencana. Pengaturan tetap.").addButton((b) => b.setButtonText("Reset").setWarning().onClick(async () => {
      if (await p.confirm("Hapus semua progres? Tindakan ini tidak bisa dibatalkan.")) {
        p.store.resetAll();
        new import_obsidian3.Notice("Progres direset.");
        this.display();
      }
    }));
  }
};
function scholarshipNote() {
  const f = (r, k) => r[k] == null ? "\u2014" : String(r[k]);
  let md = "---\ntags:\n  - toefl/beasiswa\n---\n# Beasiswa & Syarat Bahasa\n\n> Data per " + INFO_ASOF + ". Persyaratan berubah tiap siklus \u2014 cek pedoman resmi.\n\n";
  for (const sc of SCHOLARSHIPS) {
    md += "## " + sc.name + "\n\n_" + sc.provider + "_\n\n| Jalur | ITP | iBT | IELTS | PTE | Duolingo |\n| --- | --- | --- | --- | --- | --- |\n";
    md += sc.tracks.map((t) => "| " + t.label + " (" + t.level + ") | " + f(t.req, "itp") + " | " + f(t.req, "ibt") + " | " + f(t.req, "ielts") + " | " + f(t.req, "pte") + " | " + f(t.req, "det") + " |").join("\n") + "\n\n";
    const notes = sc.tracks.filter((t) => t.req.note).map((t) => "- " + t.label + ": " + t.req.note).concat(sc.notes.map((n) => "- " + n));
    md += notes.join("\n") + "\n\n**Public Health:** " + sc.ph + "\n\nSumber: " + sc.sources.map(([n, u]) => "[" + n + "](" + u + ")").join(" \xB7 ") + "\n\n";
  }
  md += "## Syarat bahasa program Public Health\n\n| Program | Syarat |\n| --- | --- |\n" + PH_PROGRAMS.map((p) => "| [" + p.name + "](" + p.url + ") | " + p.req + " |").join("\n") + "\n";
  return md;
}
function bimbelNote() {
  let md = "---\ntags:\n  - toefl/bimbel\n---\n# Tempat Tes & Bimbel TOEFL/IELTS\n\n> Bukan endorsement; urutan bukan peringkat. Data per " + INFO_ASOF + ".\n\n## Penyelenggara tes resmi\n\n";
  md += TEST_CENTERS.map((t) => "- **" + t.name + "** (" + t.tests + ") \u2014 " + t.desc + " [" + t.url.replace(/^https?:\/\//, "") + "](" + t.url + ")").join("\n") + "\n\n## Kursus / bimbel\n\n";
  md += PREP_COURSES.map((c) => "- **" + c.name + "** \xB7 " + c.type + " \xB7 " + c.mode + " \xB7 " + c.city + " \u2014 " + c.note).join("\n") + "\n\n## Tips memilih\n\n" + PREP_TIPS.map((t, i) => i + 1 + ". " + t).join("\n") + "\n";
  return md;
}
var GUIDE = (tag) => `# Panduan TOEFL Study Hub

Plugin ini berjalan **offline**: suara memakai TTS bawaan perangkat, rekaman memakai mikrofon, dan semua penilaian dihitung di perangkatmu.

## Mulai
1. Klik ikon topi wisuda di ribbon kiri, atau jalankan perintah **Buka TOEFL Study Hub**.
2. Pilih format **ITP**, **iBT 2026**, atau **IELTS** di kanan atas.
3. Atur target skor dan tanggal tes di menu **Rencana Belajar** (kartu "Menuju tes").

## Fitur
- **Flashcard FSRS** \u2014 ${"\xB1"}1.450 kosakata (akademik, Public Health, topik IELTS), 150 idiom, 165 kata kerja tak beraturan; 4 mode: Inggris\u2192Indonesia, Indonesia\u2192Inggris, dengar\u2192arti, dikte. Ketuk/geser kartu (kanan = Bagus, kiri = Lagi).
- **Modul Tense** \u2014 peta 16 tense, timeline animasi, rumus, contoh beraudio, konjugator, dan 5 jenis latihan tense.
- **Arena Game** \u2014 Kilat 60 Detik, Cocokkan Pasangan, Susun Huruf, Lebah Ejaan, Tense Dash, Irregular Rush.
- **Latihan 5 skill** \u2014 Listening (Part A/B/C, iBT), Structure & Written Expression, Reading (ITP & iBT), Writing (Build a Sentence, Email, Academic Discussion), Speaking (Listen and Repeat, Interview).
- **Latihan Kosakata** \u2014 ribuan soal otomatis: tebak arti, Inggris-nya apa, sinonim, dan lengkapi kalimat (bisa per topik).
- **Modul IELTS Academic** \u2014 Listening 4 bagian (isian & pilihan ganda), Reading (T/F/NG, Y/N/NG, headings, isian), Writing Task 1 dengan grafik & Task 2 dengan contoh esai, Speaking Part 1\u20133 (cue card dengan 1 menit persiapan), kalkulator band, kesetaraan IELTS\u2194iBT.
- **Mock test** \u2014 ITP Mini, ITP Penuh 140 soal, simulasi iBT 2026, dan simulasi IELTS Academic.
- **Beasiswa & Syarat Bahasa** \u2014 LPDP, BIB, Beasiswa Unggulan, Fulbright, Australia Awards, Chevening, MEXT, DAAD EPOS, Erasmus Mundus + syarat bahasa program Public Health (JHU, Harvard, LSHTM, Melbourne, UI, UGM). Isi skormu untuk cek kelayakan otomatis.
- **Tempat Tes & Bimbel** \u2014 penyelenggara tes resmi (IIEF, ITC, IDP, British Council, IALF) dan lembaga kursus populer.
- **Wawasan** \u2014 estimasi skor, akurasi per tipe soal, heatmap, tren, proyeksi tanggal target tercapai.
- **Buku kesalahan**, **lencana**, **streak**, **tantangan harian**.

## Kartu sendiri
Beri tag \`#${tag}\` pada catatan, lalu tulis:

\`\`\`text
word :: arti
istilah ::: definisi (dibuat dua arah)
Kalimat dengan {{kata|petunjuk}} yang disembunyikan.

Pertanyaan multi-baris
?
Jawaban
\`\`\`

## Blok kode
- \`toefl-stats\` \u2014 dasbor mini.
- \`toefl-audio\` \u2014 setiap baris mendapat tombol putar; baris "W:"/"M:" bisa diputar sebagai dialog.
- \`toefl-quiz\` \u2014 kuis pilihan ganda interaktif (opsi \`- [ ]\` dan \`- [x]\`).

## Pintasan di sesi
- Flashcard: **Spasi** balik kartu, **1\u20134** nilai, **R** putar audio.
- Soal: **1\u20134 / A\u2013D** pilih jawaban, **Enter** periksa/lanjut, **R** putar ulang audio.

> Estimasi skor memakai tabel konversi perkiraan, bukan skor resmi ETS/IELTS. Info beasiswa per November 2026 \u2014 selalu cek pedoman resmi.
`;

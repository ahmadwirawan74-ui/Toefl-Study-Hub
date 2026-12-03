// Estimasi skor (perkiraan, bukan skor resmi ETS).
import { mean } from "./util";

// Tabel konversi perkiraan ITP Level 1: [jumlah benar, skor skala]
const ITP_TABLE = {
  L: { items: 50, pts: [[0, 31], [8, 32], [12, 37], [16, 41], [20, 45], [25, 48], [30, 51], [35, 54], [40, 57], [45, 62], [48, 66], [50, 68]] },
  S: { items: 40, pts: [[0, 31], [9, 31], [12, 36], [16, 40], [20, 44], [24, 48], [28, 52], [32, 56], [35, 60], [38, 65], [40, 68]] },
  R: { items: 50, pts: [[0, 31], [12, 31], [16, 36], [20, 40], [25, 44], [30, 48], [35, 52], [40, 55], [44, 59], [47, 63], [50, 67]] },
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

export function itpSection(sec, accuracy) {
  const t = ITP_TABLE[sec];
  return Math.round(interp(t.pts, accuracy * t.items));
}

export function itpTotal(L, S, R) { return Math.round((L + S + R) * 10 / 3); }

export function itpCefr(total) {
  if (total >= 627) return "C1";
  if (total >= 543) return "B2";
  if (total >= 460) return "B1";
  if (total >= 337) return "A2";
  return "A1";
}

export function bandFromAccuracy(p) {
  const steps = [[0.95, 6], [0.9, 5.5], [0.82, 5], [0.74, 4.5], [0.65, 4], [0.55, 3.5], [0.45, 3], [0.35, 2.5], [0.25, 2], [0.15, 1.5]];
  for (const [th, b] of steps) if (p >= th) return b;
  return 1;
}
export function roundHalf(x) { return Math.round(x * 2) / 2; }
export function bandCefr(b) {
  if (b >= 6) return "C2";
  if (b >= 5) return "C1";
  if (b >= 4) return "B2";
  if (b >= 3) return "B1";
  if (b >= 2) return "A2";
  return "A1";
}

// IELTS: konversi perkiraan jawaban benar (dari 40) ke band
const IELTS_L = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1]];
const IELTS_R = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1]];
export function ieltsBandLR(sec, accuracy) {
  const raw = Math.round(Math.max(0, Math.min(1, accuracy)) * 40);
  for (const [th, b] of sec === "R" ? IELTS_R : IELTS_L) if (raw >= th) return b;
  return 0;
}
// Writing/Speaking: skor 0..1 dari rubrik band (band/9)
export function ieltsBandWS(acc) { return Math.max(1, Math.min(9, roundHalf(acc * 9))); }
export function ieltsOverall(bands) { return roundHalf(mean(bands)); }
export function ieltsCefr(b) {
  if (b >= 8.5) return "C2";
  if (b >= 7) return "C1";
  if (b >= 5.5) return "B2";
  if (b >= 4) return "B1";
  return "A2";
}
export const IELTS_TYPES = { listening: ["ieltsL"], reading: ["ieltsR"], writing: ["ieltsW1", "ieltsW2"], speaking: ["ieltsS1", "ieltsS2", "ieltsS3"] };

export const ITP_TYPES = { L: ["itpA", "itpB", "itpC"], S: ["structure", "errorid"], R: ["reading"] };
export const IBT_SKILLS = ["reading", "listening", "writing", "speaking"];

// attempts: [{t, k(skill), y(type), c(0..1), ms, m, q}]
export function estimateAll(attempts, minPerSection) {
  const min = minPerSection || 10;
  const recent = (filter, n) => attempts.filter(filter).slice(-n);
  const itp = {}; let itpOk = true;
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

  const ibt = {}; let ibtOk = true; const bands = [];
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

  const ielts = {}; let ieltsOk = true; const ib = [];
  for (const sk of IBT_SKILLS) {
    const xs = recent((a) => IELTS_TYPES[sk].includes(a.y), sk === "listening" || sk === "reading" ? 80 : 20);
    const acc = mean(xs.map((a) => a.c));
    const band = xs.length ? (sk === "listening" ? ieltsBandLR("L", acc) : sk === "reading" ? ieltsBandLR("R", acc) : ieltsBandWS(acc)) : null;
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

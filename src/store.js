// Penyimpanan data, XP, streak, lencana, dan tantangan harian.
import { dayKey, addDays, weekKey, hash, mean } from "./util";
import { estimateAll } from "./scoring";
import { cardMaturity } from "./fsrs";

export const DEFAULT_SETTINGS = {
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
  reverseCards: false,
};

const DEFAULT_DATA = () => ({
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
  best: {},
});

export const BADGES = [
  { id: "first-review", name: "Langkah Pertama", desc: "Selesaikan ulasan flashcard pertama", icon: "cards", test: (s) => s.data.reviews.length >= 1 },
  { id: "reviews-100", name: "Rajin Mengulang", desc: "100 ulasan flashcard", icon: "repeat", test: (s) => s.data.reviews.length >= 100 },
  { id: "reviews-1000", name: "Mesin Hafalan", desc: "1.000 ulasan flashcard", icon: "bolt", test: (s) => s.data.reviews.length >= 1000 },
  { id: "mature-50", name: "Kosakata Matang", desc: "50 kartu berstatus matang (interval ≥ 21 hari)", icon: "star", test: (s) => s.countMaturity().mature >= 50 },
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
  { id: "perfect", name: "Sempurna!", desc: "Sesi latihan ≥ 10 soal dengan nilai 100%", icon: "check", test: (s, x) => x && x.perfect },
  { id: "itp-500", name: "Tembus 500", desc: "Estimasi ITP ≥ 500", icon: "target", test: (s) => (s.estimates().itp.total || 0) >= 500 },
  { id: "itp-550", name: "Siap Beasiswa", desc: "Estimasi ITP ≥ 550", icon: "trophy", test: (s) => (s.estimates().itp.total || 0) >= 550 },
  { id: "ibt-4", name: "Band 4", desc: "Estimasi iBT ≥ 4.0 (B2)", icon: "target", test: (s) => (s.estimates().ibt.total || 0) >= 4 },
  { id: "ibt-5", name: "Band 5", desc: "Estimasi iBT ≥ 5.0 (C1)", icon: "trophy", test: (s) => (s.estimates().ibt.total || 0) >= 5 },
  { id: "ielts-65", name: "Siap LPDP LN", desc: "Estimasi IELTS overall ≥ 6.5", icon: "target", test: (s) => (s.estimates().ielts.overall || 0) >= 6.5 },
  { id: "ielts-7", name: "Band 7 IELTS", desc: "Estimasi IELTS overall ≥ 7.0 (syarat banyak S3 & MPH top)", icon: "trophy", test: (s) => (s.estimates().ielts.overall || 0) >= 7 },
  { id: "vocab-200", name: "Pemburu Kata", desc: "200 soal latihan kosakata benar", icon: "cards", test: (s) => s.countCorrect("vocab") >= 200 },
  { id: "challenge-7", name: "Penakluk Tantangan", desc: "Selesaikan 7 tantangan harian", icon: "bolt", test: (s) => Object.keys(s.data.claimed).length >= 7 },
];

const today = () => dayKey();
const att = (s, f) => s.todayAttempts().filter(f);
export const CHALLENGES = [
  { id: "rev30", text: "Ulas 30 flashcard", target: 30, prog: (s) => s.day().rev || 0 },
  { id: "struct10", text: "Jawab benar 10 soal Structure/Written Expression", target: 10, prog: (s) => att(s, (a) => a.k === "structure" && a.c >= 1).length },
  { id: "listen10", text: "Kerjakan 10 soal Listening", target: 10, prog: (s) => att(s, (a) => a.k === "listening").length },
  { id: "read1", text: "Selesaikan 8 soal Reading", target: 8, prog: (s) => att(s, (a) => a.k === "reading").length },
  { id: "dict5", text: "5 dikte tanpa salah", target: 5, prog: (s) => att(s, (a) => a.y === "dict" && a.c >= 1).length },
  { id: "speak3", text: "Selesaikan 3 tugas Speaking", target: 3, prog: (s) => att(s, (a) => a.k === "speaking").length },
  { id: "write1", text: "Tulis 1 email atau diskusi akademik", target: 1, prog: (s) => att(s, (a) => a.y === "email" || a.y === "disc").length },
  { id: "new10", text: "Pelajari 10 kartu baru", target: 10, prog: (s) => s.data.newDone[today()] || 0 },
  { id: "bas8", text: "Susun 8 kalimat (Build a Sentence) dengan benar", target: 8, prog: (s) => att(s, (a) => a.y === "bas" && a.c >= 1).length },
  { id: "xp150", text: "Kumpulkan 150 XP hari ini", target: 150, prog: (s) => s.day().xp || 0 },
];

export class Store {
  constructor(plugin) {
    this.plugin = plugin;
    this.data = DEFAULT_DATA();
    this.saveTimer = null;
    this.listeners = new Set();
    this._est = null;
  }
  async load() {
    const raw = (await this.plugin.loadData()) || {};
    const d = DEFAULT_DATA();
    for (const k in raw) d[k] = raw[k];
    d.settings = Object.assign({}, DEFAULT_SETTINGS, raw.settings || {});
    this.data = d;
  }
  get settings() { return this.data.settings; }
  save() {
    this._est = null;
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.flush(), 800);
    this.listeners.forEach((f) => { try { f(); } catch (e) { console.error(e); } });
  }
  async flush() { clearTimeout(this.saveTimer); await this.plugin.saveData(this.data); }
  onChange(f) { this.listeners.add(f); return () => this.listeners.delete(f); }

  day(k) {
    k = k || today();
    if (!this.data.daily[k]) this.data.daily[k] = { xp: 0, rev: 0, att: 0, cor: 0, ms: 0 };
    return this.data.daily[k];
  }
  todayAttempts() {
    const start = new Date(); start.setHours(0, 0, 0, 0);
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
    if (this.data.attempts.length > 8000) this.data.attempts.splice(0, this.data.attempts.length - 8000);
    const d = this.day();
    d.att++; d.cor += rec.c; d.ms += rec.ms;
    if (rec.q) {
      this.data.seen[rec.q] = (this.data.seen[rec.q] || 0) + 1;
      const e = this.data.errors[rec.q];
      if (rec.c < 0.6) {
        this.data.errors[rec.q] = { t: rec.t, n: (e ? e.n : 0) + 1, ok: 0, y: rec.y, k: rec.k, tp: rec.tp || (e && e.tp) || "" };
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
    if (this.data.reviews.length > 30000) this.data.reviews.splice(0, this.data.reviews.length - 30000);
    this.day().rev++;
    if (prevState === 0) this.data.newDone[today()] = (this.data.newDone[today()] || 0) + 1;
    this.addXP(g >= 3 ? 3 : 2);
    this.save();
  }

  newLeftToday() { return Math.max(0, this.settings.newPerDay - (this.data.newDone[today()] || 0)); }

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
    const met = (k) => (this.data.daily[k] && this.data.daily[k].xp >= goal);
    let k = today();
    const todayMet = met(k);
    if (!todayMet) k = addDays(k, -1);
    let count = 0; const usedWeeks = new Set();
    for (let i = 0; i < 3650; i++) {
      if (met(k)) { count++; k = addDays(k, -1); continue; }
      const wk = weekKey(k);
      const prev = addDays(k, -1);
      if (count > 0 && !usedWeeks.has(wk) && met(prev)) { usedWeeks.add(wk); k = prev; continue; }
      break;
    }
    return { count, todayMet, freezesUsed: usedWeeks.size };
  }

  level() {
    const xp = this.data.xp;
    const L = Math.floor((1 + Math.sqrt(1 + (8 * xp) / 100)) / 2);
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
  countCorrect(skill) { let n = 0; for (const a of this.data.attempts) if (a.k === skill && a.c >= 1) n++; return n; }

  challenge() {
    const k = today();
    const ch = CHALLENGES[parseInt(hash(k), 36) % CHALLENGES.length];
    const cur = Math.min(ch.target, ch.prog(this));
    return { ch, cur, done: cur >= ch.target, claimed: !!this.data.claimed[k] };
  }
  claimChallenge() {
    const c = this.challenge();
    if (c.done && !c.claimed) { this.data.claimed[dayKey()] = c.ch.id; this.addXP(50); this.save(); return true; }
    return false;
  }

  checkBadges(extra) {
    if (!this.settings.gamification) return [];
    const unlocked = [];
    for (const b of BADGES) {
      if (this.data.badges[b.id]) continue;
      let ok = false;
      try { ok = !!b.test(this, extra); } catch (e) { ok = false; }
      if (ok) { this.data.badges[b.id] = Date.now(); unlocked.push(b); }
    }
    if (unlocked.length) this.save();
    return unlocked;
  }

  retention30() {
    const t0 = Date.now() - 30 * 86400000;
    const rs = this.data.reviews.filter((r) => r[0] >= t0 && r[2] === 2);
    if (!rs.length) return null;
    return rs.filter((r) => r[1] >= 2).length / rs.length;
  }

  accuracyBy(keyFn, filter) {
    const m = {};
    for (const a of this.data.attempts) {
      if (filter && !filter(a)) continue;
      const k = keyFn(a); if (!k) continue;
      (m[k] = m[k] || { n: 0, sum: 0, ms: 0 });
      m[k].n++; m[k].sum += a.c; m[k].ms += a.ms;
    }
    for (const k in m) { m[k].acc = m[k].sum / m[k].n; m[k].avgMs = m[k].ms / m[k].n; }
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
}

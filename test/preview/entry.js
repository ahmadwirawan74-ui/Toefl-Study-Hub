import Plugin from "../../src/main.js";
import { app } from "./obsidian-mock.js";
import { dayKey, addDays } from "../../src/util.js";
import { schedule, newCard } from "../../src/fsrs.js";
window.speechSynthesis = { getVoices: () => [{ name: "Samantha", lang: "en-US", default: true }], speak: (u) => setTimeout(() => u.onend && u.onend(), 5), cancel() {}, addEventListener() {} };
window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
(async () => {
  const p = new Plugin(app, { id: "toefl-study-hub" });
  await p.onload();
  const s = p.store; s.data.settings.testDate = addDays(dayKey(), 46); s.data.settings.autoPlay = false;
  // seed data 45 hari
  const types = [["itpA", "listening"], ["structure", "structure"], ["errorid", "structure"], ["reading", "reading"], ["lcr", "listening"], ["bas", "writing"], ["lar", "speaking"]];
  const topics = ["sva", "parallel", "relative", "inversion", "reduced", "main", "detail", "infer", "vocab"];
  let rnd = 7; const r = () => ((rnd = (rnd * 16807) % 2147483647) / 2147483647);
  for (let d = 45; d >= 0; d--) {
    if (r() < 0.15 && d > 0) continue;
    const base = new Date(); base.setDate(base.getDate() - d); base.setHours(19, 0, 0, 0);
    const k = dayKey(base); const day = s.day(k);
    const skill = 0.45 + (45 - d) * 0.008;
    for (let i = 0; i < 14; i++) {
      const [y, kk] = types[Math.floor(r() * types.length)];
      const c = r() < skill + (y === "reading" ? -0.12 : y === "structure" ? 0.08 : 0) ? 1 : 0;
      s.data.attempts.push({ t: base.getTime() + i * 60000, k: kk, y, c, ms: 30000 + r() * 50000, m: "p", q: y + i, tp: topics[Math.floor(r() * topics.length)] });
      day.att++; day.cor += c; day.xp += c ? 10 : 2;
    }
    day.xp += 40 + Math.floor(r() * 60); day.rev = 30;
    s._est = null; const e = s.estimates();
    s.data.snaps[k] = { itp: e.itp.total || e.itp.partial, ibt: e.ibt.total || e.ibt.partial };
  }
  s.data.xp = 3400;
  // seed IELTS
  for (let i = 0; i < 40; i++) {
    const t = Date.now() - 86400000 * (10 - (i % 10));
    s.data.attempts.push({ t, k: "listening", y: "ieltsL", c: r() < 0.72 ? 1 : 0, ms: 30000, m: "p", q: "il" + i });
    s.data.attempts.push({ t, k: "reading", y: "ieltsR", c: r() < 0.66 ? 1 : 0, ms: 60000, m: "p", q: "ir" + i });
  }
  for (let i = 0; i < 4; i++) { s.data.attempts.push({ t: Date.now(), k: "writing", y: "ieltsW2", c: 6 / 9, ms: 1, m: "p", q: "w" + i }); s.data.attempts.push({ t: Date.now(), k: "speaking", y: "ieltsS1", c: 6.5 / 9, ms: 1, m: "p", q: "s" + i }); }
  s.data.settings.myScores = { itp: 540, ielts: 6.5 };
  p.bank.vocab.slice(0, 160).forEach((v, i) => { let c = newCard(); const now = Date.now() - 86400000 * (30 - (i % 30)); for (let j = 0; j < 1 + (i % 5); j++) c = schedule(c, i % 7 === 0 ? 1 : 3, now + j * 86400000 * 3, 0.9).card; s.data.cards[v.id] = c; });
  s.data.errors = { s002: { t: 1, n: 2, ok: 0, y: "structure", k: "structure", tp: "appositive" }, e004: { t: 1, n: 3, ok: 0, y: "errorid", k: "structure", tp: "parallel" } };
  s.data.badges = { "first-review": Date.now(), "streak-7": Date.now(), "first-mock": Date.now() };
  s.data.mocks = [{ t: Date.now() - 86400000 * 7, kind: "itp-mini", sections: { L: 49, S: 53, R: 47 }, total: 497 }];
  s._est = null;
  window.view = await p.activateView();
  window.plugin = p;
  window.ready = true;
})();

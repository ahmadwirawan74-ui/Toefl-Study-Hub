// Latihan kosakata otomatis dari bank kosakata: arti, kebalikan, sinonim, dan rumpang kalimat.
import { seeded, hash, shuffle } from "./util";

const posKey = (p) => String(p || "").split(/[ ,/]/)[0].toLowerCase();
const rawChunks = (s) => String(s || "").split(/[,;]/).map((x) => x.trim()).filter(Boolean);
const chunks = (s) => String(s || "").toLowerCase().split(/[,;]/).map((x) => x.trim()).filter(Boolean);
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function buildVocabItems(bank) {
  const vocab = bank.vocab;
  const byPos = {};
  vocab.forEach((v) => (byPos[posKey(v.pos)] = byPos[posKey(v.pos)] || []).push(v));

  // Pilih pengecoh: utamakan kelas kata & topik sama, deterministik per id.
  function pickDistractors(v, n, ok, salt) {
    const rnd = seeded(parseInt(hash(salt + v.id), 36));
    const same = shuffle((byPos[posKey(v.pos)] || []).filter((x) => x !== v && x.topic === v.topic), rnd);
    const samePos = shuffle((byPos[posKey(v.pos)] || []).filter((x) => x !== v && x.topic !== v.topic), rnd);
    const out = [];
    for (const x of same.concat(samePos)) { if (out.length >= n) break; if (ok(x, out)) out.push(x); }
    return out.length === n ? out : null;
  }
  const expl = (v) => v.w + " (" + v.pos + "): " + v.m + (v.ex ? ". Contoh: " + v.ex : "") + (v.syn ? " · Sinonim: " + v.syn : "");

  for (const v of vocab) {
    const vm = chunks(v.m);
    // 1) Arti: kata → arti Indonesia
    const dm = pickDistractors(v, 3, (x, out) => x.m !== v.m && !chunks(x.m).some((c) => vm.includes(c)) && !out.some((o) => o.m === x.m), "vm");
    if (dm) bank.add("vocabMeaning", { id: "vm-" + v.id, kind: "mcq", prompt: "Apa arti «" + v.w + "» (" + v.pos + ")?", options: [v.m].concat(dm.map((x) => x.m)), answer: 0, explanation: expl(v), topic: v.topic, word: v.w });
    // 2) Kebalikan: arti → kata Inggris
    const dr = pickDistractors(v, 3, (x, out) => x.w.toLowerCase() !== v.w.toLowerCase() && !chunks(x.m).some((c) => vm.includes(c)) && !out.some((o) => o.w === x.w), "vr");
    if (dr) bank.add("vocabReverse", { id: "vr-" + v.id, kind: "mcq", prompt: "Kata bahasa Inggris untuk «" + v.m + "»?", options: [v.w].concat(dr.map((x) => x.w)), answer: 0, explanation: expl(v), topic: v.topic, word: v.w });
    // 3) Sinonim
    const syns = chunks(v.syn);
    if (syns.length) {
      const target = syns[0];
      const banned = new Set(syns.concat([v.w.toLowerCase()]));
      const ds = pickDistractors(v, 3, (x, out) => {
        const xs = chunks(x.syn);
        if (!xs.length) return false;
        if (banned.has(xs[0]) || xs.some((s) => banned.has(s)) || banned.has(x.w.toLowerCase())) return false;
        if (chunks(x.m).some((c) => vm.includes(c))) return false;
        return !out.some((o) => chunks(o.syn)[0] === xs[0]);
      }, "vs");
      if (ds) bank.add("vocabSyn", { id: "vs-" + v.id, kind: "mcq", prompt: "Sinonim terdekat untuk «" + v.w + "»?", options: [rawChunks(v.syn)[0]].concat(ds.map((x) => rawChunks(x.syn)[0])), answer: 0, explanation: expl(v), topic: v.topic, word: v.w });
    }
    // 4) Rumpang kalimat: hanya bila kata muncul persis di contoh
    if (v.ex) {
      const re = new RegExp("\\b" + escapeRe(v.w) + "\\b", "i");
      const m = v.ex.match(re);
      if (m) {
        const sentence = v.ex.replace(re, "_____");
        const art = (sentence.match(/\b(a|an)\s+_____/i) || [])[1];
        const vowel = (w) => /^[aeiou]/i.test(w);
        const artOk = (w) => !art || vowel(w) === vowel(m[0]);
        const dc = pickDistractors(v, 3, (x, out) => artOk(x.w) && x.w.toLowerCase() !== v.w.toLowerCase() && !new RegExp("\\b" + escapeRe(x.w) + "\\b", "i").test(v.ex) && !chunks(x.m).some((c) => vm.includes(c)) && !out.some((o) => o.w === x.w), "vc");
        const keepCase = (w) => (/^[A-Z]/.test(m[0]) ? w.charAt(0).toUpperCase() + w.slice(1) : w);
        if (dc) bank.add("vocabCloze", { id: "vc-" + v.id, kind: "mcq", prompt: "Lengkapi kalimat:\n" + sentence, options: [keepCase(m[0])].concat(dc.map((x) => keepCase(x.w))), answer: 0, explanation: expl(v), topic: v.topic, word: v.w });
      }
    }
  }
}

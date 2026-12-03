// Bank soal: mengubah konten mentah menjadi item latihan yang seragam.
import { parseVocab } from "./content/vocab";
import { parseIdioms } from "./content/idioms";
import { GRAMMAR } from "./content/grammar";
import { STRUCTURE } from "./content/structure";
import { ERRORID } from "./content/errorid";
import { READING } from "./content/reading";
import { PART_A, LONG_LISTENING, LCR } from "./content/listening";
import { CTW, DAILY, BAS, LAR, INTERVIEW, EMAIL, DISCUSSION } from "./content/ibt";
import { STRUCTURE2, ERRORID2 } from "./content/structure2";
import { READING2 } from "./content/reading2";
import { PART_A2, LONG_LISTENING2, LCR2 } from "./content/listening2";
import { CTW2, DAILY2, BAS2, LAR2, INTERVIEW2, EMAIL2, DISCUSSION2 } from "./content/ibt2";
import { shuffle, seeded, hash } from "./util";
import { buildTenseItems } from "./tensebank";
import { parseIrregular } from "./content/irregular";
import { STRUCTURE3, ERRORID3, PART_A3, LCR3, READING3 } from "./content/toefl3";
import { IELTS_LISTENING } from "./content/ielts_listening";
import { IELTS_READING } from "./content/ielts_reading";
import { IELTS_W1, IELTS_W2, IELTS_P1, IELTS_P2 } from "./content/ielts_ws";
import { buildVocabItems } from "./vocabdrill";

// Acak urutan opsi secara deterministik (per ID) agar kunci jawaban tersebar merata.
function shuffleOptions(it) {
  const rnd = seeded(parseInt(hash("opt" + it.id), 36));
  const order = shuffle(it.options.map((_, i) => i), rnd);
  it.options = order.map((i) => it.options[i]);
  it.answer = order.indexOf(it.answer);
}

export const TYPE_INFO = {
  itpA: { name: "Part A · Dialog Pendek", skill: "listening", fmt: "itp", desc: "Dua orang bercakap singkat, lalu narator bertanya maksudnya.", set: 10 },
  itpB: { name: "Part B · Percakapan Panjang", skill: "listening", fmt: "itp", desc: "Percakapan 1–2 menit dengan 3–4 soal.", groups: 2 },
  itpC: { name: "Part C · Kuliah / Talk", skill: "listening", fmt: "itp", desc: "Kuliah singkat dengan 4 soal.", groups: 2 },
  lcr: { name: "Listen and Choose a Response", skill: "listening", fmt: "ibt", desc: "Dengar satu kalimat, pilih balasan paling tepat.", set: 10 },
  conv: { name: "Listen to a Conversation", skill: "listening", fmt: "ibt", desc: "Percakapan kampus, 3 soal.", groups: 2 },
  ann: { name: "Listen to an Announcement", skill: "listening", fmt: "ibt", desc: "Pengumuman kampus, 2 soal.", groups: 2 },
  talk: { name: "Listen to an Academic Talk", skill: "listening", fmt: "ibt", desc: "Kuliah singkat, 4 soal.", groups: 1 },
  dict: { name: "Dikte", skill: "listening", fmt: "both", desc: "Dengarkan kalimat, ketik ulang persis.", set: 10 },
  structure: { name: "Structure · Sentence Completion", skill: "structure", fmt: "itp", desc: "Pilih bagian yang melengkapi kalimat.", set: 10 },
  errorid: { name: "Written Expression · Cari Kesalahan", skill: "structure", fmt: "itp", desc: "Klik bagian kalimat yang salah.", set: 10 },
  reading: { name: "Reading Comprehension (ITP)", skill: "reading", fmt: "itp", desc: "Bacaan akademik ±350 kata, 10 soal.", groups: 1 },
  academic: { name: "Read an Academic Passage", skill: "reading", fmt: "ibt", desc: "Bacaan akademik, 5 soal.", groups: 1 },
  ctw: { name: "Complete the Words", skill: "reading", fmt: "ibt", desc: "Lengkapi huruf yang hilang pada paragraf.", set: 2 },
  daily: { name: "Read in Daily Life", skill: "reading", fmt: "ibt", desc: "Email, pengumuman, pesan singkat.", groups: 2 },
  bas: { name: "Build a Sentence", skill: "writing", fmt: "ibt", desc: "Susun potongan kata menjadi kalimat.", set: 10 },
  email: { name: "Write an Email", skill: "writing", fmt: "ibt", desc: "Email ±7 menit untuk situasi nyata.", set: 1 },
  disc: { name: "Write for an Academic Discussion", skill: "writing", fmt: "ibt", desc: "Tanggapi diskusi kelas daring ±10 menit.", set: 1 },
  lar: { name: "Listen and Repeat", skill: "speaking", fmt: "ibt", desc: "Dengar kalimat lalu tirukan (rekam).", set: 7 },
  interview: { name: "Take an Interview", skill: "speaking", fmt: "ibt", desc: "4 pertanyaan, jawab ±45 detik tanpa persiapan.", set: 4 },
  tenseFill: { name: "Tense · Pilih Bentuk yang Benar", skill: "tense", fmt: "both", desc: "Lengkapi kalimat dengan bentuk kata kerja yang tepat.", set: 10 },
  tenseType: { name: "Tense · Ketik Bentuk Kata Kerja", skill: "tense", fmt: "both", desc: "Ketik sendiri bentuk kata kerjanya — lebih menantang.", set: 10 },
  tenseId: { name: "Tense · Tebak Tense", skill: "tense", fmt: "both", desc: "Kenali tense dari frasa kata kerja yang disorot.", set: 10 },
  tenseSignal: { name: "Tense · Kata Penanda Waktu", skill: "tense", fmt: "both", desc: "Hubungkan penanda waktu dengan tense-nya.", set: 10 },
  irregular: { name: "Kata Kerja Tak Beraturan (V1–V2–V3)", skill: "tense", fmt: "both", desc: "Ketik bentuk V2 dan V3.", set: 10 },
  ieltsL: { name: "IELTS Listening · Section", skill: "listening", fmt: "ielts", desc: "Form/note completion & pilihan ganda (Part 1–4), aksen bisa diatur ke UK.", groups: 1 },
  ieltsR: { name: "IELTS Academic Reading", skill: "reading", fmt: "ielts", desc: "TRUE/FALSE/NOT GIVEN, YES/NO/NOT GIVEN, matching headings, isian, pilihan ganda.", groups: 1 },
  ieltsW1: { name: "IELTS Writing Task 1 (grafik)", skill: "writing", fmt: "ielts", desc: "Deskripsikan grafik/tabel/proses minimal 150 kata dalam 20 menit.", set: 1 },
  ieltsW2: { name: "IELTS Writing Task 2 (esai)", skill: "writing", fmt: "ielts", desc: "Esai argumentatif minimal 250 kata dalam 40 menit.", set: 1 },
  ieltsS1: { name: "IELTS Speaking Part 1", skill: "speaking", fmt: "ielts", desc: "Pertanyaan ringan tentang diri dan keseharian.", set: 4 },
  ieltsS2: { name: "IELTS Speaking Part 2 (cue card)", skill: "speaking", fmt: "ielts", desc: "1 menit persiapan, bicara 1–2 menit.", set: 1 },
  ieltsS3: { name: "IELTS Speaking Part 3", skill: "speaking", fmt: "ielts", desc: "Diskusi abstrak lanjutan dari topik Part 2.", set: 3 },
  vocabMeaning: { name: "Kosakata · Tebak Arti", skill: "vocab", fmt: "both", desc: "Pilih arti bahasa Indonesia yang tepat.", set: 10 },
  vocabReverse: { name: "Kosakata · Inggris-nya Apa?", skill: "vocab", fmt: "both", desc: "Dari arti Indonesia, pilih kata Inggris-nya.", set: 10 },
  vocabSyn: { name: "Kosakata · Sinonim", skill: "vocab", fmt: "both", desc: "Pilih sinonim terdekat — penting untuk paraphrase IELTS & soal vocab TOEFL.", set: 10 },
  vocabCloze: { name: "Kosakata · Lengkapi Kalimat", skill: "vocab", fmt: "both", desc: "Pilih kata yang pas untuk kalimat rumpang.", set: 10 },
};

export const SKILLS = {
  listening: { name: "Listening", icon: "headphones", types: ["itpA", "itpB", "itpC", "lcr", "conv", "ann", "talk", "ieltsL", "dict"] },
  structure: { name: "Structure", icon: "puzzle", types: ["structure", "errorid"] },
  reading: { name: "Reading", icon: "book", types: ["reading", "academic", "ctw", "daily", "ieltsR"] },
  writing: { name: "Writing", icon: "pen", types: ["bas", "email", "disc", "ieltsW1", "ieltsW2"] },
  speaking: { name: "Speaking", icon: "mic", types: ["lar", "interview", "ieltsS1", "ieltsS2", "ieltsS3"] },
  vocab: { name: "Kosakata", icon: "cards", types: ["vocabMeaning", "vocabReverse", "vocabSyn", "vocabCloze"] },
  tense: { name: "Tense", icon: "clock", types: ["tenseFill", "tenseType", "tenseId", "tenseSignal", "irregular"] },
};

export const QTYPE_LABEL = { main: "Ide pokok", detail: "Detail", vocab: "Kosakata", ref: "Rujukan", infer: "Inferensi", purpose: "Tujuan penulis", not: "EXCEPT/NOT", org: "Organisasi" };

export class Bank {
  constructor() {
    this.vocab = parseVocab();
    this.idioms = parseIdioms();
    this.irregular = parseIrregular();
    this.grammar = GRAMMAR;
    this.byId = new Map();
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
    items.forEach((it) => { it.group = group; this.add(type, it); });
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
    for (const [id, sentence, o, a, topic, e] of STRUCTURE.concat(STRUCTURE2, STRUCTURE3))
      this.add("structure", { id, kind: "mcq", prompt: sentence, options: o, answer: a, explanation: e, topic });
    for (const [id, sentence, ans, topic, e] of ERRORID.concat(ERRORID2, ERRORID3))
      this.add("errorid", { id, kind: "errorid", sentence, answer: ans, explanation: e, topic });
    for (const R of READING.concat(READING2, READING3)) {
      const group = { id: R.id, kind: "passage", title: R.title, text: R.text, topic: R.topic };
      this.addGroup("reading", group, R.questions.map((q, i) => ({ id: R.id + "-q" + (i + 1), kind: "mcq", prompt: q.q, options: q.o, answer: q.a, explanation: q.e, topic: q.t })));
      const pick = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((i) => R.questions[i] && ["main", "detail", "vocab", "infer", "ref"].includes(R.questions[i].t)).slice(0, 5);
      const g2 = { id: R.id + "a", kind: "passage", title: R.title, text: R.text, topic: R.topic };
      this.addGroup("academic", g2, pick.map((i) => { const q = R.questions[i]; return { id: R.id + "a-q" + (i + 1), kind: "mcq", prompt: q.q, options: q.o, answer: q.a, explanation: q.e, topic: q.t }; }));
    }
    for (const D of DAILY.concat(DAILY2)) {
      const group = { id: D.id, kind: "passage", title: D.kind + " · " + D.title, text: D.text, small: true };
      this.addGroup("daily", group, D.questions.map((q, i) => ({ id: D.id + "-q" + (i + 1), kind: "mcq", prompt: q.q, options: q.o, answer: q.a, explanation: q.e, topic: "daily" })));
    }
    for (const C of CTW.concat(CTW2)) this.add("ctw", { id: C.id, kind: "ctw", text: C.text, title: C.topic, topic: "ctw" });
    for (const [id, ctx, ans] of BAS.concat(BAS2)) this.add("bas", { id, kind: "bas", context: ctx, answer: ans, topic: "bas" });
    for (const S of LAR.concat(LAR2)) S.sentences.forEach((s, i) => this.add("lar", { id: S.id + "-" + (i + 1), kind: "lar", sentence: s, title: S.title, setId: S.id, topic: "lar" }));
    for (const I of INTERVIEW.concat(INTERVIEW2)) I.questions.forEach((q, i) => this.add("interview", { id: I.id + "-" + (i + 1), kind: "interview", question: q, intro: i === 0 ? I.intro : "", title: I.topic, setId: I.id, topic: "interview" }));
    for (const E of EMAIL.concat(EMAIL2)) this.add("email", { id: E.id, kind: "write", mode: "email", situation: E.situation, tasks: E.tasks, sample: E.sample, minutes: 7, minWords: 80, topic: "email" });
    for (const D of DISCUSSION.concat(DISCUSSION2)) this.add("disc", { id: D.id, kind: "write", mode: "disc", professor: D.professor, question: D.question, posts: D.posts, sample: D.sample, minutes: 10, minWords: 100, topic: "disc" });
    // Dikte: kalimat Listen & Repeat + contoh kalimat kosakata yang pendek
    const dicts = [];
    for (const S of LAR.concat(LAR2)) S.sentences.forEach((s, i) => dicts.push({ id: "dx-" + S.id + "-" + (i + 1), sentence: s }));
    for (const v of this.vocab) { const n = v.ex.split(/\s+/).length; if (v.ex && n >= 5 && n <= 11) dicts.push({ id: "dx-" + v.id, sentence: v.ex }); }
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
        if (q.k === "gap") return Object.assign(base, { kind: "typein", prompt: q.q, answer: q.a, alts: q.alts || [], cmp: "gap", instr: GAP_L, placeholder: "jawaban…" });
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
        if (q.k === "gap") return Object.assign(base, { kind: "typein", prompt: q.q, answer: q.a, alts: q.alts || [], cmp: "gap", instr: "Lengkapi dengan kata dari bacaan (ikuti batas kata).", placeholder: "kata dari bacaan…" });
        return Object.assign(base, { kind: "mcq", prompt: q.q, options: q.o, answer: q.a });
      }));
    }
    for (const T of IELTS_W1) this.add("ieltsW1", { id: T.id, kind: "write", mode: "task1", chart: T.chart, prompt: T.prompt, sample: T.sample, minutes: 20, minWords: 150, topic: "ielts-w1" });
    for (const T of IELTS_W2) this.add("ieltsW2", { id: T.id, kind: "write", mode: "task2", essayKind: T.kind, prompt: T.prompt, sample: T.sample || "", outline: T.outline || "", minutes: 40, minWords: 250, topic: "ielts-w2" });
    for (const P of IELTS_P1) P.questions.forEach((q, i) => this.add("ieltsS1", { id: P.id + "-" + (i + 1), kind: "interview", ielts: true, maxSec: 30, question: q, title: "Part 1 · " + P.topic, setId: P.id, topic: "ielts-s1" }));
    for (const P of IELTS_P2) {
      this.add("ieltsS2", { id: P.id, kind: "cuecard", card: P.card, bullets: P.bullets, explainLine: P.explain, setId: P.id, topic: "ielts-s2" });
      P.p3.forEach((q, i) => this.add("ieltsS3", { id: P.id + "-p3-" + (i + 1), kind: "interview", ielts: true, maxSec: 60, question: q, title: "Part 3 · " + P.card.replace(/^Describe /, "").replace(/\.$/, ""), setId: P.id + "-p3", topic: "ielts-s3" }));
    }
  }

  count(type) { return (this.types[type] || []).length; }
  get(id) { return this.byId.get(id); }

  // Prioritaskan item yang belum pernah dikerjakan, lalu yang paling jarang.
  rank(items, store) {
    const seen = (store && store.data.seen) || {};
    return shuffle(items).sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0));
  }
  rankGroups(groups, store) {
    const seen = (store && store.data.seen) || {};
    const score = (g) => g.items.reduce((s, it) => s + (seen[it.id] || 0), 0) / g.items.length;
    return shuffle(groups).sort((a, b) => score(a) - score(b));
  }

  buildSet(type, store, opts) {
    opts = opts || {};
    const info = TYPE_INFO[type];
    if (this.groups[type]) {
      let gs = this.rankGroups(this.groups[type], store);
      if (opts.groupId) gs = gs.filter((g) => g.group.id === opts.groupId);
      const n = opts.groups || info.groups || 1;
      return gs.slice(0, n).flatMap((g) => g.items);
    }
    let items = this.types[type] || [];
    if (opts.topic) items = items.filter((it) => it.topic === opts.topic);
    if (opts.vocabTopic) items = items.filter((it) => it.topic === opts.vocabTopic);
    if (type === "lar" || type === "interview" || type === "ieltsS1" || type === "ieltsS3") {
      // ambil satu set bertema utuh
      const sets = {};
      items.forEach((it) => (sets[it.setId] = sets[it.setId] || []).push(it));
      const seen = (store && store.data.seen) || {};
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
        { name: "Reading Comprehension", sec: "R", minutes: 55, items: pickGroups("reading", 5) },
      ];
    }
    return [
      { name: "Listening Comprehension", sec: "L", minutes: 12, items: [...pick("itpA", 10), ...pickGroups("itpB", 1), ...pickGroups("itpC", 1)] },
      { name: "Structure & Written Expression", sec: "S", minutes: 10, items: [...pick("structure", 6), ...pick("errorid", 10)] },
      { name: "Reading Comprehension", sec: "R", minutes: 22, items: pickGroups("reading", 2) },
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
      { name: "Speaking", sec: "ielts-speaking", minutes: 14, items: [...this.buildSet("ieltsS1", store), ...cue, ...p3] },
    ];
  }
  mockIBT(store) {
    const pick = (type, n) => this.rank(this.types[type], store).slice(0, n);
    const pickGroups = (type, n) => this.rankGroups(this.groups[type], store).slice(0, n).flatMap((g) => g.items);
    return [
      { name: "Reading", sec: "reading", minutes: 18, items: [...pick("ctw", 1), ...pickGroups("daily", 2), ...pickGroups("academic", 1)] },
      { name: "Listening", sec: "listening", minutes: 16, items: [...pick("lcr", 8), ...pickGroups("conv", 1), ...pickGroups("ann", 1), ...pickGroups("talk", 1)] },
      { name: "Writing", sec: "writing", minutes: 23, items: [...pick("bas", 10), ...pick("email", 1), ...pick("disc", 1)] },
      { name: "Speaking", sec: "speaking", minutes: 8, items: [...this.buildSet("lar", store), ...this.buildSet("interview", store)] },
    ];
  }
}

// Complete the Words: buat rumpang otomatis.
export function makeCTW(text, maxGaps) {
  maxGaps = maxGaps || 10;
  const m = text.match(/^.*?[.!?](\s|$)/);
  const first = m ? m[0] : "";
  const rest = text.slice(first.length);
  const tokens = [{ t: first }];
  const parts = rest.split(/(\s+)/);
  let wordIdx = 0, gaps = 0;
  for (const p of parts) {
    if (!p) continue;
    if (/^\s+$/.test(p)) { tokens.push({ t: p }); continue; }
    const mm = p.match(/^([^A-Za-z]*)([A-Za-z][A-Za-z'-]*)([^A-Za-z]*)$/);
    if (!mm) { tokens.push({ t: p }); continue; }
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

export function parseErrorSentence(s) {
  const out = [];
  const re = /\[([A-D]):([^\]]+)\]/g;
  let last = 0, m;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ t: s.slice(last, m.index) });
    out.push({ letter: m[1], t: m[2] });
    last = re.lastIndex;
  }
  if (last < s.length) out.push({ t: s.slice(last) });
  return out;
}

export function basChunks(answer) {
  const chunks = answer.split(" / ").map((c) => c.trim());
  const last = chunks[chunks.length - 1];
  const pm = last.match(/[.?!]$/);
  const punct = pm ? pm[0] : "";
  if (punct) chunks[chunks.length - 1] = last.slice(0, -1);
  return { chunks, punct };
}

// Item latihan tense & kata kerja tak beraturan.
import { TENSES, TENSE_FILL } from "./content/tenses";
import { parseIrregular } from "./content/irregular";
import { verbPhrase, phraseText, sentence, TENSE_ORDER } from "./conjugate";
import { seeded, shuffle, hash } from "./util";

export const TENSE_BY_ID = Object.fromEntries(TENSES.map((t) => [t.id, t]));

// Pasangan yang bisa sama-sama benar dalam konteks tertentu — jangan dijadikan pengecoh.
const CONFUSABLE = {
  "pres-simple": ["pres-cont", "fut-simple"], "pres-cont": ["pres-simple", "fut-simple", "fut-cont"],
  "pres-perf": ["pres-perf-cont", "past-simple"], "pres-perf-cont": ["pres-perf", "pres-cont"],
  "past-simple": ["past-cont", "pf-simple", "pres-perf"], "past-cont": ["past-simple", "past-perf-cont"],
  "past-perf": ["past-perf-cont", "past-simple", "pres-perf"], "past-perf-cont": ["past-perf", "past-cont"],
  "fut-simple": ["fut-cont", "pres-simple", "pres-cont"], "fut-cont": ["fut-simple", "pres-cont"],
  "fut-perf": ["fut-perf-cont", "fut-simple"], "fut-perf-cont": ["fut-perf", "fut-cont"],
  "pf-simple": ["pf-cont", "past-simple"], "pf-cont": ["pf-simple", "past-cont"],
  "pf-perf": ["pf-perf-cont", "past-perf"], "pf-perf-cont": ["pf-perf", "past-perf-cont"],
};
const SIBLING = { "pres-perf": "pres-perf-cont", "pres-perf-cont": "pres-perf", "past-perf": "past-perf-cont", "past-perf-cont": "past-perf", "fut-perf": "fut-perf-cont", "fut-perf-cont": "fut-perf", "pf-perf": "pf-perf-cont", "pf-perf-cont": "pf-perf" };

function pickDistractors(target, rnd, filter) {
  const t = TENSE_BY_ID[target];
  const sameTime = TENSE_ORDER.filter((x) => x !== target && TENSE_BY_ID[x].time === t.time);
  const sameAsp = TENSE_ORDER.filter((x) => x !== target && TENSE_BY_ID[x].aspect === t.aspect);
  const others = TENSE_ORDER.filter((x) => x !== target);
  let pool = shuffle(sameTime, rnd).slice(0, 2).concat(shuffle(sameAsp, rnd).slice(0, 2), shuffle(others, rnd));
  if (filter) pool = pool.filter(filter);
  return [...new Set(pool)];
}

const split2 = (s) => { const i = s.indexOf(" "); return i < 0 ? s : s.slice(0, i) + " … " + s.slice(i + 1); };
const capFirst = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function buildTenseItems(bank) {
  // 1) Isian (pilihan ganda & ketik)
  TENSE_FILL.forEach(([sent, verb, person, tense, expl, flag], i) => {
    const opts = { neg: flag === "neg", passive: flag === "pass" };
    const correct = phraseText(verbPhrase(verb, person, tense, opts));
    const blanks = (sent.match(/___/g) || []).length;
    const starts = sent.startsWith("___");
    const fmt = (s) => { let x = blanks >= 2 ? split2(s) : s; return starts ? capFirst(x) : x; };
    const rnd = seeded(parseInt(hash("tf" + i), 36));
    const options = [fmt(correct)];
    for (const d of pickDistractors(tense, rnd, (x) => !(CONFUSABLE[tense] || []).includes(x))) {
      const ph = verbPhrase(verb, person, d, opts);
      if (!ph) continue;
      const txt = fmt(phraseText(ph));
      if (!options.includes(txt)) options.push(txt);
      if (options.length === 4) break;
    }
    const prompt = sent.replace(/___/g, "_____") + "  (" + verb + ")";
    const tName = TENSE_BY_ID[tense].name;
    bank.add("tenseFill", { id: "tf" + (i + 1), kind: "mcq", prompt, options, answer: 0, explanation: tName + ": " + expl, topic: tense });
    const alts = [];
    if (SIBLING[tense] && /\b(for|since|all)\b/.test(sent)) { const ph = verbPhrase(verb, person, SIBLING[tense], opts); if (ph) alts.push(phraseText(ph)); }
    if (tense === "past-perf" && /\b(before|after)\b/i.test(sent)) alts.push(phraseText(verbPhrase(verb, person, "past-simple", opts)));
    bank.add("tenseType", { id: "tt" + (i + 1), kind: "typein", prompt, answer: correct, alts, explanation: tName + ": " + expl, topic: tense, hint: blanks >= 2 ? "Ketik semua bagian kata kerja secara berurutan (mis. \"" + correct + "\")." : "" });
  });

  // 2) Tebak tense: kalimat dibangkitkan otomatis, frasa verba disorot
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
    "pf-perf-cont": [["If the bus had come, ", " for an hour already"], ["Without the delay, ", " for two hours by then"], ["If the lights had worked, ", " all night"]],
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
      const s = capFirst(pre + subjFinal + " «" + vp + "» " + obj + (post === " already" ? "" : post) + ".");
      const rnd2 = seeded(parseInt(hash("tio" + tense + k), 36));
      const ds = pickDistractors(tense, rnd2).slice(0, 3);
      n++;
      bank.add("tenseId", { id: "ti" + n, kind: "mcq", prompt: "Tense apa yang dipakai pada bagian yang disorot?\n" + s, options: [TENSE_BY_ID[tense].name, ...ds.map((d) => TENSE_BY_ID[d].name)], answer: 0, explanation: TENSE_BY_ID[tense].name + " — rumus: " + TENSE_BY_ID[tense].formula.pos + ".", topic: tense, mark: true });
    }
  }

  // 3) Kata penanda waktu
  const SIGNAL = [["every day", "pres-simple"], ["usually", "pres-simple"], ["once a week", "pres-simple"], ["at the moment", "pres-cont"], ["right now", "pres-cont"], ["Look! / Listen!", "pres-cont"], ["already / yet", "pres-perf"], ["ever / never (pengalaman)", "pres-perf"], ["so far", "pres-perf"], ["yesterday", "past-simple"], ["two years ago", "past-simple"], ["last night", "past-simple"], ["in 1945", "past-simple"], ["at 8 p.m. yesterday", "past-cont"], ["while (kegiatan lampau yang sedang berlangsung)", "past-cont"], ["by the time + kejadian lampau", "past-perf"], ["tomorrow", "fut-simple"], ["next year", "fut-simple"], ["at this time tomorrow", "fut-cont"], ["this time next year", "fut-cont"], ["by next month (sudah selesai)", "fut-perf"], ["by 2030 … for ten years (durasi)", "fut-perf-cont"], ["said that … (masa depan dilihat dari masa lalu)", "pf-simple"], ["If + had + V3, …", "pf-perf"]];
  SIGNAL.forEach(([sig, tense], i) => {
    const rnd = seeded(parseInt(hash("sg" + i), 36));
    const t = TENSE_BY_ID[tense];
    const ds = pickDistractors(tense, rnd, (x) => TENSE_BY_ID[x].time !== t.time).slice(0, 3);
    bank.add("tenseSignal", { id: "sg" + (i + 1), kind: "mcq", prompt: "Penanda waktu «" + sig + "» paling khas dipakai dengan tense…", options: [t.name, ...ds.map((d) => TENSE_BY_ID[d].name)], answer: 0, explanation: t.name + ": " + t.uses[0] + ".", topic: tense, mark: true });
  });

  // 4) Kata kerja tak beraturan
  for (const v of parseIrregular()) bank.add("irregular", { id: "irq:" + v.v1, kind: "irregular", v1: v.v1, v2: v.v2, v3: v.v3, m: v.m, pattern: v.pattern, topic: v.pattern });
}

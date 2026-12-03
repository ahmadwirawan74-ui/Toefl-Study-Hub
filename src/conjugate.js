// Mesin konjugasi bahasa Inggris untuk 16 tense (aktif/pasif, positif/negatif/tanya).
import { parseIrregular } from "./content/irregular";

const IRR = {};
for (const v of parseIrregular()) IRR[v.v1] = v;

const DOUBLE = new Set("quit admit begin commit compel control equip forget occur omit patrol permit prefer propel rebel refer regret submit transfer upset".split(" "));
const NO_DOUBLE_END = /[wxy]$/;
const VOWEL = /[aeiou]/;

function isCVC(v) {
  if (DOUBLE.has(v)) return true;
  if (NO_DOUBLE_END.test(v)) return false;
  const groups = v.match(/[aeiou]+/g) || [];
  return groups.length === 1 && groups[0].length === 1 && /[aeiou][^aeiou]$/.test(v) && !/^qu/.test(v);
}

export function ing(v) {
  if (v === "be") return "being";
  if (/ie$/.test(v)) return v.slice(0, -2) + "ying";
  if (/[^eoy]e$/.test(v) && v !== "be") return v.slice(0, -1) + "ing";
  if (isCVC(v)) return v + v.slice(-1) + "ing";
  return v + "ing";
}
export function third(v) {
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
const first = (s) => s.split("/")[0];
export function v2(v) { return IRR[v] ? first(IRR[v].v2) : regPast(v); }
export function v3(v) { return IRR[v] ? first(IRR[v].v3) : regPast(v); }
export function isIrregular(v) { return !!IRR[v]; }

export const PERSONS = [
  { id: "I", label: "I" }, { id: "you", label: "You" }, { id: "he", label: "He" }, { id: "she", label: "She" },
  { id: "it", label: "It" }, { id: "we", label: "We" }, { id: "they", label: "They" },
];
const is3 = (p) => p === "he" || p === "she" || p === "it" || p === "3s";
const plural = (p) => p === "you" || p === "we" || p === "they" || p === "pl";
const beNow = (p) => (p === "I" ? "am" : is3(p) ? "is" : "are");
const bePast = (p) => (p === "I" || is3(p) ? "was" : "were");

export const TENSE_ORDER = [
  "pres-simple", "pres-cont", "pres-perf", "pres-perf-cont",
  "past-simple", "past-cont", "past-perf", "past-perf-cont",
  "fut-simple", "fut-cont", "fut-perf", "fut-perf-cont",
  "pf-simple", "pf-cont", "pf-perf", "pf-perf-cont",
];

// Mengembalikan daftar kata frasa verba: [{w, role: aux|main|not}]
export function verbPhrase(verb, person, tense, opts) {
  opts = opts || {};
  const neg = !!opts.neg, passive = !!opts.passive;
  verb = (verb || "").trim().toLowerCase();
  const A = (w) => ({ w, role: "aux" }), M = (w) => ({ w, role: "main" }), N = { w: "not", role: "not" };
  let parts;
  const [time, aspect] = splitTense(tense);
  // Bentuk dasar sebelum negasi
  if (passive) {
    const pp = v3(verb);
    const be = {
      "pres-simple": [beNow(person)], "pres-cont": [beNow(person), "being"], "pres-perf": [is3(person) ? "has" : "have", "been"], "pres-perf-cont": null,
      "past-simple": [bePast(person)], "past-cont": [bePast(person), "being"], "past-perf": ["had", "been"], "past-perf-cont": null,
      "fut-simple": ["will", "be"], "fut-cont": null, "fut-perf": ["will", "have", "been"], "fut-perf-cont": null,
      "pf-simple": ["would", "be"], "pf-cont": null, "pf-perf": ["would", "have", "been"], "pf-perf-cont": null,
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
      case "pres-simple": parts = neg ? [A(is3(person) ? "does" : "do"), M(verb)] : [M(is3(person) ? third(verb) : verb)]; break;
      case "past-simple": parts = neg ? [A("did"), M(verb)] : [M(verb === "be" ? bePast(person) : v2(verb))]; break;
      case "pres-cont": parts = [A(beNow(person)), M(vi)]; break;
      case "past-cont": parts = [A(bePast(person)), M(vi)]; break;
      case "pres-perf": parts = [A(is3(person) ? "has" : "have"), M(vpp)]; break;
      case "past-perf": parts = [A("had"), M(vpp)]; break;
      case "pres-perf-cont": parts = [A(is3(person) ? "has" : "have"), A("been"), M(vi)]; break;
      case "past-perf-cont": parts = [A("had"), A("been"), M(vi)]; break;
      case "fut-simple": parts = [A("will"), M(verb)]; break;
      case "fut-cont": parts = [A("will"), A("be"), M(vi)]; break;
      case "fut-perf": parts = [A("will"), A("have"), M(vpp)]; break;
      case "fut-perf-cont": parts = [A("will"), A("have"), A("been"), M(vi)]; break;
      case "pf-simple": parts = [A("would"), M(verb)]; break;
      case "pf-cont": parts = [A("would"), A("be"), M(vi)]; break;
      case "pf-perf": parts = [A("would"), A("have"), M(vpp)]; break;
      case "pf-perf-cont": parts = [A("would"), A("have"), A("been"), M(vi)]; break;
      default: parts = [M(verb)];
    }
  }
  if (neg) parts.splice(1, 0, N);
  return parts;
}

function splitTense(t) {
  const [time, ...rest] = t.split("-");
  return [time, rest.join("-") || "simple"];
}

export function phraseText(parts) { return parts ? parts.map((p) => p.w).join(" ") : ""; }

// Kalimat lengkap: subjek + frasa (+ objek). Pertanyaan memindahkan auxiliary pertama.
export function sentence(subject, verb, person, tense, opts) {
  opts = opts || {};
  const parts = verbPhrase(verb, person, tense, opts);
  if (!parts) return null;
  const subj = subject || PERSONS.find((p) => p.id === person).label;
  const tail = opts.object ? " " + opts.object : "";
  if (opts.question) {
    let ps = parts.slice();
    if (ps.length === 1 || (ps[0].role === "main" && !(verb === "be"))) {
      // do-support
      const [time] = splitTense(tense);
      const aux = time === "past" ? "did" : is3(person) ? "does" : "do";
      ps = [{ w: aux, role: "aux" }, { w: verb, role: "main" }];
      if (opts.neg) ps.splice(1, 0, { w: "not", role: "not" });
    }
    const [head, ...rest] = ps;
    const restNoNot = rest.filter((p) => p.role !== "not");
    const hasNot = rest.some((p) => p.role === "not");
    const subjW = { w: subj === "I" ? "I" : subj.toLowerCase(), role: "subj" };
    let words;
    if (hasNot && head.w === "am") words = [{ w: "Am", role: "aux" }, subjW, { w: "not", role: "not" }, ...restNoNot];
    else if (hasNot) words = [{ w: head.w === "will" ? "Won't" : cap(head.w) + "n't", role: head.role }, subjW, ...restNoNot];
    else words = [{ w: cap(head.w), role: head.role }, subjW, ...restNoNot];
    return { parts: words, text: words.map((p) => p.w).join(" ") + tail + "?" };
  }
  const words = [{ w: subj, role: "subj" }, ...parts];
  return { parts: words, text: words.map((p) => p.w).join(" ") + tail + "." };
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// Normalisasi jawaban ketik: kontraksi diperluas.
const CONTR = [[/\bwon't\b/g, "will not"], [/\bcan't\b/g, "cannot"], [/\bshan't\b/g, "shall not"], [/n't\b/g, " not"], [/'ll\b/g, " will"], [/'ve\b/g, " have"], [/'re\b/g, " are"], [/'m\b/g, " am"], [/'d\b/g, " would"]];
export function expand(s) {
  let x = (s || "").toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z' ]/g, " ");
  for (const [re, rep] of CONTR) x = x.replace(re, rep);
  return x.replace(/\s+/g, " ").trim();
}
export function sameAnswer(a, b) {
  const A = expand(a), B = expand(b);
  if (A === B) return true;
  // 's setelah subjek bisa berarti is/has — jawaban bentuk verba saja, abaikan
  return false;
}

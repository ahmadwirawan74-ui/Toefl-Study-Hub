// Modul Tense: peta 16 tense, detail + timeline animasi, konjugator, tabel kata kerja tak beraturan.
import { el, svg, btn, iconEl, pct } from "../util";
import { TENSES } from "../content/tenses";
import { TENSE_BY_ID } from "../tensebank";
import { TENSE_ORDER, PERSONS, sentence, verbPhrase, v2, v3, ing, third, isIrregular } from "../conjugate";
import { startSet } from "./practice";
import { TYPE_INFO } from "../bank";
import { progress } from "./home";

const TIMES = [["pres", "Present", "Sekarang"], ["past", "Past", "Lampau"], ["fut", "Future", "Akan datang"], ["pf", "Past Future", "Akan, dilihat dari lampau"]];
const ASPECTS = [["simple", "Simple"], ["cont", "Continuous"], ["perf", "Perfect"], ["perf-cont", "Perfect Continuous"]];

function mastery(store) {
  return store.accuracyBy((a) => (a.k === "tense" && TENSE_BY_ID[a.tp] ? a.tp : null));
}

export function renderTenseHub(ctx) {
  const { root, store, bank } = ctx;
  const acc = store.skillAccuracy("tense");
  ctx.header("Tense & Kata Kerja", { sub: "16 tense · " + bank.irregular.length + " kata kerja tak beraturan · " + (acc.acc == null ? "belum ada latihan" : "akurasi " + pct(acc.acc)) });

  const hero = el("div", { cls: "tsh-hero tsh-hero-tense" }, [
    el("div", { cls: "tsh-hero-text" }, [
      el("div", { cls: "tsh-hero-kicker", text: "PETA 16 TENSE" }),
      el("div", { cls: "tsh-hero-title", text: "Waktu × Aspek = Tense" }),
      el("div", { cls: "tsh-hero-sub", text: "Klik kotak mana pun untuk melihat rumus, timeline animasi, contoh beraudio, dan kesalahan umum. Warna bar menunjukkan penguasaanmu." }),
    ]),
    el("div", { cls: "tsh-hero-actions" }, [
      btn("Konjugator", () => ctx.go("conjugator", {}), "tsh-btn-glass", "repeat"),
      btn("Tense Dash", () => ctx.go("game", { id: "tensedash" }), "tsh-btn-glass", "bolt"),
    ]),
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
      const cell = el("button", { cls: "tsh-tm-cell tsh-time-" + t, on: { click: () => ctx.go("tense", { id: T.id }) } }, [
        el("div", { cls: "tsh-tm-name", text: T.name }),
        el("div", { cls: "tsh-tm-formula", text: T.formula.pos }),
        miniTimeline(T),
        el("div", { cls: "tsh-tm-foot" }, [progress(mm ? mm.acc : 0, mm ? (mm.acc >= 0.8 ? "is-good" : mm.acc >= 0.5 ? "is-mid" : "is-bad") : ""), el("span", { text: mm ? pct(mm.acc) : "—" })]),
      ]);
      grid.append(cell);
    });
  });
  root.append(el("div", { cls: "tsh-card tsh-card-flush" }, [grid]));

  root.append(el("div", { cls: "tsh-section-title", text: "Latihan tense" }));
  const pg = el("div", { cls: "tsh-grid tsh-grid-3" });
  const byType = store.accuracyBy((a) => a.y, (a) => a.k === "tense");
  for (const type of ["tenseFill", "tenseType", "tenseId", "tenseSignal", "irregular"]) {
    const info = TYPE_INFO[type]; const st = byType[type];
    pg.append(el("div", { cls: "tsh-card tsh-practice-card" }, [
      el("div", { cls: "tsh-type-name", text: info.name }),
      el("div", { cls: "tsh-muted", text: info.desc + " · " + bank.count(type) + " soal" }),
      st ? progress(st.acc) : null,
      el("div", { cls: "tsh-row" }, [btn("Latihan", () => startSet(ctx, type), "mod-cta tsh-btn-small", "play"), btn("Ujian", () => startSet(ctx, type, { mode: "exam" }), "tsh-btn-small", "clock"), st ? el("span", { cls: "tsh-muted", text: pct(st.acc) + " · " + st.n }) : null]),
    ]));
  }
  root.append(pg);

  root.append(el("div", { cls: "tsh-section-title", text: "Alat bantu" }));
  const tools = el("div", { cls: "tsh-grid tsh-grid-3" });
  const tool = (icon, name, meta, fn) => tools.append(el("button", { cls: "tsh-tile tsh-tile-row", on: { click: fn } }, [el("div", { cls: "tsh-tile-icon" }, [iconEl(icon, 20)]), el("div", {}, [el("div", { cls: "tsh-tile-name", text: name }), el("div", { cls: "tsh-tile-meta", text: meta })])]));
  tool("repeat", "Konjugator 16 tense", "Ketik kata kerja apa pun, lihat semua bentuknya", () => ctx.go("conjugator", {}));
  tool("list", "Tabel kata kerja tak beraturan", bank.irregular.length + " kata · pola AAA/ABB/ABA/ABC", () => ctx.go("irregularTable", {}));
  tool("cards", "Flashcard V1–V2–V3", "Hafalkan dengan pengulangan berjarak", () => ctx.go("review", { deck: "irregular", mode: "en-id" }));
}

export function renderTenseDetail(ctx, params) {
  const { root, tts, store } = ctx;
  const T = TENSE_BY_ID[params.id] || TENSES[0];
  const idx = TENSE_ORDER.indexOf(T.id);
  const prev = TENSE_ORDER[(idx + 15) % 16], next = TENSE_ORDER[(idx + 1) % 16];
  ctx.header(T.name, { sub: T.idName, right: [
    el("button", { cls: "tsh-iconbtn", title: TENSE_BY_ID[prev].name, on: { click: () => ctx.replace("tense", { id: prev }) } }, [iconEl("back", 18)]),
    el("button", { cls: "tsh-iconbtn tsh-flip-x", title: TENSE_BY_ID[next].name, on: { click: () => ctx.replace("tense", { id: next }) } }, [iconEl("back", 18)]),
  ] });

  const tl = el("div", { cls: "tsh-card tsh-timeline-card tsh-time-" + T.time }, [
    el("div", { cls: "tsh-card-title" }, [iconEl("clock"), el("span", { text: "Timeline" })]),
    timeline(T),
    el("div", { cls: "tsh-row tsh-row-between" }, [el("div", { cls: "tsh-muted", text: T.uses[0] + "." }), btn("Putar ulang animasi", () => { const n = timeline(T); tl.replaceChild(n, tl.children[1]); }, "tsh-btn-small tsh-btn-ghost", "repeat")]),
  ]);
  root.append(tl);

  const f = el("div", { cls: "tsh-grid tsh-grid-3" });
  [["pos", "+", "Positif", "is-good"], ["neg", "−", "Negatif", "is-bad"], ["q", "?", "Tanya", "is-info"]].forEach(([k, sym, label, cls]) => {
    f.append(el("div", { cls: "tsh-formula " + cls }, [el("div", { cls: "tsh-formula-sym", text: sym }), el("div", {}, [el("div", { cls: "tsh-muted", text: label }), el("div", { cls: "tsh-formula-text" }, colorFormula(T.formula[k]))])]));
  });
  root.append(f);
  if (T.formula.nominal) root.append(el("div", { cls: "tsh-callout", text: "Kalimat nominal (tanpa kata kerja utama): " + T.formula.nominal }));

  const g = el("div", { cls: "tsh-grid tsh-grid-2" });
  g.append(el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("target"), el("span", { text: "Kapan dipakai" })]), el("ul", { cls: "tsh-uses" }, T.uses.map((u) => el("li", { text: u })))]));
  g.append(el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("bolt"), el("span", { text: "Kata penanda waktu" })]), el("div", { cls: "tsh-chips" }, T.signals.map((s) => el("span", { cls: "tsh-chip tsh-chip-static", text: s }))), el("div", { cls: "tsh-callout", text: T.tip })]));
  root.append(g);

  const ex = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-row tsh-row-between" }, [el("div", { cls: "tsh-card-title" }, [iconEl("speech"), el("span", { text: "Contoh kalimat" })]), btn("Putar semua", async () => { for (const [en] of T.examples) { const ok = await tts.speak(en, { keep: true }); if (!ok) break; await new Promise((r) => setTimeout(r, 400)); } }, "tsh-btn-small tsh-btn-ghost", "play")])]);
  T.examples.forEach(([en, idn]) => {
    const tr = el("div", { cls: "tsh-ex-id", text: idn });
    ex.append(el("div", { cls: "tsh-ex-row" }, [
      el("button", { cls: "tsh-play tsh-play-sm", on: { click: () => tts.speak(en) } }, [iconEl("play", 12)]),
      el("div", { cls: "tsh-ex-body", on: { click: () => tr.classList.toggle("is-open") } }, [el("div", { cls: "tsh-ex-en", text: en }), tr]),
    ]));
  });
  ex.append(el("div", { cls: "tsh-muted", text: "Klik kalimat untuk melihat terjemahannya." }));
  root.append(ex);

  const mk = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("alert"), el("span", { text: "Kesalahan umum" })])]);
  T.mistakes.forEach(([w, r, note]) => mk.append(el("div", { cls: "tsh-ex-pair" }, [el("div", { cls: "tsh-ex-wrong" }, [iconEl("x", 14), el("span", { text: w })]), el("div", { cls: "tsh-ex-right" }, [iconEl("check", 14), el("span", { text: r })])]), el("div", { cls: "tsh-muted tsh-note", text: note })));
  root.append(mk);

  const n1 = (ctx.bank.types.tenseFill || []).filter((x) => x.topic === T.id).length;
  root.append(el("div", { cls: "tsh-row" }, [
    btn("Latih " + T.name + " (" + n1 + " soal)", () => startSet(ctx, "tenseFill", { topic: T.id, n: 12, title: T.name }), "mod-cta", "play"),
    btn("Versi ketik", () => startSet(ctx, "tenseType", { topic: T.id, n: 12, title: T.name + " · ketik" }), "", "pen"),
    btn("Lihat di konjugator", () => ctx.go("conjugator", { tense: T.id }), "", "repeat"),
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

// ===== Timeline =====
const X = { past: 150, now: 300, fut: 450 };
function refX(T) { return T.time === "pres" ? X.now : T.time === "past" ? X.past + 20 : T.time === "fut" ? X.fut - 20 : 210; }

export function timeline(T, mini) {
  const W = 600, H = mini ? 70 : 170, Y = mini ? 40 : 100;
  const s = svg("svg", { viewBox: "0 0 " + W + " " + H, class: "tsh-tl" + (mini ? " is-mini" : ""), role: "img", "aria-label": "Timeline " + T.name });
  s.append(svg("defs", {}, [svg("marker", { id: "tsh-arr-" + T.id + (mini ? "m" : ""), viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" }, [svg("path", { d: "M0 0L10 5L0 10z", class: "tsh-tl-arrowhead" })])]));
  const mid = "url(#tsh-arr-" + T.id + (mini ? "m" : "") + ")";
  s.append(svg("line", { x1: 30, x2: 575, y1: Y, y2: Y, class: "tsh-tl-axis", "marker-end": mid }));
  // tanda SEKARANG
  s.append(svg("line", { x1: X.now, x2: X.now, y1: Y - (mini ? 14 : 30), y2: Y + (mini ? 14 : 30), class: "tsh-tl-now" }));
  if (!mini) {
    s.append(svg("text", { x: 90, y: Y + 50, class: "tsh-tl-label" }, ["Lampau"]));
    s.append(svg("text", { x: X.now, y: Y + 50, "text-anchor": "middle", class: "tsh-tl-label tsh-tl-label-now" }, ["SEKARANG"]));
    s.append(svg("text", { x: 510, y: Y + 50, "text-anchor": "end", class: "tsh-tl-label" }, ["Akan datang"]));
  }
  const r = refX(T);
  const ev = (x, label) => { const g = svg("g", { class: "tsh-tl-pop" }); g.append(svg("circle", { cx: x, cy: Y, r: mini ? 5 : 9, class: "tsh-tl-event" })); if (label && !mini) g.append(svg("text", { x, y: Y - 22, "text-anchor": "middle", class: "tsh-tl-ev-label" }, [label])); return g; };
  const ref = (x, label) => { const g = svg("g", { class: "tsh-tl-pop" }); g.append(svg("path", { d: `M${x} ${Y - (mini ? 10 : 18)} L${x + (mini ? 6 : 10)} ${Y} L${x} ${Y + (mini ? 10 : 18)} L${x - (mini ? 6 : 10)} ${Y}Z`, class: "tsh-tl-ref" })); if (label && !mini) g.append(svg("text", { x, y: Y + 34, "text-anchor": "middle", class: "tsh-tl-ref-label" }, [label])); return g; };
  const wave = (x1, x2) => { let d = `M${x1} ${Y}`; const step = mini ? 8 : 12, amp = mini ? 4 : 7; for (let x = x1, i = 0; x < x2; x += step, i++) d += ` Q${x + step / 2} ${Y + (i % 2 ? amp : -amp)} ${Math.min(x2, x + step)} ${Y}`; return svg("path", { d, class: "tsh-tl-wave tsh-tl-draw" }); };
  const bar = (x1, x2) => svg("line", { x1, x2, y1: Y, y2: Y, class: "tsh-tl-bar tsh-tl-draw" });
  const dashArrow = (x1, x2) => svg("path", { d: `M${x1} ${Y - (mini ? 14 : 26)} Q${(x1 + x2) / 2} ${Y - (mini ? 30 : 60)} ${x2} ${Y - (mini ? 14 : 26)}`, class: "tsh-tl-dash tsh-tl-draw", "marker-end": mid });
  const shape = T.shape;
  if (T.time === "pf") {
    s.append(ref(X.past - 10, "saat itu (lampau)"));
    s.append(dashArrow(X.past - 10, r + 30));
    const e = r + 30;
    if (shape === "point") s.append(ev(e, "kejadian"));
    else if (shape === "ongoing") s.append(wave(e - 30, e + 30), ev(e));
    else if (shape === "before") { s.append(ev(e - 30, "selesai"), ref(e + 25)); }
    else s.append(wave(e - 70, e + 25), ref(e + 25));
  } else if (shape === "repeat") {
    [170, 215, 260, 300, 340, 385, 430].forEach((x, i) => { const c = ev(x); c.style.animationDelay = i * 0.08 + "s"; s.append(c); });
    if (!mini) s.append(svg("text", { x: X.now, y: Y - 26, "text-anchor": "middle", class: "tsh-tl-ev-label" }, ["berulang / selalu benar"]));
  } else if (shape === "point") {
    s.append(ev(r, T.time === "past" ? "selesai" : "akan terjadi"));
  } else if (shape === "ongoing") {
    s.append(wave(r - 60, r + 60), ref(r, T.time === "pres" ? "" : "titik waktu"));
    if (!mini) s.append(svg("text", { x: r, y: Y - 22, "text-anchor": "middle", class: "tsh-tl-ev-label" }, ["sedang berlangsung"]));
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
function miniTimeline(T) { return timeline(T, true); }

// ===== Konjugator =====
const COMMON_VERBS = ["study", "work", "play", "watch", "visit", "travel", "stop", "plan", "try", "carry", "finish", "listen", "open", "prefer", "admit", "dance", "live", "agree", "die", "lie"];

export function renderConjugator(ctx, params) {
  const { root, tts, bank } = ctx;
  ctx.header("Konjugator 16 Tense", { sub: "Ketik kata kerja bahasa Inggris apa pun" });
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
    el("div", { cls: "tsh-field-label", text: "Subjek" }), persons, toggles, forms,
  ]), grid);
  const drawControls = () => {
    persons.replaceChildren(...PERSONS.map((p) => el("button", { cls: p.id === state.person ? "is-active" : "", text: p.label, on: { click: () => { state.person = p.id; drawControls(); draw(); } } })));
    const tg = (label, key, cls) => el("button", { cls: "tsh-chip " + (state[key] ? "is-active " : "") + (cls || ""), text: label, on: { click: () => { state[key] = !state[key]; drawControls(); draw(); } } });
    toggles.replaceChildren(tg("Negatif (−)", "neg"), tg("Pertanyaan (?)", "q"), tg("Pasif", "passive"),
      btn("Putar semua", async () => { for (const t of TENSE_ORDER) { const sen = make(t); if (!sen) continue; const ok = await tts.speak(sen.text, { keep: true }); if (!ok) break; await new Promise((r) => setTimeout(r, 300)); } }, "tsh-btn-small tsh-btn-ghost", "play"),
      btn("Stop", () => tts.stop(), "tsh-btn-small tsh-btn-ghost", "stop"));
  };
  const make = (t) => {
    const v = state.verb.trim().toLowerCase().replace(/^to\s+/, "");
    if (!/^[a-z]+$/.test(v)) return null;
    return sentence(null, v, state.person, t, { neg: state.neg, question: state.q, passive: state.passive, object: state.passive ? "" : state.obj.trim() });
  };
  const draw = () => {
    const v = state.verb.trim().toLowerCase().replace(/^to\s+/, "");
    if (!/^[a-z]+$/.test(v)) { forms.replaceChildren(el("span", { cls: "tsh-warn", text: "Masukkan satu kata kerja (huruf saja)." })); grid.replaceChildren(); return; }
    forms.replaceChildren(
      chip("V1", v), chip("V2", v === "be" ? "was/were" : v2(v)), chip("V3", v3(v)), chip("V-ing", ing(v)), chip("V-s", third(v)),
      el("span", { cls: "tsh-badge " + (isIrregular(v) ? "is-due" : "is-new"), text: isIrregular(v) ? "tak beraturan" : "beraturan" }),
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
        cell.addEventListener("dblclick", () => ctx.go("tense", { id }));
        grid.append(cell);
      });
    });
  };
  const chip = (k, v) => el("span", { cls: "tsh-form-chip" }, [el("b", { text: k }), " " + v]);
  verbIn.addEventListener("input", () => { state.verb = verbIn.value; draw(); });
  objIn.addEventListener("input", () => { state.obj = objIn.value; draw(); });
  drawControls(); draw();
  root.append(el("div", { cls: "tsh-legend" }, [el("span", {}, [el("i", { cls: "tsh-w-subj-bg" }), "Subjek"]), el("span", {}, [el("i", { cls: "tsh-w-aux-bg" }), "Kata bantu"]), el("span", {}, [el("i", { cls: "tsh-w-not-bg" }), "not"]), el("span", {}, [el("i", { cls: "tsh-w-main-bg" }), "Kata kerja utama"]), el("span", { text: "· klik dua kali kotak untuk membuka detail tense" })]));
}

// ===== Tabel kata kerja tak beraturan =====
export function renderIrregularTable(ctx) {
  const { root, bank, tts } = ctx;
  ctx.header("Kata Kerja Tak Beraturan", { sub: bank.irregular.length + " kata kerja · klik baris untuk mendengar" });
  let q = "", pat = "all";
  const search = el("input", { cls: "tsh-input", attr: { type: "search", placeholder: "Cari kata kerja atau arti…" } });
  const chips = el("div", { cls: "tsh-chips tsh-chips-sm" });
  const counts = { all: bank.irregular.length };
  bank.irregular.forEach((v) => (counts[v.pattern] = (counts[v.pattern] || 0) + 1));
  const PAT = [["all", "Semua"], ["AAA", "AAA (cut–cut–cut)"], ["ABB", "ABB (buy–bought–bought)"], ["ABA", "ABA (come–came–come)"], ["ABC", "ABC (go–went–gone)"]];
  const tbl = el("table", { cls: "tsh-table tsh-irr-table" });
  root.append(el("div", { cls: "tsh-card tsh-sticky" }, [search, chips, el("div", { cls: "tsh-row" }, [btn("Drill 10 kata", () => startSet(ctx, "irregular"), "mod-cta tsh-btn-small", "pen"), btn("Flashcard", () => ctx.go("review", { deck: "irregular", mode: "en-id" }), "tsh-btn-small", "cards")])]), el("div", { cls: "tsh-card" }, [tbl]));
  const draw = () => {
    chips.replaceChildren(...PAT.map(([k, l]) => el("button", { cls: "tsh-chip" + (k === pat ? " is-active" : ""), text: l + " · " + (counts[k] || 0), on: { click: () => { pat = k; draw(); } } })));
    const qq = q.toLowerCase();
    tbl.replaceChildren(el("tr", {}, ["", "V1", "V2", "V3", "Arti", "Pola"].map((h) => el("th", { text: h }))));
    bank.irregular.filter((v) => (pat === "all" || v.pattern === pat) && (!qq || (v.v1 + v.v2 + v.v3 + v.m).toLowerCase().includes(qq))).forEach((v) => {
      const say = () => tts.speak(v.v1 + ", " + v.v2.split("/")[0] + ", " + v.v3.split("/")[0]);
      tbl.append(el("tr", { cls: "tsh-irr-row", on: { click: say } }, [el("td", {}, [el("button", { cls: "tsh-play tsh-play-sm" }, [iconEl("play", 11)])]), el("td", { cls: "tsh-strong", text: v.v1 }), el("td", { text: v.v2 }), el("td", { text: v.v3 }), el("td", { cls: "tsh-muted", text: v.m }), el("td", {}, [el("span", { cls: "tsh-tag", text: v.pattern })])]));
    });
  };
  search.addEventListener("input", () => { q = search.value; draw(); });
  draw();
}

import { el, btn, iconEl, pct, dayKey, daysBetween } from "../util";
import { cardMaturity } from "../fsrs";
import { BADGES } from "../store";
import { SKILLS, TYPE_INFO } from "../bank";
import { startSet } from "./practice";
import { progress } from "./home";

const MAT_LABEL = { new: "Baru", learning: "Belajar", young: "Muda", mature: "Matang" };

export function renderVocab(ctx, params) {
  const { root, bank, store, tts } = ctx;
  ctx.header("Kamus Kosakata", { sub: bank.vocab.length + " kata akademik + " + bank.idioms.length + " idiom" });
  const all = bank.vocab.concat(bank.idioms);
  const topics = ["Semua"].concat([...new Set(all.map((v) => v.topic))]);
  let topic = params.topic || "Semua", q = "", status = "all";
  const search = el("input", { cls: "tsh-input", attr: { type: "search", placeholder: "Cari kata Inggris atau arti Indonesia…" } });
  const chips = el("div", { cls: "tsh-chips tsh-chips-sm" });
  const statusChips = el("div", { cls: "tsh-chips tsh-chips-sm" });
  const list = el("div", { cls: "tsh-vocab-list" });
  const countEl = el("div", { cls: "tsh-muted" });
  root.append(el("div", { cls: "tsh-card tsh-sticky" }, [search, chips, statusChips, el("div", { cls: "tsh-row tsh-row-between" }, [countEl, btn("Ulas topik ini", () => ctx.go("review", { deck: topic === "Semua" ? "all" : topic === "Idiom & Ungkapan Lisan" ? "idiom" : "topic:" + topic, mode: "en-id" }), "tsh-btn-small mod-cta", "cards")])]), list);
  const drawChips = () => {
    chips.replaceChildren(...topics.map((t) => el("button", { cls: "tsh-chip" + (t === topic ? " is-active" : ""), text: t, on: { click: () => { topic = t; drawChips(); draw(); } } })));
    statusChips.replaceChildren(...[["all", "Semua status"], ["new", "Baru"], ["learning", "Belajar"], ["young", "Muda"], ["mature", "Matang"]].map(([k, l]) => el("button", { cls: "tsh-chip" + (k === status ? " is-active" : ""), text: l, on: { click: () => { status = k; drawChips(); draw(); } } })));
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
          el("button", { cls: "tsh-play tsh-play-sm", on: { click: (e) => { e.preventDefault(); tts.speak(v.w); } } }, [iconEl("play", 12)]),
          el("span", { cls: "tsh-vocab-w", text: v.w }),
          el("span", { cls: "tsh-pos", text: v.pos }),
          el("span", { cls: "tsh-vocab-m", text: v.m }),
          el("span", { cls: "tsh-mat is-" + m, text: MAT_LABEL[m] }),
        ]),
        v.ex ? el("div", { cls: "tsh-example" }, [el("button", { cls: "tsh-play tsh-play-sm", on: { click: () => tts.speak(v.ex) } }, [iconEl("play", 12)]), el("span", { text: v.ex })]) : null,
        v.syn ? el("div", { cls: "tsh-syn" }, [el("b", { text: "Sinonim: " }), v.syn]) : null,
        el("div", { cls: "tsh-muted", text: v.topic + (store.data.cards[v.id] && store.data.cards[v.id].state ? " · jatuh tempo " + new Date(store.data.cards[v.id].due).toLocaleDateString("id-ID") : "") }),
      ]);
      list.append(det);
    });
    if (xs.length > limit) list.append(btn("Tampilkan lebih banyak", () => { limit += 120; draw(); }, "tsh-btn-wide"));
  };
  search.addEventListener("input", () => { q = search.value; limit = 80; draw(); });
  drawChips(); draw();
}

export function renderGrammar(ctx, params) {
  const { root, bank, store } = ctx;
  ctx.header("Pola Grammar", { sub: bank.grammar.length + " pola yang sering diuji di Structure & Written Expression" });
  const acc = store.accuracyBy((a) => (a.k === "structure" ? a.tp : null));
  for (const g of bank.grammar) {
    const n1 = (bank.types.structure || []).filter((x) => x.topic === g.id).length;
    const n2 = (bank.types.errorid || []).filter((x) => x.topic === g.id).length;
    const a = acc[g.id];
    const det = el("details", { cls: "tsh-card tsh-grammar", attr: params.open === g.id ? { open: "" } : {} }, [
      el("summary", {}, [el("span", { cls: "tsh-grammar-name", text: g.name }), el("span", { cls: "tsh-muted", text: (n1 + n2) + " soal" + (a ? " · akurasi " + pct(a.acc) : "") })]),
      el("p", { text: g.explain }),
      el("ul", {}, g.rules.map((r) => el("li", { text: r }))),
      el("div", { cls: "tsh-examples" }, g.examples.map(([w, r]) => el("div", { cls: "tsh-ex-pair" }, [el("div", { cls: "tsh-ex-wrong" }, [iconEl("x", 14), el("span", { text: w })]), el("div", { cls: "tsh-ex-right" }, [iconEl("check", 14), el("span", { text: r })])]))),
      el("div", { cls: "tsh-row" }, [
        n1 ? btn("Latih Sentence Completion (" + n1 + ")", () => startSet(ctx, "structure", { topic: g.id, n: 10, title: g.name }), "tsh-btn-small mod-cta") : null,
        n2 ? btn("Latih Cari Kesalahan (" + n2 + ")", () => startSet(ctx, "errorid", { topic: g.id, n: 10, title: g.name }), "tsh-btn-small") : null,
      ]),
    ]);
    if (a) det.querySelector("summary").append(progress(a.acc));
    root.append(det);
    if (params.open === g.id) setTimeout(() => det.scrollIntoView && det.scrollIntoView({ block: "start" }), 50);
  }
}

export function renderErrors(ctx) {
  const { root, bank, store } = ctx;
  const ids = Object.keys(store.data.errors).filter((id) => bank.get(id));
  ctx.header("Buku Kesalahan", { sub: ids.length + " soal · jawab benar 2× untuk menghapus dari daftar" });
  if (!ids.length) { root.append(el("div", { cls: "tsh-card tsh-done" }, [el("div", { cls: "tsh-done-icon" }, [iconEl("check", 40)]), el("div", { cls: "tsh-h2", text: "Tidak ada kesalahan yang perlu diulang" })])); return; }
  root.append(el("div", { cls: "tsh-row" }, [
    btn("Ulangi semua (maks 20)", () => startSet(ctx, null, { items: ids.sort((a, b) => store.data.errors[b].n - store.data.errors[a].n).slice(0, 20).map((id) => bank.get(id)), title: "Ulangi kesalahan" }), "mod-cta", "repeat"),
    btn("Ekspor ke catatan", () => ctx.plugin.exportErrors(), "", "save"),
  ]));
  const by = {};
  ids.forEach((id) => { const e = store.data.errors[id]; (by[e.k] = by[e.k] || []).push(id); });
  for (const [k, xs] of Object.entries(by)) {
    const box = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-row tsh-row-between" }, [el("div", { cls: "tsh-card-title" }, [iconEl(SKILLS[k] ? SKILLS[k].icon : "alert"), el("span", { text: (SKILLS[k] ? SKILLS[k].name : k) + " (" + xs.length + ")" })]), btn("Ulangi", () => startSet(ctx, null, { items: xs.slice(0, 15).map((id) => bank.get(id)), title: "Ulangi kesalahan " + (SKILLS[k] ? SKILLS[k].name : "") }), "tsh-btn-small")])]);
    xs.slice(0, 40).forEach((id) => {
      const it = bank.get(id); const e = store.data.errors[id];
      const q = (it.v1 ? it.v1 + " – ? – ?" : it.prompt || it.sentence || it.question || it.context || it.text || "").replace(/\[([A-D]):([^\]]+)\]/g, "$2").replace(/[«»]/g, "");
      box.append(el("div", { cls: "tsh-err-row" }, [el("span", { cls: "tsh-tag", text: TYPE_INFO[it.type].name.split("·")[0].trim() }), el("span", { cls: "tsh-err-q", text: q.length > 140 ? q.slice(0, 140) + "…" : q }), el("span", { cls: "tsh-muted", text: e.n + "× salah" })]));
    });
    root.append(box);
  }
}

export function renderBadges(ctx) {
  const { root, store } = ctx;
  const lv = store.level();
  const st = store.streak();
  ctx.header("Lencana & Progres", { sub: "Level " + lv.level + " · " + lv.xp + " XP · streak " + st.count + " hari" });
  const top = el("div", { cls: "tsh-grid tsh-grid-3" }, [
    el("div", { cls: "tsh-card tsh-stat" }, [el("div", { cls: "tsh-stat-label" }, [iconEl("star"), el("span", { text: "Level " + lv.level })]), el("div", { cls: "tsh-stat-value", text: lv.xp + " XP" }), progress(lv.cur / lv.need), el("div", { cls: "tsh-stat-meta", text: (lv.need - lv.cur) + " XP lagi ke level " + (lv.level + 1) })]),
    el("div", { cls: "tsh-card tsh-stat" }, [el("div", { cls: "tsh-stat-label" }, [iconEl("flame"), el("span", { text: "Streak" })]), el("div", { cls: "tsh-stat-value", text: st.count + " hari" }), el("div", { cls: "tsh-stat-meta", text: "Hari dihitung bila mencapai " + store.settings.dailyXp + " XP. 1 pembeku streak otomatis per minggu." })]),
    el("div", { cls: "tsh-card tsh-stat" }, [el("div", { cls: "tsh-stat-label" }, [iconEl("trophy"), el("span", { text: "Lencana" })]), el("div", { cls: "tsh-stat-value", text: Object.keys(store.data.badges).length + " / " + BADGES.length }), el("div", { cls: "tsh-stat-meta", text: Object.keys(store.data.claimed).length + " tantangan harian selesai" })]),
  ]);
  root.append(top);
  const grid = el("div", { cls: "tsh-badges" });
  for (const b of BADGES) {
    const got = store.data.badges[b.id];
    grid.append(el("div", { cls: "tsh-badge-card" + (got ? " is-got" : "") }, [
      el("div", { cls: "tsh-badge-icon" }, [iconEl(b.icon, 26)]),
      el("div", { cls: "tsh-badge-name", text: b.name }),
      el("div", { cls: "tsh-muted", text: b.desc }),
      got ? el("div", { cls: "tsh-badge-date", text: new Date(got).toLocaleDateString("id-ID") }) : null,
    ]));
  }
  root.append(el("div", { cls: "tsh-section-title", text: "Semua lencana" }), grid);
}

export function renderPlan(ctx) {
  const { root, store, plugin } = ctx;
  const s = store.settings;
  ctx.header("Rencana Belajar", { sub: "Atur target, tanggal tes, dan waktu harian" });
  const form = el("div", { cls: "tsh-card tsh-form" });
  const field = (label, input, hint) => form.append(el("label", { cls: "tsh-field" }, [el("span", { cls: "tsh-field-label", text: label }), input, hint ? el("span", { cls: "tsh-muted", text: hint }) : null]));
  const fmt = el("select", { cls: "tsh-input" }, [el("option", { attr: { value: "itp" }, text: "TOEFL ITP (310–677)" }), el("option", { attr: { value: "ibt" }, text: "TOEFL iBT 2026 (band 1–6)" }), el("option", { attr: { value: "ielts" }, text: "IELTS Academic (band 1–9)" })]);
  fmt.value = s.format;
  const tItp = el("input", { cls: "tsh-input", attr: { type: "number", min: "310", max: "677", step: "1" } }); tItp.value = s.targetItp;
  const tIbt = el("input", { cls: "tsh-input", attr: { type: "number", min: "1", max: "6", step: "0.5" } }); tIbt.value = s.targetIbt;
  const tIe = el("input", { cls: "tsh-input", attr: { type: "number", min: "1", max: "9", step: "0.5" } }); tIe.value = s.targetIelts || 6.5;
  const date = el("input", { cls: "tsh-input", attr: { type: "date" } }); date.value = s.testDate || "";
  const mins = el("input", { cls: "tsh-input", attr: { type: "number", min: "5", max: "300", step: "5" } }); mins.value = s.minutesPerDay;
  field("Format tes", fmt);
  field("Target skor ITP", tItp, "Umumnya beasiswa dalam negeri meminta 500–550.");
  field("Target band iBT", tIbt, "Band 4.0 ≈ B2, 5.0 ≈ C1.");
  field("Target band IELTS", tIe, "LPDP Magister LN 6.5 · Doktor LN 7.0 · LSHTM MSc Public Health 7.5.");
  field("Tanggal tes", date);
  field("Menit belajar per hari", mins);
  form.append(btn("Simpan rencana", () => {
    s.format = fmt.value; s.targetItp = Number(tItp.value) || 550; s.targetIbt = Number(tIbt.value) || 4.5; s.targetIelts = Number(tIe.value) || 6.5; s.testDate = date.value; s.minutesPerDay = Number(mins.value) || 30;
    const m = s.minutesPerDay;
    s.newPerDay = m >= 60 ? 30 : m >= 30 ? 20 : 10;
    s.dailyXp = Math.max(50, Math.round(m * 3.5 / 10) * 10);
    store.save(); ctx.notify("Rencana disimpan"); ctx.refresh();
  }, "mod-cta"));
  root.append(form);

  // Rekomendasi
  const m = s.minutesPerDay;
  const weak = plugin.weakestSkill();
  const days = s.testDate ? daysBetween(dayKey(), s.testDate) : null;
  const rec = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("calendar"), el("span", { text: "Rencana harian yang disarankan (" + m + " menit)" })])]);
  const cardMin = Math.round(m * 0.3), skillMin = Math.round(m * 0.5), audioMin = m - cardMin - skillMin;
  const ul = el("ol", {}, [
    el("li", { text: "Flashcard ±" + cardMin + " menit: semua kartu jatuh tempo + " + s.newPerDay + " kartu baru." }),
    el("li", { text: "Latihan skill ±" + skillMin + " menit: fokus " + SKILLS[weak.skill].name + " (skill terlemah), lalu bergantian dengan skill lain." }),
    el("li", { text: "Audio ±" + audioMin + " menit: dikte, shadowing, atau Listen and Repeat." }),
    el("li", { text: "Setiap akhir pekan: 1 mock test " + (s.format === "itp" ? "ITP Mini (atau Penuh 2 minggu sekali)" : s.format === "ielts" ? "IELTS Academic (atau per bagian bila waktu terbatas)" : "iBT") + "." }),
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

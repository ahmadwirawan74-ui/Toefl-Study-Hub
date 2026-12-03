import { el, svg, btn, iconEl, dayKey, daysBetween, pct } from "../util";
import { SKILLS } from "../bank";
import { autoInsights } from "./insights";
import { countUp } from "../fx";
import { dotMatrix } from "../dotmatrix";

const SKILL_ROUTE = { tense: () => ["tenses", {}], ielts: () => ["ielts", {}] };

export function renderHome(ctx) {
  const { root, store, plugin } = ctx;
  const s = store.settings;
  const fmt = s.format;

  const seg = el("div", { cls: "tsh-seg" }, [
    el("button", { cls: fmt === "itp" ? "is-active" : "", text: "ITP", on: { click: () => { s.format = "itp"; store.save(); ctx.refresh(); } } }),
    el("button", { cls: fmt === "ibt" ? "is-active" : "", text: "iBT 2026", on: { click: () => { s.format = "ibt"; store.save(); ctx.refresh(); } } }),
    el("button", { cls: fmt === "ielts" ? "is-active" : "", text: "IELTS", on: { click: () => { s.format = "ielts"; store.save(); ctx.refresh(); } } }),
  ]);
  ctx.header("TOEFL Study Hub", {
    noBack: true,
    sub: greeting(),
    right: [seg, el("button", { cls: "tsh-iconbtn", title: "Wawasan", on: { click: () => ctx.go("insights") } }, [iconEl("chart", 18)]), el("button", { cls: "tsh-iconbtn", title: "Pengaturan", on: { click: () => plugin.openSettings() } }, [iconEl("gear", 18)])],
  });

  // ===== Hero =====
  const hl = store.headline();
  const lv = store.level();
  const st = store.streak();
  const dayXp = store.day().xp || 0;
  const due = plugin.cardCounts();
  const weak = plugin.weakestSkill();
  const val = hl.val;
  const target = hl.target;
  const frac = val ? (val - hl.range[0]) / (target - hl.range[0]) : 0;
  const scoreNum = el("div", { cls: "tsh-hero-score-num", text: "—" });
  const hero = el("div", { cls: "tsh-hero tsh-hero-home" }, [
    el("div", { cls: "tsh-hero-text" }, [
      el("div", { cls: "tsh-hero-kicker", text: "LEVEL " + lv.level + " · " + lv.xp + " XP" }),
      el("div", { cls: "tsh-hero-title", text: heroLine(st, dayXp, s.dailyXp) }),
      el("div", { cls: "tsh-hero-xp" }, [el("div", { cls: "tsh-hero-xp-bar", style: { width: Math.min(100, (lv.cur / lv.need) * 100) + "%" } })]),
      el("div", { cls: "tsh-hero-sub", text: lv.cur + " / " + lv.need + " XP menuju level " + (lv.level + 1) }),
      el("div", { cls: "tsh-hero-chips" }, [
        heroChip("flame", st.count + " hari streak", st.todayMet ? "is-lit" : ""),
        heroChip("target", dayXp + "/" + s.dailyXp + " XP hari ini", dayXp >= s.dailyXp ? "is-lit" : ""),
        heroChip("cards", due.due + " kartu jatuh tempo", due.due ? "" : "is-lit"),
      ]),
      el("div", { cls: "tsh-hero-actions" }, [
        btn(due.due + due.newAvail > 0 ? "Lanjutkan belajar" : "Latihan " + SKILLS[weak.skill].name, () => (due.due + due.newAvail > 0 ? ctx.go("review", { deck: "all", mode: plugin.lastMode || "en-id" }) : plugin.quickPractice(weak.skill, ctx)), "tsh-btn-hero", "play"),
        btn("Arena Game", () => ctx.go("arena"), "tsh-btn-glass", "bolt"),
        fmt === "ielts" ? btn("IELTS", () => ctx.go("ielts"), "tsh-btn-glass", "target") : btn("Tense", () => ctx.go("tenses"), "tsh-btn-glass", "clock"),
        btn("Beasiswa", () => ctx.go("scholarships", {}), "tsh-btn-glass", "cap"),
      ]),
    ]),
    el("button", { cls: "tsh-hero-score", title: "Buka Wawasan", on: { click: () => ctx.go("insights") } }, [
      ringBig(Math.max(0, Math.min(1, frac)), scoreNum),
      el("div", { cls: "tsh-hero-score-label", text: hl.label + (val && !hl.ready ? " (sementara)" : "") }),
      el("div", { cls: "tsh-hero-score-sub", text: val ? "target " + hl.show(target) : "kerjakan ≥10 soal/bagian" }),
    ]),
  ]);
  root.append(hero);
  const medpro = (s.ui || "medpro") === "medpro";
  if (medpro) {
    hero.classList.add("tsh-hero-device");
    scoreNum.replaceChildren(dotMatrix(val ? hl.show(val) : "--", { pitch: 5 }));
    scoreNum.classList.add("tsh-hero-dm");
  } else if (val) countUp(scoreNum, val, 900, hl.show);

  // ===== Statistik cepat =====
  const stats = el("div", { cls: "tsh-grid tsh-grid-4" });
  stats.append(countdownCard(ctx));
  stats.append(statCard("cards", "Kosakata dikuasai", String(store.countMaturity().mature), "kartu matang · " + (store.countMaturity().young) + " muda", "", () => ctx.go("vocab")));
  const tacc = store.skillAccuracy("tense");
  stats.append(statCard("clock", "Tense", tacc.acc == null ? "—" : pct(tacc.acc), tacc.acc == null ? "Mulai peta 16 tense" : tacc.n + " soal terakhir", "", () => ctx.go("tenses")));
  stats.append(statCard("trophy", "Lencana", Object.keys(store.data.badges).length + "", "terbuka · lihat semua", "", () => ctx.go("badges")));
  root.append(stats);

  // ===== Rak materi (MedPro) =====
  if (medpro) root.append(bookshelf(ctx));

  // ===== Wawasan =====
  const ins = autoInsights(ctx);
  if (ins.length) {
    const box = el("div", { cls: "tsh-card tsh-insight" }, [el("div", { cls: "tsh-card-title" }, [iconEl("bolt"), el("span", { text: "Wawasan hari ini" })])]);
    ins.slice(0, 3).forEach((t) => box.append(el("div", { cls: "tsh-insight-line" }, [el("span", { text: t.text }), t.action ? btn(t.action.label, t.action.run, "tsh-btn-small") : null])));
    root.append(box);
  }

  // ===== Hari ini =====
  const todayCard = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("calendar"), el("span", { text: "Misi hari ini" })])]);
  root.append(todayCard);
  todayCard.append(todoRow("cards", "Flashcard", due.due + " jatuh tempo · " + due.newAvail + " kartu baru tersedia", due.due + due.newAvail > 0 ? btn("Mulai ulasan", () => ctx.go("review", { deck: "all", mode: plugin.lastMode || "en-id" }), "mod-cta") : el("span", { cls: "tsh-done-tag", text: "Selesai ✓" })));
  todayCard.append(todoRow(SKILLS[weak.skill].icon, "Skill terlemah: " + SKILLS[weak.skill].name, weak.acc == null ? "Belum ada data — mulai dari sini" : "Akurasi " + pct(weak.acc) + " dari " + weak.n + " soal terakhir", btn("Latihan 10 soal", () => plugin.quickPractice(weak.skill, ctx), "")));
  const ch = store.challenge();
  const chRow = todoRow("bolt", "Tantangan: " + ch.ch.text, ch.cur + " / " + ch.ch.target + (ch.claimed ? " · +50 XP diklaim" : ""), ch.done && !ch.claimed ? btn("Klaim +50 XP", () => { store.claimChallenge(); ctx.afterActivity(); ctx.refresh(); }, "mod-cta") : ch.claimed ? el("span", { cls: "tsh-done-tag", text: "Selesai ✓" }) : null);
  chRow.append(progress(ch.cur / ch.ch.target));
  todayCard.append(chRow);

  // ===== Skill =====
  root.append(el("div", { cls: "tsh-section-title", text: "Latihan per skill" }));
  const grid = el("div", { cls: "tsh-grid tsh-grid-8" });
  root.append(grid);
  const skillList = fmt === "itp" ? ["listening", "structure", "reading", "vocab", "tense", "writing", "speaking", "ielts"] : fmt === "ielts" ? ["ielts", "listening", "reading", "writing", "speaking", "vocab", "structure", "tense"] : ["reading", "listening", "writing", "speaking", "vocab", "tense", "structure", "ielts"];
  for (const sk of skillList) {
    if (sk === "ielts") {
      const ie = store.estimates().ielts;
      const b = ie.overall || ie.partial;
      grid.append(el("button", { cls: "tsh-tile tsh-skill-tile tsh-sk-ielts", on: { click: () => ctx.go("ielts") } }, [
        el("div", { cls: "tsh-skill-top" }, [el("div", { cls: "tsh-tile-icon" }, [iconEl("globe", 22)]), el("div", { cls: "tsh-band-badge", text: b ? b.toFixed(1) : "–" })]),
        el("div", { cls: "tsh-tile-name", text: "IELTS" }),
        el("div", { cls: "tsh-tile-meta", text: b ? "band perkiraan" : "4 bagian + simulasi" }),
      ]));
      continue;
    }
    const a = store.skillAccuracy(sk);
    const go = SKILL_ROUTE[sk] ? () => ctx.go(...SKILL_ROUTE[sk]()) : () => ctx.go("practice", { skill: sk });
    grid.append(el("button", { cls: "tsh-tile tsh-skill-tile tsh-sk-" + sk, on: { click: go } }, [
      el("div", { cls: "tsh-skill-top" }, [el("div", { cls: "tsh-tile-icon" }, [iconEl(SKILLS[sk].icon, 22)]), miniRing(a.acc)]),
      el("div", { cls: "tsh-tile-name", text: SKILLS[sk].name }),
      el("div", { cls: "tsh-tile-meta", text: a.acc == null ? "Belum mulai" : a.n + " soal terakhir" }),
    ]));
  }

  // ===== Alat =====
  root.append(el("div", { cls: "tsh-section-title", text: "Alat belajar" }));
  const tools = el("div", { cls: "tsh-grid tsh-grid-4" });
  root.append(tools);
  const errN = Object.keys(store.data.errors).length;
  const tool = (icon, name, meta, fn, cls) => tools.append(el("button", { cls: "tsh-tile tsh-tile-row " + (cls || ""), on: { click: fn } }, [el("div", { cls: "tsh-tile-icon" }, [iconEl(icon, 20)]), el("div", {}, [el("div", { cls: "tsh-tile-name", text: name }), el("div", { cls: "tsh-tile-meta", text: meta })])]));
  tool("bolt", "Arena Game", "6 game kosakata & tense", () => ctx.go("arena"), "is-feature");
  tool("clock", "Mock Test", fmt === "itp" ? "ITP penuh / mini" : fmt === "ielts" ? "Simulasi IELTS Academic" : "Simulasi iBT 2026", () => ctx.go("mockMenu"));
  tool("cap", "Beasiswa & Syarat", "LPDP, Fulbright, AAS, Chevening…", () => ctx.go("scholarships", {}), "is-feature");
  tool("map", "Tempat Tes & Bimbel", "IIEF, IDP, British Council, Pare…", () => ctx.go("bimbel"));
  tool("cards", "Dek Flashcard", ctx.bank.vocab.length + " kata · " + ctx.bank.idioms.length + " idiom", () => ctx.go("decks"));
  tool("book", "Kamus Kosakata", "Cari, dengar, tandai", () => ctx.go("vocab"));
  tool("repeat", "Konjugator", "16 tense untuk kata kerja apa pun", () => ctx.go("conjugator", {}));
  tool("puzzle", "Pola Grammar", ctx.bank.grammar.length + " pola + latihan", () => ctx.go("grammar"));
  tool("alert", "Buku Kesalahan", errN + " soal perlu diulang", () => ctx.go("errors"));
  tool("calendar", "Rencana Belajar", s.testDate ? "Tes " + s.testDate : "Atur target & tanggal", () => ctx.go("plan"));

  // ===== Kata hari ini =====
  const w = plugin.wordOfDay();
  if (w) {
    root.append(el("div", { cls: "tsh-card tsh-wotd" }, [
      el("div", { cls: "tsh-card-title" }, [iconEl("star"), el("span", { text: "Kata hari ini" })]),
      el("div", { cls: "tsh-wotd-row" }, [
        el("button", { cls: "tsh-play", title: "Dengarkan", on: { click: () => ctx.tts.speak(w.w) } }, [iconEl("play", 18)]),
        el("div", {}, [el("span", { cls: "tsh-wotd-word", text: w.w }), el("span", { cls: "tsh-pos", text: " " + w.pos }), el("div", { text: w.m })]),
      ]),
      w.ex ? el("div", { cls: "tsh-example" }, [el("button", { cls: "tsh-play tsh-play-sm", on: { click: () => ctx.tts.speak(w.ex) } }, [iconEl("play", 12)]), el("span", { text: w.ex })]) : null,
    ]));
  }
}

function heroLine(st, xp, goal) {
  if (xp >= goal) return "Target hari ini tercapai. Mantap!";
  if (st.count >= 3) return "Jaga streak " + st.count + " harimu!";
  if (xp > 0) return "Lanjutkan, " + (goal - xp) + " XP lagi hari ini.";
  return "Siap belajar hari ini?";
}

function heroChip(icon, text, cls) { return el("span", { cls: "tsh-hero-chip " + (cls || "") }, [iconEl(icon, 14), el("span", { text })]); }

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
  s.append(svg("text", { x: 18, y: 22, "text-anchor": "middle", class: "tsh-mr-text" }, [acc == null ? "–" : String(Math.round(acc * 100))]));
  return s;
}

function greeting() {
  const h = new Date().getHours();
  const g = h < 11 ? "Selamat pagi" : h < 15 ? "Selamat siang" : h < 19 ? "Selamat sore" : "Selamat malam";
  return g + " — " + new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" });
}

function countdownCard(ctx) {
  const s = ctx.store.settings;
  if (!s.testDate) return statCard("calendar", "Tanggal tes", "Belum diatur", "Atur target & tanggal tes", "", () => ctx.go("plan"));
  const d = daysBetween(dayKey(), s.testDate);
  return statCard("calendar", "Menuju tes", d >= 0 ? d + " hari" : "Selesai", s.testDate + " · " + s.minutesPerDay + " mnt/hari", d <= 14 && d >= 0 ? "is-warn" : "", () => ctx.go("plan"));
}

function statCard(icon, label, value, meta, cls, onClick) {
  return el("button", { cls: "tsh-card tsh-stat " + (cls || ""), on: { click: onClick } }, [
    el("div", { cls: "tsh-stat-label" }, [iconEl(icon), el("span", { text: label })]),
    el("div", { cls: "tsh-stat-value", text: value }),
    el("div", { cls: "tsh-stat-meta", text: meta }),
  ]);
}

function todoRow(icon, title, meta, action) {
  return el("div", { cls: "tsh-todo" }, [
    el("div", { cls: "tsh-todo-icon" }, [iconEl(icon, 18)]),
    el("div", { cls: "tsh-todo-body" }, [el("div", { cls: "tsh-todo-title", text: title }), el("div", { cls: "tsh-todo-meta", text: meta })]),
    action ? el("div", { cls: "tsh-todo-action" }, [action]) : null,
  ]);
}

export function progress(frac, cls) {
  const f = Math.max(0, Math.min(1, frac || 0));
  return el("div", { cls: "tsh-progress " + (cls || "") }, [el("div", { cls: "tsh-progress-bar", style: { width: (f * 100).toFixed(1) + "%" } })]);
}

// Rak buku 3D bergaya MedPro: setiap modul jadi punggung buku.
const BOOKS = [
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
  ["Irregular", "V1-V2-V3", "#4a4e69", () => ["irregularTable", {}]],
];
function bookshelf(ctx) {
  const shelf = el("div", { cls: "tsh-shelf" }, [el("div", { cls: "tsh-shelf-title" }, [iconEl("shelf", 16), el("span", { text: "Rak materi" })])]);
  const row = el("div", { cls: "tsh-shelf-row" });
  BOOKS.forEach(([name, meta, color, route], i) => {
    const h = 128 + ((i * 37) % 5) * 8;
    const b = el("button", { cls: "tsh-book", title: name + " · " + meta, style: { height: h + "px" }, on: { click: () => ctx.go(...route()) } }, [
      el("span", { cls: "tsh-book-band" }),
      el("span", { cls: "tsh-book-title", text: name }),
      el("span", { cls: "tsh-book-meta", text: meta }),
    ]);
    b.style.setProperty("--book", color);
    row.append(b);
  });
  shelf.append(row, el("div", { cls: "tsh-shelf-board" }));
  return shelf;
}

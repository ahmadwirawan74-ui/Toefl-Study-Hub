import { el, svg, btn, iconEl, dayKey, addDays, daysBetween, pct, mean, parseDay } from "../util";
import { SKILLS, TYPE_INFO, QTYPE_LABEL } from "../bank";
import { progress } from "./home";
import { startSet } from "./practice";

const TARGET_SEC = { structure: 37, errorid: 37, reading: 66, academic: 60, daily: 50, itpA: 40, lcr: 25, bas: 40 };

export function autoInsights(ctx) {
  const { store, bank, plugin } = ctx;
  const out = [];
  const fmt = store.settings.format;
  const est = store.estimates();
  // 1) Selisih target
  if (fmt === "itp" && est.itp.total) {
    const gap = store.settings.targetItp - est.itp.total;
    out.push({ text: gap > 0 ? "Butuh +" + gap + " poin lagi untuk target ITP " + store.settings.targetItp + "." : "Estimasi ITP-mu sudah melewati target " + store.settings.targetItp + ". Pertahankan!" });
  } else if (fmt === "ielts" && est.ielts.overall) {
    const tg = store.settings.targetIelts || 6.5, gap = tg - est.ielts.overall;
    out.push({ text: gap > 0 ? "Butuh +" + gap.toFixed(1) + " band untuk target IELTS " + tg.toFixed(1) + "." : "Estimasi IELTS sudah mencapai target " + tg.toFixed(1) + ". Cek kelayakan beasiswa!", action: gap > 0 ? { label: "Latihan IELTS", run: () => ctx.go("ielts") } : { label: "Lihat beasiswa", run: () => ctx.go("scholarships", {}) } });
  } else if (fmt === "ibt" && est.ibt.total) {
    const gap = store.settings.targetIbt - est.ibt.total;
    out.push({ text: gap > 0 ? "Butuh +" + gap.toFixed(1) + " band untuk target iBT " + store.settings.targetIbt.toFixed(1) + "." : "Estimasi band sudah mencapai target. Kerja bagus!" });
  }
  // 2) Tipe soal terlemah
  const byType = store.accuracyBy((a) => (a.k === "reading" && QTYPE_LABEL[a.tp] ? "rq:" + a.tp : a.y));
  const weak = Object.entries(byType).filter(([, v]) => v.n >= 5).sort((a, b) => a[1].acc - b[1].acc)[0];
  if (weak && weak[1].acc < 0.75) {
    const [k, v] = weak;
    if (k.startsWith("rq:")) out.push({ text: "Soal Reading tipe " + QTYPE_LABEL[k.slice(3)] + " paling lemah (" + pct(v.acc) + ").", action: { label: "Latih Reading", run: () => startSet(ctx, fmt === "itp" ? "reading" : "academic") } });
    else if (TYPE_INFO[k]) out.push({ text: TYPE_INFO[k].name + " paling lemah: akurasi " + pct(v.acc) + " dari " + v.n + " soal.", action: { label: "Latih sekarang", run: () => startSet(ctx, k) } });
  }
  // 3) Pola grammar yang sering salah
  const gram = store.accuracyBy((a) => (a.k === "structure" ? a.tp : null));
  const gw = Object.entries(gram).filter(([, v]) => v.n >= 3 && v.acc < 0.6).sort((a, b) => a[1].acc - b[1].acc)[0];
  if (gw) {
    const g = bank.grammar.find((x) => x.id === gw[0]);
    if (g) out.push({ text: "Pola " + g.name + " sering salah (" + pct(gw[1].acc) + ").", action: { label: "Pelajari pola", run: () => ctx.go("grammar", { open: g.id }) } });
  }
  // 4) Kartu
  const cc = plugin.cardCounts();
  if (cc.due >= 30) out.push({ text: cc.due + " kartu menumpuk. Selesaikan ulasan dulu sebelum menambah kartu baru.", action: { label: "Ulas", run: () => ctx.go("review", { deck: "all", mode: "en-id" }) } });
  const ret = store.retention30();
  if (ret != null && ret < 0.8) out.push({ text: "Retensi kartu 30 hari terakhir " + pct(ret) + ". Coba kurangi kartu baru per hari." });
  // 5) Kecepatan
  for (const [t, target] of Object.entries(TARGET_SEC)) {
    const v = byType[t];
    if (v && v.n >= 8 && v.avgMs / 1000 > target * 1.2) { out.push({ text: TYPE_INFO[t].name + ": rata-rata " + Math.round(v.avgMs / 1000) + " detik/soal, batas aman " + target + " detik." }); break; }
  }
  if (!store.data.attempts.length && !store.data.reviews.length) out.push({ text: "Selamat datang! Mulai dengan 1 sesi flashcard dan 10 soal latihan agar estimasi skor bisa dihitung.", action: { label: "Mulai flashcard", run: () => ctx.go("review", { deck: "all", mode: "en-id" }) } });
  return out;
}

export function renderInsights(ctx) {
  const { root, store, plugin } = ctx;
  ctx.header("Wawasan & Nilai", { sub: "Semua dihitung dari riwayat latihanmu di perangkat ini" });
  const est = store.estimates();

  // Estimasi
  const g = el("div", { cls: "tsh-grid tsh-grid-2" });
  root.append(g);
  const itp = est.itp;
  g.append(el("div", { cls: "tsh-card" }, [
    el("div", { cls: "tsh-card-title" }, [iconEl("target"), el("span", { text: "Estimasi TOEFL ITP" })]),
    el("div", { cls: "tsh-big", text: itp.total ? String(itp.total) : itp.partial ? itp.partial + "*" : "—" }),
    el("div", { cls: "tsh-muted", text: itp.total ? "CEFR " + itp.cefr + " · target " + store.settings.targetItp : "*sementara — butuh ≥10 soal di tiap bagian" }),
    sectionRow("Listening", itp.L.scaled, itp.L.n, 31, 68),
    sectionRow("Structure", itp.S.scaled, itp.S.n, 31, 68),
    sectionRow("Reading", itp.R.scaled, itp.R.n, 31, 67),
  ]));
  const ibt = est.ibt;
  g.append(el("div", { cls: "tsh-card" }, [
    el("div", { cls: "tsh-card-title" }, [iconEl("target"), el("span", { text: "Estimasi TOEFL iBT 2026 (band 1–6)" })]),
    el("div", { cls: "tsh-big", text: ibt.total ? ibt.total.toFixed(1) : ibt.partial ? ibt.partial.toFixed(1) + "*" : "—" }),
    el("div", { cls: "tsh-muted", text: ibt.total ? "CEFR " + ibt.cefr + " · target " + store.settings.targetIbt.toFixed(1) : "*sementara — butuh data di 4 skill" }),
    ...["reading", "listening", "writing", "speaking"].map((k) => sectionRow(SKILLS[k].name, ibt[k].band, ibt[k].n, 1, 6, true)),
  ]));

  const ie = est.ielts;
  root.append(el("div", { cls: "tsh-card" }, [
    el("div", { cls: "tsh-card-title" }, [iconEl("globe"), el("span", { text: "Estimasi IELTS Academic (band 1–9)" })]),
    el("div", { cls: "tsh-big", text: ie.overall ? ie.overall.toFixed(1) : ie.partial ? ie.partial.toFixed(1) + "*" : "—" }),
    el("div", { cls: "tsh-muted", text: ie.overall ? "CEFR " + ie.cefr + " · target " + (store.settings.targetIelts || 6.5).toFixed(1) : "*sementara — butuh data di 4 bagian IELTS" }),
    ...["listening", "reading", "writing", "speaking"].map((k) => sectionRow(SKILLS[k].name, ie[k].band, ie[k].n, 1, 9, true)),
    el("div", { cls: "tsh-row" }, [btn("Buka modul IELTS", () => ctx.go("ielts"), "tsh-btn-small"), btn("Cek kelayakan beasiswa", () => ctx.go("scholarships", {}), "tsh-btn-small")]),
  ]));

  // Wawasan otomatis
  const ins = autoInsights(ctx);
  if (ins.length) {
    const box = el("div", { cls: "tsh-card tsh-insight" }, [el("div", { cls: "tsh-card-title" }, [iconEl("bolt"), el("span", { text: "Wawasan otomatis" })])]);
    ins.forEach((t) => box.append(el("div", { cls: "tsh-insight-line" }, [el("span", { text: t.text }), t.action ? btn(t.action.label, t.action.run, "tsh-btn-small") : null])));
    root.append(box);
  }

  // Tren
  const fmt = store.settings.format;
  const trend = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("chart"), el("span", { text: "Tren estimasi " + ({ itp: "ITP", ibt: "iBT", ielts: "IELTS" }[fmt] || "ITP") + " (90 hari)" })])]);
  const range = fmt === "itp" ? [310, 677] : fmt === "ielts" ? [1, 9] : [1, 6];
  const tgt = fmt === "itp" ? store.settings.targetItp : fmt === "ielts" ? store.settings.targetIelts || 6.5 : store.settings.targetIbt;
  const pts = [];
  const today = dayKey();
  for (let i = 89; i >= 0; i--) { const k = addDays(today, -i); const sn = store.data.snaps[k]; if (sn && sn[fmt]) pts.push({ k, v: sn[fmt] }); }
  if (pts.length >= 2) {
    trend.append(lineChart(pts, range, tgt));
    const proj = projection(pts, tgt);
    trend.append(el("div", { cls: "tsh-muted", text: proj }));
  } else trend.append(el("div", { cls: "tsh-muted", text: "Grafik muncul setelah ada data estimasi minimal 2 hari." }));
  root.append(trend);

  // Akurasi per skill & tipe soal
  const accCard = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("list"), el("span", { text: "Akurasi per tipe soal" })])]);
  const byType = store.accuracyBy((a) => a.y);
  const rows = Object.entries(byType).filter(([k]) => TYPE_INFO[k]).sort((a, b) => a[1].acc - b[1].acc);
  if (!rows.length) accCard.append(el("div", { cls: "tsh-muted", text: "Belum ada data." }));
  rows.forEach(([k, v]) => accCard.append(barRow(TYPE_INFO[k].name, v.acc, v.n + " soal · " + Math.round(v.avgMs / 1000) + " dtk")));
  const rq = store.accuracyBy((a) => (a.k === "reading" && QTYPE_LABEL[a.tp] ? a.tp : null));
  if (Object.keys(rq).length) {
    accCard.append(el("div", { cls: "tsh-subtitle", text: "Reading per jenis pertanyaan" }));
    Object.entries(rq).sort((a, b) => a[1].acc - b[1].acc).forEach(([k, v]) => accCard.append(barRow(QTYPE_LABEL[k], v.acc, v.n + " soal")));
  }
  root.append(accCard);

  // Heatmap
  const hm = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("calendar"), el("span", { text: "Aktivitas belajar (26 minggu)" })])]);
  hm.append(heatmap(store));
  const st = store.streak();
  const activeDays = Object.values(store.data.daily).filter((d) => d.xp > 0).length;
  hm.append(el("div", { cls: "tsh-muted", text: "Streak " + st.count + " hari · " + activeDays + " hari aktif · total " + store.data.xp + " XP" + (st.freezesUsed ? " · " + st.freezesUsed + " pembeku streak terpakai" : "") }));
  root.append(hm);

  // Kesehatan kosakata
  const ids = plugin.deckCards("all").map((c) => c.id);
  const mat = store.countMaturity(ids);
  const vc = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("cards"), el("span", { text: "Kesehatan kosakata" })])]);
  const total = ids.length || 1;
  const stack = el("div", { cls: "tsh-stack" });
  [["mature", "Matang"], ["young", "Muda"], ["learning", "Belajar"], ["new", "Baru"]].forEach(([k, label]) => stack.append(el("div", { cls: "tsh-stack-seg is-" + k, style: { width: (mat[k] / total) * 100 + "%" }, title: label + ": " + mat[k] })));
  vc.append(stack);
  vc.append(el("div", { cls: "tsh-legend" }, [["mature", "Matang"], ["young", "Muda"], ["learning", "Belajar"], ["new", "Baru"]].map(([k, l]) => el("span", {}, [el("i", { cls: "is-" + k }), l + " " + mat[k]]))));
  const ret = store.retention30();
  vc.append(el("div", { cls: "tsh-muted", text: "Retensi 30 hari: " + (ret == null ? "—" : pct(ret)) + " · ulasan total " + store.data.reviews.length }));
  const leeches = Object.entries(store.data.cards).filter(([, c]) => c.lapses >= 4).sort((a, b) => b[1].lapses - a[1].lapses).slice(0, 12);
  if (leeches.length) {
    vc.append(el("div", { cls: "tsh-subtitle", text: "Kata paling sering lupa" }));
    vc.append(el("div", { cls: "tsh-chips" }, leeches.map(([id, c]) => { const card = plugin.cardById(id); return el("span", { cls: "tsh-chip", text: (card ? card.w || card.front.slice(0, 30) : id) + " ×" + c.lapses }); })));
  }
  root.append(vc);

  // Kesalahan berulang
  const errs = Object.values(store.data.errors);
  const byTopic = {};
  errs.forEach((e) => { if (e.tp) byTopic[e.tp] = (byTopic[e.tp] || 0) + e.n; });
  const top = Object.entries(byTopic).sort((a, b) => b[1] - a[1]).slice(0, 8);
  if (top.length) {
    const ec = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("alert"), el("span", { text: "Kesalahan berulang" })])]);
    const max = top[0][1];
    top.forEach(([k, n]) => { const g = ctx.bank.grammar.find((x) => x.id === k); ec.append(barRow(g ? g.name : QTYPE_LABEL[k] || (TYPE_INFO[k] ? TYPE_INFO[k].name : k), n / max, n + "× salah", true)); });
    ec.append(btn("Buka buku kesalahan", () => ctx.go("errors"), "tsh-btn-small"));
    root.append(ec);
  }
}

function sectionRow(name, val, n, lo, hi, band) {
  return el("div", { cls: "tsh-bar-row" }, [
    el("span", { cls: "tsh-bar-label", text: name }),
    progress(val ? (val - lo) / (hi - lo) : 0),
    el("span", { cls: "tsh-bar-val", text: val ? (band ? val.toFixed(1) : String(val)) + " · " + n + " soal" : n + " soal" }),
  ]);
}

function barRow(label, frac, meta, warn) {
  return el("div", { cls: "tsh-bar-row" }, [el("span", { cls: "tsh-bar-label", text: label }), progress(frac, warn ? "is-warn" : frac < 0.6 ? "is-bad" : frac < 0.8 ? "is-mid" : "is-good"), el("span", { cls: "tsh-bar-val", text: (warn ? "" : pct(frac) + " · ") + meta })]);
}

function lineChart(pts, range, target) {
  const W = 900, H = 240, P = 40;
  const vals = pts.map((p) => p.v).concat([target]);
  let lo = Math.min(...vals), hi = Math.max(...vals);
  const pad = (hi - lo) * 0.15 || (range[1] - range[0]) * 0.05;
  lo = Math.max(range[0], lo - pad); hi = Math.min(range[1], hi + pad);
  const d0 = parseDay(pts[0].k), d1 = parseDay(pts[pts.length - 1].k);
  const span = Math.max(1, (d1 - d0) / 86400000);
  const X = (k) => P + ((parseDay(k) - d0) / 86400000 / span) * (W - P * 2);
  const Y = (v) => H - P + 10 - ((v - lo) / (hi - lo || 1)) * (H - P * 1.6);
  const s = svg("svg", { viewBox: "0 0 " + W + " " + H, class: "tsh-chart", role: "img", "aria-label": "Tren estimasi skor" });
  for (let i = 0; i <= 4; i++) {
    const v = lo + ((hi - lo) * i) / 4;
    s.append(svg("line", { x1: P, x2: W - P, y1: Y(v), y2: Y(v), class: "tsh-grid-line" }));
    s.append(svg("text", { x: P - 6, y: Y(v) + 4, "text-anchor": "end", class: "tsh-axis" }, [range[1] > 10 ? String(Math.round(v)) : v.toFixed(1)]));
  }
  if (target >= lo && target <= hi) {
    s.append(svg("line", { x1: P, x2: W - P, y1: Y(target), y2: Y(target), class: "tsh-target-line" }));
    s.append(svg("text", { x: W - P, y: Y(target) - 6, "text-anchor": "end", class: "tsh-axis tsh-target-text" }, ["target " + target]));
  }
  const d = pts.map((p, i) => (i ? "L" : "M") + X(p.k).toFixed(1) + " " + Y(p.v).toFixed(1)).join(" ");
  s.append(svg("path", { d, class: "tsh-line" }));
  pts.forEach((p, i) => { if (i === pts.length - 1 || pts.length < 25) { const c = svg("circle", { cx: X(p.k), cy: Y(p.v), r: i === pts.length - 1 ? 4.5 : 3, class: "tsh-dot" }); c.append(svg("title", {}, [p.k + ": " + p.v])); s.append(c); } });
  s.append(svg("text", { x: P, y: H - 6, class: "tsh-axis" }, [fmtShort(pts[0].k)]));
  s.append(svg("text", { x: W - P, y: H - 6, "text-anchor": "end", class: "tsh-axis" }, [fmtShort(pts[pts.length - 1].k)]));
  return s;
}

function fmtShort(k) { return parseDay(k).toLocaleDateString("id-ID", { day: "numeric", month: "short" }); }

function projection(pts, target) {
  const recent = pts.slice(-30);
  if (recent.length < 3) return "Proyeksi muncul setelah ada data minimal 3 hari.";
  const x0 = parseDay(recent[0].k);
  const xs = recent.map((p) => (parseDay(p.k) - x0) / 86400000), ys = recent.map((p) => p.v);
  const mx = mean(xs), my = mean(ys);
  let num = 0, den = 0;
  xs.forEach((x, i) => { num += (x - mx) * (ys[i] - my); den += (x - mx) * (x - mx); });
  const slope = den ? num / den : 0;
  const last = ys[ys.length - 1];
  if (last >= target) return "Estimasi saat ini sudah memenuhi target.";
  if (slope <= 0.0001) return "Tren 30 hari terakhir datar. Tambah porsi latihan pada skill terlemah.";
  const days = Math.ceil((target - last) / slope);
  const date = addDays(dayKey(), days);
  return "Dengan laju sekarang (+" + (slope * 7).toFixed(target > 10 ? 1 : 2) + "/minggu), target diperkirakan tercapai sekitar " + fmtShort(date) + " " + parseDay(date).getFullYear() + " (" + days + " hari lagi).";
}

function heatmap(store) {
  const weeks = 26, cell = 12, gap = 3;
  const W = weeks * (cell + gap) + 30, H = 7 * (cell + gap) + 20;
  const s = svg("svg", { viewBox: "0 0 " + W + " " + H, class: "tsh-heatmap", role: "img", "aria-label": "Heatmap aktivitas" });
  const today = dayKey();
  const dow = (parseDay(today).getDay() + 6) % 7;
  const start = addDays(today, -(weeks - 1) * 7 - dow);
  const goal = store.settings.dailyXp || 100;
  ["Sen", "Rab", "Jum"].forEach((t, i) => s.append(svg("text", { x: 0, y: 20 + (i * 2) * (cell + gap) + cell - 2, class: "tsh-axis" }, [t])));
  for (let w = 0; w < weeks; w++) {
    for (let d = 0; d < 7; d++) {
      const k = addDays(start, w * 7 + d);
      if (daysBetween(k, today) < 0) continue;
      const xp = (store.data.daily[k] && store.data.daily[k].xp) || 0;
      const lvl = xp <= 0 ? 0 : xp < goal * 0.5 ? 1 : xp < goal ? 2 : xp < goal * 2 ? 3 : 4;
      const r = svg("rect", { x: 30 + w * (cell + gap), y: 14 + d * (cell + gap), width: cell, height: cell, rx: 2, class: "tsh-hm l" + lvl });
      r.append(svg("title", {}, [k + ": " + xp + " XP"]));
      s.append(r);
    }
  }
  return s;
}

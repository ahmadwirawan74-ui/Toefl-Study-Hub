import { el, btn, iconEl, mean, fmtClock } from "../util";
import { itpSection, itpTotal, itpCefr, bandFromAccuracy, roundHalf, bandCefr, ieltsBandLR, ieltsBandWS, ieltsOverall, ieltsCefr } from "../scoring";
import { renderRunner, ring } from "./runner";

const KINDS = {
  "itp-mini": { name: "ITP Mini", desc: "±44 menit · 3 bagian · ±45 soal", fmt: "itp" },
  "itp-full": { name: "ITP Penuh", desc: "115 menit · 140 soal · urutan & waktu seperti tes asli", fmt: "itp" },
  "ibt": { name: "iBT 2026 Simulasi", desc: "±65 menit · Reading, Listening, Writing, Speaking", fmt: "ibt" },
  "ielts": { name: "IELTS Academic Simulasi", desc: "±2 jam 45 menit · Listening 4 bagian, Reading 3 bacaan, Writing Task 1+2, Speaking 3 part", fmt: "ielts" },
};

export function renderMockMenu(ctx) {
  const { root, store } = ctx;
  ctx.header("Mock Test", { sub: "Simulasi berwaktu, tanpa pembahasan sampai selesai" });
  const grid = el("div", { cls: "tsh-grid tsh-grid-4" });
  root.append(grid);
  for (const [id, k] of Object.entries(KINDS)) {
    grid.append(el("div", { cls: "tsh-card tsh-mock-card" + (k.fmt === store.settings.format ? " is-rec" : "") }, [
      el("div", { cls: "tsh-tile-icon" }, [iconEl("clock", 22)]),
      el("div", { cls: "tsh-h2", text: k.name }),
      el("div", { cls: "tsh-muted", text: k.desc }),
      btn("Mulai", () => ctx.go("mock", { kind: id }), "mod-cta"),
    ]));
  }
  root.append(el("div", { cls: "tsh-help", text: "Tips: kerjakan di tempat tenang dengan headphone. Audio hanya diputar " + store.settings.examPlays + "× di mode ujian. Kamu bisa keluar kapan saja; jawaban yang sudah dikerjakan tetap tercatat." }));
  const hist = store.data.mocks.slice().reverse();
  if (hist.length) {
    const box = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("list"), el("span", { text: "Riwayat mock test" })])]);
    const tbl = el("table", { cls: "tsh-table" }, [el("tr", {}, ["Tanggal", "Jenis", "Rincian", "Skor"].map((h) => el("th", { text: h })))]);
    hist.slice(0, 15).forEach((m) => tbl.append(el("tr", {}, [
      el("td", { text: new Date(m.t).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) }),
      el("td", { text: (KINDS[m.kind] || {}).name || m.kind }),
      el("td", { text: Object.entries(m.sections).map(([k, v]) => k + " " + v).join(" · ") }),
      el("td", { cls: "tsh-strong", text: String(m.total) }),
    ])));
    box.append(tbl);
    root.append(box);
  }
}

export function renderMock(ctx, params) {
  const { root, store, bank } = ctx;
  const kind = params.kind || "itp-mini";
  if (!params.sections) {
    params.sections = kind === "ielts" ? bank.mockIELTS(store) : kind === "ibt" ? bank.mockIBT(store) : bank.mockITP(store, kind === "itp-full");
    params.secIdx = 0;
    params.secResults = [];
  }
  const secs = params.sections;
  if (params.secIdx >= secs.length) return finalResults(ctx, params, kind);
  const sec = secs[params.secIdx];
  if (!params.inSection) {
    ctx.header(KINDS[kind].name, { sub: "Bagian " + (params.secIdx + 1) + " dari " + secs.length });
    const box = el("div", { cls: "tsh-card tsh-mock-intro" }, [
      el("div", { cls: "tsh-steps" }, secs.map((s, i) => el("div", { cls: "tsh-step" + (i < params.secIdx ? " is-done" : i === params.secIdx ? " is-active" : "") }, [el("span", { text: String(i + 1) }), el("div", { text: s.name })]))),
      el("div", { cls: "tsh-h2", text: sec.name }),
      el("div", { cls: "tsh-muted", text: sec.items.length + " soal · " + sec.minutes + " menit" }),
      el("ul", {}, instructions(sec).map((t) => el("li", { text: t }))),
      btn("Mulai bagian ini", () => { params.inSection = true; ctx.view.render(); }, "mod-cta tsh-btn-wide"),
    ]);
    root.append(box);
    ctx.onKey((e) => { if (e.key === "Enter") { params.inSection = true; ctx.view.render(); return true; } return false; });
    return;
  }
  renderRunner(ctx, {
    title: KINDS[kind].name + " · " + sec.name,
    sub: "Bagian " + (params.secIdx + 1) + "/" + secs.length,
    items: sec.items,
    mode: "exam",
    timeLimit: sec.minutes * 60,
    onDone: (summary) => {
      summary.section = sec.sec;
      summary.name = sec.name;
      params.secResults.push(summary);
      params.secIdx++;
      params.inSection = false;
      ctx.view.render();
    },
  });
}

function instructions(sec) {
  const m = {
    L: ["Audio diputar otomatis; perhatikan baik-baik karena hanya bisa diputar terbatas.", "Part A: dialog pendek. Part B: percakapan panjang. Part C: kuliah.", "Pilih jawaban lalu tekan Berikutnya (atau Enter)."],
    S: ["Sentence Completion: pilih yang melengkapi kalimat.", "Written Expression: klik bagian kalimat yang salah.", "Rata-rata ±37 detik per soal."],
    R: ["Bacaan tampil di samping soal.", "Kelola waktu: ±11 menit per bacaan.", "Gunakan tombol kartu untuk menyimpan kata baru setelah tes."],
    reading: ["Complete the Words, Read in Daily Life, dan Read an Academic Passage.", "Ketik huruf yang hilang langsung di paragraf."],
    listening: ["Choose a Response, Conversation, Announcement, Academic Talk.", "Audio diputar terbatas."],
    writing: ["Build a Sentence: susun potongan kata.", "Write an Email (7 menit) dan Academic Discussion (10 menit) dinilai otomatis secara heuristik."],
    speaking: ["Listen and Repeat lalu Take an Interview.", "Rekaman otomatis dimulai setelah audio; nilai dirimu setelah merekam."],
    "ielts-listening": ["4 bagian: percakapan sehari-hari, monolog, diskusi akademik, kuliah.", "Audio hanya diputar terbatas (sesuai Pengaturan; tes asli: 1×).", "Isian: perhatikan batas kata (NO MORE THAN TWO WORDS AND/OR A NUMBER) dan ejaan."],
    "ielts-reading": ["3 bacaan, ±20 menit per bacaan.", "TRUE/FALSE/NOT GIVEN: NOT GIVEN bila informasinya tidak ada di teks.", "Matching headings: baca kalimat pertama & terakhir paragraf."],
    "ielts-writing": ["Task 1: ±20 menit, minimal 150 kata — wajib ada overview.", "Task 2: ±40 menit, minimal 250 kata — Task 2 bernilai dua kali Task 1.", "Dinilai otomatis secara heuristik (perkiraan kasar)."],
    "ielts-speaking": ["Part 1: pertanyaan ringan (±30 detik/jawaban).", "Part 2: 1 menit persiapan, bicara hingga 2 menit.", "Part 3: diskusi lebih abstrak (±60 detik/jawaban). Nilai dirimu dengan band 4–9."],
  };
  return m[sec.sec] || [];
}

function finalResults(ctx, params, kind) {
  const { root, store } = ctx;
  ctx.header("Hasil " + KINDS[kind].name, { onBack: () => ctx.home() });
  const sections = {};
  let total, cefr, frac;
  if (kind === "ielts") {
    const b = {};
    for (const s of params.secResults) {
      const acc = mean(s.results.map((r) => r.c));
      let band;
      if (s.section === "ielts-listening") band = ieltsBandLR("L", acc);
      else if (s.section === "ielts-reading") band = ieltsBandLR("R", acc);
      else if (s.section === "ielts-writing") {
        const t1 = s.results.find((r) => r.item.type === "ieltsW1"), t2 = s.results.find((r) => r.item.type === "ieltsW2");
        band = ieltsBandWS(((t1 ? t1.c : 0) + 2 * (t2 ? t2.c : 0)) / 3);
      } else band = ieltsBandWS(acc);
      b[s.name] = band; sections[s.name] = band.toFixed(1);
    }
    const vals = Object.values(b);
    const ov = ieltsOverall(vals);
    total = ov.toFixed(1); cefr = ieltsCefr(ov); frac = ov / 9;
  } else if (kind === "ibt") {
    const bands = [];
    for (const s of params.secResults) { const b = bandFromAccuracy(mean(s.results.map((r) => r.c))); sections[s.name] = b.toFixed(1); bands.push(b); }
    total = roundHalf(mean(bands)).toFixed(1); cefr = bandCefr(Number(total)); frac = Number(total) / 6;
  } else {
    const sc = {};
    for (const s of params.secResults) { const v = itpSection(s.section, mean(s.results.map((r) => r.c))); sc[s.section] = v; sections[s.section] = v; }
    total = itpTotal(sc.L || 31, sc.S || 31, sc.R || 31); cefr = itpCefr(total); frac = (total - 310) / (677 - 310);
  }
  if (!params.saved) {
    store.data.mocks.push({ t: Date.now(), kind, sections, total });
    store.save();
    params.saved = true;
    ctx.afterActivity();
  }
  root.append(el("div", { cls: "tsh-card tsh-result-top" }, [
    ring(frac, 110),
    el("div", {}, [
      el("div", { cls: "tsh-muted", text: "Skor perkiraan" }),
      el("div", { cls: "tsh-big", text: String(total) }),
      el("div", { cls: "tsh-h2", text: "CEFR " + cefr }),
      el("div", { cls: "tsh-muted", text: kind === "ielts" ? "Estimasi dari tabel konversi perkiraan & penilaian diri, bukan skor resmi IELTS." : "Estimasi dari tabel konversi perkiraan, bukan skor resmi ETS." }),
    ]),
  ]));
  const box = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title", text: "Per bagian" })]);
  params.secResults.forEach((s) => {
    const acc = mean(s.results.map((r) => r.c));
    box.append(el("div", { cls: "tsh-bar-row" }, [
      el("span", { cls: "tsh-bar-label", text: s.name }),
      el("span", { cls: "tsh-bar-val", text: Math.round(acc * 100) + "% · " + (kind === "ibt" || kind === "ielts" ? "band " + sections[s.name] : "skor " + sections[s.section]) + " · " + fmtClock(s.elapsed) }),
      btn("Pembahasan", () => ctx.go("results", s), "tsh-btn-small"),
    ]));
  });
  root.append(box);
  root.append(el("div", { cls: "tsh-row" }, [btn("Mock lagi", () => ctx.replace("mock", { kind }), ""), btn("Lihat wawasan", () => ctx.go("insights"), ""), btn("Beranda", () => ctx.home(), "mod-cta")]));
}

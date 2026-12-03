// Layar IELTS Academic: estimasi band, format tes, latihan per bagian, kalkulator band, strategi.
import { el, btn, iconEl, pct } from "../util";
import { TYPE_INFO } from "../bank";
import { ieltsBandLR, ieltsOverall, ieltsCefr } from "../scoring";
import { startSet } from "./practice";
import { progress } from "./home";

const SECTIONS = [
  { k: "listening", name: "Listening", icon: "headphones", meta: "±30 menit · 40 soal · 4 bagian", types: ["ieltsL"], desc: "Part 1 percakapan sehari-hari (form), Part 2 monolog (tur/pengumuman), Part 3 diskusi akademik, Part 4 kuliah. Audio diputar sekali di tes asli." },
  { k: "reading", name: "Academic Reading", icon: "book", meta: "60 menit · 40 soal · 3 bacaan", types: ["ieltsR"], desc: "Bacaan panjang dari jurnal/buku/majalah. Tipe soal: T/F/NG, Y/N/NG, headings, isian, pilihan ganda, matching." },
  { k: "writing", name: "Academic Writing", icon: "pen", meta: "60 menit · 2 tugas", types: ["ieltsW1", "ieltsW2"], desc: "Task 1: deskripsi grafik/tabel/proses (≥150 kata). Task 2: esai (≥250 kata), bobotnya dua kali Task 1." },
  { k: "speaking", name: "Speaking", icon: "mic", meta: "11–14 menit · 3 part", types: ["ieltsS1", "ieltsS2", "ieltsS3"], desc: "Wawancara tatap muka dengan penguji. Part 1 perkenalan, Part 2 cue card (1 menit persiapan, bicara 2 menit), Part 3 diskusi." },
];

// Perkiraan kesetaraan IELTS ↔ TOEFL iBT (tabel komparasi ETS, skala lama 0–120)
const EQUIV = [["9.0", "118–120"], ["8.5", "115–117"], ["8.0", "110–114"], ["7.5", "102–109"], ["7.0", "94–101"], ["6.5", "79–93"], ["6.0", "60–78"], ["5.5", "46–59"], ["5.0", "35–45"], ["4.5", "32–34"]];

const STRATEGY = [
  ["TRUE / FALSE / NOT GIVEN", ["TRUE: teks menyatakan hal yang sama (sering dengan parafrase).", "FALSE: teks menyatakan kebalikannya.", "NOT GIVEN: informasinya tidak ada — jangan pakai pengetahuan umummu.", "Waspadai kata pembatas: all, some, only, always, mainly."]],
  ["Matching Headings", ["Kerjakan di awal per bacaan — membantu memahami struktur.", "Baca kalimat pertama & terakhir paragraf untuk ide pokok.", "Judul yang hanya cocok dengan satu detail biasanya jebakan."]],
  ["Isian (Completion)", ["Patuhi batas kata: 'NO MORE THAN TWO WORDS' — tiga kata = salah.", "Ejaan harus benar; British/American umumnya diterima.", "Prediksi jenis kata (angka, nama, kata benda) sebelum audio diputar."]],
  ["Writing Task 1", ["Paragraf 1: parafrase soal. Paragraf 2: OVERVIEW (tren/fitur utama, tanpa angka detail).", "Paragraf 3–4: detail dengan angka & perbandingan.", "Tanpa opini atau penjelasan penyebab.", "Kosakata tren: rose steadily, peaked at, plummeted, remained stable, accounted for."]],
  ["Writing Task 2", ["Jawab SEMUA bagian pertanyaan (mis. causes AND solutions).", "Struktur 4–5 paragraf: intro + posisi → 2–3 body → kesimpulan.", "Satu ide pokok per paragraf: topic sentence → penjelasan → contoh.", "Posisi konsisten dari awal sampai akhir."]],
  ["Speaking", ["Part 1: jawab lalu kembangkan 2–3 kalimat.", "Part 2: catat 4–6 kata kunci; ceritakan dengan urutan waktu; bicara sampai penguji menghentikan.", "Part 3: opini + alasan + contoh + perbandingan; gunakan 'It depends…', 'On the other hand…'.", "Boleh meminta pengulangan: 'Could you repeat the question, please?'"]],
];

export function renderIelts(ctx) {
  const { root, store, bank } = ctx;
  const s = store.settings;
  const est = store.estimates().ielts;
  ctx.header("IELTS Academic", { sub: "Latihan lengkap 4 bagian · estimasi band 1–9" });

  // Hero
  const val = est.overall || est.partial;
  const hero = el("div", { cls: "tsh-hero tsh-hero-ielts" }, [
    el("div", { cls: "tsh-hero-text" }, [
      el("div", { cls: "tsh-hero-kicker", text: "ESTIMASI BAND IELTS" + (val && !est.ready ? " (SEMENTARA)" : "") }),
      el("div", { cls: "tsh-hero-title", text: val ? "Band " + val.toFixed(1) + " · CEFR " + ieltsCefr(val) : "Belum ada data — mulai dari Listening atau Reading" }),
      el("div", { cls: "tsh-hero-sub", text: "Target band " + (s.targetIelts || 6.5).toFixed(1) + (val ? (val >= (s.targetIelts || 6.5) ? " · sudah tercapai 🎉" : " · kurang " + ((s.targetIelts || 6.5) - val).toFixed(1)) : "") }),
      el("div", { cls: "tsh-band-row" }, SECTIONS.map((sec) => {
        const b = est[sec.k];
        return el("div", { cls: "tsh-band-pill" }, [el("span", { text: sec.name.replace("Academic ", "") }), el("b", { text: b && b.band ? b.band.toFixed(1) : "–" })]);
      })),
      el("div", { cls: "tsh-hero-actions" }, [
        btn("Simulasi IELTS lengkap", () => ctx.go("mock", { kind: "ielts" }), "tsh-btn-hero", "clock"),
        btn("Syarat beasiswa", () => ctx.go("scholarships", {}), "tsh-btn-glass", "cap"),
      ]),
    ]),
  ]);
  root.append(hero);

  // Bagian tes
  const grid = el("div", { cls: "tsh-grid tsh-grid-2" });
  root.append(el("div", { cls: "tsh-section-title", text: "Latihan per bagian" }), grid);
  for (const sec of SECTIONS) {
    const card = el("div", { cls: "tsh-card tsh-ielts-sec" }, [
      el("div", { cls: "tsh-row tsh-row-between" }, [el("div", { cls: "tsh-card-title" }, [iconEl(sec.icon), el("span", { text: sec.name })]), el("span", { cls: "tsh-tag tsh-tag-ielts", text: sec.meta })]),
      el("div", { cls: "tsh-muted", text: sec.desc }),
    ]);
    for (const t of sec.types) {
      const st = store.accuracyBy((a) => a.y, (a) => a.y === t)[t];
      const count = bank.groups[t] ? bank.groups[t].length + " set" : bank.count(t) + " soal";
      card.append(el("div", { cls: "tsh-ielts-type" }, [
        el("div", {}, [el("div", { cls: "tsh-strong", text: TYPE_INFO[t].name }), el("div", { cls: "tsh-muted", text: count + (st ? " · akurasi " + pct(st.acc) + " (" + st.n + ")" : "") })]),
        el("div", { cls: "tsh-row" }, [btn("Latihan", () => startSet(ctx, t), "mod-cta tsh-btn-small", "play"), t === "ieltsL" || t === "ieltsR" ? btn("Ujian", () => startSet(ctx, t, { mode: "exam" }), "tsh-btn-small", "clock") : null]),
      ]));
      if (st) card.append(progress(st.acc, "tsh-progress-thin"));
    }
    if (bank.groups[sec.types[0]]) {
      const chips = el("div", { cls: "tsh-chips tsh-chips-sm" });
      bank.groups[sec.types[0]].forEach((g) => { const done = g.items.every((it) => store.data.seen[it.id]); chips.append(el("button", { cls: "tsh-chip" + (done ? " is-done" : ""), text: g.group.title.replace(/^Part \d · /, (m) => m), on: { click: () => startSet(ctx, sec.types[0], { groupId: g.group.id, title: g.group.title }) } })); });
      card.append(el("details", { cls: "tsh-details" }, [el("summary", { text: "Pilih set tertentu" }), chips]));
    }
    grid.append(card);
  }

  // Kalkulator band
  const calc = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("chart"), el("span", { text: "Kalkulator band" })])]);
  const mk = (ph, step, max) => { const i = el("input", { cls: "tsh-input", attr: { type: "number", step, min: "0", max, placeholder: ph } }); return i; };
  const lRaw = mk("L benar /40", "1", "40"), rRaw = mk("R benar /40", "1", "40");
  const conv = el("div", { cls: "tsh-band-out" });
  const updConv = () => { const parts = []; if (lRaw.value !== "") parts.push("Listening " + ieltsBandLR("L", Number(lRaw.value) / 40).toFixed(1)); if (rRaw.value !== "") parts.push("Academic Reading " + ieltsBandLR("R", Number(rRaw.value) / 40).toFixed(1)); conv.textContent = parts.length ? "≈ " + parts.join(" · ") : "Masukkan jumlah jawaban benar (dari 40)."; };
  lRaw.addEventListener("input", updConv); rRaw.addEventListener("input", updConv); updConv();
  const bands = ["L", "R", "W", "S"].map((k) => mk(k, "0.5", "9"));
  const ov = el("div", { cls: "tsh-band-out" });
  const updOv = () => { const xs = bands.map((b) => b.value).filter((v) => v !== "").map(Number); ov.replaceChildren(xs.length === 4 ? el("span", {}, ["Overall band: ", el("b", { text: ieltsOverall(xs).toFixed(1) }), " (rata-rata " + (xs.reduce((a, b) => a + b, 0) / 4).toFixed(2) + ", dibulatkan ke 0.5 terdekat; .25 → naik ke .5, .75 → naik ke bilangan bulat)"]) : el("span", { cls: "tsh-muted", text: "Isi keempat band untuk menghitung overall." })); };
  bands.forEach((b) => b.addEventListener("input", updOv)); updOv();
  calc.append(el("div", { cls: "tsh-subtitle", text: "Jawaban benar → band (perkiraan)" }), el("div", { cls: "tsh-myscore-row" }, [lRaw, rRaw]), conv, el("div", { cls: "tsh-subtitle", text: "Overall band" }), el("div", { cls: "tsh-myscore-row" }, bands), ov);
  root.append(calc);

  // Kesetaraan
  const eq = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("repeat"), el("span", { text: "Perkiraan kesetaraan IELTS ↔ TOEFL iBT" })])]);
  const tbl = el("table", { cls: "tsh-table tsh-equiv" }, [el("tr", {}, [el("th", { text: "IELTS" }), el("th", { text: "TOEFL iBT (0–120)" })])]);
  EQUIV.forEach(([a, b]) => tbl.append(el("tr", {}, [el("td", { cls: "tsh-strong", text: a }), el("td", { text: b })])));
  eq.append(tbl, el("div", { cls: "tsh-help", text: "Berdasarkan tabel komparasi ETS (skala lama). Perhatikan pola syarat beasiswa: iBT 80 ≈ IELTS 6.5, iBT 94 ≈ IELTS 7.0. Kampus/beasiswa bisa menetapkan konversi sendiri." }));
  root.append(eq);

  // Strategi
  const strat = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("bolt"), el("span", { text: "Strategi per tipe soal" })])]);
  STRATEGY.forEach(([name, tips]) => strat.append(el("details", { cls: "tsh-details" }, [el("summary", { text: name }), el("ul", {}, tips.map((t) => el("li", { text: t })))])));
  root.append(strat);

  root.append(el("div", { cls: "tsh-row" }, [
    btn("Kosakata IELTS & Public Health", () => ctx.go("practice", { skill: "vocab" }), "", "cards"),
    btn("Tempat tes & bimbel", () => ctx.go("bimbel"), "", "map"),
  ]));
  root.append(el("div", { cls: "tsh-help", text: "Tips audio: atur aksen ke English (UK) di Pengaturan agar lebih mirip IELTS. Band Writing/Speaking berasal dari penilaian diri dengan rubrik resmi (4 kriteria), jadi jujurlah saat menilai." }));
}

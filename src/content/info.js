// Informasi beasiswa, program Public Health, pusat tes, dan tempat bimbel.
// Dikumpulkan dari sumber publik per tanggal di bawah. Persyaratan bisa berubah tiap tahun — selalu cek pedoman resmi.
export const INFO_ASOF = "18 November 2026";

// req: { itp, ibt, ibtNew, ielts, pte, det (Duolingo), toep, note }
export const SCHOLARSHIPS = [
  {
    id: "lpdp", name: "LPDP Reguler (STEM & SHARE) 2026", provider: "Kementerian Keuangan RI", scope: ["DN", "LN"], levels: ["S2", "S3"],
    tracks: [
      { label: "Magister Dalam Negeri", scope: "DN", level: "S2", req: { itp: 500, ibt: 61, pte: 50, ielts: 6.0 } },
      { label: "Magister Luar Negeri", scope: "LN", level: "S2", req: { ibt: 80, pte: 58, ielts: 6.5, note: "TOEFL ITP tidak diterima untuk luar negeri (non-afirmasi)." } },
      { label: "Doktor Dalam Negeri", scope: "DN", level: "S3", req: { itp: 530, ibt: 70, pte: 50, ielts: 6.0 } },
      { label: "Doktor Luar Negeri", scope: "LN", level: "S3", req: { ibt: 94, pte: 65, ielts: 7.0 } },
    ],
    notes: ["Sertifikat berlaku maksimal 2 tahun sampai tanggal pengumuman hasil sanggah.", "Duolingo English Test menjadi opsi resmi mulai STEM & SHARE Tahap 2 2026 — cek skor minimal di panduan terbaru.", "TOEFL Prediction / TOEFL-like tidak diterima.", "Public health masuk rumpun yang dapat dipilih; cek daftar perguruan tinggi tujuan LPDP."],
    ph: "Banyak penerima LPDP mengambil MPH/MSc Public Health di Inggris, Australia, Belanda, dan AS. Perhatikan: syarat kampus (mis. LSHTM IELTS 7.5) sering lebih tinggi dari syarat LPDP.",
    sources: [["IDP Indonesia — skor minimum LPDP 2026", "https://ielts.idp.com/indonesia/about/news-and-articles/article-minimum-toefl-pte-ielts-requirement-lpdp-scholarship"], ["Dealls — syarat LPDP 2026", "https://dealls.com/pengembangan-karir/pendaftaran-beasiswa-lpdp"], ["Blog ITERA — LPDP 2026 Tahap 2", "https://blog.itera.ac.id/syarat-beasiswa-lpdp-2026-tahap-2-skor-toefl-format-esai-dan-tips-lolos-seleksi/"], ["Portal LPDP", "https://lpdp.kemenkeu.go.id"]],
  },
  {
    id: "lpdp-afirmasi", name: "LPDP Afirmasi", provider: "Kementerian Keuangan RI", scope: ["DN", "LN"], levels: ["S2", "S3"],
    tracks: [
      { label: "Afirmasi Luar Negeri", scope: "LN", level: "S2/S3", req: { itp: 500, ibt: 61, pte: 50, ielts: 6.0, det: 95, toep: 500 } },
      { label: "Afirmasi Dalam Negeri", scope: "DN", level: "S2/S3", req: { note: "Tidak wajib sertifikat bahasa Inggris; LPDP menyediakan pelatihan bahasa ±3 bulan setelah lolos." } },
    ],
    notes: ["Untuk kelompok afirmasi (daerah 3T, prasejahtera, penyandang disabilitas, dll.) — cek kriteria resmi."],
    ph: "Jalur bagus bagi tenaga kesehatan dari daerah 3T yang ingin mengambil S2 Kesehatan Masyarakat di dalam negeri.",
    sources: [["detikEdu — Afirmasi DN tanpa sertifikat", "https://www.detik.com/edu/beasiswa/d-8134324/kini-daftar-beasiswa-lpdp-afirmasi-dalam-negeri-tak-perlu-lagi-sertifikat-bahasa-inggris"]],
  },
  {
    id: "lpdp-spesialis", name: "LPDP Dokter Spesialis/Subspesialis", provider: "Kemenkeu & Kemenkes", scope: ["DN"], levels: ["Spesialis"],
    tracks: [{ label: "PPDS Dalam Negeri", scope: "DN", level: "Spesialis", req: { itp: 475, ibt: 57, pte: 43, ielts: 5.5 } }],
    notes: ["Khusus dokter/dokter gigi untuk pendidikan spesialis."],
    ph: "Bukan untuk MPH, tetapi relevan bagi dokter yang berkarier klinis.",
    sources: [["IDP Indonesia — skor minimum LPDP 2026", "https://ielts.idp.com/indonesia/about/news-and-articles/article-minimum-toefl-pte-ielts-requirement-lpdp-scholarship"]],
  },
  {
    id: "bib", name: "Beasiswa Indonesia Bangkit (BIB) Kemenag–LPDP", provider: "Kementerian Agama & LPDP", scope: ["DN", "LN"], levels: ["S2", "S3"],
    tracks: [
      { label: "Magister Dalam Negeri (pesantren)", scope: "DN", level: "S2", req: { itp: 450, det: 80, ielts: 5.0 } },
      { label: "Doktor Dalam Negeri (pesantren)", scope: "DN", level: "S3", req: { itp: 500, det: 90, ielts: 5.5 } },
      { label: "Magister Luar Negeri (pesantren)", scope: "LN", level: "S2", req: { itp: 520, ibt: 61, det: 110, ielts: 6.0 } },
    ],
    notes: ["Skor di atas untuk skema Beasiswa Pesantren 2026; skema lain (mis. studi Islam, Timur Tengah) bisa memakai sertifikat bahasa Arab.", "Ada juga program Magister Lanjut Doktor (Studi Islam)."],
    ph: "Bisa dipakai untuk prodi umum termasuk kesehatan bila sesuai daftar prodi BIB.",
    sources: [["NU Online — BIB 2026", "https://nu.or.id/nasional/beasiswa-bib-buka-program-magister-lanjut-doktor-0XQGT"]],
  },
  {
    id: "bu", name: "Beasiswa Unggulan 2026", provider: "Kemendikdasmen", scope: ["DN", "LN"], levels: ["S1", "S2", "S3"],
    tracks: [{ label: "Studi luar negeri", scope: "LN", level: "S2/S3", req: { note: "Wajib sertifikat bahasa Inggris untuk tujuan luar negeri; skor minimal mengikuti pedoman tahun berjalan. Juga wajib sertifikat UKBI." } }],
    notes: ["Pendaftaran 2026 dibuka mulai 20 Agustus 2026.", "Perlu sertifikat UKBI (Uji Kemahiran Berbahasa Indonesia)."],
    ph: "Alternatif untuk S2 Kesehatan Masyarakat di PTN dalam negeri.",
    sources: [["Katadata — Beasiswa Unggulan 2026", "https://katadata.co.id/lifestyle/varia/6a87f61e78d2f/link-pendaftaran-beasiswa-unggulan-2026-syarat-s1-s3-dan-jadwal"]],
  },
  {
    id: "fulbright", name: "Fulbright Master's & PhD (AMINEF)", provider: "Pemerintah AS via AMINEF", scope: ["LN"], levels: ["S2", "S3"],
    tracks: [
      { label: "Master's (AS)", scope: "LN", level: "S2", req: { itp: 550, ibt: 80, ibtNew: 4.0, ielts: 6.5, det: 125 } },
      { label: "PhD (AS)", scope: "LN", level: "S3", req: { itp: 575, ibt: 90, ibtNew: 4.5, ielts: 7.0, det: 135 } },
    ],
    notes: ["Pendaftar yang lolos seleksi awal akan mengikuti TOEFL iBT dengan voucher AMINEF.", "Program Master tidak untuk bidang klinis yang melibatkan perawatan pasien langsung.", "Periode pendaftaran siklus berjalan dibuka hingga Februari 2027 — cek aminef.or.id."],
    ph: "MPH/MSPH (non-klinis) di AS memenuhi syarat. Kampus top seperti Johns Hopkins meminta iBT 100 / IELTS 7.0, jauh di atas syarat minimal Fulbright.",
    sources: [["AMINEF", "https://www.aminef.or.id"], ["AMINEF — tes", "https://www.aminef.or.id/tests"]],
  },
  {
    id: "aas", name: "Australia Awards Scholarships (AAS)", provider: "Pemerintah Australia (DFAT)", scope: ["LN"], levels: ["S2", "S3"],
    tracks: [
      { label: "Pegawai pemerintah / kelompok target ekuitas", scope: "LN", level: "S2/S3", req: { ielts: 6.0, itp: 552, ibt: 80, pte: 56 } },
      { label: "Non-target (umum)", scope: "LN", level: "S2/S3", req: { ielts: 6.5, itp: 570, ibt: 88, pte: 61 } },
    ],
    notes: ["TOEFL prediction tidak diterima; cek tanggal berlaku sertifikat pada laman siklus terbaru.", "Setelah pelatihan pra-keberangkatan, umumnya dibutuhkan IELTS 6.5 untuk mobilisasi.", "Kesehatan termasuk bidang prioritas.", "Angka per kategori sempat berbeda antar-halaman — wajib cek ulang tabel resmi siklus yang kamu ikuti."],
    ph: "Sangat cocok untuk MPH di University of Melbourne, UQ, Monash, UNSW, ANU (IELTS umumnya 6.5, tiap band ≥6.0).",
    sources: [["Australia Awards Indonesia — persyaratan", "https://www.australiaawardsindonesia.org/content/158/12/general?lang=en"]],
  },
  {
    id: "chevening", name: "Chevening (Inggris)", provider: "Pemerintah Inggris (FCDO)", scope: ["LN"], levels: ["S2"],
    tracks: [{ label: "Master 1 tahun (UK)", scope: "LN", level: "S2", req: { note: "Tidak ada syarat tes bahasa dari Chevening sendiri, tetapi wajib memenuhi syarat bahasa kampus untuk mendapat unconditional offer (umumnya IELTS 6.5–7.5)." } }],
    notes: ["Siklus 2027/28: pendaftaran 4 Agustus–6 Oktober 2026 (sudah tutup); batas unconditional offer 8 Juli 2027.", "Minimal 2.800 jam pengalaman kerja.", "Siklus 2028/29 diperkirakan dibuka sekitar Agustus 2027."],
    ph: "Target populer: MSc Public Health LSHTM (IELTS 7.5, Writing 7.0), Global Health di UCL/KCL/Edinburgh.",
    sources: [["Prospects — Chevening", "https://www.prospects.ac.uk/postgraduate-study/funding-postgraduate-study/chevening-scholarships/"], ["Chevening", "https://www.chevening.org"]],
  },
  {
    id: "lpdp-aas", name: "Kerja sama LPDP–Australia Awards", provider: "LPDP & DFAT", scope: ["LN"], levels: ["S2", "S3"],
    tracks: [{ label: "Co-funding Australia", scope: "LN", level: "S2/S3", req: { ielts: 6.5, ibt: 84, pte: 58, note: "IELTS tanpa band di bawah 6.0; iBT min. 21 per bagian." } }],
    notes: ["Skema kemitraan; cek ketersediaan di siklus berjalan."],
    ph: "Untuk kampus Australia mitra.",
    sources: [["Australia Awards Indonesia", "https://www.australiaawardsindonesia.org"]],
  },
  {
    id: "mext", name: "MEXT Research Student (Jepang, jalur Kedutaan)", provider: "Pemerintah Jepang", scope: ["LN"], levels: ["S2", "S3"],
    tracks: [{ label: "Research Student", scope: "LN", level: "S2/S3", req: { ibt: 72, ielts: 5.5, note: "Alternatif: TOEIC L&R 785, TOEIC S&W 310, atau JLPT N2. Hanya sertifikat resmi ETS (bukan TOEFL Prediction/Like)." } }],
    notes: ["Pendaftaran untuk keberangkatan 2027 ditutup April 2026; siklus berikutnya biasanya dibuka awal tahun.", "Ada ujian tulis bahasa Inggris (setara ±iBT 70)."],
    ph: "Kesehatan masyarakat tersedia di banyak universitas Jepang (mis. program berbahasa Inggris).",
    sources: [["Indbeasiswa — MEXT 2027", "https://indbeasiswa.com/?p=3700"], ["Kedutaan Jepang", "https://www.id.emb-japan.go.jp"]],
  },
  {
    id: "daad-epos", name: "DAAD EPOS (Jerman) — program Public Health", provider: "DAAD", scope: ["LN"], levels: ["S2"],
    tracks: [{ label: "Master terkait pembangunan", scope: "LN", level: "S2", req: { ielts: 6.5, ibt: 92, note: "Contoh: MSc International Health Heidelberg (IELTS 6.5 / iBT 92). TOEFL institusional (ITP) tidak diterima." } }],
    notes: ["Syarat: minimal 2 tahun pengalaman kerja relevan.", "Program kesehatan: International Health (Heidelberg, Charité Berlin), Global Urban Health (Freiburg), dll. Banyak tenggat sekitar Agustus–Oktober."],
    ph: "Pilihan kuat bagi praktisi kesehatan berpengalaman.",
    sources: [["DAAD EPOS FAQ", "https://www2.daad.de/medien/deutschland/stipendien/formulare/epos_faq_en.pdf"], ["Heidelberg MScIH", "https://www.klinikum.uni-heidelberg.de/heidelberger-institut-fuer-global-health/education/master-of-science-in-international-health/how-to-apply"]],
  },
  {
    id: "erasmus", name: "Erasmus Mundus — Europubhealth+", provider: "Uni Eropa (konsorsium)", scope: ["LN"], levels: ["S2"],
    tracks: [{ label: "Joint Master Public Health (Eropa)", scope: "LN", level: "S2", req: { note: "Wajib bukti kemampuan bahasa Inggris sesuai ketentuan konsorsium (umumnya IELTS ±6.5). Cek europubhealth.org." } }],
    notes: ["Tenggat siklus berikutnya dilaporkan sekitar 8 Januari 2027 — verifikasi di situs resmi.", "Belajar di 2+ negara Eropa."],
    ph: "Program master public health lintas negara Eropa, beasiswa penuh.",
    sources: [["Europubhealth+ — admission", "https://www.europubhealth.org/admission-requirements/"]],
  },
];

// Syarat bahasa program Public Health populer
export const PH_PROGRAMS = [
  { name: "Johns Hopkins Bloomberg School of Public Health (AS) — MPH/MSPH/PhD", country: "AS", req: "TOEFL iBT 100 · IELTS 7.0 · Duolingo 130 · PTE 68", url: "https://publichealth.jhu.edu/offices-and-services/office-of-admissions-services/international-applicants" },
  { name: "Harvard T.H. Chan School of Public Health (AS)", country: "AS", req: "TOEFL iBT ≥100 · IELTS ≥7.0 (beberapa program/listing menyebut 7.5) · Duolingo juga diterima", url: "https://hsph.harvard.edu/admissions/applying-to-a-degree-program/application-requirements/" },
  { name: "London School of Hygiene & Tropical Medicine (UK) — MSc Public Health", country: "UK", req: "Band A: IELTS 7.5 (Writing 7.0) · PTE 80. Program Band B (mis. DrPH): IELTS 7.0 · PTE 76", url: "https://ielts.org/receiving-organisations/london-school-of-hygiene-and-tropical-medicine" },
  { name: "University of Melbourne (AU) — Master of Public Health", country: "AU", req: "IELTS 6.5 (tiap band ≥6.0) · TOEFL iBT 79 (W21, S18, R13, L13) · PTE 58", url: "https://study.unimelb.edu.au/find/courses/graduate/master-of-public-health/entry-requirements/" },
  { name: "Heidelberg University (DE) — MSc International Health", country: "DE", req: "IELTS 6.5 atau TOEFL iBT 92 (B2 minimum)", url: "https://www.klinikum.uni-heidelberg.de/heidelberger-institut-fuer-global-health/education/master-of-science-in-international-health/how-to-apply" },
  { name: "FKM Universitas Indonesia — S2/S3 Kesehatan Masyarakat & Epidemiologi", country: "ID", req: "Seleksi SIMAK UI Pascasarjana (ada komponen bahasa Inggris). Linimasa 2026: daftar 28 Sep–23 Okt, ujian 1 Nov, pengumuman 4 Des 2026", url: "https://fkm.ui.ac.id" },
  { name: "FK-KMK UGM — S2 Ilmu Kesehatan Masyarakat", country: "ID", req: "Minimal prodi: TOEFL ITP 400 · iBT 30 · AcEPT UGM 149 (sertifikat ≤2 tahun)", url: "https://ph.fkkmk.ugm.ac.id" },
];

// Pusat tes resmi
export const TEST_CENTERS = [
  { name: "IIEF (Indonesian International Education Foundation)", tests: "TOEFL ITP®", desc: "Perwakilan resmi ETS untuk TOEFL ITP di Indonesia. Meluncurkan jaringan TOEFL ITP Authorized Test Center (ATC) dengan ±150 universitas & lembaga bahasa di 38 provinsi. Cek keaslian lembaga di iief.or.id.", url: "https://www.iief.or.id" },
  { name: "ITC (International Test Center)", tests: "TOEFL iBT®, TOEIC®, TOEFL Junior/Primary", desc: "Country Master Distributor ETS untuk beberapa tes di Indonesia.", url: "https://www.itc-indonesia.com" },
  { name: "IDP Education Indonesia", tests: "IELTS (komputer & kertas)", desc: "Co-owner IELTS. Banyak kota; ada persiapan gratis (masterclass, practice test).", url: "https://ielts.idp.com/indonesia" },
  { name: "British Council Indonesia Foundation", tests: "IELTS (komputer), IELTS for UKVI", desc: "Mulai 21 Juni 2026 tidak lagi menyelenggarakan IELTS kertas di Indonesia; tidak menyediakan IELTS Online di Indonesia. Biaya mulai tes Agustus 2026 ±Rp3,6 juta (UKVI ±Rp4,06 juta).", url: "https://www.britishcouncilfoundation.id/en/exam/ielts" },
  { name: "IALF (Indonesia Australia Language Foundation)", tests: "IELTS", desc: "Pusat tes & kursus di Jakarta, Bali, Surabaya.", url: "https://www.ialf.edu" },
];

// Tempat bimbel / kursus (bukan endorsement; urutan tidak menunjukkan peringkat)
export const PREP_COURSES = [
  { name: "British Council Indonesia", type: "IELTS", mode: "Online & tatap muka", city: "Jakarta (SCBD) & online", note: "Kelas interaktif online, materi self-study, workshop. Ada paket persiapan gratis 'IELTS Ready' untuk peserta tes.", tags: ["Resmi", "IELTS"] },
  { name: "IDP Indonesia", type: "IELTS", mode: "Online & tatap muka", city: "Banyak kota", note: "Masterclass, workshop, dan practice test — sebagian gratis bagi pendaftar tes IDP.", tags: ["Resmi", "Gratis sebagian"] },
  { name: "IALF", type: "IELTS & General English", mode: "Tatap muka & online", city: "Jakarta, Bali, Surabaya", note: "Lembaga bahasa Australia-Indonesia; juga pusat tes IELTS.", tags: ["Resmi", "IELTS"] },
  { name: "EF English First", type: "TOEFL iBT & IELTS", mode: "Online & tatap muka", city: "Banyak kota", note: "Persiapan TOEFL iBT online dengan tutor internasional.", tags: ["TOEFL iBT"] },
  { name: "LBI FIB Universitas Indonesia", type: "TOEFL & IELTS", mode: "Tatap muka", city: "Depok & Salemba", note: "Kursus TOEFL, simulasi tes; penyelenggara tes TOEFL ITP resmi; juga lokasi tes IELTS British Council.", tags: ["Kampus", "TOEFL ITP"] },
  { name: "LB LIA", type: "TOEFL & IELTS", mode: "Tatap muka & online", city: "Banyak cabang", note: "Berdiri sejak 1959; kursus dan tes TOEFL.", tags: ["TOEFL ITP"] },
  { name: "Pusat bahasa kampus (UPT Bahasa)", type: "TOEFL ITP/iBT", mode: "Tatap muka/online", city: "Di kampus masing-masing", note: "Contoh: Language Center Telkom University — TOEFL iBT Preparation 36 pertemuan (±Rp2,4 juta umum, syarat ITP ≥500). Sering lebih murah & menyediakan tes ITP resmi.", tags: ["Hemat", "Kampus"] },
  { name: "Kampung Inggris Pare (Kediri)", type: "TOEFL, IELTS, Speaking, Grammar", mode: "Imersi (asrama) & online", city: "Pare, Kediri, Jawa Timur", note: "Lebih dari 350 lembaga. Nama yang sering disebut: BEC (tertua), Elfast (TOEFL camp), Mahesa Institute (terakreditasi A BAN-PNF), Global English (45 program), Warung IELTS (fokus IELTS). Cek ulasan & akreditasi sebelum daftar.", tags: ["Imersi", "Hemat"] },
  { name: "Ruangguru Privat", type: "TOEFL iBT privat", mode: "Online/offline 1:1", city: "Banyak kota", note: "Tarif dilaporkan ±Rp187.500/sesi online dan ±Rp207.500/sesi offline.", tags: ["Privat"] },
  { name: "PREP (prepedu.com)", type: "IELTS/TOEIC", mode: "Online (AI)", city: "Online", note: "Platform latihan berbasis AI untuk Speaking & Writing.", tags: ["Online", "AI"] },
];

export const PREP_TIPS = [
  "Pastikan tes yang kamu ambil resmi: TOEFL ITP lewat lembaga ATC IIEF (cek di iief.or.id), sertifikat ber-logo ETS. TOEFL Prediction/Like tidak diterima LPDP, AAS, maupun MEXT.",
  "Cocokkan jenis tes dengan tujuan: ITP hanya untuk beasiswa/kampus dalam negeri; luar negeri butuh iBT/IELTS/PTE (kadang Duolingo).",
  "Minta kelas percobaan, silabus, jumlah tryout, dan ukuran kelas (ideal ≤12 orang untuk IELTS Speaking/Writing).",
  "Tanyakan kualifikasi pengajar (mis. CELTA/TESOL, pengalaman skor IELTS ≥8) dan apakah ada koreksi Writing per esai.",
  "Waspadai 'garansi skor' — baca syaratnya. Skor ditentukan latihan rutin, bukan janji lembaga.",
  "Jadwalkan tes 2–3 bulan sebelum tenggat beasiswa agar ada waktu tes ulang. Cek masa berlaku sertifikat (umumnya 2 tahun).",
];

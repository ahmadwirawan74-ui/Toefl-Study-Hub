# TOEFL Study Hub — plugin Obsidian

Belajar **TOEFL ITP**, **TOEFL iBT 2026**, dan **IELTS Academic** langsung di Obsidian, sepenuhnya **offline** tanpa API key. Isinya flashcard FSRS beraudio, modul 16 tense, latihan 4 skill, mock test, perekam speaking, estimasi skor, info syarat bahasa beasiswa S2/S3, dan daftar tempat tes/bimbel di Indonesia. Tampilannya bergaya **MedPro (Neo-Braun)**, dengan opsi tampilan **Klasik**.

![Beranda — tampilan MedPro terang](docs/screenshots/home-light.png)

| Gelap | Modul IELTS | Ponsel |
| --- | --- | --- |
| ![Gelap](docs/screenshots/home-dark.png) | ![IELTS](docs/screenshots/ielts-hub.png) | ![Ponsel](docs/screenshots/mobile.png) |

## Pemasangan

### Lewat BRAT (disarankan, otomatis diperbarui)
1. Pasang plugin komunitas **Obsidian42 - BRAT**, lalu aktifkan.
2. Jalankan perintah **BRAT: Add a beta plugin for testing**.
3. Tempel alamat repositori ini (ganti bila nama repo berbeda):
   ```
   ahmadwirawan74-ui/toefl-study-hub
   ```
4. Aktifkan **TOEFL Study Hub** di Settings → Community plugins, lalu klik ikon topi wisuda di ribbon.

### Manual
1. Ambil folder [`release/toefl-study-hub`](release/toefl-study-hub) (berisi `main.js`, `manifest.json`, `styles.css`), **atau** unduh `toefl-study-hub-<versi>.zip` dari halaman [Releases](../../releases).
2. Salin/ekstrak ke `<vault>/.obsidian/plugins/` sehingga menjadi `.obsidian/plugins/toefl-study-hub/main.js`.
3. Settings → Community plugins → muat ulang → aktifkan **TOEFL Study Hub**.

Progres tersimpan di `data.json` di folder plugin dan tetap aman saat memperbarui.

## Fitur

**Tampilan MedPro (baru v1.3)**
- Dok navigasi mengambang (pindah ke bawah di ponsel) dengan jam dot-matrix dan **Pomodoro 25/5** (klik = mulai/jeda, klik kanan = reset).
- Layar LCD dot-matrix 5×7 untuk estimasi skor, panel bergaya perangkat Neo-Braun, tombol fisik, dan LED status.
- **Rak materi**: modul tampil sebagai punggung buku 3D (Tense, Grammar, Kosakata, IELTS, Listening, Reading, Beasiswa, dll.).
- Ganti ke tampilan Klasik di Settings → Tampilan, atau dengan perintah *Ganti tampilan MedPro / Klasik*.

**Belajar**
- 1.447 kosakata (39 topik, termasuk Public Health & IELTS), 149 idiom, 163 kata kerja tak beraturan, flashcard FSRS-4.5 dengan audio (Web Speech).
- 5.361 soal kosakata otomatis: tebak arti, Inggris-nya apa, sinonim, lengkapi kalimat.
- Modul 16 tense (timeline, konjugator, 470 soal), 25 pola grammar.
- TOEFL ITP: Listening A/B/C, 180 Structure, 165 Written Expression, 18 bacaan.
- TOEFL iBT 2026: seluruh tipe tugas Reading, Listening, Writing, Speaking.
- IELTS Academic: Listening 4 bagian, Reading (T/F/NG, Y/N/NG, headings), Writing Task 1 dengan grafik SVG + Task 2 dengan esai contoh, Speaking Part 1–3 (cue card berwaktu), kalkulator band.
- Mock test: ITP Mini, ITP Penuh, iBT 2026, IELTS Academic.
- Estimasi skor ITP / band iBT / band IELTS + CEFR, wawasan otomatis, tren, buku kesalahan, XP, lencana, Arena Game.

**Info**
- **Beasiswa & syarat bahasa** S2/S3: LPDP, BIB, Beasiswa Unggulan, Fulbright, Australia Awards, Chevening, MEXT, DAAD EPOS, Erasmus Mundus, dan syarat program Public Health. Ada cek kelayakan otomatis dari skormu.
- **Tempat tes & bimbel** di Indonesia (IIEF, ITC, IDP, British Council, IALF, lembaga kursus).

> Data beasiswa per 18 November 2026. Persyaratan berubah tiap siklus, jadi selalu cek pedoman resmi. Estimasi skor bukan skor resmi ETS/IELTS. Semua soal ditulis orisinal.

## Audio & mikrofon
Audio memakai suara TTS bawaan sistem. Tambahkan suara English di pengaturan OS (Windows: Speech; macOS: Spoken Content). Di Android suara sering tidak tersedia, jadi transkrip ditampilkan sebagai gantinya. Untuk IELTS, pilih aksen UK di pengaturan plugin. Rekaman speaking tidak dikirim ke mana pun.

## Pengembangan

```bash
npm ci
npm run build     # hasil di dist/ (main.js, manifest.json, styles.css)
npm test          # build + uji jsdom (semua layar, tipe soal, mock test, kunci jawaban)
```

Untuk mencoba di vault, salin isi `dist/` ke `<vault>/.obsidian/plugins/toefl-study-hub/`.

Pratinjau tampilan tanpa Obsidian: lihat petunjuk di `test/preview/screenshots.py`.

Struktur kode:

| Folder/berkas | Isi |
| --- | --- |
| `src/main.js` | Kelas plugin, perintah, pengaturan, pemasangan catatan |
| `src/view.js` | Router layar + dok MedPro |
| `src/screens/` | Beranda, latihan, runner soal, mock, IELTS, beasiswa, game, dll. |
| `src/content/` | Bank materi (kosakata, soal TOEFL/IELTS, info beasiswa) |
| `src/dotmatrix.js`, `src/dock.js` | Layar dot-matrix, dok, Pomodoro |
| `src/styles.css` | Gaya Klasik + tema MedPro (`.tsh-ui-medpro`) |
| `release/toefl-study-hub/` | Hasil build siap-pasang (main.js, manifest.json, styles.css) |

## Merilis versi baru

```bash
npm version minor          # menaikkan versi di package.json, manifest.json, versions.json + membuat tag
git push && git push --tags
```

`npm run build` juga memperbarui folder `release/toefl-study-hub/`; commit folder itu bersama perubahan kode. Workflow **Release** di GitHub Actions otomatis menguji, membangun, lalu membuat Release berisi `main.js`, `manifest.json`, `styles.css`, dan zip. BRAT membaca Release ini, jadi tag **harus sama persis** dengan versi manifest (tanpa huruf `v`).

## Lisensi
[MIT](LICENSE)

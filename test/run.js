const H = require("./harness");
const assert = require("assert");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const errors = [];
process.on("unhandledRejection", (e) => { errors.push("unhandledRejection: " + (e && e.stack || e)); });
const origErr = console.error;
console.error = (...a) => { errors.push("console.error: " + a.map((x) => (x && x.stack) || String(x)).join(" ")); };

function click(el) { el.dispatchEvent(new H.dom.window.MouseEvent("click", { bubbles: true })); }
function key(k) { document.dispatchEvent(new H.dom.window.KeyboardEvent("keydown", { key: k, bubbles: true })); }
function byText(root, sel, re) { return [...root.querySelectorAll(sel)].find((b) => re.test(b.textContent) && !b.disabled); }
function noErr(view, label) { const e = view.contentEl.querySelector(".tsh-error"); if (e) throw new Error(label + ": " + e.textContent); }

async function answerLoop(view, label, maxSteps, opts) {
  opts = opts || {};
  for (let step = 0; step < (maxSteps || 400); step++) {
    await sleep(5);
    const root = view.contentEl;
    noErr(view, label);
    if (root.querySelector(".tsh-screen-results") || root.querySelector(".tsh-result-top") || root.querySelector(".tsh-mock-intro")) return step;
    const fb = root.querySelector(".tsh-feedback");
    if (fb) { const b = byText(fb, "button", /Lanjut|Lihat hasil/); if (b) { click(b); continue; } }
    const confirmBtn = () => byText(root, ".tsh-q-actions button", /Periksa|Berikutnya/);
    const opt = root.querySelector(".tsh-opts .tsh-opt:not(:disabled)");
    if (opt) {
      const opts2 = [...root.querySelectorAll(".tsh-opts .tsh-opt")];
      const cur = view.currentItem;
      click(opts2[opts.correct ? cur.answer : Math.floor(Math.random() * opts2.length)]);
      const c = confirmBtn(); if (c) click(c); continue;
    }
    const ti = root.querySelector(".tsh-type-input:not(:disabled)");
    if (ti && confirmBtn()) { ti.value = opts.correct ? view.currentItem.answer.replace("will not", "won't") : "has gone"; click(confirmBtn()); continue; }
    const irr = root.querySelectorAll(".tsh-irr-inputs input:not(:disabled)");
    if (irr.length && confirmBtn()) { const it = view.currentItem; irr[0].value = opts.correct ? it.v2.split("/").pop() : "goed"; irr[1].value = opts.correct ? it.v3.split("/")[0] : "x"; click(confirmBtn()); continue; }
    const seg = root.querySelector(".tsh-err-seg");
    if (seg && !root.querySelector(".tsh-err-seg.is-correct")) { const segs = [...root.querySelectorAll(".tsh-err-seg")]; click(opts.correct ? segs["ABCD".indexOf(view.currentItem.answer)] : seg); const c = confirmBtn(); if (c) { click(c); continue; } }
    const ctw = root.querySelectorAll(".tsh-ctw-input:not(:disabled)");
    if (ctw.length && confirmBtn()) { ctw.forEach((i) => (i.value = "ab")); if (opts.correct) { const parts = [...root.querySelectorAll(".tsh-ctw-word")]; parts.forEach((p) => {}); } click(confirmBtn()); continue; }
    const pool = root.querySelectorAll(".tsh-bas-pool .tsh-chunk");
    if (pool.length) {
      if (opts.correct) { const ans = view.currentItem.answer.split(" / ").map((c) => c.replace(/[.?!]$/, "")); const placedN = root.querySelectorAll(".tsh-bas-answer .tsh-chunk").length; const want = ans[placedN]; const b = [...pool].find((p) => p.textContent.replace(/^\d+/, "") === want); click(b || pool[0]); }
      else click(pool[0]);
      continue;
    }
    if (root.querySelector(".tsh-bas-answer") && confirmBtn()) { click(confirmBtn()); continue; }
    const dict = root.querySelector(".tsh-dict-area:not(:disabled)");
    if (dict && confirmBtn()) { dict.value = opts.correct ? view.currentItem.sentence : "the library is on your left"; click(confirmBtn()); continue; }
    const self = root.querySelector(".tsh-selfrate button:not(:disabled)");
    if (self) { click(self); continue; }
    const cueStart = byText(root, "button", /Mulai bicara sekarang/);
    if (cueStart) { click(cueStart); continue; }
    const save = byText(root, "button", /Simpan penilaian|Simpan nilai|Simpan band/) || (root.querySelector(".tsh-rubric") && byText(root, ".tsh-q-actions button", /Berikutnya/));
    if (save) { click(save); continue; }
    const wa = root.querySelector(".tsh-write-area:not(:disabled)");
    if (wa) { wa.value = "Dear Ms. Park, I believe this idea is important because it would attract new members. For example, students could join easily. However, we need a budget. Therefore, I suggest a photo walk. In addition, it is feasible and inexpensive. Kelly makes a good point. Best regards, Andi"; wa.dispatchEvent(new H.dom.window.Event("input")); const b = byText(root, "button", /Selesai menulis|Kirim & lanjut/); click(b); continue; }
    const skipRec = byText(root, "button", /Lewati rekaman/);
    if (skipRec) { click(skipRec); continue; }
    const startSec = byText(root, "button", /Mulai bagian ini/);
    if (startSec) return step;
    await sleep(30);
  }
  throw new Error(label + ": tidak selesai, HTML: " + view.contentEl.textContent.slice(0, 400));
}

(async () => {
  const P = require("../dist/main.js").default;
  const plugin = new P(H.app, require("../manifest.json"));
  await plugin.onload();
  const bank = plugin.bank;

  // ===== Validasi materi =====
  const ids = new Set(); let dup = [];
  for (const [t, items] of Object.entries(bank.types)) for (const it of items) { const k = t + ":" + it.id; if (ids.has(k)) dup.push(k); ids.add(k); }
  assert.deepStrictEqual(dup, [], "ID duplikat: " + dup.join(","));
  let mcq = 0;
  for (const [t, items] of Object.entries(bank.types)) for (const it of items) {
    if (it.kind === "mcq") {
      mcq++;
      const n = it.options.length;
      if (it.fixedOrder || t === "ieltsL" || t === "ieltsR") assert.ok(n >= 3 && n <= 10, it.id + " opsi " + n); else assert.ok(n === 4, it.id + " opsi != 4");
      assert.ok(it.answer >= 0 && it.answer < n, it.id + " jawaban di luar rentang");
      assert.strictEqual(new Set(it.options).size, n, it.id + " opsi duplikat");
      assert.ok(it.prompt, it.id + " tanpa prompt");
    }
    if (it.kind === "typein") assert.ok(it.answer && String(it.answer).trim(), it.id + " typein tanpa jawaban");
  }
  // errorid: cek 4 huruf A-D (parse manual)
  for (const it of bank.types.errorid) { const letters = [...it.sentence.matchAll(/\[([A-D]):/g)].map((m) => m[1]).join(""); assert.strictEqual(letters, "ABCD", it.id + " huruf " + letters); assert.ok("ABCD".includes(it.answer), it.id); }
  // ctw: rumpang
  const ctwCounts = bank.types.ctw.map((it) => { const tokens = it.text.slice(it.text.search(/[.!?]\s/) + 2).split(/\s+/); return Math.min(10, Math.floor(tokens.length / 2)); });
  assert.ok(ctwCounts.every((n) => n >= 10), "CTW kurang rumpang");
  // bas
  for (const it of bank.types.bas) assert.ok(it.answer.split(" / ").length >= 3, it.id + " potongan < 3");
  // distribusi jawaban MCQ
  const dist = [0, 0, 0, 0];
  for (const items of Object.values(bank.types)) for (const it of items) if (it.kind === "mcq" && it.options.length === 4) dist[it.answer]++;
  // latihan kosakata: kunci harus benar
  for (const it of bank.types.vocabMeaning) { const v = bank.vocab.find((x) => x.w === it.word); assert.strictEqual(it.options[it.answer], v.m, it.id + " kunci arti"); }
  for (const it of bank.types.vocabReverse) assert.strictEqual(it.options[it.answer], it.word, it.id + " kunci kebalikan");
  for (const it of bank.types.vocabCloze) { assert.ok(it.prompt.includes("_____"), it.id); assert.strictEqual(it.options[it.answer].toLowerCase(), it.word.toLowerCase(), it.id + " kunci cloze"); }
  for (const it of bank.types.vocabSyn) { const v = bank.vocab.find((x) => x.w === it.word); assert.ok(v.syn.toLowerCase().includes(it.options[it.answer].toLowerCase()), it.id + " kunci sinonim"); }
  // IELTS: isian harus ada di naskah/bacaan
  for (const g of bank.groups.ieltsL) for (const it of g.items) if (it.kind === "typein") { const sc = g.group.script.toLowerCase().replace(/-/g, " "); const ok = [it.answer].concat(it.alts).some((a) => sc.includes(String(a).toLowerCase().replace(/-/g, " "))); assert.ok(ok, it.id + " jawaban '" + it.answer + "' tidak ada di naskah"); }
  for (const g of bank.groups.ieltsR) for (const it of g.items) if (it.kind === "typein") { const tx = g.group.text.toLowerCase().replace(/-/g, " "); assert.ok([it.answer].concat(it.alts).some((a) => tx.includes(String(a).toLowerCase().replace(/-/g, " "))), it.id + " jawaban '" + it.answer + "' tidak ada di bacaan"); }
  for (const g of bank.groups.ieltsR) assert.ok(g.group.text.split(/\n\n+/).length >= 5, g.group.id + " paragraf kurang");
  const counts = Object.fromEntries(Object.entries(bank.types).map(([k, v]) => [k, v.length]));
  console.log("Materi:", { vocab: bank.vocab.length, idiom: bank.idioms.length, grammar: bank.grammar.length, mcq, ...counts });
  console.log("Distribusi kunci MCQ A/B/C/D:", dist.join("/"));

  // ===== Skor (lewat bundel) =====
  const sc = plugin.store.estimates.toString();
  // ===== Tampilan =====
  const view = await plugin.activateView();
  assert.ok(view.contentEl.textContent.includes("TOEFL Study Hub"), "beranda tidak tampil");
  for (const [n, p] of [["home", {}], ["decks", {}], ["practice", { skill: "listening" }], ["practice", { skill: "structure" }], ["practice", { skill: "reading" }], ["practice", { skill: "writing" }], ["practice", { skill: "speaking" }], ["mockMenu", {}], ["insights", {}], ["vocab", {}], ["grammar", { open: "sva" }], ["errors", {}], ["badges", {}], ["plan", {}], ["tenses", {}], ["tense", { id: "pres-perf" }], ["tense", { id: "pf-perf-cont" }], ["conjugator", {}], ["conjugator", { tense: "past-perf" }], ["irregularTable", {}], ["arena", {}], ["practice", { skill: "tense" }], ["practice", { skill: "vocab" }], ["ielts", {}], ["scholarships", {}], ["scholarships", { scope: "LN", level: "S3", ph: true }], ["scholarships", { scope: "DN" }], ["bimbel", {}]]) {
    view.go(n, p); await sleep(10); noErr(view, n);
  }
  // format iBT di beranda
  plugin.store.settings.format = "ibt"; view.go("home"); await sleep(5); noErr(view, "home-ibt");
  plugin.store.settings.format = "ielts"; view.go("home"); await sleep(5); noErr(view, "home-ielts"); view.go("insights"); await sleep(5); noErr(view, "insights-ielts"); view.go("plan"); await sleep(5); noErr(view, "plan-ielts");
  plugin.store.settings.format = "itp";
  // Tampilan MedPro: dok, dot-matrix, rak, Pomodoro, mode klasik
  view.go("home"); await sleep(5);
  assert.ok(view.contentEl.querySelector(".tsh-dock"), "dok MedPro tampil");
  assert.ok(view.contentEl.querySelectorAll(".tsh-dm circle").length > 50, "dot-matrix");
  assert.strictEqual(view.contentEl.querySelectorAll(".tsh-book").length, 12, "rak materi");
  for (const b of [...view.contentEl.querySelectorAll(".tsh-dock-btn")].map((x) => x.getAttribute("aria-label"))) {
    const btnEl = [...view.contentEl.querySelectorAll(".tsh-dock-btn")].find((x) => x.getAttribute("aria-label") === b);
    if (btnEl) { click(btnEl); await sleep(5); noErr(view, "dock " + b); }
  }
  view.go("home"); await sleep(5);
  click(view.contentEl.querySelector(".tsh-dock-pomo")); await sleep(5);
  assert.ok(plugin.pomo && plugin.pomo.running, "pomodoro berjalan");
  click(view.contentEl.querySelector(".tsh-dock-pomo"));
  for (const bk of [...view.contentEl.querySelectorAll(".tsh-book")].map((x, i) => i)) { view.go("home"); await sleep(3); click(view.contentEl.querySelectorAll(".tsh-book")[bk]); await sleep(5); noErr(view, "buku " + bk); }
  plugin.store.settings.ui = "classic"; view.go("home"); await sleep(5);
  assert.ok(!view.contentEl.querySelector(".tsh-dock") && view.contentEl.classList.contains("tsh-ui-classic"), "mode klasik");
  plugin.store.settings.ui = "medpro";
  console.log("Tampilan MedPro: dok, dot-matrix, rak, Pomodoro, mode klasik OK");
  // Beasiswa: cek kelayakan otomatis
  view.go("scholarships", {}); await sleep(10);
  const inps = view.contentEl.querySelectorAll(".tsh-myscore-row input");
  inps[2].value = "6.5"; inps[2].dispatchEvent(new H.dom.window.Event("input")); await sleep(5);
  const okN = view.contentEl.querySelectorAll(".tsh-req-ok").length, shortN = view.contentEl.querySelectorAll(".tsh-req-short").length;
  console.log("Beasiswa · IELTS 6.5 → memenuhi", okN, "jalur, kurang", shortN, "jalur");
  assert.ok(okN >= 10 && shortN === 2, "cek kelayakan beasiswa");
  inps[2].value = ""; inps[2].dispatchEvent(new H.dom.window.Event("input"));
  view.go("bimbel"); await sleep(5);
  const bs = view.contentEl.querySelector(".tsh-sticky input"); bs.value = "pare"; bs.dispatchEvent(new H.dom.window.Event("input")); await sleep(5);
  assert.strictEqual(view.contentEl.querySelectorAll(".tsh-course").length, 1, "pencarian bimbel");
  // kalkulator band IELTS
  view.go("ielts", {}); await sleep(5);
  const calcIn = [...view.contentEl.querySelectorAll(".tsh-myscore-row input")];
  calcIn[0].value = "30"; calcIn[0].dispatchEvent(new H.dom.window.Event("input"));
  ["7", "6.5", "6", "6.5"].forEach((v, i) => { calcIn[2 + i].value = v; calcIn[2 + i].dispatchEvent(new H.dom.window.Event("input")); });
  const outs = [...view.contentEl.querySelectorAll(".tsh-band-out")].map((x) => x.textContent);
  console.log("Kalkulator:", outs.join(" | "));
  assert.ok(outs[0].includes("Listening 7.0") && outs[1].includes("Overall band: 6.5"), "kalkulator band");

  // ===== Flashcard =====
  for (const mode of ["en-id", "id-en", "listen", "dict"]) {
    view.go("review", { deck: "all", mode }); await sleep(20); noErr(view, "review " + mode);
    for (let i = 0; i < 6; i++) {
      const di = view.contentEl.querySelector(".tsh-dict-input"); if (di) di.value = "abandon";
      key(" "); await sleep(230);
      key(String(1 + (i % 4))); await sleep(260);
    }
  }
  const reviewed = plugin.store.data.reviews.length;
  assert.ok(reviewed >= 20, "ulasan tercatat: " + reviewed);
  view.go("review", { deck: "topic:Biologi & Kesehatan", mode: "en-id", cram: true }); await sleep(10); key(" "); await sleep(230); key("3"); await sleep(260); noErr(view, "cram");
  view.go("review", { deck: "irregular", mode: "en-id" }); await sleep(10); key(" "); await sleep(230); key("3"); await sleep(260); noErr(view, "irregular deck");
  // ===== Konjugator interaktif =====
  view.go("conjugator", {}); await sleep(10);
  const vin = view.contentEl.querySelector(".tsh-conj-verb");
  for (const v of ["go", "study", "be", "123"]) { vin.value = v; vin.dispatchEvent(new H.dom.window.Event("input")); await sleep(5); noErr(view, "conj " + v); }
  vin.value = "write"; vin.dispatchEvent(new H.dom.window.Event("input"));
  for (const lbl of [/Negatif/, /Pertanyaan/, /Pasif/]) { click(byText(view.contentEl, ".tsh-chip", lbl)); await sleep(5); }
  const cellTxt = view.contentEl.querySelector(".tsh-conj-cell .tsh-conj-sent").textContent;
  console.log("Konjugator (neg+tanya+pasif, Simple Present):", cellTxt);
  view.go("tense", { id: "past-cont" }); await sleep(10); click(byText(view.contentEl, "button", /Putar ulang animasi/)); noErr(view, "tense replay");

  // ===== Latihan semua tipe (praktik & ujian) =====
  for (const type of Object.keys(bank.types)) {
    const items = bank.buildSet(type, plugin.store);
    view.go("runner", { title: type, items, mode: "practice", type });
    const steps = await answerLoop(view, "praktik " + type);
    assert.ok(view.contentEl.querySelector(".tsh-result-top"), type + " tanpa hasil");
  }
  for (const type of ["itpA", "structure", "errorid", "reading", "lcr", "bas", "ctw", "daily", "dict", "talk", "ieltsL", "ieltsR", "vocabSyn", "ieltsW1", "ieltsS2"]) {
    const items = bank.buildSet(type, plugin.store);
    view.go("runner", { title: type, items, mode: "exam", timeLimit: 600, type });
    await answerLoop(view, "ujian " + type);
  }
  // timeout ujian
  view.go("runner", { title: "timeout", items: bank.buildSet("structure", plugin.store), mode: "exam", timeLimit: 0.05, type: "structure" });
  await sleep(700); assert.ok(view.contentEl.querySelector(".tsh-result-top"), "timeout tidak mengakhiri sesi");

  // ===== Mock test =====
  for (const kind of ["itp-mini", "ibt", "itp-full", "ielts"]) {
    view.go("mock", { kind });
    for (let s = 0; s < 4; s++) {
      await sleep(10);
      const start = byText(view.contentEl, "button", /Mulai bagian ini/);
      if (!start) break;
      click(start); await sleep(10);
      await answerLoop(view, "mock " + kind + " s" + s, 800, { correct: kind === "itp-full" });
    }
    await sleep(10);
    assert.ok(view.contentEl.textContent.includes("Skor perkiraan"), "mock " + kind + " tanpa skor akhir: " + view.contentEl.textContent.slice(0, 200));
    console.log("Mock", kind, "→", view.contentEl.querySelector(".tsh-big").textContent);
  }

  // mock ITP penuh, semua benar → harus 677
  view.go("mock", { kind: "itp-full" });
  for (let s = 0; s < 3; s++) { await sleep(10); click(byText(view.contentEl, "button", /Mulai bagian ini/)); await sleep(10); await answerLoop(view, "full-correct", 900, { correct: true }); }
  await sleep(10);
  const fullScore = view.contentEl.querySelector(".tsh-big").textContent;
  console.log("ITP penuh semua benar →", fullScore);
  assert.strictEqual(fullScore, "677");
  // Latihan BAS benar semua
  view.go("runner", { title: "bas", items: bank.buildSet("bas", plugin.store), mode: "practice", type: "bas" });
  await answerLoop(view, "bas-correct", 400, { correct: true });
  assert.ok(view.contentEl.textContent.includes("10 / 10 benar"), "BAS benar semua: " + view.contentEl.querySelector(".tsh-h2").textContent);
  // ===== IELTS L/R & kosakata benar semua =====
  for (const type of ["ieltsL", "ieltsR", "vocabMeaning", "vocabReverse", "vocabSyn", "vocabCloze"]) {
    for (let rep = 0; rep < (type.startsWith("ielts") ? 3 : 1); rep++) {
      const items = bank.buildSet(type, plugin.store);
      view.go("runner", { title: type, items, mode: "practice", type });
      await answerLoop(view, "correct " + type, 400, { correct: true });
      const h2 = view.contentEl.querySelector(".tsh-h2").textContent;
      assert.ok(new RegExp("^" + items.length + " / " + items.length).test(h2), type + " benar semua: " + h2);
    }
  }
  console.log("Estimasi IELTS setelah L/R benar:", JSON.stringify(plugin.store.estimates().ielts.listening), JSON.stringify(plugin.store.estimates().ielts.reading));
  // ===== Tense benar semua =====
  for (const type of ["tenseFill", "tenseType", "tenseId", "tenseSignal", "irregular"]) {
    view.go("runner", { title: type, items: bank.buildSet(type, plugin.store), mode: "practice", type });
    await answerLoop(view, "tense-correct " + type, 400, { correct: true });
    const h2 = view.contentEl.querySelector(".tsh-h2").textContent;
    assert.ok(/^10 \/ 10/.test(h2), type + " benar semua: " + h2);
  }
  // ===== Arena game =====
  const realNow = Date.now;
  for (const g of ["kilat", "tensedash", "irrush"]) {
    view.go("game", { id: g }); await sleep(20); noErr(view, g);
    for (let k = 0; k < 5; k++) { const o = view.contentEl.querySelector(".tsh-game-opt"); if (o) click(o); await sleep(1200); }
    Date.now = () => realNow() + 70000; await sleep(400); Date.now = realNow;
    assert.ok(view.contentEl.querySelector(".tsh-game-over"), g + " tidak selesai");
  }
  { // match: pasangkan semua
    view.go("game", { id: "match" }); await sleep(20);
    for (let r = 0; r < 3; r++) {
      const tiles = [...view.contentEl.querySelectorAll(".tsh-match-tile.is-en")];
      for (const t of tiles) { const v = bank.vocab.find((x) => x.w === t.textContent); const idt = [...view.contentEl.querySelectorAll(".tsh-match-tile.is-id:not(.is-done)")].find((x) => x.textContent === v.m); click(t); click(idt); }
      await sleep(600);
    }
    assert.ok(view.contentEl.querySelector(".tsh-game-over"), "match tidak selesai");
  }
  { // scramble: ketik jawaban
    view.go("game", { id: "scramble" }); await sleep(20);
    for (let k = 0; k < 10; k++) {
      const hint = view.contentEl.querySelector(".tsh-scr-hint"); if (!hint) break;
      const letters = [...view.contentEl.querySelectorAll(".tsh-scr-letter")].map((t) => t.textContent).sort().join("");
      const v = bank.vocab.find((x) => x.m === hint.textContent && x.w.split("").sort().join("") === letters);
      for (const ch of v.w) key(ch);
      await sleep(800);
    }
    assert.ok(view.contentEl.querySelector(".tsh-game-over"), "scramble tidak selesai");
  }
  { // spelling: 3 kali salah
    view.go("game", { id: "spelling" }); await sleep(250);
    for (let k = 0; k < 3; k++) { const inp = view.contentEl.querySelector(".tsh-spell-input"); inp.value = "zzz"; click(byText(view.contentEl, "button", /Periksa/)); await sleep(1600); }
    assert.ok(view.contentEl.querySelector(".tsh-game-over"), "spelling tidak selesai");
  }
  console.log("Rekor game:", JSON.stringify(plugin.store.data.best));
  // ===== Wawasan dengan data =====
  view.go("insights"); await sleep(10); noErr(view, "insights-data");
  view.go("home"); await sleep(10); noErr(view, "home-data");
  view.go("errors"); await sleep(10); noErr(view, "errors-data");
  view.go("badges"); await sleep(10); noErr(view, "badges-data");
  const est = plugin.store.estimates();
  console.log("Estimasi ITP:", est.itp.total, est.itp.L.scaled, est.itp.S.scaled, est.itp.R.scaled, "| iBT:", est.ibt.total, "| IELTS:", est.ielts.overall, est.ielts.partial, "| XP:", plugin.store.data.xp, "| lencana:", Object.keys(plugin.store.data.badges).join(","));

  // ===== Vault & blok kode =====
  await plugin.installContent();
  const made = [...H.files.keys()].filter((p) => p.startsWith("TOEFL/"));
  console.log("File materi terpasang:", made.length);
  H.files.set("Catatan/kartu.md", { content: "---\ntags:\n  - toefl-cards\n---\n# Uji\n\nmitigate :: mengurangi\nubiquitous ::: ada di mana-mana\nThe data {{corroborate|verb}} the {{theory}}.\n\nSebutkan 2 hal\n?\n- satu\n- dua\n" });
  plugin.vaultCardsLoaded = false;
  const vc = await plugin.loadVaultCards();
  console.log("Kartu vault:", vc.length, vc.map((c) => c.kind).join(","));
  assert.ok(vc.length >= 7, "kartu vault terbaca");
  view.go("review", { deck: "vault", mode: "en-id" }); await sleep(10); key(" "); key("3"); noErr(view, "vault review");
  for (const [n, src] of [["toefl-stats", ""], ["toefl-audio", "W: Hello there\nM: Hi!"], ["toefl-quiz", "Q?\n- [ ] a\n- [x] b\nExpl"]]) {
    const host = document.createElement("div"); plugin.processors[n](src, host, {}); assert.ok(host.childElementCount, n + " kosong");
    if (n === "toefl-quiz") { click(host.querySelector(".tsh-opt")); assert.ok(host.querySelector(".tsh-quiz-fb").textContent.length > 0); }
  }
  await plugin.exportErrors();
  assert.ok(H.files.has("TOEFL/Buku Kesalahan.md"));
  plugin.settingTab.display();
  plugin.addCardFromSelection("abandon", "They had to abandon the project.");
  const m = H.Modal.last; const save = [...m.contentEl.querySelectorAll("button")].find((b) => /Simpan/.test(b.textContent)); click(save); await sleep(10);
  await sleep(50); const ks = H.files.get("TOEFL/Kartu Saya.md").content; assert.ok(ks.includes("abandon :: meninggalkan"), "kartu tersimpan: " + ks.slice(-200) + " notices: " + H.notices.slice(-3));
  // perintah
  for (const c of plugin.cmds) { if (c.callback) { await c.callback(); await sleep(5); } else if (c.editorCallback) c.editorCallback({ getSelection: () => "abandon", getLine: () => "abandon the plan", getCursor: () => ({ line: 0 }) }); }
  await sleep(50);
  noErr(H.getActive(), "commands");
  await plugin.store.flush();
  const size = JSON.stringify(plugin._data).length;
  console.log("Ukuran data tersimpan:", (size / 1024).toFixed(1), "KB · attempts", plugin.store.data.attempts.length, "· TTS ucapan", H.spoken.length);
  await plugin.onunload();
  const real = errors.filter((e) => !/Not implemented/.test(e));
  if (real.length) { origErr("ERRORS:\n" + real.slice(0, 10).join("\n")); process.exit(1); }
  console.log("SEMUA UJI LULUS");
  process.exit(0);
})().catch((e) => { origErr("GAGAL:", e && e.stack || e); origErr(errors.slice(0, 5).join("\n")); process.exit(1); });

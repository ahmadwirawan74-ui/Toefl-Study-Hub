import { Plugin, Notice, Modal, PluginSettingTab, Setting, TFile, TFolder, normalizePath, getAllTags, MarkdownView } from "obsidian";
import { Store, DEFAULT_SETTINGS } from "./store";
import { Bank } from "./bank";
import { TTS } from "./tts";
import { HubView, VIEW_TYPE } from "./view";
import { parseNoteCards } from "./vaultcards";
import { el, btn, iconEl, dayKey, hash, pct } from "./util";
import { startSet } from "./screens/practice";
import { GRAMMAR } from "./content/grammar";
import { TENSES } from "./content/tenses";
import { beep } from "./media";
import { confetti } from "./fx";
import { SCHOLARSHIPS, PH_PROGRAMS, TEST_CENTERS, PREP_COURSES, PREP_TIPS, INFO_ASOF } from "./content/info";

export default class ToeflStudyHub extends Plugin {
  async onload() {
    this.store = new Store(this);
    await this.store.load();
    this.bank = new Bank();
    this.tts = new TTS(() => this.store.settings);
    this.vaultCards = [];
    this.vaultCardsLoaded = false;
    this.pendingRoute = null;
    this.lastMode = "en-id";
    this._cardMap = null;

    this.registerView(VIEW_TYPE, (leaf) => new HubView(leaf, this));
    this.addRibbonIcon("graduation-cap", "TOEFL Study Hub", () => this.activateView());

    this.addCommand({ id: "open-hub", name: "Buka TOEFL Study Hub", callback: () => this.activateView() });
    this.addCommand({ id: "start-review", name: "Mulai ulasan flashcard", callback: () => this.activateView({ name: "review", params: { deck: "all", mode: this.lastMode } }) });
    this.addCommand({ id: "quick-practice", name: "Latihan cepat: skill terlemah", callback: () => this.withView((v) => this.quickPractice(this.weakestSkill().skill, this.lightCtx(v))) });
    this.addCommand({ id: "mock-itp", name: "Mulai mock test ITP Mini", callback: () => this.activateView({ name: "mock", params: { kind: "itp-mini" } }) });
    this.addCommand({ id: "mock-itp-full", name: "Mulai mock test ITP Penuh", callback: () => this.activateView({ name: "mock", params: { kind: "itp-full" } }) });
    this.addCommand({ id: "mock-ibt", name: "Mulai simulasi iBT 2026", callback: () => this.activateView({ name: "mock", params: { kind: "ibt" } }) });
    this.addCommand({ id: "toggle-ui", name: "Ganti tampilan MedPro / Klasik", callback: () => { const st = this.store.settings; st.ui = (st.ui || "medpro") === "medpro" ? "classic" : "medpro"; this.store.save(); this.refreshViews(); new Notice("Tampilan: " + (st.ui === "medpro" ? "MedPro" : "Klasik")); } });
    this.addCommand({ id: "mock-ielts", name: "Mulai simulasi IELTS Academic", callback: () => this.activateView({ name: "mock", params: { kind: "ielts" } }) });
    this.addCommand({ id: "open-ielts", name: "Buka modul IELTS", callback: () => this.activateView({ name: "ielts", params: {} }) });
    this.addCommand({ id: "open-scholarships", name: "Buka info beasiswa & syarat bahasa", callback: () => this.activateView({ name: "scholarships", params: {} }) });
    this.addCommand({ id: "open-bimbel", name: "Buka tempat tes & bimbel", callback: () => this.activateView({ name: "bimbel", params: {} }) });
    this.addCommand({ id: "vocab-drill", name: "Latihan kosakata (10 soal)", callback: () => this.withView((v) => startSet(this.lightCtx(v), ["vocabMeaning", "vocabSyn", "vocabCloze", "vocabReverse"][Math.floor(Math.random() * 4)])) });
    this.addCommand({ id: "open-insights", name: "Buka dasbor wawasan", callback: () => this.activateView({ name: "insights", params: {} }) });
    this.addCommand({ id: "open-vocab", name: "Buka kamus kosakata", callback: () => this.activateView({ name: "vocab", params: {} }) });
    this.addCommand({ id: "open-tenses", name: "Buka peta 16 tense", callback: () => this.activateView({ name: "tenses", params: {} }) });
    this.addCommand({ id: "open-conjugator", name: "Buka konjugator", callback: () => this.activateView({ name: "conjugator", params: {} }) });
    this.addCommand({ id: "open-arena", name: "Buka Arena Game", callback: () => this.activateView({ name: "arena", params: {} }) });
    this.addCommand({
      id: "speak-selection", name: "Ucapkan teks terpilih (TTS)",
      editorCallback: (editor) => { const s = editor.getSelection() || editor.getLine(editor.getCursor().line); this.tts.speak(s.replace(/[#*_=>`[\]]/g, " ")); },
    });
    this.addCommand({ id: "stop-speech", name: "Hentikan suara", callback: () => this.tts.stop() });
    this.addCommand({
      id: "add-card", name: "Jadikan kata terpilih flashcard",
      editorCallback: (editor) => { const s = editor.getSelection().trim(); const line = editor.getLine(editor.getCursor().line); this.addCardFromSelection(s, line); },
    });
    this.addCommand({
      id: "lookup", name: "Cari arti kata terpilih",
      editorCallback: (editor) => this.lookup(editor.getSelection().trim()),
    });
    this.addCommand({ id: "install-content", name: "Pasang materi bacaan (grammar, kosakata, panduan) ke vault", callback: () => this.installContent() });

    this.addSettingTab(new HubSettingTab(this.app, this));

    this.statusEl = this.addStatusBarItem();
    this.statusEl.classList.add("tsh-status");
    this.statusEl.addEventListener("click", () => { const w = this.wordOfDay(); if (w) { this.tts.speak(w.w); new Notice(w.w + " (" + w.pos + "): " + w.m + (w.ex ? "\n" + w.ex : ""), 8000); } });
    this.updateStatus();
    this.registerInterval(window.setInterval(() => this.updateStatus(), 10 * 60 * 1000));

    this.registerMarkdownCodeBlockProcessor("toefl-stats", (src, elx) => this.renderStatsBlock(elx));
    this.registerMarkdownCodeBlockProcessor("toefl-audio", (src, elx) => this.renderAudioBlock(src, elx));
    this.registerMarkdownCodeBlockProcessor("toefl-quiz", (src, elx, c) => this.renderQuizBlock(src, elx, c));

    this.registerEvent(this.app.vault.on("modify", () => { this.vaultCardsLoaded = false; }));
    this.registerEvent(this.app.metadataCache.on("resolved", () => { this.vaultCardsLoaded = false; }));
  }

  async onunload() {
    this.tts.stop();
    await this.store.flush();
  }

  // ===== Navigasi =====
  refreshViews() {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE)) if (leaf.view && typeof leaf.view.refresh === "function") leaf.view.refresh();
  }
  async activateView(route) {
    const { workspace } = this.app;
    let leaf = workspace.getLeavesOfType(VIEW_TYPE)[0];
    if (!leaf) {
      this.pendingRoute = route || null;
      leaf = workspace.getLeaf("tab");
      await leaf.setViewState({ type: VIEW_TYPE, active: true });
    } else {
      if (leaf.loadIfDeferred) { try { await leaf.loadIfDeferred(); } catch (e) { /* abaikan */ } }
      if (!leaf.view || typeof leaf.view.go !== "function") {
        this.pendingRoute = route || null;
        await leaf.setViewState({ type: VIEW_TYPE, active: true });
      } else if (route) leaf.view.go(route.name, route.params);
    }
    workspace.revealLeaf(leaf);
    return leaf.view;
  }
  async withView(fn) { const v = await this.activateView(); if (v) fn(v); }
  lightCtx(view) { return { bank: this.bank, store: this.store, go: (n, p) => view.go(n, p), notify: (m) => this.notify(m) }; }
  openSettings() {
    try { this.app.setting.open(); this.app.setting.openTabById(this.manifest.id); } catch (e) { new Notice("Buka Pengaturan → Community plugins → TOEFL Study Hub"); }
  }
  notify(msg) { new Notice(msg); }
  confirm(msg) {
    return new Promise((resolve) => {
      const m = new Modal(this.app);
      m.titleEl.setText ? m.titleEl.setText("Konfirmasi") : (m.titleEl.textContent = "Konfirmasi");
      m.contentEl.append(el("p", { text: msg }), el("div", { cls: "tsh-row tsh-row-end" }, [
        btn("Batal", () => { resolve(false); m.close(); }, ""),
        btn("Ya", () => { resolve(true); m.close(); }, "mod-cta"),
      ]));
      m.onClose = () => resolve(false);
      m.open();
    });
  }

  afterActivity(extra) {
    const badges = this.store.checkBadges(extra);
    if (badges.length) confetti(120);
    badges.forEach((b) => new Notice("🏆 Lencana baru: " + b.name + " — " + b.desc, 6000));
    if (badges.length && this.store.settings.sounds) beep("done");
    const c = this.store.challenge();
    if (c.done && !c.claimed && this.store.settings.gamification) { this.store.claimChallenge(); new Notice("⚡ Tantangan harian selesai! +50 XP", 5000); }
    this.updateStatus();
  }

  updateStatus() {
    if (!this.statusEl) return;
    const w = this.wordOfDay();
    const st = this.store.streak();
    this.statusEl.textContent = (st.count ? "🔥" + st.count + " · " : "") + (w ? "✦ " + w.w : "");
    this.statusEl.title = w ? "Kata hari ini: " + w.w + " — " + w.m + " (klik untuk mendengar)" : "";
  }

  // ===== Kartu =====
  allBuiltinCards() {
    const irr = this.bank.irregular.map((v) => ({ kind: "vocab", id: v.id, w: v.v1 + " – " + v.v2 + " – " + v.v3, pos: "verb", m: v.m, ex: "", syn: "", topic: "Kata Kerja Tak Beraturan" }));
    return this.bank.vocab.map((v) => Object.assign({ kind: "vocab" }, v)).concat(this.bank.idioms.map((v) => Object.assign({ kind: "vocab" }, v)), irr);
  }
  deckList() {
    const topics = [...new Set(this.bank.vocab.map((v) => v.topic))];
    const decks = [{ id: "all", name: "Semua kosakata & idiom" }];
    topics.forEach((t) => decks.push({ id: "topic:" + t, name: "Kosakata · " + t }));
    decks.push({ id: "idiom", name: "Idiom & Ungkapan Lisan" });
    decks.push({ id: "irregular", name: "Kata Kerja Tak Beraturan (V1–V2–V3)" });
    decks.push({ id: "vault", name: "Kartu dari vault (#" + this.store.settings.cardTag + ")" });
    decks.push({ id: "leech", name: "Kartu bandel (sering lupa)" });
    return decks;
  }
  deckCards(id) {
    if (!this._builtin) this._builtin = this.allBuiltinCards();
    if (id === "all") return this._builtin.concat(this.vaultCards.map((c) => Object.assign({ kind: "note" }, c)));
    if (id === "idiom") return this._builtin.filter((c) => c.pos === "idiom");
    if (id === "irregular") return this._builtin.filter((c) => c.topic === "Kata Kerja Tak Beraturan");
    if (id === "vault") return this.vaultCards.map((c) => Object.assign({ kind: "note" }, c));
    if (id === "leech") return this.deckCards("all").filter((c) => { const s = this.store.data.cards[c.id]; return s && s.lapses >= 4; });
    if (id.startsWith("topic:")) { const t = id.slice(6); return this._builtin.filter((c) => c.topic === t); }
    return this._builtin;
  }
  cardById(id) {
    if (!this._cardMap || this._cardMapN !== this.vaultCards.length) {
      this._cardMap = new Map(this.deckCards("all").map((c) => [c.id, c]));
      this._cardMapN = this.vaultCards.length;
    }
    return this._cardMap.get(id);
  }
  countDeck(cards) {
    const now = Date.now();
    let due = 0, newCount = 0;
    for (const c of cards) { const s = this.store.data.cards[c.id]; if (!s || s.state === 0) newCount++; else if (s.due <= now) due++; }
    return { due, newCount };
  }
  cardCounts() {
    const c = this.countDeck(this.deckCards("all"));
    return { due: c.due, newAvail: Math.min(c.newCount, this.store.newLeftToday()) };
  }
  async loadVaultCards() {
    if (this.vaultCardsLoaded) return this.vaultCards;
    const tag = "#" + (this.store.settings.cardTag || "toefl-cards").replace(/^#/, "").toLowerCase();
    const out = [];
    for (const f of this.app.vault.getMarkdownFiles()) {
      const cache = this.app.metadataCache.getFileCache(f);
      if (!cache) continue;
      const tags = (getAllTags(cache) || []).map((t) => t.toLowerCase());
      if (!tags.some((t) => t === tag || t.startsWith(tag + "/"))) continue;
      try { const txt = await this.app.vault.cachedRead(f); out.push(...parseNoteCards(txt, f.path)); } catch (e) { console.error(e); }
    }
    this.vaultCards = out;
    this.vaultCardsLoaded = true;
    return out;
  }

  // ===== Latihan =====
  weakestSkill() {
    const fmt = this.store.settings.format;
    const skills = fmt === "itp" ? ["listening", "structure", "reading"] : ["reading", "listening", "writing", "speaking"];
    if (fmt === "ielts") {
      const ie = this.store.estimates().ielts;
      let best = null;
      for (const sk of skills) { const b = ie[sk]; const score = b.band == null ? -1 : b.band; if (!best || score < best.score) best = { skill: sk, acc: b.n ? b.acc : null, n: b.n, score }; }
      return best;
    }
    let best = null;
    for (const sk of skills) {
      const a = this.store.skillAccuracy(sk);
      const score = a.acc == null ? -1 : a.acc;
      if (!best || score < best.score) best = { skill: sk, acc: a.acc, n: a.n, score };
    }
    return best;
  }
  quickPractice(skill, ctx) {
    const fmt = this.store.settings.format;
    const map = fmt === "itp"
      ? { listening: ["itpA"], structure: ["structure", "errorid"], reading: ["reading"], writing: ["bas"], speaking: ["lar"], vocab: ["vocabMeaning", "vocabCloze"] }
      : fmt === "ielts"
        ? { listening: ["ieltsL"], structure: ["structure"], reading: ["ieltsR"], writing: ["ieltsW1", "ieltsW2"], speaking: ["ieltsS1", "ieltsS2"], vocab: ["vocabSyn", "vocabCloze"] }
        : { listening: ["lcr", "conv"], structure: ["structure"], reading: ["daily", "ctw", "academic"], writing: ["bas"], speaking: ["lar"], vocab: ["vocabSyn", "vocabMeaning"] };
    const opts = map[skill] || ["structure"];
    const type = opts[Math.floor(Math.random() * opts.length)];
    startSet(ctx, type);
  }

  wordOfDay() {
    const v = this.bank.vocab;
    if (!v.length) return null;
    return v[parseInt(hash("wotd" + dayKey()), 36) % v.length];
  }
  academicWordSet() {
    if (!this._acad) this._acad = new Set(this.bank.vocab.filter((v) => !v.w.includes(" ")).map((v) => v.w.toLowerCase()));
    return this._acad;
  }

  lookup(word) {
    if (!word) { new Notice("Pilih (blok) sebuah kata terlebih dahulu."); return; }
    const w = word.toLowerCase().replace(/[^a-z' -]/g, "").trim();
    const all = this.allBuiltinCards();
    const hit = all.find((v) => v.w.toLowerCase() === w) || all.find((v) => w.length > 3 && (w.startsWith(v.w.toLowerCase()) || v.w.toLowerCase().startsWith(w)));
    const m = new Modal(this.app);
    m.titleEl.textContent = word;
    if (hit) {
      m.contentEl.append(
        el("div", { cls: "tsh-row" }, [btn("", () => this.tts.speak(hit.w), "tsh-play", "play"), el("b", { text: hit.w }), el("span", { cls: "tsh-pos", text: " " + hit.pos })]),
        el("p", { text: hit.m }),
        hit.ex ? el("p", { cls: "tsh-example", text: hit.ex }) : null,
        hit.syn ? el("p", { cls: "tsh-muted", text: "Sinonim: " + hit.syn }) : null,
        el("p", { cls: "tsh-muted", text: "Topik: " + hit.topic }),
      );
    } else {
      m.contentEl.append(el("p", { text: "Kata ini belum ada di kamus bawaan (offline)." }), btn("Dengarkan", () => this.tts.speak(word), "", "play"), btn("Jadikan kartu", () => { m.close(); this.addCardFromSelection(word, ""); }, "mod-cta"));
    }
    m.open();
    this.tts.speak(hit ? hit.w : word);
  }

  addCardFromSelection(word, sentence) {
    if (!word) { new Notice("Blok kata atau frasa terlebih dahulu."); return; }
    const hit = this.allBuiltinCards().find((v) => v.w.toLowerCase() === word.toLowerCase());
    new AddCardModal(this.app, this, word, hit ? hit.m : "", (sentence || "").trim()).open();
  }

  async appendCard(front, back, context) {
    const folder = this.store.settings.contentFolder || "TOEFL";
    await this.ensureFolder(folder);
    const path = normalizePath(folder + "/Kartu Saya.md");
    let f = this.app.vault.getAbstractFileByPath(path);
    const line = front + " :: " + back + (context ? " — _" + context.replace(/::/g, ":") + "_" : "");
    if (!(f instanceof TFile)) {
      await this.app.vault.create(path, "---\ntags:\n  - " + this.store.settings.cardTag + "\n---\n# Kartu Saya\n\nKartu yang kamu simpan dari bacaan dan latihan.\n\n" + line + "\n");
    } else {
      const txt = await this.app.vault.read(f);
      await this.app.vault.modify(f, txt.replace(/\s*$/, "\n") + line + "\n");
    }
    this.vaultCardsLoaded = false;
    new Notice("Kartu disimpan ke " + path);
  }

  async ensureFolder(path) {
    const parts = normalizePath(path).split("/");
    let cur = "";
    for (const p of parts) {
      cur = cur ? cur + "/" + p : p;
      const f = this.app.vault.getAbstractFileByPath(cur);
      if (!f) { try { await this.app.vault.createFolder(cur); } catch (e) { /* mungkin sudah ada */ } }
    }
  }

  async saveRecording(blob, name, ext) {
    try {
      const folder = this.store.settings.recFolder || "TOEFL/Rekaman";
      await this.ensureFolder(folder);
      const d = new Date();
      const stamp = dayKey(d) + "-" + String(d.getHours()).padStart(2, "0") + String(d.getMinutes()).padStart(2, "0") + String(d.getSeconds()).padStart(2, "0");
      const path = normalizePath(folder + "/" + stamp + "-" + name + "." + (ext || "webm"));
      await this.app.vault.createBinary(path, await blob.arrayBuffer());
      new Notice("Rekaman disimpan: " + path);
    } catch (e) { new Notice("Gagal menyimpan rekaman: " + e.message); }
  }

  async saveWriting(it, text, h) {
    const folder = (this.store.settings.contentFolder || "TOEFL") + "/Writing";
    await this.ensureFolder(folder);
    const d = new Date();
    const label = { email: "Email", disc: "Diskusi", task1: "IELTS Task 1", task2: "IELTS Task 2" }[it.mode] || "Writing";
    const title = { email: "Write an Email", disc: "Academic Discussion", task1: "IELTS Writing Task 1", task2: "IELTS Writing Task 2" }[it.mode] || "Writing";
    const base = normalizePath(folder + "/" + dayKey(d) + " " + label + " " + it.id + " " + d.getHours() + d.getMinutes());
    const prompt = it.mode === "email" ? it.situation + "\n\n" + it.tasks.map((t) => "- " + t).join("\n")
      : it.mode === "task1" || it.mode === "task2" ? it.prompt + (it.chart ? "\n\n_Grafik: " + it.chart.title + "_" : "")
        : "**" + it.professor + ":** " + it.question + "\n\n" + it.posts.map((p) => "> **" + p.name + ":** " + p.text).join("\n>\n");
    const md = "---\ntags:\n  - toefl/writing\n---\n# " + title + "\n\n## Soal\n\n" + prompt + "\n\n## Jawabanku (" + h.words + " kata)\n\n" + text + "\n\n## Analisis otomatis: " + h.score.toFixed(1) + " / 5\n\n" + h.notes.map((n) => "- " + n).join("\n") + "\n\n## " + (it.sample ? "Contoh jawaban" : "Kerangka jawaban") + "\n\n" + (it.sample || it.outline || "") + "\n";
    let path = base + ".md", i = 2;
    while (this.app.vault.getAbstractFileByPath(path)) path = base + " (" + i++ + ").md";
    await this.app.vault.create(path, md);
    new Notice("Tulisan disimpan ke " + path);
  }

  async exportErrors() {
    const ids = Object.keys(this.store.data.errors).filter((id) => this.bank.get(id));
    const lines = ["# Buku Kesalahan TOEFL", "", "Diekspor " + new Date().toLocaleString("id-ID") + ". Soal pilihan ganda di bawah bisa dikerjakan langsung (blok `toefl-quiz`).", ""];
    for (const id of ids) {
      const it = this.bank.get(id);
      if (it.kind === "mcq") {
        if (it.group && it.group.kind === "passage") lines.push("> Dari bacaan: **" + it.group.title + "**");
        if (it.script || (it.group && it.group.script)) lines.push("> Listening — skrip: " + (it.script || it.group.script).replace(/\n/g, " / "));
        lines.push("```toefl-quiz", it.prompt, ...it.options.map((o, i) => "- [" + (i === it.answer ? "x" : " ") + "] " + o), it.explanation || "", "```", "");
      } else if (it.kind === "errorid") {
        lines.push("- " + it.sentence.replace(/\[([A-D]):([^\]]+)\]/g, "_$2_ ($1)") + " → salah: **" + it.answer + "**. " + it.explanation, "");
      } else if (it.kind === "bas") lines.push("- " + it.context + " → " + it.answer.replace(/ \/ /g, " "), "");
      else if (it.kind === "dict") lines.push("- Dikte: " + it.sentence, "");
      else if (it.kind === "ctw") lines.push("- Complete the Words: " + it.text, "");
    }
    const folder = this.store.settings.contentFolder || "TOEFL";
    await this.ensureFolder(folder);
    const path = normalizePath(folder + "/Buku Kesalahan.md");
    const f = this.app.vault.getAbstractFileByPath(path);
    if (f instanceof TFile) await this.app.vault.modify(f, lines.join("\n")); else await this.app.vault.create(path, lines.join("\n"));
    new Notice("Diekspor ke " + path);
    this.app.workspace.openLinkText(path, "", true);
  }

  async installContent() {
    const root = this.store.settings.contentFolder || "TOEFL";
    let made = 0, skipped = 0;
    const write = async (rel, content) => {
      const path = normalizePath(root + "/" + rel);
      if (this.app.vault.getAbstractFileByPath(path)) { skipped++; return; }
      const dir = path.split("/").slice(0, -1).join("/");
      if (dir) await this.ensureFolder(dir);
      await this.app.vault.create(path, content);
      made++;
    };
    await write("Panduan TOEFL Study Hub.md", GUIDE(this.store.settings.cardTag));
    await write("Dasbor.md", "# Dasbor TOEFL\n\n```toefl-stats\n```\n\nBuka plugin lewat ikon topi wisuda di ribbon atau perintah **Buka TOEFL Study Hub**.\n");
    await write("Kartu Saya.md", "---\ntags:\n  - " + this.store.settings.cardTag + "\n---\n# Kartu Saya\n\nTulis kartu sendiri di sini. Contoh:\n\nmitigate :: mengurangi dampak\nubiquitous ::: ada di mana-mana\nThe theory was {{corroborated|verb}} by new evidence.\n\nSebutkan 3 tipe soal Reading ITP\n?\n- Main idea\n- Detail\n- Vocabulary in context\n");
    await write("Beasiswa & Syarat Bahasa.md", scholarshipNote());
    await write("Tempat Tes & Bimbel.md", bimbelNote());
    for (let i = 0; i < GRAMMAR.length; i++) {
      const g = GRAMMAR[i];
      const qs = (this.bank.types.structure || []).filter((x) => x.topic === g.id).slice(0, 3);
      const quiz = qs.length ? "\n## Latihan cepat\n\n" + qs.map((q) => "```toefl-quiz\n" + q.prompt + "\n" + q.options.map((o, k) => "- [" + (k === q.answer ? "x" : " ") + "] " + o).join("\n") + "\n" + q.explanation + "\n```").join("\n\n") + "\n" : "";
      await write("Grammar/" + String(i + 1).padStart(2, "0") + " " + g.name.replace(/[\\/:*?"<>|]/g, "-") + ".md",
        "---\ntags:\n  - toefl/grammar\n---\n# " + g.name + "\n\n" + g.explain + "\n\n## Aturan\n\n" + g.rules.map((r) => "- " + r).join("\n") + "\n\n## Contoh\n\n| Salah | Benar |\n| --- | --- |\n" + g.examples.map(([w, r]) => "| " + w + " | " + r + " |").join("\n") + "\n" + quiz);
    }
    for (let i = 0; i < TENSES.length; i++) {
      const T = TENSES[i];
      const qs = (this.bank.types.tenseFill || []).filter((x) => x.topic === T.id).slice(0, 3);
      const quiz = qs.length ? "\n## Latihan cepat\n\n" + qs.map((q) => "```toefl-quiz\n" + q.prompt + "\n" + q.options.map((o, k) => "- [" + (k === q.answer ? "x" : " ") + "] " + o).join("\n") + "\n" + q.explanation + "\n```").join("\n\n") + "\n" : "";
      await write("Tense/" + String(i + 1).padStart(2, "0") + " " + T.name + ".md",
        "---\ntags:\n  - toefl/tense\n---\n# " + T.name + "\n\n_" + T.idName + "_\n\n## Rumus\n\n| | Rumus |\n| --- | --- |\n| (+) | " + T.formula.pos + " |\n| (−) | " + T.formula.neg + " |\n| (?) | " + T.formula.q + " |\n" + (T.formula.nominal ? "| Nominal | " + T.formula.nominal + " |\n" : "") +
        "\n## Kapan dipakai\n\n" + T.uses.map((u) => "- " + u).join("\n") + "\n\n## Kata penanda waktu\n\n" + T.signals.map((x) => "`" + x + "`").join(" · ") +
        "\n\n## Contoh (klik putar)\n\n```toefl-audio\n" + T.examples.map(([en]) => en).join("\n") + "\n```\n\n" + T.examples.map(([en, idn]) => "- " + en + " — _" + idn + "_").join("\n") +
        "\n\n## Kesalahan umum\n\n| Salah | Benar | Catatan |\n| --- | --- | --- |\n" + T.mistakes.map(([w, r, n]) => "| " + w + " | " + r + " | " + n + " |").join("\n") + "\n\n> " + T.tip + "\n" + quiz);
    }
    await write("Tense/Kata Kerja Tak Beraturan.md", "---\ntags:\n  - toefl/tense\n---\n# Kata Kerja Tak Beraturan\n\n| V1 | V2 | V3 | Arti | Pola |\n| --- | --- | --- | --- | --- |\n" + this.bank.irregular.map((v) => "| **" + v.v1 + "** | " + v.v2 + " | " + v.v3 + " | " + v.m + " | " + v.pattern + " |").join("\n") + "\n");
    const topics = {};
    this.bank.vocab.forEach((v) => (topics[v.topic] = topics[v.topic] || []).push(v));
    for (const [t, vs] of Object.entries(topics)) {
      await write("Kosakata/" + t.replace(/[\\/:*?"<>|&]/g, "-") + ".md",
        "---\ntags:\n  - toefl/kosakata\n---\n# Kosakata · " + t + "\n\n" + vs.length + " kata. Blok kata lalu jalankan perintah **Ucapkan teks terpilih** untuk mendengar.\n\n| Kata | Kelas | Arti | Contoh |\n| --- | --- | --- | --- |\n" + vs.map((v) => "| **" + v.w + "** | " + v.pos + " | " + v.m + " | " + v.ex + " |").join("\n") + "\n");
    }
    await write("Kosakata/Idiom & Ungkapan Lisan.md", "---\ntags:\n  - toefl/kosakata\n---\n# Idiom & Ungkapan Lisan\n\n| Ungkapan | Arti | Contoh |\n| --- | --- | --- |\n" + this.bank.idioms.map((v) => "| **" + v.w + "** | " + v.m + " | " + v.ex + " |").join("\n") + "\n");
    new Notice("Materi terpasang di folder " + root + ": " + made + " catatan baru" + (skipped ? ", " + skipped + " sudah ada (tidak ditimpa)" : "") + ".", 8000);
  }

  // ===== Blok kode =====
  renderStatsBlock(host) {
    host.classList.add("tsh-root", "tsh-block");
    const draw = () => {
      host.replaceChildren();
      const s = this.store.settings, est = this.store.estimates(), st = this.store.streak(), cc = this.cardCounts(), lv = this.store.level();
      const hl = this.store.headline();
      const box = el("div", { cls: "tsh-mini-dash" }, [
        mini("Estimasi " + hl.name, hl.val ? hl.show(hl.val) : "—"),
        mini("Streak", st.count + " hari"),
        mini("Kartu jatuh tempo", String(cc.due)),
        mini("XP hari ini", (this.store.day().xp || 0) + "/" + s.dailyXp),
        mini("Level", String(lv.level)),
      ]);
      host.append(box, el("div", { cls: "tsh-row" }, [btn("Buka Study Hub", () => this.activateView(), "mod-cta tsh-btn-small"), btn("Ulas kartu", () => this.activateView({ name: "review", params: { deck: "all", mode: this.lastMode } }), "tsh-btn-small")]));
    };
    draw();
  }
  renderAudioBlock(src, host) {
    host.classList.add("tsh-root", "tsh-block");
    const lines = src.split("\n").map((l) => l.trim()).filter(Boolean);
    const box = el("div", { cls: "tsh-audio-block" });
    if (lines.some((l) => /^[WMPRN]:/.test(l))) {
      box.append(el("div", { cls: "tsh-row" }, [btn("Putar dialog", () => this.tts.speakScript(lines.join("\n")), "mod-cta tsh-btn-small", "play"), btn("Stop", () => this.tts.stop(), "tsh-btn-small", "stop")]));
    }
    lines.forEach((l) => box.append(el("div", { cls: "tsh-audio-row" }, [el("button", { cls: "tsh-play tsh-play-sm", on: { click: () => this.tts.speak(l.replace(/^[WMPRN]:\s*/, "")) } }, [iconEl("play", 12)]), el("span", { text: l })])));
    host.append(box);
  }
  renderQuizBlock(src, host) {
    host.classList.add("tsh-root", "tsh-block");
    const blocks = src.split(/\n\s*\n/).map((b) => b.split("\n").filter((l) => l.trim()));
    blocks.forEach((lines, bi) => {
      const firstOpt = lines.findIndex((l) => /^\s*[-*]\s*\[[ xX]\]/.test(l));
      if (firstOpt < 1) return;
      let lastOpt = firstOpt;
      while (lastOpt + 1 < lines.length && /^\s*[-*]\s*\[[ xX]\]/.test(lines[lastOpt + 1])) lastOpt++;
      const q = lines.slice(0, firstOpt).join(" ");
      const opts = lines.slice(firstOpt, lastOpt + 1).map((l) => ({ text: l.replace(/^\s*[-*]\s*\[[ xX]\]\s*/, ""), ok: /\[[xX]\]/.test(l) }));
      const expl = lines.slice(lastOpt + 1).join(" ");
      const card = el("div", { cls: "tsh-quiz" }, [el("div", { cls: "tsh-q-prompt", text: q })]);
      const fb = el("div", { cls: "tsh-quiz-fb" });
      let done = false;
      const buttons = opts.map((o, i) => el("button", { cls: "tsh-opt", on: { click: () => {
        if (done) return; done = true;
        buttons.forEach((b, j) => { if (opts[j].ok) b.classList.add("is-correct"); });
        if (!o.ok) buttons[i].classList.add("is-wrong");
        fb.replaceChildren(el("b", { text: o.ok ? "Benar! " : "Kurang tepat. " }), expl);
        if (this.store.settings.sounds) beep(o.ok ? "good" : "bad");
        this.store.addXP(o.ok ? 5 : 1); this.store.save();
      } } }, [el("span", { cls: "tsh-opt-key", text: "ABCDEF"[i] || "?" }), el("span", { text: o.text })]));
      card.append(el("div", { cls: "tsh-opts" }, buttons), fb);
      host.append(card);
    });
    if (!host.childElementCount) host.append(el("div", { cls: "tsh-muted", text: "Format toefl-quiz: pertanyaan, lalu opsi '- [ ]' / '- [x]', lalu penjelasan." }));
  }
}

function mini(label, val) { return el("div", { cls: "tsh-mini-stat" }, [el("div", { cls: "tsh-mini-val", text: val }), el("div", { cls: "tsh-mini-label", text: label })]); }

class AddCardModal extends Modal {
  constructor(app, plugin, word, meaning, context) { super(app); this.plugin = plugin; this.word = word; this.meaning = meaning; this.context = context; }
  onOpen() {
    this.titleEl.textContent = "Simpan sebagai flashcard";
    const w = el("input", { cls: "tsh-input", attr: { type: "text" } }); w.value = this.word;
    const m = el("input", { cls: "tsh-input", attr: { type: "text", placeholder: "Arti dalam bahasa Indonesia" } }); m.value = this.meaning;
    const c = el("textarea", { cls: "tsh-input", attr: { rows: "2", placeholder: "Kalimat konteks (opsional)" } }); c.value = this.context.length > 240 ? this.context.slice(0, 240) + "…" : this.context;
    this.contentEl.append(
      el("label", { cls: "tsh-field" }, [el("span", { cls: "tsh-field-label", text: "Kata/frasa" }), w]),
      el("label", { cls: "tsh-field" }, [el("span", { cls: "tsh-field-label", text: "Arti" }), m]),
      el("label", { cls: "tsh-field" }, [el("span", { cls: "tsh-field-label", text: "Konteks" }), c]),
      el("div", { cls: "tsh-row tsh-row-end" }, [btn("Dengar", () => this.plugin.tts.speak(w.value), "", "play"), btn("Simpan", async () => {
        if (!w.value.trim() || !m.value.trim()) { new Notice("Isi kata dan artinya."); return; }
        await this.plugin.appendCard(w.value.trim(), m.value.trim(), c.value.trim()); this.close();
      }, "mod-cta")]),
    );
    setTimeout(() => (this.meaning ? w : m).focus(), 30);
  }
  onClose() { this.contentEl.replaceChildren(); }
}

class HubSettingTab extends PluginSettingTab {
  constructor(app, plugin) { super(app, plugin); this.plugin = plugin; }
  display() {
    const { containerEl } = this;
    const p = this.plugin, s = p.store.settings;
    containerEl.replaceChildren();
    const save = () => p.store.save();
    containerEl.append(el("h2", { text: "TOEFL Study Hub" }));
    containerEl.append(el("p", { cls: "setting-item-description", text: "Semua fitur berjalan offline. Suara memakai TTS bawaan perangkat; rekaman memakai mikrofon dan tidak dikirim ke mana pun." }));

    containerEl.append(el("h3", { text: "Target" }));
    new Setting(containerEl).setName("Tampilan").setDesc("MedPro (Neo-Braun: dok mengambang, layar dot-matrix, rak materi, Pomodoro) atau Klasik (mengikuti tema Obsidian).").addDropdown((d) => d.addOption("medpro", "MedPro (Neo-Braun)").addOption("classic", "Klasik").setValue(s.ui || "medpro").onChange((v) => { s.ui = v; save(); this.plugin.refreshViews && this.plugin.refreshViews(); }));
    new Setting(containerEl).setName("Format tes").addDropdown((d) => d.addOption("itp", "TOEFL ITP").addOption("ibt", "TOEFL iBT 2026").addOption("ielts", "IELTS Academic").setValue(s.format).onChange((v) => { s.format = v; save(); }));
    new Setting(containerEl).setName("Target skor ITP").setDesc("310–677").addText((t) => t.setValue(String(s.targetItp)).onChange((v) => { s.targetItp = Number(v) || 550; save(); }));
    new Setting(containerEl).setName("Target band iBT").setDesc("1.0–6.0").addText((t) => t.setValue(String(s.targetIbt)).onChange((v) => { s.targetIbt = Number(v) || 4.5; save(); }));
    new Setting(containerEl).setName("Target band IELTS").setDesc("1.0–9.0 (LPDP Magister LN 6.5, Doktor LN 7.0)").addText((t) => t.setValue(String(s.targetIelts || 6.5)).onChange((v) => { s.targetIelts = Number(v) || 6.5; save(); }));
    new Setting(containerEl).setName("Tanggal tes").setDesc("Format YYYY-MM-DD").addText((t) => t.setPlaceholder("2027-01-15").setValue(s.testDate).onChange((v) => { s.testDate = /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : ""; save(); }));
    new Setting(containerEl).setName("Menit belajar per hari").addText((t) => t.setValue(String(s.minutesPerDay)).onChange((v) => { s.minutesPerDay = Number(v) || 30; save(); }));
    new Setting(containerEl).setName("Target XP harian").setDesc("Hari dihitung dalam streak bila XP ini tercapai.").addText((t) => t.setValue(String(s.dailyXp)).onChange((v) => { s.dailyXp = Math.max(10, Number(v) || 100); save(); }));

    containerEl.append(el("h3", { text: "Suara (TTS)" }));
    new Setting(containerEl).setName("Aksen").addDropdown((d) => d.addOption("en-US", "Amerika (US)").addOption("en-GB", "Inggris (UK)").addOption("en-AU", "Australia").setValue(s.accent).onChange((v) => { s.accent = v; save(); }));
    const voices = p.tts.englishVoices();
    new Setting(containerEl).setName("Suara utama").setDesc(voices.length ? voices.length + " suara bahasa Inggris ditemukan di perangkat." : "Belum ada suara terdeteksi. Pasang paket suara bahasa Inggris di pengaturan sistem operasi.").addDropdown((d) => {
      d.addOption("", "Otomatis");
      voices.forEach((v) => d.addOption(v.name, v.name + " (" + v.lang + ")"));
      d.setValue(s.voice || "").onChange((v) => { s.voice = v; save(); });
    }).addButton((b) => b.setButtonText("Tes").onClick(() => p.tts.speakScript("W: Excuse me, is this seat taken?\nM: No, go ahead. I'm just waiting for a friend.")));
    new Setting(containerEl).setName("Kecepatan bicara").setDesc("0.6 (pelan) – 1.3 (cepat)").addSlider((sl) => sl.setLimits(0.6, 1.3, 0.05).setValue(s.rate).setDynamicTooltip().onChange((v) => { s.rate = v; save(); }));
    new Setting(containerEl).setName("Putar audio otomatis").addToggle((t) => t.setValue(s.autoPlay).onChange((v) => { s.autoPlay = v; save(); }));
    new Setting(containerEl).setName("Batas putar audio di mode ujian").addDropdown((d) => d.addOption("1", "1 kali (seperti tes asli)").addOption("2", "2 kali").addOption("3", "3 kali").setValue(String(s.examPlays)).onChange((v) => { s.examPlays = Number(v); save(); }));

    containerEl.append(el("h3", { text: "Flashcard" }));
    new Setting(containerEl).setName("Kartu baru per hari").addSlider((sl) => sl.setLimits(0, 100, 5).setValue(s.newPerDay).setDynamicTooltip().onChange((v) => { s.newPerDay = v; save(); }));
    new Setting(containerEl).setName("Retensi target FSRS").setDesc("Makin tinggi, makin sering diulang. Bawaan 0.90.").addSlider((sl) => sl.setLimits(0.8, 0.97, 0.01).setValue(s.retention).setDynamicTooltip().onChange((v) => { s.retention = v; save(); }));
    new Setting(containerEl).setName("Tag kartu di vault").setDesc("Catatan dengan tag ini dibaca sebagai flashcard (tanpa #).").addText((t) => t.setValue(s.cardTag).onChange((v) => { s.cardTag = v.replace(/^#/, "").trim() || "toefl-cards"; p.vaultCardsLoaded = false; save(); }));

    containerEl.append(el("h3", { text: "File & rekaman" }));
    new Setting(containerEl).setName("Folder materi").setDesc("Tempat materi, kartu, tulisan, dan buku kesalahan disimpan.").addText((t) => t.setValue(s.contentFolder).onChange((v) => { s.contentFolder = v.trim() || "TOEFL"; save(); }));
    new Setting(containerEl).setName("Simpan rekaman ke vault").setDesc("Simpan setiap rekaman speaking sebagai file audio.").addToggle((t) => t.setValue(s.saveRecordings).onChange((v) => { s.saveRecordings = v; save(); }));
    new Setting(containerEl).setName("Folder rekaman").addText((t) => t.setValue(s.recFolder).onChange((v) => { s.recFolder = v.trim() || "TOEFL/Rekaman"; save(); }));
    new Setting(containerEl).setName("Pasang materi bacaan").setDesc("Membuat catatan grammar, daftar kosakata per topik, panduan, dan dasbor di folder materi. File yang sudah ada tidak ditimpa.").addButton((b) => b.setButtonText("Pasang").setCta().onClick(() => p.installContent()));

    containerEl.append(el("h3", { text: "Motivasi" }));
    new Setting(containerEl).setName("Gamifikasi (lencana, tantangan)").addToggle((t) => t.setValue(s.gamification).onChange((v) => { s.gamification = v; save(); }));
    new Setting(containerEl).setName("Efek suara").addToggle((t) => t.setValue(s.sounds).onChange((v) => { s.sounds = v; save(); }));

    containerEl.append(el("h3", { text: "Data" }));
    new Setting(containerEl).setName("Ringkasan data").setDesc(p.store.data.attempts.length + " jawaban soal · " + p.store.data.reviews.length + " ulasan kartu · " + Object.keys(p.store.data.cards).length + " kartu terjadwal");
    new Setting(containerEl).setName("Reset semua progres").setDesc("Menghapus riwayat, jadwal kartu, XP, dan lencana. Pengaturan tetap.").addButton((b) => b.setButtonText("Reset").setWarning().onClick(async () => {
      if (await p.confirm("Hapus semua progres? Tindakan ini tidak bisa dibatalkan.")) { p.store.resetAll(); new Notice("Progres direset."); this.display(); }
    }));
  }
}

function scholarshipNote() {
  const f = (r, k) => (r[k] == null ? "—" : String(r[k]));
  let md = "---\ntags:\n  - toefl/beasiswa\n---\n# Beasiswa & Syarat Bahasa\n\n> Data per " + INFO_ASOF + ". Persyaratan berubah tiap siklus — cek pedoman resmi.\n\n";
  for (const sc of SCHOLARSHIPS) {
    md += "## " + sc.name + "\n\n_" + sc.provider + "_\n\n| Jalur | ITP | iBT | IELTS | PTE | Duolingo |\n| --- | --- | --- | --- | --- | --- |\n";
    md += sc.tracks.map((t) => "| " + t.label + " (" + t.level + ") | " + f(t.req, "itp") + " | " + f(t.req, "ibt") + " | " + f(t.req, "ielts") + " | " + f(t.req, "pte") + " | " + f(t.req, "det") + " |").join("\n") + "\n\n";
    const notes = sc.tracks.filter((t) => t.req.note).map((t) => "- " + t.label + ": " + t.req.note).concat(sc.notes.map((n) => "- " + n));
    md += notes.join("\n") + "\n\n**Public Health:** " + sc.ph + "\n\nSumber: " + sc.sources.map(([n, u]) => "[" + n + "](" + u + ")").join(" · ") + "\n\n";
  }
  md += "## Syarat bahasa program Public Health\n\n| Program | Syarat |\n| --- | --- |\n" + PH_PROGRAMS.map((p) => "| [" + p.name + "](" + p.url + ") | " + p.req + " |").join("\n") + "\n";
  return md;
}
function bimbelNote() {
  let md = "---\ntags:\n  - toefl/bimbel\n---\n# Tempat Tes & Bimbel TOEFL/IELTS\n\n> Bukan endorsement; urutan bukan peringkat. Data per " + INFO_ASOF + ".\n\n## Penyelenggara tes resmi\n\n";
  md += TEST_CENTERS.map((t) => "- **" + t.name + "** (" + t.tests + ") — " + t.desc + " [" + t.url.replace(/^https?:\/\//, "") + "](" + t.url + ")").join("\n") + "\n\n## Kursus / bimbel\n\n";
  md += PREP_COURSES.map((c) => "- **" + c.name + "** · " + c.type + " · " + c.mode + " · " + c.city + " — " + c.note).join("\n") + "\n\n## Tips memilih\n\n" + PREP_TIPS.map((t, i) => i + 1 + ". " + t).join("\n") + "\n";
  return md;
}

const GUIDE = (tag) => `# Panduan TOEFL Study Hub

Plugin ini berjalan **offline**: suara memakai TTS bawaan perangkat, rekaman memakai mikrofon, dan semua penilaian dihitung di perangkatmu.

## Mulai
1. Klik ikon topi wisuda di ribbon kiri, atau jalankan perintah **Buka TOEFL Study Hub**.
2. Pilih format **ITP**, **iBT 2026**, atau **IELTS** di kanan atas.
3. Atur target skor dan tanggal tes di menu **Rencana Belajar** (kartu "Menuju tes").

## Fitur
- **Flashcard FSRS** — ${"±"}1.450 kosakata (akademik, Public Health, topik IELTS), 150 idiom, 165 kata kerja tak beraturan; 4 mode: Inggris→Indonesia, Indonesia→Inggris, dengar→arti, dikte. Ketuk/geser kartu (kanan = Bagus, kiri = Lagi).
- **Modul Tense** — peta 16 tense, timeline animasi, rumus, contoh beraudio, konjugator, dan 5 jenis latihan tense.
- **Arena Game** — Kilat 60 Detik, Cocokkan Pasangan, Susun Huruf, Lebah Ejaan, Tense Dash, Irregular Rush.
- **Latihan 5 skill** — Listening (Part A/B/C, iBT), Structure & Written Expression, Reading (ITP & iBT), Writing (Build a Sentence, Email, Academic Discussion), Speaking (Listen and Repeat, Interview).
- **Latihan Kosakata** — ribuan soal otomatis: tebak arti, Inggris-nya apa, sinonim, dan lengkapi kalimat (bisa per topik).
- **Modul IELTS Academic** — Listening 4 bagian (isian & pilihan ganda), Reading (T/F/NG, Y/N/NG, headings, isian), Writing Task 1 dengan grafik & Task 2 dengan contoh esai, Speaking Part 1–3 (cue card dengan 1 menit persiapan), kalkulator band, kesetaraan IELTS↔iBT.
- **Mock test** — ITP Mini, ITP Penuh 140 soal, simulasi iBT 2026, dan simulasi IELTS Academic.
- **Beasiswa & Syarat Bahasa** — LPDP, BIB, Beasiswa Unggulan, Fulbright, Australia Awards, Chevening, MEXT, DAAD EPOS, Erasmus Mundus + syarat bahasa program Public Health (JHU, Harvard, LSHTM, Melbourne, UI, UGM). Isi skormu untuk cek kelayakan otomatis.
- **Tempat Tes & Bimbel** — penyelenggara tes resmi (IIEF, ITC, IDP, British Council, IALF) dan lembaga kursus populer.
- **Wawasan** — estimasi skor, akurasi per tipe soal, heatmap, tren, proyeksi tanggal target tercapai.
- **Buku kesalahan**, **lencana**, **streak**, **tantangan harian**.

## Kartu sendiri
Beri tag \`#${tag}\` pada catatan, lalu tulis:

\`\`\`text
word :: arti
istilah ::: definisi (dibuat dua arah)
Kalimat dengan {{kata|petunjuk}} yang disembunyikan.

Pertanyaan multi-baris
?
Jawaban
\`\`\`

## Blok kode
- \`toefl-stats\` — dasbor mini.
- \`toefl-audio\` — setiap baris mendapat tombol putar; baris "W:"/"M:" bisa diputar sebagai dialog.
- \`toefl-quiz\` — kuis pilihan ganda interaktif (opsi \`- [ ]\` dan \`- [x]\`).

## Pintasan di sesi
- Flashcard: **Spasi** balik kartu, **1–4** nilai, **R** putar audio.
- Soal: **1–4 / A–D** pilih jawaban, **Enter** periksa/lanjut, **R** putar ulang audio.

> Estimasi skor memakai tabel konversi perkiraan, bukan skor resmi ETS/IELTS. Info beasiswa per November 2026 — selalu cek pedoman resmi.
`;

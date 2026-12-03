import { MarkdownRenderer } from "obsidian";
import { el, btn, iconEl, shuffle, fmtInterval, normWord, levenshtein, pct } from "../util";
import { schedule, previewIntervals, newCard, cardMaturity } from "../fsrs";
import { progress } from "./home";
import { beep } from "../media";

const MODES = [
  { id: "en-id", name: "Inggris → Indonesia", desc: "Lihat kata, ingat artinya" },
  { id: "id-en", name: "Indonesia → Inggris", desc: "Lihat arti, ingat katanya" },
  { id: "listen", name: "Dengar → Arti", desc: "Hanya audio, tebak kata & artinya" },
  { id: "dict", name: "Dengar → Ketik", desc: "Dikte ejaan kata" },
];

export function renderDeckMenu(ctx) {
  const { root, plugin, store } = ctx;
  ctx.header("Dek Flashcard", { sub: "Pengulangan berjarak FSRS · retensi target " + Math.round(store.settings.retention * 100) + "%" });
  let mode = plugin.lastMode || "en-id";
  const modeWrap = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("eye"), el("span", { text: "Mode ulasan" })])]);
  const modeRow = el("div", { cls: "tsh-chips" });
  const drawModes = () => {
    modeRow.replaceChildren(...MODES.map((m) => el("button", { cls: "tsh-chip " + (m.id === mode ? "is-active" : ""), title: m.desc, text: m.name, on: { click: () => { mode = m.id; plugin.lastMode = m.id; drawModes(); } } })));
  };
  drawModes();
  modeWrap.append(modeRow);
  root.append(modeWrap);

  const list = el("div", { cls: "tsh-decks" });
  root.append(list);
  const draw = () => {
    list.replaceChildren();
    const decks = plugin.deckList();
    for (const d of decks) {
      const cards = plugin.deckCards(d.id);
      const c = plugin.countDeck(cards);
      const mat = store.countMaturity(cards.map((x) => x.id));
      const row = el("div", { cls: "tsh-deck" }, [
        el("div", { cls: "tsh-deck-main" }, [
          el("div", { cls: "tsh-deck-name", text: d.name }),
          el("div", { cls: "tsh-deck-meta" }, [
            el("span", { cls: "tsh-badge is-due", text: c.due + " jatuh tempo" }),
            el("span", { cls: "tsh-badge is-new", text: c.newCount + " baru" }),
            el("span", { cls: "tsh-muted", text: cards.length + " kartu · " + mat.mature + " matang" }),
          ]),
          progress(cards.length ? (mat.mature + mat.young * 0.5) / cards.length : 0),
        ]),
        el("div", { cls: "tsh-deck-actions" }, [
          btn("Mulai", () => ctx.go("review", { deck: d.id, mode }), "mod-cta"),
          btn("", () => ctx.go("review", { deck: d.id, mode, cram: true }), "tsh-btn-ghost", "shuffle"),
        ]),
      ]);
      row.querySelector(".tsh-deck-actions .tsh-btn-ghost").title = "Latihan bebas (tanpa memengaruhi jadwal)";
      list.append(row);
    }
    if (!plugin.vaultCardsLoaded) list.append(el("div", { cls: "tsh-muted", text: "Memuat kartu dari vault…" }));
  };
  draw();
  plugin.loadVaultCards().then(() => { if (list.isConnected) draw(); });
  root.append(el("div", { cls: "tsh-help" }, [
    el("div", { text: "Tambahkan kartu sendiri di catatan mana pun dengan tag #" + store.settings.cardTag + ". Sintaks: " }),
    el("code", { text: "word :: arti" }), " · ", el("code", { text: "istilah ::: definisi" }), " · ", el("code", { text: "kalimat {{kata}}" }), " · blok dengan baris ", el("code", { text: "?" }),
  ]));
}

export function renderReview(ctx, params) {
  const { root, plugin, store, tts } = ctx;
  const deckId = params.deck || "all";
  const mode = params.mode || "en-id";
  const cram = !!params.cram;
  const deck = plugin.deckList().find((d) => d.id === deckId) || { name: "Flashcard" };
  ctx.header(deck.name, { sub: (MODES.find((m) => m.id === mode) || MODES[0]).name + (cram ? " · latihan bebas" : "") });

  const now = Date.now();
  const all = plugin.deckCards(deckId);
  let queue;
  if (cram) queue = shuffle(all).slice(0, 20);
  else {
    const due = all.filter((c) => { const s = store.data.cards[c.id]; return s && s.state > 0 && s.due <= now; }).sort((a, b) => store.data.cards[a.id].due - store.data.cards[b.id].due);
    const extraNew = params.extraNew || 0;
    const newLimit = store.newLeftToday() + extraNew;
    const fresh = all.filter((c) => !store.data.cards[c.id] || store.data.cards[c.id].state === 0).slice(0, newLimit);
    queue = [];
    let i = 0, j = 0;
    while (i < due.length || j < fresh.length) {
      for (let k = 0; k < 3 && i < due.length; k++) queue.push(due[i++]);
      if (j < fresh.length) queue.push(fresh[j++]);
    }
  }
  const total = queue.length;
  const stats = { done: 0, again: 0, good: 0, startedAt: Date.now(), xp0: store.data.xp };
  const bar = progress(0);
  const counter = el("div", { cls: "tsh-review-counter" });
  root.append(el("div", { cls: "tsh-review-top" }, [bar, counter]));
  const stage = el("div", { cls: "tsh-review-stage" });
  root.append(stage);
  ctx.onCleanup(() => tts.stop());

  if (!total) return finish(true);

  let current = null, flipped = false, dictInput = null, dictResult = null, busy = false, flipAnimating = false;

  function counts() {
    let n = 0, l = 0, r = 0;
    for (const c of queue) { const s = store.data.cards[c.id]; if (!s || s.state === 0) n++; else if (s.state === 1 || s.state === 3) l++; else r++; }
    counter.replaceChildren(el("span", { cls: "tsh-c-new", text: "Baru " + n }), el("span", { cls: "tsh-c-learn", text: "Belajar " + l }), el("span", { cls: "tsh-c-rev", text: "Ulas " + r }));
    bar.firstChild.style.width = Math.min(100, (stats.done / Math.max(1, stats.done + queue.length)) * 100) + "%";
  }

  function next() {
    if (!queue.length) return finish(false);
    current = queue.shift();
    flipped = false; dictResult = null;
    counts();
    drawFront();
  }

  function speakWord() { if (current.kind === "vocab") tts.speak(current.w); }

  function drawFront() {
    stage.replaceChildren();
    const card = el("div", { cls: "tsh-flash" });
    stage.append(card);
    const c = current;
    if (c.ctx || c.topic) card.append(el("div", { cls: "tsh-flash-ctx", text: c.topic || c.ctx }));
    if (c.kind === "vocab") {
      if (mode === "en-id") {
        card.append(el("div", { cls: "tsh-flash-word", text: c.w }), el("div", { cls: "tsh-pos", text: c.pos }), playBtn(() => speakWord()));
        if (store.settings.autoPlay) setTimeout(speakWord, 150);
      } else if (mode === "id-en") {
        card.append(el("div", { cls: "tsh-flash-meaning", text: c.m }), el("div", { cls: "tsh-pos", text: c.pos }));
      } else if (mode === "listen") {
        card.append(el("div", { cls: "tsh-muted", text: "Dengarkan, lalu ingat kata dan artinya" }), playBtn(() => speakWord(), true));
        setTimeout(speakWord, 150);
      } else {
        card.append(el("div", { cls: "tsh-muted", text: "Dengarkan lalu ketik kata yang diucapkan" }), playBtn(() => speakWord(), true));
        dictInput = el("input", { cls: "tsh-input tsh-dict-input", attr: { type: "text", placeholder: "Ketik di sini lalu Enter", autocomplete: "off", spellcheck: "false" } });
        dictInput.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); flip(); } });
        card.append(dictInput);
        setTimeout(() => { speakWord(); dictInput.focus(); }, 150);
      }
    } else {
      const f = el("div", { cls: "tsh-flash-md" });
      renderMd(ctx, c.front, f, c.src);
      card.append(f);
    }
    card.addEventListener("click", (e) => { if (e.target.closest("button, input")) return; flip(); });
    card.classList.add("is-clickable");
    stage.append(el("div", { cls: "tsh-flash-actions" }, [btn("Tampilkan jawaban", flip, "mod-cta tsh-btn-wide")]));
    stage.append(el("div", { cls: "tsh-kbd-hint", text: "Ketuk kartu atau Spasi untuk membalik · 1–4: nilai · R: putar audio" }));
  }

  function flip() {
    if (flipped || busy) return;
    const front = stage.querySelector(".tsh-flash");
    if (front && !flipAnimating) {
      flipAnimating = true;
      front.classList.add("tsh-flip-out");
      setTimeout(() => { flipAnimating = false; doFlip(); }, 170);
      flipped = true;
      return;
    }
    flipped = true;
    doFlip();
  }

  function doFlip() {
    stage.replaceChildren();
    const c = current;
    const card = el("div", { cls: "tsh-flash is-back" });
    stage.append(card);
    let suggest = null;
    if (c.kind === "vocab") {
      if (mode === "dict" && dictInput) {
        const typed = normWord(dictInput.value), target = normWord(c.w);
        const dist = levenshtein(typed, target);
        dictResult = dist === 0 ? "ok" : dist <= 1 && target.length > 3 ? "close" : "bad";
        suggest = dictResult === "ok" ? 3 : dictResult === "close" ? 2 : 1;
        card.append(el("div", { cls: "tsh-dict-result is-" + dictResult, text: dictResult === "ok" ? "Tepat!" : dictResult === "close" ? "Hampir — ejaanmu: " + (dictInput.value || "(kosong)") : "Ejaanmu: " + (dictInput.value || "(kosong)") }));
        if (store.settings.sounds) beep(dictResult === "ok" ? "good" : "bad");
      }
      card.append(el("div", { cls: "tsh-flash-word-row" }, [el("span", { cls: "tsh-flash-word", text: c.w }), el("span", { cls: "tsh-pos", text: " " + c.pos }), playBtn(() => speakWord())]));
      card.append(el("div", { cls: "tsh-flash-meaning", text: c.m }));
      if (c.ex) card.append(el("div", { cls: "tsh-example" }, [el("button", { cls: "tsh-play tsh-play-sm", on: { click: () => tts.speak(c.ex) } }, [iconEl("play", 12)]), el("span", { text: c.ex })]));
      if (c.syn) card.append(el("div", { cls: "tsh-syn" }, [el("b", { text: "Sinonim: " }), c.syn]));
      if (mode !== "en-id" && store.settings.autoPlay) setTimeout(speakWord, 100);
    } else {
      const q = el("div", { cls: "tsh-flash-md tsh-muted-md" }); renderMd(ctx, c.front, q, c.src);
      const a = el("div", { cls: "tsh-flash-md" }); renderMd(ctx, c.back, a, c.src);
      card.append(q, el("hr"), a);
      if (c.src) card.append(el("a", { cls: "tsh-src", text: c.src, on: { click: () => ctx.app.workspace.openLinkText(c.src, "", true) } }));
    }
    const st = store.data.cards[c.id] || newCard();
    const iv = previewIntervals(st, Date.now(), store.settings.retention);
    const labels = { 1: "Lagi", 2: "Sulit", 3: "Bagus", 4: "Mudah" };
    const row = el("div", { cls: "tsh-rate" });
    for (const g of [1, 2, 3, 4]) {
      row.append(el("button", { cls: "tsh-rate-btn g" + g + (suggest === g ? " is-suggest" : ""), on: { click: () => rate(g) } }, [el("div", { cls: "tsh-rate-label", text: labels[g] }), el("div", { cls: "tsh-rate-iv", text: cram ? g + "" : fmtInterval(iv[g]) })]));
    }
    stage.append(row);
    stage.append(el("div", { cls: "tsh-kbd-hint", text: "1 Lagi · 2 Sulit · 3 Bagus · 4 Mudah · geser kartu: kanan = Bagus, kiri = Lagi" }));
    attachSwipe(card);
  }

  function attachSwipe(card) {
    let x0 = null, dx = 0, id = null;
    const lblL = el("div", { cls: "tsh-swipe-label is-left", text: "LAGI" });
    const lblR = el("div", { cls: "tsh-swipe-label is-right", text: "BAGUS" });
    card.append(lblL, lblR);
    card.addEventListener("pointerdown", (e) => { if (e.target.closest("button, a")) return; x0 = e.clientX; dx = 0; id = e.pointerId; try { card.setPointerCapture(id); } catch (er) { /* abaikan */ } card.classList.add("is-dragging"); });
    card.addEventListener("pointermove", (e) => {
      if (x0 == null) return;
      dx = e.clientX - x0;
      card.style.transform = "translateX(" + dx + "px) rotate(" + dx / 18 + "deg)";
      lblR.style.opacity = Math.max(0, Math.min(1, dx / 90)); lblL.style.opacity = Math.max(0, Math.min(1, -dx / 90));
    });
    const end = () => {
      if (x0 == null) return;
      x0 = null; card.classList.remove("is-dragging");
      if (dx > 90) rate(3); else if (dx < -90) rate(1);
      else { card.style.transform = ""; lblR.style.opacity = 0; lblL.style.opacity = 0; }
    };
    card.addEventListener("pointerup", end); card.addEventListener("pointercancel", end);
  }

  function rate(g) {
    if (busy || !flipped || flipAnimating) return;
    const c = current;
    const cardEl = stage.querySelector(".tsh-flash");
    if (cardEl) { cardEl.classList.add(g >= 3 ? "tsh-fly-right" : g === 1 ? "tsh-fly-left" : "tsh-fly-down"); }
    busy = true;
    setTimeout(() => { busy = false; afterRate(g, c); }, 200);
  }

  function afterRate(g, c) {
    stats.done++;
    if (g === 1) stats.again++; else stats.good++;
    if (cram) {
      store.addXP(1); store.save();
      if (g === 1) queue.splice(Math.min(queue.length, 3), 0, c);
    } else {
      const prev = store.data.cards[c.id] || newCard();
      const res = schedule(prev, g, Date.now(), store.settings.retention);
      store.data.cards[c.id] = res.card;
      store.logReview(c.id, g, res.prevState);
      if (res.card.due - Date.now() < 20 * 60000) {
        const pos = Math.min(queue.length, g === 1 ? 3 : 6);
        queue.splice(pos, 0, c);
      }
    }
    next();
  }

  function finish(empty) {
    tts.stop();
    stage.replaceChildren();
    counter.replaceChildren();
    bar.firstChild.style.width = "100%";
    const box = el("div", { cls: "tsh-card tsh-done" });
    stage.append(box);
    if (empty && !stats.done) {
      box.append(el("div", { cls: "tsh-done-icon" }, [iconEl("check", 40)]), el("div", { cls: "tsh-h2", text: "Tidak ada kartu jatuh tempo di dek ini" }), el("div", { cls: "tsh-muted", text: "Kamu bisa menambah kartu baru atau latihan bebas." }));
    } else {
      const mins = Math.max(1, Math.round((Date.now() - stats.startedAt) / 60000));
      box.append(el("div", { cls: "tsh-done-icon" }, [iconEl("trophy", 40)]), el("div", { cls: "tsh-h2", text: "Sesi selesai!" }),
        el("div", { cls: "tsh-done-stats" }, [stat("Kartu", stats.done), stat("Ingat", pct(stats.good / Math.max(1, stats.done))), stat("Menit", mins), stat("XP", "+" + (store.data.xp - stats.xp0))]));
      if (store.settings.sounds) beep("done");
      ctx.afterActivity();
    }
    box.append(el("div", { cls: "tsh-row" }, [
      btn("Tambah 10 kartu baru", () => ctx.replace("review", { deck: deckId, mode, extraNew: 10 }), ""),
      btn("Latihan bebas", () => ctx.replace("review", { deck: deckId, mode, cram: true }), ""),
      btn("Beranda", () => ctx.home(), "mod-cta"),
    ]));
    ctx.onKey(null);
  }

  ctx.onKey((e) => {
    if (e.key === " " || e.key === "Enter") { if (!flipped) flip(); else rate(3); return true; }
    if (flipped && ["1", "2", "3", "4"].includes(e.key)) { rate(Number(e.key)); return true; }
    if (e.key === "r" || e.key === "R") { speakWord(); return true; }
    return false;
  });

  next();
}

function stat(label, v) { return el("div", { cls: "tsh-mini-stat" }, [el("div", { cls: "tsh-mini-val", text: String(v) }), el("div", { cls: "tsh-mini-label", text: label })]); }

function playBtn(fn, big) {
  return el("button", { cls: "tsh-play" + (big ? " tsh-play-lg" : ""), title: "Putar (R)", on: { click: fn } }, [iconEl("play", big ? 30 : 18)]);
}

export function renderMd(ctx, md, target, src) {
  try {
    MarkdownRenderer.render(ctx.app, md, target, src || "", ctx.view);
  } catch (e) {
    target.textContent = md.replace(/\*\*|==/g, "");
  }
}

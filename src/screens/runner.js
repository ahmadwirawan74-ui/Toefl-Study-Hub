import { el, btn, iconEl, fmtClock, shuffle, diffWords, countWords, pct, mean, gapSame } from "../util";
import { renderChart } from "../chart";
import { makeCTW, parseErrorSentence, basChunks, TYPE_INFO, QTYPE_LABEL } from "../bank";
import { parseScript, SPEAKER_LABEL } from "../tts";
import { Recorder, beep } from "../media";
import { itpSection, bandFromAccuracy, ieltsBandLR, ieltsBandWS } from "../scoring";
import { progress } from "./home";
import { sameAnswer } from "../conjugate";
import { confetti, floatText, shake, pop, countUp } from "../fx";
import { startSet } from "./practice";

const LETTERS = "ABCDEFGHIJ";

export function renderRunner(ctx, params) {
  const { root, store, tts, plugin } = ctx;
  const items = params.items || [];
  const exam = params.mode === "exam";
  const results = [];
  let idx = 0, itemStart = 0, finished = false, current = null, feedbackShown = false;
  const playCounts = {};
  const startedAt = Date.now();
  const xp0 = store.data.xp;

  const timerEl = el("span", { cls: "tsh-timer" });
  const countEl = el("span", { cls: "tsh-count" });
  const comboEl = el("span", { cls: "tsh-combo" });
  let combo = 0, bestCombo = 0;
  ctx.header(params.title || "Latihan", {
    sub: params.sub || (exam ? "Mode ujian · tanpa pembahasan sampai selesai" : "Mode latihan · pembahasan langsung"),
    onBack: async () => {
      if (results.length && !finished && !(await plugin.confirm("Keluar dari sesi ini? Jawaban yang sudah dikerjakan tetap tersimpan."))) return;
      finished = true; ctx.back();
    },
    right: [exam ? null : comboEl, countEl, params.timeLimit ? timerEl : null],
  });
  const prog = progress(0, "tsh-progress-thin");
  root.append(prog);
  const body = el("div", { cls: "tsh-runner" });
  root.append(body);

  let deadline = params.timeLimit ? Date.now() + params.timeLimit * 1000 : null;
  if (deadline) {
    const tick = () => {
      const left = (deadline - Date.now()) / 1000;
      timerEl.replaceChildren(iconEl("clock", 14), document.createTextNode(" " + fmtClock(left)));
      timerEl.classList.toggle("is-low", left < 60);
      if (left <= 0 && !finished) { ctx.notify("Waktu habis!"); finish(true); }
    };
    const iv = setInterval(tick, 500);
    ctx.onCleanup(() => clearInterval(iv));
    tick();
  }
  ctx.onCleanup(() => { tts.stop(); if (current && current.cleanup) current.cleanup(); });

  const R = {
    exam, ctx, store, tts, plugin,
    settings: store.settings,
    submit(c, given, extra) {
      if (finished) return;
      extra = extra || {};
      const it = items[idx];
      const ms = Date.now() - itemStart;
      const rec = { item: it, c, given, ms, correct: extra.correct, explanation: extra.explanation != null ? extra.explanation : it.explanation };
      results.push(rec);
      store.logAttempt({ k: it.skill, y: it.type, c, ms, m: exam ? "x" : "p", q: it.id, topic: it.topic });
      if (store.settings.sounds && !exam && c != null && !extra.silent) beep(c >= 0.99 ? "good" : c >= 0.5 ? "" : "bad");
      if (!extra.silent) { if (c >= 0.99) { combo++; bestCombo = Math.max(bestCombo, combo); } else combo = 0; }
      comboEl.textContent = combo >= 2 ? "Combo ×" + combo : "";
      comboEl.classList.toggle("is-hot", combo >= 5);
      if (combo >= 2) pop(comboEl);
      if (exam) { advance(); return; }
      showFeedback(rec, extra);
    },
    audioPanel: (it, opts) => audioPanel(it, opts),
  };

  function advance() {
    if (current && current.cleanup) current.cleanup();
    idx++;
    show();
  }

  function show() {
    tts.stop();
    feedbackShown = false;
    if (idx >= items.length) return finish(false);
    const it = items[idx];
    itemStart = Date.now();
    countEl.textContent = idx + 1 + " / " + items.length;
    prog.firstChild.style.width = (idx / items.length) * 100 + "%";
    body.replaceChildren();
    const hasPassage = it.group && it.group.kind === "passage";
    const layout = el("div", { cls: "tsh-q-layout" + (hasPassage ? " has-passage" : "") });
    body.append(layout);
    if (hasPassage) layout.append(passagePanel(it.group));
    const qcol = el("div", { cls: "tsh-q-col" });
    layout.append(qcol);
    if (TYPE_INFO[it.type]) qcol.append(el("div", { cls: "tsh-q-type" }, [el("span", { text: TYPE_INFO[it.type].name }), it.topic && QTYPE_LABEL[it.topic] ? el("span", { cls: "tsh-tag", text: QTYPE_LABEL[it.topic] }) : null]));
    if ((it.group && it.group.kind === "audio") || it.script) qcol.append(audioPanel(it));
    ctx.view.currentItem = it;
    R.replay = null;
    const fn = KINDS[it.kind];
    current = fn ? fn(R, it, qcol) : null;
    body.scrollTop = 0;
    ctx.root.parentElement && (ctx.root.parentElement.scrollTop = 0);
  }

  function showFeedback(rec, extra) {
    feedbackShown = true;
    const it = rec.item;
    const c = rec.c;
    const verdict = c >= 0.99 ? "Benar!" : c <= 0.01 ? "Kurang tepat" : "Skor " + pct(c);
    const box = el("div", { cls: "tsh-feedback " + (c >= 0.99 ? "is-good" : c >= 0.5 ? "is-mid" : "is-bad") }, [
      el("div", { cls: "tsh-feedback-verdict" }, [iconEl(c >= 0.99 ? "check" : c >= 0.5 ? "star" : "x", 18), el("span", { text: verdict })]),
    ]);
    if (rec.correct && c < 0.99) box.append(el("div", { cls: "tsh-feedback-correct" }, [el("b", { text: "Jawaban: " }), rec.correct]));
    if (rec.explanation) box.append(el("div", { cls: "tsh-feedback-expl", text: rec.explanation }));
    if (extra.node) box.append(extra.node);
    const script = (it.group && it.group.kind === "audio" && it.group.script) || it.script;
    if (script) {
      const tr = transcript(script);
      tr.style.display = "none";
      box.append(btn("Lihat transkrip", (e) => { tr.style.display = tr.style.display === "none" ? "" : "none"; }, "tsh-btn-ghost tsh-btn-small", "eye"), tr);
    }
    const nextB = btn(idx + 1 >= items.length ? "Lihat hasil" : "Lanjut", () => advance(), "mod-cta", null);
    nextB.append(el("span", { cls: "tsh-kbd", text: "Enter" }));
    box.append(el("div", { cls: "tsh-q-actions" }, [nextB]));
    const host = body.querySelector(".tsh-q-col") || body;
    host.append(box);
    const verdictEl = box.querySelector(".tsh-feedback-verdict");
    if (c >= 0.99) floatText(verdictEl, combo >= 3 ? "+10 XP · combo ×" + combo : "+10 XP", "is-good");
    else if (c < 0.5) shake(box);
    if (combo > 0 && combo % 5 === 0) confetti(50);
    setTimeout(() => box.scrollIntoView && box.scrollIntoView({ block: "nearest", behavior: "smooth" }), 30);
  }

  function audioPanel(it) {
    const g = it.group && it.group.kind === "audio" ? it.group : null;
    const key = g ? g.id : it.id;
    const script = g ? g.script : it.script;
    const limit = exam ? Math.max(1, store.settings.examPlays || 1) : Infinity;
    const panel = el("div", { cls: "tsh-audio" });
    const status = el("div", { cls: "tsh-audio-status" });
    const lineEl = el("div", { cls: "tsh-audio-line" });
    const playB = el("button", { cls: "tsh-play tsh-play-lg", title: "Putar audio (R)" }, [iconEl("play", 26)]);
    const update = () => {
      const n = playCounts[key] || 0;
      status.textContent = exam ? "Diputar " + n + " / " + limit + " kali" : n ? "Boleh diputar ulang (R)" : "Tekan untuk memutar";
      playB.disabled = n >= limit;
    };
    const play = async (withQ) => {
      if ((playCounts[key] || 0) >= limit) return;
      playCounts[key] = (playCounts[key] || 0) + 1;
      update();
      panel.classList.add("is-playing");
      await tts.speakScript(script, { onLine: (i, ln) => { lineEl.textContent = ln ? SPEAKER_LABEL[ln.sp] + " berbicara…" : ""; } });
      if (withQ && it.speakQuestion && panel.isConnected) await tts.speak("Question. " + it.prompt);
      panel.classList.remove("is-playing");
      lineEl.textContent = "";
    };
    playB.addEventListener("click", () => play(true));
    panel.append(playB, el("div", { cls: "tsh-audio-info" }, [el("div", { cls: "tsh-audio-title", text: g ? g.title : it.type === "lcr" ? "Dengarkan kalimatnya" : "Dengarkan percakapan" }), status, lineEl]));
    if (!tts.available() || !tts.hasVoices()) {
      const tr = transcript(script);
      if (!exam) tr.style.display = "none";
      panel.append(el("div", { cls: "tsh-warn" }, ["Suara bahasa Inggris belum terdeteksi di perangkat ini (umum di Android). ", !exam ? btn("Tampilkan transkrip", () => { tr.style.display = ""; }, "tsh-btn-small tsh-btn-ghost") : "Transkrip ditampilkan."]), tr);
    }
    update();
    R.replay = () => play(false);
    const already = playCounts[key] > 0;
    setTimeout(() => {
      if (!panel.isConnected) return;
      if (!already && (store.settings.autoPlay || exam)) play(true);
      else if (already && it.speakQuestion) tts.speak("Question. " + it.prompt);
    }, 250);
    return panel;
  }

  function passagePanel(group) {
    const p = el("div", { cls: "tsh-passage" + (group.small ? " is-small" : "") });
    const save = el("button", { cls: "tsh-iconbtn", title: "Jadikan kata terpilih flashcard", on: { click: () => { const s = window.getSelection ? String(window.getSelection()) : ""; plugin.addCardFromSelection(s.trim(), sentenceOf(group.text, s.trim())); } } }, [iconEl("cards", 16)]);
    const speak = el("button", { cls: "tsh-iconbtn", title: "Bacakan teks terpilih / seluruh bacaan", on: { click: () => { const s = window.getSelection ? String(window.getSelection()).trim() : ""; if (tts.speaking) tts.stop(); else tts.speak(s || group.text); } } }, [iconEl("play", 16)]);
    p.append(el("div", { cls: "tsh-passage-head" }, [el("div", { cls: "tsh-passage-title", text: group.title }), el("div", { cls: "tsh-row" }, [speak, save])]));
    const paras = group.text.split(/\n\n+/);
    paras.forEach((para, i) => {
      const lines = para.split("\n");
      const pe = el("p", { cls: "tsh-para" });
      if (paras.length > 1 && !group.small) pe.append(el("span", { cls: "tsh-para-num" + (group.letters ? " is-letter" : ""), text: group.letters ? LETTERS[i] || String(i + 1) : String(i + 1) }));
      lines.forEach((ln, j) => { if (j) pe.append(el("br")); pe.append(document.createTextNode(ln)); });
      p.append(pe);
    });
    return p;
  }

  function finish(timeout) {
    if (finished) return;
    finished = true;
    tts.stop();
    if (current && current.cleanup) current.cleanup();
    if (exam) {
      for (let i = results.length; i < items.length; i++) {
        const it = items[i];
        results.push({ item: it, c: 0, given: null, ms: 0, skipped: true, explanation: it.explanation });
        store.logAttempt({ k: it.skill, y: it.type, c: 0, ms: 0, m: "x", q: it.id, topic: it.topic });
      }
    }
    const perfect = results.length >= 10 && results.every((r) => r.c >= 0.99);
    const summary = { title: params.title, results, mode: params.mode, type: params.type, timeout, elapsed: (Date.now() - startedAt) / 1000, xp: store.data.xp - xp0, bestCombo };
    ctx.afterActivity({ perfect });
    if (params.onDone) params.onDone(summary);
    else ctx.replace("results", summary);
  }

  ctx.onKey((e) => {
    if (feedbackShown && e.key === "Enter") { advance(); return true; }
    if ((e.key === "r" || e.key === "R") && R.replay && !feedbackShown) { R.replay(); return true; }
    if (current && current.key && !feedbackShown) return current.key(e);
    return false;
  });

  if (!items.length) { body.append(el("div", { cls: "tsh-card", text: "Tidak ada soal." })); return; }
  show();
}

function transcript(script) {
  const box = el("div", { cls: "tsh-transcript" });
  for (const ln of parseScript(script)) box.append(el("div", { cls: "tsh-tr-line" }, [el("b", { text: SPEAKER_LABEL[ln.sp] + ": " }), ln.text]));
  return box;
}

function sentenceOf(text, word) {
  if (!word) return "";
  const sents = text.replace(/\n+/g, " ").match(/[^.!?]+[.!?]/g) || [];
  return (sents.find((s) => s.toLowerCase().includes(word.toLowerCase())) || "").trim();
}

// ===== Jenis soal =====
const KINDS = {};

export function promptEl(text) {
  const d = el("div", { cls: "tsh-q-prompt" });
  String(text).split("\n").forEach((line, li) => {
    if (li) d.append(el("br"));
    line.split(/(«[^»]+»)/).forEach((seg) => {
      if (/^«.*»$/.test(seg)) d.append(el("mark", { cls: "tsh-mark", text: seg.slice(1, -1) }));
      else if (seg) d.append(document.createTextNode(seg));
    });
  });
  return d;
}

KINDS.mcq = (R, it, box) => {
  box.append(promptEl(it.prompt));
  let sel = -1, locked = false;
  const opts = it.options.map((o, i) => el("button", { cls: "tsh-opt" + (it.options.length > 4 ? " is-compact" : ""), on: { click: () => choose(i) } }, [el("span", { cls: "tsh-opt-key", text: it.optKeys ? it.optKeys[i] : LETTERS[i] }), el("span", { cls: "tsh-opt-text", text: o })]));
  const keyOf = (i) => (it.optKeys ? it.optKeys[i] : LETTERS[i]);
  box.append(el("div", { cls: "tsh-opts" }, opts));
  const confirmB = btn(R.exam ? "Berikutnya" : "Periksa", () => confirm(), "mod-cta");
  confirmB.disabled = true;
  box.append(el("div", { cls: "tsh-q-actions" }, [confirmB]));
  function choose(i) { if (locked) return; sel = i; opts.forEach((b, j) => b.classList.toggle("is-selected", j === i)); confirmB.disabled = false; }
  function confirm() {
    if (locked || sel < 0) return;
    locked = true;
    const ok = sel === it.answer;
    if (!R.exam) { opts[it.answer].classList.add("is-correct"); if (!ok) opts[sel].classList.add("is-wrong"); opts.forEach((b) => (b.disabled = true)); }
    confirmB.remove();
    R.submit(ok ? 1 : 0, keyOf(sel) + ". " + it.options[sel], { correct: keyOf(it.answer) + ". " + it.options[it.answer] });
  }
  return {
    key(e) {
      const k = e.key.toLowerCase();
      let ix = "123456789".indexOf(k);
      if (ix < 0 && k.length === 1) ix = "abcdefghij".indexOf(k);
      if (ix >= 0 && ix < it.options.length && !locked) { choose(ix); return true; }
      if (e.key === "Enter" && !locked && sel >= 0) { confirm(); return true; }
      return false;
    },
  };
};

KINDS.errorid = (R, it, box) => {
  box.append(el("div", { cls: "tsh-q-instr", text: "Klik bagian bergaris bawah yang SALAH." }));
  const parts = parseErrorSentence(it.sentence);
  let sel = null, locked = false;
  const segs = {};
  const sent = el("div", { cls: "tsh-err-sentence" });
  for (const p of parts) {
    if (!p.letter) { sent.append(document.createTextNode(p.t)); continue; }
    const s = el("button", { cls: "tsh-err-seg", on: { click: () => choose(p.letter) } }, [el("span", { cls: "tsh-err-text", text: p.t }), el("span", { cls: "tsh-err-letter", text: p.letter })]);
    segs[p.letter] = s;
    sent.append(s);
  }
  box.append(sent);
  const confirmB = btn(R.exam ? "Berikutnya" : "Periksa", () => confirm(), "mod-cta");
  confirmB.disabled = true;
  box.append(el("div", { cls: "tsh-q-actions" }, [confirmB]));
  function choose(l) { if (locked) return; sel = l; for (const k in segs) segs[k].classList.toggle("is-selected", k === l); confirmB.disabled = false; }
  function confirm() {
    if (locked || !sel) return;
    locked = true;
    const ok = sel === it.answer;
    if (!R.exam) { segs[it.answer].classList.add("is-correct"); if (!ok) segs[sel].classList.add("is-wrong"); }
    confirmB.remove();
    const txt = (parts.find((p) => p.letter === it.answer) || {}).t;
    R.submit(ok ? 1 : 0, sel, { correct: it.answer + " (" + txt + ")" });
  }
  return {
    key(e) {
      const k = e.key.toUpperCase();
      if ("ABCD".includes(k) && k.length === 1 && !locked) { choose(k); return true; }
      if ("1234".includes(e.key) && !locked) { choose("ABCD"["1234".indexOf(e.key)]); return true; }
      if (e.key === "Enter" && sel && !locked) { confirm(); return true; }
      return false;
    },
  };
};

KINDS.typein = (R, it, box) => {
  box.append(el("div", { cls: "tsh-q-instr", text: (it.instr || "Ketik bentuk kata kerja yang tepat untuk mengisi bagian kosong.") + (it.hint ? " " + it.hint : "") }));
  box.append(promptEl(it.prompt));
  const inp = el("input", { cls: "tsh-input tsh-type-input", attr: { type: "text", placeholder: it.placeholder || "mis. has finished", autocomplete: "off", spellcheck: "false", autocapitalize: "off" } });
  inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); confirm(); } });
  box.append(inp);
  const confirmB = btn(R.exam ? "Berikutnya" : "Periksa", () => confirm(), "mod-cta");
  box.append(el("div", { cls: "tsh-q-actions" }, [confirmB]));
  setTimeout(() => inp.focus(), 50);
  let locked = false;
  function confirm() {
    if (locked || !inp.value.trim()) return;
    locked = true;
    const cmp = it.cmp === "gap" ? gapSame : sameAnswer;
    const ok = [it.answer].concat(it.alts || []).some((a) => cmp(inp.value, a));
    inp.disabled = true; inp.classList.add(ok ? "is-correct" : "is-wrong");
    confirmB.remove();
    R.submit(ok ? 1 : 0, inp.value, { correct: it.answer + (it.alts && it.alts.length ? " (juga diterima: " + it.alts.join(", ") + ")" : "") });
  }
  return { key() { return false; } };
};

KINDS.irregular = (R, it, box) => {
  box.append(el("div", { cls: "tsh-irr-card" }, [
    el("div", { cls: "tsh-muted", text: "Kata kerja dasar (V1)" }),
    el("div", { cls: "tsh-irr-v1" }, [el("span", { text: it.v1 }), el("button", { cls: "tsh-play tsh-play-sm", on: { click: () => R.tts.speak(it.v1) } }, [iconEl("play", 12)])]),
    el("div", { cls: "tsh-muted", text: it.m }),
  ]));
  const i2 = el("input", { cls: "tsh-input", attr: { type: "text", placeholder: "V2 (past)", autocomplete: "off", spellcheck: "false", autocapitalize: "off" } });
  const i3 = el("input", { cls: "tsh-input", attr: { type: "text", placeholder: "V3 (past participle)", autocomplete: "off", spellcheck: "false", autocapitalize: "off" } });
  i2.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); i3.focus(); } });
  i3.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); confirm(); } });
  box.append(el("div", { cls: "tsh-irr-inputs" }, [el("label", {}, [el("span", { text: "V2" }), i2]), el("label", {}, [el("span", { text: "V3" }), i3])]));
  const confirmB = btn(R.exam ? "Berikutnya" : "Periksa", () => confirm(), "mod-cta");
  box.append(el("div", { cls: "tsh-q-actions" }, [confirmB]));
  setTimeout(() => i2.focus(), 50);
  let locked = false;
  const okForm = (val, forms) => forms.split("/").some((f) => f.toLowerCase() === val.trim().toLowerCase());
  function confirm() {
    if (locked) return; locked = true;
    const a = okForm(i2.value, it.v2), b = okForm(i3.value, it.v3);
    [[i2, a], [i3, b]].forEach(([x, ok]) => { x.disabled = true; x.classList.add(ok ? "is-correct" : "is-wrong"); });
    confirmB.remove();
    R.submit((a ? 0.5 : 0) + (b ? 0.5 : 0), i2.value + " – " + i3.value, { correct: it.v1 + " – " + it.v2 + " – " + it.v3, explanation: "Pola " + it.pattern + " · " + it.m });
    if (!R.exam) R.tts.speak(it.v1 + ", " + it.v2.split("/")[0] + ", " + it.v3.split("/")[0]);
  }
  return { key() { return false; } };
};

KINDS.ctw = (R, it, box) => {
  box.append(el("div", { cls: "tsh-q-instr", text: "Lengkapi huruf yang hilang pada setiap kata." }));
  const tokens = makeCTW(it.text);
  const inputs = [];
  const para = el("div", { cls: "tsh-ctw" });
  for (const t of tokens) {
    if (!t.gap) { para.append(document.createTextNode(t.t)); continue; }
    const inp = el("input", { cls: "tsh-ctw-input", attr: { type: "text", maxlength: String(t.missing.length + 2), autocomplete: "off", spellcheck: "false", autocapitalize: "off" }, style: { width: Math.max(2, t.missing.length + 1) + "ch" } });
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); confirm(); } });
    inputs.push({ inp, t });
    para.append(el("span", { cls: "tsh-ctw-word" }, [el("span", { text: t.prefix }), inp]));
  }
  box.append(para);
  const confirmB = btn(R.exam ? "Berikutnya" : "Periksa", () => confirm(), "mod-cta");
  box.append(el("div", { cls: "tsh-q-actions" }, [confirmB]));
  setTimeout(() => inputs[0] && inputs[0].inp.focus(), 50);
  let locked = false;
  function confirm() {
    if (locked) return; locked = true;
    let ok = 0;
    const given = [];
    for (const { inp, t } of inputs) {
      const v = inp.value.trim().toLowerCase();
      const good = v === t.missing.toLowerCase();
      given.push(t.prefix + v);
      if (good) ok++;
      if (!R.exam) { inp.classList.add(good ? "is-correct" : "is-wrong"); inp.disabled = true; if (!good) inp.parentElement.append(el("span", { cls: "tsh-ctw-fix", text: t.full })); }
    }
    confirmB.remove();
    R.submit(inputs.length ? ok / inputs.length : 0, given.join(", "), { correct: inputs.map((x) => x.t.full).join(", "), explanation: ok + " dari " + inputs.length + " kata tepat." });
  }
  return { key() { return false; } };
};

KINDS.bas = (R, it, box) => {
  const { chunks, punct } = basChunks(it.answer);
  box.append(el("div", { cls: "tsh-bas-context" }, [el("button", { cls: "tsh-play tsh-play-sm", on: { click: () => R.tts.speak(it.context) } }, [iconEl("play", 12)]), el("span", { cls: "tsh-bas-speaker", text: "A: " }), el("span", { text: it.context })]));
  box.append(el("div", { cls: "tsh-q-instr", text: "Susun potongan di bawah menjadi balasan yang benar (klik atau tekan angka)." }));
  let order = shuffle(chunks.map((c, i) => i));
  if (order.every((v, i) => v === i) && chunks.length > 1) order = order.reverse();
  const placed = [];
  const answerEl = el("div", { cls: "tsh-bas-answer" });
  const poolEl = el("div", { cls: "tsh-bas-pool" });
  box.append(el("div", { cls: "tsh-bas-b" }, [el("span", { cls: "tsh-bas-speaker", text: "B: " }), answerEl, el("span", { cls: "tsh-bas-punct", text: punct })]), poolEl);
  const confirmB = btn(R.exam ? "Berikutnya" : "Periksa", () => confirm(), "mod-cta");
  confirmB.disabled = true;
  const resetB = btn("Ulang", () => { placed.length = 0; draw(); }, "tsh-btn-ghost", "repeat");
  box.append(el("div", { cls: "tsh-q-actions" }, [resetB, confirmB]));
  let locked = false;
  function draw() {
    answerEl.replaceChildren(...(placed.length ? placed.map((ci, k) => el("button", { cls: "tsh-chunk is-placed", text: chunks[ci], on: { click: () => { if (locked) return; placed.splice(k, 1); draw(); } } })) : [el("span", { cls: "tsh-muted", text: "…" })]));
    const remaining = order.filter((ci) => !placed.includes(ci));
    poolEl.replaceChildren(...remaining.map((ci, k) => el("button", { cls: "tsh-chunk", on: { click: () => { if (locked) return; placed.push(ci); draw(); } } }, [el("span", { cls: "tsh-chunk-n", text: String(k + 1) }), chunks[ci]])));
    confirmB.disabled = placed.length !== chunks.length;
  }
  draw();
  function confirm() {
    if (locked || placed.length !== chunks.length) return;
    locked = true;
    const built = placed.map((ci) => chunks[ci]).join(" ");
    const ok = built === chunks.join(" ");
    if (!R.exam) answerEl.classList.add(ok ? "is-correct" : "is-wrong");
    confirmB.remove(); resetB.remove();
    R.submit(ok ? 1 : 0, built + punct, { correct: chunks.join(" ") + punct, explanation: "" });
    if (!R.exam) R.tts.speak(chunks.join(" ") + punct);
  }
  return {
    key(e) {
      if (locked) return false;
      const remaining = order.filter((ci) => !placed.includes(ci));
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= remaining.length) { placed.push(remaining[n - 1]); draw(); return true; }
      if (e.key === "Backspace" && placed.length) { placed.pop(); draw(); return true; }
      if (e.key === "Enter") { confirm(); return true; }
      return false;
    },
  };
};

KINDS.dict = (R, it, box) => {
  let plays = 0;
  const limit = R.exam ? 2 : Infinity;
  const status = el("span", { cls: "tsh-muted" });
  const play = () => { if (plays >= limit) return; plays++; status.textContent = R.exam ? "Diputar " + plays + "/" + limit : ""; R.tts.speak(it.sentence); };
  const slow = () => { R.tts.speak(it.sentence, { rateMul: 0.7 }); };
  box.append(el("div", { cls: "tsh-audio" }, [el("button", { cls: "tsh-play tsh-play-lg", on: { click: play } }, [iconEl("play", 26)]), el("div", { cls: "tsh-audio-info" }, [el("div", { cls: "tsh-audio-title", text: "Dengarkan lalu ketik kalimatnya" }), status, R.exam ? null : btn("Putar pelan", slow, "tsh-btn-ghost tsh-btn-small")])]));
  const ta = el("textarea", { cls: "tsh-input tsh-dict-area", attr: { rows: "2", placeholder: "Ketik kalimat yang kamu dengar… (Enter untuk periksa)", spellcheck: "false" } });
  ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); confirm(); } });
  box.append(ta);
  const confirmB = btn(R.exam ? "Berikutnya" : "Periksa", () => confirm(), "mod-cta");
  box.append(el("div", { cls: "tsh-q-actions" }, [confirmB]));
  R.replay = play;
  setTimeout(() => { play(); ta.focus(); }, 250);
  let locked = false;
  function confirm() {
    if (locked) return; locked = true;
    const d = diffWords(it.sentence, ta.value);
    const node = el("div", { cls: "tsh-diff" }, d.words.map((w) => el("span", { cls: w.ok ? "is-ok" : "is-miss", text: w.w + " " })));
    ta.disabled = true; confirmB.remove();
    const c = d.score >= 0.999 ? 1 : Math.round(d.score * 100) / 100;
    R.submit(c, ta.value, { correct: it.sentence, explanation: "Kata hijau = tepat, merah = terlewat/salah.", node });
  }
  return { key() { return false; } };
};

// Widget perekam suara
function recorderWidget(R, opts) {
  const wrap = el("div", { cls: "tsh-rec" });
  const supported = Recorder.supported();
  const bar = progress(0, "tsh-progress-thin");
  const label = el("span", { cls: "tsh-rec-label" });
  const audioHost = el("div", { cls: "tsh-rec-audio" });
  const recB = btn("Rekam", () => toggle(), "tsh-btn-rec", "mic");
  let rec = null, timer = null, t0 = 0, url = null, stopped = false;
  wrap.append(el("div", { cls: "tsh-row" }, [recB, label]), bar, audioHost);
  if (!supported) {
    recB.disabled = true;
    label.textContent = "Mikrofon/perekam tidak didukung di perangkat ini. Ucapkan jawabanmu dengan lantang, lalu nilai sendiri.";
  } else label.textContent = "Maks " + opts.maxSec + " detik";
  async function start() {
    try {
      rec = new Recorder();
      await rec.start();
    } catch (e) {
      label.textContent = "Tidak bisa mengakses mikrofon: " + (e.message || e) + ". Ucapkan dengan lantang lalu nilai sendiri.";
      rec = null; if (opts.onDone) opts.onDone(null); return;
    }
    t0 = Date.now();
    wrap.classList.add("is-recording");
    recB.querySelector("span").textContent = "Berhenti";
    timer = setInterval(() => {
      const s = (Date.now() - t0) / 1000;
      bar.firstChild.style.width = Math.min(100, (s / opts.maxSec) * 100) + "%";
      label.textContent = "Merekam… " + fmtClock(opts.maxSec - s);
      if (s >= opts.maxSec) stop();
    }, 200);
  }
  async function stop() {
    if (!rec) return;
    clearInterval(timer);
    const r = rec; rec = null;
    const blob = await r.stop();
    wrap.classList.remove("is-recording");
    recB.querySelector("span").textContent = "Rekam ulang";
    label.textContent = "Selesai (" + Math.round((Date.now() - t0) / 1000) + " detik)";
    if (blob) {
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(blob);
      audioHost.replaceChildren(el("audio", { attr: { controls: "", src: url } }));
      if (R.settings.saveRecordings && opts.name) R.plugin.saveRecording(blob, opts.name, r.ext);
    }
    if (!stopped && opts.onDone) opts.onDone(blob);
  }
  function toggle() { if (rec) stop(); else start(); }
  return {
    el: wrap, start, stop,
    cleanup() { stopped = true; clearInterval(timer); if (rec) { rec.release(); rec = null; } if (url) URL.revokeObjectURL(url); },
  };
}

function selfRate(choices, onPick) {
  const row = el("div", { cls: "tsh-selfrate" });
  choices.forEach(([label, val, cls]) => row.append(el("button", { cls: "tsh-btn " + (cls || ""), text: label, on: { click: () => { row.querySelectorAll("button").forEach((b) => (b.disabled = true)); onPick(val, label); } } })));
  return row;
}

KINDS.lar = (R, it, box) => {
  const words = it.sentence.split(/\s+/).length;
  const maxSec = Math.max(6, Math.round(4 + words * 0.7));
  box.append(el("div", { cls: "tsh-q-instr", text: (it.title ? it.title + " — " : "") + "Dengarkan kalimat sekali, lalu ulangi persis seperti yang kamu dengar." }));
  const textEl = el("div", { cls: "tsh-lar-text is-hidden", text: it.sentence });
  const play = () => R.tts.speak(it.sentence);
  box.append(el("div", { cls: "tsh-audio" }, [el("button", { cls: "tsh-play tsh-play-lg", on: { click: play } }, [iconEl("play", 26)]), el("div", { cls: "tsh-audio-info" }, [el("div", { cls: "tsh-audio-title", text: "Kalimat " + it.id.split("-").pop() + " dari 7" }), R.exam ? null : btn("Tampilkan teks", () => textEl.classList.toggle("is-hidden"), "tsh-btn-ghost tsh-btn-small", "eye")])]));
  box.append(textEl);
  R.replay = R.exam ? null : play;
  const rw = recorderWidget(R, { maxSec, name: "listen-repeat-" + it.id, onDone: () => askRate() });
  box.append(rw.el);
  const rateHost = el("div");
  box.append(rateHost);
  let asked = false;
  if (!Recorder.supported()) askRate();
  else if (!R.exam) rateHost.append(btn("Lewati rekaman, nilai sendiri", () => askRate(), "tsh-btn-ghost tsh-btn-small"));
  function askRate() {
    if (asked) return; asked = true;
    textEl.classList.remove("is-hidden");
    rateHost.replaceChildren(el("div", { cls: "tsh-q-instr", text: "Bandingkan dengan teks/audio. Seberapa tepat ulanganmu?" }), el("div", { cls: "tsh-row" }, [btn("Putar contoh", play, "tsh-btn-ghost", "play")]),
      selfRate([["Tepat semua", 1, "mod-cta"], ["1–2 kata meleset", 0.7], ["Banyak yang meleset", 0.3]], (v) => R.submit(v, "penilaian diri", { explanation: "Tips: tirukan juga tekanan kata dan intonasinya, bukan hanya kata-katanya.", silent: true })));
  }
  setTimeout(async () => {
    await play();
    if (R.exam && box.isConnected && Recorder.supported()) rw.start();
  }, 300);
  return { cleanup: () => rw.cleanup(), key() { return false; } };
};

KINDS.interview = (R, it, box) => {
  box.append(el("div", { cls: "tsh-interview" }, [
    el("div", { cls: "tsh-avatar" }, [iconEl("speech", 22)]),
    el("div", {}, [el("div", { cls: "tsh-muted", text: "Wawancara · " + it.title }), it.intro ? el("div", { cls: "tsh-intro", text: it.intro }) : null, el("div", { cls: "tsh-q-prompt", text: it.question })]),
  ]));
  const play = async () => { if (it.intro) await R.tts.speak(it.intro); await R.tts.speak(it.question, { keep: !!it.intro }); };
  box.append(el("div", { cls: "tsh-row" }, [btn("Dengar pertanyaan", () => play(), "tsh-btn-ghost", "play")]));
  const maxSec = it.maxSec || 45;
  const rw = recorderWidget(R, { maxSec, name: "interview-" + it.id, onDone: () => askRate() });
  box.append(rw.el);
  const tipsList = it.ielts && maxSec <= 30
    ? ["Jawab langsung, lalu kembangkan 1–2 kalimat (alasan/contoh).", "Hindari jawaban satu kata 'Yes/No'.", "Pakai variasi: 'I'd say…', 'To be honest…', 'Generally speaking…'."]
    : it.ielts
      ? ["Beri pendapat yang jelas.", "Jelaskan alasan + contoh (pribadi, negara, global).", "Bandingkan sudut pandang: 'On the other hand…'.", "Spekulasi masa depan: 'In the future, I imagine…'."]
      : ["Jawab langsung (1 kalimat).", "Beri 1–2 alasan.", "Tambahkan contoh nyata dari pengalamanmu.", "Tutup dengan kalimat ringkas yang menegaskan pendapat."];
  box.append(el("details", { cls: "tsh-details" }, [el("summary", { text: "Kerangka jawaban " + maxSec + " detik" }), el("ol", {}, tipsList.map((t) => el("li", { text: t })))]));
  const rateHost = el("div");
  box.append(rateHost);
  let asked = false;
  if (!Recorder.supported()) askRate();
  else if (!R.exam) rateHost.append(btn("Lewati rekaman, nilai sendiri", () => askRate(), "tsh-btn-ghost tsh-btn-small"));
  function askRate() {
    if (asked) return; asked = true;
    if (it.ielts) { rateHost.replaceChildren(ieltsRubric(R, IELTS_SPEAK_CRIT, "Dengarkan rekamanmu, lalu nilai dengan band IELTS (4–9):")); return; }
    const crit = [["Kelancaran", "Bicara tanpa banyak jeda/pengulangan"], ["Pengucapan", "Mudah dipahami, tekanan kata tepat"], ["Isi & organisasi", "Menjawab pertanyaan, ada alasan & contoh"]];
    const vals = [3, 3, 3];
    const host = el("div", { cls: "tsh-rubric" });
    crit.forEach(([name, desc], i) => {
      const row = el("div", { cls: "tsh-rubric-row" }, [el("div", {}, [el("b", { text: name }), el("div", { cls: "tsh-muted", text: desc })])]);
      const scale = el("div", { cls: "tsh-scale" });
      for (let v = 0; v <= 5; v++) scale.append(el("button", { cls: "tsh-scale-btn" + (v === vals[i] ? " is-active" : ""), text: String(v), on: { click: (e) => { vals[i] = v; scale.querySelectorAll("button").forEach((b, k) => b.classList.toggle("is-active", k === v)); } } }));
      row.append(scale);
      host.append(row);
    });
    rateHost.replaceChildren(el("div", { cls: "tsh-q-instr", text: "Dengarkan rekamanmu, lalu nilai dengan jujur (0–5):" }), host, el("div", { cls: "tsh-q-actions" }, [btn(R.exam ? "Berikutnya" : "Simpan penilaian", () => R.submit(mean(vals) / 5, "rubrik " + vals.join("/"), { explanation: "Skor rubrik rata-rata " + mean(vals).toFixed(1) + " / 5.", silent: true }), "mod-cta")]));
  }
  setTimeout(async () => {
    await play();
    if (R.exam && box.isConnected && Recorder.supported()) rw.start();
  }, 300);
  return { cleanup: () => rw.cleanup(), key() { return false; } };
};

// ===== Rubrik IELTS (band 4–9) =====
const IELTS_SPEAK_CRIT = [["Fluency & Coherence", "Lancar, jarang berhenti, ide runtut"], ["Lexical Resource", "Variasi kosakata, parafrase, kolokasi"], ["Grammatical Range & Accuracy", "Variasi struktur, sedikit kesalahan"], ["Pronunciation", "Jelas, intonasi & tekanan kata alami"]];
const IELTS_WRITE_CRIT = {
  task1: [["Task Achievement", "Ada overview, fitur utama, data akurat"], ["Coherence & Cohesion", "Paragraf logis, penghubung tepat"], ["Lexical Resource", "Kosakata tren/perbandingan bervariasi"], ["Grammatical Range & Accuracy", "Struktur beragam, sedikit kesalahan"]],
  task2: [["Task Response", "Menjawab semua bagian soal, posisi jelas"], ["Coherence & Cohesion", "Paragraf logis, satu ide pokok per paragraf"], ["Lexical Resource", "Kosakata akademik tepat & bervariasi"], ["Grammatical Range & Accuracy", "Kalimat kompleks, sedikit kesalahan"]],
};
const BAND_HINT = { 4: "terbatas", 5: "cukup", 6: "kompeten", 7: "baik", 8: "sangat baik", 9: "ahli" };

function ieltsRubric(R, crit, title, init, extraBefore, onSave) {
  const vals = crit.map(() => init || 6);
  const host = el("div", { cls: "tsh-rubric" });
  const out = el("div", { cls: "tsh-band-out" });
  const upd = () => { const b = Math.round(mean(vals) * 2) / 2; out.replaceChildren(el("span", { text: "Band rata-rata " }), el("b", { text: b.toFixed(1) }), el("span", { cls: "tsh-muted", text: " · " + (BAND_HINT[Math.floor(b)] || "") })); };
  crit.forEach(([name, desc], i) => {
    const row = el("div", { cls: "tsh-rubric-row" }, [el("div", {}, [el("b", { text: name }), el("div", { cls: "tsh-muted", text: desc })])]);
    const scale = el("div", { cls: "tsh-scale" });
    for (let v = 4; v <= 9; v++) scale.append(el("button", { cls: "tsh-scale-btn" + (v === vals[i] ? " is-active" : ""), text: String(v), title: BAND_HINT[v], on: { click: () => { vals[i] = v; scale.querySelectorAll("button").forEach((b, k) => b.classList.toggle("is-active", k === v - 4)); upd(); } } }));
    row.append(scale);
    host.append(row);
  });
  upd();
  const save = () => { const b = mean(vals); if (onSave) onSave(b); R.submit(b / 9, "band " + vals.join("/"), { explanation: "Band rata-rata " + (Math.round(b * 2) / 2).toFixed(1) + " (penilaian diri berdasarkan descriptor IELTS).", silent: true }); };
  return el("div", { cls: "tsh-ielts-rubric" }, [el("div", { cls: "tsh-q-instr", text: title }), extraBefore || null, host, out, el("div", { cls: "tsh-q-actions" }, [btn(R.exam ? "Berikutnya" : "Simpan band", save, "mod-cta")])]);
}

KINDS.cuecard = (R, it, box) => {
  box.append(el("div", { cls: "tsh-cuecard" }, [
    el("div", { cls: "tsh-cuecard-kicker", text: "IELTS Speaking · Part 2" }),
    el("div", { cls: "tsh-cuecard-title", text: it.card }),
    el("div", { cls: "tsh-muted", text: "You should say:" }),
    el("ul", {}, it.bullets.map((b) => el("li", { text: b }))),
    el("div", { cls: "tsh-cuecard-explain", text: it.explainLine }),
  ]));
  const notes = el("textarea", { cls: "tsh-input tsh-cue-notes", attr: { rows: "4", placeholder: "Catatan kata kunci (1 menit)…", spellcheck: "false" } });
  const phase = el("div", { cls: "tsh-cue-phase" });
  const bar = progress(0, "tsh-progress-thin");
  const recHost = el("div");
  const rateHost = el("div");
  box.append(phase, bar, notes, recHost, rateHost);
  let iv = null, rw = null, asked = false;
  const rate = () => { if (asked) return; asked = true; clearInterval(iv); rateHost.replaceChildren(ieltsRubric(R, IELTS_SPEAK_CRIT, "Dengarkan rekamanmu dan nilai dengan band IELTS (4–9):")); };
  function startTalk() {
    clearInterval(iv);
    phase.replaceChildren(iconEl("mic", 16), el("span", { text: " Bicara 1–2 menit. Usahakan minimal 1 menit 30 detik." }));
    bar.firstChild.style.width = "0%";
    rw = recorderWidget(R, { maxSec: 120, name: "cuecard-" + it.id, onDone: () => rate() });
    recHost.replaceChildren(rw.el);
    if (Recorder.supported()) rw.start(); else rate();
    if (!R.exam && Recorder.supported()) rateHost.replaceChildren(btn("Lewati rekaman, nilai sendiri", () => rate(), "tsh-btn-ghost tsh-btn-small"));
  }
  const t0 = Date.now(), prep = 60;
  phase.replaceChildren(iconEl("clock", 16), el("span", { text: " Waktu persiapan 1:00" }));
  const skip = btn("Mulai bicara sekarang", () => startTalk(), "tsh-btn-small");
  recHost.append(skip);
  iv = setInterval(() => {
    const left = prep - (Date.now() - t0) / 1000;
    bar.firstChild.style.width = Math.min(100, ((prep - left) / prep) * 100) + "%";
    phase.replaceChildren(iconEl("clock", 16), el("span", { text: " Waktu persiapan " + fmtClock(left) }));
    if (left <= 0) { if (R.settings.sounds) beep(""); startTalk(); }
  }, 250);
  setTimeout(() => notes.focus(), 60);
  setTimeout(() => R.tts.speak(it.card), 200);
  return { cleanup: () => { clearInterval(iv); if (rw) rw.cleanup(); }, key() { return false; } };
};

const TRANSITIONS = ["however", "therefore", "for example", "for instance", "in addition", "moreover", "furthermore", "although", "because", "first", "second", "finally", "on the other hand", "in my opinion", "i believe", "as a result", "in conclusion", "while", "whereas", "instead", "also", "such as", "consequently", "that said", "overall"];

export function writingHeuristic(text, it, academicSet) {
  const words = countWords(text);
  const lower = " " + text.toLowerCase().replace(/\s+/g, " ") + " ";
  const sentences = (text.match(/[^.!?]+[.!?]/g) || []).length || (words ? 1 : 0);
  const avgLen = sentences ? words / sentences : 0;
  const trans = TRANSITIONS.filter((t) => lower.includes(" " + t + " ") || lower.includes(" " + t + ",")).length;
  const tokens = new Set(text.toLowerCase().match(/[a-z]+/g) || []);
  const acad = [...tokens].filter((w) => academicSet.has(w));
  let s = 0; const notes = [];
  const wr = Math.min(1, words / it.minWords);
  s += wr * 1.5; notes.push("Panjang: " + words + " kata (min " + it.minWords + ")");
  const sl = avgLen >= 10 && avgLen <= 26 ? 1 : avgLen > 0 ? 0.5 : 0; s += sl; notes.push("Rata-rata " + avgLen.toFixed(1) + " kata/kalimat");
  const tr = trans >= 3 ? 1 : trans >= 1 ? 0.5 : 0; s += tr; notes.push("Kata transisi: " + trans);
  const ac = acad.length >= 5 ? 1 : acad.length >= 2 ? 0.5 : 0; s += ac; notes.push("Kosakata akademik: " + acad.length + (acad.length ? " (" + acad.slice(0, 8).join(", ") + ")" : ""));
  if (it.mode === "task1") {
    const ov = /\b(overall|in general|it is clear that|it is evident|generally speaking)\b/i.test(text);
    const nums = (text.match(/\d+(\.\d+)?\s*(%|percent|per cent|percentage points|thousand|million|hours|years|doctors)?/gi) || []).length;
    s += (ov ? 0.25 : 0) + (nums >= 4 ? 0.25 : nums >= 2 ? 0.1 : 0);
    notes.push("Overview ('Overall…'): " + (ov ? "ada" : "BELUM ada — wajib untuk band 6+"));
    notes.push("Data/angka dikutip: " + nums);
    if (/\b(i think|i believe|in my opinion)\b/i.test(text)) notes.push("Hindari opini pribadi di Task 1.");
  } else if (it.mode === "task2") {
    const pos = /\b(i (strongly )?(agree|disagree|believe|would argue)|in my (view|opinion)|this essay (will|argues))\b/i.test(text);
    const concl = /\b(in conclusion|to conclude|to sum up|in summary|overall,)\b/i.test(text);
    const paras = text.split(/\n\s*\n/).filter((p) => p.trim().split(/\s+/).length >= 25).length;
    s += (pos ? 0.2 : 0) + (concl ? 0.15 : 0) + (paras >= 4 ? 0.15 : 0);
    notes.push("Posisi/opini jelas: " + (pos ? "ya" : "belum terlihat"));
    notes.push("Kesimpulan: " + (concl ? "ada" : "belum ada"));
    notes.push("Paragraf (≥25 kata): " + paras + " (ideal 4–5)");
  } else if (it.mode === "email") {
    const greet = /\b(dear|hi|hello)\b/i.test(text), close = /(regards|sincerely|best wishes|thank you|thanks|see you)/i.test(text);
    s += (greet ? 0.25 : 0) + (close ? 0.25 : 0); notes.push("Salam pembuka/penutup: " + (greet ? "ada" : "tidak ada") + " / " + (close ? "ada" : "tidak ada"));
  } else {
    const names = (it.posts || []).map((p) => p.name.toLowerCase());
    const ref = names.some((n) => lower.includes(n));
    s += ref ? 0.5 : 0; notes.push("Merespons teman diskusi: " + (ref ? "ya" : "belum"));
  }
  return { score: Math.min(5, s), words, notes, acad };
}

KINDS.write = (R, it, box) => {
  const academic = R.plugin.academicWordSet();
  if (it.mode === "task1" || it.mode === "task2") {
    box.append(el("div", { cls: "tsh-write-prompt" }, [
      el("div", { cls: "tsh-q-instr", text: (it.mode === "task1" ? "IELTS Writing Task 1" : "IELTS Writing Task 2 · " + it.essayKind) + " · " + it.minutes + " menit · min. " + it.minWords + " kata" }),
      el("p", { cls: "tsh-ielts-prompt", text: it.prompt }),
      it.mode === "task1" ? renderChart(it.chart) : null,
    ]));
  } else if (it.mode === "email") {
    box.append(el("div", { cls: "tsh-write-prompt" }, [el("div", { cls: "tsh-q-instr", text: "Write an Email · " + it.minutes + " menit" }), el("p", { text: it.situation }), el("div", { text: "Dalam email-mu, lakukan:" }), el("ul", {}, it.tasks.map((t) => el("li", { text: t })))]));
  } else {
    const posts = el("div", { cls: "tsh-posts" }, it.posts.map((p) => el("div", { cls: "tsh-post" }, [el("div", { cls: "tsh-post-name", text: p.name }), el("div", { text: p.text })])));
    box.append(el("div", { cls: "tsh-write-prompt" }, [el("div", { cls: "tsh-q-instr", text: "Academic Discussion · " + it.minutes + " menit · min. " + it.minWords + " kata" }), el("div", { cls: "tsh-prof" }, [el("b", { text: it.professor + ": " }), it.question]), posts]));
  }
  const ta = el("textarea", { cls: "tsh-input tsh-write-area", attr: { rows: it.mode === "task2" ? "16" : "12", placeholder: it.mode === "email" ? "Dear …," : it.mode === "task1" ? "The chart shows… Overall, …" : it.mode === "task2" ? "Pendahuluan (parafrase + posisi)…" : "Tulis tanggapanmu di sini…", spellcheck: "false" } });
  const statsEl = el("div", { cls: "tsh-write-stats" });
  const timerEl = el("span", { cls: "tsh-timer" });
  box.append(el("div", { cls: "tsh-row tsh-row-between" }, [statsEl, timerEl]), ta);
  const checklist = el("div", { cls: "tsh-checklist" });
  const checks = it.mode === "email" ? it.tasks
    : it.mode === "task1" ? ["Kalimat pembuka memparafrase soal", "Paragraf overview (tren/fitur utama)", "2 paragraf detail dengan angka", "Membandingkan, tanpa opini pribadi"]
      : it.mode === "task2" ? ["Pendahuluan: parafrase + posisi jelas", "2 paragraf isi: ide pokok + penjelasan + contoh", "Menjawab SEMUA bagian pertanyaan", "Kesimpulan menegaskan posisi"]
        : ["Menyatakan pendapat dengan jelas", "Menanggapi minimal satu teman", "Memberi alasan dan contoh", "Menambah gagasan baru"];
  checks.forEach((c) => checklist.append(el("label", { cls: "tsh-check" }, [el("input", { attr: { type: "checkbox" } }), el("span", { text: c })])));
  box.append(checklist);
  const submitB = btn(R.exam ? "Kirim & lanjut" : "Selesai menulis", () => submit(), "mod-cta");
  box.append(el("div", { cls: "tsh-q-actions" }, [submitB]));
  const end = Date.now() + it.minutes * 60000;
  const tick = () => {
    const left = (end - Date.now()) / 1000;
    timerEl.replaceChildren(iconEl("clock", 14), document.createTextNode(" " + fmtClock(left)));
    timerEl.classList.toggle("is-low", left < 60);
    if (left <= 0 && R.exam && !locked) submit();
  };
  const iv = setInterval(tick, 500); tick();
  const upd = () => { const w = countWords(ta.value); statsEl.textContent = w + " kata" + (w < it.minWords ? " · target " + it.minWords : " ✓"); statsEl.classList.toggle("is-ok", w >= it.minWords); };
  ta.addEventListener("input", upd); upd();
  setTimeout(() => ta.focus(), 50);
  let locked = false;
  function submit() {
    if (locked) return; locked = true;
    clearInterval(iv);
    ta.disabled = true; submitB.remove();
    const h = writingHeuristic(ta.value, it, academic);
    R.store.data.writings.push({ t: Date.now(), id: it.id, type: it.mode, text: ta.value, score: h.score });
    if (R.store.data.writings.length > 60) R.store.data.writings.shift();
    const isIelts = it.mode === "task1" || it.mode === "task2";
    const hBand = Math.max(3, Math.min(9, Math.round((3 + h.score * 1.2) * 2) / 2));
    if (R.exam) { if (isIelts) R.submit(hBand / 9, ta.value, { explanation: "Perkiraan band otomatis " + hBand.toFixed(1) + " (heuristik)." }); else R.submit(h.score / 5, ta.value, { explanation: "Skor otomatis " + h.score.toFixed(1) + "/5." }); return; }
    if (isIelts) {
      const panel = el("div", { cls: "tsh-card tsh-write-review" }, [
        el("div", { cls: "tsh-card-title" }, [iconEl("chart"), el("span", { text: "Analisis otomatis: perkiraan band " + hBand.toFixed(1) })]),
        el("ul", {}, h.notes.map((n) => el("li", { text: n }))),
      ]);
      const sampleText = it.sample || it.outline;
      const sample = el("div", { cls: "tsh-sample" }, [el("div", { cls: "tsh-card-title", text: it.sample ? "Contoh jawaban (target band 7+)" : "Kerangka jawaban band 7+" }), ...sampleText.split("\n").map((l) => el("div", { text: l || " " }))]);
      panel.append(el("details", { cls: "tsh-details", attr: { open: "" } }, [el("summary", { text: it.sample ? "Lihat contoh jawaban" : "Lihat kerangka" }), sample]));
      panel.append(ieltsRubric(R, IELTS_WRITE_CRIT[it.mode], "Bandingkan dengan contoh, lalu nilai tulisanmu per kriteria (band 4–9):", Math.max(4, Math.min(9, Math.round(hBand))), btn("Simpan ke vault", () => R.plugin.saveWriting(it, ta.value, h), "tsh-btn-ghost tsh-btn-small", "save")));
      box.append(panel);
      return;
    }
    const vals = [Math.round(h.score), Math.round(h.score), Math.round(h.score)];
    const panel = el("div", { cls: "tsh-card tsh-write-review" }, [
      el("div", { cls: "tsh-card-title" }, [iconEl("chart"), el("span", { text: "Analisis otomatis: " + h.score.toFixed(1) + " / 5" })]),
      el("ul", {}, h.notes.map((n) => el("li", { text: n }))),
      el("div", { cls: "tsh-q-instr", text: "Bandingkan dengan contoh jawaban, lalu sesuaikan nilai rubrik (0–5):" }),
    ]);
    const crit = ["Tugas terpenuhi", "Organisasi & alur", "Tata bahasa & kosakata"];
    crit.forEach((name, i) => {
      const scale = el("div", { cls: "tsh-scale" });
      for (let v = 0; v <= 5; v++) scale.append(el("button", { cls: "tsh-scale-btn" + (v === vals[i] ? " is-active" : ""), text: String(v), on: { click: () => { vals[i] = v; scale.querySelectorAll("button").forEach((b, k) => b.classList.toggle("is-active", k === v)); } } }));
      panel.append(el("div", { cls: "tsh-rubric-row" }, [el("b", { text: name }), scale]));
    });
    const sample = el("div", { cls: "tsh-sample" }, [el("div", { cls: "tsh-card-title", text: "Contoh jawaban skor tinggi" }), ...it.sample.split("\n").map((l) => el("div", { text: l || " " }))]);
    panel.append(el("details", { cls: "tsh-details", attr: { open: "" } }, [el("summary", { text: "Lihat contoh jawaban" }), sample]));
    panel.append(el("div", { cls: "tsh-q-actions" }, [
      btn("Simpan ke vault", () => R.plugin.saveWriting(it, ta.value, h), "tsh-btn-ghost", "save"),
      btn("Simpan nilai", () => R.submit(mean(vals) / 5, ta.value, { explanation: "Nilai rubrik " + mean(vals).toFixed(1) + " / 5.", silent: true }), "mod-cta"),
    ]));
    box.append(panel);
  }
  return { cleanup: () => clearInterval(iv), key() { return false; } };
};

// ===== Hasil =====
export function renderResults(ctx, sum) {
  const { root, store } = ctx;
  const res = sum.results || [];
  const acc = res.length ? mean(res.map((r) => r.c)) : 0;
  ctx.header("Hasil: " + (sum.title || "Latihan"), { onBack: () => (sum.section ? ctx.back() : ctx.home()), sub: sum.timeout ? "Waktu habis" : sum.mode === "exam" ? "Mode ujian" : "Mode latihan" });
  const correct = res.filter((r) => r.c >= 0.99).length;
  const top = el("div", { cls: "tsh-card tsh-result-top" }, [
    ring(acc),
    el("div", { cls: "tsh-result-stats" }, [
      el("div", { cls: "tsh-h2", text: correct + " / " + res.length + " benar" }),
      el("div", { cls: "tsh-muted", text: "Waktu " + fmtClock(sum.elapsed || 0) + " · rata-rata " + Math.round((sum.elapsed || 0) / Math.max(1, res.length)) + " detik/soal · +" + (sum.xp || 0) + " XP" }),
      estLine(res),
    ]),
  ]);
  root.append(top);
  if (res.length >= 5 && acc >= 0.8) setTimeout(() => confetti(), 200);
  if (sum.bestCombo >= 3) top.querySelector(".tsh-result-stats").append(el("div", { cls: "tsh-combo is-static", text: "Combo terbaik ×" + sum.bestCombo }));
  // per topik / tipe soal
  const byTopic = {};
  res.forEach((r) => { const k = QTYPE_LABEL[r.item.topic] || topicName(ctx, r.item.topic) || TYPE_INFO[r.item.type].name; (byTopic[k] = byTopic[k] || []).push(r.c); });
  if (Object.keys(byTopic).length > 1) {
    const box = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title", text: "Rincian per jenis" })]);
    Object.entries(byTopic).sort((a, b) => mean(a[1]) - mean(b[1])).forEach(([k, xs]) => box.append(el("div", { cls: "tsh-bar-row" }, [el("span", { cls: "tsh-bar-label", text: k }), progress(mean(xs)), el("span", { cls: "tsh-bar-val", text: pct(mean(xs)) + " (" + xs.length + ")" })])));
    root.append(box);
  }
  const wrong = res.filter((r) => r.c < 0.99 && r.item.kind !== "write" && r.item.kind !== "lar" && r.item.kind !== "interview" && r.item.kind !== "cuecard");
  root.append(el("div", { cls: "tsh-row" }, [
    wrong.length ? btn("Ulangi yang salah (" + wrong.length + ")", () => startSet(ctx, null, { items: wrong.map((r) => r.item), title: "Ulangi yang salah" }), "mod-cta", "repeat") : null,
    sum.type ? btn("Set baru", () => { ctx.back(); startSet(ctx, sum.type, sum.mode === "exam" ? { mode: "exam" } : {}); }, "", "play") : null,
    btn("Beranda", () => ctx.home(), ""),
  ]));
  // pembahasan
  const list = el("div", { cls: "tsh-review-list" });
  res.forEach((r, i) => {
    const it = r.item;
    const q = (it.v1 ? it.v1 + " (" + it.m + ")" : it.card || it.prompt || it.sentence || it.question || it.context || (it.text ? it.text.slice(0, 90) + "…" : TYPE_INFO[it.type].name)).replace(/[«»]/g, "");
    const det = el("details", { cls: "tsh-review-item " + (r.c >= 0.99 ? "is-good" : r.c >= 0.5 ? "is-mid" : "is-bad") }, [
      el("summary", {}, [el("span", { cls: "tsh-review-n", text: String(i + 1) }), el("span", { cls: "tsh-review-q", text: q.replace(/\[([A-D]):([^\]]+)\]/g, "$2") }), el("span", { cls: "tsh-review-c", text: r.skipped ? "kosong" : r.c >= 0.99 ? "✓" : r.c <= 0.01 ? "✗" : pct(r.c) })]),
    ]);
    if (r.given != null && it.kind !== "write") det.append(el("div", {}, [el("b", { text: "Jawabanmu: " }), String(r.given)]));
    if (r.correct) det.append(el("div", {}, [el("b", { text: "Kunci: " }), r.correct]));
    if (r.explanation) det.append(el("div", { cls: "tsh-muted", text: r.explanation }));
    list.append(det);
  });
  root.append(el("div", { cls: "tsh-section-title", text: "Pembahasan" }), list);
}

function topicName(ctx, t) { const g = ctx.bank.grammar.find((x) => x.id === t); return g ? g.name : null; }

function estLine(res) {
  const types = new Set(res.map((r) => r.item.type));
  const acc = mean(res.map((r) => r.c));
  if (res.length < 5) return null;
  const parts = [];
  if ([...types].every((t) => ["itpA", "itpB", "itpC"].includes(t))) parts.push("Setara Listening ITP ≈ " + itpSection("L", acc));
  else if ([...types].every((t) => ["structure", "errorid"].includes(t))) parts.push("Setara Structure ITP ≈ " + itpSection("S", acc));
  else if ([...types].every((t) => t === "reading")) parts.push("Setara Reading ITP ≈ " + itpSection("R", acc));
  else if ([...types].every((t) => t === "ieltsL")) { parts.push("Setara IELTS Listening ≈ band " + ieltsBandLR("L", acc).toFixed(1)); return el("div", { cls: "tsh-est-line", text: parts.join(" · ") + " (perkiraan)" }); }
  else if ([...types].every((t) => t === "ieltsR")) { parts.push("Setara IELTS Academic Reading ≈ band " + ieltsBandLR("R", acc).toFixed(1)); return el("div", { cls: "tsh-est-line", text: parts.join(" · ") + " (perkiraan)" }); }
  else if ([...types].every((t) => /^ielts[WS]/.test(t))) { parts.push("Band IELTS ≈ " + ieltsBandWS(acc).toFixed(1)); return el("div", { cls: "tsh-est-line", text: parts.join(" · ") + " (penilaian diri)" }); }
  else if ([...types].every((t) => t.startsWith("vocab"))) return el("div", { cls: "tsh-est-line", text: "Latihan kosakata · akurasi " + pct(acc) });
  parts.push("band iBT ≈ " + bandFromAccuracy(acc).toFixed(1));
  return el("div", { cls: "tsh-est-line", text: parts.join(" · ") + " (perkiraan)" });
}

export function ring(frac, size) {
  size = size || 92;
  const r = size / 2 - 8, c = 2 * Math.PI * r;
  const wrap = el("div", { cls: "tsh-ring", style: { width: size + "px", height: size + "px" } });
  const ns = "http://www.w3.org/2000/svg";
  const s = document.createElementNS(ns, "svg");
  s.setAttribute("viewBox", "0 0 " + size + " " + size); s.setAttribute("width", size); s.setAttribute("height", size);
  const bg = document.createElementNS(ns, "circle");
  [["cx", size / 2], ["cy", size / 2], ["r", r], ["class", "tsh-ring-bg"]].forEach(([k, v]) => bg.setAttribute(k, v));
  const fg = document.createElementNS(ns, "circle");
  [["cx", size / 2], ["cy", size / 2], ["r", r], ["class", "tsh-ring-fg"], ["stroke-dasharray", c], ["stroke-dashoffset", c * (1 - Math.max(0, Math.min(1, frac)))], ["transform", "rotate(-90 " + size / 2 + " " + size / 2 + ")"]].forEach(([k, v]) => fg.setAttribute(k, v));
  s.append(bg, fg);
  wrap.append(s, el("div", { cls: "tsh-ring-label", text: pct(frac) }));
  return wrap;
}

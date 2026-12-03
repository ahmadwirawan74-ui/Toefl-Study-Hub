// Arena game: Kilat 60 detik, Cocokkan Pasangan, Susun Huruf, Lebah Ejaan, Tense Dash, Irregular Rush.
import { el, btn, iconEl, shuffle, fmtClock, normWord } from "../util";
import { confetti, floatText, shake, pop } from "../fx";
import { beep } from "../media";
import { TENSE_BY_ID } from "../tensebank";

export const GAMES = [
  { id: "kilat", name: "Kilat 60 Detik", icon: "bolt", desc: "Tebak arti kata secepat mungkin. Jawaban beruntun melipatgandakan poin.", color: "a" },
  { id: "match", name: "Cocokkan Pasangan", icon: "puzzle", desc: "Pasangkan kata Inggris dengan artinya. 3 ronde, adu waktu.", color: "b" },
  { id: "scramble", name: "Susun Huruf", icon: "shuffle", desc: "Susun huruf acak menjadi kata yang benar dari petunjuk artinya.", color: "c" },
  { id: "spelling", name: "Lebah Ejaan", icon: "headphones", desc: "Dengarkan kata, ketik ejaannya. 3 nyawa.", color: "d" },
  { id: "tensedash", name: "Tense Dash", icon: "clock", desc: "Pilih bentuk kata kerja yang tepat dalam 60 detik.", color: "e" },
  { id: "irrush", name: "Irregular Rush", icon: "repeat", desc: "Pilih pasangan V2–V3 yang benar secepat kilat.", color: "f" },
];

export function renderArena(ctx) {
  const { root, store } = ctx;
  const best = store.data.best || {};
  ctx.header("Arena Game", { sub: "Belajar sambil bermain · skor terbaik tersimpan" });
  root.append(el("div", { cls: "tsh-hero tsh-hero-arena" }, [el("div", { cls: "tsh-hero-text" }, [el("div", { cls: "tsh-hero-kicker", text: "ARENA" }), el("div", { cls: "tsh-hero-title", text: "Pecahkan rekormu sendiri" }), el("div", { cls: "tsh-hero-sub", text: "Setiap game memberi XP yang dihitung ke target harian dan streak." })])]));
  const grid = el("div", { cls: "tsh-grid tsh-grid-3" });
  for (const g of GAMES) {
    grid.append(el("button", { cls: "tsh-game-card tsh-g-" + g.color, on: { click: () => ctx.go("game", { id: g.id }) } }, [
      el("div", { cls: "tsh-game-icon" }, [iconEl(g.icon, 26)]),
      el("div", { cls: "tsh-game-name", text: g.name }),
      el("div", { cls: "tsh-game-desc", text: g.desc }),
      el("div", { cls: "tsh-game-best" }, [iconEl("trophy", 14), el("span", { text: best[g.id] ? "Rekor " + best[g.id] : "Belum ada rekor" })]),
    ]));
  }
  root.append(grid);
}

function shell(ctx, g) {
  const scoreEl = el("span", { cls: "tsh-game-score", text: "0" });
  const comboEl = el("span", { cls: "tsh-combo" });
  const timerEl = el("span", { cls: "tsh-timer" });
  ctx.header(g.name, { sub: g.desc, right: [comboEl, timerEl, el("span", { cls: "tsh-game-score-wrap" }, [iconEl("star", 14), scoreEl])] });
  const stage = el("div", { cls: "tsh-game-stage" });
  ctx.root.append(stage);
  return { scoreEl, comboEl, timerEl, stage };
}

function finishGame(ctx, g, score, detail) {
  const { store } = ctx;
  store.data.best = store.data.best || {};
  const prev = store.data.best[g.id] || 0;
  const isBest = score > prev;
  if (isBest) store.data.best[g.id] = score;
  const xp = Math.min(80, Math.max(2, Math.round(score / 2)));
  store.addXP(xp); store.save();
  ctx.afterActivity();
  if (isBest && score > 0) confetti();
  if (store.settings.sounds) beep("done");
  ctx.tts.stop();
  const st = ctx.root.querySelector(".tsh-game-stage");
  st.replaceChildren(el("div", { cls: "tsh-card tsh-done tsh-game-over" }, [
    el("div", { cls: "tsh-done-icon" }, [iconEl(isBest ? "trophy" : "star", 44)]),
    el("div", { cls: "tsh-h2", text: isBest && score > 0 ? "Rekor baru!" : "Permainan selesai" }),
    el("div", { cls: "tsh-big", text: String(score) }),
    el("div", { cls: "tsh-muted", text: (detail || "") + " · rekor sebelumnya " + prev + " · +" + xp + " XP" }),
    el("div", { cls: "tsh-row" }, [btn("Main lagi", () => ctx.replace("game", { id: g.id }), "mod-cta", "repeat"), btn("Arena", () => ctx.back(), "", "list")]),
  ]));
  ctx.onKey(null);
}

function countdown(ctx, seconds, timerEl, onEnd) {
  const end = Date.now() + seconds * 1000;
  let extra = 0, stopped = false;
  const tick = () => {
    if (stopped) return;
    const left = (end + extra - Date.now()) / 1000;
    timerEl.replaceChildren(iconEl("clock", 14), document.createTextNode(" " + fmtClock(left)));
    timerEl.classList.toggle("is-low", left < 10);
    if (left <= 0) { stopped = true; clearInterval(iv); onEnd(); }
  };
  const iv = setInterval(tick, 200);
  ctx.onCleanup(() => { stopped = true; clearInterval(iv); });
  tick();
  return { penalty: (s) => { extra -= s * 1000; tick(); }, stop: () => { stopped = true; clearInterval(iv); } };
}

function comboShow(comboEl, combo) {
  comboEl.textContent = combo >= 2 ? "Combo ×" + combo : "";
  comboEl.classList.toggle("is-hot", combo >= 5);
  if (combo >= 2) pop(comboEl);
}

function wordPool(ctx) { return ctx.bank.vocab.filter((v) => !v.w.includes(" ") && v.m.length < 48); }

export function renderGame(ctx, params) {
  const g = GAMES.find((x) => x.id === params.id) || GAMES[0];
  ({ kilat, match, scramble, spelling, tensedash, irrush })[g.id](ctx, g);
}

// --- Kilat: pilih arti ---
function kilat(ctx, g) {
  const ui = shell(ctx, g);
  const pool = shuffle(wordPool(ctx));
  let i = 0, score = 0, combo = 0, right = 0, total = 0, done = false;
  const t = countdown(ctx, 60, ui.timerEl, () => { done = true; finishGame(ctx, g, score, right + "/" + total + " benar"); });
  const next = () => {
    if (done) return;
    const w = pool[i++ % pool.length];
    const same = pool.filter((x) => x.topic === w.topic && x.m !== w.m);
    const opts = shuffle([w, ...shuffle(same.length >= 3 ? same : pool.filter((x) => x.m !== w.m)).slice(0, 3)]);
    ui.stage.replaceChildren(el("div", { cls: "tsh-game-q" }, [el("div", { cls: "tsh-game-word", text: w.w }), el("div", { cls: "tsh-pos", text: w.pos + " · " + w.topic })]),
      el("div", { cls: "tsh-game-opts" }, opts.map((o, k) => el("button", { cls: "tsh-opt tsh-game-opt", on: { click: (e) => answer(o === w, e.currentTarget) } }, [el("span", { cls: "tsh-opt-key", text: "ABCD"[k] }), el("span", { text: o.m })]))));
    ctx.onKey((e) => { const k = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()]; if (k != null) { const b = ui.stage.querySelectorAll(".tsh-game-opt")[k]; answer(opts[k] === w, b); return true; } return false; });
    function answer(ok, b) {
      if (done) return;
      total++;
      if (ok) { right++; combo++; const pts = 1 + Math.floor(combo / 3); score += pts; b.classList.add("is-correct"); floatText(b, "+" + pts, "is-good"); if (ctx.settings.sounds) beep("good"); }
      else { combo = 0; b.classList.add("is-wrong"); const ci = opts.indexOf(w); const cb = ui.stage.querySelectorAll(".tsh-game-opt")[ci]; if (cb) cb.classList.add("is-correct"); shake(b); t.penalty(2); floatText(b, "−2 dtk", "is-bad"); if (ctx.settings.sounds) beep("bad"); }
      ui.scoreEl.textContent = score; comboShow(ui.comboEl, combo);
      setTimeout(next, ok ? 250 : 900);
    }
  };
  next();
}

// --- Cocokkan pasangan ---
function match(ctx, g) {
  const ui = shell(ctx, g);
  const pool = shuffle(wordPool(ctx));
  let round = 0, score = 0, mistakes = 0;
  const started = Date.now();
  const tick = setInterval(() => { ui.timerEl.replaceChildren(iconEl("clock", 14), document.createTextNode(" " + fmtClock((Date.now() - started) / 1000))); }, 300);
  ctx.onCleanup(() => clearInterval(tick));
  const playRound = () => {
    if (round >= 3) {
      clearInterval(tick);
      const secs = Math.round((Date.now() - started) / 1000);
      const final = Math.max(0, 180 - secs - mistakes * 5 + score);
      return finishGame(ctx, g, final, secs + " detik · " + mistakes + " salah");
    }
    const words = pool.slice(round * 6, round * 6 + 6);
    round++;
    const tiles = shuffle([...words.map((w) => ({ w, side: "en", text: w.w })), ...words.map((w) => ({ w, side: "id", text: w.m }))]);
    let sel = null, left = words.length;
    const board = el("div", { cls: "tsh-match-board" });
    ui.stage.replaceChildren(el("div", { cls: "tsh-muted tsh-center", text: "Ronde " + round + " dari 3" }), board);
    tiles.forEach((t) => {
      const b = el("button", { cls: "tsh-match-tile is-" + t.side, text: t.text, on: { click: () => choose(t, b) } });
      t.el = b; board.append(b);
    });
    function choose(t, b) {
      if (b.classList.contains("is-done")) return;
      if (t.side === "en") ctx.tts.speak(t.w.w);
      if (!sel) { sel = t; b.classList.add("is-selected"); return; }
      if (sel === t) { b.classList.remove("is-selected"); sel = null; return; }
      if (sel.side !== t.side && sel.w === t.w) {
        [sel.el, b].forEach((x) => { x.classList.remove("is-selected"); x.classList.add("is-done"); });
        score += 5; ui.scoreEl.textContent = score; floatText(b, "+5", "is-good");
        if (ctx.settings.sounds) beep("good");
        sel = null; left--;
        if (!left) setTimeout(playRound, 500);
      } else {
        mistakes++; shake(b); shake(sel.el); sel.el.classList.remove("is-selected"); sel = null;
        if (ctx.settings.sounds) beep("bad");
      }
    }
  };
  playRound();
}

// --- Susun huruf ---
function scramble(ctx, g) {
  const ui = shell(ctx, g);
  const pool = shuffle(wordPool(ctx).filter((v) => v.w.length >= 4 && v.w.length <= 10)).slice(0, 10);
  let idx = 0, score = 0, combo = 0;
  ui.timerEl.textContent = "";
  const next = () => {
    if (idx >= pool.length) return finishGame(ctx, g, score, pool.length + " kata");
    const w = pool[idx++];
    let letters = shuffle(w.w.split("").map((c, i) => ({ c, i })));
    if (letters.map((x) => x.c).join("") === w.w) letters = letters.reverse();
    const picked = [];
    let hints = 0;
    const ans = el("div", { cls: "tsh-scr-answer" });
    const pool2 = el("div", { cls: "tsh-scr-pool" });
    ui.stage.replaceChildren(
      el("div", { cls: "tsh-muted tsh-center", text: "Kata " + idx + " dari " + pool.length }),
      el("div", { cls: "tsh-game-q" }, [el("div", { cls: "tsh-scr-hint", text: w.m }), el("div", { cls: "tsh-pos", text: w.pos + " · " + w.w.length + " huruf" })]),
      ans, pool2,
      el("div", { cls: "tsh-row tsh-row-center" }, [btn("Dengar", () => { hints++; ctx.tts.speak(w.w); }, "tsh-btn-ghost", "play"), btn("Hapus", () => { picked.pop(); draw(); }, "tsh-btn-ghost", "back"), btn("Lewati", () => { combo = 0; comboShow(ui.comboEl, combo); next(); }, "tsh-btn-ghost", "x")]),
    );
    const draw = () => {
      ans.replaceChildren(...w.w.split("").map((_, k) => el("span", { cls: "tsh-scr-slot" + (picked[k] ? " is-filled" : ""), text: picked[k] ? picked[k].c : "" })));
      pool2.replaceChildren(...letters.map((l) => el("button", { cls: "tsh-scr-letter" + (picked.includes(l) ? " is-used" : ""), text: l.c, on: { click: () => { if (picked.includes(l)) return; picked.push(l); draw(); check(); } } })));
    };
    const check = () => {
      if (picked.length !== w.w.length) return;
      const word = picked.map((l) => l.c).join("");
      if (word === w.w) {
        combo++; const pts = Math.max(2, 10 - hints * 3) + combo; score += pts;
        ui.scoreEl.textContent = score; comboShow(ui.comboEl, combo);
        ans.classList.add("is-correct"); floatText(ans, "+" + pts, "is-good"); ctx.tts.speak(w.w);
        if (ctx.settings.sounds) beep("good");
        setTimeout(next, 700);
      } else { shake(ans); combo = 0; comboShow(ui.comboEl, combo); if (ctx.settings.sounds) beep("bad"); setTimeout(() => { picked.length = 0; draw(); }, 450); }
    };
    ctx.onKey((e) => {
      if (e.key === "Backspace") { picked.pop(); draw(); return true; }
      const ch = e.key.toLowerCase();
      if (ch.length === 1 && /[a-z]/.test(ch)) { const l = letters.find((x) => x.c === ch && !picked.includes(x)); if (l) { picked.push(l); draw(); check(); return true; } }
      return false;
    });
    draw();
  };
  next();
}

// --- Lebah ejaan ---
function spelling(ctx, g) {
  const ui = shell(ctx, g);
  const pool = shuffle(wordPool(ctx).filter((v) => v.w.length >= 5));
  let i = 0, score = 0, lives = 3, combo = 0;
  const livesEl = el("span", { cls: "tsh-lives" });
  ui.timerEl.replaceWith(livesEl);
  const drawLives = () => livesEl.replaceChildren(...[0, 1, 2].map((k) => el("span", { cls: "tsh-heart" + (k < lives ? "" : " is-lost"), text: "♥" })));
  drawLives();
  const next = () => {
    if (lives <= 0) return finishGame(ctx, g, score, i - 1 + " kata dicoba");
    const w = pool[i++ % pool.length];
    const inp = el("input", { cls: "tsh-input tsh-spell-input", attr: { type: "text", autocomplete: "off", spellcheck: "false", autocapitalize: "off", placeholder: "ketik ejaannya…" } });
    const fb = el("div", { cls: "tsh-center" });
    ui.stage.replaceChildren(
      el("div", { cls: "tsh-game-q" }, [el("button", { cls: "tsh-play tsh-play-lg", on: { click: () => ctx.tts.speak(w.w) } }, [iconEl("play", 30)]), el("div", { cls: "tsh-muted", text: "Petunjuk arti: " + w.m })]),
      inp, el("div", { cls: "tsh-row tsh-row-center" }, [btn("Ucapkan dalam kalimat", () => ctx.tts.speak(w.ex || w.w), "tsh-btn-ghost", "speech"), btn("Periksa", () => check(), "mod-cta")]), fb,
    );
    setTimeout(() => { ctx.tts.speak(w.w); inp.focus(); }, 200);
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); check(); } });
    let locked = false;
    function check() {
      if (locked) return; locked = true;
      if (normWord(inp.value) === normWord(w.w)) {
        combo++; const pts = 5 + combo; score += pts; ui.scoreEl.textContent = score; comboShow(ui.comboEl, combo);
        inp.classList.add("is-correct"); floatText(inp, "+" + pts, "is-good"); if (ctx.settings.sounds) beep("good");
        setTimeout(next, 600);
      } else {
        lives--; combo = 0; drawLives(); comboShow(ui.comboEl, combo); inp.classList.add("is-wrong"); shake(inp); if (ctx.settings.sounds) beep("bad");
        fb.replaceChildren(el("div", { cls: "tsh-feedback-correct" }, [el("b", { text: "Ejaan benar: " }), w.w]));
        setTimeout(next, 1500);
      }
    }
  };
  next();
}

// --- Tense dash ---
function tensedash(ctx, g) {
  const ui = shell(ctx, g);
  const pool = shuffle(ctx.bank.types.tenseFill || []);
  let i = 0, score = 0, combo = 0, right = 0, total = 0, done = false;
  const t = countdown(ctx, 60, ui.timerEl, () => { done = true; finishGame(ctx, g, score, right + "/" + total + " benar"); });
  const next = () => {
    if (done) return;
    const it = pool[i++ % pool.length];
    const tname = TENSE_BY_ID[it.topic] ? TENSE_BY_ID[it.topic].name : "";
    ui.stage.replaceChildren(el("div", { cls: "tsh-game-q" }, [el("div", { cls: "tsh-game-sentence", text: it.prompt })]),
      el("div", { cls: "tsh-game-opts" }, it.options.map((o, k) => el("button", { cls: "tsh-opt tsh-game-opt", on: { click: (e) => answer(k === it.answer, e.currentTarget, k) } }, [el("span", { cls: "tsh-opt-key", text: "ABCD"[k] }), el("span", { text: o })]))));
    ctx.onKey((e) => { const k = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()]; if (k != null && k < it.options.length) { answer(k === it.answer, ui.stage.querySelectorAll(".tsh-game-opt")[k], k); return true; } return false; });
    function answer(ok, b) {
      if (done) return;
      total++;
      const btns = ui.stage.querySelectorAll(".tsh-game-opt");
      if (ok) { right++; combo++; const pts = 2 + Math.floor(combo / 2); score += pts; b.classList.add("is-correct"); floatText(b, "+" + pts, "is-good"); if (ctx.settings.sounds) beep("good"); }
      else { combo = 0; b.classList.add("is-wrong"); btns[it.answer].classList.add("is-correct"); shake(b); t.penalty(3); floatText(b, tname, "is-bad"); if (ctx.settings.sounds) beep("bad"); }
      ui.scoreEl.textContent = score; comboShow(ui.comboEl, combo);
      setTimeout(next, ok ? 300 : 1100);
    }
  };
  next();
}

// --- Irregular rush ---
function irrush(ctx, g) {
  const ui = shell(ctx, g);
  const pool = shuffle(ctx.bank.irregular);
  let i = 0, score = 0, combo = 0, right = 0, total = 0, done = false;
  const t = countdown(ctx, 60, ui.timerEl, () => { done = true; finishGame(ctx, g, score, right + "/" + total + " benar"); });
  const fake = (v) => {
    const reg = v.v1.replace(/e$/, "") + "ed";
    return shuffle([[reg, reg], [v.v2.split("/")[0], reg], [reg, v.v3.split("/")[0]], [v.v3.split("/")[0], v.v2.split("/")[0]], [v.v1, v.v2.split("/")[0]]]).filter(([a, b]) => !(a === v.v2.split("/")[0] && b === v.v3.split("/")[0]));
  };
  const next = () => {
    if (done) return;
    const v = pool[i++ % pool.length];
    const correct = v.v2.split("/")[0] + " – " + v.v3.split("/")[0];
    const opts = shuffle([correct, ...[...new Set(fake(v).map(([a, b]) => a + " – " + b))].filter((x) => x !== correct).slice(0, 3)]);
    ui.stage.replaceChildren(el("div", { cls: "tsh-game-q" }, [el("div", { cls: "tsh-game-word", text: v.v1 }), el("div", { cls: "tsh-muted", text: v.m })]),
      el("div", { cls: "tsh-game-opts" }, opts.map((o, k) => el("button", { cls: "tsh-opt tsh-game-opt", on: { click: (e) => answer(o === correct, e.currentTarget) } }, [el("span", { cls: "tsh-opt-key", text: "ABCD"[k] }), el("span", { text: o })]))));
    ctx.onKey((e) => { const k = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()]; if (k != null && k < opts.length) { answer(opts[k] === correct, ui.stage.querySelectorAll(".tsh-game-opt")[k]); return true; } return false; });
    function answer(ok, b) {
      if (done) return;
      total++;
      if (ok) { right++; combo++; const pts = 1 + Math.floor(combo / 3); score += pts; b.classList.add("is-correct"); floatText(b, "+" + pts, "is-good"); if (ctx.settings.sounds) beep("good"); ctx.tts.speak(v.v1 + ", " + correct.replace(" – ", ", ")); }
      else { combo = 0; b.classList.add("is-wrong"); shake(b); t.penalty(2); floatText(b, correct, "is-bad"); if (ctx.settings.sounds) beep("bad"); }
      ui.scoreEl.textContent = score; comboShow(ui.comboEl, combo);
      setTimeout(next, ok ? 350 : 1000);
    }
  };
  next();
}

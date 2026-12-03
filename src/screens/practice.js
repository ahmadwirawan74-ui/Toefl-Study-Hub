import { el, btn, iconEl, pct } from "../util";
import { SKILLS, TYPE_INFO } from "../bank";
import { progress } from "./home";

export const SEC_PER_ITEM = { itpA: 40, itpB: 45, itpC: 45, lcr: 25, conv: 45, ann: 45, talk: 45, dict: 40, structure: 37, errorid: 37, reading: 66, academic: 60, ctw: 180, daily: 50, bas: 40, email: 420, disc: 600, lar: 25, interview: 75, ieltsL: 45, ieltsR: 90, ieltsW1: 1200, ieltsW2: 2400, ieltsS1: 50, ieltsS2: 200, ieltsS3: 80, vocabMeaning: 15, vocabReverse: 15, vocabSyn: 15, vocabCloze: 20 };

export const FMT_TAG = { itp: "ITP", ibt: "iBT 2026", ielts: "IELTS", both: "Umum" };

export function startSet(ctx, type, opts) {
  opts = opts || {};
  const items = opts.items || ctx.bank.buildSet(type, ctx.store, opts);
  if (!items.length) { ctx.notify("Belum ada soal untuk tipe ini."); return; }
  const exam = opts.mode === "exam";
  const tl = exam ? items.reduce((s, it) => s + (SEC_PER_ITEM[it.type] || 45), 0) : null;
  ctx.go("runner", { title: opts.title || TYPE_INFO[type].name, items, mode: exam ? "exam" : "practice", timeLimit: tl, type });
}

export function renderPractice(ctx, params) {
  const { root, store, bank } = ctx;
  const skill = params.skill || "listening";
  const S = SKILLS[skill];
  const acc = store.skillAccuracy(skill);
  ctx.header(S.name, { sub: acc.acc == null ? "Belum ada data latihan" : "Akurasi " + pct(acc.acc) + " · " + acc.n + " soal terakhir" });
  const fmt = store.settings.format;
  const byType = store.accuracyBy((a) => a.y, (a) => a.k === skill);
  const types = S.types.slice().sort((a, b) => rankFmt(TYPE_INFO[a].fmt, fmt) - rankFmt(TYPE_INFO[b].fmt, fmt));

  const errIds = Object.keys(store.data.errors).filter((id) => store.data.errors[id].k === skill && bank.get(id));
  if (errIds.length) {
    root.append(el("div", { cls: "tsh-card tsh-card-warn" }, [
      el("div", { cls: "tsh-row tsh-row-between" }, [
        el("div", {}, [el("div", { cls: "tsh-card-title" }, [iconEl("alert"), el("span", { text: "Buku kesalahan " + S.name })]), el("div", { cls: "tsh-muted", text: errIds.length + " soal yang pernah salah. Jawab benar 2× untuk menghapusnya." })]),
        btn("Ulangi kesalahan", () => startSet(ctx, null, { items: errIds.slice(0, 15).map((id) => bank.get(id)), title: "Ulangi kesalahan · " + S.name }), "mod-cta"),
      ]),
    ]));
  }

  for (const type of types) {
    const info = TYPE_INFO[type];
    const st = byType[type];
    const tag = FMT_TAG[info.fmt] || "Umum";
    const count = bank.groups[type] ? bank.groups[type].length + " set" : bank.count(type) + " soal";
    const card = el("div", { cls: "tsh-card tsh-type" }, [
      el("div", { cls: "tsh-type-head" }, [
        el("div", {}, [el("div", { cls: "tsh-type-name" }, [el("span", { text: info.name }), el("span", { cls: "tsh-tag tsh-tag-" + info.fmt, text: tag })]), el("div", { cls: "tsh-muted", text: info.desc })]),
        el("div", { cls: "tsh-type-stat" }, [el("div", { cls: "tsh-type-acc", text: st ? pct(st.acc) : "—" }), el("div", { cls: "tsh-muted", text: st ? st.n + " dikerjakan" : count })]),
      ]),
    ]);
    if (st) card.append(progress(st.acc));
    const actions = el("div", { cls: "tsh-row" }, [
      btn("Latihan", () => startSet(ctx, type), "mod-cta", "play"),
      ["email", "disc", "lar", "interview", "ieltsW1", "ieltsW2", "ieltsS1", "ieltsS2", "ieltsS3"].includes(type) ? null : btn("Mode ujian", () => startSet(ctx, type, { mode: "exam" }), "", "clock"),
    ]);
    card.append(actions);
    // pilihan bacaan/percakapan tertentu
    if (bank.groups[type] && ["reading", "academic", "itpB", "itpC", "talk", "conv", "ieltsL", "ieltsR"].includes(type)) {
      const chips = el("div", { cls: "tsh-chips tsh-chips-sm" });
      for (const g of bank.groups[type]) {
        const done = g.items.every((it) => store.data.seen[it.id]);
        chips.append(el("button", { cls: "tsh-chip" + (done ? " is-done" : ""), text: g.group.title, title: done ? "Sudah dikerjakan" : "Belum dikerjakan", on: { click: () => startSet(ctx, type, { groupId: g.group.id, title: g.group.title }) } }));
      }
      card.append(chips);
    }
    if (type.startsWith("vocab")) {
      const chips = el("div", { cls: "tsh-chips tsh-chips-sm" });
      const topics = {};
      bank.types[type].forEach((it) => (topics[it.topic] = (topics[it.topic] || 0) + 1));
      Object.entries(topics).forEach(([t, n]) => chips.append(el("button", { cls: "tsh-chip", text: t + " (" + n + ")", on: { click: () => startSet(ctx, type, { vocabTopic: t, n: 10, title: info.name + " · " + t }) } })));
      card.append(el("details", { cls: "tsh-details" }, [el("summary", { text: "Pilih topik (mis. Kesehatan Masyarakat, IELTS)" }), chips]));
    }
    if (type === "structure" || type === "errorid") {
      const chips = el("div", { cls: "tsh-chips tsh-chips-sm" });
      const topics = {};
      bank.types[type].forEach((it) => (topics[it.topic] = (topics[it.topic] || 0) + 1));
      for (const g of bank.grammar) {
        if (!topics[g.id]) continue;
        chips.append(el("button", { cls: "tsh-chip", text: g.name + " (" + topics[g.id] + ")", on: { click: () => startSet(ctx, type, { topic: g.id, n: 10, title: g.name }) } }));
      }
      const det = el("details", { cls: "tsh-details" }, [el("summary", { text: "Latih per pola grammar" }), chips]);
      card.append(det);
    }
    root.append(card);
  }
  if (skill === "listening") {
    root.append(el("div", { cls: "tsh-help", text: "Audio dibuat oleh suara sintetis (TTS) bawaan perangkatmu, jadi berjalan offline. Atur aksen US/UK dan kecepatan di Pengaturan. Bila perangkat punya suara pria dan wanita, keduanya dipakai untuk dialog." }));
  }
  if (skill === "speaking") {
    root.append(el("div", { cls: "tsh-help", text: "Rekaman memakai mikrofon perangkat dan tidak dikirim ke mana pun. Aktifkan 'Simpan rekaman ke vault' di Pengaturan untuk menyimpan file .webm dan mendengarkan kemajuanmu." }));
  }
}

function rankFmt(f, fmt) { return f === fmt ? 0 : f === "both" ? 1 : 2; }

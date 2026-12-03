// Membaca kartu dari catatan di vault (sintaks sama dengan plugin Flashcard Hafalan).
import { hash } from "./util";

export function parseNoteCards(content, path) {
  const cards = [];
  let text = content.replace(/^---\n[\s\S]*?\n---\n?/, "");
  const lines = text.split("\n");
  let inCode = false, ctx = "";
  const blocks = []; let cur = [];
  const flush = () => { if (cur.length) blocks.push({ lines: cur, ctx }); cur = []; };
  for (const raw of lines) {
    const line = raw.replace(/\s+$/, "");
    if (/^```/.test(line)) { inCode = !inCode; flush(); continue; }
    if (inCode) continue;
    const h = line.match(/^#{1,6}\s+(.*)$/);
    if (h) { flush(); ctx = h[1].trim(); continue; }
    if (!line.trim()) { flush(); continue; }
    cur.push(line);
  }
  flush();
  const mk = (front, back, kind, c) => cards.push({ id: "n:" + hash(path + "|" + kind + "|" + front), front, back, kind, ctx: c, src: path });
  for (const b of blocks) {
    const qi = b.lines.findIndex((l) => l.trim() === "?" || l.trim() === "??");
    if (qi > 0 && qi < b.lines.length - 1) {
      const q = b.lines.slice(0, qi).join("\n");
      const a = b.lines.slice(qi + 1).join("\n");
      mk(q, a, "multi", b.ctx);
      if (b.lines[qi].trim() === "??") mk(a, q, "multi-r", b.ctx);
      continue;
    }
    for (const l of b.lines) {
      if (l.includes(":::")) {
        const [q, a] = l.split(":::").map((s) => s.trim());
        if (q && a) { mk(q, a, "two", b.ctx); mk(a, q, "two-r", b.ctx); }
      } else if (l.includes("::")) {
        const idx = l.indexOf("::");
        const q = l.slice(0, idx).trim(), a = l.slice(idx + 2).trim();
        if (q && a) mk(q.replace(/^[-*]\s+/, ""), a, "line", b.ctx);
      } else if (/\{\{[^}]+\}\}/.test(l)) {
        const matches = [...l.matchAll(/\{\{([^}|]+)(?:\|([^}]+))?\}\}/g)];
        matches.forEach((m, i) => {
          let k = -1;
          const front = l.replace(/\{\{([^}|]+)(?:\|([^}]+))?\}\}/g, (all, ans, hint) => { k++; return k === i ? "[" + (hint || "...") + "]" : ans; });
          let k2 = -1;
          const back = l.replace(/\{\{([^}|]+)(?:\|([^}]+))?\}\}/g, (all, ans) => { k2++; return k2 === i ? "**" + ans + "**" : ans; });
          mk(front, back, "cloze" + i, b.ctx);
        });
      }
    }
  }
  return cards;
}

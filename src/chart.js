// Grafik SVG sederhana untuk IELTS Writing Task 1 (offline, tanpa pustaka).
import { el, svg } from "./util";

const W = 560, H = 300, PAD = { l: 46, r: 16, t: 16, b: 46 };

export function renderChart(spec) {
  const box = el("figure", { cls: "tsh-chart" });
  box.append(el("figcaption", { cls: "tsh-chart-title", text: spec.title }));
  if (spec.type === "table") box.append(table(spec));
  else if (spec.type === "process") box.append(processDiagram(spec));
  else if (spec.type === "pie") box.append(pies(spec));
  else box.append(xyChart(spec));
  if (spec.series && spec.type !== "pie") box.append(legend(spec.series));
  box.append(el("div", { cls: "tsh-chart-note", text: "Data ilustratif untuk latihan." }));
  return box;
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v || 1)));
  for (const m of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (m * p >= v) return m * p;
  return 10 * p;
}

function xyChart(spec) {
  const all = spec.series.flatMap((s) => s.values);
  const max = niceMax(Math.max(...all) * 1.05);
  const iw = W - PAD.l - PAD.r, ih = H - PAD.t - PAD.b;
  const s = svg("svg", { viewBox: "0 0 " + W + " " + H, class: "tsh-chart-svg", role: "img" });
  const y = (v) => PAD.t + ih - (v / max) * ih;
  for (let i = 0; i <= 5; i++) {
    const v = (max / 5) * i, yy = y(v);
    s.append(svg("line", { x1: PAD.l, x2: W - PAD.r, y1: yy, y2: yy, class: "tsh-grid-line" }));
    s.append(svg("text", { x: PAD.l - 6, y: yy + 4, "text-anchor": "end", class: "tsh-axis-text" }, [fmt(v)]));
  }
  const n = spec.labels.length;
  if (spec.type === "line") {
    const x = (i) => PAD.l + (n === 1 ? iw / 2 : (iw * i) / (n - 1));
    spec.labels.forEach((lb, i) => s.append(svg("text", { x: x(i), y: H - PAD.b + 18, "text-anchor": "middle", class: "tsh-axis-text" }, [lb])));
    spec.series.forEach((se, k) => {
      const d = se.values.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1)).join(" ");
      s.append(svg("path", { d, class: "tsh-line tsh-c" + k }));
      se.values.forEach((v, i) => { const c = svg("circle", { cx: x(i), cy: y(v), r: 3.5, class: "tsh-dot tsh-c" + k }); c.append(svg("title", {}, [se.name + " · " + spec.labels[i] + ": " + v + " " + (spec.unit || "")])); s.append(c); });
    });
  } else {
    const gw = iw / n, m = spec.series.length, bw = Math.min(28, (gw * 0.75) / m);
    spec.labels.forEach((lb, i) => {
      const gx = PAD.l + gw * i + gw / 2;
      s.append(svg("text", { x: gx, y: H - PAD.b + 18, "text-anchor": "middle", class: "tsh-axis-text" }, [lb]));
      spec.series.forEach((se, k) => {
        const v = se.values[i], bx = gx - (m * bw) / 2 + k * bw;
        const r = svg("rect", { x: bx + 1, y: y(v), width: bw - 2, height: Math.max(0, PAD.t + ih - y(v)), rx: 2, class: "tsh-bar tsh-c" + k });
        r.append(svg("title", {}, [se.name + " · " + lb + ": " + v + " " + (spec.unit || "")]));
        s.append(r);
        if (bw >= 16) s.append(svg("text", { x: bx + bw / 2, y: y(v) - 4, "text-anchor": "middle", class: "tsh-bar-val-text" }, [fmt(v)]));
      });
    });
  }
  s.append(svg("line", { x1: PAD.l, x2: W - PAD.r, y1: PAD.t + ih, y2: PAD.t + ih, class: "tsh-axis-line" }));
  if (spec.unit) s.append(svg("text", { x: 8, y: PAD.t + 4, class: "tsh-axis-text" }, [spec.unit]));
  return s;
}

function pies(spec) {
  const wrap = el("div", { cls: "tsh-pies" });
  spec.series.forEach((se) => {
    const total = se.values.reduce((a, b) => a + b, 0) || 1;
    const s = svg("svg", { viewBox: "0 0 220 220", class: "tsh-pie-svg" });
    let a0 = -Math.PI / 2;
    se.values.forEach((v, i) => {
      const a1 = a0 + (v / total) * Math.PI * 2;
      const large = a1 - a0 > Math.PI ? 1 : 0;
      const p = (a) => (110 + 90 * Math.cos(a)).toFixed(2) + " " + (110 + 90 * Math.sin(a)).toFixed(2);
      const path = svg("path", { d: "M110 110 L" + p(a0) + " A90 90 0 " + large + " 1 " + p(a1) + " Z", class: "tsh-slice tsh-c" + i });
      path.append(svg("title", {}, [spec.labels[i] + ": " + v + "%"]));
      s.append(path);
      const mid = (a0 + a1) / 2;
      if (v / total > 0.06) s.append(svg("text", { x: 110 + 58 * Math.cos(mid), y: 114 + 58 * Math.sin(mid), "text-anchor": "middle", class: "tsh-pie-text" }, [v + "%"]));
      a0 = a1;
    });
    wrap.append(el("div", { cls: "tsh-pie" }, [el("div", { cls: "tsh-pie-name", text: se.name }), s]));
  });
  wrap.append(legend(spec.labels.map((name) => ({ name }))));
  return wrap;
}

function table(spec) {
  const t = el("table", { cls: "tsh-table tsh-chart-table" });
  t.append(el("tr", {}, spec.labels.map((h) => el("th", { text: h }))));
  spec.rows.forEach((r) => t.append(el("tr", {}, r.map((c) => el("td", { text: c })))));
  return t;
}

function processDiagram(spec) {
  const wrap = el("div", { cls: "tsh-process" });
  spec.steps.forEach((st, i) => {
    wrap.append(el("div", { cls: "tsh-process-step" }, [el("span", { cls: "tsh-process-n", text: String(i + 1) }), el("span", { text: st })]));
    if (i < spec.steps.length - 1) wrap.append(el("div", { cls: "tsh-process-arrow", text: "→" }));
  });
  return wrap;
}

function legend(series) {
  return el("div", { cls: "tsh-legend" }, series.map((se, k) => el("span", { cls: "tsh-legend-item" }, [el("span", { cls: "tsh-swatch tsh-c" + k }), el("span", { text: se.name })])));
}

function fmt(v) { return Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : v.toFixed(1); }

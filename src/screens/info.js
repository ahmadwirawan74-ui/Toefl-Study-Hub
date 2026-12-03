// Layar Beasiswa & Syarat Bahasa, serta Tempat Tes & Bimbel.
import { el, btn, iconEl } from "../util";
import { SCHOLARSHIPS, PH_PROGRAMS, TEST_CENTERS, PREP_COURSES, PREP_TIPS, INFO_ASOF } from "../content/info";

const TESTS = [["itp", "ITP"], ["ibt", "iBT"], ["ielts", "IELTS"], ["pte", "PTE"], ["det", "Duolingo"]];

function link(text, url) { return el("a", { cls: "tsh-link", text, attr: { href: url, target: "_blank", rel: "noopener" } }); }

// Bandingkan skor pengguna dengan syarat satu jalur
export function checkTrack(req, my) {
  const keys = TESTS.map(([k]) => k).filter((k) => req[k] != null);
  if (!keys.length) return { status: "info" };
  const have = keys.filter((k) => my[k] != null && my[k] !== "" && !isNaN(Number(my[k])));
  if (!have.length) return { status: "unknown" };
  const ok = have.find((k) => Number(my[k]) >= req[k]);
  if (ok) return { status: "ok", via: ok };
  const gaps = have.map((k) => [k, req[k] - Number(my[k])]);
  return { status: "short", gaps };
}

export function renderScholarships(ctx, params) {
  const { root, store } = ctx;
  const s = store.settings;
  s.myScores = s.myScores || {};
  const est = store.estimates();
  ctx.header("Beasiswa & Syarat Bahasa", { sub: "S2/S3 dalam & luar negeri · data per " + INFO_ASOF });
  let scope = params.scope || "all", level = params.level || "all", ph = !!params.ph;

  // Skor saya
  const my = Object.assign({}, s.myScores);
  const inputs = {};
  const scoreCard = el("div", { cls: "tsh-card tsh-myscore" }, [
    el("div", { cls: "tsh-card-title" }, [iconEl("target"), el("span", { text: "Skor saya (resmi atau target) — dipakai untuk mengecek kelayakan" })]),
  ]);
  const row = el("div", { cls: "tsh-myscore-row" });
  TESTS.forEach(([k, label]) => {
    const inp = el("input", { cls: "tsh-input", attr: { type: "number", step: k === "ielts" ? "0.5" : "1", placeholder: label } });
    inp.value = my[k] != null ? my[k] : "";
    inp.addEventListener("input", () => { my[k] = inp.value === "" ? null : Number(inp.value); s.myScores = Object.assign({}, my); store.save(); draw(); });
    inputs[k] = inp;
    row.append(el("label", { cls: "tsh-myscore-field" }, [el("span", { text: label }), inp]));
  });
  scoreCard.append(row);
  const estBtns = el("div", { cls: "tsh-row" });
  if (est.itp.total || est.itp.partial) estBtns.append(btn("Pakai estimasi ITP (" + (est.itp.total || est.itp.partial) + ")", () => { inputs.itp.value = est.itp.total || est.itp.partial; inputs.itp.dispatchEvent(new Event("input")); }, "tsh-btn-small"));
  if (est.ielts.overall || est.ielts.partial) estBtns.append(btn("Pakai estimasi IELTS (" + (est.ielts.overall || est.ielts.partial).toFixed(1) + ")", () => { inputs.ielts.value = est.ielts.overall || est.ielts.partial; inputs.ielts.dispatchEvent(new Event("input")); }, "tsh-btn-small"));
  estBtns.append(el("span", { cls: "tsh-muted", text: "Estimasi plugin hanya perkiraan; syarat beasiswa memakai sertifikat resmi." }));
  scoreCard.append(estBtns);
  root.append(scoreCard);

  // Filter
  const filters = el("div", { cls: "tsh-card tsh-sticky tsh-filterbar" });
  root.append(filters);
  const list = el("div", { cls: "tsh-schol-list" });
  root.append(list);

  const drawFilters = () => {
    const chip = (label, active, fn) => el("button", { cls: "tsh-chip" + (active ? " is-active" : ""), text: label, on: { click: fn } });
    filters.replaceChildren(
      el("div", { cls: "tsh-chips tsh-chips-sm" }, [
        chip("Semua", scope === "all", () => { scope = "all"; drawFilters(); draw(); }),
        chip("Dalam negeri", scope === "DN", () => { scope = "DN"; drawFilters(); draw(); }),
        chip("Luar negeri", scope === "LN", () => { scope = "LN"; drawFilters(); draw(); }),
        el("span", { cls: "tsh-chip-sep" }),
        chip("Semua jenjang", level === "all", () => { level = "all"; drawFilters(); draw(); }),
        chip("Magister (S2)", level === "S2", () => { level = "S2"; drawFilters(); draw(); }),
        chip("Doktor (S3)", level === "S3", () => { level = "S3"; drawFilters(); draw(); }),
        el("span", { cls: "tsh-chip-sep" }),
        chip("Catatan Public Health", ph, () => { ph = !ph; drawFilters(); draw(); }),
      ]),
    );
  };

  const fmtReq = (r, k) => (r[k] == null ? "—" : k === "ielts" ? Number(r[k]).toFixed(1) : String(r[k]) + (k === "ibt" && r.ibtNew ? " (" + r.ibtNew.toFixed(1) + ")" : ""));

  function draw() {
    list.replaceChildren();
    let shown = 0;
    for (const sc of SCHOLARSHIPS) {
      const tracks = sc.tracks.filter((t) => (scope === "all" || t.scope === scope) && (level === "all" || t.level.includes(level)));
      if (!tracks.length) continue;
      shown++;
      const card = el("div", { cls: "tsh-card tsh-schol" });
      card.append(el("div", { cls: "tsh-schol-head" }, [
        el("div", {}, [el("div", { cls: "tsh-h2", text: sc.name }), el("div", { cls: "tsh-muted", text: sc.provider })]),
        el("div", { cls: "tsh-row" }, sc.scope.map((x) => el("span", { cls: "tsh-tag tsh-tag-" + (x === "DN" ? "itp" : "ielts"), text: x === "DN" ? "Dalam negeri" : "Luar negeri" }))),
      ]));
      const tbl = el("table", { cls: "tsh-table tsh-req-table" }, [el("tr", {}, ["Jalur", ...TESTS.map(([, l]) => l), "Status"].map((h) => el("th", { text: h })))]);
      for (const t of tracks) {
        const chk = checkTrack(t.req, my);
        const status = chk.status === "ok" ? el("span", { cls: "tsh-req-ok", text: "✓ memenuhi (" + TESTS.find(([k]) => k === chk.via)[1] + ")" })
          : chk.status === "short" ? el("span", { cls: "tsh-req-short", text: "kurang " + chk.gaps.map(([k, g]) => (k === "ielts" ? g.toFixed(1) : Math.ceil(g)) + " " + TESTS.find(([kk]) => kk === k)[1]).join(" / ") })
            : chk.status === "info" ? el("span", { cls: "tsh-muted", text: "lihat catatan" }) : el("span", { cls: "tsh-muted", text: "isi skor" });
        tbl.append(el("tr", {}, [el("td", { cls: "tsh-strong", text: t.label + " · " + t.level }), ...TESTS.map(([k]) => el("td", { text: fmtReq(t.req, k) })), el("td", {}, [status])]));
        if (t.req.note || t.req.toep) tbl.append(el("tr", { cls: "tsh-req-note" }, [el("td", { attr: { colspan: String(TESTS.length + 2) }, text: (t.req.toep ? "TOEP " + t.req.toep + ". " : "") + (t.req.note || "") })]));
      }
      card.append(el("div", { cls: "tsh-table-wrap" }, [tbl]));
      card.append(el("ul", { cls: "tsh-schol-notes" }, sc.notes.map((n) => el("li", { text: n }))));
      if (ph && sc.ph) card.append(el("div", { cls: "tsh-callout tsh-callout-ph" }, [iconEl("heart", 14), el("span", { text: " Public Health: " + sc.ph })]));
      card.append(el("div", { cls: "tsh-schol-src" }, [el("span", { cls: "tsh-muted", text: "Sumber: " }), ...sc.sources.flatMap(([n, u], i) => [i ? el("span", { text: " · " }) : null, link(n, u)])]));
      list.append(card);
    }
    if (!shown) list.append(el("div", { cls: "tsh-card tsh-muted", text: "Tidak ada beasiswa untuk filter ini." }));
  }

  drawFilters();
  draw();

  // Program Public Health
  const phBox = el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("heart"), el("span", { text: "Syarat bahasa program Public Health populer" })])]);
  const tbl = el("table", { cls: "tsh-table" }, [el("tr", {}, ["Program", "Syarat bahasa", ""].map((h) => el("th", { text: h })))]);
  PH_PROGRAMS.forEach((p) => tbl.append(el("tr", {}, [el("td", { text: p.name }), el("td", { text: p.req }), el("td", {}, [link("laman", p.url)])])));
  phBox.append(el("div", { cls: "tsh-table-wrap" }, [tbl]));
  phBox.append(el("div", { cls: "tsh-help", text: "Ingat: syarat beasiswa dan syarat kampus harus sama-sama terpenuhi — pakai yang lebih tinggi. Contoh: LPDP Magister LN cukup IELTS 6.5, tetapi MSc Public Health LSHTM meminta IELTS 7.5 (Writing 7.0)." }));
  root.append(phBox);

  root.append(el("div", { cls: "tsh-row" }, [btn("Latihan IELTS", () => ctx.go("ielts"), "mod-cta", "target"), btn("Tempat tes & bimbel", () => ctx.go("bimbel"), "", "map"), btn("Kosakata Public Health", () => ctx.go("vocab", { topic: "Kesehatan Masyarakat" }), "", "cards")]));
  root.append(el("div", { cls: "tsh-help", text: "Data dikumpulkan dari laman resmi & media per " + INFO_ASOF + ". Persyaratan bisa berubah setiap siklus — selalu cek pedoman resmi sebelum mendaftar. Skor iBT dalam kurung = skala baru 1–6 (berlaku sejak Januari 2026)." }));
}

export function renderBimbel(ctx) {
  const { root } = ctx;
  ctx.header("Tempat Tes & Bimbel TOEFL/IELTS", { sub: "Pusat tes resmi + lembaga kursus populer di Indonesia" });
  root.append(el("div", { cls: "tsh-section-title", text: "Penyelenggara tes resmi" }));
  const g = el("div", { cls: "tsh-grid tsh-grid-2" });
  TEST_CENTERS.forEach((t) => g.append(el("div", { cls: "tsh-card tsh-testcenter" }, [
    el("div", { cls: "tsh-row tsh-row-between" }, [el("div", { cls: "tsh-h3", text: t.name }), el("span", { cls: "tsh-tag", text: t.tests })]),
    el("div", { text: t.desc }),
    link(t.url.replace(/^https?:\/\//, ""), t.url),
  ])));
  root.append(g);

  root.append(el("div", { cls: "tsh-section-title", text: "Tempat bimbel / kursus" }));
  const tags = [...new Set(PREP_COURSES.flatMap((c) => c.tags))];
  let tag = "Semua", q = "";
  const search = el("input", { cls: "tsh-input", attr: { type: "search", placeholder: "Cari nama, kota, atau jenis tes…" } });
  const chips = el("div", { cls: "tsh-chips tsh-chips-sm" });
  const list = el("div", { cls: "tsh-grid tsh-grid-2" });
  root.append(el("div", { cls: "tsh-card tsh-sticky" }, [search, chips]), list);
  const drawChips = () => chips.replaceChildren(...["Semua"].concat(tags).map((t) => el("button", { cls: "tsh-chip" + (t === tag ? " is-active" : ""), text: t, on: { click: () => { tag = t; drawChips(); draw(); } } })));
  const draw = () => {
    const qq = q.toLowerCase();
    list.replaceChildren(...PREP_COURSES.filter((c) => (tag === "Semua" || c.tags.includes(tag)) && (!qq || (c.name + " " + c.city + " " + c.type + " " + c.note).toLowerCase().includes(qq))).map((c) => el("div", { cls: "tsh-card tsh-course" }, [
      el("div", { cls: "tsh-h3", text: c.name }),
      el("div", { cls: "tsh-course-meta" }, [el("span", { text: c.type }), el("span", { text: c.mode }), el("span", { text: c.city })]),
      el("div", { text: c.note }),
      el("div", { cls: "tsh-row" }, c.tags.map((t) => el("span", { cls: "tsh-tag", text: t }))),
    ])));
  };
  search.addEventListener("input", () => { q = search.value; draw(); });
  drawChips(); draw();

  root.append(el("div", { cls: "tsh-card" }, [el("div", { cls: "tsh-card-title" }, [iconEl("check"), el("span", { text: "Tips memilih bimbel & tes" })]), el("ol", {}, PREP_TIPS.map((t) => el("li", { text: t })))]));
  root.append(el("div", { cls: "tsh-help", text: "Daftar ini bukan endorsement dan urutannya bukan peringkat. Disusun dari sumber publik per " + INFO_ASOF + "; harga & program dapat berubah. Plugin ini sendiri sudah berisi latihan offline gratis — gunakan bimbel untuk koreksi Writing/Speaking oleh pengajar." }));
}

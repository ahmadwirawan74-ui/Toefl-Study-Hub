import { ItemView } from "obsidian";
import { el, clear, iconEl } from "./util";
import { renderHome } from "./screens/home";
import { renderDeckMenu, renderReview } from "./screens/review";
import { renderPractice } from "./screens/practice";
import { renderRunner, renderResults } from "./screens/runner";
import { renderMockMenu, renderMock } from "./screens/mock";
import { renderInsights } from "./screens/insights";
import { renderVocab, renderGrammar, renderErrors, renderBadges, renderPlan } from "./screens/library";
import { renderTenseHub, renderTenseDetail, renderConjugator, renderIrregularTable } from "./screens/tenses";
import { renderArena, renderGame } from "./screens/games";
import { renderIelts } from "./screens/ielts";
import { renderScholarships, renderBimbel } from "./screens/info";
import { buildDock, tickDock } from "./dock";

export const VIEW_TYPE = "toefl-study-hub";

const SCREENS = {
  home: renderHome,
  decks: renderDeckMenu,
  review: renderReview,
  practice: renderPractice,
  runner: renderRunner,
  results: renderResults,
  mockMenu: renderMockMenu,
  mock: renderMock,
  insights: renderInsights,
  vocab: renderVocab,
  grammar: renderGrammar,
  errors: renderErrors,
  badges: renderBadges,
  plan: renderPlan,
  tenses: renderTenseHub,
  tense: renderTenseDetail,
  conjugator: renderConjugator,
  irregularTable: renderIrregularTable,
  arena: renderArena,
  game: renderGame,
  ielts: renderIelts,
  scholarships: renderScholarships,
  bimbel: renderBimbel,
};

export class HubView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.stack = [];
    this.cleanups = [];
    this.keyHandler = null;
  }
  getViewType() { return VIEW_TYPE; }
  getDisplayText() { return "TOEFL Study Hub"; }
  getIcon() { return "graduation-cap"; }

  async onOpen() {
    this.contentEl.classList.add("tsh-root");
    this.registerInterval(window.setInterval(() => tickDock(this), 1000));
    this.contentEl.setAttribute("tabindex", "-1");
    this.registerDomEvent(document, "keydown", (e) => this.onKey(e));
    const pending = this.plugin.pendingRoute;
    this.plugin.pendingRoute = null;
    if (pending) this.go(pending.name, pending.params, true);
    else this.go("home", {}, true);
  }
  async onClose() { this.runCleanups(); this.plugin.tts.stop(); }

  onKey(e) {
    if (!this.keyHandler) return;
    const active = this.app.workspace.getActiveViewOfType ? this.app.workspace.getActiveViewOfType(HubView) : this;
    if (active !== this) return;
    const t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (this.keyHandler(e) === true) e.preventDefault();
  }

  runCleanups() {
    const cs = this.cleanups; this.cleanups = [];
    cs.forEach((f) => { try { f(); } catch (err) { console.error(err); } });
    this.keyHandler = null;
  }

  go(name, params, replace) {
    if (replace && this.stack.length) this.stack.pop();
    if (replace && !this.stack.length) this.stack = [];
    this.stack.push({ name, params: params || {} });
    if (this.stack.length > 30) this.stack.shift();
    this.render();
  }
  back() {
    if (this.stack.length > 1) this.stack.pop();
    this.render();
  }
  home() { this.stack = [{ name: "home", params: {} }]; this.render(); }
  refresh() { this.render(); }

  render() {
    this.runCleanups();
    this.plugin.tts.stop();
    const root = this.contentEl;
    clear(root);
    const top = this.stack[this.stack.length - 1] || { name: "home", params: {} };
    const medpro = (this.plugin.store.settings.ui || "medpro") === "medpro";
    root.classList.toggle("tsh-ui-medpro", medpro);
    root.classList.toggle("tsh-ui-classic", !medpro);
    this.dockParts = null;
    if (medpro && top.name !== "runner" && top.name !== "mock" && top.name !== "review" && top.name !== "game") { root.append(buildDock(this, top.name)); tickDock(this, true); }
    const wrap = el("div", { cls: "tsh-screen tsh-screen-" + top.name });
    root.append(wrap);
    const ctx = this.makeCtx(wrap);
    try {
      (SCREENS[top.name] || renderHome)(ctx, top.params);
    } catch (err) {
      console.error(err);
      wrap.append(el("div", { cls: "tsh-card tsh-error", text: "Terjadi kesalahan: " + err.message }));
    }
    root.scrollTop = 0;
  }

  makeCtx(root) {
    const view = this;
    const plugin = this.plugin;
    return {
      view, plugin, root,
      app: this.app,
      store: plugin.store,
      bank: plugin.bank,
      tts: plugin.tts,
      settings: plugin.store.settings,
      go: (n, p) => view.go(n, p),
      replace: (n, p) => view.go(n, p, true),
      back: () => view.back(),
      home: () => view.home(),
      refresh: () => view.refresh(),
      onKey: (f) => { view.keyHandler = f; },
      onCleanup: (f) => view.cleanups.push(f),
      header: (title, opts) => header(view, root, title, opts || {}),
      notify: (m) => plugin.notify(m),
      afterActivity: (extra) => plugin.afterActivity(extra),
    };
  }
}

function header(view, root, title, opts) {
  const bar = el("div", { cls: "tsh-header" });
  if (!opts.noBack) {
    bar.append(el("button", { cls: "tsh-iconbtn", title: "Kembali", on: { click: () => (opts.onBack ? opts.onBack() : view.back()) } }, [iconEl("back", 18)]));
  }
  bar.append(el("div", { cls: "tsh-header-title" }, [el("div", { cls: "tsh-h1", text: title }), opts.sub ? el("div", { cls: "tsh-sub", text: opts.sub }) : null]));
  const right = el("div", { cls: "tsh-header-right" });
  if (opts.right) [].concat(opts.right).forEach((r) => r && right.append(r));
  bar.append(right);
  root.append(bar);
  return bar;
}

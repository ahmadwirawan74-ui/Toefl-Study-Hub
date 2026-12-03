// Simulasi Obsidian + jsdom untuk menguji plugin tanpa aplikasi Obsidian.
const { JSDOM } = require("jsdom");
const Module = require("module");
const path = require("path");

const dom = new JSDOM("<!doctype html><html><body></body></html>", { pretendToBeVisual: true });
const w = dom.window;
global.window = w; global.document = w.document; global.Node = w.Node; global.HTMLElement = w.HTMLElement;
global.navigator = w.navigator; global.Blob = w.Blob; global.getComputedStyle = w.getComputedStyle;
global.URL.createObjectURL = () => "blob:x"; global.URL.revokeObjectURL = () => {};
w.HTMLElement.prototype.scrollIntoView = function () {};
const spoken = [];
w.speechSynthesis = {
  getVoices: () => [{ name: "Samantha", lang: "en-US", default: true }, { name: "Daniel", lang: "en-GB" }, { name: "Alex", lang: "en-US" }],
  speak: (u) => { spoken.push(u.text); setTimeout(() => u.onend && u.onend(), 1); },
  cancel: () => {},
  addEventListener: () => {},
};
w.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
global.window.setInterval = setInterval;

const notices = [];
const files = new Map(); // path -> {content, binary}
const folders = new Set();
class TAbstractFile { constructor(p) { this.path = p; this.name = p.split("/").pop(); this.basename = this.name.replace(/\.md$/, ""); this.extension = (this.name.split(".").pop()); } }
class TFile extends TAbstractFile {}
class TFolder extends TAbstractFile {}
const viewFactories = {};
let activeView = null;
const leaves = [];

function frontTags(content) {
  const m = content.match(/^---\n([\s\S]*?)\n---/);
  const tags = [];
  if (m) { const tm = m[1].match(/tags:\s*\n((?:\s+-\s+.*\n?)+)/); if (tm) tm[1].split("\n").forEach((l) => { const x = l.replace(/^\s*-\s*/, "").trim(); if (x) tags.push("#" + x); }); }
  (content.match(/(^|\s)#[\w/-]+/g) || []).forEach((t) => tags.push(t.trim()));
  return tags;
}

const app = {
  vault: {
    getMarkdownFiles: () => [...files.keys()].filter((p) => p.endsWith(".md")).map((p) => new TFile(p)),
    cachedRead: async (f) => files.get(f.path).content,
    read: async (f) => files.get(f.path).content,
    modify: async (f, c) => { files.get(f.path).content = c; },
    create: async (p, c) => { if (files.has(p)) throw new Error("exists " + p); files.set(p, { content: c }); return new TFile(p); },
    createBinary: async (p, b) => { files.set(p, { binary: b }); return new TFile(p); },
    createFolder: async (p) => { folders.add(p); },
    getAbstractFileByPath: (p) => files.has(p) ? new TFile(p) : folders.has(p) ? new TFolder(p) : null,
    on: () => ({}),
  },
  metadataCache: { getFileCache: (f) => { const fe = files.get(f.path); return fe && fe.content != null ? { tags: frontTags(fe.content) } : null; }, on: () => ({}) },
  workspace: {
    getLeavesOfType: (t) => leaves.filter((l) => l.type === t),
    getLeaf: () => { const leaf = { app, type: null, view: null, async setViewState(s) { this.type = s.type; this.view = viewFactories[s.type](this); activeView = this.view; await this.view.onOpen(); } }; leaves.push(leaf); return leaf; },
    revealLeaf: () => {},
    getActiveViewOfType: () => activeView,
    openLinkText: () => {},
  },
  setting: { open() {}, openTabById() {} },
};

class Component { register() {} registerEvent() {} registerInterval() {} registerDomEvent(el, t, f) { el.addEventListener(t, f); } }
class Plugin extends Component {
  constructor(a, manifest) { super(); this.app = a; this.manifest = manifest; this._data = null; this.cmds = []; this.processors = {}; }
  async loadData() { return this._data; }
  async saveData(d) { this._data = JSON.parse(JSON.stringify(d)); }
  registerView(t, f) { viewFactories[t] = f; }
  addRibbonIcon() { return document.createElement("div"); }
  addCommand(c) { this.cmds.push(c); return c; }
  addSettingTab(t) { this.settingTab = t; }
  addStatusBarItem() { return document.createElement("div"); }
  registerMarkdownCodeBlockProcessor(n, f) { this.processors[n] = f; }
}
class ItemView extends Component {
  constructor(leaf) { super(); this.leaf = leaf; this.app = leaf.app; this.containerEl = document.createElement("div"); this.contentEl = document.createElement("div"); this.containerEl.append(this.contentEl); document.body.append(this.containerEl); }
}
class Modal { constructor(a) { this.app = a; this.modalEl = document.createElement("div"); this.titleEl = document.createElement("div"); this.contentEl = document.createElement("div"); this.modalEl.append(this.titleEl, this.contentEl); }
  open() { document.body.append(this.modalEl); Modal.last = this; if (this.onOpen) this.onOpen(); } close() { this.modalEl.remove(); if (this.onClose) this.onClose(); } }
class Notice { constructor(m) { notices.push(m); } }
class PluginSettingTab { constructor(a, p) { this.app = a; this.plugin = p; this.containerEl = document.createElement("div"); } }
const comp = () => { const c = { _cb: null }; ["setValue", "setPlaceholder", "setLimits", "setDynamicTooltip", "setButtonText", "setCta", "setWarning", "addOption"].forEach((m) => (c[m] = () => c)); c.onChange = (f) => { c._cb = f; return c; }; c.onClick = (f) => { c._click = f; return c; }; return c; };
class Setting { constructor(el) { this.el = document.createElement("div"); el.append(this.el); }
  setName() { return this; } setDesc() { return this; }
  addDropdown(f) { f(comp()); return this; } addText(f) { f(comp()); return this; } addToggle(f) { f(comp()); return this; } addSlider(f) { f(comp()); return this; } addButton(f) { f(comp()); return this; } }
const obsidian = {
  Plugin, ItemView, Modal, Notice, PluginSettingTab, Setting, TFile, TFolder,
  normalizePath: (p) => p.replace(/\/+/g, "/").replace(/^\/|\/$/g, ""),
  getAllTags: (c) => c.tags || [],
  MarkdownRenderer: { render: (a, md, el) => { el.textContent = md; } },
  MarkdownView: class {},
};
const origLoad = Module._load;
Module._load = function (req, ...rest) { if (req === "obsidian") return obsidian; return origLoad.call(this, req, ...rest); };

module.exports = { app, obsidian, notices, files, spoken, dom, getActive: () => activeView, Modal };

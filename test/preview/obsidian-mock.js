export class Component { registerDomEvent(el, t, f) { el.addEventListener(t, f); } registerEvent() {} registerInterval() {} }
const viewFactories = {}; let active = null; const leaves = [];
export const files = new Map();
export class TFile { constructor(p) { this.path = p; } }
export class TFolder { constructor(p) { this.path = p; } }
export const app = {
  vault: { getMarkdownFiles: () => [], cachedRead: async () => "", read: async (f) => files.get(f.path) || "", modify: async (f, c) => files.set(f.path, c), create: async (p, c) => files.set(p, c), createBinary: async () => {}, createFolder: async () => {}, getAbstractFileByPath: (p) => (files.has(p) ? new TFile(p) : null), on: () => ({}) },
  metadataCache: { getFileCache: () => null, on: () => ({}) },
  workspace: {
    getLeavesOfType: (t) => leaves.filter((l) => l.type === t),
    getLeaf: () => { const leaf = { app, async setViewState(s) { this.type = s.type; this.view = viewFactories[s.type](this); active = this.view; document.getElementById("leaf").append(this.view.containerEl); await this.view.onOpen(); } }; leaves.push(leaf); return leaf; },
    revealLeaf: () => {}, getActiveViewOfType: () => active, openLinkText: () => {},
  },
};
export class Plugin extends Component { constructor(a, m) { super(); this.app = a; this.manifest = m; } async loadData() { return null; } async saveData() {} registerView(t, f) { viewFactories[t] = f; } addRibbonIcon() {} addCommand() {} addSettingTab() {} addStatusBarItem() { return document.createElement("div"); } registerMarkdownCodeBlockProcessor() {} }
export class ItemView extends Component { constructor(leaf) { super(); this.leaf = leaf; this.app = leaf.app; this.containerEl = document.createElement("div"); this.containerEl.className = "view-content-wrap"; this.contentEl = document.createElement("div"); this.contentEl.className = "view-content"; this.containerEl.append(this.contentEl); } }
export class Modal { constructor(a) { this.app = a; this.titleEl = document.createElement("div"); this.contentEl = document.createElement("div"); } open() {} close() {} }
export class Notice { constructor(m) { console.log("Notice:", m); } }
export class PluginSettingTab { constructor() {} }
export class Setting { constructor() {} }
export const normalizePath = (p) => p;
export const getAllTags = () => [];
export const MarkdownRenderer = { render: (a, md, el) => { el.textContent = md; } };
export class MarkdownView {}

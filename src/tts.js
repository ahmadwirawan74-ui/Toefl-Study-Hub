// Text-to-speech offline memakai Web Speech API bawaan perangkat.
const FEMALE = /(female|woman|zira|samantha|victoria|karen|susan|jenny|aria|hazel|libby|sonia|serena|moira|tessa|fiona|allison|ava|joanna|kimberly|salli|emma|natasha|michelle|google us english|google uk english female)/i;
const MALE = /(male|man\b|david|mark|daniel|alex|fred|guy|george|ryan|thomas|oliver|arthur|aaron|matthew|joey|justin|brian|christopher|eric|google uk english male)/i;

export class TTS {
  constructor(getSettings) {
    this.getSettings = getSettings;
    this.voices = [];
    this.token = 0;
    this.speaking = false;
    if (this.available()) {
      this.loadVoices();
      try { window.speechSynthesis.addEventListener("voiceschanged", () => this.loadVoices()); } catch (e) { /* abaikan */ }
    }
  }
  available() { return typeof window !== "undefined" && "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance !== "undefined"; }
  hasVoices() { if (!this.voices.length) this.loadVoices(); return this.voices.length > 0; }
  loadVoices() { try { this.voices = window.speechSynthesis.getVoices() || []; } catch (e) { this.voices = []; } }
  englishVoices() {
    if (!this.voices.length) this.loadVoices();
    return this.voices.filter((v) => /^en([-_]|$)/i.test(v.lang || ""));
  }
  pickVoices() {
    const st = this.getSettings();
    const accent = (st.accent || "en-US").toLowerCase().replace("_", "-");
    const en = this.englishVoices();
    const acc = en.filter((v) => (v.lang || "").toLowerCase().replace("_", "-").startsWith(accent));
    const pool = acc.length ? acc : en;
    let main = pool.find((v) => v.name === st.voice) || pool.find((v) => v.default) || pool[0] || null;
    if (st.voice) { const chosen = en.find((v) => v.name === st.voice); if (chosen) main = chosen; }
    const female = pool.find((v) => FEMALE.test(v.name)) || en.find((v) => FEMALE.test(v.name));
    const male = pool.find((v) => MALE.test(v.name) && !FEMALE.test(v.name)) || en.find((v) => MALE.test(v.name) && !FEMALE.test(v.name));
    return { main, female: female || main, male: male || main, distinct: !!(female && male && female !== male) };
  }
  stop() {
    this.token++;
    this.speaking = false;
    if (this.available()) { try { window.speechSynthesis.cancel(); } catch (e) { /* abaikan */ } }
  }
  // Bicara satu teks; teks panjang dipecah per kalimat (menghindari bug pemotongan Chrome).
  speak(text, opts) {
    opts = opts || {};
    if (!this.available() || !text) return Promise.resolve(false);
    const myToken = opts.keep ? this.token : ++this.token;
    if (!opts.keep) { try { window.speechSynthesis.cancel(); } catch (e) { /* abaikan */ } }
    const st = this.getSettings();
    const v = this.pickVoices();
    const voice = opts.voice || v.main;
    const parts = String(text).match(/[^.!?]+[.!?]*["')\]]*\s*/g) || [String(text)];
    this.speaking = true;
    const run = (i) => new Promise((resolve) => {
      if (i >= parts.length || myToken !== this.token) return resolve(myToken === this.token);
      const u = new window.SpeechSynthesisUtterance(parts[i].trim());
      if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = st.accent || "en-US";
      u.rate = (opts.rate || st.rate || 0.95) * (opts.rateMul || 1);
      u.pitch = opts.pitch || 1;
      let done = false;
      const finish = () => { if (done) return; done = true; clearTimeout(timer); resolve(run(i + 1)); };
      u.onend = finish; u.onerror = finish;
      const timer = setTimeout(finish, 2500 + parts[i].length * 110 / (u.rate || 1));
      try { window.speechSynthesis.speak(u); } catch (e) { finish(); }
    });
    return run(0).then((r) => { if (myToken === this.token) this.speaking = false; return r; });
  }
  // Skrip dialog: baris "W: teks". Suara pria/wanita dibedakan; jika hanya ada satu suara, nada dibedakan.
  async speakScript(script, opts) {
    opts = opts || {};
    const lines = parseScript(script);
    const v = this.pickVoices();
    const myToken = ++this.token;
    try { window.speechSynthesis.cancel(); } catch (e) { /* abaikan */ }
    for (let i = 0; i < lines.length; i++) {
      if (myToken !== this.token) return false;
      const ln = lines[i];
      if (opts.onLine) opts.onLine(i, ln);
      const femaleSp = ln.sp === "W" || ln.sp === "R";
      const maleSp = ln.sp === "M" || ln.sp === "P";
      const voice = femaleSp ? v.female : maleSp ? v.male : v.main;
      const pitch = v.distinct ? 1 : femaleSp ? 1.25 : maleSp ? 0.8 : 1;
      this.token = myToken;
      const ok = await this.speak(ln.text, { voice, pitch, keep: true, rateMul: opts.rateMul });
      if (!ok || myToken !== this.token) return false;
      await new Promise((r) => setTimeout(r, opts.gap != null ? opts.gap : 350));
    }
    if (opts.onLine) opts.onLine(-1, null);
    return true;
  }
}

export function parseScript(script) {
  return String(script).split(/\n|\|/).map((s) => s.trim()).filter(Boolean).map((s) => {
    const m = s.match(/^([WMPRN]):\s*(.*)$/);
    return m ? { sp: m[1], text: m[2] } : { sp: "N", text: s };
  });
}

export const SPEAKER_LABEL = { W: "Wanita", M: "Pria", P: "Profesor", R: "Profesor", N: "Narator" };

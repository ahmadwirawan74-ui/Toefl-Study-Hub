// Perekam suara (MediaRecorder) dan efek suara (WebAudio) — semuanya offline.
export class Recorder {
  static supported() {
    return typeof navigator !== "undefined" && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof window.MediaRecorder !== "undefined";
  }
  async start() {
    this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.chunks = [];
    let mime = "";
    for (const m of ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"]) {
      try { if (window.MediaRecorder.isTypeSupported && window.MediaRecorder.isTypeSupported(m)) { mime = m; break; } } catch (e) { /* abaikan */ }
    }
    this.mr = mime ? new window.MediaRecorder(this.stream, { mimeType: mime }) : new window.MediaRecorder(this.stream);
    this.mime = this.mr.mimeType || mime || "audio/webm";
    this.mr.ondataavailable = (e) => { if (e.data && e.data.size) this.chunks.push(e.data); };
    this.mr.start();
    this.startedAt = Date.now();
  }
  stop() {
    return new Promise((resolve) => {
      if (!this.mr || this.mr.state === "inactive") return resolve(null);
      this.mr.onstop = () => {
        const blob = new Blob(this.chunks, { type: this.mime });
        this.release();
        resolve(blob);
      };
      try { this.mr.stop(); } catch (e) { this.release(); resolve(null); }
    });
  }
  release() {
    if (this.stream) this.stream.getTracks().forEach((t) => t.stop());
    this.stream = null;
  }
  get ext() { return /mp4/.test(this.mime || "") ? "m4a" : /ogg/.test(this.mime || "") ? "ogg" : "webm"; }
}

let ctx = null;
function audioCtx() {
  if (ctx) return ctx;
  const C = typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext);
  if (!C) return null;
  try { ctx = new C(); } catch (e) { ctx = null; }
  return ctx;
}
export function beep(kind) {
  const ac = audioCtx();
  if (!ac) return;
  const notes = kind === "good" ? [660, 880] : kind === "bad" ? [300, 220] : kind === "done" ? [523, 659, 784] : [440];
  const t0 = ac.currentTime;
  notes.forEach((f, i) => {
    const o = ac.createOscillator(); const g = ac.createGain();
    o.type = "sine"; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t0 + i * 0.11);
    g.gain.exponentialRampToValueAtTime(0.12, t0 + i * 0.11 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.11 + 0.16);
    o.connect(g); g.connect(ac.destination);
    o.start(t0 + i * 0.11); o.stop(t0 + i * 0.11 + 0.18);
  });
}

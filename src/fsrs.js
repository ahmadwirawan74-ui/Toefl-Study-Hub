// Implementasi ringkas FSRS-4.5 (Free Spaced Repetition Scheduler).
// state: 0 baru, 1 belajar, 2 ulasan, 3 belajar ulang
const W = [0.4072, 1.1829, 3.1262, 15.4722, 7.2102, 0.5316, 1.0651, 0.0234, 1.616, 0.1544, 1.0824, 1.9813, 0.0953, 0.2975, 2.2042, 0.2407, 2.9466, 0.5034, 0.6567];
const DECAY = -0.5;
const FACTOR = 19 / 81;
const MIN = 60000, DAY = 86400000;

export const newCard = () => ({ due: 0, s: 0, d: 0, reps: 0, lapses: 0, state: 0, last: 0 });

const clampD = (d) => Math.min(10, Math.max(1, d));
const initS = (g) => Math.max(0.1, W[g - 1]);
const initD = (g) => clampD(W[4] - (g - 3) * W[5]);
const nextD = (d, g) => clampD(W[7] * initD(3) + (1 - W[7]) * (d - W[6] * (g - 3)));

export function retrievability(elapsedDays, s) {
  if (s <= 0) return 0;
  return Math.pow(1 + FACTOR * elapsedDays / s, DECAY);
}

function interval(s, retention) {
  const iv = (s / FACTOR) * (Math.pow(retention, 1 / DECAY) - 1);
  return Math.min(36500, Math.max(1, Math.round(iv)));
}

function recallS(d, s, r, g) {
  const hard = g === 2 ? W[15] : 1;
  const easy = g === 4 ? W[16] : 1;
  return s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp((1 - r) * W[10]) - 1) * hard * easy);
}
function forgetS(d, s, r) {
  return Math.min(s, W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp((1 - r) * W[14]));
}

// g: 1 Lagi, 2 Sulit, 3 Bagus, 4 Mudah
export function schedule(card, g, now, retention) {
  retention = retention || 0.9;
  const c = Object.assign({}, card || newCard());
  const prevState = c.state;
  if (c.state === 0) {
    c.s = initS(g); c.d = initD(g); c.reps = 1;
    if (g === 1) { c.state = 1; c.due = now + 1 * MIN; }
    else if (g === 2) { c.state = 1; c.due = now + 6 * MIN; }
    else if (g === 3) { c.state = 1; c.due = now + 10 * MIN; }
    else { c.state = 2; c.due = now + interval(c.s, retention) * DAY; }
  } else if (c.state === 1 || c.state === 3) {
    c.d = nextD(c.d, g); c.reps++;
    if (g === 1) c.due = now + 1 * MIN;
    else if (g === 2) c.due = now + 6 * MIN;
    else {
      if (g === 4) c.s = Math.max(c.s, initS(4) * (c.state === 3 ? 0.5 : 1));
      c.state = 2;
      const iv = interval(c.s, retention);
      c.due = now + (g === 4 ? Math.max(iv, 2) : iv) * DAY;
    }
  } else {
    const elapsed = Math.max(0, (now - c.last) / DAY);
    const r = retrievability(elapsed, c.s);
    c.d = nextD(c.d, g); c.reps++;
    if (g === 1) {
      c.s = forgetS(c.d, c.s, r); c.lapses++; c.state = 3; c.due = now + 10 * MIN;
    } else {
      c.s = recallS(c.d, c.s, r, g);
      let iv = interval(c.s, retention);
      c.due = now + iv * DAY;
    }
  }
  c.last = now;
  return { card: c, prevState };
}

export function previewIntervals(card, now, retention) {
  const out = {};
  for (const g of [1, 2, 3, 4]) out[g] = schedule(card, g, now, retention).card.due - now;
  // pastikan urutan masuk akal (Sulit ≤ Bagus ≤ Mudah)
  if (out[3] < out[2]) out[3] = out[2];
  if (out[4] < out[3]) out[4] = out[3];
  return out;
}

export function cardMaturity(c) {
  if (!c || c.state === 0) return "new";
  if (c.state === 1 || c.state === 3) return "learning";
  return c.s >= 21 ? "mature" : "young";
}

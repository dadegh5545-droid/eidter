// Original music beds for the new Angora ad — synthesized from scratch (no samples, no licences).
// Styles (all 120 BPM so the cuts, every 0.5 s, land on the beat):
//   lounge    — luxury & calm: warm FM electric piano, soft pad, deep kick + rim, shaker, round sub bass (F major 7ths)
//   khaleeji  — Gulf groove: group hand-claps on a triplet khaleeji rhythm, doum/tak drums, oud-like plucks in D Hijaz
//   corporate — uplifting piano pop: piano arpeggios, four-on-the-floor kick, claps, offbeat hats, pumping bass (C G Am F)
// Shape (from the config): soft intro → drop at `dropAt` (the majlis turns clean) → groove → sparkle at each `reveal`
// → riser + impact at `finalAt` (end card) → final chord rings out to `duration`.
// Usage: node ad-beds.js <lounge|khaleeji|corporate> <out.wav> [config.json]
'use strict';
const fs = require('fs');
const [, , STYLE, OUT, CFG] = process.argv;
if (!['lounge', 'khaleeji', 'corporate'].includes(STYLE) || !OUT) {
  console.error('usage: node ad-beds.js <lounge|khaleeji|corporate> <out.wav> [config.json]');
  process.exit(2);
}
const cfg = Object.assign({ duration: 22.5, bpm: 120, dropAt: 1.5, reveal: [5.0, 9.5, 11.5], finalAt: 18.5 }, CFG ? JSON.parse(fs.readFileSync(CFG, 'utf8')) : {});
const SR = 48000, TAU = Math.PI * 2;
const N = Math.ceil(cfg.duration * SR);
const BEAT = 60 / cfg.bpm, BAR = BEAT * 4;
const DROP = cfg.dropAt, FIN = cfg.finalAt;
const L = new Float32Array(N), R = new Float32Array(N), SL = new Float32Array(N), SRb = new Float32Array(N);

let seed = 4242;
const noise = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed / 0x7fffffff) * 2 - 1; };
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const add = (i, v, pan = 0, send = 0) => {
  if (i < 0 || i >= N) return;
  const gl = Math.cos(((pan + 1) * Math.PI) / 4), gr = Math.sin(((pan + 1) * Math.PI) / 4);
  L[i] += v * gl; R[i] += v * gr;
  if (send) { SL[i] += v * gl * send; SRb[i] += v * gr * send; }
};
const svf = () => ({ low: 0, band: 0 });
const step = (st, x, fc, q = 0.7) => {
  const f = 2 * Math.sin((Math.PI * Math.min(fc, SR / 6)) / SR);
  st.low += f * st.band; const high = x - st.low - q * st.band; st.band += f * high;
  return { low: st.low, band: st.band, high };
};

/* ───────── instruments ───────── */
const kick = (t0, amp) => {
  const i0 = Math.round(t0 * SR); let ph = 0;
  for (let k = 0; k < SR * 0.42; k++) {
    const t = k / SR; ph += (47 + 115 * Math.exp(-t / 0.032)) / SR;
    const env = Math.min(1, t / 0.0015) * Math.exp(-t / 0.17);
    add(i0 + k, (Math.sin(TAU * ph) * env + (t < 0.004 ? noise() * 0.25 * (1 - t / 0.004) : 0)) * amp, 0);
  }
};
const clap = (t0, amp, pan = 0, send = 0.3) => {
  const i0 = Math.round(t0 * SR), st = svf();
  for (let k = 0; k < SR * 0.24; k++) {
    const t = k / SR; let env = 0;
    for (const o of [0, 0.008, 0.017]) if (t >= o) env = Math.max(env, Math.exp(-(t - o) / 0.005));
    if (t > 0.017) env = Math.max(env, 0.5 * Math.exp(-(t - 0.017) / 0.055));
    add(i0 + k, step(st, noise(), 1250, 0.85).band * env * amp, pan, send);
  }
};
// a group of people clapping (khaleeji) — several claps, slightly early/late, spread across the stereo field
const groupClap = (t0, amp) => [[-0.006, -0.55, 0.9], [0.0, 0.1, 1], [0.007, 0.6, 0.85], [0.012, -0.2, 0.7]].forEach(([d, p, a]) => clap(t0 + d, amp * a, p, 0.35));
const hat = (t0, amp, len = 0.03, pan = 0.25, soft = false) => {
  const i0 = Math.round(t0 * SR), st = svf();
  for (let k = 0; k < SR * len * 5; k++) {
    const t = k / SR, env = (soft ? 1 - Math.exp(-t / 0.008) : 1) * Math.exp(-t / len);
    add(i0 + k, step(st, noise(), 7500, 0.6).high * env * amp, pan, 0.05);
  }
};
const rim = (t0, amp) => {
  const i0 = Math.round(t0 * SR), st = svf(); let ph = 0;
  for (let k = 0; k < SR * 0.08; k++) {
    const t = k / SR; ph += 1700 / SR;
    add(i0 + k, (Math.sin(TAU * ph) * 0.5 + step(st, noise(), 2300, 0.5).band) * Math.exp(-t / 0.011) * amp, -0.15, 0.25);
  }
};
const doum = (t0, amp) => {
  const i0 = Math.round(t0 * SR); let ph = 0;
  for (let k = 0; k < SR * 0.5; k++) {
    const t = k / SR; ph += (70 + 55 * Math.exp(-t / 0.03)) / SR;
    add(i0 + k, Math.sin(TAU * ph) * Math.min(1, t / 0.002) * Math.exp(-t / 0.22) * amp, 0, 0.12);
  }
};
const tak = (t0, amp, pan = 0.12) => {
  const i0 = Math.round(t0 * SR), st = svf(); let ph = 0;
  for (let k = 0; k < SR * 0.14; k++) {
    const t = k / SR; ph += (360 + 220 * Math.exp(-t / 0.01)) / SR;
    add(i0 + k, (Math.sin(TAU * ph) * 0.6 * Math.exp(-t / 0.035) + step(st, noise(), 3200, 0.8).band * Math.exp(-t / 0.022)) * amp, pan, 0.22);
  }
};
const bass = (t0, m, len, amp) => {
  const i0 = Math.round(t0 * SR), f = mtof(m); let ph = 0;
  for (let k = 0; k < Math.round((len + 0.09) * SR); k++) {
    const t = k / SR; ph += f / SR;
    const env = Math.min(1, t / 0.006) * (t < len ? 1 : Math.exp(-(t - len) / 0.03)) * Math.exp(-t / 1.4);
    add(i0 + k, Math.tanh((Math.sin(TAU * ph) + 0.3 * Math.sin(2 * TAU * ph) + 0.1 * Math.sin(3 * TAU * ph)) * 1.2) * env * amp, 0);
  }
};
// FM electric piano (warm "tine" tone)
const ep = (t0, m, len, amp, pan = 0) => {
  const i0 = Math.round(t0 * SR), f = mtof(m); let pc = 0, pm = 0, pb = 0;
  for (let k = 0; k < Math.round((len + 1.0) * SR); k++) {
    const t = k / SR; pc += f / SR; pm += f / SR; pb += (f * 14) / SR;
    const idx = 1.5 * Math.exp(-t / 0.22) + 0.25;
    const env = Math.min(1, t / 0.004) * Math.exp(-t / 1.5) * (t < len ? 1 : Math.exp(-(t - len) / 0.14));
    const v = Math.sin(TAU * pc + idx * Math.sin(TAU * pm)) + 0.12 * Math.sin(TAU * pb) * Math.exp(-t / 0.03);
    add(i0 + k, v * env * (1 + 0.07 * Math.sin(TAU * 4.6 * t)) * amp, pan, 0.28);
  }
};
// piano-ish: slightly inharmonic partials with their own decays
const piano = (t0, m, amp, pan = 0, len = 1.2) => {
  const i0 = Math.round(t0 * SR), f = mtof(m);
  const P = [[1, 1, 1.5], [2, 0.5, 0.9], [3, 0.28, 0.6], [4, 0.16, 0.42], [5, 0.09, 0.3], [6, 0.05, 0.22]], ph = new Float64Array(6);
  for (let k = 0; k < Math.round((len + 0.35) * SR); k++) {
    const t = k / SR; let v = 0;
    for (let j = 0; j < 6; j++) { const h = P[j][0]; ph[j] += (f * h * Math.sqrt(1 + 0.0004 * h * h)) / SR; v += Math.sin(TAU * ph[j]) * P[j][1] * Math.exp(-t / P[j][2]); }
    add(i0 + k, v * Math.min(1, t / 0.002) * (t < len ? 1 : Math.exp(-(t - len) / 0.1)) * amp * 0.5, pan, 0.25);
  }
};
// Karplus–Strong pluck with a small body resonance — oud-like
const pluck = (t0, m, amp, pan = 0, decay = 0.9955, len = 1.3) => {
  const i0 = Math.round(t0 * SR), f = mtof(m), P = Math.max(2, Math.round(SR / f)), buf = new Float32Array(P), st = svf();
  for (let j = 0; j < P; j++) buf[j] = noise() * 0.6 + (j < P / 2 ? 0.25 : -0.25);
  let idx = 0;
  for (let k = 0; k < Math.round(len * SR); k++) {
    const cur = buf[idx], nxt = buf[(idx + 1) % P];
    buf[idx] = decay * 0.5 * (cur + nxt); idx = (idx + 1) % P;
    const body = step(st, cur, 750, 1.4).band * 0.55 + cur * 0.75;
    add(i0 + k, body * amp * Math.min(1, k / (SR * 0.0012)) * (len - k / SR < 0.1 ? (len - k / SR) / 0.1 : 1), pan, 0.2);
  }
};
const pad = (t0, notes, len, amp, bright = 1, attack = 0.35) => {
  const i0 = Math.round(t0 * SR), vs = [];
  notes.forEach((m, j) => [-7, 0, 7].forEach((c, q) => vs.push({ f: mtof(m) * Math.pow(2, c / 1200), p: (j * 0.37 + q * 0.21) % 1, pan: (q - 1) * 0.6 })));
  for (let k = 0; k < Math.round((len + 0.7) * SR); k++) {
    const t = k / SR, env = Math.min(1, t / attack) * (t < len ? 1 : Math.exp(-(t - len) / 0.25));
    for (const v of vs) {
      v.p += v.f / SR;
      const x = Math.sin(TAU * v.p) + 0.3 * bright * Math.sin(2 * TAU * v.p) + 0.12 * bright * Math.sin(3 * TAU * v.p);
      add(i0 + k, (x * env * amp) / vs.length, v.pan, 0.4);
    }
  }
};
const bell = (t0, m, amp, pan = 0) => {
  const i0 = Math.round(t0 * SR), f = mtof(m), parts = [[1, 1, 0.9], [2.0, 0.45, 0.45], [3.01, 0.22, 0.25], [4.16, 0.12, 0.12]], ph = [0, 0, 0, 0];
  for (let k = 0; k < SR * 1.4; k++) {
    const t = k / SR; let v = 0;
    for (let j = 0; j < 4; j++) { ph[j] += (f * parts[j][0]) / SR; v += Math.sin(TAU * ph[j]) * parts[j][1] * Math.exp(-t / parts[j][2]); }
    add(i0 + k, v * Math.min(1, t / 0.001) * amp, pan, 0.45);
  }
};
const sparkle = (t0, root, amp) => [0, 4, 7, 12, 16, 19].forEach((d, k) => bell(t0 + k * 0.045, root + d, amp * (0.7 + (0.3 * k) / 5), -0.6 + (1.2 * k) / 5));
const riser = (tEnd, len, amp) => {
  const i0 = Math.round((tEnd - len) * SR), st = svf();
  for (let k = 0; k < Math.round(len * SR); k++) {
    const x = k / (len * SR);
    add(i0 + k, step(st, noise(), 400 + 6000 * x * x, 1.5).band * x * x * amp, Math.sin(TAU * 0.7 * x) * 0.4, 0.4);
  }
};
const impact = (t0, amp) => {
  const i0 = Math.round(t0 * SR), st = svf(); let ph = 0;
  for (let k = 0; k < SR * 2.2; k++) {
    const t = k / SR; ph += (38 + 70 * Math.exp(-t / 0.05)) / SR;
    add(i0 + k, (Math.sin(TAU * ph) * Math.exp(-t / 0.5) * 0.9 + step(st, noise(), 5200, 0.6).high * Math.exp(-t / 0.7) * 0.35) * amp, 0, 0.5);
  }
};
const swell = (tEnd, len, amp) => { // soft reversed-cymbal into the drop
  const i0 = Math.round((tEnd - len) * SR), st = svf();
  for (let k = 0; k < Math.round(len * SR); k++) { const x = k / (len * SR); add(i0 + k, step(st, noise(), 5000, 0.6).high * Math.pow(x, 3) * amp, 0, 0.3); }
};

/* ───────── helpers for the arrangement ───────── */
const beatsFrom = (t0, t1, sub = 1) => { const out = []; const d = BEAT / sub; for (let t = Math.ceil(t0 / d - 1e-6) * d; t < t1 - 1e-6; t += d) out.push(+t.toFixed(6)); return out; };
const posInBar = (t) => (t % BAR) / BEAT; // 0..4 beats

function lounge() {
  const PROG = [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]]; // Fmaj7 Em7 Dm7 Cmaj7
  const ROOT = [41, 40, 38, 36];
  const ch = (t) => Math.floor(t / BAR) % 4;
  // intro: dull pad + a soft chord, swelling into the drop
  pad(0, PROG[0], DROP + 0.2, 0.22, 0.2, 0.6);
  PROG[0].forEach((m, j) => ep(0.05 + j * 0.03, m + 12, 1.2, 0.05, -0.3 + j * 0.2));
  swell(DROP, 1.2, 0.12);
  for (let b = Math.floor(DROP / BAR); b * BAR < FIN; b++) {
    const t0 = b * BAR, c = b % 4, tE = Math.min(FIN, t0 + BAR);
    pad(Math.max(t0, DROP), PROG[c], tE - Math.max(t0, DROP), 0.16, 0.6);
    for (const [o, len] of [[0.5, 0.35], [1.5, 0.3], [2.75, 0.45], [3.5, 0.3]]) {
      const t = t0 + o * BEAT; if (t < DROP || t >= FIN) continue;
      PROG[c].forEach((m, j) => ep(t + j * 0.006, m + 12, len, 0.055, -0.35 + j * 0.23));
    }
    for (const [o, d, len] of [[0, 0, 0.42], [1.5, 0, 0.18], [2, 7, 0.42], [3.5, 12, 0.18]]) {
      const t = t0 + o * BEAT; if (t >= DROP - 1e-6 && t < FIN) bass(t, ROOT[c] + d, len, 0.42);
    }
  }
  for (const t of beatsFrom(DROP, FIN)) {
    const p = Math.round(posInBar(t));
    if (p === 0 || p === 2) kick(t, 0.55);
    if (p === 1 || p === 3) rim(t, 0.32);
  }
  for (const t of beatsFrom(DROP, FIN, 4)) { const i = Math.round(t / (BEAT / 4)); hat(t + (i % 2 ? 0.018 : 0), i % 2 ? 0.07 : 0.045, 0.025, 0.3, true); }
  for (const t of beatsFrom(DROP, FIN)) if (Math.round(posInBar(t)) === 2 && Math.floor(t / BAR) % 2) kick(t + BEAT * 0.75, 0.3);
  cfg.reveal.forEach((t) => sparkle(t, 77, 0.05));
  sparkle(DROP, 77, 0.045);
  riser(FIN, 1.5, 0.08);
  impact(FIN, 0.55);
  const fin = [41, 53, 57, 60, 64, 67]; // Fmaj9 voicing
  fin.slice(1).forEach((m, j) => ep(FIN + j * 0.02, m + 12, 2.6, 0.06, -0.4 + j * 0.2));
  pad(FIN, fin.slice(1), cfg.duration - FIN - 0.6, 0.18, 0.5, 0.05);
  bass(FIN, 41, 2.0, 0.45);
  sparkle(FIN + 0.05, 77, 0.05);
}

function khaleeji() {
  const SC = [0, 1, 4, 5, 7, 8, 10, 12]; // D Hijaz
  const D = 62; // D4
  const TRI = BEAT / 3;
  const note = (deg, oct = 0) => D + SC[deg] + 12 * oct;
  // drone + soft pad (D, A)
  pad(0, [50, 57, 62], FIN, 0.12, 0.35, 0.8);
  // intro: free oud phrase (slower), into the drop
  [[0.05, 4], [0.35, 3], [0.6, 2], [0.85, 1], [1.15, 0]].forEach(([t, d]) => pluck(t, note(d), 0.22, -0.1));
  swell(DROP, 1.0, 0.1);
  // rhythm: per 2 beats (6 triplets) — doum . tak doum tak (tak)
  for (let t2 = Math.floor(DROP / (2 * BEAT)) * 2 * BEAT; t2 < FIN; t2 += 2 * BEAT) {
    for (const [pos, kind] of [[0, 'D'], [2, 'T'], [3, 'D'], [4, 'T'], [5, 't']]) {
      const t = t2 + pos * TRI; if (t < DROP - 1e-6 || t >= FIN) continue;
      if (kind === 'D') { doum(t, 0.6); bass(t, 38, 0.25, 0.3); }
      if (kind === 'T') { tak(t, 0.35); groupClap(t, 0.5); }
      if (kind === 't') tak(t, 0.18, -0.2);
    }
  }
  // shaker-like riq jingles on every triplet, light
  for (let t = DROP; t < FIN; t += TRI) hat(t, (Math.round(t / TRI) % 3 === 0 ? 0.05 : 0.03), 0.04, -0.3, true);
  // oud melody, 2-bar phrases on the triplet grid: A then B, repeating
  const A = [[0, 4], [2, 5], [3, 4], [5, 2], [6, 3], [8, 2], [9, 1], [11, 0], [12, 0], [14, 1], [15, 2], [17, 3], [18, 4], [20, 3], [21, 2], [23, 1]];
  const B = [[0, 7], [2, 6], [3, 5], [5, 4], [6, 5], [8, 4], [9, 3], [11, 2], [12, 1], [14, 2], [15, 1], [18, 0], [21, 0]];
  let k = 0;
  for (let t0 = Math.ceil(DROP / (2 * BAR) - 1e-6) * 0 + DROP; t0 < FIN - 0.5; t0 += 2 * BAR, k++) {
    const ph = k % 2 ? B : A;
    for (const [pos, d] of ph) { const t = t0 + pos * TRI; if (t < FIN - 0.1) pluck(t, note(d), 0.2, 0.15, 0.996); }
  }
  cfg.reveal.forEach((t) => sparkle(t, 74, 0.045));
  sparkle(DROP, 74, 0.04);
  riser(FIN, 1.4, 0.07);
  impact(FIN, 0.55);
  doum(FIN, 0.7);
  groupClap(FIN, 0.55);
  // final: oud tremolo on D, then a held D–A chord
  for (let t = FIN + 0.05; t < FIN + 1.2; t += 0.07) pluck(t, note(0), 0.12 * (1 - (t - FIN) / 1.4), 0.1, 0.995, 0.6);
  pluck(FIN + 1.25, note(0) - 12, 0.25, 0, 0.998, 2.2);
  pad(FIN, [50, 57, 62, 66], cfg.duration - FIN - 0.6, 0.16, 0.4, 0.05);
}

function corporate() {
  const CH = [[60, 64, 67], [59, 62, 67], [57, 60, 64], [57, 60, 65]]; // C G Am F
  const ROOT = [36, 43, 45, 41];
  pad(0, CH[0], DROP + 0.2, 0.2, 0.3, 0.6);
  [0, 0.25, 0.5, 0.75, 1.0, 1.25].forEach((o, j) => piano(o, [72, 76, 79, 84, 79, 76][j], 0.09, 0.2));
  swell(DROP, 1.0, 0.12);
  for (let b = Math.floor(DROP / BAR); b * BAR < FIN; b++) {
    const t0 = b * BAR, c = b % 4, tE = Math.min(FIN, t0 + BAR), ts = Math.max(t0, DROP);
    pad(ts, CH[c].map((m) => m - 12), tE - ts, 0.14, 0.7);
    const arp = [CH[c][0], CH[c][1], CH[c][2], CH[c][0] + 12, CH[c][2], CH[c][1], CH[c][2], CH[c][0] + 12];
    arp.forEach((m, j) => { const t = t0 + (j * BEAT) / 2; if (t >= DROP - 1e-6 && t < FIN) piano(t, m + 12, j % 2 ? 0.08 : 0.11, -0.2 + 0.4 * (j / 7), 0.6); });
    for (let j = 0; j < 8; j++) { const t = t0 + (j * BEAT) / 2; if (t >= DROP - 1e-6 && t < FIN) bass(t, ROOT[c], 0.2, j % 2 ? 0.3 : 0.4); }
  }
  for (const t of beatsFrom(DROP, FIN)) {
    const p = Math.round(posInBar(t));
    kick(t, 0.5);
    if (p === 1 || p === 3) clap(t, 0.4, 0, 0.3);
    hat(t + BEAT / 2, 0.11, 0.035, 0.25);
  }
  for (const t of beatsFrom(cfg.reveal[1] || 9.5, FIN, 4)) if (Math.round(t / (BEAT / 4)) % 2) hat(t, 0.045, 0.02, -0.25);
  cfg.reveal.forEach((t) => sparkle(t, 84, 0.045));
  sparkle(DROP, 84, 0.04);
  riser(FIN, 1.5, 0.08);
  impact(FIN, 0.55);
  [48, 60, 64, 67, 72, 76].forEach((m, j) => piano(FIN + j * 0.03, m, 0.12, -0.3 + j * 0.12, 2.8));
  pad(FIN, [60, 64, 67, 72], cfg.duration - FIN - 0.6, 0.16, 0.5, 0.05);
  bass(FIN, 36, 2.0, 0.45);
}

({ lounge, khaleeji, corporate })[STYLE]();

/* ───────── reverb (Freeverb-style) on the send bus, then master ───────── */
function verb(inp, scale) {
  const out = new Float32Array(N);
  const combs = [1116, 1188, 1277, 1356, 1422, 1491].map((d) => ({ b: new Float32Array(Math.round(d * scale)), i: 0, f: 0 }));
  const aps = [556, 441, 341].map((d) => ({ b: new Float32Array(Math.round(d * scale)), i: 0 }));
  for (let k = 0; k < N; k++) {
    const x = inp[k] * 0.015; let y = 0;
    for (const c of combs) { const o = c.b[c.i]; c.f = o * 0.7 + c.f * 0.3; c.b[c.i] = x + c.f * 0.82; c.i = (c.i + 1) % c.b.length; y += o; }
    for (const a of aps) { const bo = a.b[a.i]; const v = -y + bo; a.b[a.i] = y + bo * 0.5; a.i = (a.i + 1) % a.b.length; y = v; }
    out[k] = y;
  }
  return out;
}
const rms = (a) => { let s = 0; for (let k = 0; k < N; k++) s += a[k] * a[k]; return Math.sqrt(s / N) || 1e-9; };
const wL = verb(SL, SR / 44100), wR = verb(SRb, (SR / 44100) * 1.023);
const dry = (rms(L) + rms(R)) / 2, wet = (rms(wL) + rms(wR)) / 2;
const wg = (Math.pow(10, -13 / 20) * dry) / wet; // reverb sits ~13 dB under the dry mix
for (let k = 0; k < N; k++) { L[k] += wL[k] * wg; R[k] += wR[k] * wg; }
// gentle glue + fades, then peak to -1 dBFS
let pk = 0;
for (let k = 0; k < N; k++) {
  const t = k / SR, fade = Math.min(1, t / 0.02) * Math.min(1, (cfg.duration - t) / 0.5);
  L[k] = Math.tanh(L[k] * 1.1) * fade; R[k] = Math.tanh(R[k] * 1.1) * fade;
  pk = Math.max(pk, Math.abs(L[k]), Math.abs(R[k]));
}
const g = Math.pow(10, -1 / 20) / (pk || 1);
const data = Buffer.alloc(N * 4);
for (let k = 0; k < N; k++) {
  data.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(L[k] * g * 32767))), k * 4);
  data.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(R[k] * g * 32767))), k * 4 + 2);
}
const h = Buffer.alloc(44);
h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVE', 8); h.write('fmt ', 12);
h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 4, 28);
h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(data.length, 40);
fs.writeFileSync(OUT, Buffer.concat([h, data]));
console.log(`${STYLE}: ${cfg.duration}s @ ${cfg.bpm} BPM, drop ${DROP}s, final ${FIN}s, reverb ${(20 * Math.log10(wg * wet / dry)).toFixed(1)} dB → ${OUT}`);

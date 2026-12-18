// Mesa de síntese: trilha e efeitos feitos em código (sem samples). Ruído só com mulberry32(seed).
//
//   import { criarMesa, mtof } from '../../motor/som/sintese.mjs';
//   const m = criarMesa({ dur: TEMPO.dur, seed: 1112 });
//   m.bumbo(t); m.whoosh(t); m.bell(t, 84); ...  // escreve em m.L / m.R (seco) e m.RL / m.RR (envio de reverb)
//   m.reverbar();                                 // aplica o reverb no fim, antes do mix
//
// A ordem das chamadas importa: todas usam o mesmo gerador de ruído, então trocar a ordem muda o som.

export const SR = 48000;

export function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const mtof = m => 440 * 2 ** ((m - 69) / 12);
export const panLR = p => [Math.cos((p + 1) * Math.PI / 4), Math.sin((p + 1) * Math.PI / 4)];

export class Biquad { // RBJ: 'lp', 'hp' ou 'bp'
  constructor() { this.x1 = this.x2 = this.y1 = this.y2 = 0; }
  set(type, f, q) { const w = 2 * Math.PI * Math.min(f, SR * .45) / SR, a = Math.sin(w) / (2 * q), c = Math.cos(w); let b0, b1, b2, a0, a1, a2;
    if (type === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; } else if (type === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; } else { b0 = a; b1 = 0; b2 = -a; }
    a0 = 1 + a; a1 = -2 * c; a2 = 1 - a; this.b0 = b0 / a0; this.b1 = b1 / a0; this.b2 = b2 / a0; this.a1 = a1 / a0; this.a2 = a2 / a0; return this; }
  run(x) { const y = this.b0 * x + this.b1 * this.x1 + this.b2 * this.x2 - this.a1 * this.y1 - this.a2 * this.y2; this.x2 = this.x1; this.x1 = x; this.y2 = this.y1; this.y1 = y; return y; }
}
// tabela de dente-de-serra suave (para pads)
const TB = 4096, SAW = new Float32Array(TB);
for (let i = 0; i < TB; i++) { let v = 0; for (let k = 1; k <= 14; k++) v += Math.sin(2 * Math.PI * k * i / TB) / k * (1 - k / 16); SAW[i] = v * .55; }
export const saw = ph => SAW[(ph * TB | 0) & (TB - 1)];

export function criarMesa({ dur, seed = 1 }) {
  const N = Math.ceil(dur * SR);
  const L = new Float32Array(N), R = new Float32Array(N);       // trilha seca
  const RL = new Float32Array(N), RR = new Float32Array(N);     // envio de reverb
  const SC = new Float32Array(N).fill(1);                         // sidechain do bumbo (multiplique pads/baixo por SC[i])
  const rnd = mulberry32(seed);
  const noise = () => rnd() * 2 - 1;
  const idx = t => Math.round(t * SR);
  function put(i, l, r, rv = 0) { if (i < 0 || i >= N) return; L[i] += l; R[i] += r; if (rv) { RL[i] += l * rv; RR[i] += r * rv; } }

  // ---------- percussão ----------
  function bumbo(t) { const i0 = idx(t); for (let i = 0; i < SR * .45; i++) { const tt = i / SR; const ph = 2 * Math.PI * (45 * tt + 80 * .03 * (1 - Math.exp(-tt / .03)));
    const v = Math.sin(ph) * Math.exp(-tt / .16) * .9 + (i < 120 ? noise() * .25 * (1 - i / 120) : 0); put(i0 + i, v, v); if (i0 + i < N) SC[i0 + i] = Math.min(SC[i0 + i], 1 - .45 * Math.exp(-tt / .11)); } }
  function clap(t, g = .22) { const i0 = idx(t); const bp = new Biquad().set('bp', 1400, 1.1); for (let i = 0; i < SR * .25; i++) { const tt = i / SR; const env = (tt < .012 ? 1 : tt < .022 ? .6 : 1) * Math.exp(-tt / .07); const x = bp.run(noise()) * env * g * 2.2; put(i0 + i, x * .9, x, .3); } }
  function hat(t, g = .05) { const i0 = idx(t); const hp = new Biquad().set('hp', 7500, .7); for (let i = 0; i < SR * .06; i++) { const tt = i / SR; const x = hp.run(noise()) * Math.exp(-tt / .018) * g; put(i0 + i, x * .7, x); } }

  // ---------- efeitos (SFX) ----------
  // whoosh centrado em tc (transição de cena); up = sobe o filtro
  function whoosh(tc, w = .55, g = .35, up = true) { const bp = new Biquad(); const a = idx(tc - w), b = idx(tc + w * .7);
    for (let i = a; i < b; i++) { const tt = i / SR - tc; const p = (i - a) / (b - a); const f = up ? 250 * 2 ** (p * 4.5) : 4000 * 2 ** (-p * 3); bp.set('bp', f, 1.4);
      const env = Math.exp(-(tt * tt) / (2 * (w / 2.5) ** 2)); const x = bp.run(noise()) * env * g; const [pl, pr] = panLR(p * 1.6 - .8); put(i, x * pl, x * pr, .4); } }
  // impacto grave com brilho (abertura, encerramento)
  function impact(t, g = .9) { const i0 = idx(t); const lp = new Biquad().set('lp', 900, .7);
    for (let i = 0; i < SR * 2.2; i++) { const tt = i / SR; const ph = 2 * Math.PI * (32 * tt + 30 * .25 * (1 - Math.exp(-tt / .25)));
      const x = Math.sin(ph) * Math.exp(-tt / .7) * g + lp.run(noise()) * Math.exp(-tt / .12) * g * .5; put(i0 + i, x, x, .5); }
    [1, 1.5, 2, 3].forEach((h, k) => { const f = mtof(77) * h; for (let i = 0; i < SR * 2.5; i++) { const tt = i / SR; const x = Math.sin(2 * Math.PI * f * tt) * Math.exp(-tt / (1.2 / (k + 1))) * .05 * Math.min(1, tt / .01); put(i0 + i, x * (k % 2 ? .6 : 1), x * (k % 2 ? 1 : .6), .8); } }); }
  // clique de mouse / toque
  function click(t, g = .35) { const i0 = idx(t); for (let i = 0; i < SR * .05; i++) { const tt = i / SR; const x = (i < 60 ? noise() * (1 - i / 60) * .6 : 0) + Math.sin(2 * Math.PI * 2300 * tt) * Math.exp(-tt / .008) * .5; put(i0 + i, x * g, x * g, .15); } }
  // tique curto (destaque, tecla: use f alto e g baixo em sequência para digitação)
  function tick(t, f = 3200, g = .12) { const i0 = idx(t); for (let i = 0; i < SR * .03; i++) { const tt = i / SR; const x = Math.sin(2 * Math.PI * f * tt) * Math.exp(-tt / .006) * g; put(i0 + i, x, x, .1); } }
  // sino (nota midi m): confirmação, palavra-chave
  function bell(t, m, g = .16, d = 1.4) { const i0 = idx(t); const f = mtof(m); [[1, 1], [2.76, .45], [5.4, .25], [8.93, .12]].forEach(([h, a], k) => {
    for (let i = 0; i < SR * d * 1.5; i++) { const tt = i / SR; const x = Math.sin(2 * Math.PI * f * h * tt) * a * Math.exp(-tt / (d / (k + 1))) * g * Math.min(1, tt / .002); put(i0 + i, x * .85, x, .6); } }); }
  // varredura de ruído filtrado de f0 a f1 (marca-texto, carregamento, subida antes do fim)
  function sweep(t0, t1, f0, f1, g) { const bp = new Biquad(); for (let i = idx(t0); i < idx(t1); i++) { const p = (i - idx(t0)) / (idx(t1) - idx(t0)); bp.set('bp', f0 * (f1 / f0) ** p, 2); const x = bp.run(noise()) * g * p ** 1.6; put(i, x, x, .3); } }

  // ---------- reverb (Freeverb simplificado), aplicado uma vez no fim ----------
  function reverb(inp, out, s) { const combs = [1116, 1188, 1277, 1356, 1422, 1491].map(d => ({ b: new Float32Array(d + s), i: 0, f: 0 })), aps = [556, 441, 341].map(d => ({ b: new Float32Array(d + s), i: 0 }));
    for (let n = 0; n < N; n++) { const x = inp[n] * .3; let y = 0; for (const c of combs) { const o = c.b[c.i]; c.f = o * .8 + c.f * .2; c.b[c.i] = x + c.f * .84; c.i = (c.i + 1) % c.b.length; y += o; }
      for (const a of aps) { const o = a.b[a.i]; const v = -y + o; a.b[a.i] = y + o * .5; a.i = (a.i + 1) % a.b.length; y = v; } out[n] += y * .5; } }
  const reverbar = () => { reverb(RL, L, 0); reverb(RR, R, 23); };

  return { SR, N, dur, L, R, RL, RR, SC, rnd, noise, idx, put, bumbo, clap, hat, whoosh, impact, click, tick, bell, sweep, reverbar };
}

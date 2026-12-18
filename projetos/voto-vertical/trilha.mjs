// Trilha das APRESENTAÇÕES 16:9 (motor/apresentacao16.js): pad + baixo + bumbo no grid, e os efeitos saem do spec.js
// — um sopro em cada troca de tela, um tique em cada destaque e um clique onde o cursor clica, todos NAS PALAVRAS medidas.
//   node projetos/<nome>/trilha.mjs  ->  out/mix.wav (-14 LUFS)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { criarMesa, Biquad, saw, mtof, panLR } from '../../motor/som/sintese.mjs';
import { carregarTempo, mixar } from '../../motor/som/mix.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const { TEMPO, q, B } = carregarTempo(DIR);
const m = criarMesa({ dur: TEMPO.dur, seed: 2026 });
const { SR, N, SC, rnd, idx, put, bumbo, clap, hat, whoosh, impact, click, tick, bell, sweep } = m;
const BEAT = 60 / (TEMPO.bpm || 100), BAR = BEAT * 4, NB = Math.ceil(TEMPO.dur / BAR);
const CENAS = Object.keys(B), ultima = B[CENAS[CENAS.length - 1]];

// ---------- harmonia: Fmaj9 Dm9 Bbmaj7(9) C6/9 ----------
const CH = [[41, [53, 57, 60, 64, 67]], [38, [50, 53, 57, 60, 64]], [46, [46, 50, 53, 57, 60]], [48, [48, 55, 57, 62, 64]]];
// bumbo só no miolo (entra depois da abertura, sai antes do fecho)
for (let b = 0; b < NB; b++) { const t = b * BAR; if (t >= B[CENAS[1]] - .01 && t < ultima) for (let k = 0; k < 4; k++) bumbo(t + k * BEAT); }
// pad
for (let b = 0; b < NB; b++) { const t0 = b * BAR, t1 = t0 + BAR + 1.2, [, notas] = CH[b % 4];
  notas.forEach((n, j) => [-7, 0, 7].forEach((ct, v) => { const f = mtof(n) * 2 ** (ct / 1200); let ph = rnd(); const lp = new Biquad().set('lp', 1600, .7); const [pl, pr] = panLR((v - 1) * .6 + (j - 2) * .1);
    for (let i = idx(t0); i < Math.min(N, idx(t1)); i++) { const tt = i / SR - t0; const env = Math.min(1, tt / .5) * Math.min(1, Math.max(0, (t1 - i / SR) / 1.2));
      ph += f / SR; const x = lp.run(saw(ph % 1)) * env * .05 * SC[i] ** .6; put(i, x * pl, x * pr, .45); } })); }
// baixo em colcheias no miolo
for (let b = 0; b < NB; b++) { const t = b * BAR; if (t < B[CENAS[1]] - .01 || t >= ultima) continue; const f = mtof(CH[b % 4][0]);
  for (let k = 0; k < 8; k++) { const i0 = idx(t + k * BEAT / 2); for (let i = 0; i < SR * .28; i++) { const tt = i / SR; const env = Math.min(1, tt / .005) * Math.exp(-tt / .16);
    const x = (Math.sin(2 * Math.PI * f * tt) + .25 * Math.sin(4 * Math.PI * f * tt)) * env * .28 * SC[Math.min(N - 1, i0 + i)]; put(i0 + i, x, x); } } }

// ---------- efeitos ----------
impact(0, .85); bell(.02, 77, .1, 2.2);
CENAS.slice(1, -1).forEach(k => whoosh(B[k] - .1, .5, .28)); whoosh(ultima - .2, .5, .26, false);
// efeitos a partir do spec.js (o mesmo arquivo que o filme usa)
const window = {}; eval(fs.readFileSync(path.join(DIR, '..', 'voto', 'spec.js'), 'utf8')); eval(fs.readFileSync(path.join(DIR, 'spec.js'), 'utf8')); const SP = window.SPEC;
const qq = (f, w, n = 0) => q(f, w, n);
SP.abertura.linhas.flat().forEach(([, w], i) => tick(qq(SP.abertura.fala, w), 2000 + i * 220, .07));
SP.cenas.forEach(c => {
  if (c.cartaz) { c.cartaz.linhas.forEach(([, w]) => w && tick(qq(c.fala, w), 2400, .08)); if (c.cartaz.selo) bell(qq(c.fala, c.cartaz.selo[1]), 84, .1, 1.6); return; }
  (c.passos || []).forEach(p => { if (p.t != null) return; const t = qq(c.fala, p.w, p.n);
    if (p.troca) whoosh(t, .3, .13); else if (p.ring) tick(t, 2600, .07);
    if (p.clique) click(t, .28); });
  if (c.celular) { if (c.celular.w) whoosh(qq(c.fala, c.celular.w) - .3, .45, .2); (c.celular.trocas || []).forEach(([, w]) => whoosh(qq(c.fala, w), .3, .12));
    (c.celular.rings || []).forEach(([, w]) => tick(qq(c.fala, w), 2600, .07)); }
});
impact(ultima, .7); [72, 77, 81, 84].forEach((n, k) => bell(ultima + .02 + k * 1.2, n, .09, 2.6));

m.reverbar();
mixar(m, DIR, { TEMPO });

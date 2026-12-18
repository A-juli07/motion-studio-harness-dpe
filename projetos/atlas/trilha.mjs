// Trilha + efeitos do vídeo, sintetizados em código; narração e mix a -14 LUFS pelo motor.
//   node projetos/<nome>/trilha.mjs  ->  out/mix.wav
// Base para adaptar: pad + baixo + bumbo no grid de batidas, e efeitos NAS PALAVRAS medidas (q).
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
// efeitos nas MESMAS palavras em que o film.html dispara cada coisa (q = instante medido)
// abertura: a logo monta no primeiro quadro; um tique em cada palavra do nome por extenso
impact(0.02, .6); bell(q('01_abertura', 'atlas'), 81, .12, 2.4);
['sistema', 'integrado', 'gestao', 'administrativa'].forEach((w, i) => tick(q('01_abertura', w), 2000 + i * 300, .09));
// nome e logo: cena retirada (lançamento direto como ATLAS)
// login: anel no acesso e na marca da DPE
click(q('03_login', 'acesso'), .3); tick(q('03_login', 'defensoria'), 3000, .1);
// módulos: um tique por módulo que acende
['patrimonio', 'contratos', 'convenios', 'transparencia', 'radar'].forEach((w, i) => tick(q('04_modulos', w), 2200 + i * 260, .11));
sweep(q('04_modulos', 'num') - .3, q('04_modulos', 'num') + .4, 500, 2000, .07);
// Sírius: índice, troca para a fila, troca para o detalhe, clique no PDF
tick(q('05_sirius', 'avaliacao'), 2600, .1); whoosh(q('05_sirius', 'fila'), .35, .2); whoosh(q('05_sirius', 'resultado'), .35, .2); click(q('05_sirius', 'pdf'), .35);
// Radar: processo, documentos, clique em Andamentos, linha do tempo
tick(q('06_radar', 'processo'), 2600, .1); whoosh(q('06_radar', 'documentos'), .35, .2); click(q('06_radar', 'andamentos'), .35); whoosh(q('06_radar', 'linha'), .35, .2);
// Termos: clique em Novo termo, comprovante sobe
click(q('07_contratos', 'cadastro'), .35); whoosh(q('07_contratos', 'comprovante') - .2, .45, .22);
// celular entra
whoosh(q('08_celular', 'celular') - .6, .5, .22);
impact(ultima, .7); [72, 77, 81, 84].forEach((n, k) => bell(ultima + .02 + k * 1.2, n, .09, 2.6));

m.reverbar();
mixar(m, DIR, { TEMPO });

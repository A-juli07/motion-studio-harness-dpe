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
// abertura: um "pop" por chip, a pergunta, e a logo montando no nome
['juntar', 'comprimir', 'converter'].forEach((w, i) => tick(q('01_abertura', w), 1800 + i * 400, .12));
whoosh(q('01_abertura', 'agora') - .1, .45, .22, false);
impact(q('01_abertura', 'ilove') - .05, .6); bell(q('01_abertura', 'ilove') + .1, 81, .12, 2.4);
// tela inicial e acesso
tick(q('02_seguro', 'instalar'), 2600, .1); click(q('03_acesso', 'acesso'), .3);
// ferramentas: um tique por cartão que acende
['juntar', 'dividir', 'comprimir', 'proteger', 'numerar'].forEach((w, i) => tick(q('04_ferramentas', w), 2200 + i * 260, .11));
// juntar: clique em "Juntar PDF"; troca para o Comprimir e para o resultado
click(q('05_juntar', 'arquivos'), .3); whoosh(q('05_juntar', 'diminua'), .35, .2); whoosh(q('05_juntar', 'anexar'), .35, .2);
// anonimizar: um "carimbo" grave a cada tarja
['cpf', 'telefone', 'mail', 'processo'].forEach(w => impact(q('06_anonimizar', w), .22));
// novidades
bell(q('07_word', 'novidade'), 84, .1, 1.6); whoosh(q('07_word', 'word') - .1, .35, .18);
tick(q('08_celular', 'qr'), 2600, .12); click(q('08_celular', 'fotografe') + .3, .3); whoosh(q('08_celular', 'computador') - .2, .4, .2);
impact(ultima, .7); [72, 77, 81, 84].forEach((n, k) => bell(ultima + .02 + k * 1.2, n, .09, 2.6));

m.reverbar();
mixar(m, DIR, { TEMPO });

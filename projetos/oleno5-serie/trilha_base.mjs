// Trilha comum da série, sintetizada em código. Cada episódio chama
// tocar(DIR, {seed, mioloDe, mioloAte, cortesRegua, hits}) e mixa a -14 LUFS.
//
// Estilos (cfg.estilo ou variável OLENO_ESTILO):
//   'tapete' (padrão): pad grave em Ré maior, baixo e bumbo leve no miolo. É a trilha original da série.
//   'claro': dedilhado agudo e pad suave (Ré, Lá, Si menor, Sol), sem o grave contínuo, sem bumbo, sem o chiado que sobe
//            e com um acorde suave no lugar do impacto grave.
//   'alegre': só acordes maiores (Ré, Sol, Ré/Fá#, Lá), dedilhado curto e sincopado, baixo que anda, chocalho e palma leve.
//            Feito depois de o 'claro' soar triste (15/12/2026). OLENO_BATIDA=0 tira a percussão.
//   'institucional': piano (acorde no 1, resposta no 3), cordas sustentadas e um pulso abafado em colcheias; acordes maiores,
//            sem percussão. Pedido de 15/12/2026 ("algo mais institucional"). OLENO_PULSO=0 deixa só piano e cordas.
//   'sem':   sem música; ficam a voz e os sopros de troca de cena.
// Sininhos (bell e tick) ficam mudos por padrão (pedido de 15/12/2026: tirar o "blim blim").
// Para trazer de volta: cfg.sinos = true ou OLENO_SINOS=1.
// OLENO_SAIDA=<pasta> grava o mix em <pasta>/out em vez de no episódio (para fazer amostras sem mexer na entrega).
//
// Modo filme (usado por filme.mjs, que emenda os episódios num vídeo só):
//   OLENO_FASE=<batidas>  quanto de música já tocou antes do t=0 deste episódio; a música continua de onde o
//                         episódio anterior parou, em vez de recomeçar no primeiro acorde.
//   OLENO_INI=<s>         o episódio entra no filme a partir daqui: os efeitos da vinheta ficam de fora.
//   OLENO_CORTE=<s>       o episódio sai do filme aqui: os efeitos do fecho com o logo ficam de fora.
import path from 'node:path';
import { criarMesa, Biquad, saw, mtof, panLR } from '../../motor/som/sintese.mjs';
import { carregarTempo, mixar } from '../../motor/som/mix.mjs';
export function tocar(DIR, cfg) {
  const { TEMPO, q, B } = carregarTempo(DIR);
  const m = criarMesa({ dur: TEMPO.dur, seed: cfg.seed || 2025 });
  const ESTILO = process.env.OLENO_ESTILO || cfg.estilo || 'tapete';
  const SINOS = process.env.OLENO_SINOS ? process.env.OLENO_SINOS === '1' : !!cfg.sinos;
  const BEAT = 60 / (TEMPO.bpm || 100), BAR = BEAT * 4;
  const FASE = (+process.env.OLENO_FASE || 0) * BEAT;
  const INI = +process.env.OLENO_INI || 0, CORTE = process.env.OLENO_CORTE ? +process.env.OLENO_CORTE : Infinity;
  if (!SINOS) { m.bell = () => {}; m.tick = () => {}; }
  // nota de timbre macio (tipo marimba/piano elétrico): ataque rápido e queda curta
  const nota = (t, n, g = .1, tau = .32, pan = 0) => { const i0 = m.idx(t), f = mtof(n), [pl, pr] = panLR(pan);
    for (let i = 0; i < m.SR * tau * 6; i++) { const tt = i / m.SR, a = Math.min(1, tt / .004);
      const x = (Math.sin(2 * Math.PI * f * tt) * Math.exp(-tt / tau) + .35 * Math.sin(4 * Math.PI * f * tt) * Math.exp(-tt / (tau * .5)) + .12 * Math.sin(6 * Math.PI * f * tt) * Math.exp(-tt / (tau * .3))) * a * g;
      m.put(i0 + i, x * pl, x * pr, .35); } };
  const LEVE = ESTILO === 'claro' || ESTILO === 'alegre' || ESTILO === 'institucional';
  if (LEVE) {
    m.sweep = () => {};
    m.impact = (t, g = .9) => (ESTILO === 'claro' ? [50, 62, 66, 69, 74] : [50, 62, 66, 69, 74, 78].slice(ESTILO === 'alegre' ? 1 : 0)).forEach((n, k) => nota(t + k * .025, n, .1 * Math.min(1, g * 1.6), .9, (k - 2) * .25));
    const w0 = m.whoosh; m.whoosh = (tc, w, g = .35, up) => w0(tc, w, g * .6, up);
  }
  if (ESTILO === 'sem') { m.sweep = () => {}; m.impact = () => {}; const w0 = m.whoosh; m.whoosh = (tc, w, g = .35, up) => w0(tc, w, g * .6, up); }
  const hatM = m.hat, clapM = m.clap;   // percussão da música: não passa pelo filtro de efeitos do modo filme
  // modo filme: só entram os efeitos que caem dentro do trecho usado (com folga, para nada ficar cortado na emenda)
  if (INI > 0 || CORTE < Infinity) {
    for (const k of ['bumbo', 'clap', 'hat', 'whoosh', 'impact', 'click', 'tick', 'bell']) { const f0 = m[k]; m[k] = (t, ...r) => { if (t >= INI - .6 && t <= CORTE - .6) f0(t, ...r); }; }
    const s0 = m.sweep; m.sweep = (t0, t1, ...r) => { if (t0 >= INI - .3 && t1 <= CORTE - .3) s0(t0, t1, ...r); };
  }
  const { SR, N, SC, rnd, idx, put, bumbo, hat, whoosh, impact, tick, bell } = m;
  const CENAS = Object.keys(B);
  const a = cfg.mioloDe ? B[cfg.mioloDe] - .01 : 1e9, z = cfg.mioloAte ? B[cfg.mioloAte] - .01 : -1;
  const miolo = t => t >= a && t < z;
  // compassos: o compasso b começa em tb(b) no tempo do episódio (FASE desloca a grade para a música continuar no filme)
  const b0 = Math.floor(FASE / BAR) - 1, b1 = Math.ceil((TEMPO.dur + FASE) / BAR);
  const tb = b => b * BAR - FASE, ac = (CH, b) => CH[((b % 4) + 4) % 4];

  if (ESTILO === 'tapete') {
    const CH = [[38, [50, 54, 57, 61, 64]], [35, [47, 50, 54, 57, 61]], [43, [43, 47, 50, 54, 57]], [45, [45, 52, 54, 59, 61]]];
    for (let b = b0; b < b1; b++) { const t = tb(b); if (miolo(t)) { bumbo(t); bumbo(t + 2 * BEAT); for (let k = 0; k < 4; k++) hat(t + k * BEAT + BEAT / 2, .025); } }
    for (let b = b0; b < b1; b++) { const t0 = tb(b), t1 = t0 + BAR + 1.2, [, notas] = ac(CH, b); if (t1 <= 0) continue;
      notas.forEach((n, j) => [-7, 0, 7].forEach((ct, v) => { const f = mtof(n) * 2 ** (ct / 1200); let ph = rnd(); const lp = new Biquad().set('lp', 1400, .7); const [pl, pr] = panLR((v - 1) * .6 + (j - 2) * .1);
        for (let i = Math.max(0, idx(t0)); i < Math.min(N, idx(t1)); i++) { const tt = i / SR - t0; const env = Math.min(1, tt / .6) * Math.min(1, Math.max(0, (t1 - i / SR) / 1.2));
          ph += f / SR; const x = lp.run(saw(ph % 1)) * env * .045 * SC[i] ** .6; put(i, x * pl, x * pr, .5); } })); }
    for (let b = b0; b < b1; b++) { const t = tb(b); if (!miolo(t)) continue; const f = mtof(ac(CH, b)[0]);
      for (let k = 0; k < 4; k++) { const i0 = idx(t + k * BEAT); for (let i = 0; i < SR * .4; i++) { const tt = i / SR; const env = Math.min(1, tt / .008) * Math.exp(-tt / .22);
        const x = (Math.sin(2 * Math.PI * f * tt) + .2 * Math.sin(4 * Math.PI * f * tt)) * env * .24 * SC[Math.min(N - 1, i0 + i)]; put(i0 + i, x, x); } } }
  }

  if (ESTILO === 'claro') {
    // Ré, Lá, Si menor, Sol: [baixo, notas do dedilhado]
    const CH = [[38, [62, 66, 69, 74]], [45, [61, 64, 69, 73]], [47, [62, 66, 71, 74]], [43, [62, 67, 71, 74]]];
    const PAD = [0, 2, 1, 2, 3, 2, 1, 2];
    const GN = +process.env.OLENO_NOTA || .8;   // medido: com .8 a música fica ~1 dB abaixo da trilha antiga na faixa da voz (300–3400 Hz)
    // sem bumbo nem chimbal: o bumbo grave a cada dois tempos soava como batida de coração
    // dedilhado: colcheias no miolo; fora dele (abertura e fecho de cada parte) só as semínimas, para respirar
    for (let b = b0; b < b1; b++) { const t0 = tb(b), [, ns] = ac(CH, b), dentro = miolo(t0);
      for (let k = 0; k < 8; k++) { const t = t0 + k * BEAT / 2; if (t < -2 || t > TEMPO.dur - .3) continue; if (!dentro && k % 2) continue;
        nota(t, ns[PAD[k]], (k % 2 ? .075 : .1) * (dentro ? 1 : .85) * GN, .34, k % 2 ? .35 : -.35); } }
    // pad suave uma oitava abaixo do dedilhado (senoides, sem filtro escuro)
    for (let b = b0; b < b1; b++) { const t0 = tb(b), t1 = t0 + BAR + 1.0, [, ns] = ac(CH, b); if (t1 <= 0) continue;
      ns.slice(0, 3).forEach((n, j) => { const f = mtof(n - 12), [pl, pr] = panLR((j - 1) * .5);
        for (let i = Math.max(0, idx(t0)); i < Math.min(N, idx(t1)); i++) { const tt = i / SR - t0; const env = Math.min(1, tt / .5) * Math.min(1, Math.max(0, (t1 - i / SR) / 1.0));
          const x = (Math.sin(2 * Math.PI * f * tt) + .25 * Math.sin(4 * Math.PI * f * tt)) * env * .05 * SC[i] ** .6; put(i, x * pl, x * pr, .4); } }); }
    // baixo leve no miolo, uma oitava acima do grave antigo (nota suave, não pancada)
    for (let b = b0; b < b1; b++) { const t = tb(b); if (!miolo(t)) continue; const n = ac(CH, b)[0] + 12;
      for (let k = 0; k < 4; k += 2) nota(t + k * BEAT, n, .11, .45, 0); }
  }

  if (ESTILO === 'alegre') {
    // Ré, Sol, Ré/Fá#, Lá: [baixo, notas do dedilhado]. Nenhum acorde menor.
    const CH = [[38, [66, 69, 74, 78]], [43, [67, 71, 74, 79]], [42, [66, 69, 74, 78]], [45, [64, 69, 73, 76]]];
    const SEQ = [0, 1, 2, 1, 3, 1, 2, 3], ACENTO = [1, 0, 0, 1, 0, 0, 1, 0];      // acento 3+3+2: é o que dá o balanço
    const GN = +process.env.OLENO_NOTA || 1.25, BATIDA = process.env.OLENO_BATIDA !== '0';
    // toque grave curto e leve (não é o bumbo de 45 Hz da trilha antiga)
    const tum = (t, g = .2) => { const i0 = idx(t); for (let i = 0; i < SR * .16; i++) { const tt = i / SR; const ph = 2 * Math.PI * (70 * tt + 45 * .025 * (1 - Math.exp(-tt / .025)));
      const x = Math.sin(ph) * Math.exp(-tt / .055) * g * Math.min(1, tt / .002); put(i0 + i, x, x); } };
    for (let b = b0; b < b1; b++) { const t0 = tb(b), [bx, ns] = ac(CH, b);
      for (let k = 0; k < 8; k++) { const t = t0 + k * BEAT / 2; if (t < -2 || t > TEMPO.dur - .3) continue;
        nota(t, ns[SEQ[k]], (ACENTO[k] ? .1 : .06) * GN, .17, k % 2 ? .4 : -.4);
        if (ACENTO[k]) nota(t, ns[SEQ[k]] + 12, .028 * GN, .12, k % 2 ? -.3 : .3);
        if (BATIDA) hatM(t, k % 2 ? .042 : .022); }
      // baixo que anda: 1, o contratempo do 2 e o 4
      [0, 1.5, 3].forEach((d, i) => { const t = t0 + d * BEAT; if (t > -2 && t < TEMPO.dur - .3) nota(t, bx + 12 + (i === 2 ? 7 : 0), .14, .22, 0); });
      if (BATIDA) { [0, 2].forEach(d => { const t = t0 + d * BEAT; if (t > 0 && t < TEMPO.dur - .5) tum(t); }); [1, 3].forEach(d => { const t = t0 + d * BEAT; if (t > 0 && t < TEMPO.dur - .5) clapM(t, .07); }); } }
    // pad discreto por baixo, só para colar os acordes
    for (let b = b0; b < b1; b++) { const t0 = tb(b), t1 = t0 + BAR + .6, [, ns] = ac(CH, b); if (t1 <= 0) continue;
      ns.slice(0, 3).forEach((n, j) => { const f = mtof(n - 12), [pl, pr] = panLR((j - 1) * .5);
        for (let i = Math.max(0, idx(t0)); i < Math.min(N, idx(t1)); i++) { const tt = i / SR - t0; const env = Math.min(1, tt / .25) * Math.min(1, Math.max(0, (t1 - i / SR) / .6));
          const x = Math.sin(2 * Math.PI * f * tt) * env * .028; put(i, x * pl, x * pr, .3); } }); }
  }

  if (ESTILO === 'institucional') {
    // Ré, Sol, Ré/Fá#, Lá: [baixo, tríade]. Piano + cordas + pulso abafado, sem percussão.
    const CH = [[50, [62, 66, 69]], [55, [62, 67, 71]], [54, [62, 66, 69]], [57, [61, 64, 69]]];
    const MEL = [[78, 81], [79, 83], [81, 78], [76, 81]];
    const GI = +process.env.OLENO_NOTA || .85, PULSO = process.env.OLENO_PULSO !== '0';
    for (let b = b0; b < b1; b++) { const t0 = tb(b), t1 = t0 + BAR + 1.0, [bx, ns] = ac(CH, b), vale = t => t > -2 && t < TEMPO.dur - .3;
      // cordas: duas vozes levemente desafinadas por nota, filtro aberto (2400 Hz), ataque lento
      if (t1 > 0) ns.concat(ns[0] + 12).forEach((n, j) => [-6, 6].forEach((ct, v) => { const f = mtof(n) * 2 ** (ct / 1200); let ph = rnd(); const lp = new Biquad().set('lp', 2400, .7); const [pl, pr] = panLR((v - .5) * 1.1 + (j - 1.5) * .12);
        for (let i = Math.max(0, idx(t0)); i < Math.min(N, idx(t1)); i++) { const tt = i / SR - t0; const env = Math.min(1, tt / .5) * Math.min(1, Math.max(0, (t1 - i / SR) / 1.0));
          ph += f / SR; const x = lp.run(saw(ph % 1)) * env * .02 * GI; put(i, x * pl, x * pr, .5); } }));
      // piano: acorde aberto no primeiro tempo, resposta no terceiro
      if (vale(t0)) { [bx, ...ns].forEach((n, j) => nota(t0 + j * .012, n, (j ? .07 : .1) * GI, 1.0, (j - 1.5) * .25));
        // grave discreto que sustenta o acorde (não é pancada)
        const f = mtof(bx - 12), i0 = idx(t0); for (let i = 0; i < SR * 2.4; i++) { const tt = i / SR; const x = Math.sin(2 * Math.PI * f * tt) * Math.min(1, tt / .04) * Math.exp(-tt / .9) * .085 * GI; put(i0 + i, x, x); } }
      const t3 = t0 + 2 * BEAT; if (vale(t3)) { nota(t3, ns[2], .05 * GI, .8, .2); nota(t3, bx + 12, .045 * GI, .8, -.2); }
      if (PULSO) { for (let k = 0; k < 8; k++) { const t = t0 + k * BEAT / 2; if (vale(t)) nota(t, ns[0], (k % 2 ? .028 : .042) * GI, .07, k % 2 ? .3 : -.3); }
        // linha de piano por cima, ciclo sim, ciclo não
        if ((((Math.floor(b / 4)) % 2) + 2) % 2 === 1) ac(MEL, b).forEach((n, i) => { const t = t0 + i * 2 * BEAT; if (vale(t)) nota(t, n, .04 * GI, .7, .15); }); } }
  }

  // vinheta + cortes
  impact(.05, .7); whoosh(.4, .8, .18); bell(1.25, 81, .08, 1.8); bell(1.6, 86, .05, 1.8);
  (cfg.cortesRegua || []).forEach(k => { tick(B[k] - 1 + .75, 2800, .1); bell(B[k] - 1 + .8, 88, .035, 1); });
  CENAS.slice(1).forEach(k => whoosh(B[k] - .12, .5, .22));
  // efeitos nas palavras medidas
  // v5: efeito cuja fala/palavra não existe mais é pulado (aviso), em vez de derrubar a trilha
  if (cfg.hits) { let falta = 0; const qs = (...a) => { try { return q(...a) } catch (e) { falta++; if (process.env.OLENO_LISTA_FALTA) console.warn('  pulado:', a.join(' ')); return NaN } };
    const ms = Object.assign(Object.create(m), Object.fromEntries(['bell', 'tick', 'whoosh', 'impact', 'click', 'sweep'].filter(k => m[k]).map(k => [k, (t, ...r) => {
      if (!Number.isFinite(t) || (k === 'sweep' && !Number.isFinite(r[0]))) return; m[k](t, ...r) }])));
    cfg.hits({ q: qs, B, m: ms, TEMPO }); if (falta) console.warn('trilha: ' + falta + ' efeito(s) pulados (palavra não achada)'); }
  m.reverbar();
  mixar(m, process.env.OLENO_SAIDA || DIR, { TEMPO, trilha: .75, linhas: path.join(DIR, 'audio', 'linhas') });
}

// Trilha + efeitos do episódio 0 (abertura). node projetos/oleno2-ep0-abertura/trilha.mjs
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tocar } from '../oleno2-serie/trilha_base.mjs';
tocar(path.dirname(fileURLToPath(import.meta.url)), { seed: 2022, mioloDe: '04_primeiro_ato', mioloAte: '07_comparacao',
  hits: ({ q, m }) => { const { bell, tick, whoosh, impact } = m;
    [0, 1, 2, 3].forEach(i => tick(q('01_gancho', 'anos') - .4 + i * .12, 2200 + i * 200, .09));
    [0, 1, 2, 3].forEach(i => bell(q('01_gancho', 'orcamentos') - .2 + i * .15, [74, 78, 81, 86][i], .06, 1.4));
    impact(q('01_gancho', 'maior') - .1, .35);
    bell(q('02_apresentacao', 'oleno') - .2, 81, .08, 2); bell(q('02_apresentacao', 'defensor', 2) - .15, 86, .07, 1.8);
    bell(q('03_reconducao', 'gestao') - .1, 83, .07, 1.6);
    tick(q('04_primeiro_ato', 'vinte', 1) - .3, 2400, .1); tick(q('04_primeiro_ato', 'vinte', 2) - .2, 2600, .1); bell(q('04_primeiro_ato', 'semana') - .2, 86, .07, 1.6);
    whoosh(q('05_objetivo', 'reduzir') - .3, .3, .1); whoosh(q('05_objetivo', 'ampliar') - .3, .3, .1);
    ['leis', 'novos', 'convenios', 'projetos', 'atuacao'].forEach((w, i) => bell(q('06_o_que_vem', w) - .25, [74, 76, 78, 81, 83][i], .06, 1.2));
    bell(q('07_comparacao', 'dois') - .2, 74, .08, 1.6); bell(q('07_comparacao', 'dois', 1) - .2, 86, .08, 1.8);
    impact(q('08_transicao', 'ano') + 1.6, .55); [74, 78, 81, 86].forEach((n, k) => bell(q('08_transicao', 'ano') + 1.62 + k * .9, n, .07, 2.4)); } });

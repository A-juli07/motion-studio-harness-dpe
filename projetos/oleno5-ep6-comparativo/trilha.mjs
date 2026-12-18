// Trilha + efeitos do episódio 6 (2023 × 2026). node projetos/oleno5-ep6-comparativo/trilha.mjs
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tocar } from '../oleno5-serie/trilha_base.mjs';
tocar(path.dirname(fileURLToPath(import.meta.url)), { seed: 2027, mioloDe: '02_orcamento', mioloAte: '11_encerramento',
  hits: ({ q, m }) => { const { bell, tick, whoosh, impact, sweep } = m;
    bell(q('01_abertura', 'dois') - .2, 74, .08, 1.6); bell(q('01_abertura', 'dois', 1) - .2, 86, .08, 1.8);
    sweep(q('02_orcamento', 'cento') - .3, q('02_orcamento', 'cento') + 1.2, 300, 2600, .05); bell(q('02_orcamento', 'quarenta') - .1, 86, .09, 1.8);
    sweep(q('03_loa', 'cento') - .3, q('03_loa', 'cento') + 1.2, 300, 3000, .05); impact(q('03_loa', 'dobro') - .2, .3);
    bell(q('04_efetivos', 'trinta') - .1, 86, .08, 1.8); sweep(q('04_efetivos', 'oito', 1) - .3, q('04_efetivos', 'oito', 1) + 1.2, 300, 2600, .05);
    bell(q('05_comissionados', 'vinte') - .3, 83, .07, 1.5); tick(q('05_comissionados', 'duzentos') - .2, 2200, .09); bell(q('05_comissionados', 'trezentos') - .2, 86, .07, 1.6);
    sweep(q('06_membros', 'onze') - .1, q('06_membros', 'cento') + .2, 400, 3000, .05);
    tick(q('07_defensores', 'quarenta') - .2, 2200, .09); for (let i = 0; i < 10; i++) tick(q('07_defensores', 'dez') - .2 + i * .06, 2400 + i * 60, .05);
    ['auxilio', 'assistencia', 'estagio'].forEach((w, i) => bell(q('08_beneficios', w) - .25, [78, 81, 86][i], .07, 1.3));
    [['quatro'], ['duas'], ['lei', 2]].forEach(([w, n], i) => bell(q('08b_leis', w, n || 0) - .3, [76, 79, 83][i], .07, 1.4)); [0, 1, 2, 3].forEach(i => tick(q('08b_leis', 'uma') - .2 + i * .22, 2200 + i * 180, .08));
    [['sete'], ['quatro', 1]].forEach(([w, n], i) => bell(q('09_obras', w, n || 0) - .2, [74, 79][i], .07, 1.4));
    [['dezesseis'], ['cerca'], ['tres'], ['quatro']].forEach(([w], i) => bell(q('10_social', w) - .2, [74, 78, 81, 86][i], .07, 1.4));
    whoosh(q('10b_condege', 'presidiu') - .3, .4, .12); tick(q('10b_condege', 'dois', 1) - .15, 2200, .08); tick(q('10b_condege', 'dois', 2) - .1, 2500, .08);
    ['estatuto', 'cnpj', 'conta', 'financiamento'].forEach((w, i) => tick(q('10c_condege_legado', w) - .3, 2200 + i * 150, .09));
    for (let i = 0; i < 27; i++) tick(q('10d_condege_plano', 'todos') - .2 + i * .05, 2400 + i * 30, .025); whoosh(q('10d_condege_plano', 'brasilia') - .3, .35, .12);
    whoosh(q('11_encerramento', 'uma') - .3, .6, .14); impact(q('12_assinatura', 'onde') - .3, .5);
    [74, 78, 81, 86].forEach((n, k) => bell(q('12_assinatura', 'onde') - .28 + k * .9, n, .07, 2.6)); } });

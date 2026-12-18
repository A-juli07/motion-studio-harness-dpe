// Trilha + efeitos do episódio 3 (2025). node projetos/oleno2-ep3-2025/trilha.mjs
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tocar } from '../oleno2-serie/trilha_base.mjs';
tocar(path.dirname(fileURLToPath(import.meta.url)), { seed: 2025, mioloDe: '02_orcamento', mioloAte: '13_placar',
  cortesRegua: ['03_canta', '04_revisao', '06_condege_sede', '08_mutirao', '11_premio'],
  hits: ({ q, m }) => { const { bell, tick, whoosh, impact, sweep } = m;
    [['dois',0],['mil',0],['vinte',0],['cinco',0]].forEach(([w,n], i) => bell(q('01_ano', w, n), [74, 78, 81, 86][i], .06, 1.6));
    bell(q('01_ano', 'vinte', 1), 90, .07, 2.2);
    sweep(q('02_orcamento', 'cento') - .3, q('02_orcamento', 'cento') + 1.3, 300, 2200, .05);
    sweep(q('02_orcamento', 'cento', 1) - .3, q('02_orcamento', 'cento', 1) + 1.3, 300, 2600, .05); bell(q('02_orcamento', 'executado'), 86, .09, 1.6);
    bell(q('03_canta', 'canta') - .1, 83, .08, 1.6);
    sweep(q('04_revisao', 'quatro') - .1, q('04_revisao', 'cento') + .2, 400, 3000, .05); bell(q('04_revisao', 'cento') + .2, 81, .08, 1.8);
    for (let i = 0; i < 4; i++) tick(q('05_res109', 'servidores') - .3 + i * .15, 2000 + i * 250, .08);
    bell(q('06_condege_sede', 'presidencia') - .1, 79, .09, 2);
    ['reformado', 'mobiliado', 'estruturado'].forEach((w, i) => tick(q('06b_condege_espaco', w) - .2, 2100 + i * 200, .09)); bell(q('06b_condege_espaco', 'capital') - .2, 81, .07, 1.6);
    ['anadep', 'defensoria', 'aidef'].forEach((w, i) => whoosh(q('07b_condege_articulacao', w) - .45, .35, .1)); bell(q('07b_condege_articulacao', 'mandatos') - .5, 79, .07, 1.6); bell(q('07b_condege_articulacao', 'dois', 2) - .1, 86, .07, 1.6);
    ['estatuto', 'cnpj', 'conta', 'financiamento'].forEach((w, i) => tick(q('07_condege_legado', w) - .3, 2200 + i * 150, .09));
    sweep(q('08_mutirao', 'oitocentos') - .1, q('08_mutirao', 'sete') + .2, 300, 3000, .05); bell(q('08_mutirao', 'quatrocentas') - .3, 83, .07, 1.4);
    bell(q('09_mutirao_total', 'mil') - .3, 86, .08, 1.8);
    sweep(q('10_liberdade', 'sistema') - .2, q('10_liberdade', 'quinhentos') + .6, 300, 3200, .05);
    impact(q('11_premio', 'jubileu') - .3, .3); bell(q('11_premio', 'grande') - .2, 86, .08, 1.8);
    bell(q('12_escola', 'terceira') - .1, 83, .07, 1.4); tick(q('12_escola', 'trezentos') - .25, 2400, .08);
    [['predio'], ['revisao'], ['sede'], ['oitocentos']].forEach(([w], i) => bell(q('13_placar', w) - .2, [74, 78, 81, 86][i], .07, 1.3));
    whoosh(q('14_gancho', 'dois'), .6, .2); bell(q('14_gancho', 'carreiras') - .2, 86, .08, 2); impact(q('14_gancho', 'carreiras') + 1.4, .55);
    [74, 78, 81, 86].forEach((n, k) => bell(q('14_gancho', 'carreiras') + 1.42 + k * .9, n, .07, 2.4)); } });

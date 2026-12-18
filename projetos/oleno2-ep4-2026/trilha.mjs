// Trilha + efeitos do episódio 4 (2026). node projetos/oleno2-ep4-2026/trilha.mjs
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tocar } from '../oleno2-serie/trilha_base.mjs';
tocar(path.dirname(fileURLToPath(import.meta.url)), { seed: 2026, mioloDe: '02_orcamento', mioloAte: '18_placar',
  cortesRegua: ['03_lei2326', '05_estrutura', '07_revisao', '08_nucleo', '09_liberdade', '11_residencia', '16_premio'],
  hits: ({ q, m }) => { const { bell, tick, whoosh, impact, sweep } = m;
    ['dois', 'mil', 'vinte', 'seis'].forEach((w, i) => bell(q('01_ano', w), [74, 78, 81, 86][i], .06, 1.6));
    sweep(q('02_orcamento', 'cento') - .3, q('02_orcamento', 'cento') + 1.3, 300, 2200, .05);
    sweep(q('02_orcamento', 'cento', 1) - .3, q('02_orcamento', 'cento', 1) + 1.3, 300, 2800, .05); bell(q('02_orcamento', 'milhoes', 1), 86, .08, 1.6);
    tick(q('03_lei2326', 'duas') - .15, 2600, .1); tick(q('03_lei2326', 'gratificacoes') - .15, 2200, .08); tick(q('03_lei2326', 'adicionais') - .15, 2400, .08);
    bell(q('04_lc370', 'cinquenta') - .15, 76, .07, 1.2); whoosh(q('04_lc370', 'para') - .1, .3, .12); bell(q('04_lc370', 'sessenta') - .15, 83, .09, 1.8);
    ['tecnologia', 'compras', 'controle'].forEach((w, i) => tick(q('05_estrutura', w) - .3, 2200 + i * 200, .09));
    bell(q('06_itinerante', 'inaugurado') - .2, 81, .08, 1.6);
    sweep(q('07_revisao', 'cinco', 1) - .1, q('07_revisao', 'cento') + .2, 400, 3000, .05); bell(q('07_revisao', 'cento') + .2, 81, .08, 1.8);
    for (let i = 0; i < 5; i++) tick(q('08_nucleo', 'gestao') - .4 + i * .12, 2000 + i * 200, .07);
    sweep(q('09_liberdade', 'dezesseis') - .1, q('09_liberdade', 'oito') + .3, 300, 3400, .06); impact(q('09_liberdade', 'oito') + .3, .25);
    tick(q('10_liberdade_social', 'seis') - .25, 2400, .09); tick(q('10_liberdade_social', 'duas') - .25, 2600, .09);
    bell(q('11_residencia', 'residencia'), 83, .07, 1.6);
    bell(q('12_site', 'site') - .2, 79, .07, 1.4); tick(q('12_site', 'refeito') - .15, 2400, .09);
    bell(q('12b_selo', 'quatro') - .5, 81, .07, 1.6); bell(q('12b_selo', 'cinco') - .5, 86, .08, 1.8);
    impact(q('13_cargos', 'quatorze') - .2, .3); tick(q('13_cargos', 'sistemas') - .2, 2400, .08);
    ['atlas', 'polaris', 'albatross', 'voto', 'lov', 'play', 'tucuna'].forEach((w, i) => tick(q('13b_sistemas', w) - .3, 2000 + i * 120, .09));
    ['atendimentos', 'processos', 'servicos'].forEach((w, i) => tick(q('13c_app', w) - .15, 2300 + i * 200, .09));
    sweep(q('16b_premio_total', 'oitenta') - .1, q('16b_premio_total', 'reais') + .1, 300, 2800, .05); bell(q('16b_premio_total', 'triplicou') - .2, 84, .07, 1.6);
    bell(q('14_rumo_certo', 'prorrogado') - .2, 81, .07, 1.6);
    tick(q('15_pl173', 'andamento') - .2, 2600, .09);
    bell(q('16_premio', 'vinte') - .2, 79, .07, 1.4); bell(q('16_premio', 'quarenta') - .2, 84, .07, 1.4);
    bell(q('17_escola', 'quarta') - .1, 83, .07, 1.4); tick(q('17_escola', 'trezentos') - .25, 2400, .08);
    [['leis'], ['sete'], ['predio'], ['aplicativo'], ['mais']].forEach(([w], i) => bell(q('18_placar', w) - .2, [74, 76, 78, 81, 83][i], .07, 1.3));
    sweep(q('19_gancho', 'foi') - .15, q('19_gancho', 'estao') + .3, 300, 2600, .05); impact(q('19_gancho', 'estao') + 1.5, .55); } });

// Trilha + efeitos do episódio 2 (2024). node projetos/oleno2-ep2-2024/trilha.mjs  ->  out/mix.wav
// Usa a trilha comum da série (estilos, sem sininho, modo filme): ver ../oleno2-serie/trilha_base.mjs
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tocar } from '../oleno2-serie/trilha_base.mjs';
tocar(path.dirname(fileURLToPath(import.meta.url)), { seed: 2024, mioloDe: '02_orcamento', mioloAte: '17_placar',
  cortesRegua: ['03_receita', '05_convenio_condege', '07_mutirao', '10_lei2008', '13_predios', '15_res102'],
  hits: ({ q, m }) => { const { bell, tick, whoosh, impact, sweep } = m;
    ['dois', 'mil', 'vinte', 'quatro'].forEach((w, i) => bell(q('01_ano', w), [74, 78, 81, 86][i], .06, 1.6));
    sweep(q('02_orcamento', 'noventa') - .3, q('02_orcamento', 'noventa') + 1.3, 300, 2200, .05);
    sweep(q('02_orcamento', 'cento') - .3, q('02_orcamento', 'cento') + 1.3, 300, 2600, .05);
    bell(q('02_orcamento', 'executado'), 86, .09, 1.6);
    tick(q('03_receita', 'bens') - .1, 2400, .1); whoosh(q('03_receita', 'destinados'), .3, .1); bell(q('03_receita', 'acoes'), 83, .07, 1.4);
    for (let i = 0; i < 3; i++) tick(q('04_receita_doacoes', 'tres') - .2 + i * .22, 2200 + i * 200, .08);
    tick(q('04_receita_doacoes', 'bicicletas') - .3, 2600, .08); bell(q('04_receita_doacoes', 'toneladas') - .3, 79, .09, 1.8);
    ['doblo', 'saveiro', 'caminhao'].forEach((w, i) => whoosh(q('04b_receita_frota', w) - .45, .5, .1)); tick(q('04b_receita_frota', 'roupas') - .3, 2400, .08);
    sweep(q('05_convenio_condege', 'convenio') - .1, q('05_convenio_condege', 'convenio') + .4, 1200, 2600, .03); tick(q('05_convenio_condege', 'vinte') - .2, 2400, .08); bell(q('05_convenio_condege', 'cinquenta') - .3, 81, .08, 1.6);
    sweep(q('06_revisao', 'quatro') - .1, q('06_revisao', 'cento') + .2, 400, 3000, .05); bell(q('06_revisao', 'cento') + .2, 81, .08, 1.8);
    ['prefeitura', 'dpu', 'inss', 'outros'].forEach((w, i) => tick(q('07_mutirao', w) - .15, 2000 + i * 200, .08)); bell(q('07_mutirao', 'duzentos') - .3, 83, .08, 1.6);
    ['assistencia', 'inscricao', 'orientacao', 'carteira', 'atendimento'].forEach((w, i) => tick(q('07b_mutirao_servicos', w) - .3, 2000 + i * 160, .09));
    for (let i = 0; i < 27; i++) tick(q('08_todos_os_cantos', 'levar') - .3 + i * .06, 2400 + i * 30, .025);
    bell(q('09_reconducao', 'reconduzido'), 79, .1, 2.2); bell(q('09_reconducao', 'ano') - .2, 86, .06, 1.6);
    impact(q('10_lei2008', 'onze') - .2, .35);
    ['van', 'computadores', 'notebooks', 'tablets'].forEach((w, i) => tick(q('11_liberdade', w) - .2, 2200 + i * 150, .08)); bell(q('11_liberdade', 'quinhentos') - .2, 83, .07, 1.5);
    sweep(q('12_liberdade_numeros', 'atendimentos') - .3, q('12_liberdade_numeros', 'setecentos') + .5, 300, 3200, .05);
    ['sede', 'camara'].forEach(w => whoosh(q('13_predios', w) - .4, .35, .14));
    bell(q('14_rumo_certo', 'trinta') - .3, 81, .08, 1.6); tick(q('14_rumo_certo', 'bolsa') - .1, 2600, .08); bell(q('14_rumo_certo', 'investimento') - .3, 84, .07, 1.5);
    ['deficiencia', 'doenca', 'dependente'].forEach(w => tick(q('15_res102', w) - .3, 2400, .1));
    bell(q('16_escola', 'segunda') - .1, 83, .07, 1.4); tick(q('16_escola', 'duzentos') - .25, 2400, .08);
    [['leis'], ['predios'], ['parcerias'], ['mutirao'], ['mil', 1]].forEach(([w, n], i) => bell(q('17_placar', w, n || 0) - .2, [74, 76, 78, 81, 83][i], .07, 1.3));
    whoosh(q('18_gancho', 'dois'), .6, .2); bell(q('18_gancho', 'vinte', 1) - .2, 86, .08, 2); impact(q('18_gancho', 'anos') + 1.4, .55);
    [74, 78, 81, 86].forEach((n, k) => bell(q('18_gancho', 'anos') + 1.42 + k * .9, n, .07, 2.4)); } });

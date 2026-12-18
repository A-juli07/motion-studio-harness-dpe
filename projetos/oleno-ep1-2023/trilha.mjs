// Trilha + efeitos do episódio 1 (2023). node projetos/oleno-ep1-2023/trilha.mjs  ->  out/mix.wav
// Usa a trilha comum da série (estilos, sem sininho, modo filme): ver ../oleno-serie/trilha_base.mjs
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tocar } from '../oleno-serie/trilha_base.mjs';
tocar(path.dirname(fileURLToPath(import.meta.url)), { seed: 2023, mioloDe: '02_orcamento', mioloAte: '11_placar',
  cortesRegua: ['03_lc329', '04_revisao', '06_condege', '07_liberdade', '10_jornalismo'],
  hits: ({ q, m }) => { const { bell, tick, whoosh, impact, sweep, click } = m;
    ['dois', 'mil', 'vinte', 'tres'].forEach((w, i) => bell(q('01_ano', w), [74, 78, 81, 86][i], .06, 1.6));
    sweep(q('02_orcamento', 'oitenta') - .3, q('02_orcamento', 'oitenta') + 1.3, 300, 2200, .05);
    sweep(q('02_orcamento', 'noventa') - .3, q('02_orcamento', 'noventa') + 1.3, 300, 2600, .05);
    bell(q('02_orcamento', 'executado'), 86, .09, 1.6);
    ['oab', 'plantao', 'auxilio'].forEach(w => tick(q('03_lc329', w) - .3, 2400, .1));
    sweep(q('04_revisao', 'cinco') - .1, q('04_revisao', 'cento') + .2, 400, 3000, .05); bell(q('04_revisao', 'cento') + .2, 81, .08, 1.8);
    ['plantao', 'gestantes', 'acessibilidade'].forEach(w => whoosh(q('05_resolucoes', w) - .3, .3, .12));
    bell(q('06_condege', 'presidente'), 79, .1, 2.2);
    for (let i = 0; i < 27; i++) tick(q('06_condege', 'reune') - .2 + i * .05, 2600 + i * 30, .025);
    click(q('07_liberdade', 'liberdade'), .2); ['juridica', 'social', 'privadas'].forEach(w => tick(q('07_liberdade', w) - .15, 2200, .08));
    sweep(q('08_liberdade_numeros', 'mais'), q('08_liberdade_numeros', 'seiscentos') + .5, 300, 3200, .05);
    ['penitenciaria', 'cadeia'].forEach(w => whoosh(q('08_liberdade_numeros', w), .3, .1));
    ['kits', 'escolares', 'criancas'].forEach(w => sweep(q('09_escola', w) - .3, q('09_escola', w) + .6, 1200, 2600, .025));
    bell(q('09_escola', 'nasceu') + .1, 83, .07, 1.4);
    ['onde', 'justica', 'cidadania'].forEach((w, i) => bell(q('10_jornalismo', w), [76, 79, 83][i], .05, 1.4));
    for (let i = 0; i < 5; i++) tick(q('10_jornalismo', 'cinco') + i * .16, 2000 + i * 200, .07);
    [['lei'], ['revisao'], ['tres', 1], ['presidencia'], ['mil', 1]].forEach(([w, n], i) => bell(q('11_placar', w, n || 0) - .2, [74, 76, 78, 81, 83][i], .07, 1.3));
    whoosh(q('12_gancho', 'segundo'), .6, .2); impact(q('12_gancho', 'estrutura') + 1.6, .55);
    [74, 78, 81, 86].forEach((n, k) => bell(q('12_gancho', 'estrutura') + 1.62 + k * .9, n, .07, 2.4)); } });

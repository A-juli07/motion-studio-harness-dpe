// Trilha + efeitos do episódio 1 (2023). node projetos/oleno5-ep1-2023/trilha.mjs  ->  out/mix.wav
// Usa a trilha comum da série (estilos, sem sininho, modo filme): ver ../oleno5-serie/trilha_base.mjs
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tocar } from '../oleno5-serie/trilha_base.mjs';
tocar(path.dirname(fileURLToPath(import.meta.url)), { seed: 2023, mioloDe: '02_orcamento', mioloAte: '18_placar',
  hits: ({ q, m }) => { const { bell, tick, whoosh, impact, sweep, click } = m;
    ['dois', 'mil', 'vinte', 'tres'].forEach((w, i) => bell(q('01_ano', w), [74, 78, 81, 86][i], .06, 1.6));
    sweep(q('02_orcamento', 'oitenta') - .3, q('02_orcamento', 'oitenta') + 1.3, 300, 2200, .05);
    sweep(q('02_orcamento', 'noventa') - .3, q('02_orcamento', 'noventa') + 1.3, 300, 2600, .05);
    bell(q('02_orcamento', 'executado'), 86, .09, 1.6);
    ['oab', 'plantao', 'auxilio'].forEach(w => tick(q('04_lc329', w) - .3, 2400, .1));
    sweep(q('06_revisao', 'cinco') - .1, q('06_revisao', 'cento') + .2, 400, 3000, .05); bell(q('06_revisao', 'cento') + .2, 81, .08, 1.8);
    ['plantao', 'gestantes', 'acessibilidade'].forEach(w => whoosh(q('11_resolucoes', w) - .3, .3, .12));
    click(q('12_liberdade', 'liberdade'), .2); ['juridica', 'social', 'privadas'].forEach(w => tick(q('12_liberdade', w) - .15, 2200, .08));
    sweep(q('12b_liberdade_recurso', 'milhao') - .4, q('12b_liberdade_recurso', 'reais') + .1, 300, 3000, .05); ['modernizar', 'comprar', 'contratar'].forEach((w, i) => tick(q('12b_liberdade_recurso', w) - .3, 2200 + i * 150, .09));
    sweep(q('12c_liberdade_numeros', 'mais'), q('12c_liberdade_numeros', 'seiscentos') + .5, 300, 3200, .05);
    ['penitenciaria', 'cadeia'].forEach(w => whoosh(q('12c_liberdade_numeros', w), .3, .1));
    ['kits', 'escolares', 'criancas'].forEach(w => sweep(q('15_escola', w) - .3, q('15_escola', w) + .6, 1200, 2600, .025));
    bell(q('15_escola', 'nasceu') + .1, 83, .07, 1.4); tick(q('15_escola', 'duzentos') - .25, 2400, .08);
    bell(q('03_jornalismo', 'premio') - .3, 81, .07, 1.6); ['direitos', 'cidadania', 'inclusao', 'acesso'].forEach((w, i) => tick(q('03_jornalismo', w) - .2, 2100 + i * 150, .08));
    ['onde', 'justica', 'cidadania'].forEach((w, i) => bell(q('14_jornalismo_edicao', w), [76, 79, 83][i], .05, 1.4));
    ['texto', 'audio', 'video', 'fotojornalismo', 'jornalismo'].forEach((w, i) => tick(q('14_jornalismo_edicao', w) - .15, 2000 + i * 200, .07));
    [['lei'], ['revisao'], ['tres', 1], ['mil', 1]].forEach(([w, n], i) => bell(q('18_placar', w, n || 0) - .2, [74, 76, 78, 81, 83][i], .07, 1.3)); } });

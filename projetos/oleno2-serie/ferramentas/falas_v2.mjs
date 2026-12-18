// Aplica os acréscimos da versão 2 aos falas.txt de projetos/oleno2-ep* (TROCA = substitui; NOVA = insere depois de X).
import fs from 'node:fs';
const R = 'c:/Users/01693366207/Downloads/motion-studio-harness_oleno/motion-studio-harness/projetos/';
const M = {
 'oleno2-ep0-abertura': { troca: { '05_objetivo': 'O objetivo: melhorar a qualidade e a eficiência do atendimento, reduzir o tempo de espera e ampliar o acesso à assistência jurídica gratuita.' } },
 'oleno2-ep1-2023': { troca: {
   '06_condege': 'No cenário nacional, em maio, o Doutor Oleno foi eleito presidente do Conselho Nacional das Defensoras e Defensores Públicos-Gerais, o Condege, que reúne os chefes das Defensorias de todo o país.',
   '09_escola': 'Em dezembro, nasceu o projeto DPE a Caminho da Escola, que arrecada e distribui kits escolares para crianças e adolescentes em situação de vulnerabilidade. Na primeira edição, foram duzentos kits.',
   '10_jornalismo': 'Em dois mil e vinte e três, a Defensoria lançou o seu Prêmio de Jornalismo, para valorizar os profissionais da imprensa e incentivar reportagens sobre direitos humanos, cidadania, inclusão social e acesso à Justiça.' },
  nova: [['07_liberdade', '07b_liberdade_recurso', 'Com a Secretaria Nacional de Políticas Penais, o projeto contou com um milhão, seiscentos e vinte e dois mil reais para modernizar o atendimento nas unidades prisionais, comprar equipamentos e contratar uma equipe multidisciplinar.'],
         ['10_jornalismo', '10b_jornalismo_edicao', 'A primeira edição foi entregue em seis de novembro, com o tema: Onde há Defensoria, há justiça e cidadania, em cinco categorias: texto, áudio, vídeo, fotojornalismo e jornalismo universitário.']] },
 'oleno2-ep2-2024': { troca: {
   '05_convenio_condege': 'Em três de abril, a Defensoria de Roraima firmou convênio de cooperação com o Condege, por vinte e quatro meses, com contribuição de cinquenta mil reais por ano. Era o novo modelo de financiamento compartilhado, em que as Defensorias ajudam a manter o conselho.',
   '08_todos_os_cantos': 'No mesmo mês, com o Ministério da Justiça, o Condege lançou o Plano Nacional Defensoria em Todos os Cantos, para levar a Defensoria a quem ainda não tem acesso, especialmente nas localidades sem atendimento e entre as populações mais vulneráveis.',
   '14_rumo_certo': 'Também em outubro, o programa Rumo Certo, com a Prefeitura de Boa Vista, abriu até trinta vagas de aprendizagem para adolescentes, com bolsa de quinhentos reais por mês e investimento inicial previsto de cento e oitenta mil reais.',
   '16_escola': 'E o DPE a Caminho da Escola chegou à segunda edição, com duzentos e cinquenta kits.' },
  nova: [['04_receita_doacoes', '04b_receita_frota', 'Os veículos, um Doblô, uma Saveiro e um caminhão-baú, reforçaram a frota. E as roupas e os calçados seguem para quem está em situação de vulnerabilidade.'],
         ['07_mutirao', '07b_mutirao_servicos', 'Num só lugar, as famílias encontraram assistência jurídica, inscrição no Cadastro Único, orientação do INSS sobre o BPC, a carteira de identificação da pessoa com autismo e atendimento imediato da DPU para quem teve o benefício negado.']] },
 'oleno2-ep3-2025': { troca: { '12_escola': 'E o DPE a Caminho da Escola chegou à terceira edição, com trezentos kits.' },
  nova: [['06_condege_sede', '06b_condege_espaco', 'O espaço foi reformado, mobiliado e estruturado para ser um ponto permanente de representação e apoio às Defensorias na capital federal.'],
         ['07_condege_legado', '07b_condege_articulacao', 'A gestão também aproximou o Condege da Anadep, da Defensoria Pública da União e da Aidef, no cenário nacional e internacional. Foram dois mandatos consecutivos, de dois mil e vinte e três a dois mil e vinte e cinco.']] },
 'oleno2-ep4-2026': { remove: ['12_app', '13_tecnologia'],
  troca: { '17_escola': 'E o DPE a Caminho da Escola chegou à quarta edição, com trezentos e vinte kits para o ano letivo de dois mil e vinte e sete.' },
  nova: [['11_residencia', '12_site', 'A tecnologia também mudou de patamar. O site institucional, que era antigo, foi refeito do zero.'],
         ['12_site', '12b_selo', 'E a transparência foi reconhecida: em dois mil e vinte e quatro e em dois mil e vinte e cinco, a Defensoria recebeu o Selo Diamante de Qualidade em Transparência Pública.'],
         ['12b_selo', '13_cargos', 'Depois, a área de tecnologia ganhou quatorze novos cargos, e a Defensoria passou a desenvolver os seus próprios sistemas.'],
         ['13_cargos', '13b_sistemas', 'O Atlas, para a gestão administrativa; o Polaris, para a gestão de pessoas; o Albatross, para os eventos e mutirões; o Voto Eletrônico, para as eleições internas; o Ai lóv dê-pê-é-fe, com ferramentas de PDF; o DPE Play, com jogos educativos; e o Tucuna, de conscientização em segurança digital.'],
         ['13b_sistemas', '13c_app', 'E o aplicativo oficial: atendimentos, processos e serviços na palma da mão.'],
         ['16_premio', '16b_premio_total', 'Em três edições, foram oitenta e três mil e quinhentos reais em prêmios, e o valor da premiação quase triplicou da primeira para a terceira.']] },
 'oleno2-ep5-itinerante': { troca: { '07_parcerias': 'Tudo isso com parceiros como o Tribunal de Justiça, a Justiça Federal, a Polícia Civil, a Receita Federal, o INSS, a Funai, o Sebrae, o Tribunal Regional do Trabalho, os CRAS e os Correios.' },
  nova: [['02_itinerante_cresce', '02b_itinerante_efetivos', 'Contando só os atendimentos efetivamente realizados, o salto foi ainda maior: de quatro mil seiscentos e seis para quatorze mil setecentos e oitenta e um. Mais que o triplo.'],
         ['05_direito_existir', '05b_existir_servicos', 'O projeto combate o sub-registro civil e a invisibilidade de quem não tem documento. Também corrige registros, altera nome e emite a Carteira de Identidade Nacional.'],
         ['06_previdenciario', '06b_previdenciario_servicos', 'Quem mora longe da capital resolve ali mesmo: salário-maternidade, pensão por morte, benefício por incapacidade, extratos e desbloqueio de benefícios.'],
         ['08_casados', '08b_casados_direitos', 'O casamento civil gratuito formaliza a união, dá segurança jurídica e protege os direitos da família.']] },
 'oleno2-ep6-comparativo': { nova: [['08_beneficios', '08b_leis', 'Nas leis, foram quatro revisões gerais, uma a cada ano, duas leis que reestruturaram cargos e carreiras e uma lei complementar que ampliou o quadro de defensores.']] },
};
const gravar = [];
for (const [p, m] of Object.entries(M)) {
  const arq = R + p + '/falas.txt'; let ls = fs.readFileSync(arq, 'utf8').split('\n');
  const nome = l => l.includes('|') && !l.startsWith('#') ? l.slice(0, l.indexOf('|')).trim() : null;
  if (ls.some(l => (m.nova || []).some(n => nome(l) === n[1]))) { console.log(p, 'já aplicado'); continue; }
  ls = ls.filter(l => !(m.remove || []).includes(nome(l)));
  ls = ls.map(l => { const n = nome(l); if (n && m.troca && m.troca[n]) { gravar.push([p, n]); return n + ' | ' + m.troca[n]; } return l; });
  for (const [dep, n, txt] of m.nova || []) { const i = ls.findIndex(l => nome(l) === dep); if (i < 0) throw new Error(p + ': não achei ' + dep); ls.splice(i + 1, 0, n + ' | ' + txt); gravar.push([p, n]); }
  fs.writeFileSync(arq, ls.join('\n'));
  for (const r of m.remove || []) { const w = R + p + '/audio/linhas/' + r + '.wav'; if (fs.existsSync(w)) fs.unlinkSync(w); }
  // a ordem das cenas vem do nome do arquivo: confere se bate com a do falas.txt
  const ord = ls.map(nome).filter(Boolean); const s = [...ord].sort(); if (ord.join() !== s.join()) throw new Error(p + ': ordem do falas.txt difere da ordem alfabética');
}
fs.writeFileSync(process.argv[2], gravar.map(g => g.join(' ')).join('\n') + '\n'); console.log(gravar.length, 'falas a gravar');

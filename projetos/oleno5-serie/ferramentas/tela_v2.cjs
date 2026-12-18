// Atualiza projetos/oleno2-serie/tela.js para a versão 2: troca as descrições das cenas mudadas e insere as novas.
// uso: node tela_v2.cjs <caminho de tela.js>
const fs = require('fs'), path = require('path');
const arq = path.resolve(process.argv[2]);
const T = require(arq);
const ANTES = [8, 12, 18, 14, 19, 15, 12], DEPOIS = [8, 14, 20, 16, 23, 19, 13];
T.eps.forEach((e, i) => { if (e.length !== ANTES[i]) throw new Error(`ep ${i}: esperava ${ANTES[i]} descrições (v1), achei ${e.length}; já foi aplicado?`); });
const E = T.eps;

// ---- Episódio 0
E[0][4] = 'Foto de entrevista à imprensa. “O objetivo”: “qualidade e eficiência” entra em “melhorar”; depois, seta para baixo com “tempo de espera” e seta para cima com “acesso à assistência jurídica gratuita”.';

// ---- Episódio 1 (índices da v1; as inserções vêm depois, de trás para a frente)
E[1][5] = 'Foto de entrevista à imprensa. “Maio · Atuação nacional · Presidente do Condege” e “Conselho Nacional das Defensoras e Defensores Públicos-Gerais”. Vinte e sete pontos acendem em “reúne”, com a legenda “as Defensorias de todo o país”.';
E[1][8] = '“Projetos sociais · DPE a Caminho da Escola” e a descrição do projeto. Etiqueta “1ª edição · dezembro de 2023” e, em destaque, “200 kits escolares”. Desenho de mochila, lápis e livro que se traça em “kits escolares”.';
E[1][9] = 'Foto de dois premiados com o troféu. “2023 · Comunicação e cidadania · Prêmio de Jornalismo”. “Reportagens sobre” e quatro cartões, cada um na sua palavra: Direitos humanos · Cidadania · Inclusão social · Acesso à Justiça.';
E[1].splice(10, 0, 'Foto dos premiados da primeira edição. “Prêmio de Jornalismo · 1ª edição · 6 de novembro de 2023”. O tema entra entre aspas, palavra por palavra: “Onde há Defensoria, há justiça e cidadania”. Cinco categorias, cada uma na sua palavra: Texto · Áudio · Vídeo · Fotojornalismo · Jornalismo universitário.');
E[1].splice(7, 0, 'Foto de uma reunião do projeto. “Liberdade Conectada · recursos” e “Secretaria Nacional de Políticas Penais · SENAPPEN”. O valor conta até R$ 1.622.000 “para o projeto”. Três linhas, cada uma na sua palavra: Modernizar o atendimento nas unidades prisionais · Equipamentos comprados para o projeto · Equipe multidisciplinar contratada.');

// ---- Episódio 2
E[2][4] = 'Página do convênio, com trechos marcados. “Abril · Condege · Convênio de cooperação”, “Assinado em 03/04/2024” e a etiqueta “Vigência de 24 meses”. “R$ 50 mil por ano” entra em “cinquenta”; em “modelo”, “Novo modelo de financiamento, compartilhado entre as Defensorias do país”.';
E[2][7] = '“Maio · Plano Nacional · Defensoria em Todos os Cantos”, “Ministério da Justiça e Segurança Pública · Condege · Lançado em 20/05/2024”. Vinte e sete pontos acendem em dourado em “levar”; “para levar a Defensoria a quem ainda não tem acesso”. Duas etiquetas: “Localidades sem atendimento” e “Populações mais vulneráveis”.';
E[2][13] = 'Página do termo do programa, com trechos marcados. “Outubro · Prefeitura de Boa Vista · Programa Rumo Certo”. Em destaque: “30 vagas de aprendizagem para adolescentes”, a etiqueta “Bolsa de R$ 500 por mês” e “Investimento inicial previsto: R$ 180 mil”.';
E[2][15] = 'Foto da entrega dos kits escolares. “Projetos sociais · DPE a Caminho da Escola”, a etiqueta “2ª edição” e, em destaque, “250 kits escolares”.';
E[2].splice(7, 0, 'Foto do mutirão com o mascote, em moldura inclinada. “1º Mutirão da Inclusão · Num só lugar”. Cinco linhas numeradas, cada uma na sua palavra: Assistência jurídica · Inscrição no Cadastro Único · Orientação do INSS sobre o BPC · Carteira de identificação da pessoa com autismo · Atendimento imediato da DPU para quem teve o benefício negado.');
E[2].splice(4, 0, '“Receita Cidadã · os veículos · Reforço na frota”. Os três veículos entram rodando sobre uma linha, cada um no seu nome: Fiat Doblò · VW Saveiro · Caminhão-baú. Embaixo: “Roupas e calçados para quem está em situação de vulnerabilidade”.');

// ---- Episódio 3
E[3][11] = '“Projetos sociais · DPE a Caminho da Escola”, a etiqueta “3ª edição” e “300 kits escolares”. Desenho de uma mochila; marcadores 1ª · 2ª · 3ª.';
E[3].splice(7, 0, '“Condege · articulação”. O círculo do Condege ligado, por linhas que se traçam, a três cartões: ANADEP (Associação Nacional das Defensoras e Defensores Públicos) · DPU (Defensoria Pública da União) · AIDEF (Associação Interamericana de Defensorias Públicas). Etiquetas “nacional” e “internacional”. No fim: “2 mandatos consecutivos · 2023 — 2025”.');
E[3].splice(6, 0, '“Sede do Condege · o espaço”. Desenho em linha de um prédio, que se revela de baixo para cima. Três palavras grandes, cada uma na sua hora: Reformado · Mobiliado · Estruturado. Etiqueta “Brasília · capital federal”.');

// ---- Episódio 4 (as duas cenas de tecnologia da v1, índices 11 e 12, dão lugar a cinco)
E[4][15] = '“14 de dezembro · Comunicação · 3º Prêmio de Jornalismo”. Dois cartões: 28 inscrições · R$ 40 mil em premiação. Legenda: “Três edições na gestão: 2023, 2025 e 2026”.';
E[4][16] = '“Projetos sociais · DPE a Caminho da Escola”, a etiqueta “4ª edição · para o ano letivo de 2027” e “320 kits escolares”. Desenho de uma mochila; marcadores 1ª · 2ª · 3ª · 4ª.';
E[4].splice(16, 0, '“Prêmio de Jornalismo · três edições”: o número conta até R$ 83.500 “em prêmios”. Marcadores das três edições (2023 · 2025 · 2026). Duas barras, 1ª edição e 3ª edição, a segunda quase três vezes mais alta; etiqueta “quase 3 vezes o valor”.');
E[4].splice(11, 2,
  'Janela de navegador com a captura real do site novo (defensoria.rr.def.br), que rola de cima a baixo. “Site institucional”, a etiqueta “Refeito do zero” e o endereço “defensoria.rr.def.br”.',
  '“Programa Nacional de Transparência Pública · Transparência reconhecida”. Os dois selos reais entram girando, cada um no seu ano: Selo Diamante 2024 e Selo Diamante 2025. Legenda: “Selo Diamante de Qualidade em Transparência Pública · Sistema Tribunais de Contas”.',
  '“Área de tecnologia”: “+14 novos cargos”, apagado no começo e aceso em “quatorze”. Depois, “Sistemas próprios” e sete quadrados que entram um a um.',
  'Sete cartões, cada um no nome do sistema e com o logo quando existe: Atlas (gestão administrativa) · Polaris (gestão de pessoas) · Albatross (eventos e mutirões) · Voto Eletrônico (eleições internas) · iLoveDPEfe (ferramentas de PDF) · DPE Play (jogos educativos) · Tucuna (conscientização em segurança digital). Legenda: “Feitos pela tecnologia da Defensoria”.',
  'Foto do lançamento do aplicativo, com o público. “Lançado em setembro · Aplicativo oficial”. Etiquetas: Atendimentos · Processos · Serviços. Depois, “na palma da mão”.');

// ---- Episódio 5
E[5][6] = '“Itinerante e projetos sociais · Tudo isso com parceiros”. Dez cartões em duas fileiras, cada um na sua palavra: Tribunal de Justiça · Justiça Federal · Polícia Civil · Receita Federal · INSS · Funai · Sebrae · Tribunal Regional do Trabalho · CRAS · Correios.';
E[5].splice(8, 0, 'Foto da plateia de uma cerimônia, escurecida. “Casamento civil gratuito”. Três linhas grandes, cada uma na sua palavra: Formaliza a união · Dá segurança jurídica · Protege os direitos; e, no fim, “da família”.');
E[5].splice(6, 0, 'Foto de um atendimento do mutirão. “Mutirão Previdenciário · longe da capital · Resolve ali mesmo”. Cinco linhas, cada uma na sua palavra: Salário-maternidade · Pensão por morte · Benefício por incapacidade · Extratos · Desbloqueio de benefícios.');
E[5].splice(5, 0, 'Foto de dentro da carreta, em moldura de polaroide. “Direito de Existir · para quê · Contra o sub-registro civil e a invisibilidade de quem não tem documento”. Três cartões, cada um na sua palavra: Corrige registros · Altera nome · Emite a Carteira de Identidade Nacional.');
E[5].splice(2, 0, '“Defensoria Itinerante · Efetivamente realizados” e “o salto foi ainda maior”. Duas barras horizontais com o valor contando: 2022 · 4.606 e 2026 · 14.781. Em destaque “3,2×” e a etiqueta “mais que o triplo”.');

// ---- Episódio 6
E[6].splice(8, 0, '“Em quatro anos · As leis da gestão”. Três linhas com número grande: 4 revisões gerais, uma a cada ano · 2 leis que reestruturaram cargos e carreiras · 1 lei complementar que ampliou o quadro de defensores. Ao lado, a tabela das revisões: 2023 5,79% · 2024 4,62% · 2025 4,83% · 2026 5,00%.');

T.eps.forEach((e, i) => { if (e.length !== DEPOIS[i]) throw new Error(`ep ${i}: ficou com ${e.length}, esperava ${DEPOIS[i]}`); });
const NOMES = ['Episódio 0 · Abertura', 'Episódio 1 · 2023', 'Episódio 2 · 2024', 'Episódio 3 · 2025', 'Episódio 4 · 2026', 'Episódio 5 · Itinerante e projetos sociais', 'Episódio 6 · 2023 × 2026'];
const s = v => "'" + String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const out = ['// O que aparece na tela em cada fala, na ordem das falas de cada episódio (VERSÃO 2, ampliada).',
  '// Tirado do film.html de cada episódio (o código que desenha o filme) e das fotos usadas.',
  'module.exports = {', '  notas: {'];
for (const k of Object.keys(T.notas)) out.push(`    ${k}: ${s(T.notas[k])},`);
out.push('  },', `  vinheta: ${s(T.vinheta)},`, '  eps: [');
T.eps.forEach((e, i) => { out.push(`    // ${NOMES[i]}`, '    ['); e.forEach(d => out.push('      ' + s(d) + ',')); out.push('    ],'); });
out.push('  ],', '};', '');
fs.writeFileSync(arq, out.join('\n'));
console.log('tela.js v2:', T.eps.map(e => e.length).join(' '));

// Roteiro completo com fala + o que aparece na tela, em .docx e em .md
// uso: node roteiro_tela_docx.js <roteiro_completo.md> <saida.docx> <saida.md>
// Precisa do pacote "docx" (npm install docx numa pasta fora do harness e rodar de lá, ou instalar aqui).
// A coluna "Na tela" vem de tela.js: uma descrição por fala, na ordem das falas de cada episódio.
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType,
  BorderStyle, HeadingLevel, AlignmentType, Footer, PageNumber, VerticalAlign, TableLayoutType, PageOrientation,
} = require('docx');
const TELA = require('./tela.js');

const [, , entrada, saida, saidaMd] = process.argv;
const TOTAL = (fs.readFileSync(entrada, 'utf8').match(/Duração total: (\d+:\d\d)/) || [])[1] || '?';
const eps = [];
for (const l of fs.readFileSync(entrada, 'utf8').split(/\r?\n/)) {
  const h = l.match(/^## (.+?) \((.+?) a (.+?) · (.+?)\)\s*$/);
  if (h) { eps.push({ titulo: h[1], de: h[2], ate: h[3], dur: h[4], falas: [] }); continue; }
  const f = l.match(/^\| (\d+:\d\d) \| (.+) \|\s*$/);
  if (f && eps.length) eps[eps.length - 1].falas.push({ t: f[1], texto: f[2] });
}
if (eps.length !== 7) throw new Error('esperava 7 episódios, achei ' + eps.length);
eps.forEach((e, i) => {
  if (e.falas.length !== TELA.eps[i].length) throw new Error(`ep ${i}: ${e.falas.length} falas e ${TELA.eps[i].length} descrições de tela`);
  e.falas.forEach((f, j) => { f.tela = TELA.eps[i][j]; });
});
const totalFalas = eps.reduce((s, e) => s + e.falas.length, 0);

const FONTE = 'Arial', AZUL = '1F3B5C', CINZA = '5A6472';
const L_TOTAL = 14570, L_TEMPO = 950, L_FALA = 6120, L_TELA = L_TOTAL - L_TEMPO - L_FALA;
const fio = { style: BorderStyle.SINGLE, size: 4, color: 'C9D1DA' };
const semFio = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const bordas = { top: fio, bottom: fio, left: semFio, right: semFio };
const margem = { top: 90, bottom: 90, left: 110, right: 130 };

const p = (texto, o = {}) => new Paragraph({
  spacing: { before: o.antes ?? 0, after: o.depois ?? 120, line: o.linha ?? 290 },
  keepNext: o.keepNext,
  children: [new TextRun({ text: texto, font: FONTE, size: o.tam ?? 22, bold: o.negrito, italics: o.italico, color: o.cor })],
});
const celula = (filhos, largura, o = {}) => new TableCell({
  width: { size: largura, type: WidthType.DXA }, borders: bordas, margins: margem, verticalAlign: VerticalAlign.TOP,
  shading: o.fundo ? { type: ShadingType.CLEAR, color: 'auto', fill: o.fundo } : undefined, children: filhos,
});
const cab = rotulos => new TableRow({
  tableHeader: true,
  children: rotulos.map(([r, l]) => celula([p(r, { tam: 18, negrito: true, cor: CINZA, depois: 0, linha: 260 })], l, { fundo: 'EEF2F6' })),
});
const linha = (t, fala, tela, semFala) => new TableRow({
  cantSplit: true,
  children: [
    celula([p(t, { negrito: true, cor: AZUL, depois: 0 })], L_TEMPO),
    celula([p(fala, { depois: 0, italico: semFala, cor: semFala ? CINZA : undefined })], L_FALA),
    celula([p(tela, { depois: 0, tam: 21, cor: '2B3440' })], L_TELA),
  ],
});

const filhos = [
  new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun('Prestação de contas · Gestão 2023–2026')] }),
  p('Roteiro completo: a fala e o que aparece na tela · versão 2 (ampliada)', { tam: 26, cor: CINZA, depois: 240 }),
  p(`Defensoria Pública do Estado de Roraima. Um filme contínuo em sete partes: a vinheta aparece só na abertura e o logo só no encerramento. Entre uma parte e outra não há corte nem logo: a primeira cena da parte seguinte abre em círculo sobre a última cena da anterior, e a música segue sem recomeçar. Duração total: ${TOTAL}. São ${totalFalas} falas, na voz Samuel (ElevenLabs).`),
  p('Cada linha é uma fala: o tempo em que ela começa no filme montado, o texto falado e o que está na tela enquanto ela é dita. Os elementos entram na palavra correspondente da fala; a ordem em que aparecem na descrição é a ordem em que entram.'),
  p('Na fala, os números estão por extenso porque é assim que a voz lê. Na coluna da tela, estão como aparecem escritos no vídeo.', { depois: 200 }),
];

const LA = 8770, LB = 3400, LC = L_TOTAL - LA - LB;
filhos.push(new Table({
  width: { size: L_TOTAL, type: WidthType.DXA }, columnWidths: [LA, LB, LC], layout: TableLayoutType.FIXED,
  rows: [cab([['Episódio', LA], ['No filme', LB], ['Duração', LC]]),
    ...eps.map(e => new TableRow({ children: [
      celula([p(e.titulo, { depois: 0 })], LA), celula([p(`${e.de} a ${e.ate}`, { depois: 0 })], LB), celula([p(e.dur, { depois: 0 })], LC),
    ] }))],
}));

eps.forEach((ep, i) => {
  filhos.push(new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true, children: [new TextRun(ep.titulo)] }));
  filhos.push(p(`${ep.de} a ${ep.ate} no filme · duração ${ep.dur} · ${ep.falas.length} falas`, { tam: 19, cor: CINZA, depois: TELA.notas[i] ? 60 : 140, keepNext: true }));
  if (TELA.notas[i]) filhos.push(p(TELA.notas[i], { tam: 19, italico: true, cor: CINZA, depois: 140, keepNext: true }));
  const linhas = ep.falas.map(f => linha(f.t, f.texto, f.tela));
  if (i === 0) linhas.unshift(linha('0:00', '(sem fala)', TELA.vinheta, true));
  filhos.push(new Table({
    width: { size: L_TOTAL, type: WidthType.DXA }, columnWidths: [L_TEMPO, L_FALA, L_TELA], layout: TableLayoutType.FIXED,
    rows: [cab([['Tempo', L_TEMPO], ['Fala', L_FALA], ['Na tela', L_TELA]]), ...linhas],
  }));
});

const doc = new Document({
  creator: 'DPE-RR',
  title: 'Roteiro completo (fala e tela) — Prestação de contas · Gestão 2023–2026',
  styles: { default: {
    document: { run: { font: FONTE, size: 22 } },
    title: { run: { font: FONTE, size: 44, bold: true, color: AZUL }, paragraph: { spacing: { before: 0, after: 80 }, keepNext: true } },
    heading1: { run: { font: FONTE, size: 30, bold: true, color: AZUL }, paragraph: { spacing: { before: 0, after: 60 }, keepNext: true } },
  } },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838, orientation: PageOrientation.LANDSCAPE }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [
      new TextRun({ text: 'Prestação de contas · Gestão 2023–2026 · roteiro: fala e tela · ', font: FONTE, size: 16, color: CINZA }),
      new TextRun({ children: [PageNumber.CURRENT], font: FONTE, size: 16, color: CINZA }),
    ] })] }) },
    children: filhos,
  }],
});

// versão em markdown para ficar no harness
const md = ['# Roteiro completo (fala e tela) — Prestação de contas · Gestão 2023–2026', '',
  `Filme contínuo em sete partes (vinheta só na abertura, logo só no encerramento). Duração total: ${TOTAL}. Voz: Samuel (ElevenLabs).`,
  'Cada linha é uma fala: quando começa no filme montado, o texto falado e o que está na tela enquanto ela é dita.',
  'A coluna "Na tela" foi tirada do `film.html` de cada episódio; se uma cena mudar, atualize `tela.js` e gere de novo.', ''];
eps.forEach((ep, i) => {
  md.push(`## ${ep.titulo} (${ep.de} a ${ep.ate} · ${ep.dur})`, '');
  if (TELA.notas[i]) md.push(TELA.notas[i], '');
  md.push('| Tempo | Fala | Na tela |', '|---|---|---|');
  if (i === 0) md.push(`| 0:00 | (sem fala) | ${TELA.vinheta} |`);
  ep.falas.forEach(f => md.push(`| ${f.t} | ${f.texto} | ${f.tela.replace(/\|/g, '/')} |`));
  md.push('');
});
fs.writeFileSync(saidaMd, md.join('\n'), 'utf8');

Packer.toBuffer(doc).then(b => { fs.writeFileSync(saida, b); console.log('ok', saida, b.length, 'bytes;', totalFalas, 'falas'); });

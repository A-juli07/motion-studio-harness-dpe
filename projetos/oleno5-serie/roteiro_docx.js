// Gera o roteiro completo em .docx a partir do roteiro_completo.md
// uso: node roteiro_docx.js <entrada.md> <saida.docx>
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType,
  BorderStyle, HeadingLevel, AlignmentType, Footer, PageNumber, VerticalAlign, TableLayoutType,
} = require('docx');

const [, , entrada, saida] = process.argv;
const linhas = fs.readFileSync(entrada, 'utf8').split(/\r?\n/);

const TOTAL = (fs.readFileSync(entrada, 'utf8').match(/Duração total: (\d+:\d\d)/) || [])[1] || '?';
const eps = [];
for (const l of linhas) {
  const h = l.match(/^## (.+?) \((.+?) a (.+?) · (.+?)\)\s*$/);
  if (h) { eps.push({ titulo: h[1], de: h[2], ate: h[3], dur: h[4], falas: [] }); continue; }
  const f = l.match(/^\| (\d+:\d\d) \| (.+) \|\s*$/);
  if (f && eps.length) eps[eps.length - 1].falas.push({ t: f[1], texto: f[2] });
}
const totalFalas = eps.reduce((s, e) => s + e.falas.length, 0);
if (eps.length !== 7) throw new Error('esperava 7 episódios, achei ' + eps.length);

const FONTE = 'Arial';
const AZUL = '1F3B5C';
const CINZA = '5A6472';
const L_TOTAL = 9026, L_TEMPO = 1050, L_FALA = L_TOTAL - L_TEMPO;
const fio = { style: BorderStyle.SINGLE, size: 4, color: 'C9D1DA' };
const semFio = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const bordas = { top: fio, bottom: fio, left: semFio, right: semFio };
const margem = { top: 90, bottom: 90, left: 110, right: 110 };

const p = (texto, o = {}) => new Paragraph({
  spacing: { before: o.antes ?? 0, after: o.depois ?? 120, line: o.linha ?? 300 },
  alignment: o.alinhar,
  keepNext: o.keepNext,
  children: [new TextRun({ text: texto, font: FONTE, size: o.tam ?? 22, bold: o.negrito, italics: o.italico, color: o.cor })],
});

const celula = (filhos, largura, o = {}) => new TableCell({
  width: { size: largura, type: WidthType.DXA },
  borders: bordas,
  margins: margem,
  verticalAlign: VerticalAlign.TOP,
  shading: o.fundo ? { type: ShadingType.CLEAR, color: 'auto', fill: o.fundo } : undefined,
  children: filhos,
});

function tabela(ep) {
  const cab = new TableRow({
    tableHeader: true,
    children: [
      celula([p('Tempo', { tam: 18, negrito: true, cor: CINZA, depois: 0, linha: 260 })], L_TEMPO, { fundo: 'EEF2F6' }),
      celula([p('Fala', { tam: 18, negrito: true, cor: CINZA, depois: 0, linha: 260 })], L_FALA, { fundo: 'EEF2F6' }),
    ],
  });
  const corpo = ep.falas.map(f => new TableRow({
    cantSplit: true,
    children: [
      celula([p(f.t, { negrito: true, cor: AZUL, depois: 0 })], L_TEMPO),
      celula([p(f.texto, { depois: 0 })], L_FALA),
    ],
  }));
  return new Table({
    width: { size: L_TOTAL, type: WidthType.DXA },
    columnWidths: [L_TEMPO, L_FALA],
    layout: TableLayoutType.FIXED,
    rows: [cab, ...corpo],
  });
}

const filhos = [
  new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun('Prestação de contas · Gestão 2023–2026')] }),
  p('Roteiro completo das falas do filme · versão 4 (fotos e vídeos novos de 17/12)', { tam: 26, cor: CINZA, depois: 240 }),
  p(`Defensoria Pública do Estado de Roraima. Um filme contínuo em sete partes: a vinheta aparece só na abertura e o logo só no encerramento. Entre uma parte e outra não há corte nem logo: a primeira cena da parte seguinte abre em círculo sobre a última cena da anterior, e a música segue sem recomeçar. Duração total: ${TOTAL}. São ${totalFalas} falas, na voz Lucas (ElevenLabs).`),
  p('Os tempos são os do filme montado, medidos na voz gravada. Os números aparecem por extenso porque é assim que a voz lê.', { depois: 200 }),
];

// sumário dos episódios
const L_A = 5426, L_B = 2200, L_C = L_TOTAL - L_A - L_B;
filhos.push(new Table({
  width: { size: L_TOTAL, type: WidthType.DXA },
  columnWidths: [L_A, L_B, L_C],
  layout: TableLayoutType.FIXED,
  rows: [
    new TableRow({ tableHeader: true, children: [
      celula([p('Episódio', { tam: 18, negrito: true, cor: CINZA, depois: 0, linha: 260 })], L_A, { fundo: 'EEF2F6' }),
      celula([p('No filme', { tam: 18, negrito: true, cor: CINZA, depois: 0, linha: 260 })], L_B, { fundo: 'EEF2F6' }),
      celula([p('Duração', { tam: 18, negrito: true, cor: CINZA, depois: 0, linha: 260 })], L_C, { fundo: 'EEF2F6' }),
    ] }),
    ...eps.map(e => new TableRow({ children: [
      celula([p(e.titulo, { depois: 0 })], L_A),
      celula([p(`${e.de} a ${e.ate}`, { depois: 0 })], L_B),
      celula([p(e.dur, { depois: 0 })], L_C),
    ] })),
  ],
}));

eps.forEach((ep, i) => {
  filhos.push(new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: i === 0, children: [new TextRun(ep.titulo)] }));
  filhos.push(p(`${ep.de} a ${ep.ate} no filme · duração ${ep.dur} · ${ep.falas.length} falas`, { tam: 19, cor: CINZA, depois: 140, keepNext: true }));
  filhos.push(tabela(ep));
});

const doc = new Document({
  creator: 'DPE-RR',
  title: 'Roteiro completo — Prestação de contas · Gestão 2023–2026',
  styles: {
    default: {
      document: { run: { font: FONTE, size: 22 } },
      title: { run: { font: FONTE, size: 44, bold: true, color: AZUL }, paragraph: { spacing: { before: 0, after: 80 }, keepNext: true } },
      heading1: { run: { font: FONTE, size: 30, bold: true, color: AZUL }, paragraph: { spacing: { before: 440, after: 60 }, keepNext: true } },
    },
  },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
    footers: { default: new Footer({ children: [new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [
        new TextRun({ text: 'Prestação de contas · Gestão 2023–2026 · roteiro das falas · ', font: FONTE, size: 16, color: CINZA }),
        new TextRun({ children: [PageNumber.CURRENT], font: FONTE, size: 16, color: CINZA }),
      ],
    })] }) },
    children: filhos,
  }],
});

Packer.toBuffer(doc).then(b => { fs.writeFileSync(saida, b); console.log('ok', saida, b.length, 'bytes;', eps.length, 'episódios;', totalFalas, 'falas'); });

// Gera o documento de pendências da versão 3 (o que falta confirmar, explicar e enviar).
// uso: node pendencias_docx.js <saida.docx>
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType,
  BorderStyle, HeadingLevel, AlignmentType, Footer, PageNumber, VerticalAlign, TableLayoutType,
  LevelFormat,
} = require('docx');

const [, , saida] = process.argv;
if (!saida) throw new Error('uso: node pendencias_docx.js <saida.docx>');

const { SECOES, FEITO } = require('./pendencias_itens.js');

const FONTE = 'Arial';
const AZUL = '1F3B5C';
const CINZA = '5A6472';
const L_TOTAL = 9026, L_N = 640, L_A = 2350, L_B = L_TOTAL - L_N - L_A;
const fio = { style: BorderStyle.SINGLE, size: 4, color: 'C9D1DA' };
const semFio = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const bordas = { top: fio, bottom: fio, left: semFio, right: semFio };
const margem = { top: 90, bottom: 90, left: 110, right: 110 };

const p = (texto, o = {}) => new Paragraph({
  spacing: { before: o.antes ?? 0, after: o.depois ?? 120, line: o.linha ?? 300 },
  alignment: o.alinhar,
  keepNext: o.keepNext,
  indent: o.recuo ? { left: o.recuo } : undefined,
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

let n = 0;
function tabela(sec) {
  const cab = t => p(t, { tam: 18, negrito: true, cor: CINZA, depois: 0, linha: 260 });
  const linhas = sec.itens.map(([assunto, ...pars]) => {
    n += 1;
    const corpo = pars.map((t, i) => {
      const ultimo = i === pars.length - 1;
      return t.startsWith('» ')
        ? p(t.slice(2), { italico: true, cor: AZUL, depois: ultimo ? 0 : 80, recuo: 200 })
        : p(t, { depois: ultimo ? 0 : 80 });
    });
    return new TableRow({
      cantSplit: true,
      children: [
        celula([p(String(n), { negrito: true, cor: AZUL, depois: 0 })], L_N),
        celula([p(assunto, { negrito: true, depois: 0 })], L_A),
        celula(corpo, L_B),
      ],
    });
  });
  return new Table({
    width: { size: L_TOTAL, type: WidthType.DXA },
    columnWidths: [L_N, L_A, L_B],
    layout: TableLayoutType.FIXED,
    rows: [
      new TableRow({ tableHeader: true, children: [
        celula([cab('Nº')], L_N, { fundo: 'EEF2F6' }),
        celula([cab('Assunto')], L_A, { fundo: 'EEF2F6' }),
        celula([cab('O que precisamos')], L_B, { fundo: 'EEF2F6' }),
      ] }),
      ...linhas,
    ],
  });
}

const conta = SECOES.map(s => s.itens.length);
const total = conta.reduce((a, b) => a + b, 0);

const filhos = [
  new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun('Vídeo Prestação de contas · Gestão 2023–2026')] }),
  p('O que falta confirmar, explicar e enviar para fechar os ajustes da revisão', { tam: 26, cor: CINZA, depois: 60 }),
  p('Para: Jainny · 17 de dezembro de 2026', { tam: 20, cor: CINZA, depois: 260 }),
  p(`Jainny, aplicamos da lista de ajustes tudo o que dava para fazer com o material que já temos (a relação está no fim). O restante depende de você: são ${total} itens, numerados para facilitar a resposta. Basta responder pelo número.`),
  p(`São ${conta[0]} pedidos que não entendemos, ${conta[1]} confirmações, ${conta[2]} fotos ou vídeos e ${conta[3]} informações que faltam. Enquanto um item não chega, a parte do vídeo que depende dele fica como está.`, { depois: 80 }),
];

for (const sec of SECOES) {
  filhos.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(sec.titulo)] }));
  filhos.push(p(sec.intro, { cor: CINZA, depois: 140, keepNext: true }));
  filhos.push(tabela(sec));
}

filhos.push(p('Os acréscimos das partes C e D aumentam o filme, que hoje tem 17 minutos e 11 segundos. Se houver limite de duração, diga o que é prioridade.', { antes: 240 }));

filhos.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun('Já feito na nova versão')] }));
filhos.push(p('Estes pedidos da lista já estão atendidos e não dependem de mais nada.', { cor: CINZA, depois: 120, keepNext: true }));
for (const t of FEITO) {
  filhos.push(new Paragraph({
    numbering: { reference: 'marcas', level: 0 },
    spacing: { after: 70, line: 300 },
    children: [new TextRun({ text: t, font: FONTE, size: 22 })],
  }));
}

const doc = new Document({
  creator: 'DPE-RR',
  title: 'Pendências do vídeo Prestação de contas · Gestão 2023–2026',
  numbering: { config: [{ reference: 'marcas', levels: [{
    level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
    style: { paragraph: { indent: { left: 500, hanging: 260 } } },
  }] }] },
  styles: {
    default: {
      document: { run: { font: FONTE, size: 22 } },
      title: { run: { font: FONTE, size: 40, bold: true, color: AZUL }, paragraph: { spacing: { before: 0, after: 80 }, keepNext: true } },
      heading1: { run: { font: FONTE, size: 28, bold: true, color: AZUL }, paragraph: { spacing: { before: 400, after: 60 }, keepNext: true } },
    },
  },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 } } },
    footers: { default: new Footer({ children: [new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [
        new TextRun({ text: 'Prestação de contas · Gestão 2023–2026 · pendências do vídeo · ', font: FONTE, size: 16, color: CINZA }),
        new TextRun({ children: [PageNumber.CURRENT], font: FONTE, size: 16, color: CINZA }),
      ],
    })] }) },
    children: filhos,
  }],
});

Packer.toBuffer(doc).then(b => { fs.writeFileSync(saida, b); console.log('ok', saida, b.length, 'bytes;', total, 'itens', conta.join('+')); });

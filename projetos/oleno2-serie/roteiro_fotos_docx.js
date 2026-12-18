// Roteiro com a fala de um lado e a FOTO da tela do outro (um quadro do vídeo pronto por fala), em .docx.
// uso: node projetos/oleno2-serie/roteiro_fotos_docx.js <video.mp4> <saida.docx>
// Precisa do pacote "docx" (NODE_PATH apontando para um node_modules que o tenha) e de ffmpeg/ffprobe no PATH.
// O quadro de cada fala é tirado logo depois que a fala termina, quando tudo o que entra na cena já entrou.
// Os tempos vêm de out/filme/filme.json (rode antes: node projetos/oleno2-serie/filme.mjs plano) e do tempo.json de cada parte.
const fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType, ShadingType,
  BorderStyle, HeadingLevel, AlignmentType, Footer, PageNumber, VerticalAlign, TableLayoutType, PageOrientation,
} = require('docx');

const [, , video, saida] = process.argv;
if (!video || !saida) { console.error('uso: node roteiro_fotos_docx.js <video.mp4> <saida.docx>'); process.exit(1); }
const AQUI = __dirname, PROJ = path.resolve(AQUI, '..');
const FILME = JSON.parse(fs.readFileSync(path.join(AQUI, 'out', 'filme', 'filme.json')));
const QUADROS = path.join(AQUI, 'out', 'roteiro_fotos'); fs.mkdirSync(QUADROS, { recursive: true });
const TIT = { 'oleno2-ep0-abertura': 'Episódio 0 · Abertura', 'oleno2-ep1-2023': 'Episódio 1 · 2023', 'oleno2-ep2-2024': 'Episódio 2 · 2024', 'oleno2-ep3-2025': 'Episódio 3 · 2025',
  'oleno2-ep4-2026': 'Episódio 4 · 2026', 'oleno2-ep5-itinerante': 'Episódio 5 · Itinerante e projetos sociais', 'oleno2-ep6-comparativo': 'Episódio 6 · 2023 × 2026' };
const mmss = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
const PX_L = 800, PX_A = 450;                        // quadro guardado no arquivo
const quadro = (t, nome) => { const f = path.join(QUADROS, nome + '.jpg');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', t.toFixed(3), '-i', video, '-frames:v', '1', '-vf', `scale=${PX_L}:${PX_A}`, '-q:v', '5', f]); return fs.readFileSync(f); };

const eps = [];
for (const p of FILME.partes) {
  const d = path.join(PROJ, p.nome), T = JSON.parse(fs.readFileSync(path.join(d, 'tempo.json'))), dur = p.corte - p.ini;
  const ep = { titulo: TIT[p.nome], de: mmss(p.inicio), ate: mmss(p.inicio + dur), dur: mmss(dur), falas: [] };
  const linhas = fs.readFileSync(path.join(d, 'falas.txt'), 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#') && l.includes('|'));
  linhas.forEach((l, i) => {
    const k = l.slice(0, l.indexOf('|')).trim(), txt = l.slice(l.indexOf('|') + 1).trim().replace('Ai lóv dê-pê-é-fe', 'iLoveDPEfe').replace('Doblô', 'Doblò');
    if (!(k in T.falas)) throw new Error(`${p.nome}: fala sem tempo: ${k}`);
    const durFala = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(d, 'audio', 'linhas', k + '.wav')]).toString().trim();
    const prox = i + 1 < linhas.length ? T.falas[linhas[i + 1].slice(0, linhas[i + 1].indexOf('|')).trim()] : p.corte;
    const tq = Math.max(T.falas[k] + .5, Math.min(T.falas[k] + durFala + .25, prox - .35));     // no tempo da parte
    const noFilme = t => p.inicio + t - p.ini;
    ep.falas.push({ t: mmss(noFilme(T.falas[k])), texto: txt, img: quadro(Math.min(noFilme(tq), FILME.total - .1), `${p.k}_${String(i + 1).padStart(2, '0')}_${k}`) });
  });
  eps.push(ep);
}
const vinheta = quadro(2.6, '0_00_vinheta');
const totalFalas = eps.reduce((s, e) => s + e.falas.length, 0), TOTAL = mmss(FILME.total);

const FONTE = 'Arial', AZUL = '1F3B5C', CINZA = '5A6472';
const L_TOTAL = 14570, L_TEMPO = 900, L_FOTO = 5500, L_FALA = L_TOTAL - L_TEMPO - L_FOTO;
const IMG_L = 340, IMG_A = Math.round(IMG_L * 9 / 16);   // tamanho na página (px a 96 dpi: ~3,5 pol de largura)
const fio = { style: BorderStyle.SINGLE, size: 4, color: 'C9D1DA' }, semFio = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const bordas = { top: fio, bottom: fio, left: semFio, right: semFio }, margem = { top: 100, bottom: 100, left: 110, right: 130 };
const p = (texto, o = {}) => new Paragraph({ spacing: { before: o.antes ?? 0, after: o.depois ?? 120, line: o.linha ?? 300 }, keepNext: o.keepNext,
  children: [new TextRun({ text: texto, font: FONTE, size: o.tam ?? 22, bold: o.negrito, italics: o.italico, color: o.cor })] });
const celula = (filhos, largura, o = {}) => new TableCell({ width: { size: largura, type: WidthType.DXA }, borders: bordas, margins: margem, verticalAlign: o.meio ? VerticalAlign.CENTER : VerticalAlign.TOP,
  shading: o.fundo ? { type: ShadingType.CLEAR, color: 'auto', fill: o.fundo } : undefined, children: filhos });
const cab = rotulos => new TableRow({ tableHeader: true, children: rotulos.map(([r, l]) => celula([p(r, { tam: 18, negrito: true, cor: CINZA, depois: 0, linha: 260 })], l, { fundo: 'EEF2F6' })) });
const foto = (buf, alt) => new Paragraph({ spacing: { before: 0, after: 0 }, alignment: AlignmentType.RIGHT,
  children: [new ImageRun({ type: 'jpg', data: buf, transformation: { width: IMG_L, height: IMG_A }, altText: { title: 'Tela', description: alt, name: 'tela' } })] });
const linha = (t, fala, img, semFala) => new TableRow({ cantSplit: true, children: [
  celula([p(t, { negrito: true, cor: AZUL, depois: 0 })], L_TEMPO),
  celula([p(fala, { depois: 0, tam: 24, linha: 330, italico: semFala, cor: semFala ? CINZA : undefined })], L_FALA),
  celula([foto(img, 'Quadro do vídeo durante a fala: ' + fala.slice(0, 120))], L_FOTO),
] });

const filhos = [
  new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun('Prestação de contas · Gestão 2023–2026')] }),
  p('Roteiro ilustrado: a fala e a foto da tela · versão 2 (ampliada)', { tam: 26, cor: CINZA, depois: 240 }),
  p(`Defensoria Pública do Estado de Roraima. Filme contínuo em sete partes, com ${TOTAL} de duração e ${totalFalas} falas, na voz Samuel (ElevenLabs).`),
  p('Cada linha é uma fala: o tempo em que ela começa no filme, o texto falado e, ao lado, a foto da tela tirada do vídeo pronto no fim da fala, quando tudo o que entra na cena já entrou. Durante a fala, os elementos vão aparecendo na palavra correspondente.'),
  p('Na fala, os números estão por extenso porque é assim que a voz lê. Na tela, estão como aparecem escritos no vídeo.', { depois: 200 }),
];
const LA = 8770, LB = 3400, LC = L_TOTAL - LA - LB;
filhos.push(new Table({ width: { size: L_TOTAL, type: WidthType.DXA }, columnWidths: [LA, LB, LC], layout: TableLayoutType.FIXED,
  rows: [cab([['Episódio', LA], ['No filme', LB], ['Duração', LC]]),
    ...eps.map(e => new TableRow({ children: [celula([p(e.titulo, { depois: 0 })], LA), celula([p(`${e.de} a ${e.ate}`, { depois: 0 })], LB), celula([p(e.dur, { depois: 0 })], LC)] }))] }));
eps.forEach((ep, i) => {
  filhos.push(new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true, children: [new TextRun(ep.titulo)] }));
  filhos.push(p(`${ep.de} a ${ep.ate} no filme · duração ${ep.dur} · ${ep.falas.length} falas`, { tam: 19, cor: CINZA, depois: 140, keepNext: true }));
  const linhas = ep.falas.map(f => linha(f.t, f.texto, f.img));
  if (i === 0) linhas.unshift(linha('0:00', '(sem fala: vinheta de abertura)', vinheta, true));
  filhos.push(new Table({ width: { size: L_TOTAL, type: WidthType.DXA }, columnWidths: [L_TEMPO, L_FALA, L_FOTO], layout: TableLayoutType.FIXED,
    rows: [cab([['Tempo', L_TEMPO], ['Fala', L_FALA], ['Na tela', L_FOTO]]), ...linhas] }));
});

const doc = new Document({
  creator: 'DPE-RR', title: 'Roteiro ilustrado (fala e foto da tela) — Prestação de contas · Gestão 2023–2026',
  styles: { default: {
    document: { run: { font: FONTE, size: 22 } },
    title: { run: { font: FONTE, size: 44, bold: true, color: AZUL }, paragraph: { spacing: { before: 0, after: 80 }, keepNext: true } },
    heading1: { run: { font: FONTE, size: 30, bold: true, color: AZUL }, paragraph: { spacing: { before: 0, after: 60 }, keepNext: true } },
  } },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838, orientation: PageOrientation.LANDSCAPE }, margin: { top: 1000, bottom: 900, left: 1134, right: 1134 } } },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [
      new TextRun({ text: 'Prestação de contas · Gestão 2023–2026 · roteiro ilustrado · ', font: FONTE, size: 16, color: CINZA }),
      new TextRun({ children: [PageNumber.CURRENT], font: FONTE, size: 16, color: CINZA }),
    ] })] }) },
    children: filhos,
  }],
});
Packer.toBuffer(doc).then(b => { fs.writeFileSync(saida, b); console.log('ok', saida, (b.length / 1e6).toFixed(1), 'MB;', totalFalas, 'falas;', totalFalas + 1, 'fotos'); });

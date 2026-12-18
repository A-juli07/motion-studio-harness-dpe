// Monta uma folha de contato (grade de quadros) para OLHAR antes de mostrar qualquer coisa.
//   node motor/checar/folha.mjs <projeto> batidas            -> um quadro por batida (beats.json): out/folha_batidas_N.jpg
//   node motor/checar/folha.mjs <projeto> t 12.6 30 41.2     -> instantes escolhidos: out/folha.jpg
// Opções por variável: COLS (padrão 6), LADO (px de cada quadro, padrão 360), POR_FOLHA (padrão 36).
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const [proj, modo, ...ts] = process.argv.slice(2);
const DIR = path.resolve(proj);
const COLS = +process.env.COLS || 6, LADO = +process.env.LADO || 360, POR = +process.env.POR_FOLHA || 36;
const render = args => { const r = spawnSync('node', [path.join(RAIZ, 'motor', 'render.mjs'), DIR, ...args], { stdio: 'inherit' }); if (r.status) process.exit(r.status); };

let pasta, arquivos, nome;
if (modo === 'batidas') { render(['sheet']); pasta = path.join(DIR, 'out', 'sheet'); arquivos = fs.readdirSync(pasta).filter(f => f.endsWith('.jpg')).sort(); nome = 'folha_batidas'; }
else { render(['at', ...ts]); pasta = path.join(DIR, 'out', 'at'); arquivos = ts.map(t => (+t).toFixed(2).padStart(6, '0') + '.jpg'); nome = 'folha'; }

const saidas = [];
for (let i = 0; i < arquivos.length; i += POR) {
  const lote = arquivos.slice(i, i + POR), lin = Math.ceil(lote.length / COLS);
  const dest = path.join(DIR, 'out', arquivos.length > POR ? `${nome}_${i / POR + 1}.jpg` : `${nome}.jpg`);
  const ins = lote.flatMap(f => ['-i', path.join(pasta, f)]);
  // completa a última linha com quadros pretos para o tile fechar
  const falta = lin * COLS - lote.length;
  const fil = lote.map((_, k) => `[${k}]scale=${LADO}:-2[v${k}]`).join(';') + ';' +
    (falta ? `color=black:s=${LADO}x${LADO}:d=1,trim=end_frame=1,split=${falta}${[...Array(falta)].map((_, k) => `[p${k}]`).join('')};` : '') +
    lote.map((_, k) => `[v${k}]`).join('') + [...Array(falta)].map((_, k) => `[p${k}]`).join('') + `concat=n=${lote.length + falta}:v=1,tile=${COLS}x${lin}:padding=6`;
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...ins, '-filter_complex', fil, '-frames:v', '1', dest], { stdio: 'inherit' });
  if (r.status) process.exit(r.status);
  saidas.push(path.relative(process.cwd(), dest));
  console.log(path.relative(process.cwd(), dest), '<-', lote.map(f => f.replace('.jpg', '').replace(/^0+(?=\d)/, '')).join(' '));
}

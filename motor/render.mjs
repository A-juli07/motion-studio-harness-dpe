// Renderiza o filme de um projeto (film.html com window.seek(t)) quadro a quadro no Chromium headless.
//
//   node motor/render.mjs <projeto> sheet          -> um quadro por batida (beats.json) em out/sheet/*.jpg
//   node motor/render.mjs <projeto> at 12.6 30     -> quadros avulsos em out/at/*.jpg
//   node motor/render.mjs <projeto> full           -> vídeo sem áudio em out/video.mp4 (intermediário, CRF 8)
//   node motor/render.mjs <projeto> final          -> full + out/mix.wav -> entregas/<nome>.mp4 (H.264 yuv420p CRF 16, AAC)
//
// Variáveis opcionais (usadas por projetos/oleno-serie/filme.mjs para emendar episódios num filme só):
//   RENDER_OUT=<pasta>          grava em <pasta> em vez de <projeto>/out
//   RENDER_DE=<s> RENDER_ATE=<s> renderiza só esse trecho (full)
//   MODO_FILME=<json>           vira window.MODO_FILME antes de a página carregar
//
// O projeto tem um video.json: {"nome", "largura", "altura", "fps", "film"}.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import os from 'node:os';
import { abrirNavegador } from './navegador.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [projArg, modoArg, ...resto] = process.argv.slice(2);
if (!projArg) { console.error('uso: node motor/render.mjs <projeto> [sheet|at|full|final] [tempos...]'); process.exit(1); }
const DIR = path.resolve(projArg);
const CFG = { largura: 1080, altura: 1080, fps: 30, film: 'film.html', nome: path.basename(DIR), ...JSON.parse(fs.readFileSync(path.join(DIR, 'video.json'))) };
const FPS = CFG.fps, OUT = process.env.RENDER_OUT ? path.resolve(process.env.RENDER_OUT) : path.join(DIR, 'out');
const MODO_FILME = process.env.MODO_FILME ? JSON.parse(process.env.MODO_FILME) : null;
const run = (cmd, args) => new Promise((ok, falha) => spawn(cmd, args, { stdio: 'inherit' }).on('close', c => c ? falha(new Error(cmd + ' saiu com ' + c)) : ok()));

async function abrir() {
  const browser = await abrirNavegador(['--force-color-profile=srgb', '--font-render-hinting=none', '--disable-lcd-text']);
  const page = await browser.newPage({ viewport: { width: CFG.largura, height: CFG.altura }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('PAGE ERROR', e.message));
  if (MODO_FILME) await page.addInitScript(v => { window.MODO_FILME = v; }, MODO_FILME);
  await page.goto('file://' + path.join(DIR, CFG.film));
  await page.evaluate(() => window.ready);
  return { browser, page };
}
const shot = async (page, t, opts = {}) => { await page.evaluate(t => window.seek(t), t); return page.screenshot({ type: 'jpeg', quality: 92, ...opts }); };

async function quadros(modo) {
  const { browser, page } = await abrir();
  const times = modo === 'sheet' ? JSON.parse(fs.readFileSync(path.join(DIR, 'beats.json'))).beats : resto.map(Number);
  const od = path.join(OUT, modo); fs.mkdirSync(od, { recursive: true });
  for (const t of times) fs.writeFileSync(path.join(od, `${t.toFixed(2).padStart(6, '0')}.jpg`), await shot(page, t + 0.001));
  await browser.close(); console.log('ok', times.length);
}

async function video() {
  const DUR = await (async () => { const { browser, page } = await abrir(); const d = await page.evaluate(() => window.DURATION); await browser.close(); return d; })();
  // WORKERS=2 em máquina com pouca memória (cada worker é um Chromium em resolução cheia; 6 derrubam um WSL de 7 GB)
  const F0 = Math.round((+process.env.RENDER_DE || 0) * FPS), F1 = Math.round((process.env.RENDER_ATE ? +process.env.RENDER_ATE : DUR) * FPS);
  const N = F1 - F0, W = +process.env.WORKERS || Math.max(2, Math.min(6, os.cpus().length - 1));
  const per = Math.ceil(N / W);
  console.log(`frames ${N}, workers ${W}`);
  await Promise.all([...Array(W)].map(async (_, w) => {
    const a = F0 + w * per, b = Math.min(F1, a + per); if (a >= b) return;
    const { browser, page } = await abrir();
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '8', '-pix_fmt', 'yuv420p', path.join(OUT, `seg${w}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let f = a; f < b; f++) {
      const buf = await shot(page, f / FPS, { quality: 97 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (w === 0 && f % 60 === 0) console.log(`  ${(100 * (f - a) / (b - a)).toFixed(0)}%`);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); await browser.close();
  }));
  fs.writeFileSync(path.join(OUT, 'segs.txt'), [...Array(W)].map((_, w) => w).filter(w => F0 + w * per < F1).map(w => `file 'seg${w}.mp4'`).join('\n'));
  await run('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(OUT, 'segs.txt'), '-c', 'copy', path.join(OUT, 'video.mp4')]);
  console.log('video ok');
}

async function final() {
  const mix = path.join(OUT, 'mix.wav');
  if (!fs.existsSync(mix)) throw new Error('falta out/mix.wav: rode a trilha do projeto antes (node <projeto>/trilha.mjs)');
  await video();
  fs.mkdirSync(path.join(RAIZ, 'entregas'), { recursive: true });
  const dest = path.join(RAIZ, 'entregas', CFG.nome + '.mp4');
  await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(OUT, 'video.mp4'), '-i', mix, '-map', '0:v', '-map', '1:a',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
    '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '320k', '-shortest', dest]);
  console.log('entrega:', path.relative(RAIZ, dest));
}

fs.mkdirSync(OUT, { recursive: true });
const modo = modoArg || 'full';
if (modo === 'sheet' || modo === 'at') await quadros(modo);
else if (modo === 'final') await final();
else await video();

// Filme inteiro da série num vídeo só, contínuo: sem cartão de logo e sem vinheta entre as partes.
//
//   node projetos/oleno5-serie/filme.mjs plano     -> mostra os cortes e grava out/filme/filme.json
//   node projetos/oleno5-serie/filme.mjs quadros   -> uma folha por emenda em out/filme/emendas/ (OLHE antes do render)
//   node projetos/oleno5-serie/filme.mjs som       -> só o áudio: out/filme/mix.wav
//   node projetos/oleno5-serie/filme.mjs video     -> só a imagem de cada parte: out/filme/v<k>/video.mp4
//   node projetos/oleno5-serie/filme.mjs montar    -> junta imagem + áudio em entregas/
//   node projetos/oleno5-serie/filme.mjs trocar_som -> põe o out/filme/mix.wav novo no filme já montado, sem recodificar a imagem
//   node projetos/oleno5-serie/filme.mjs           -> tudo, nessa ordem
//
// OLENO_ESTILO=institucional|alegre|claro|tapete|sem escolhe a música (padrão na versão 3: alegre, sem sinos). Trocar só a música: `som` e depois `trocar_som`.
//
// Como a emenda funciona:
//   - Cada parte sai do filme no primeiro tempo da música depois do fim da última fala (+0,4 s), antes do logo.
//   - A parte seguinte entra uma batida antes da sua primeira cena. No lugar da vinheta fica o último quadro da
//     parte anterior, e a primeira cena abre em círculo por cima dele: a mesma troca de cena que a série usa por dentro.
//   - A música não recomeça: cada parte recebe a fase em que a anterior parou (OLENO_FASE em trilha_base.mjs).
//     Os efeitos de vinheta e de logo ficam de fora (OLENO_INI / OLENO_CORTE). O áudio é somado antes do loudnorm,
//     com 0,2 s de passagem em cada emenda, e normalizado uma vez só a -14 LUFS.
import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { abrirNavegador } from '../../motor/navegador.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url)), PROJ = path.resolve(AQUI, '..'), RAIZ = path.resolve(PROJ, '..');
const OUT = path.join(AQUI, 'out', 'filme'), ENTREGAS = path.join(RAIZ, 'entregas');
const ESTILO = process.env.OLENO_ESTILO || 'alegre', FPS = 30, XF = .2;
const PARTES = ['oleno5-ep0-abertura', 'oleno5-ep1-2023', 'oleno5-ep2-2024', 'oleno5-ep3-2025', 'oleno5-ep4-2026', 'oleno5-ep5-itinerante', 'oleno5-ep6-comparativo'];
const run = (cmd, args, env = {}) => new Promise((ok, falha) => spawn(cmd, args, { stdio: 'inherit', env: { ...process.env, ...env } }).on('close', c => c ? falha(new Error(cmd + ' saiu com ' + c)) : ok()));
const r3 = x => Math.round(x * 1000) / 1000;

function plano() {
  let inicio = 0; const P = PARTES.map((nome, k) => {
    const dir = path.join(PROJ, nome), T = JSON.parse(fs.readFileSync(path.join(dir, 'tempo.json'))), BEAT = 60 / (T.bpm || 100);
    const cenas = Object.keys(T.cenas), falas = Object.keys(T.falas), uf = falas[falas.length - 1];
    const durFala = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(dir, 'audio', 'linhas', uf + '.wav')]).toString().trim();
    const fimFala = T.falas[uf] + durFala;
    const ini = k === 0 ? 0 : r3(T.cenas[cenas[1]] - BEAT);                                   // uma batida antes da primeira cena
    const corte = k === PARTES.length - 1 ? T.dur : r3(Math.ceil((fimFala + .4) / BEAT - 1e-6) * BEAT);
    const p = { k, nome, dir, ini, corte, dur: T.dur, inicio: r3(inicio), fase: Math.round((inicio - ini) / BEAT), fimFala: r3(fimFala), ultima: k === PARTES.length - 1 };
    inicio += corte - ini; return p; });
  const total = r3(inicio);
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'filme.json'), JSON.stringify({ estilo: ESTILO, total, partes: P.map(({ dir, ...r }) => r) }, null, 1));
  return { P, total };
}
const mmss = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
const modo = (p, comFundo = true) => JSON.stringify({ semFecho: !p.ultima, ...(p.k > 0 && comFundo ? { fundo: pathToFileURL(path.join(OUT, `fim_${p.k - 1}.png`)).href } : {}) });

async function pagina(browser, p, comFundo) {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('PAGE ERROR', p.nome, e.message));
  await page.addInitScript(v => { window.MODO_FILME = v; }, JSON.parse(modo(p, comFundo)));
  await page.goto(pathToFileURL(path.join(p.dir, 'film.html')).href); await page.evaluate(() => window.ready); return page;
}
// último quadro de cada parte (o que a parte seguinte mostra por baixo do círculo)
async function fundos(P) {
  const browser = await abrirNavegador(['--force-color-profile=srgb', '--font-render-hinting=none', '--disable-lcd-text']);
  for (const p of P.filter(p => !p.ultima)) { const page = await pagina(browser, p, false);
    await page.evaluate(t => window.seek(t), p.corte); await page.screenshot({ type: 'png', path: path.join(OUT, `fim_${p.k}.png`) }); await page.close(); }
  await browser.close(); console.log('fundos ok');
}
// folha de cada emenda: 3 quadros do fim de uma parte + 7 do começo da seguinte
async function quadros(P) {
  await fundos(P);
  const od = path.join(OUT, 'emendas'); fs.rmSync(od, { recursive: true, force: true }); fs.mkdirSync(od, { recursive: true });
  const browser = await abrirNavegador(['--force-color-profile=srgb', '--font-render-hinting=none', '--disable-lcd-text']);
  for (let k = 0; k < P.length - 1; k++) { const A = P[k], Bp = P[k + 1]; let n = 0;
    const tira = async (p, ts) => { const page = await pagina(browser, p, true);
      for (const t of ts) { await page.evaluate(t => window.seek(t), t); await page.screenshot({ type: 'jpeg', quality: 90, path: path.join(od, `e${k}_${String(n++).padStart(2, '0')}.jpg`) }); } await page.close(); };
    await tira(A, [A.corte - 1.2, A.corte - .6, A.corte - 1 / FPS]);
    await tira(Bp, [0, .3, .4, .5, .6, .9, 1.5].map(d => Bp.ini + d));
    spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '1', '-i', path.join(od, `e${k}_%02d.jpg`), '-vf', 'scale=640:360,tile=5x2:padding=6:color=white', '-frames:v', '1', '-q:v', '3', path.join(od, `emenda_${k}.jpg`)], { stdio: 'inherit' });
    console.log('emenda', k, '->', path.join(od, `emenda_${k}.jpg`)); }
  await browser.close();
}

function lerWav(f) { const b = fs.readFileSync(f); const sr = b.readUInt32LE(24), c = b.readUInt16LE(22); if (b.readUInt16LE(20) !== 3 || c !== 2) throw new Error('esperava wav float estéreo: ' + f);
  return { sr, x: new Float32Array(b.buffer, b.byteOffset + 44, (b.length - 44) / 4) }; }
function gravarWav(file, x, sr) { const h = Buffer.alloc(44), n = x.length * 4;
  h.write('RIFF', 0); h.writeUInt32LE(36 + n, 4); h.write('WAVE', 8); h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(3, 20); h.writeUInt16LE(2, 22);
  h.writeUInt32LE(sr, 24); h.writeUInt32LE(sr * 8, 28); h.writeUInt16LE(8, 32); h.writeUInt16LE(32, 34); h.write('data', 36); h.writeUInt32LE(n, 40);
  fs.writeFileSync(file, Buffer.concat([h, Buffer.from(x.buffer, x.byteOffset, n)])); }

async function som(P, total) {
  // a trilha de cada parte, no estilo escolhido, com a fase da música e sem os efeitos de vinheta/logo
  await Promise.all(P.map(p => run('node', [path.join(p.dir, 'trilha.mjs')], { OLENO_SAIDA: path.join(OUT, `a${p.k}`), OLENO_ESTILO: ESTILO, OLENO_FASE: String(p.fase),
    OLENO_INI: String(p.ini), ...(p.ultima ? {} : { OLENO_CORTE: String(p.corte) }) })));
  let sr = 0, mix = null;
  for (const p of P) { const w = lerWav(path.join(OUT, `a${p.k}`, 'out', 'mix_bruto.wav')); sr = sr || w.sr; mix = mix || new Float32Array(Math.round(total * sr) * 2);
    const fim = p.inicio + (p.corte - p.ini), i0 = Math.max(0, Math.round((p.inicio - XF / 2) * sr)), i1 = Math.min(mix.length / 2, Math.round((fim + XF / 2) * sr));
    for (let i = i0; i < i1; i++) { const t = i / sr, j = Math.round((p.ini + t - p.inicio) * sr); if (j < 0 || j * 2 + 1 >= w.x.length) continue;
      const g = Math.min(1, p.k > 0 ? Math.max(0, (t - (p.inicio - XF / 2)) / XF) : 1, p.ultima ? 1 : Math.max(0, (fim + XF / 2 - t) / XF));
      mix[i * 2] += w.x[j * 2] * g; mix[i * 2 + 1] += w.x[j * 2 + 1] * g; } }
  const bruto = path.join(OUT, 'mix_bruto.wav'); gravarWav(bruto, mix, sr);
  const alvo = 'loudnorm=I=-14:TP=-1.5:LRA=11';
  const med = spawnSync('ffmpeg', ['-hide_banner', '-i', bruto, '-af', `${alvo}:print_format=json`, '-f', 'null', '-'], { encoding: 'utf8' });
  const err = (med.stderr || '') + (med.stdout || ''), j = JSON.parse(err.slice(err.lastIndexOf('{'), err.lastIndexOf('}') + 1));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', bruto, '-af',
    `${alvo}:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true,aresample=48000,alimiter=limit=0.75:attack=5:release=50:level=false`, // teto de -2,5 dB: o AAC passava de 0 dBFS num transiente (v3, 4:48)
    '-c:a', 'pcm_s24le', path.join(OUT, 'mix.wav')]);
  console.log('som ok; entrada', j.input_i, 'LUFS -> -14; estilo', ESTILO);
}

async function video(P) {
  await fundos(P);
  const SO = process.env.OLENO_SO ? process.env.OLENO_SO.split(',') : null; // OLENO_SO=0,2 renderiza só essas partes (use quando os cortes do plano não mudaram)
  for (const p of P) { if (SO && !SO.includes(String(p.k))) continue; console.log('render', p.nome, p.ini, '->', p.corte);
    await run('node', [path.join(RAIZ, 'motor', 'render.mjs'), p.dir, 'full'], { RENDER_OUT: path.join(OUT, `v${p.k}`), RENDER_DE: String(p.ini), RENDER_ATE: String(p.corte), MODO_FILME: modo(p) }); }
}

async function montar(P, total) {
  const lista = path.join(OUT, 'partes.txt');
  fs.writeFileSync(lista, P.map(p => `file '${path.join(OUT, `v${p.k}`, 'video.mp4').replace(/\\/g, '/')}'`).join('\n'));
  fs.mkdirSync(ENTREGAS, { recursive: true });
  const dest = path.join(ENTREGAS, 'oleno_v5_serie_completa_16x9.mp4'), leve = path.join(ENTREGAS, 'oleno_v5_serie_completa_leve_720p.mp4');
  await run('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lista, '-i', path.join(OUT, 'mix.wav'), '-map', '0:v', '-map', '1:a',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
    '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '320k', '-t', String(total), dest]);
  await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', dest, '-vf', 'scale=1280:720', '-c:v', 'libx264', '-preset', 'medium', '-crf', '25', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', leve]);
  console.log('entrega:', path.relative(RAIZ, dest), 'e', path.relative(RAIZ, leve));
}

// OLENO_SUFIXO=_musica_animada grava em <nome>_musica_animada.mp4 e NÃO mexe no arquivo já entregue (a imagem é copiada dele).
async function trocarSom(total) {
  const SUF = process.env.OLENO_SUFIXO || '';
  for (const n of ['oleno_v5_serie_completa_16x9.mp4', 'oleno_v5_serie_completa_leve_720p.mp4']) { const f = path.join(ENTREGAS, n), tmp = path.join(OUT, 'tmp_' + n);
    const dest = SUF ? path.join(ENTREGAS, n.replace(/\.mp4$/, SUF + '.mp4')) : f;
    await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', f, '-i', path.join(OUT, 'mix.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', n.includes('leve') ? '128k' : '320k', '-movflags', '+faststart', '-t', String(total), tmp]);
    fs.copyFileSync(tmp, dest); fs.rmSync(tmp); console.log('som trocado em', path.basename(dest)); }
}

const etapa = process.argv[2] || 'tudo';
const { P, total } = plano();
console.log(`filme: ${mmss(total)} (${total} s), música: ${ESTILO}`);
for (const p of P) console.log(` ${p.nome.padEnd(22)} entra no filme em ${mmss(p.inicio).padStart(7)}  trecho ${p.ini}–${p.corte} s  (última fala acaba em ${p.fimFala})  fase ${p.fase}`);
if (etapa === 'quadros') await quadros(P);
if (etapa === 'som' || etapa === 'tudo') await som(P, total);
if (etapa === 'video' || etapa === 'tudo') await video(P);
if (etapa === 'montar' || etapa === 'tudo') await montar(P, total);
if (etapa === 'trocar_som') await trocarSom(total);

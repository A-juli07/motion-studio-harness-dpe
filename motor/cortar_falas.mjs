// Corta uma narração inteira (um arquivo do ElevenLabs) em um wav por fala, usando falas.txt para os nomes.
// Os cortes são os N-1 maiores silêncios (N = número de falas), na ordem. Confira a lista que ele imprime:
// se uma fala tiver pausa interna maior que a pausa entre falas, gere essa fala separada.
//
//   node motor/cortar_falas.mjs projetos/<nome> narracao.mp3     ->  audio/linhas/<fala>.wav (48 kHz mono)
//   node motor/cortar_falas.mjs projetos/<nome> nova.mp3 08_carta  ->  troca só uma fala (arquivo com só ela)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';

const [proj, entrada, so] = process.argv.slice(2);
const DIR = path.resolve(proj), OUT = path.join(DIR, 'audio', 'linhas');
fs.mkdirSync(OUT, { recursive: true });
const falas = fs.readFileSync(path.join(DIR, 'falas.txt'), 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).map(l => l.split('|')[0].trim());
const durTotal = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', entrada]).toString();
const cortar = (nome, a, b) => { execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', entrada, '-ss', a.toFixed(3), '-to', b.toFixed(3), '-ac', '1', '-ar', '48000',
  '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', path.join(OUT, nome + '.wav')]); };

if (so) { cortar(so, 0, durTotal); console.log('trocada', so); process.exit(0); }

const log = spawnSync('ffmpeg', ['-hide_banner', '-i', entrada, '-af', 'silencedetect=n=-40dB:d=0.3', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
const ini = [...log.matchAll(/silence_start: ([\d.]+)/g)].map(m => +m[1]), fim = [...log.matchAll(/silence_end: ([\d.]+)/g)].map(m => +m[1]);
const sil = ini.map((a, i) => ({ a, b: fim[i] ?? durTotal })).filter(s => s.a > .05 && s.b < durTotal - .05);
if (sil.length < falas.length - 1) { console.error(`achei ${sil.length} pausas para ${falas.length} falas: gere as falas separadas ou aumente as pausas ([pause])`); process.exit(1); }
const cortes = [...sil].sort((x, y) => (y.b - y.a) - (x.b - x.a)).slice(0, falas.length - 1).sort((x, y) => x.a - y.a);
let t = 0;
falas.forEach((f, i) => { const a = Math.max(0, t), b = i < cortes.length ? cortes[i].a + .05 : durTotal; cortar(f, a, b); t = i < cortes.length ? cortes[i].b - .05 : durTotal;
  console.log(f.padEnd(16), a.toFixed(2), '→', b.toFixed(2)); });
console.log('agora: node motor/tempo.mjs', proj, '&& uv run --python 3.12 --with faster-whisper motor/palavras.py', proj);

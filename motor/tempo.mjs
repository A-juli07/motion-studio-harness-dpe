// Monta tempo.json e beats.json a partir da DURAÇÃO REAL de cada fala gravada (audio/linhas/*.wav).
// Uma cena por fala, na ordem dos arquivos (01_..., 02_...). Cada corte cai numa batida; a fala começa
// ENTRA s depois do corte; o próximo corte é a primeira batida depois do fim da fala + RESPIRO.
//
//   node motor/tempo.mjs projetos/<nome> [--bpm 100] [--entra 0.25] [--respiro 0.5] [--cauda 2]
//
// Rode de novo sempre que uma fala for regravada (o vídeo inteiro se reajusta). Depois rode palavras.py.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const DIR = path.resolve(args[0]);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i > 0 ? +args[i + 1] : d; };
const BPM = opt('bpm', 100), ENTRA = opt('entra', .25), RESPIRO = opt('respiro', .5), CAUDA = opt('cauda', 2);
const BEAT = 60 / BPM, r2 = x => Math.round(x * 100) / 100;
const naBatida = t => Math.ceil(t / BEAT - 1e-6) * BEAT;

const pasta = path.join(DIR, 'audio', 'linhas');
const falas = fs.readdirSync(pasta).filter(f => f.endsWith('.wav')).sort().map(f => f.slice(0, -4));
if (!falas.length) throw new Error('nenhuma fala em ' + pasta);
const dur = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(pasta, f + '.wav')]).toString();

const cenas = {}, inicio = {};
let corte = 0;
for (const f of falas) {
  cenas[f] = r2(corte); inicio[f] = r2(corte + ENTRA);
  corte = naBatida(corte + ENTRA + dur(f) + RESPIRO);
}
const total = r2(naBatida(corte - RESPIRO + CAUDA));
fs.writeFileSync(path.join(DIR, 'tempo.json'), JSON.stringify({ dur: total, bpm: BPM, cenas, falas: inicio }, null, 1));
const beats = []; for (let t = 0; t <= total + 1e-6; t += BEAT) beats.push(r2(t));
fs.writeFileSync(path.join(DIR, 'beats.json'), JSON.stringify({ bpm: BPM, beat: r2(BEAT), bar: r2(BEAT * 4), beats, scene_cuts: Object.values(cenas).slice(1) }, null, 1));
for (const f of falas) console.log(f.padEnd(16), 'corte', cenas[f].toFixed(2).padStart(6), ' fala', inicio[f].toFixed(2).padStart(6), ' dura', dur(f).toFixed(2));
console.log('total', total, 's ·', BPM, 'BPM');

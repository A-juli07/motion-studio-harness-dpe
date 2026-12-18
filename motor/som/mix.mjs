// Narração + trilha -> out/mix.wav a -14 LUFS (pico real -1,5 dBTP), em duas passadas de loudnorm.
// Cada fala é <projeto>/audio/linhas/<fala>.wav e entra no instante TEMPO.falas[fala]. A trilha abaixa
// sozinha quando a voz fala (ducking pelo envelope da voz).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { SR } from './sintese.mjs';

// tempos do projeto (os mesmos do filme): q(fala, palavra, n) = instante absoluto da palavra
export function carregarTempo(dir) {
  const TEMPO = JSON.parse(fs.readFileSync(path.join(dir, 'tempo.json')));
  const PAL = fs.existsSync(path.join(dir, 'palavras.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'palavras.json'))) : {};
  const norm = x => x.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
  const q = (fala, palavra, n = 0) => { const w = (PAL[fala] || []).filter(w => norm(w.w).startsWith(norm(palavra)))[n]; if (!w) throw new Error('palavra não achada: ' + fala + ' ' + palavra); return TEMPO.falas[fala] + w.a; };
  return { TEMPO, PAL, q, B: TEMPO.cenas };
}

function wav(file, chans) { const n = chans[0].length, c = chans.length, buf = Buffer.alloc(44 + n * c * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * c * 4, 4); buf.write('WAVE', 8); buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(3, 20); buf.writeUInt16LE(c, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * c * 4, 28); buf.writeUInt16LE(c * 4, 32); buf.writeUInt16LE(32, 34); buf.write('data', 36); buf.writeUInt32LE(n * c * 4, 40);
  for (let i = 0; i < n; i++) for (let k = 0; k < c; k++) buf.writeFloatLE(chans[k][i], 44 + (i * c + k) * 4); fs.writeFileSync(file, buf); }

// mesa: criarMesa() já com a trilha escrita e reverbada. Opções: trilha (ganho), duck (quanto abaixa), lufs.
export function mixar(mesa, dir, { TEMPO, trilha = .8, duck = .5, lufs = -14, linhas = path.join(dir, 'audio', 'linhas') } = {}) {
  const { N, L, R } = mesa; const OUT = path.join(dir, 'out');
  const ler = f => { const raw = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', path.join(linhas, f + '.wav'), '-f', 'f32le', '-ac', '1', '-ar', String(SR), '-'], { maxBuffer: 1 << 28 }); return new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4); };
  const V = new Float32Array(N);
  for (const [f, at] of Object.entries(TEMPO.falas)) { const src = ler(f); const ia = 0, ib = src.length, o = Math.round(at * SR), fd = Math.round(.012 * SR);
    for (let i = ia; i < ib; i++) { const g = Math.min(1, (i - ia) / fd, (ib - i) / fd); if (o + i - ia < N) V[o + i - ia] += src[i] * g; } }
  // envelope da voz -> ducking da trilha
  const D = new Float32Array(N); { let e = 0; for (let i = 0; i < N; i++) { const a = Math.abs(V[i]); e = a > e ? e + (a - e) * .01 : e + (a - e) * .00012; D[i] = e; } }
  let mx = 0; for (const v of D) mx = Math.max(mx, v);
  const fade = i => Math.min(1, (N - i) / (SR * 1.5));
  const OL = new Float32Array(N), OR = new Float32Array(N);
  for (let i = 0; i < N; i++) { const dk = 1 - duck * Math.min(1, D[i] / (mx * .35)); const f = fade(i); OL[i] = (L[i] * trilha * dk) * f + V[i] * 1.0; OR[i] = (R[i] * trilha * dk) * f + V[i] * 1.0; }

  fs.mkdirSync(OUT, { recursive: true });
  const bruto = path.join(OUT, 'mix_bruto.wav');
  wav(path.join(OUT, 'trilha.wav'), [L, R]); wav(path.join(OUT, 'voz.wav'), [V]); wav(bruto, [OL, OR]);
  const alvo = `loudnorm=I=${lufs}:TP=-1.5:LRA=11`;
  // sem shell (funciona no Windows): o loudnorm escreve o JSON no stderr
  const med = spawnSync('ffmpeg', ['-hide_banner', '-i', bruto, '-af', `${alvo}:print_format=json`, '-f', 'null', '-'], { encoding: 'utf8' });
  const err = (med.stderr || '') + (med.stdout || '');
  const j = JSON.parse(err.slice(err.lastIndexOf('{'), err.lastIndexOf('}') + 1));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', bruto, '-af',
    `${alvo}:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true,aresample=48000`,
    '-c:a', 'pcm_s24le', path.join(OUT, 'mix.wav')]);
  console.log('mix ok; entrada', j.input_i, 'LUFS ->', lufs);
}

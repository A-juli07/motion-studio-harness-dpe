// folga voz x música medida: RMS em janelas de 0,4 s na faixa da voz (300-3400 Hz); p10 = só música (respiros), p90 = voz
import { spawnSync } from 'node:child_process';
for (const f of process.argv.slice(2)) {
  const r = spawnSync('ffmpeg', ['-v', 'error', '-i', f, '-af', 'highpass=f=300,lowpass=f=3400', '-ac', '1', '-ar', '8000', '-f', 'f32le', '-'], { maxBuffer: 1 << 30 });
  const x = new Float32Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.length >> 2), W = 3200, db = [];
  for (let i = 8000 * 5; i + W < x.length - 8000 * 6; i += W) { let s = 0; for (let j = 0; j < W; j++) s += x[i + j] * x[i + j]; db.push(10 * Math.log10(s / W + 1e-12)); }
  db.sort((a, b) => a - b); const p = q => db[Math.floor(q * (db.length - 1))].toFixed(1);
  console.log(f.split('/').pop().padEnd(24), 'p05', p(.05), ' p10', p(.1), ' p50', p(.5), ' p90', p(.9), ' folga p90-p10', (p(.9) - p(.1)).toFixed(1), 'dB');
}

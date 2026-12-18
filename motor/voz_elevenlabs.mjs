// Gera a narração com a voz da marca no ElevenLabs (API), uma fala por arquivo, e mede cada palavra pelo
// alinhamento que a própria API devolve (endpoint with-timestamps). Substitui cortar_falas + palavras.py.
//
//   node motor/voz_elevenlabs.mjs projetos/<nome> [so_esta_fala]
//
// Lê ELEVENLABS_API_KEY do .env da raiz e a voz/modelo de <projeto>/voz.json ou, se não houver, de marca/dpe-rr/marca.json.
// Saída: audio/linhas/<fala>.wav (48 kHz mono) e palavras.json ({fala: [{w, a, b}]}). Depois: node motor/tempo.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import os from 'node:os';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [proj, so] = process.argv.slice(2);
const DIR = path.resolve(proj), OUT = path.join(DIR, 'audio', 'linhas'); fs.mkdirSync(OUT, { recursive: true });
const env = Object.fromEntries(fs.readFileSync(path.join(RAIZ, '.env'), 'utf8').split('\n').filter(l => l.includes('=') && !l.startsWith('#')).map(l => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]));
const KEY = process.env.ELEVENLABS_API_KEY || env.ELEVENLABS_API_KEY;
if (!KEY) throw new Error('falta ELEVENLABS_API_KEY no .env');
const marca = JSON.parse(fs.readFileSync(path.join(RAIZ, 'marca', 'dpe-rr', 'marca.json')));
// voz do projeto: <projeto>/voz.json ({voice_id, modelo}) vale mais que a da marca; VOZ_ID/VOZ_MODELO no ambiente valem mais que os dois
const vozProj = fs.existsSync(path.join(DIR, 'voz.json')) ? JSON.parse(fs.readFileSync(path.join(DIR, 'voz.json'))) : {};
const VOZ = process.env.VOZ_ID || vozProj.voice_id || marca.voz.voice_id, MODELO = process.env.VOZ_MODELO || vozProj.modelo || marca.voz.modelo;
console.log('voz', VOZ, vozProj.nome || (process.env.VOZ_ID ? '(VOZ_ID)' : marca.voz.nome), MODELO);
const TAG = process.env.VOZ_TAG ?? '[confident, warm] ';

const falas = fs.readFileSync(path.join(DIR, 'falas.txt'), 'utf8').split('\n').filter(l => l.trim() && !l.startsWith('#')).map(l => { const i = l.indexOf('|'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; });
const palPath = path.join(DIR, 'palavras.json');
const PAL = so && fs.existsSync(palPath) ? JSON.parse(fs.readFileSync(palPath)) : {};

// junta caracteres em palavras; ignora o que estiver entre colchetes (tags de emoção)
function palavras(al) {
  const ch = al.characters, a = al.character_start_times_seconds, b = al.character_end_times_seconds; const out = []; let cur = null, tag = 0;
  for (let i = 0; i < ch.length; i++) { const c = ch[i];
    if (c === '[') { tag++; continue; } if (c === ']') { tag = Math.max(0, tag - 1); continue; } if (tag) continue;
    if (/[\p{L}\p{N}'-]/u.test(c)) { if (!cur) cur = { w: '', a: a[i], b: b[i] }; cur.w += c; cur.b = b[i]; }
    else if (cur) { out.push(cur); cur = null; } }
  if (cur) out.push(cur);
  return out;
}

for (const [nome, texto] of falas) {
  if (so && nome !== so) continue;
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOZ}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST', headers: { 'xi-api-key': KEY, 'content-type': 'application/json' },
    body: JSON.stringify({ text: TAG + texto, model_id: MODELO, language_code: 'pt' }) });
  if (!r.ok) throw new Error(`${nome}: ElevenLabs ${r.status} ${await r.text()}`);
  const j = await r.json();
  const mp3 = path.join(os.tmpdir(), nome + '.mp3'); fs.writeFileSync(mp3, Buffer.from(j.audio_base64, 'base64'));
  // sem cortar o início: os tempos do alinhamento valem a partir do começo do arquivo
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mp3, '-ac', '1', '-ar', '48000', '-af', 'areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', path.join(OUT, nome + '.wav')]);
  fs.unlinkSync(mp3);
  const al = j.normalized_alignment || j.alignment;
  PAL[nome] = palavras(j.alignment || al).map(p => ({ w: p.w, a: +p.a.toFixed(2), b: +p.b.toFixed(2) }));
  console.log(nome.padEnd(22), PAL[nome].map(p => `${p.w}@${p.a}`).join(' '));
}
fs.writeFileSync(palPath, JSON.stringify(PAL, null, 0));
console.log('ok. agora: node motor/tempo.mjs', proj, '&& python3 motor/dados.py', proj);

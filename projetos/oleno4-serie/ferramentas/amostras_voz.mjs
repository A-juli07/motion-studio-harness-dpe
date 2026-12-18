// Gera a mesma frase em várias vozes masculinas da conta, todas no mesmo volume, para comparar.
//   node amostras_voz.mjs <.env> <pasta de saída>
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
const [envPath, out] = process.argv.slice(2);
const env = Object.fromEntries(fs.readFileSync(envPath, 'utf8').split('\n').filter(l => l.includes('=') && !l.startsWith('#')).map(l => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim()]));
const TEXTO = 'Quatro anos. Quatro orçamentos. Uma Defensoria maior. Em janeiro de dois mil e vinte e três, o defensor público Oleno Inácio de Matos assumiu a Defensoria Pública do Estado de Roraima como Defensor Público-Geral.';
const V = [
  ['1_samuel_atual', 'F6z5r8W1ZxTsvUyVlvpG', '[confident, warm] '],
  ['2_samuel_mais_firme', 'F6z5r8W1ZxTsvUyVlvpG', '[authoritative, firm, strong] '],
  ['3_lucas_grave', 'GIuLCSVfgJaUuh7hYOY8', '[confident, warm] '],
  ['4_diego_locutor', 'rpNe0HOx7heUulPiOEaG', '[confident, warm] '],
  ['5_daniel_mercer_radio', 'uMk2ijhneJaRm2sKMgdi', '[confident, warm] '],
  ['6_paulo_formal', 'Qrdut83w0Cr152Yb4Xn3', '[confident, warm] '],
  ['7_leonardo', 'UaeEQHfiDI8l58WWXiwS', '[confident, warm] '],
];
for (const [nome, id, tag] of V) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${id}?output_format=mp3_44100_128`, {
    method: 'POST', headers: { 'xi-api-key': env.ELEVENLABS_API_KEY, 'content-type': 'application/json' },
    body: JSON.stringify({ text: tag + TEXTO, model_id: 'eleven_v4', language_code: 'pt' }) });
  if (!r.ok) { console.log(nome, 'erro', r.status, (await r.text()).slice(0, 160)); continue; }
  const tmp = path.join(os.tmpdir(), nome + '_bruto.mp3'); fs.writeFileSync(tmp, Buffer.from(await r.arrayBuffer()));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', tmp, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '44100', '-b:a', '160k', path.join(out, nome + '.mp3')]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', tmp, '-ac', '1', '-ar', '48000', path.join(os.tmpdir(), nome + '.wav')]);
  fs.unlinkSync(tmp); console.log('ok', nome);
}

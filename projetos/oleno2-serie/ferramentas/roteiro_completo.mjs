// Junta as falas gravadas dos sete episódios num roteiro único, com o tempo de cada fala dentro do filme montado.
import fs from 'node:fs';
import path from 'node:path';
const raiz = process.argv[2], saida = process.argv[3];
const EPS = [['oleno-ep0-abertura', 'Episódio 0 · Abertura'], ['oleno-ep1-2023', 'Episódio 1 · 2023'], ['oleno-ep2-2024', 'Episódio 2 · 2024'],
  ['oleno-ep3-2025', 'Episódio 3 · 2025'], ['oleno-ep4-2026', 'Episódio 4 · 2026'], ['oleno-ep5-itinerante', 'Episódio 5 · Itinerante e projetos sociais'],
  ['oleno-ep6-comparativo', 'Episódio 6 · 2023 × 2026']];
const mmss = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
let ini = 0, out = [];
EPS.forEach(([dir, titulo], i) => {
  const d = path.join(raiz, 'projetos', dir), T = JSON.parse(fs.readFileSync(path.join(d, 'tempo.json')));
  const corte = i ? 3.6 : 0, dur = T.dur - corte;
  out.push('', `## ${titulo} (${mmss(ini)} a ${mmss(ini + dur)} · ${mmss(dur)})`, '', '| Tempo | Fala |', '|---|---|');
  for (const l of fs.readFileSync(path.join(d, 'falas.txt'), 'utf8').split('\n')) {
    if (!l.trim() || l.startsWith('#')) continue;
    const k = l.slice(0, l.indexOf('|')).trim(), txt = l.slice(l.indexOf('|') + 1).trim();
    if (!(k in T.falas)) { out.push(`| ? | ${txt} (sem tempo: ${k}) |`); continue; }
    out.push(`| ${mmss(ini + T.falas[k] - corte)} | ${txt} |`);
  }
  ini += dur;
});
const cab = ['# Roteiro completo — Prestação de contas · Gestão 2023–2026', '',
  `Sete episódios emendados (a vinheta só na abertura). Duração total: ${mmss(ini)}. Voz: Samuel (ElevenLabs).`,
  'Os tempos são os do filme montado, medidos na voz gravada. Os números estão por extenso porque é assim que a voz lê.'];
fs.writeFileSync(saida, cab.concat(out).join('\n') + '\n');
console.log(cab.concat(out).join('\n'));

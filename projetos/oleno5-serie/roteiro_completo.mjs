// Junta as falas gravadas das sete partes num roteiro único, com o tempo de cada fala dentro do filme contínuo.
//   node projetos/oleno5-serie/filme.mjs plano            (grava out/filme/filme.json com os cortes)
//   node projetos/oleno5-serie/roteiro_completo.mjs       -> projetos/oleno5-serie/roteiro_completo.md
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const AQUI = path.dirname(fileURLToPath(import.meta.url)), PROJ = path.resolve(AQUI, '..');
const saida = process.argv[2] || path.join(AQUI, 'roteiro_completo.md');
const FILME = JSON.parse(fs.readFileSync(path.join(AQUI, 'out', 'filme', 'filme.json')));
const TIT = { 'oleno5-ep0-abertura': 'Episódio 0 · Abertura', 'oleno5-ep1-2023': 'Episódio 1 · 2023', 'oleno5-ep2-2024': 'Episódio 2 · 2024', 'oleno5-ep3-2025': 'Episódio 3 · 2025',
  'oleno5-ep4-2026': 'Episódio 4 · 2026', 'oleno5-ep5-itinerante': 'Parte final 2 · Itinerante, projetos sociais e Condege', 'oleno5-ep6-comparativo': 'Parte final 1 · 2023 × 2026' };
const mmss = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
const out = [];
for (const p of FILME.partes) {
  const d = path.join(PROJ, p.nome), T = JSON.parse(fs.readFileSync(path.join(d, 'tempo.json'))), dur = p.corte - p.ini;
  out.push('', `## ${TIT[p.nome]} (${mmss(p.inicio)} a ${mmss(p.inicio + dur)} · ${mmss(dur)})`, '', '| Tempo | Fala |', '|---|---|');
  for (const l of fs.readFileSync(path.join(d, 'falas.txt'), 'utf8').split('\n')) {
    if (!l.trim() || l.startsWith('#')) continue;
    // no falas.txt alguns nomes estão escritos como a voz deve ler; no roteiro vão como se escrevem
    const k = l.slice(0, l.indexOf('|')).trim(), txt = l.slice(l.indexOf('|') + 1).trim().replace('Ai lóv dê-pê-é-fe', 'iLoveDPEfe').replace('Doblô', 'Doblò');
    if (!(k in T.falas)) { out.push(`| ? | ${txt} (sem tempo: ${k}) |`); continue; }
    out.push(`| ${mmss(p.inicio + T.falas[k] - p.ini)} | ${txt} |`);
  }
}
const cab = ['# Roteiro completo — Prestação de contas · Gestão 2023–2026 · versão 5 (cada ação no seu ano; comparativos e Condege no fim · 18/12/2026)', '',
  `Filme contínuo em sete partes (vinheta só na abertura, logo só no encerramento). Duração total: ${mmss(FILME.total)}. Voz: Lucas (ElevenLabs); as duas falas do Dr. Oleno são trechos do vídeo de balanço do Condege.`,
  'Os tempos são os do filme montado, medidos na voz gravada. Os números estão por extenso porque é assim que a voz lê.'];
fs.writeFileSync(saida, cab.concat(out).join('\n') + '\n');
console.log(cab.join('\n'), '\n', out.filter(l => l.startsWith('##')).join('\n'));

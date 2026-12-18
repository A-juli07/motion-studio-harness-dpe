// Confere a sincronia: renderiza o quadro DESC s depois de cada palavra usada em q(fala, palavra) no film.html
// e monta uma folha. Em cada quadro a tela tem que mostrar o que a voz acabou de dizer.
//   node motor/checar/sincronia.mjs <projeto> [DESC=0.3]
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const [proj, descArg] = process.argv.slice(2);
const DIR = path.resolve(proj), DESC = +(descArg || .3);
const cfg = JSON.parse(fs.readFileSync(path.join(DIR, 'video.json')));
const film = fs.readFileSync(path.join(DIR, cfg.film || 'film.html'), 'utf8');
const TEMPO = JSON.parse(fs.readFileSync(path.join(DIR, 'tempo.json'))), PAL = JSON.parse(fs.readFileSync(path.join(DIR, 'palavras.json')));
const norm = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
// q('fala','palavra') direto, e os atalhos c('palavra') das cenas (const c=w=>q('fala',w)-B.x)
const pares = new Set();
for (const m of film.matchAll(/q\('([\w-]+)','([^']+)'(?:,(\d))?\)/g)) pares.add([m[1], m[2], +(m[3] || 0)].join('|'));
for (const fn of film.matchAll(/function \w+\(lt\)\{const c=\(?w(?:,n)?\)?=>q\('([\w-]+)',w(?:,n)?\)[^]*?\n(?=function |const F=)/g))
  for (const m of fn[0].matchAll(/\bc\('([^']+)'(?:,(\d))?\)/g)) pares.add([fn[1], m[1], +(m[2] || 0)].join('|'));
const lista = [...pares].map(p => { const [f, w, n] = p.split('|'); const ws = (PAL[f] || []).filter(x => norm(x.w).startsWith(norm(w)));
  if (!ws[+n]) { console.log('NÃO ACHEI', f, w); return null; } return { f, w, t: +(TEMPO.falas[f] + ws[+n].a + DESC).toFixed(2) }; })
  .filter(Boolean).sort((a, b) => a.t - b.t).filter((x, i, a) => !i || x.t !== a[i - 1].t);
lista.forEach((x, i) => console.log(String(i + 1).padStart(3), x.t.toFixed(2).padStart(6), x.f, '·', x.w));
spawnSync('node', [path.join(RAIZ, 'motor', 'checar', 'folha.mjs'), DIR, 't', ...lista.map(x => String(x.t))], { stdio: 'inherit' });

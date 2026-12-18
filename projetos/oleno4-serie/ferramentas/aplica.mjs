// aplica.mjs <plano.json>
// plano: { "film": "<film.html>", "blocos": [{ "ini": "...", "fim": "..." | "", "arq": "<bloco.js>" }], "subs": "<subs.json>",
//          "trilha": "<trilha.mjs>", "trilhaSubs": "<subs.json>" }
// blocos: troca o trecho [ini, fim) do film pelo conteúdo de arq; com fim vazio, insere antes de ini.
// subs: lista [[de, para]]; cada "de" tem de aparecer exatamente uma vez.
import fs from 'node:fs'; import path from 'node:path';
const plano = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); const base = path.dirname(process.argv[2]);
const rel = p => path.isAbsolute(p) ? p : path.join(base, p);
function subs(arq, js) { let s = fs.readFileSync(arq, 'utf8');
  for (const [de, para] of JSON.parse(fs.readFileSync(js, 'utf8'))) { const n = s.split(de).length - 1; if (n !== 1) throw new Error(`${arq}: "${de.slice(0, 70)}" aparece ${n} vezes`); s = s.replace(de, () => para); }
  fs.writeFileSync(arq, s); console.log('subs ok', arq); }
let s = fs.readFileSync(plano.film, 'utf8');
for (const { ini, fim, arq } of plano.blocos || []) { const a = s.indexOf(ini); if (a < 0) throw new Error('não achei: ' + ini);
  if (s.indexOf(ini, a + 1) >= 0) throw new Error('marcador repetido: ' + ini);
  const b = fim ? s.indexOf(fim, a) : a; if (b < 0) throw new Error('não achei: ' + fim);
  s = s.slice(0, a) + fs.readFileSync(rel(arq), 'utf8') + s.slice(b); console.log('bloco ok', ini.slice(0, 60), b - a); }
fs.writeFileSync(plano.film, s);
if (plano.subs) subs(plano.film, rel(plano.subs));
if (plano.trilha && plano.trilhaSubs) subs(plano.trilha, rel(plano.trilhaSubs));

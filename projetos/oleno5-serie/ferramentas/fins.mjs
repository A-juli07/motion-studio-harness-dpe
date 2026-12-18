import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const raiz = process.argv[2];
const EPS = [['oleno-ep0-abertura','08_transicao','ano',1.6],['oleno-ep1-2023','12_gancho','estrutura',1.6],['oleno-ep2-2024','18_gancho','anos',1.4],['oleno-ep3-2025','14_gancho','carreiras',1.4],['oleno-ep4-2026','19_gancho','estao',1.5],['oleno-ep5-itinerante','15_gancho','seis',1.3],['oleno-ep6-comparativo','12_assinatura','onde',0]];
const norm = x => x.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
for (const [p, f, w, at] of EPS) { const d = path.join(raiz, p); const T = JSON.parse(fs.readFileSync(path.join(d,'tempo.json'))); const PAL = JSON.parse(fs.readFileSync(path.join(d,'palavras.json')));
  const ws = PAL[f]; const ult = ws[ws.length-1]; const alvo = ws.filter(x => norm(x.w).startsWith(w)); const pw = alvo[alvo.length-1];
  const durWav = +execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',path.join(d,'audio','linhas',f+'.wav')]).toString().trim();
  const fimFala = T.falas[f] + durWav; const t0 = T.falas[f] + pw.a + at;
  console.log(p, 'cena', T.cenas[f], 'fala', T.falas[f], 'ultima palavra', JSON.stringify(ult), 'fim da fala', fimFala.toFixed(2), 'fecho t0', t0.toFixed(2), 'dur', T.dur, 'chaves', Object.keys(ult).join(','), 'texto:', ws.map(x=>x.w).join(' ')); }

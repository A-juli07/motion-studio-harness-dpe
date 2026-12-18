// Uma folha de contato com um quadro perto do fim de cada cena (e dois na última).
// uso: node folha_cenas.mjs <raiz do harness> <projeto>
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const [raiz, proj] = process.argv.slice(2);
const DIR = path.resolve(raiz, proj);
const T = JSON.parse(fs.readFileSync(path.join(DIR, 'tempo.json'), 'utf8'));
const ks = Object.keys(T.cenas), ini = ks.map(k => (typeof T.cenas[k] === 'number' ? T.cenas[k] : T.cenas[k].ini ?? T.cenas[k].t ?? T.cenas[k][0]));
const ts = [];
ks.forEach((k, i) => { const fim = i + 1 < ks.length ? ini[i + 1] : T.dur; if (i + 1 < ks.length) ts.push(+(fim - .55).toFixed(2)); else { ts.push(+(ini[i] + Math.min(2.2, (fim - ini[i]) / 2)).toFixed(2)); ts.push(+(fim - .6).toFixed(2)); } });
console.log(proj, ks.length, 'cenas ->', ts.join(' '));
const r = spawnSync('node', [path.join(raiz, 'motor', 'checar', 'folha.mjs'), DIR, 't', ...ts.map(String)], { stdio: 'inherit', cwd: raiz, env: { ...process.env, COLS: process.env.COLS || '5', LADO: process.env.LADO || '620', POR_FOLHA: '40' } });
process.exit(r.status || 0);

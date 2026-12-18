// revisa.mjs <projeto> <saida.jpg> <cena> [cena...]   (opção FR=".45,.97" frações da cena; COLS=2)
// Renderiza quadros das cenas pedidas e monta uma folha de contato para olhar.
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = 'c:/Users/01693366207/Downloads/motion-studio-harness_oleno/motion-studio-harness';
const [proj, saida, ...cenas] = process.argv.slice(2);
const t = JSON.parse(fs.readFileSync(path.join(RAIZ, proj, 'tempo.json'), 'utf8')); const k = Object.keys(t.cenas);
const fr = (process.env.FR || '.45,.97').split(',').map(Number); const ts = [];
for (const c of cenas) { const i = k.indexOf(c); if (i < 0) throw new Error('cena não existe: ' + c); const a = t.cenas[c], b = i + 1 < k.length ? t.cenas[k[i + 1]] : t.dur;
  for (const f of fr) ts.push(+(a + (b - a) * f).toFixed(2)); }
const out = saida.replace(/\.jpg$/, '') + '_q'; fs.mkdirSync(out, { recursive: true });
for (const f of fs.existsSync(path.join(out, 'at')) ? fs.readdirSync(path.join(out, 'at')) : []) fs.unlinkSync(path.join(out, 'at', f));
const r = execFileSync('node', [path.join(RAIZ, 'motor/render.mjs'), path.join(RAIZ, proj), 'at', ...ts.map(String)], { cwd: RAIZ, env: { ...process.env, RENDER_OUT: out }, encoding: 'utf8' });
console.log(r.trim().split('\n').slice(-2).join('\n'));
execFileSync('node', [path.join(AQUI, 'folha_at.mjs'), path.join(out, 'at'), saida, process.env.COLS || '2', process.env.W || '960'], { stdio: 'inherit' });

// Abre o film.html de um projeto e chama seek(t) em cada tempo, mostrando exceções e erros da página
// (caixa ou palavra que não existe aparece aqui antes de gastar um render).
//   node motor/checar/seek.mjs projetos/<nome> 1 5 12.5 …
import path from 'node:path';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { abrirNavegador } from '../navegador.mjs';

const [proj, ...ts] = process.argv.slice(2);
const DIR = path.resolve(proj);
const cfg = JSON.parse(fs.readFileSync(path.join(DIR, 'video.json')));
const b = await abrirNavegador();
const p = await (await b.newContext({ viewport: { width: cfg.largura || 1080, height: cfg.altura || 1080 } })).newPage();
p.on('pageerror', e => console.log('ERRO', e.message));
await p.goto(pathToFileURL(path.join(DIR, cfg.film || 'film.html')).href);
await p.evaluate(() => window.ready);
for (const t of ts) console.log(t, await p.evaluate(t => { try { seek(+t); return 'ok'; } catch (e) { return 'EXCEÇÃO ' + e.message; } }, t));
await b.close();

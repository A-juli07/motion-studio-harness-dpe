// Foto rápida de uma página servida, com os erros de JS: confere se a tela renderizou igual ao sistema.
//   node telas/shot.mjs projetos/<nome> <pagina> [desktop|mobile] [espera_ms]  -> <projeto>/out/shots/<pagina>-<modo>.png
import fs from 'node:fs';
import path from 'node:path';
import { abrirNavegador } from '../motor/navegador.mjs';

const [proj, pag, modo = 'desktop', espera = '2500'] = process.argv.slice(2);
const RAIZ = path.resolve(proj);
const { ROTAS, AGORA, BASE, COOKIES, PUBLICAS = [] } = await import(path.join(RAIZ, 'telas', 'config.mjs'));
// BASE: servidor do próprio sistema (ex.: Next.js) em vez do serve.mjs; COOKIES: sessão fictícia [{name, value}], fora das PUBLICAS
const URL_BASE = process.env.BASE || BASE || 'http://127.0.0.1:' + (process.env.PORTA || 8790);
const url = Object.entries(ROTAS).find(([, p]) => p === pag)?.[0] || `/pages/${pag}.html`;
const b = await abrirNavegador();
const vp = modo === 'mobile' ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const ctx = await b.newContext({ ...vp, timezoneId: process.env.FUSO || 'America/Boa_Vista', locale: 'pt-BR' });
if (COOKIES && !PUBLICAS.includes(pag)) await ctx.addCookies(COOKIES.map(c => ({ url: URL_BASE, ...c })));
const page = await ctx.newPage();
if (AGORA) await page.clock.setFixedTime(new Date(AGORA));
const erros = [];
page.on('pageerror', e => erros.push('ERR ' + e.message.slice(0, 160)));
page.on('console', m => { if (m.type() === 'error') erros.push('console ' + m.text().slice(0, 160)); });
await page.goto(URL_BASE + url, { waitUntil: 'networkidle' }).catch(e => erros.push('goto ' + e.message));
await page.waitForTimeout(+espera);
await page.addStyleTag({ content: 'nextjs-portal{display:none!important}' }).catch(() => {});
const od = path.join(RAIZ, 'out', 'shots'); fs.mkdirSync(od, { recursive: true });
await page.screenshot({ path: path.join(od, `${pag}-${modo}.png`) });
console.log([...new Set(erros)].slice(0, 15).join('\n') || 'sem erros');
await b.close();

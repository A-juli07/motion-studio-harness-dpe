// Lista os elementos visíveis que casam com um seletor, com caixa e texto: serve para escolher camadas no config.mjs.
//   node telas/probe.mjs projetos/<nome> <pagina> <desktop|mobile> "<seletor CSS>" ["<js de ação>"]
import path from 'node:path';
import { abrirNavegador } from '../motor/navegador.mjs';

const [proj, pag, modo, sel, acao] = process.argv.slice(2);
const RAIZ = path.resolve(proj);
const { ROTAS, AGORA, BASE, COOKIES, PUBLICAS = [] } = await import(path.join(RAIZ, 'telas', 'config.mjs'));
// BASE: servidor do próprio sistema (ex.: Next.js) em vez do serve.mjs; COOKIES: sessão fictícia [{name, value}], fora das PUBLICAS
const URL_BASE = process.env.BASE || BASE || 'http://127.0.0.1:' + (process.env.PORTA || 8790);
const url = Object.entries(ROTAS).find(([, p]) => p === pag)?.[0];
const b = await abrirNavegador();
const vp = modo === 'mobile' ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 } };
const ctx = await b.newContext({ ...vp, timezoneId: process.env.FUSO || 'America/Boa_Vista' });
if (COOKIES && !PUBLICAS.includes(pag)) await ctx.addCookies(COOKIES.map(c => ({ url: URL_BASE, ...c })));
const page = await ctx.newPage();
if (AGORA) await page.clock.setFixedTime(new Date(AGORA));
await page.goto(URL_BASE + url, { waitUntil: 'networkidle' }); await page.waitForTimeout(2500);
if (acao) await page.evaluate(acao);
await page.waitForTimeout(800);
const r = await page.evaluate(s => [...document.querySelectorAll(s)].map(e => { const b = e.getBoundingClientRect(); return b.width * b.height > 0 ? `${Math.round(b.x)},${Math.round(b.y)} ${Math.round(b.width)}x${Math.round(b.height)}  ${e.tagName.toLowerCase()}.${[...e.classList].join('.')}  "${(e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 50)}"` : null }).filter(Boolean), sel);
console.log(r.join('\n')); await b.close();

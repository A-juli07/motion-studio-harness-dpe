// Captura as telas reais em camadas: <projeto>/assets/<cena>/{full,base,<camada>}.png + boxes.json
//   node telas/capture.mjs projetos/<nome> [cena ...]      (com telas/serve.mjs rodando; ASSETS=assets_antes p/ "antes")
// As cenas ficam em <projeto>/telas/config.mjs. Cada camada é recortada SÓ na área visível: esticar o que
// passa da borda deforma o texto (bug que já aconteceu). Depois rode telas/checar.mjs para conferir.
import fs from 'node:fs';
import path from 'node:path';
import { abrirNavegador } from '../motor/navegador.mjs';

const RAIZ = path.resolve(process.argv[2] || '.');
const { ROTAS, CENAS, ACOES, AGORA, FASE_ANIMACAO = 1500, BASE, COOKIES, PUBLICAS = [] } = await import(path.join(RAIZ, 'telas', 'config.mjs'));
// BASE: servidor do próprio sistema (ex.: Next.js) em vez do serve.mjs; COOKIES: sessão fictícia [{name, value}], fora das PUBLICAS
const URL_BASE = process.env.BASE || BASE || 'http://127.0.0.1:' + (process.env.PORTA || 8790);
const ROTA = Object.fromEntries(Object.entries(ROTAS).map(([u, p]) => [p, u]));
const FUSO = process.env.FUSO || 'America/Boa_Vista';

const browser = await abrirNavegador();
const alvo = process.argv.slice(3).length ? process.argv.slice(3) : Object.keys(CENAS);

for (const id of alvo) {
  const c = CENAS[id];
  const mob = c.modo === 'mobile';
  const ctx = await browser.newContext({ viewport: c.vp || (mob ? { width: 390, height: 844 } : { width: 1440, height: 900 }), deviceScaleFactor: mob ? 3 : 2,
    isMobile: mob, hasTouch: mob, timezoneId: FUSO, locale: 'pt-BR' });
  if (COOKIES && !PUBLICAS.includes(c.pag)) await ctx.addCookies(COOKIES.map(c => ({ url: URL_BASE, ...c })));
  const page = await ctx.newPage();
  // respostas só desta cena, por cima das fixtures: {'**/api/auth/me': {status: 401, body: '{}'}} (ex.: tela de login)
  for (const [padrao, r] of Object.entries(c.respostas || {}))
    await page.route(padrao, rota => rota.fulfill({ status: r.status || 200, contentType: r.tipo || 'application/json', body: r.body ?? '' }));
  // relógio congelado no dia fictício das telas: sem isso o JS mostra a data real ("Atendimentos de 22/11")
  if (AGORA) await page.clock.setFixedTime(new Date(AGORA));
  await page.goto(URL_BASE + ROTA[c.pag], { waitUntil: 'networkidle' });
  await page.waitForTimeout(2200);
  for (const a of c.acoes || []) { await page.evaluate(ACOES[a]); await page.waitForTimeout(900); }
  if (c.hover) { await page.hover(c.hover); await page.waitForTimeout(700); }
  // animações CSS paradas sempre na mesma fase (senão cada captura sai diferente)
  await page.evaluate(f => document.getAnimations().forEach(a => { a.pause(); a.currentTime = f; }), FASE_ANIMACAO);
  // some com o cursor do texto e animações
  // e com o indicador do Next em modo dev (nextjs-portal), que não existe no sistema em produção
  await page.addStyleTag({ content: '*{caret-color:transparent!important;transition:none!important;animation-play-state:paused!important}nextjs-portal{display:none!important}' });
  const dir = path.join(RAIZ, process.env.ASSETS || 'assets', id); fs.mkdirSync(dir, { recursive: true });
  // marca os elementos de cada camada/caixa
  const marcar = async (lista, attr) => page.evaluate(([lista, attr]) => lista.map(l => {
    let els = [...document.querySelectorAll(l.sel)].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; });
    if (l.txt) { const re = new RegExp('^\\s*' + l.txt); els = els.filter(e => re.test(e.innerText || '')); els.sort((a, b) => a.offsetWidth * a.offsetHeight - b.offsetWidth * b.offsetHeight); if (l.maior) els = els.filter(e => e.offsetWidth < 700).reverse(); }
    const e = els[l.n || 0]; if (!e) return { id: l.id, erro: 'não achou ' + l.sel };
    e.setAttribute(attr, l.id); const b = e.getBoundingClientRect();
    // recorta no que está visível: a captura só tem a área da janela, e esticar o resto deformaria o texto
    const x0 = Math.max(0, b.x), y0 = Math.max(0, b.y), x1 = Math.min(innerWidth, b.right), y1 = Math.min(innerHeight, b.bottom);
    return { id: l.id, x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }), [lista, attr]);
  const camadas = await marcar(c.camadas, 'data-camada');
  const caixas = await marcar(c.caixas || [], 'data-caixa');
  await page.screenshot({ path: path.join(dir, 'full.png') });
  if (c.camadas.length) {
    await page.addStyleTag({ content: '[data-camada]{visibility:hidden!important}' });
    await page.screenshot({ path: path.join(dir, 'base.png') });
    for (const l of camadas.filter(l => !l.erro)) {
      // mostra só esta camada (os filhos herdam o visible)
      await page.evaluate(id => { document.querySelectorAll(`[data-camada="${id}"]`).forEach(e => e.style.setProperty('visibility', 'visible', 'important')); }, l.id);
      const clip = { x: l.x, y: l.y, width: l.w, height: l.h };
      await page.screenshot({ path: path.join(dir, l.id + '.png'), clip });
      await page.evaluate(id => { document.querySelectorAll(`[data-camada="${id}"]`).forEach(e => e.style.removeProperty('visibility')); }, l.id);
    }
  }
  const vp = page.viewportSize();
  fs.writeFileSync(path.join(dir, 'boxes.json'), JSON.stringify({ w: vp.width, h: vp.height, dpr: mob ? 3 : 2, camadas, caixas }, null, 1));
  const erros = [...camadas, ...caixas].filter(l => l.erro).map(l => l.id + ': ' + l.erro);
  console.log(id, camadas.length, 'camadas', erros.length ? 'ERROS ' + erros.join('; ') : 'ok');
  await ctx.close();
}
await browser.close();

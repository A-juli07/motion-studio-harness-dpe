import { abrirNavegador } from 'file:///c:/Users/01693366207/Downloads/motion-studio-harness_oleno/motion-studio-harness/motor/navegador.mjs';
const out = process.argv[2];
const b = await abrirNavegador(['--force-color-profile=srgb']);
const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await p.goto('https://defensoria.rr.def.br/', { waitUntil: 'networkidle', timeout: 60000 });
await p.waitForTimeout(1200);
const el = p.getByText('Aceitar Todos', { exact: false }).first(); if (await el.count()) await el.click().catch(() => {});
await p.waitForTimeout(400);
await p.locator('#popup-close').click().catch(() => {});
await p.waitForTimeout(7000);            // some o aviso "cookies aceitos"
const h = await p.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < h; y += 900) { await p.evaluate(y => window.scrollTo(0, y), y); await p.waitForTimeout(250); }
await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(1500);
// três tentativas do topo (o carrossel gira); depois a página em faixas de 1080
for (let i = 0; i < 4; i++) { await p.screenshot({ path: `${out}/site_topo_${i}.png` }); await p.waitForTimeout(2300); }
for (let i = 1; i < 3; i++) { await p.evaluate(y => window.scrollTo(0, y), i * 1080); await p.waitForTimeout(900); await p.screenshot({ path: `${out}/site_faixa_${i}.png` }); }
await b.close(); console.log('ok', h);

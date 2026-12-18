// varre.mjs <projeto> [...]: abre o film.html e chama seek(t) de 0 até o fim, de 0,2 em 0,2 s, anotando qualquer erro
// (palavra não achada em q(), elemento que não existe etc.). Não grava imagem.
import path from 'node:path';
import { abrirNavegador } from 'file:///c:/Users/01693366207/Downloads/motion-studio-harness_oleno/motion-studio-harness/motor/navegador.mjs';
const browser = await abrirNavegador([]);
for (const proj of process.argv.slice(2)) {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } }); const erros = [];
  page.on('pageerror', e => erros.push('PAGE ERROR ' + e.message));
  await page.goto('file://' + path.join(path.resolve(proj), 'film.html')); await page.evaluate(() => window.ready).catch(e => erros.push('ready: ' + e.message));
  const r = await page.evaluate(() => { const out = []; const d = window.DURATION; if (typeof window.seek !== 'function') return { d, out: ['seek não existe'] };
    for (let t = 0; t < d; t += .2) { try { window.seek(t); } catch (e) { const m = t.toFixed(1) + 's ' + e.message; if (!out.some(o => o.split('s ')[1] === e.message)) out.push(m); } } return { d, out }; });
  console.log(path.basename(proj), 'dur', r.d, [...erros, ...r.out].length ? '\n  ' + [...erros, ...r.out].join('\n  ') : 'sem erros');
  await page.close();
}
await browser.close();

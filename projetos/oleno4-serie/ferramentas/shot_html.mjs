import { abrirNavegador } from 'file:///c:/Users/01693366207/Downloads/motion-studio-harness_oleno/motion-studio-harness/motor/navegador.mjs';
const [html, out, w, h] = process.argv.slice(2);
const b = await abrirNavegador(['--allow-file-access-from-files']); const p = await b.newPage({ viewport: { width: +w || 1920, height: +h || 1080 } });
await p.goto('file:///' + html.replace(/\\/g, '/')); await p.waitForTimeout(600); await p.screenshot({ path: out, fullPage: true }); await b.close();

// Confere as capturas de um projeto: cada camada PNG tem que ter a proporção da sua caixa (w×h × dpr).
// Proporção errada = texto esticado no vídeo (bug que já aconteceu quando a camada passava da borda).
//   node telas/checar.mjs projetos/<nome>
import fs from 'node:fs';
import path from 'node:path';

const RAIZ = path.resolve(process.argv[2] || '.');
const dimPNG = f => { const b = fs.readFileSync(f); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };
let erros = 0, n = 0;
for (const pasta of fs.readdirSync(RAIZ).filter(d => d.startsWith('assets'))) {
  for (const cena of fs.readdirSync(path.join(RAIZ, pasta))) {
    const bj = path.join(RAIZ, pasta, cena, 'boxes.json'); if (!fs.existsSync(bj)) continue;
    const bx = JSON.parse(fs.readFileSync(bj));
    for (const l of bx.camadas) {
      if (l.erro) { console.log(`ERRO ${pasta}/${cena}/${l.id}: ${l.erro}`); erros++; continue; }
      const [w, h] = dimPNG(path.join(RAIZ, pasta, cena, l.id + '.png')); n++;
      const ew = l.w * bx.dpr, eh = l.h * bx.dpr;
      // até 1 px CSS (ou 1%) é arredondamento de caixa fracionária; o bug de esticar dá dezenas de px
      const tol = v => Math.max(bx.dpr + 1, v * .01);
      if (Math.abs(w - ew) > tol(ew) || Math.abs(h - eh) > tol(eh)) { console.log(`ESTICA ${pasta}/${cena}/${l.id}: png ${w}x${h}, caixa ${ew.toFixed(0)}x${eh.toFixed(0)}`); erros++; }
      if (l.w < 1 || l.h < 1) { console.log(`VAZIA ${pasta}/${cena}/${l.id}`); erros++; }
    }
  }
}
console.log(`${n} camadas conferidas, ${erros} problema(s)`); process.exit(erros ? 1 : 0);

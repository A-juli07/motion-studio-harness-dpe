// lista os textos visíveis (literais com letras) de cada cena pedida: node textos.mjs <film.html> <cena...>
import fs from 'node:fs';
const [, , arq, ...cenas] = process.argv;
const L = fs.readFileSync(arq, 'utf8').split(/\r?\n/);
for (const c of cenas) {
  const ini = L.findIndex(l => new RegExp("^\\s*(//.*)?$").test('') && l.includes("'" + c + "'") && /S\[|F\[|cena\(|const s\s*=|sc\s*=/.test(l));
  if (ini < 0) { console.log('##', c, 'NAO ACHEI'); continue; }
  let fim = ini + 1; while (fim < L.length && !/^\s*\/\/ \d+b?c? · |^\s*\/\/ ?=+|^\s*\/\/ \d+/.test(L[fim]) && fim - ini < 90) fim++;
  const txt = L.slice(ini, fim).join('\n');
  const lits = [...txt.matchAll(/(['"`])((?:(?!\1)[^\\\n]|\\.)*?)\1/g)].map(m => m[2]).filter(s => /[A-Za-zÀ-ú]{3}/.test(s) && /[ À-ú·%$0-9]/.test(s) && !/^[a-z-]+$/.test(s) && !/^(left|top|width|height|position|font|opacity|transform|background|border|color|display)/.test(s));
  console.log('##', c, `(linhas ${ini + 1}-${fim})`); console.log(lits.map(s => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 160)).filter(s => s.trim().length > 2).join(' | '));
}

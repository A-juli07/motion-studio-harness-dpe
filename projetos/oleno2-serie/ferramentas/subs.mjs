// subs.mjs <arquivo> <json com [[de, para], ...]>: cada "de" tem de aparecer exatamente uma vez.
import fs from 'node:fs';
const [arq, js] = process.argv.slice(2); let s = fs.readFileSync(arq, 'utf8');
for (const [de, para] of JSON.parse(fs.readFileSync(js, 'utf8'))) { const n = s.split(de).length - 1; if (n !== 1) throw new Error(`${arq}: "${de.slice(0, 60)}" aparece ${n} vezes`); s = s.replace(de, () => para); }
fs.writeFileSync(arq, s); console.log('ok', arq);

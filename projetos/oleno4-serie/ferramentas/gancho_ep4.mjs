// Troca a cena 19_gancho do ep. 4 e os efeitos dela na trilha.
// uso: node gancho_ep4.mjs <pasta do ep4> <arquivo com a cena nova>
import fs from 'node:fs';
import path from 'node:path';
const [DIR, arqCena] = process.argv.slice(2);
const NOVA = fs.readFileSync(arqCena, 'utf8');

const fh = path.join(DIR, 'film.html');
let h = fs.readFileSync(fh, 'utf8');
const a = h.indexOf('// 19 · gancho'), b = h.indexOf('const regua=montarRegua');
if (a < 0 || b < 0 || b < a) throw new Error('não achei a cena 19 no film.html');
h = h.slice(0, a) + NOVA + h.slice(b);
const velho = "fim:['19_gancho','agora',0]";
if (!h.includes(velho)) throw new Error('não achei o fim da régua');
h = h.split(velho).join("fim:['19_gancho','mas',.1]");
fs.writeFileSync(fh, h, 'utf8');

const ft = path.join(DIR, 'trilha.mjs');
let t = fs.readFileSync(ft, 'utf8');
const c = t.indexOf("    whoosh(q('19_gancho'");
if (c < 0) throw new Error('não achei os efeitos do gancho na trilha');
t = t.slice(0, c) + "    sweep(q('19_gancho', 'foi') - .15, q('19_gancho', 'estao') + .3, 300, 2600, .05); impact(q('19_gancho', 'estao') + 1.5, .55); } });\n";
fs.writeFileSync(ft, t, 'utf8');
console.log('cena 19 e trilha do ep. 4 atualizadas');

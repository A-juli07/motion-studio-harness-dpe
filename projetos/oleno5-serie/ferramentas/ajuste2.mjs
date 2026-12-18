// 2ª revisão do ep. 5: a linha de base dos gráficos só aparece junto com as barras.
import fs from 'node:fs';
const arq = process.argv[2]; let s = fs.readFileSync(arq, 'utf8'); let n = 0;
const tr = (a, b) => { if (!s.includes(a)) throw new Error('não achei: ' + a.slice(0, 70)); s = s.replace(a, () => b); n++; };
tr('<div class="abs" style="left:950px;top:${BY}px;width:830px;height:3px;background:rgba(242,239,230,.45)"></div>', '<div class="abs bl" style="left:950px;top:${BY}px;width:830px;height:3px;background:rgba(242,239,230,.45)"></div>');
tr("nv=$(sc,'.nv'),pc=$(sc,'.pc'),cl=$(sc,'.cres .mk');", "nv=$(sc,'.nv'),pc=$(sc,'.pc'),cl=$(sc,'.cres .mk'),bl=$(sc,'.bl');");
tr("TA=[qf(f,'dois')-.1,qf(f,'dois',2)-.1];", "TA=[qf(f,'dois')-.1,qf(f,'dois',2)-.1];O(bl,E.o3(P(lt,T0[0]-.3,.4)));");
tr('<div class="abs" style="left:120px;top:${BY}px;width:800px;height:3px;background:rgba(242,239,230,.45)"></div>', '<div class="abs bl" style="left:120px;top:${BY}px;width:800px;height:3px;background:rgba(242,239,230,.45)"></div>');
tr("el=ED.map((_,i)=>$(sc,'.el'+i));", "el=ED.map((_,i)=>$(sc,'.el'+i)),bl=$(sc,'.bl');");
tr("ED.forEach((_,i)=>{const t0=qf(f,'quatro')-.2+i*.16;", "O(bl,E.o3(P(lt,qf(f,'quatro')-.4,.4)));ED.forEach((_,i)=>{const t0=qf(f,'quatro')-.2+i*.16;");
fs.writeFileSync(arq, s); console.log('trocas', n);

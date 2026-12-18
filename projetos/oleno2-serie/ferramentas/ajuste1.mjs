// Ajustes de layout da 1ª revisão do ep. 5 (trocas exatas de texto no film.html).
import fs from 'node:fs';
const arq = process.argv[2]; let s = fs.readFileSync(arq, 'utf8'); let n = 0;
const tr = (a, b) => { if (!s.includes(a)) throw new Error('não achei: ' + a.slice(0, 70)); s = s.replace(a, b); n++; };
// 02: gráfico maior
tr("const BY=870,HM=560,MX=15760,CL=[[2022,6621,1060,'seis','var(--acento)','var(--papel)'],[2026,15760,1440,'quinze','var(--ouro)','var(--ouro)']];",
   "const BY=880,HM=620,MX=15760,W=290,CL=[[2022,6621,1010,'seis','var(--acento)','var(--papel)'],[2026,15760,1430,'quinze','var(--ouro)','var(--ouro)']];");
tr('<div class="abs" style="left:980px;top:${BY}px;width:780px;height:3px;background:rgba(242,239,230,.45)"></div>\n   ${CL.map', '<div class="abs" style="left:950px;top:${BY}px;width:830px;height:3px;background:rgba(242,239,230,.45)"></div>\n   ${CL.map');
tr('style="left:${x}px;top:${BY-h}px;width:230px;height:${h}px;background:${cb}', 'style="left:${x}px;top:${BY-h}px;width:${W}px;height:${h}px;background:${cb}');
tr('style="left:${x-100}px;width:430px;text-align:center;top:${BY-h-112}px;font-size:92px', 'style="left:${x-80}px;width:${W+160}px;text-align:center;top:${BY-h-128}px;font-size:108px');
tr('style="left:${x}px;width:230px;text-align:center;top:${BY+14}px;font-size:54px">${mk(a)}', 'style="left:${x}px;width:${W}px;text-align:center;top:${BY+12}px;font-size:60px">${mk(a)}');
tr('<div class="abs nv" style="left:1290px;top:${BY-h0-2}px;width:380px;height:4px">\n     <div style="position:absolute;left:0;top:0;width:150px;border-top:4px dashed rgba(242,239,230,.7)"></div>\n     <div style="position:absolute;left:150px;top:0;width:230px;border-top:4px dashed rgba(11,77,53,.85)"></div></div>',
   '<div class="abs nv" style="left:1300px;top:${BY-h0-2}px;width:420px;height:4px">\n     <div style="position:absolute;left:0;top:0;width:130px;border-top:4px dashed rgba(242,239,230,.7)"></div>\n     <div style="position:absolute;left:130px;top:0;width:290px;border-top:4px dashed rgba(11,77,53,.85)"></div></div>');
tr('<div class="abs cres" style="left:130px;top:530px">', '<div class="abs cres" style="left:130px;top:520px">');
tr('<div class="t" style="font-size:52px;margin-top:4px">${mk(\'de crescimento\')}</div>', '<div class="t" style="font-size:64px;margin-top:4px">${mk(\'de crescimento\')}</div>');
// 05: foto, documentos e edições maiores
tr("fb=foto(sc,'existir_doc',0,0,900,1080,'40% 40%','fade-r')", "fb=foto(sc,'existir_doc',0,0,900,1080,'14% 40%','fade-r')");
tr('<div class="abs dcs" style="left:960px;top:486px;width:860px;height:240px">', '<div class="abs dcs" style="left:960px;top:470px;width:860px;height:240px">');
tr('<div class="abs eds" style="left:960px;top:780px;width:900px"><div style="display:flex;align-items:baseline;gap:18px"><span class="num n3" style="font-size:96px;line-height:1;color:var(--ouro)">3</span><span class="t" style="font-size:50px">${mk(\'edições\')}</span></div>\n     <div class="chs" style="margin-top:16px;white-space:nowrap">${[\'abr/2025 · Boa Vista\',\'out/2025 · Rorainópolis\',\'abr/2026 · Boa Vista\'].map(c=>`<span class="chip" style="font-size:25px;padding:10px 16px;margin:0 8px 0 0">${c}</span>`).join(\'\')}</div></div>',
   '<div class="abs eds" style="left:960px;top:738px;width:900px"><div style="display:flex;align-items:baseline;gap:18px"><span class="num n3" style="font-size:100px;line-height:1;color:var(--ouro)">3</span><span class="t" style="font-size:54px">${mk(\'edições\')}</span></div>\n     <div class="chs" style="margin-top:14px;width:900px">${[\'abr/2025 · Boa Vista\',\'out/2025 · Rorainópolis\',\'abr/2026 · Boa Vista\'].map(c=>`<span class="chip" style="font-size:31px;padding:10px 20px;margin:0 12px 12px 0">${c}</span>`).join(\'\')}</div></div>');
tr('.docc b{position:absolute;left:20px;right:14px;bottom:20px;font-size:29px;', '.docc b{position:absolute;left:20px;right:10px;bottom:20px;font-size:31px;');
// 06: kicker e selo do INSS
tr("const tit=titulo(sc,130,110,900,'2025 · com o INSS',['Mutirão','<em>Previdenciário</em>'],104,\n    `<div class=\"chs\" style=\"margin-top:34px\">", "const tit=titulo(sc,130,110,900,'Em 2025',['Mutirão','<em>Previdenciário</em>'],104,\n    `<div class=\"pill pin\" style=\"margin-top:26px;font-size:32px\">com o INSS</div><div class=\"chs\" style=\"margin-top:26px\">");
tr("const ch=$$(sc,'.chs .chip'),lk=$(sc,'.lgs .mk'),lg=$$(sc,'.lug');", "const ch=$$(sc,'.chs .chip'),lk=$(sc,'.lgs .mk'),lg=$$(sc,'.lug'),pin=$(sc,'.pin');");
tr("rev(tit.k,P(lt,qf(f,'inss')-.2,.6),130);tit.tt.forEach", "rev(tit.k,P(lt,-.3,.6),130);pop(pin,lt,qf(f,'inss')-.2);tit.tt.forEach");
tr('<div class="abs lgs" style="left:130px;top:590px;width:900px">', '<div class="abs lgs" style="left:130px;top:650px;width:900px">');
// 07: nomes numa linha
tr('<div class="t" style="font-size:56px">${n}</div></div>`).join(\'\'));\n  const ts=PR.map', '<div class="t" style="font-size:49px;white-space:nowrap">${n}</div></div>`).join(\'\'));\n  const ts=PR.map');
// 09–12: linhas maiores; 2026 com o total à esquerda
tr("RH=n>4?62:n>3?98:118,FS=n>4?30:38,MAXV=270;", "RH=n>4?64:n>3?104:122,FS=n>4?33:42,MAXV=270;");
tr("['Sem Fronteiras','dezembro · 1ª edição, casais migrantes',198,['sem']]", "['Sem Fronteiras','dezembro · casais migrantes',198,['sem']]");
tr("montar:sc=>{const BY=800,HM=470,X0=1090,DX=196,W=150;", "montar:sc=>{const BY=820,HM=520,X0=1170,DX=178,W=140;");
tr('<div class="abs sm" style="left:${X0}px;top:914px;display:flex;align-items:baseline;gap:20px;white-space:nowrap"><span class="num" style="font-size:84px;line-height:1;color:var(--ouro)">1.873</span><span class="t" style="font-size:44px">casamentos na gestão</span></div>',
   '<div class="abs sm" style="left:114px;top:800px;display:flex;align-items:baseline;gap:24px;white-space:nowrap"><span class="num" style="font-size:150px;line-height:1;letter-spacing:-.02em;color:var(--ouro)">1.873</span><span class="t" style="font-size:52px">casamentos<br>na gestão</span></div>');
tr("w1:['quatrocentos'],fim:1.0,top:360,", "w1:['quatrocentos'],fim:1.0,top:340,");
// 13: rótulo de baixo maior
tr('<div style="font-size:28px;margin-top:8px;color:rgba(242,239,230,.8)">${b}</div>', '<div style="font-size:30px;margin-top:8px;color:rgba(242,239,230,.85)">${b}</div>');
// 14: barras das edições
tr('top:${BY-h-56}px;font-size:44px;line-height:1.1;color:var(--ouro)">${v}</div>', 'top:${BY-h-62}px;font-size:50px;line-height:1.1;color:var(--ouro)">${v}</div>');
tr('top:${BY+12}px;font-size:27px;font-weight:600;color:rgba(242,239,230,.85)">${i+1}ª edição</div>', 'top:${BY+12}px;font-size:30px;font-weight:600;color:rgba(242,239,230,.9)">${i+1}ª edição</div>');
fs.writeFileSync(arq, s); console.log('trocas', n);

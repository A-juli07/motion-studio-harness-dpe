// Versão 3: tira do film.html e da trilha de cada parte as cenas que saíram (passagens de ano e CONDEGE nos anos),
// ajusta resumos e réguas e cria o bloco do CONDEGE no comparativo. Rodar UMA vez: node projetos/oleno5-serie/ferramentas/cenas_v3.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const PROJ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const ler = (ep, a) => fs.readFileSync(path.join(PROJ, ep, a), 'utf8'), gravar = (ep, a, s) => fs.writeFileSync(path.join(PROJ, ep, a), s);
function tiraBlocos(s, nomes) { let ls = s.split('\n');
  for (const n of nomes) { const i = ls.findIndex(l => l.includes(`const f='${n}'`)); if (i < 0) throw new Error('bloco não achado: ' + n);
    let a = i; if (ls[i - 1].startsWith('//')) a = i - 1;
    let b = i + 1; while (b < ls.length && !(ls[b].startsWith('// ') || ls[b].startsWith('(()=>{const f=') || /^(const regua=|iniciar\(|montar\(|function placar|placar\()/.test(ls[b]))) b++;
    ls.splice(a, b - a); }
  return ls.join('\n'); }
function troca(s, pares, onde) { for (const [a, b] of pares) { const n = s.split(a).length - 1; if (n !== 1) throw new Error(`${onde}: esperava 1 ocorrência, achei ${n}: ${a.slice(0, 70)}`); s = s.replace(a, () => b); } return s; }
function trilha(ep, saem, pares = []) { let ls = ler(ep, 'trilha.mjs').split('\n'); const tem = l => saem.some(n => l.includes(`'${n}'`) && !l.includes('cortesRegua') && !l.includes('mioloAte'));
  const fechava = ls.some(l => tem(l) && l.trimEnd().endsWith('} });')); ls = ls.filter(l => !tem(l)); while (ls.length && !ls[ls.length - 1].trim()) ls.pop();
  let s = ls.join('\n'); if (fechava) s += ' } });'; s = troca(s, pares, ep + '/trilha.mjs'); gravar(ep, 'trilha.mjs', s + '\n'); console.log('trilha ok', ep); }
const tiles4 = `<div class="abs tile\${i}" style="left:\${112+i*430}px;top:470px;width:400px;height:360px;`;

// ---------- ep0 ----------
gravar('oleno5-ep0-abertura', 'film.html', tiraBlocos(ler('oleno5-ep0-abertura', 'film.html'), ['08_transicao']));
trilha('oleno5-ep0-abertura', ['08_transicao']);
// ---------- ep1 ----------
{ const ep = 'oleno5-ep1-2023'; let s = tiraBlocos(ler(ep, 'film.html'), ['06_condege', '12_gancho']);
  s = troca(s, [
   [`['3','resoluções','tres',1],['Condege','presidência nacional','presidencia'],['1.654'`, `['3','resoluções','tres',1],['1.654'`],
   [`<div class="abs tile\${i}" style="left:\${112+i*344}px;top:470px;width:320px;height:360px;`, tiles4],
   [`[B['06_condege']-AN,mx(4),'MAI'],`, ``],
   [`[qq('11_placar','resumo'),mx(11),'DEZ'],[qq('12_gancho','segundo'),yx(0),'2024']];`, `[qq('11_placar','resumo'),mx(11),'DEZ']];`],
   [`const tf=q('12_gancho','estrutura')+1.6;`, `const tf=1e9;`]], ep); gravar(ep, 'film.html', s);
  trilha(ep, ['06_condege', '12_gancho'], [[`'04_revisao', '06_condege', '07_liberdade'`, `'04_revisao', '07_liberdade'`], [`[['lei'], ['revisao'], ['tres', 1], ['presidencia'], ['mil', 1]]`, `[['lei'], ['revisao'], ['tres', 1], ['mil', 1]]`]]); }
// ---------- ep2 ----------
{ const ep = 'oleno5-ep2-2024'; let s = tiraBlocos(ler(ep, 'film.html'), ['05_convenio_condege', '08_todos_os_cantos', '09_reconducao', '18_gancho']);
  s = troca(s, [
   [`['3','novas parcerias','parcerias']`, `['2','novas parcerias','parcerias']`],
   [`[B['05_convenio_condege']-AN,mx(3),'ABR']`, `[B['06_revisao']-AN,mx(3),'ABR']`],
   [`[qq('17_placar','resumo'),mx(11),'DEZ'],[qq('18_gancho','dois'),yx(0),'2025']];`, `[qq('17_placar','resumo'),mx(11),'DEZ']];`],
   [`const tf=q('18_gancho','anos')+1.4;`, `const tf=1e9;`]], ep); gravar(ep, 'film.html', s);
  trilha(ep, ['05_convenio_condege', '08_todos_os_cantos', '09_reconducao', '18_gancho'], [[`'03_receita', '05_convenio_condege', '07_mutirao'`, `'03_receita', '06_revisao', '07_mutirao'`]]); }
// ---------- ep3 ----------
{ const ep = 'oleno5-ep3-2025'; let s = tiraBlocos(ler(ep, 'film.html'), ['06_condege_sede', '06b_condege_espaco', '07_condege_legado', '07b_condege_articulacao', '14_gancho']);
  s = troca(s, [
   [`['4,83%','revisão anual','revisao'],['Sede','do Condege em Brasília','sede'],['847'`, `['4,83%','revisão anual','revisao'],['847'`],
   [`<div class="abs tile tile\${i}" style="left:\${112+i*430}px;top:470px;width:400px;height:360px">`, `<div class="abs tile tile\${i}" style="left:\${112+i*574}px;top:470px;width:548px;height:360px">`],
   [`fim:['14_gancho','carreiras',1.4],`, `fim:['13_placar','inclusao',99],`],
   [`[B['06_condege_sede']-AN,mx(5),'JUN'],[B['07_condege_legado'],null,''],`, ``],
   [`[qq('13_placar','resumo'),mx(11),'DEZ'],[qq('14_gancho','dois'),yx(0),'2026']]});`, `[qq('13_placar','resumo'),mx(11),'DEZ']]});`]], ep); gravar(ep, 'film.html', s);
  trilha(ep, ['06_condege_sede', '06b_condege_espaco', '07_condege_legado', '07b_condege_articulacao', '14_gancho'],
   [[`'04_revisao', '06_condege_sede', '08_mutirao'`, `'04_revisao', '08_mutirao'`], [`[['predio'], ['revisao'], ['sede'], ['oitocentos']]`, `[['predio'], ['revisao'], ['oitocentos']]`]]); }
// ---------- ep4 ----------
{ const ep = 'oleno5-ep4-2026'; let s = tiraBlocos(ler(ep, 'film.html'), ['19_gancho']);
  s = troca(s, [[`fim:['19_gancho','mas',.1],`, `fim:['18_placar','conectada',99],`]], ep); gravar(ep, 'film.html', s); trilha(ep, ['19_gancho']); }
// ---------- ep5 ----------
{ const ep = 'oleno5-ep5-itinerante'; gravar(ep, 'film.html', tiraBlocos(ler(ep, 'film.html'), ['15_gancho'])); trilha(ep, ['15_gancho']); }
// ---------- ep6: resumo sem o Condege + bloco do Condege ----------
{ const ep = 'oleno5-ep6-comparativo'; let s = ler(ep, 'film.html');
  const BLOCO = `// 10b · CONDEGE (bloco único, no fim): dois mandatos
(()=>{const f='10b_condege',sc=S[f];
  const fp=fotoDir(sc,'condege_reuniao','50% 40%',1000);
  const tit=titulo(sc,130,150,860,'Atuação nacional',['Dois mandatos','à frente do <em>Condege</em>'],92,
   \`<div class="an" style="margin-top:44px;display:flex;align-items:center;gap:20px"><span class="num a0" style="font-size:76px">2023</span>
     <i class="tr" style="display:block;width:170px;height:5px;border-radius:3px;background:var(--acento);transform-origin:0 50%"></i><span class="num a1" style="font-size:76px;color:var(--ouro)">2025</span></div>
    <img class="lg" src="img/logo-condege-branco.png" style="display:block;margin-top:56px;width:640px">\`);
  const a0=$(sc,'.a0'),a1=$(sc,'.a1'),tr=$(sc,'.tr'),lg=$(sc,'.lg');
  F[f]=lt=>{entrada(sc,lt,'circ');T(fp,\`scale(\${L(1.1,1,E.o3(C(lt/9)))})\`);titUpd(tit,lt,qf(f,'presidiu')-.5);
    pop(a0,lt,qf(f,'dois',1)-.15);T(tr,\`scaleX(\${E.o3(P(lt,qf(f,'dois',1)+.4,qf(f,'dois',2)-qf(f,'dois',1)-.3))})\`);pop(a1,lt,qf(f,'dois',2)-.1);
    const pl=E.o3(P(lt,qf(f,'conselho')-.3,.7));O(lg,pl);T(lg,\`translateY(\${(1-pl)*26}px)\`)};})();

// 10c · CONDEGE: o que mudou no conselho
(()=>{const f='10c_condege_legado',sc=S[f];selo(sc,1150,-140,1000,.26);
  const tit=titulo(sc,130,130,1200,'Condege · dois mandatos',['O que mudou no <em>conselho</em>'],80);
  const IT=[['Estatuto atualizado','estatuto'],['CNPJ regularizado','cnpj'],['Conta bancária própria','conta'],['Financiamento compartilhado','financiamento']];
  H(sc,IT.map(([n],i)=>\`<div class="abs tile it\${i}" style="left:\${130+i*415}px;top:400px;width:385px;height:380px">
     <div class="num" style="font-size:96px;color:var(--ouro);line-height:1">\${i+1}</div>
     <div style="height:3px;width:56px;background:var(--acento);margin-top:26px"></div>
     <div class="t" style="font-size:44px;margin-top:22px">\${n}</div></div>\`).join('')+\`<div class="abs cap fin" style="left:130px;top:830px">entre as Defensorias de todo o país</div>
   <img class="abs lg" src="img/logo-condege-branco.png" style="left:1400px;top:150px;width:390px">\`);
  const its=IT.map((_,i)=>$(sc,'.it'+i)),fin=$(sc,'.fin'),lg=$(sc,'.lg');
  F[f]=lt=>{entrada(sc,lt,'cima');titUpd(tit,lt);O(lg,E.o3(P(lt,.2,.6)));
    IT.forEach(([,w],i)=>{const t0=qf(f,w)-.3,p=spr(lt-t0,11,.55);V(its[i],lt>=t0);T(its[i],\`translateY(\${(1-p)*260}px) scale(\${L(.9,1,C(p))})\`)});
    O(fin,E.o3(P(lt,qf(f,'entre')-.2,.5)))};})();

// 10d · CONDEGE: Plano Nacional e sede definitiva
(()=>{const f='10d_condege_plano',sc=S[f];selo(sc,-320,380,900,.24);
  H(sc,\`<div class="abs c1" style="left:130px;top:170px;width:880px">
    <div class="k">\${mk('Com o Ministério da Justiça')}</div>
    <div class="t" style="font-size:88px;margin-top:16px">\${mk('Defensoria em')}<br>\${mk('<em>Todos os Cantos</em>')}</div>
    <div class="d pn" style="margin-top:28px">Plano Nacional · lançado em 20/05/2024</div>
    <div class="pontos" style="margin-top:46px;width:760px">\${Array.from({length:27},()=>'<i style="display:inline-block;width:18px;height:18px;border-radius:50%;margin:0 10px 10px 0;background:rgba(242,239,230,.18)"></i>').join('')}
      <div class="cap pc" style="font-size:24px;margin-top:8px">para levar a Defensoria a quem ainda não tem acesso</div></div></div>
   <i class="abs dv" style="left:1060px;top:190px;width:3px;height:620px;background:rgba(191,242,211,.45);display:block;transform-origin:50% 0"></i>
   <div class="abs c2" style="left:1130px;top:170px;width:700px">
    <div class="k k2">\${mk('Brasília')}</div>
    <div class="t t2" style="font-size:88px;margin-top:16px">\${mk('Sede')}<br>\${mk('<em>definitiva</em>')}</div>
    <div class="pill ps" style="margin-top:40px;font-size:32px">Inaugurada em 23 de junho de 2025</div>
    <img class="lg" src="img/logo-condege-branco.png" style="display:block;margin-top:70px;width:460px"></div>\`);
  const k1=$(sc,'.c1 .k .mk'),t1=$$(sc,'.c1 .t .mk'),pn=$(sc,'.pn'),pts=$$(sc,'.pontos i'),pc=$(sc,'.pc'),dv=$(sc,'.dv'),k2=$(sc,'.k2 .mk'),t2=$$(sc,'.t2 .mk'),ps=$(sc,'.ps'),lg=$(sc,'.lg');
  F[f]=lt=>{entrada(sc,lt,'dir');rev(k1,P(lt,-.3,.6),130);t1.forEach((e,i)=>rev(e,P(lt,qf(f,'plano')-.35+i*.4,.7),140));O(pn,E.o3(P(lt,qf(f,'lancou')-.2,.5)));
    const tp=qf(f,'todos')-.2;pts.forEach((e,i)=>{const p=E.o3(P(lt,tp+i*.05,.25));e.style.background=p>0?\`rgba(246,196,69,\${L(.18,1,p)})\`:'rgba(242,239,230,.18)';T(e,\`scale(\${1+.4*Math.sin(Math.PI*p)})\`)});
    O(pc,E.o3(P(lt,qf(f,'cantos')+.2,.5)));
    const tb=qf(f,'brasilia');T(dv,\`scaleY(\${E.o3(P(lt,tb-.6,.6))})\`);rev(k2,P(lt,tb-.3,.6),130);t2.forEach((e,i)=>rev(e,P(lt,qf(f,'sede')-.5+i*.35,.7),140));pop(ps,lt,qf(f,'inaugurou')-.1);
    const pl=E.o3(P(lt,qf(f,'definitiva')+.3,.6));O(lg,pl);T(lg,\`translateY(\${(1-pl)*24}px)\`)};})();

`;
  s = troca(s, [
   [`[['7','leis sancionadas','sete'],['4','prédios inaugurados','quatro',1],['2','mandatos à frente do Condege','dois']]`, `[['7','leis sancionadas','sete'],['4','prédios inaugurados','quatro',1]]`],
   [`// 11 · encerramento\n`, BLOCO + `// 11 · encerramento\n`],
   [`<img src="fotos/oleno_2026_mesa.jpg"></div>`, `<img src="fotos/oleno_2026_mesa.jpg"><img src="fotos/condege_reuniao.jpg"><img src="img/logo-condege-branco.png"></div>`]], ep); gravar(ep, 'film.html', s);
  let t = ler(ep, 'trilha.mjs'); t = troca(t, [
   [`[['sete'], ['quatro', 1], ['dois']].forEach(([w, n], i) => bell(q('09_obras', w, n || 0) - .2, [74, 79, 83][i], .07, 1.4));`,
    `[['sete'], ['quatro', 1]].forEach(([w, n], i) => bell(q('09_obras', w, n || 0) - .2, [74, 79][i], .07, 1.4));`],
   [`    whoosh(q('11_encerramento', 'uma') - .3, .6, .14);`,
    `    whoosh(q('10b_condege', 'presidiu') - .3, .4, .12); tick(q('10b_condege', 'dois', 1) - .15, 2200, .08); tick(q('10b_condege', 'dois', 2) - .1, 2500, .08);
    ['estatuto', 'cnpj', 'conta', 'financiamento'].forEach((w, i) => tick(q('10c_condege_legado', w) - .3, 2200 + i * 150, .09));
    for (let i = 0; i < 27; i++) tick(q('10d_condege_plano', 'todos') - .2 + i * .05, 2400 + i * 30, .025); whoosh(q('10d_condege_plano', 'brasilia') - .3, .35, .12);
    whoosh(q('11_encerramento', 'uma') - .3, .6, .14);`]], ep + '/trilha.mjs'); gravar(ep, 'trilha.mjs', t); console.log('trilha ok', ep); }
console.log('cenas ok');

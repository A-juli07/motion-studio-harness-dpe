// Motor VERTICAL 9:16 (1080×1920) para passo a passo no celular (WhatsApp/stories): título em cima e um celular
// grande no centro, trocando de tela e acendendo caixas nas palavras medidas. Mesmo formato de spec.js do motor 16:9,
// mas só cenas com `celular` ({tela|html, trocas:[[captura,palavra]], rings:[[caixa,palavra]]}).
//   SPEC = {cores, logo, abertura:{fala, linhas, celular?}, fecho:{fala, linhas, gatilhos, sublinhar}, cenas:[{fala, kicker, titulo, celular}]}
(function(){
const SP=window.SPEC, R=document.documentElement.style;
const cor=Object.assign({fundo1:'#1d4a35',fundo2:'#123826',fundo3:'#0b2418',acento:'#8CCCA8',acentoTexto:'#2C7A5B',papel:'#f5f7f6',texto:'#0F2E22'},SP.cores||{});
R.setProperty('--sol',cor.acento);R.setProperty('--papel',cor.papel);
document.head.insertAdjacentHTML('beforeend',`<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;overflow:hidden;background:${cor.fundo3}}
body{font-family:"Segoe UI",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
#stage{position:absolute;inset:0;overflow:hidden}
.scene{position:absolute;inset:0;overflow:hidden;display:none}
.fundo{position:absolute;inset:0;background:linear-gradient(170deg,${cor.fundo1} 0%,${cor.fundo2} 50%,${cor.fundo3} 100%)}
.cap{position:absolute;left:80px;right:80px;top:120px}
.cap .k{font-weight:700;font-size:30px;letter-spacing:.2em;text-transform:uppercase;color:${cor.acento};margin-bottom:16px}
.cap .t{font-family:Georgia,serif;font-size:92px;color:#fff;line-height:1.05;letter-spacing:-.015em}
.cap .t em{color:${cor.acento};font-style:italic}
.passo{position:absolute;right:80px;top:118px;font-family:Georgia,serif;font-size:120px;color:rgba(255,255,255,.14)}
</style>`);
const ORD=[SP.abertura.fala,...SP.cenas.map(c=>c.fala),SP.fecho.fala];
const S={};ORD.forEach(k=>{const s=document.createElement('section');s.className='scene';s.id='c'+k;document.getElementById('stage').appendChild(s);S[k]=s});
const qf=(f,w,n)=>q(f,w,n||0)-B[f];
const cx=b=>{if(typeof b!=='string')return b;const [k,i]=b.split(':');const r=[...BOX[k].camadas,...(BOX[k].caixas||[])].find(l=>l.id===i);if(!r)throw new Error('caixa '+b);return r};
// celular grande: 420×874 a 1,55 → 651×1355, centrado, com o topo visual em y=470
function fone(sc,c){const ph=celular(sc,330,710,1.55);const tl=$(ph,'.tela');
  const im=k=>{const i=imgTela(tl,k);i.style.width='390px';i.style.height='844px';return i};
  let base;if(c.html){base=document.createElement('div');base.style.cssText='position:absolute;inset:0';base.innerHTML=c.html;tl.appendChild(base)}else base=im(c.tela);
  return {ph,trocas:(c.trocas||[]).map(([k,w])=>({img:im(k),w})),rings:(c.rings||[]).map(([b,w])=>{const r=ringAt(tl,cx(b),4);r.style.zIndex=30;return {r,w}})}}
function foneUpd(o,f,lt,entra){if(entra){const e=spr(lt+.4,10,.7);T(o.ph,`translateY(${(1-e)*1300}px) scale(1.55)`)}
  o.trocas.forEach(({img,w})=>{const x=qf(f,w);V(img,lt>=x);img.style.clipPath=`inset(0 0 ${(1-E.o4(P(lt,x,.35)))*100}% 0)`});
  o.rings.forEach(({r,w})=>ringUpd(r,lt,qf(f,w),1.4))}

// cenas: título + número do passo + celular (o celular já está no lugar; só a 1ª cena faz ele entrar)
const CN=SP.cenas.map((c,i)=>{const sc=S[c.fala];sc.innerHTML=`<div class="fundo"></div>`;
  const cap=document.createElement('div');cap.className='cap';cap.innerHTML=`<div class="k">${mk(c.kicker||'')}</div><div class="t">${mk(c.titulo||'')}</div>`;sc.appendChild(cap);
  return {c,sc,cap,f:fone(sc,c.celular),entra:i===0}});
function cenaUpd(o,lt){rev($(o.cap,'.k .mk'),P(lt,-.25,.6),130);rev($(o.cap,'.t .mk'),P(lt,-.15,.7),130);foneUpd(o.f,o.c.fala,lt,o.entra)}

// abertura (fundo claro, logo + frase) e fecho
function logoImg(x,y,larg){return `<img class="lgimg" src="${SP.logo.src}" style="position:absolute;left:${x}px;top:${y}px;width:${larg}px">`}
const AB=(()=>{const a=SP.abertura,sc=S[a.fala];sc.innerHTML=`<div style="position:absolute;inset:0;background:${cor.papel}"></div>`;
  const larg=900,alt=larg*SP.logo.h/SP.logo.w;
  sc.insertAdjacentHTML('beforeend',logoImg(90,520-alt,larg)+`<div class="sub" style="position:absolute;left:90px;right:90px;top:640px;font-family:Georgia,serif;font-size:92px;line-height:1.12;color:${cor.texto};letter-spacing:-.015em">
    ${a.linhas.map(l=>l.map(([h])=>mk(h)).join(' ')).join('<br>')}</div>`);
  $$(sc,'.sub em').forEach(e=>{e.style.color=cor.acentoTexto;e.style.fontStyle='italic'});
  return {sc,m:$$(sc,'.sub .mk'),pal:a.linhas.flat().map(([,w])=>w)}})();
function abertura(t){const sc=AB.sc,f=SP.abertura.fala;const lg=$(sc,'.lgimg'),p=spr(t+.05,9,.6);T(lg,`translateY(${(1-C(p))*60}px)`);lg.style.clipPath=`inset(0 ${(1-E.o4(P(t,-.05,.7)))*100}% 0 0)`;
  AB.pal.forEach((w,i)=>rev(AB.m[i],P(t,q(f,w)-.15,.5),150))}
const FE=(()=>{const z=SP.fecho,sc=S[z.fala];sc.innerHTML=`<div style="position:absolute;inset:0;background:${cor.papel}"></div>`;
  const larg=820,alt=larg*SP.logo.h/SP.logo.w;
  sc.insertAdjacentHTML('beforeend',logoImg(130,620-alt,larg)+`<div class="ass" style="position:absolute;left:60px;right:60px;top:760px;text-align:center;font-family:Georgia,serif;font-size:96px;color:${cor.texto};letter-spacing:-.015em;line-height:1.15">${z.linhas.map(mk).join('<br>')}</div>
   <svg style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible">${(z.sublinhar||[]).map(([u])=>`<path class="ln-${u}" fill="none" stroke="${cor.acento}" stroke-width="10" stroke-linecap="round"/>`).join('')}</svg>
   <img class="marca" src="../../marca/dpe-rr/logo-dpe-rr.png" style="position:absolute;left:290px;top:1600px;width:500px">`);
  $$(sc,'.ass em').forEach(e=>{e.style.color=cor.acentoTexto;e.style.fontStyle='italic'});return {sc}})();
function fecho(lt){const z=SP.fecho,c=w=>qf(z.fala,w),sc=FE.sc;sc.style.clipPath=`circle(${E.expo(P(lt,-.45,.7))*2300}px at 540px 500px)`;
  const lg=$(sc,'.lgimg'),p=spr(lt+.3,9,.6);T(lg,`scale(${L(.85,1,C(p))})`);O(lg,C(p*2));
  $$(sc,'.ass .mk').forEach((e,i)=>rev(e,P(lt,(z.gatilhos?c(z.gatilhos[i]):.6+i*.8)-.2,.6),150));
  (z.sublinhar||[]).forEach(([u,w])=>{const e=$(sc,'.'+u).getBoundingClientRect(),pa=$(sc,'.ln-'+u),y=e.bottom-4,x0=e.left+4,x1=e.right-4;
    pa.setAttribute('d',`M${x0} ${y} Q ${(x0+x1)/2} ${y+14} ${x1} ${y-2}`);const len=x1-x0+10;pa.style.strokeDasharray=len;pa.style.strokeDashoffset=len*(1-E.ioe(P(lt,c(w)+.1,.5)));O(pa,lt>c(w)+.1?1:0)});
  const ult=(z.sublinhar||[]).length?c(z.sublinhar[z.sublinhar.length-1][1]):1.5;const mf=spr(lt-(ult+.5),10,.65);T($(sc,'.marca'),`translateY(${(1-mf)*60}px)`);$(sc,'.marca').style.clipPath=`inset(0 0 ${(1-E.o3(C(mf)))*100}% 0)`}

const F={[SP.abertura.fala]:abertura,[SP.fecho.fala]:fecho};CN.forEach(o=>F[o.c.fala]=lt=>cenaUpd(o,lt));
montar(S,F,ORD,{[SP.fecho.fala]:.5},{});
})();

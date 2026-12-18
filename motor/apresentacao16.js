// Motor de APRESENTAÇÃO 16:9 (1920×1080): coluna da esquerda com o mapa das etapas + janela 16:10 à direita com as
// telas reais trocando nas palavras medidas. Usado por ATLAS-apresentação, Albatross, DPE Play, Solar 2026, Polaris, Voto.
// O filme é só um spec.js (window.SPEC) — ver modelos/apresentacao-16x9/spec.js. Carregue depois de dados.js, spec.js e seek.js.
//
// SPEC = {
//   cores: {fundo1, fundo2, fundo3, acento, acentoTexto, papel, texto},   // fundo1→3 = degradê; acento = destaque (anel, itálicos)
//   mapa: ['Etapa 1', …],  separarMapa: índice onde começa a 2ª parte (ou omita),
//   logo: {src, w, h},     // imagem da logo do sistema (abertura e fecho em fundo claro)
//   abertura: {fala, linhas: [[ [html, palavra], … ], …]},   // cada trecho sobe na palavra
//   fecho: {fala, linhas: ['html com <em class="u1">', …], sublinhar: [['u1','palavra'], …]},
//   cenas: [ {fala, tela, kicker, titulo, desc, idx, passos:[…], celular?:{tela, w, trocas:[[tela,palavra]], rings:[[{x,y,w,h},palavra]]}}
//           | {fala, cartaz:{kicker, linhas:[[html, palavra], …], selo?:[html, palavra]}} ]
// }
// passos: {w|t, n, foco:[ids|{x,y,w,h}]|'cheio', pad, smax, troca:'captura', ring:id|{…}, clique:id, mark:id, luz, dur}
// (ids "captura:id" usam as caixas de outra captura; toda captura de desktop do vídeo tem o MESMO tamanho)

(function(){
const SP=window.SPEC, R=document.documentElement.style;
const cor=Object.assign({fundo1:'#1d4a35',fundo2:'#123826',fundo3:'#0b2418',acento:'#8CCCA8',acentoTexto:'#2C7A5B',papel:'#f5f7f6',texto:'#0F2E22'},SP.cores||{});
R.setProperty('--sol',cor.acento);R.setProperty('--menta',cor.acento);R.setProperty('--papel',cor.papel);
document.head.insertAdjacentHTML('beforeend',`<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1920px;height:1080px;overflow:hidden;background:${cor.fundo3}}
body{font-family:"Segoe UI",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
#stage{position:absolute;inset:0;overflow:hidden}
.scene{position:absolute;inset:0;overflow:hidden;display:none}
.fundo{position:absolute;inset:0;background:linear-gradient(160deg,${cor.fundo1} 0%,${cor.fundo2} 45%,${cor.fundo3} 100%)}
.orbitas{position:absolute;inset:0;width:1920px;height:1080px}
.cap{position:absolute;left:84px;top:150px;width:470px}
.cap .k{font-weight:700;font-size:23px;letter-spacing:.22em;text-transform:uppercase;color:${cor.acento};margin-bottom:14px}
.cap .t{font-family:Georgia,"Times New Roman",serif;font-size:66px;color:#fff;line-height:1.04;letter-spacing:-.015em}
.cap .t em{color:${cor.acento};font-style:italic}
.cap .d{margin-top:22px;font-size:27px;line-height:1.38;color:rgba(255,255,255,.8)}
.mapa{position:absolute;left:84px;top:${SP.mapaTopo||600}px;width:470px}
.mapa li{list-style:none;display:flex;align-items:center;gap:16px;height:36px;font-size:22px;color:rgba(255,255,255,.38)}
.mapa li i{width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,.25);flex:none}
.mapa li.feito{color:rgba(255,255,255,.62)} .mapa li.feito i{background:rgba(255,255,255,.55)}
.mapa li.agora{color:#fff;font-weight:600} .mapa li.agora i{background:${cor.acento};box-shadow:0 0 0 6px rgba(255,255,255,.12)}
${SP.separarMapa!=null?`.mapa li:nth-child(${SP.separarMapa+1}){margin-top:20px}`:''}
.mark{background:rgba(255,214,90,.45)} .mark.luz{mix-blend-mode:screen;background:rgba(255,255,255,.3)}
.vazio{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#5c6b63;font-size:30px;background:#eef3f0}
.cartaz{position:absolute;left:160px;right:160px;top:250px;font-family:Georgia,serif;color:#fff;font-size:84px;line-height:1.14;letter-spacing:-.015em}
.cartaz em{color:${cor.acento};font-style:italic}
.cartaz .k{font-family:"Segoe UI",sans-serif;font-weight:700;font-size:26px;letter-spacing:.22em;text-transform:uppercase;color:${cor.acento};margin-bottom:26px}
.selo{position:absolute;padding:14px 30px;border-radius:999px;background:${cor.acento};color:${cor.fundo3};font-weight:700;font-size:30px;letter-spacing:.04em}
</style>`);

const ORD=[SP.abertura.fala,...SP.cenas.map(c=>c.fala),SP.fecho.fala];
const S={};ORD.forEach(k=>{const s=document.createElement('section');s.className='scene';s.id='c'+k;document.getElementById('stage').appendChild(s);S[k]=s});
const WX=612,WY=140,WW=1248,WH=780;
const MAPA=SP.mapa||[];

function orbitas(sc,cx=1500,cy=980,op=.10,traco='#ffffff'){sc.insertAdjacentHTML('beforeend',`<svg class="orbitas" viewBox="0 0 1920 1080"><g class="orb" style="transform-origin:${cx}px ${cy}px" fill="none" stroke="${traco}" stroke-opacity="${op}" stroke-width="1.5">
  ${[140,250,360,470,580].map(r=>`<circle cx="${cx}" cy="${cy}" r="${r}"/>`).join('')}
  ${[0,52,118,170,233,296].map(a=>{const r=a*Math.PI/180;return `<line x1="${cx}" y1="${cy}" x2="${cx+Math.cos(r)*470}" y2="${cy+Math.sin(r)*470}"/><circle cx="${cx+Math.cos(r)*360}" cy="${cy+Math.sin(r)*360}" r="10" fill="${traco}" fill-opacity="${op*1.3}" stroke="none"/>`}).join('')}
  </g></svg>`);return $$(sc,'.orb').pop()}
const qf=(f,w,n)=>q(f,w,n||0)-B[f];

// ---------- cena de tela ----------
function cenaTela(cfg){const sc=S[cfg.fala];sc.innerHTML=`<div class="fundo"></div>`;const orb=orbitas(sc);
  const cap=document.createElement('div');cap.className='cap';cap.innerHTML=`<div class="k">${mk(cfg.kicker||'')}</div><div class="t">${mk(cfg.titulo||'')}</div>`+(cfg.desc?`<div class="d">${cfg.desc}</div>`:'');sc.appendChild(cap);
  let mapa=null;if(cfg.idx!=null&&MAPA.length){mapa=document.createElement('ul');mapa.className='mapa';mapa.innerHTML=MAPA.map((n,i)=>`<li class="${i<cfg.idx?'feito':i===cfg.idx?'agora':''}"><i></i>${n}</li>`).join('');sc.appendChild(mapa)}
  if(cfg.soCelular){const o={sc,cap,mapa,orb,cfg};montarCelular(o,sc,cfg.celular,true);return o}
  const w=janela(sc,WX,WY,WW,WH);const o={sc,cap,mapa,w,orb,cfg,W:WW,H:WH};
  if(!BOX[cfg.tela]){w.innerHTML=`<div class="vazio">capture "${cfg.tela}"</div>`;return o}
  const t=tela(cfg.tela,{camadas:false});o.t=t;w.appendChild(t.el);
  const caixa=id=>{if(typeof id!=='string')return id;if(id.includes(':')){const [k,i]=id.split(':');const b=BOX[k];const r=[...b.camadas,...(b.caixas||[])].find(l=>l.id===i);if(!r)throw new Error('caixa '+id);return r}
    const r=t.box[id];if(!r)throw new Error('caixa '+cfg.tela+':'+id);return r};
  o.caixa=caixa;
  (cfg.passos||[]).forEach(p=>{
    if(p.troca){const i=document.createElement('img');i.src=dirOf(p.troca)+'full.png';i.style.cssText=`left:0;top:0;width:${t.w}px;height:${t.h}px;z-index:5`;t.el.appendChild(i);p._img=i}
    if(p.ring)p._r=ringAt(t.el,caixa(p.ring),8);
    if(p.mark)p._m=[].concat(p.mark).map(m=>{const e=markAt(t.el,caixa(m));if(p.luz)e.classList.add('luz');return e})});
  t.el.insertAdjacentHTML('beforeend',CURSOR);
  if(cfg.celular)montarCelular(o,sc,cfg.celular,false);
  return o}
// celular: na coluna da esquerda (junto de uma janela; entra no lugar do texto) ou grande à direita (cena só de celular).
// c = {tela | html (tela desenhada, ex.: um e-mail), w (palavra em que entra; omita = já no começo),
//      trocas: [[captura, palavra]], rings: [[caixa, palavra]]}  — caixa = {x,y,w,h} ou 'captura:id' (px do celular 390×844)
function montarCelular(o,sc,c,grande){const ph=grande?celular(sc,1026,103,1):celular(sc,120,140,.86);const tl=$(ph,'.tela');
  const im=k=>{const i=imgTela(tl,k);i.style.width='390px';i.style.height='844px';return i};
  o.ph=ph;o.phEsc=grande?1:.86;o.phGrande=grande;
  if(c.html){const d=document.createElement('div');d.style.cssText='position:absolute;inset:0';d.innerHTML=c.html;tl.appendChild(d);o.phBase=d}else o.phBase=im(c.tela);
  o.phTrocas=(c.trocas||[]).map(([k,w])=>({img:im(k),w}));
  const cx=b=>{if(typeof b!=='string')return b;const [k,i]=b.split(':');const r=[...BOX[k].camadas,...(BOX[k].caixas||[])].find(l=>l.id===i);if(!r)throw new Error('caixa '+b);return r};
  o.phRings=(c.rings||[]).map(([b,w])=>{const r=ringAt(tl,cx(b),4);r.style.zIndex=30;return {r,w}})}
function cenaTelaUpd(o,lt){const cfg=o.cfg,c=(w,n)=>qf(cfg.fala,w,n),tw=p=>p.t!=null?p.t:c(p.w,p.n);
  rev($(o.cap,'.k .mk'),P(lt,-.25,.6),130);rev($(o.cap,'.t .mk'),P(lt,-.15,.7),130);
  const dd=$(o.cap,'.d');if(dd){O(dd,E.o3(P(lt,.15,.5)));T(dd,`translateY(${(1-E.o3(P(lt,.15,.5)))*16}px)`)}
  const ag=o.mapa&&$(o.mapa,'li.agora i');if(ag)T(ag,`scale(${1+.5*(1-E.o3(P(lt,0,.6)))})`);
  T(o.orb,`rotate(${lt*4}deg)`);if(o.w)T(o.w,`translateY(${(1-spr(lt+.32,9,.75))*900}px)`);
  if(o.ph){const c0=cfg.celular.w?c(cfg.celular.w):-.4;const e=spr(lt-c0+.3,10,.65);T(o.ph,`translateY(${(1-e)*1100}px) rotate(${(1-C(e))*-8}deg) scale(${o.phEsc})`);
    if(!o.phGrande){const sai=1-E.o3(P(lt,c0-.3,.3));O(o.cap,sai);if(o.mapa)O(o.mapa,sai)}
    o.phTrocas.forEach(({img,w})=>{const x=c(w);V(img,lt>=x);img.style.clipPath=`inset(0 0 ${(1-E.o4(P(lt,x,.35)))*100}% 0)`});
    o.phRings.forEach(({r,w})=>ringUpd(r,lt,c(w),1.4))}
  if(!o.t)return;const t=o.t;
  let ks=[[0,...cheio(o)]],ult=cheio(o);
  (cfg.passos||[]).forEach(p=>{if(!p.foco)return;const x=tw(p),alvo=p.foco==='cheio'?cheio(o):fit(o,p.foco.map(o.caixa),p.pad||34,p.smax||1.7);
    ks.push([Math.max(ks[ks.length-1][0]+.01,x-.35),...ult],[x+.45,...alvo]);ult=alvo});
  const [px,py,s]=keys(lt,ks);camT(t,o.W,o.H,px,py,s);
  const cl=[],ck=[];
  (cfg.passos||[]).forEach(p=>{const x=tw(p);
    if(p._img){V(p._img,lt>=x-.02);p._img.style.clipPath=`inset(0 0 ${(1-E.o4(P(lt,x-.02,.35)))*100}% 0)`}
    if(p._r)ringUpd(p._r,lt,x+(p.troca?.35:0),p.dur||1.3);
    if(p._m)p._m.forEach((m,j)=>markUpd(m,lt,x+j*.12));
    if(p.clique){const b=o.caixa(p.clique),cx=b.x+b.w/2,cy=b.y+b.h/2;ck.push([x-.7,cx+220,cy+160],[x-.05,cx,cy],[x+.35,cx,cy]);cl.push(x)}});
  if(ck.length)cursor(t.el,lt,ck,cl,.9/Math.max(.6,s));else cursor(t.el,lt,[[-9,0,0],[-8,0,0]],[])}

// ---------- cartaz (fala sem tela: um número, um aviso) ----------
function cenaCartaz(cfg){const sc=S[cfg.fala];sc.innerHTML=`<div class="fundo"></div>`;const orb=orbitas(sc,1500,540,.14);const z=cfg.cartaz;
  sc.insertAdjacentHTML('beforeend',`<div class="cartaz"><div class="k">${mk(z.kicker||'')}</div>${z.linhas.map(([h])=>`<div>${mk(h)}</div>`).join('')}</div>`+(z.selo?`<div class="selo" style="left:160px;top:${300+z.linhas.length*96+60}px">${z.selo[0]}</div>`:''));
  return {sc,orb,cfg,m:$$(sc,'.cartaz > div:not(.k) .mk'),k:$(sc,'.cartaz .k .mk'),selo:$(sc,'.selo')}}
function cenaCartazUpd(o,lt){const z=o.cfg.cartaz;T(o.orb,`rotate(${lt*5}deg)`);rev(o.k,P(lt,-.2,.6),130);
  z.linhas.forEach(([,w],i)=>rev(o.m[i],P(lt,(w?qf(o.cfg.fala,w):.1+i*.3)-.15,.6),130));
  if(o.selo){const p=spr(lt-qf(o.cfg.fala,z.selo[1])+.05,12,.5);T(o.selo,`scale(${Math.max(0,p)})`)}}

// ---------- abertura e fecho (fundo claro, com a logo do sistema) ----------
function logoHTML(x,y,larg){const L=SP.logo;return `<img class="lgimg" src="${L.src}" style="position:absolute;left:${x}px;top:${y}px;width:${larg}px">`}
const AB=(()=>{const a=SP.abertura,sc=S[a.fala];sc.innerHTML=`<div style="position:absolute;inset:0;background:${cor.papel}"></div>`;const orb=orbitas(sc,1500,540,.22,cor.acentoTexto);
  const L=SP.logo,larg=Math.min(620,560*L.w/L.h),alt=larg*L.h/L.w;
  sc.insertAdjacentHTML('beforeend',logoHTML(150,540-alt/2,larg)+`<div class="sub" style="position:absolute;left:${Math.max(860,190+larg)}px;top:${a.topo||330}px;width:${1780-Math.max(860,190+larg)}px;font-family:Georgia,serif;font-size:${a.tam||74}px;line-height:1.14;color:${cor.texto};letter-spacing:-.015em">
    ${a.linhas.map(l=>l.map(([h])=>mk(h)).join(' ')).join('<br>')}</div>`);
  $$(sc,'.sub em').forEach(e=>{e.style.color=cor.acentoTexto;e.style.fontStyle='italic'});
  return {sc,orb,m:$$(sc,'.sub .mk'),pal:a.linhas.flat().map(([,w])=>w)}})();
function abertura(t){const sc=AB.sc,f=SP.abertura.fala;T(AB.orb,`rotate(${t*5}deg)`);
  const lg=$(sc,'.lgimg'),p=spr(t+.05,9,.6);T(lg,`translateY(${(1-C(p))*60}px) scale(${L(.9,1,C(p))})`);lg.style.clipPath=`inset(0 ${(1-E.o4(P(t,-.05,.7)))*100}% 0 0)`;
  AB.pal.forEach((w,i)=>rev(AB.m[i],P(t,q(f,w)-.15,.5),150))}
const FE=(()=>{const z=SP.fecho,sc=S[z.fala];sc.innerHTML=`<div style="position:absolute;inset:0;background:${cor.papel}"></div>`;
  const L=SP.logo,alt=Math.min(300,520*L.h/L.w),larg=alt*L.w/L.h;
  sc.insertAdjacentHTML('beforeend',`<img class="lgimg" src="${L.src}" style="position:absolute;left:${960-larg/2}px;top:${430-alt}px;width:${larg}px">
   <div class="ass" style="position:absolute;left:0;right:0;top:520px;text-align:center;font-family:Georgia,serif;font-size:86px;color:${cor.texto};letter-spacing:-.015em;line-height:1.15">${z.linhas.map(mk).join('<br>')}</div>
   <svg style="position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:visible">${(z.sublinhar||[]).map(([u])=>`<path class="ln-${u}" fill="none" stroke="${cor.acento}" stroke-width="9" stroke-linecap="round"/>`).join('')}</svg>
   <img class="marca" src="../../marca/dpe-rr/logo-dpe-rr.png" style="position:absolute;left:740px;top:900px;width:440px">`);
  $$(sc,'.ass em').forEach(e=>{e.style.color=cor.acentoTexto;e.style.fontStyle='italic'});return {sc}})();
function fecho(lt){const z=SP.fecho,c=w=>qf(z.fala,w),sc=FE.sc;
  sc.style.clipPath=`circle(${E.expo(P(lt,-.45,.7))*2400}px at 960px 300px)`;
  const lg=$(sc,'.lgimg'),p=spr(lt+.3,9,.6);T(lg,`scale(${L(.85,1,C(p))})`);O(lg,C(p*2));
  const m=$$(sc,'.ass .mk');m.forEach((e,i)=>rev(e,P(lt,(z.gatilhos?c(z.gatilhos[i]):.6+i*.8)-.2,.6),150));
  (z.sublinhar||[]).forEach(([u,w])=>{const e=$(sc,'.'+u).getBoundingClientRect(),pa=$(sc,'.ln-'+u),y=e.bottom-4,x0=e.left+4,x1=e.right-4;
    pa.setAttribute('d',`M${x0} ${y} Q ${(x0+x1)/2} ${y+12} ${x1} ${y-2}`);const len=x1-x0+10;pa.style.strokeDasharray=len;pa.style.strokeDashoffset=len*(1-E.ioe(P(lt,c(w)+.1,.5)));O(pa,lt>c(w)+.1?1:0)});
  const ult=(z.sublinhar||[]).length?c(z.sublinhar[z.sublinhar.length-1][1]):1.5;const mf=spr(lt-(ult+.5),10,.65);T($(sc,'.marca'),`translateY(${(1-mf)*60}px)`);$(sc,'.marca').style.clipPath=`inset(0 0 ${(1-E.o3(C(mf)))*100}% 0)`}

const F={[SP.abertura.fala]:abertura,[SP.fecho.fala]:fecho};
SP.cenas.forEach(c=>{if(c.cartaz){const o=cenaCartaz(c);F[c.fala]=lt=>cenaCartazUpd(o,lt)}else{const o=cenaTela(c);F[c.fala]=lt=>cenaTelaUpd(o,lt)}});
montar(S,F,ORD,{[SP.fecho.fala]:.5},{});
})();

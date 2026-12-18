// Peças comuns da série "Gestão 2023–2026" (prestação de contas do Dr. Oleno).
// Carregar depois de dados.js e motor/seek.js. Tudo é função pura do tempo.
const ST=document.getElementById('stage');
const ORD=Object.keys(TEMPO.cenas);
const S={},F={};ORD.forEach(k=>{const s=document.createElement('section');s.className='scene';s.dataset.k=k;ST.appendChild(s);S[k]=s});
const qf=(f,w,n)=>q(f,w,n||0)-B[f];
const fmt=(v,d=0)=>v.toLocaleString('pt-BR',{minimumFractionDigits:d,maximumFractionDigits:d});
function sobe(el,lt,t0,dy=40){const p=spr(lt-t0,11,.62);V(el,lt>=t0);T(el,`translateY(${(1-p)*dy}px)`);el.style.clipPath=`inset(0 0 ${(1-E.o3(C((lt-t0)*2.4)))*100}% 0)`}
function pop(el,lt,t0){const p=spr(lt-t0,12,.5);V(el,lt>=t0);T(el,`scale(${Math.max(0,p)})`)}
let MARCA=()=>[960,1006];
function entrada(sc,lt,tipo='dir'){const p=E.ioe(P(lt,-.42,.5));
  if(tipo==='marca'){const [mx0,my0]=sc._m||(sc._m=MARCA(sc));sc.style.clipPath=`circle(${E.ioe(P(lt,-.45,.75))*2300}px at ${mx0}px ${my0}px)`;return}
  sc.style.clipPath=tipo==='circ'?`circle(${p*1250}px at 960px 540px)`:tipo==='esq'?`inset(0 ${(1-p)*100}% 0 0)`:tipo==='cima'?`inset(0 0 ${(1-p)*100}% 0)`:`inset(0 0 0 ${(1-p)*100}%)`}
const H=(sc,html)=>{sc.insertAdjacentHTML('beforeend',html)};
const selo=(sc,x,y,w,op=.4)=>{sc.insertAdjacentHTML('afterbegin',`<img class="selo" src="img/selo-dpe.png" style="left:${x}px;top:${y}px;width:${w}px;opacity:${op}">`);return sc.querySelector('.selo')};
const PRE={};ORD.slice(1).forEach(k=>PRE[k]=.45);
// título padrão: kicker + título de 1 ou 2 linhas (mk). Devolve os elementos.
function titulo(sc,x,y,w,kick,linhas,fs=96,extra=''){
  H(sc,`<div class="abs tit" style="left:${x}px;top:${y}px;width:${w}px"><div class="k">${mk(kick)}</div>
    <div class="t" style="font-size:${fs}px;margin-top:16px">${linhas.map(mk).join('<br>')}</div>${extra}</div>`);
  const r=sc.querySelectorAll('.tit');const el=r[r.length-1];return {k:$(el,'.k .mk'),tt:$$(el,'.t .mk'),el}}
const titUpd=(o,lt,t0=-.3)=>{rev(o.k,P(lt,-.45,.6),130);o.tt.forEach((e,i)=>rev(e,P(lt,t0+i*.4,.7),140))};
// foto num painel à direita com borda esfumada
const fotoDir=(sc,img,pos='50% 50%',left=980)=>{H(sc,`<div class="foto fp fade-l" style="left:${left}px;top:0;width:${1920-left}px;height:1080px;background-image:url(fotos/${img}.jpg);background-position:${pos}"></div>`);const r=$$(sc,'.fp');return r[r.length-1]};
// documento real de pé, com marcações (coordenadas no PNG de 909/910 px de largura)
function docEsq(sc,img,marks,DW=640,x=150,y=90,PW=909){const DS=DW/PW;
  H(sc,`<div class="abs doc" style="left:${x}px;top:${y}px;width:${DW}px;transform-origin:50% 0">
   <img src="img/${img}" style="position:absolute;left:0;top:0;width:${DW}px;border-radius:4px;box-shadow:0 30px 90px rgba(0,0,0,.5)">
   ${marks.map(([mx,my,mw,mh])=>`<div class="mark" style="left:${mx*DS}px;top:${my*DS}px;width:${mw*DS}px;height:${mh*DS}px"></div>`).join('')}</div>`);
  return {doc:$(sc,'.doc'),mks:$$(sc,'.doc .mark')}}
const docUpd=(d,lt,deriva=60)=>{const p=spr(lt+.15,8,.72);T(d.doc,`translateY(${(1-p)*700-E.ioe(C(lt/12))*deriva}px) rotate(${-2.5+(1-C(p))*-5}deg)`)};
// cartão de papel de lei/resolução
function cartao(sc,x,y,w,h,tipo,numero,data,desc,fsn=130){
  H(sc,`<div class="abs papel cart" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;padding:56px">
    <div class="k" style="color:var(--acentoEsc)">${tipo}</div><div class="t num" style="font-size:${fsn}px;margin-top:4px;white-space:nowrap">${numero}</div>
    <div style="font-size:30px;margin-top:10px;color:#3c4d44">${data}</div>
    <div style="height:3px;background:var(--acentoEsc);margin:28px 0 18px"></div><div class="t ro" style="font-size:38px">${desc}</div></div>`);
  const r=$$(sc,'.cart');return r[r.length-1]}
const cartUpd=(c,lt,t0,ang=1.2)=>{const p=spr(lt-t0,9,.7);V(c,lt>=t0);T(c,`translateY(${(1-p)*500}px) rotate(${(1-C(p))*6+ang}deg)`)};
// número que conta de 0 até o valor entre t0 e t1
function conta(el,lt,t0,t1,v,dec=0,suf='',pre=''){const p=E.o4(P(lt,t0,Math.max(.2,t1-t0)));el.textContent=pre+fmt(v*p,dec)+suf;O(el,lt>t0-.2?1:.18)}

// ---------- modo filme ----------
// filme.mjs emenda os episódios num vídeo só e define window.MODO_FILME antes de a página carregar:
//   fundo: último quadro do episódio anterior. Fica no lugar da vinheta, e a primeira cena abre em círculo por cima dele,
//          como qualquer troca de cena da série (sem cartão de logo e sem vinheta no meio do filme).
//   semFecho: o episódio não fecha com o logo; a última cena fica até o corte.
const MODO_FILME=window.MODO_FILME||{};

// ---------- vinheta da série ----------
function vinheta(rotulo){const f='00_vinheta',sc=S[f];
  if(MODO_FILME.fundo){H(sc,`<img src="${MODO_FILME.fundo}" style="position:absolute;left:0;top:0;width:1920px;height:1080px">`);F[f]=()=>{};return}
  const sl=selo(sc,860,-120,1320,.42);
  H(sc,`<div class="abs" style="left:130px;top:300px;width:900px">
    <div class="k">${mk('Prestação de contas')}</div>
    <div class="t" style="font-size:112px;margin-top:18px">${mk('Gestão')}<br>${mk('<em>2023–2026</em>')}</div>
    <div class="pill ep" style="margin-top:46px;font-size:32px">${rotulo}</div></div>
  <img class="abs logo" src="img/logo-dpe-contraste.png" style="left:130px;top:900px;width:${498*.9}px">`);
  const kk=$(sc,'.k .mk'),tt=$$(sc,'.t .mk'),ep=$(sc,'.ep'),lg=$(sc,'.logo');
  F[f]=lt=>{const p=E.o3(C(lt/1.6));T(sl,`scale(${L(1.25,1,p)}) rotate(${L(-12,0,p)}deg)`);sl.style.opacity=.42*E.o3(C(lt/.8));
    rev(kk,P(lt,.15,.6),130);tt.forEach((e,i)=>rev(e,P(lt,.35+i*.3,.7),140));pop(ep,lt,1.25);
    O(lg,E.o3(P(lt,1.6,.6)));T(lg,`translateY(${(1-E.o3(P(lt,1.6,.6)))*20}px)`)}}

// ---------- fecho com o logo (círculo abre a partir do centro) ----------
function fechoLogo(sc,f,tPal){if(MODO_FILME.semFecho)return ()=>{};
  H(sc,`<div class="abs fim" style="inset:0;background:var(--grad);z-index:30"><img class="selo" src="img/selo-dpe.png" style="left:560px;top:140px;width:800px;opacity:.3"><img src="img/logo-dpe-contraste.png" style="position:absolute;left:${960-498*1.4/2}px;top:${540-103*1.4/2}px;width:${498*1.4}px"></div>`);
  const fim=$(sc,'.fim');return lt=>{const t0=tPal();fim.style.clipPath=`circle(${E.expo(P(lt,t0,.8))*1200}px at 960px 540px)`;V(fim,lt>t0)}}

// ---------- régua do tempo do ano ----------
// cfg: {ano:'2025', prox:['2026'], KR:[[t,x|null,rot]...] (use mx(i)/yx(j)), fim:[fala,palavra,atraso]}
const RG=document.getElementById('regua');
const RX0=150,RX1=1390,RX2=1780,RY=1006,MW=(RX1-RX0)/12;
const MES=['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'];
const mx=i=>RX0+(i+.5)*MW;
let yx=j=>RX1+(j+.5)*((RX2-RX1)/2);
const qq=(f,w,n)=>q(f,w,n||0),AN=1.0;
function montarRegua(cfg){const prox=cfg.prox||[];const NY=Math.max(prox.length,1);yx=j=>RX1+(j+.5)*((RX2-RX1)/NY);
  RG.innerHTML=`<g class="rg">
  <rect x="0" y="${RY-80}" width="1920" height="160" fill="url(#gr)"/>
  <defs><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b4d35" stop-opacity="0"/><stop offset=".5" stop-color="#0a4430" stop-opacity=".9"/></linearGradient></defs>
  <line x1="${RX0}" y1="${RY}" x2="${prox.length?RX2:RX1}" y2="${RY}" stroke="rgba(242,239,230,.35)" stroke-width="3"/>
  <line class="prog" x1="${RX0}" y1="${RY}" x2="${RX0}" y2="${RY}" stroke="#BFF2D3" stroke-width="7" stroke-linecap="round"/>
  ${MES.map((m,i)=>`<line x1="${mx(i)}" y1="${RY-9}" x2="${mx(i)}" y2="${RY+9}" stroke="rgba(242,239,230,.5)" stroke-width="2"/><text class="ml" x="${mx(i)}" y="${RY+44}" text-anchor="middle" font-family="Segoe UI,Open Sans,sans-serif" font-weight="600" font-size="21" letter-spacing="2" fill="rgba(242,239,230,.55)">${m}</text>`).join('')}
  <text x="${RX0-20}" y="${RY+10}" text-anchor="end" font-family="Georgia,Gelasio,serif" font-size="34" fill="#F2EFE6">${cfg.ano}</text>
  ${prox.map((a,j)=>`<line x1="${yx(j)-((RX2-RX1)/NY/2)}" y1="${RY-14}" x2="${yx(j)-((RX2-RX1)/NY/2)}" y2="${RY+14}" stroke="rgba(242,239,230,.4)" stroke-width="2"/><text class="yl" x="${yx(j)}" y="${RY+44}" text-anchor="middle" font-family="Georgia,Gelasio,serif" font-size="28" fill="rgba(242,239,230,.45)">${a}</text>`).join('')}
  <g class="mk2"><circle class="halo" r="13" fill="none" stroke="#F6C445" stroke-width="3"/><circle r="13" fill="#F6C445"/></g></g>`;
  const rg=RG.querySelector('.rg'),prog=RG.querySelector('.prog'),mkr=RG.querySelector('.mk2'),halo=RG.querySelector('.halo'),mls=[...RG.querySelectorAll('.ml')],yls=[...RG.querySelectorAll('.yl')];
  const KR=cfg.KR;
  function posAt(t){let i=-1;for(let j=0;j<KR.length;j++){if(t>=KR[j][0])i=j}
    let cx=mx(0),op=0,lab='',ta=-9;
    if(i>=0){const [tk,xk,lk]=KR[i];let px=mx(0);for(let j=i-1;j>=0;j--){if(KR[j][1]!=null){px=KR[j][1];break}}
      const pv=i===0||KR[i-1][1]!=null;
      if(xk==null){cx=px;op=1-E.o3(P(t,tk,.4))}
      else{cx=L(px,xk,E.ioe(P(t,tk,.9)));op=pv?1:E.o3(P(t,tk,.4));lab=lk;ta=tk}}
    return {cx,op,lab,ta}}
  MARCA=sc=>[posAt(B[sc.dataset.k]).cx,RY];
  const rot=[...mls,...yls];rot.forEach(m=>{m.style.transformBox='fill-box';m.style.transformOrigin='50% 0%'});
  return t=>{rg.style.opacity=E.o3(P(t,KR[0][0]-.3,1.2));
    const {cx,op,ta}=posAt(t);
    mkr.setAttribute('transform',`translate(${cx},${RY})`);mkr.style.opacity=op;
    const pin=E.o3(P(t,ta+.75,.35)),pout=E.ioe(P(t,ta+1.9,.6)),s=1+.55*pin*(1-pout);
    const hp=P(t,ta+.75,1.0);halo.setAttribute('r',13+hp*34);halo.style.opacity=hp>0?(1-hp):0;
    rot.forEach(m=>{m.style.transform='none'});
    const ativo=op>.5?rot.find(m=>Math.abs(+m.getAttribute('x')-cx)<MW*.5):null;if(ativo)ativo.style.transform=`scale(${s})`;
    prog.setAttribute('x2',Math.max(RX0,cx));
    mls.forEach((m,k)=>m.setAttribute('fill',Math.abs(mx(k)-cx)<MW*.5&&op>.5?'#F6C445':'rgba(242,239,230,.55)'));
    yls.forEach((m,j)=>m.setAttribute('fill',Math.abs(yx(j)-cx)<MW*.5&&op>.5?'#F6C445':'rgba(242,239,230,.45)'));
    const [ff,pw,at]=cfg.fim;const tf=q(ff,pw)+(at||1.4);RG.style.opacity=(1-E.o3(P(t,tf,.4)))}}

// v4: trecho de vídeo como sequência de quadros (img/<dir>/q001.jpg…, 30 por segundo, tirados com ffmpeg).
// Todos os quadros são <img> do documento, então o window.ready espera decodificar; a cada instante só um fica visível.
// upd(lt, t0, vel): quadro de (lt - t0) * 30 * vel, preso no primeiro e no último. Sem estado entre quadros.
const clipe=(sc,dir,n,x,y,w,h,estilo='',cls='')=>{
  H(sc,`<div class="abs clp ${cls}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden;${estilo}">${Array.from({length:n},(_,i)=>`<img src="img/${dir}/q${String(i+1).padStart(3,'0')}.jpg" style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:none">`).join('')}</div>`);
  const cs=$$(sc,'.clp'),el=cs[cs.length-1],qs=[...el.querySelectorAll('img')];
  return {el,upd:(lt,t0,vel=1)=>{const k=Math.max(0,Math.min(n-1,Math.floor((lt-t0)*30*vel)));qs.forEach((e,i)=>{e.style.display=i===k?'block':'none'})}}};

function iniciar(reguaFn){montar(S,F,ORD,PRE,{});const _seek=window.seek;window.seek=t=>{_seek(t);if(reguaFn)reguaFn(t);return true}}

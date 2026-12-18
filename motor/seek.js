// Motor dos filmes: tudo aqui é função pura do tempo. Carregue depois do dados.js (BOX, TEMPO, PAL)
// e antes do script do filme. No fim do filme chame montar(S, F, ORD, PRE, POS).
//
// Regras do contrato (CLAUDE.md): nada de CSS transition, setTimeout ou requestAnimationFrame;
// nenhum estado carregado entre quadros; ruído só com mulberry32(seed).

// ===================== util =====================
const C=(x,a=0,b=1)=>x<a?a:x>b?b:x, L=(a,b,t)=>a+(b-a)*t, P=(t,s,d)=>C((t-s)/d);
const E={o3:t=>1-(1-t)**3,o4:t=>1-(1-t)**4,io3:t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,expo:t=>t>=1?1:1-2**(-10*t),
  ioe:t=>t<=0?0:t>=1?1:t<.5?2**(20*t-10)/2:(2-2**(-20*t+10))/2,back:t=>{const c1=1.56,c3=c1+1;return 1+c3*(t-1)**3+c1*(t-1)**2}};
// mola amortecida: w = rigidez, z = amortecimento
function spr(t,w=13,z=.45){if(t<=0)return 0;const wd=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(wd*t)+(z*w/wd)*Math.sin(wd*t))}
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const $=(r,s)=>r.querySelector(s),$$=(r,s)=>[...r.querySelectorAll(s)];
const T=(el,s)=>{el.style.transform=s},O=(el,v)=>{el.style.opacity=v},V=(el,on)=>{el.style.visibility=on?'visible':'hidden'};
// texto que sobe por trás de uma máscara: mk('palavra') no HTML, rev(el, progresso) no quadro
const mk=(t)=>`<span class="mk"><span>${t}</span></span>`;
function rev(el,p,d=110){const e=E.o4(C(p));T(el.firstElementChild,`translateY(${(1-e)*d}%) rotate(${(1-e)*3}deg)`)}
// keyframes de câmera [[t, x, y, escala], ...]; a escala interpola em log (zoom com velocidade constante)
function keys(t,k){if(t<=k[0][0])return k[0].slice(1);for(let i=1;i<k.length;i++){const a=k[i-1],b=k[i];if(t<=b[0]){const e=E.ioe((t-a[0])/(b[0]-a[0]));
  return a.slice(1).map((v,j)=>j==2?Math.exp(L(Math.log(v),Math.log(b[j+1]),e)):L(v,b[j+1],e))}}return k[k.length-1].slice(1)}
// pasta das camadas de uma tela capturada (o filme pode trocar, ex.: telas "antes" em assets_antes/)
var dirOf=k=>'assets/'+k+'/';

// ===================== sincronia: tempo medido de cada palavra =====================
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'');
// q(fala, palavra, n) -> instante absoluto em que a n-ésima ocorrência da palavra começa a ser dita.
// Nunca estimar tempo de fala: se a palavra não existe no palavras.json, o filme quebra de propósito.
function q(fala,palavra,n=0){const ws=PAL[fala].filter(w=>norm(w.w).startsWith(norm(palavra)));if(!ws[n])throw new Error('palavra não achada: '+fala+' '+palavra);return TEMPO.falas[fala]+ws[n].a}
const B=TEMPO.cenas;

// ===================== telas reais (camadas capturadas por telas/capture.mjs) =====================
function tela(k,{camadas=true}={}){const b=BOX[k];const el=document.createElement('div');el.className='scr';el.style.width=b.w+'px';el.style.height=b.h+'px';
  const D=dirOf(k);const Ls={};
  if(!camadas||!b.camadas.length){el.innerHTML=`<img src="${D}full.png" style="left:0;top:0;width:${b.w}px;height:${b.h}px">`}
  else{el.innerHTML=`<img src="${D}base.png" style="left:0;top:0;width:${b.w}px;height:${b.h}px">`+b.camadas.map(l=>`<img data-l="${l.id}" src="${D}${l.id}.png" style="left:${l.x}px;top:${l.y}px;width:${l.w}px;height:${l.h}px">`).join('');
    b.camadas.forEach(l=>Ls[l.id]=$(el,`[data-l="${l.id}"]`))}
  const box={};b.camadas.forEach(l=>box[l.id]=l);(b.caixas||[]).forEach(l=>box[l.id]=l);
  return {el,L:Ls,box,w:b.w,h:b.h}}
// camada avulsa de outra captura, colocada sobre uma tela (estados: aberto, preenchido…)
function extra(t,k,id,z=6){const b=BOX[k].camadas.find(l=>l.id===id);const i=document.createElement('img');i.src=dirOf(k)+id+'.png';
  i.style.cssText=`left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;z-index:${z};visibility:hidden`;t.el.appendChild(i);return Object.assign(i,{box:b})}
function janela(parent,x,y,w,h){const d=document.createElement('div');d.className='win';d.style.left=x+'px';d.style.top=y+'px';d.style.width=w+'px';d.style.height=h+'px';parent.appendChild(d);return d}
function celular(parent,x,y,k=1){const d=document.createElement('div');d.className='phone';d.innerHTML='<div class="tela"></div><i class="ilha"></i>';d.style.left=x+'px';d.style.top=y+'px';T(d,`scale(${k})`);parent.appendChild(d);return d}
function imgTela(parent,k){const b=BOX[k];const i=document.createElement('img');i.src=dirOf(k)+'full.png';i.style.cssText=`left:0;top:0;width:${b.w}px;height:${b.h}px`;parent.appendChild(i);return i}

// ===================== câmera e enquadramento =====================
// camT: põe o ponto (px,py) da tela no centro de uma janela W×H com escala s, sem mostrar fora da tela
function camT(t,W,H,px,py,s){const hw=W/2/s,hh=H/2/s;px=hw>=t.w/2?t.w/2:C(px,hw,t.w-hw);py=hh>=t.h/2?t.h/2:C(py,hh,t.h-hh);
  T(t.el,`translate(${W/2-px*s}px,${H/2-py*s}px) scale(${s})`)}
// fit: encaixa a união das caixas (ids da tela ou {x,y,w,h}) na janela, com folga. NUNCA use zoom fixo à mão:
// corta a tela em lugar aleatório. o = {t: tela(), W, H}
function fit(o,itens,pad=28,smax=1.9){const bs=itens.map(i=>typeof i=='string'?o.t.box[i]:i);
  const x0=Math.min(...bs.map(b=>b.x)),y0=Math.min(...bs.map(b=>b.y)),x1=Math.max(...bs.map(b=>b.x+b.w)),y1=Math.max(...bs.map(b=>b.y+b.h));
  const s=Math.max(Math.min(o.W/(x1-x0+2*pad),o.H/(y1-y0+2*pad),smax),cheio(o)[2]);return [(x0+x1)/2,(y0+y1)/2,s]}
// plano aberto: a tela inteira dentro da janela
const cheio=o=>[o.t.w/2,o.t.h/2,Math.min(o.W/o.t.w,o.H/o.t.h)];

// ===================== entradas e destaques =====================
function entra(img,t,dy=40,sc=.94){if(!img)return;const p=spr(t,12,.6);T(img,`translateY(${(1-p)*dy}px) scale(${L(sc,1,p)})`);img.style.clipPath=`inset(0 0 ${(1-E.o3(C(t*2.6)))*100}% 0)`;V(img,t>0)}
function ringAt(parent,b,pad=8){const r=document.createElement('div');r.className='ring';Object.assign(r.style,{left:b.x-pad+'px',top:b.y-pad+'px',width:b.w+pad*2+'px',height:b.h+pad*2+'px'});parent.appendChild(r);return r}
function ringUpd(r,t,t0,dur=1.2){const on=E.o3(P(t,t0-.12,.22))*(1-E.o3(P(t,t0+dur,.3)));O(r,on);T(r,`scale(${1+.06*(1-E.o3(P(t,t0-.12,.3)))})`)}
function markAt(parent,b){const m=document.createElement('div');m.className='mark';Object.assign(m.style,{left:b.x-3+'px',top:b.y+b.h*.1+'px',width:b.w+6+'px',height:b.h*.84+'px'});parent.appendChild(m);return m}
const markUpd=(m,t,t0)=>T(m,`scaleX(${E.o3(P(t,t0-.1,.35))})`);
const CURSOR=`<svg class="cursor" viewBox="0 0 24 24"><path d="M4 2.5v17.2l4.6-4.3 3 6.6 3.2-1.4-3-6.4h6.4z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><div class="rip"></div>`;
// cursor(root, t, [[t,x,y],...], [instantes de clique], escala): anda em arco, encolhe no clique e solta um anel
function cursor(root,t,k,clicks,esc=1){const cu=$(root,'.cursor'),rp=$(root,'.rip');if(t<k[0][0]||t>k[k.length-1][0]+.5){O(cu,0);O(rp,0);return}
  let x=k[0][1],y=k[0][2];for(let i=1;i<k.length;i++){const a=k[i-1],b=k[i];if(t>=a[0]){const e=E.ioe(P(t,a[0],b[0]-a[0]));x=L(a[1],b[1],e);y=L(a[2],b[2],e)-Math.sin(Math.PI*e)*24}}
  let sc=1,rr=0,ro=0;clicks.forEach(c=>{const d=t-c;if(d>-.1&&d<.12)sc=.8;if(d>=0&&d<.5){rr=.3+1.2*E.o3(d/.5);ro=1-d/.5}});
  O(cu,E.o3(P(t,k[0][0],.2)));T(cu,`translate(${x}px,${y}px) scale(${sc*esc})`);O(rp,ro);T(rp,`translate(${x+4}px,${y+4}px) scale(${rr*esc})`)}
// toque de dedo no celular
function tapUpd(el,t,t0,x,y){const d=t-t0;if(d<-.15||d>.5)return false;el.style.left=x+'px';el.style.top=y+'px';O(el,d<0?1+d/.15:1-d/.5);T(el,`scale(${d<0?1:1+d*.8})`);return true}

// ===================== montagem das cenas =====================
// S: {id: elemento da cena}, F: {id: função(tempo local)}, ORD: ordem das cenas (cortes em TEMPO.cenas[id]).
// Cada cena fica visível de PRE[id] s antes do seu corte até o corte da próxima + POS[id] s (transições sobrepostas).
function montar(S,F,ORD,PRE={},POS={}){
  window.seek=function(t){ORD.forEach((k,i)=>{const a=B[k]-(PRE[k]||0),b=(i+1<ORD.length?B[ORD[i+1]]:TEMPO.dur+1)+(POS[k]||0);const on=t>=a&&t<b;S[k].style.display=on?'block':'none';S[k].style.zIndex=i;if(on)F[k](t-B[k])});return true};
  window.DURATION=TEMPO.dur;
  window.ready=Promise.all([...document.images].map(i=>i.decode().catch(()=>0))).then(()=>{seek(0);return true});
}

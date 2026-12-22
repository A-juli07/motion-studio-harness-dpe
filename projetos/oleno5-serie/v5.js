// v5 (18/12/2026): cenas genéricas do v5 e as cenas do Itinerante que passaram para os anos.
// Só define funções; quem chama é o film.html, antes do montar(). Usa as globais da página (S, F, H, selo, qf, sobe, pop,
// entrada, fmt) e do motor/seek.js. Tudo com prefixo v5 para não colidir com as páginas que definem as peças inline (ep1, ep2).
// Palavras: v5t(f, 'palavra' | ['palavra', n] | segundos, padrão). Palavra que não existe não quebra a cena: vira o padrão e avisa no console.
const v5w=(f,w,n=0,d=0)=>{try{return qf(f,w,n)}catch(e){console.warn('v5: palavra não achada',f,w,n);return d}};
const v5t=(f,s,d=0)=>s==null?d:typeof s=='number'?s:Array.isArray(s)?v5w(f,s[0],s[1]||0,d):v5w(f,s,0,d);
const v5dur=f=>{const ws=PAL[f]||[];return ws.length?ws[ws.length-1].b:4};
const v5foto=(sc,img,x,y,w,h,pos='50% 50%',cls='')=>{H(sc,`<div class="foto ${cls}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background-image:url(fotos/${img}.jpg);background-position:${pos}"></div>`);const r=$$(sc,'.foto');return r[r.length-1]};
const v5troca=(el,lt,t0)=>{el.style.clipPath=`inset(0 0 0 ${(1-E.ioe(P(lt,t0,.7)))*100}%)`};
function v5cnt(el,lt,t0,t1,v,pre='',suf='',dec=0){V(el,lt>=t0);el.textContent=pre+fmt(v*E.o4(P(lt,t0,Math.max(.2,t1-t0))),dec)+suf}
const v5mola=(el,lt,t0,dy=260)=>{const p=spr(lt-t0,11,.55);V(el,lt>=t0);T(el,`translateY(${(1-p)*dy}px) scale(${L(.9,1,C(p))})`)};
function v5tit(sc,x,y,w,kick,linhas,fs=96,extra=''){
  H(sc,`<div class="abs v5tt" style="left:${x}px;top:${y}px;width:${w}px"><div class="k">${mk(kick)}</div>
    <div class="t" style="font-size:${fs}px;margin-top:16px">${linhas.map(mk).join('<br>')}</div>${extra}</div>`);
  const r=sc.querySelectorAll('.v5tt');const el=r[r.length-1];return {k:$(el,'.k .mk'),tt:$$(el,'.t .mk'),el}}
const v5titUpd=(o,lt,t0=-.3)=>{rev(o.k,P(lt,-.45,.6),130);o.tt.forEach((e,i)=>rev(e,P(lt,t0+i*.4,.7),140))};
// trecho de vídeo em quadros (img/<dir>/q001.jpg…); fps dos quadros extraídos: 30 (falas) ou 15 (trechos de foto)
const v5clipe=(sc,dir,n,x,y,w,h,estilo='',fps=15)=>{
  H(sc,`<div class="abs v5clp" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:hidden;${estilo}">${Array.from({length:n},(_,i)=>`<img src="img/${dir}/q${String(i+1).padStart(3,'0')}.jpg" style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:none">`).join('')}</div>`);
  const cs=$$(sc,'.v5clp'),el=cs[cs.length-1],qs=[...el.querySelectorAll('img')];
  return {el,upd:(lt,t0,vel=1)=>{const k=Math.max(0,Math.min(n-1,Math.floor((lt-t0)*fps*vel)));qs.forEach((e,i)=>{e.style.display=i===k?'block':'none'})}}};

// ---------- cena de foto e texto ----------
// o: {k, t:[linhas], fs, tw:[palavra por linha], d, dw, num:{v,pre,suf,l,w0,w1,fs}, chips:[[texto,palavra]], pill:[texto,palavra],
//     fotos:[[img,pos,palavra]], lay:'dir'|'cards'|'full', clip:[dir,n,palavra,vel], ent, x,y,w, selo}
function v5cena(f,o){const sc=S[f],lay=o.lay||'dir',X=o.x||130,fts=[],cds=[];
  if(o.selo)selo(sc,...o.selo);
  (o.fotos||[]).forEach(([img,pos],i)=>{
    if(lay==='dir')fts.push(v5foto(sc,img,o.fx||960,0,1920-(o.fx||960),1080,pos,'fade-l'));
    else if(lay==='full')fts.push(v5foto(sc,img,-40,-40,2000,1160,pos));
    else{const PS=(o.ps||[[1010,110,-2.5],[1080,450,2],[960,300,-1]])[i];H(sc,`<div class="v5card" style="left:${PS[0]}px;top:${PS[1]}px;width:${PS[3]||o.cw||780}px;height:${PS[4]||o.chh||480}px" data-r="${PS[2]}"><div class="foto" style="inset:0;background-image:url(fotos/${img}.jpg);background-position:${pos}"></div></div>`);const r=$$(sc,'.v5card');cds.push(r[r.length-1])}});
  if(lay==='full')H(sc,`<div class="abs" style="inset:0;background:linear-gradient(90deg,rgba(11,77,53,.96) 0%,rgba(11,77,53,.78) 30%,rgba(11,77,53,.2) 58%,rgba(11,77,53,0) 100%)"></div>`);
  let cv=null;if(o.clip){const [dir,n,,,fps]=o.clip;cv=v5clipe(sc,dir,n,o.cx||860,o.cy||300,o.cwid||960,o.chei||420,'border-radius:14px;box-shadow:0 30px 90px rgba(0,0,0,.5);border:4px solid rgba(242,239,230,.85);transform-origin:50% 100%',fps||15)}
  const nm=o.num;
  H(sc,`<div class="abs col" style="left:${X}px;top:${o.y||140}px;width:${o.w||800}px">
    <div class="k">${mk(o.k)}</div>
    <div class="t tt" style="font-size:${o.fs||96}px;margin-top:16px">${o.t.map(mk).join('<br>')}</div>
    ${o.d?`<div class="d dd" style="margin-top:26px">${o.d}</div>`:''}
    ${nm?`<div class="nm" style="margin-top:30px;display:flex;align-items:baseline;gap:20px"><span class="num nv" style="font-size:${nm.fs||150}px;line-height:1;color:var(--ouro);white-space:nowrap">0</span><span class="d nl">${nm.l||''}</span></div>`:''}
    ${o.chips?`<div class="chs" style="margin-top:30px">${o.chips.map(c=>`<span class="chip">${c[0]}</span>`).join('')}</div>`:''}
    ${o.pill?`<div class="pill pl" style="margin-top:22px;font-size:32px">${o.pill[0]}</div>`:''}</div>`);
  const col=$$(sc,'.col'),cl=col[col.length-1],kk=$(cl,'.k .mk'),tt=$$(cl,'.tt .mk'),dd=$(cl,'.dd'),nv=$(cl,'.nv'),nl=$(cl,'.nl'),ch=$$(cl,'.chs .chip'),pl=$(cl,'.pl');
  F[f]=lt=>{entrada(sc,lt,o.ent||'marca');
    fts.forEach((e,i)=>{const t0=i?v5t(f,o.fotos[i][2],1.5)-.3:-.5;T(e,`scale(${L(1.1,1.02,E.o3(C((lt-t0)/9)))})`);if(i)v5troca(e,lt,t0)});
    cds.forEach((e,i)=>{const t0=i?v5t(f,o.fotos[i][2],1.2)-.3:.05,p=spr(lt-t0,10,.62);V(e,lt>=t0);T(e,`translateY(${(1-p)*620}px) rotate(${(1-C(p))*(i%2?6:-6)+(+e.dataset.r)}deg)`)});
    if(cv){const t0=v5t(f,o.clip[2],.1)-.3,p=spr(lt-t0,9,.62);V(cv.el,lt>=t0);T(cv.el,`translateY(${(1-p)*700}px) rotate(${(1-C(p))*5}deg)`);cv.upd(lt,t0,o.clip[3]||1)}
    rev(kk,P(lt,-.45,.6),130);tt.forEach((e,i)=>rev(e,P(lt,v5t(f,(o.tw||[])[i],-.3+i*.4)-(o.tw&&o.tw[i]!=null?.25:0),.7),140));
    if(dd)O(dd,E.o3(P(lt,v5t(f,o.dw,.8)-.2,.6))*.95);
    if(nm){const t0=v5t(f,nm.w0,1)-.15,t1=v5t(f,nm.w1,t0+1)+.45;v5cnt(nv,lt,t0,t1,nm.v,nm.pre||'',nm.suf||'',nm.dec||0);O(nl,E.o3(P(lt,t1-.3,.5)))}
    (o.chips||[]).forEach((c,i)=>pop(ch[i],lt,v5t(f,c[1],1+i*.3)-.15));
    if(pl)pop(pl,lt,v5t(f,o.pill[1],1.5)-.1)};}

// ---------- atendimentos do ano: cartão com o número e o gráfico que vai crescendo ----------
const V5AT=[[2022,123164,'123.164'],[2023,172525,'172.525'],[2024,201000,'201 mil+'],[2025,231749,'231.749']];
function v5grafico(sc,X0,BY,HM,DX,W,FS){const MAX=231749;
  H(sc,`<div class="abs gbase" style="left:${X0-24}px;top:${BY}px;width:${DX*3+W+48}px;height:3px;background:rgba(242,239,230,.45)"></div>
  ${V5AT.map(([a,v,lb],i)=>{const h=v/MAX*HM;return `<div class="abs gsl gsl${i}" style="left:${X0+i*DX}px;top:${BY-h}px;width:${W}px;height:${h}px;border-radius:8px 8px 0 0;border:2px dashed rgba(242,239,230,.28)"></div>
    <div class="abs gb gb${i}" style="left:${X0+i*DX}px;top:${BY-h}px;width:${W}px;height:${h}px;border-radius:8px 8px 0 0;background:var(--acento);transform-origin:50% 100%"></div>
    <div class="abs num gv gv${i}" style="left:${X0+i*DX-60}px;width:${W+120}px;text-align:center;top:${BY-h-FS*1.25}px;font-size:${FS}px;line-height:1.1;color:var(--papel);white-space:nowrap">${lb}</div>
    <div class="abs t gy gy${i}" style="left:${X0+i*DX-20}px;width:${W+40}px;text-align:center;top:${BY+14}px;font-size:${FS*.8}px;color:rgba(242,239,230,.75)">${a}</div>`}).join('')}`);
  return V5AT.map((_,i)=>({sl:$(sc,'.gsl'+i),b:$(sc,'.gb'+i),v:$(sc,'.gv'+i),y:$(sc,'.gy'+i)}))}
function v5atend(f,ano,o){const sc=S[f];selo(sc,1150,-160,1050,.24);const idx=V5AT.findIndex(a=>a[0]==ano);
  H(sc,`<div class="abs" style="left:130px;top:150px;width:860px"><div class="k">${mk('Atendimentos em '+ano)}</div>
    <div class="num big" style="font-size:${o.fsn||190}px;line-height:1;margin-top:26px;color:var(--ouro);white-space:nowrap">0</div>
    <div class="t lab" style="font-size:54px;margin-top:18px">${mk(o.lab||'atendimentos no ano')}</div>
    ${o.sub?`<div class="d sub" style="margin-top:30px">${o.sub}</div>`:''}
    <div class="cap fon" style="margin-top:40px">Fonte: ASCOM/DPE-RR, ANADEP e Portal da Transparência</div></div>`);
  const G=v5grafico(sc,1040,800,520,190,140,40),kk=$(sc,'.k .mk'),big=$(sc,'.big'),lab=$(sc,'.lab .mk'),sub=$(sc,'.sub'),fon=$(sc,'.fon');
  G.forEach((g,i)=>{if(i==idx){g.b.style.background='var(--ouro)';g.v.style.color='var(--ouro)';g.y.style.color='var(--papel)'}});
  F[f]=lt=>{entrada(sc,lt,'cima');rev(kk,P(lt,-.45,.6),130);
    const t0=v5t(f,o.w0,.5)-.15,t1=v5t(f,o.w1,t0+1.2)+.5;
    if(o.k1)v5cnt(big,lt,t0,t1,o.v/o.k1,o.pre||'',o.suf||'');else v5cnt(big,lt,t0,t1,o.v,o.pre||'',o.suf||'');
    rev(lab,P(lt,t1-.2,.6),130);if(sub)O(sub,E.o3(P(lt,v5t(f,o.wsub,t1)-.2,.6))*.95);O(fon,E.o3(P(lt,t1,.6))*.85);
    G.forEach((g,i)=>{O(g.y,E.o3(P(lt,-.2+i*.12,.4)));
      if(i<idx){const p=E.o4(P(lt,-.1+i*.15,.8));T(g.b,`scaleY(${p})`);O(g.v,E.o3(P(lt,.3+i*.15,.4)));O(g.sl,0)}
      else if(i==idx){const p=E.o4(P(lt,t0,t1-t0));T(g.b,`scaleY(${p})`);O(g.v,E.o3(P(lt,t1-.3,.4)));O(g.sl,1-p)}
      else{T(g.b,'scaleY(0)');O(g.v,0);O(g.sl,E.o3(P(lt,.2,.5)))}})};}
// quadro final: as quatro barras, o crescimento (modo 0) e o total acumulado (modo 1)
function v5painel(f,modo){const sc=S[f];selo(sc,-300,-220,880,.2);
  H(sc,`<div class="abs" style="left:130px;top:110px"><div class="k">${mk('Evolução dos atendimentos')}</div>
    <div class="t tp" style="font-size:84px;margin-top:14px">${mk('2022 a <em>2025</em>')}</div></div>
   <div class="abs cap" style="left:130px;top:1000px">Fonte: ASCOM/DPE-RR, ANADEP e Portal da Transparência</div>
   <div class="abs tile cr" style="left:1290px;top:250px;width:500px;height:270px"><div class="k" style="color:var(--acento)">Crescimento</div><div class="num crv" style="font-size:100px;white-space:nowrap;line-height:1.1;color:var(--ouro);margin-top:14px">+0,00%</div><div class="d" style="font-size:28px">de 2022 para 2025</div></div>
   <div class="abs tile ac" style="left:1290px;top:560px;width:500px;height:270px"><div class="k" style="color:var(--acento)">Total acumulado</div><div class="num acv" style="font-size:104px;white-space:nowrap;line-height:1.1;color:var(--ouro);margin-top:14px">0 mil+</div><div class="d" style="font-size:28px">atendimentos de 2022 a 2025</div></div>`);
  const G=v5grafico(sc,170,880,560,270,190,46),kk=$(sc,'.k .mk'),tp=$(sc,'.tp .mk'),cr=$(sc,'.cr'),crv=$(sc,'.crv'),ac=$(sc,'.ac'),acv=$(sc,'.acv');
  G[3].b.style.background='var(--ouro)';G.forEach(g=>O(g.sl,0));
  F[f]=lt=>{entrada(sc,lt,modo?'cima':'circ');rev(kk,P(lt,-.45,.6),130);rev(tp,P(lt,-.3,.7),140);
    G.forEach((g,i)=>{const t0=modo?-1:-.2+i*.2,p=E.o4(P(lt,t0,.9));T(g.b,`scaleY(${p})`);O(g.v,E.o3(P(lt,t0+.5,.4)));O(g.y,E.o3(P(lt,t0,.4)))});
    if(!modo){v5mola(cr,lt,v5t(f,'oitenta',1.5)-.3,200);const t0=v5t(f,'oitenta',1.5)-.1;crv.textContent='+'+fmt(88.16*E.o4(P(lt,t0,1.1)),2)+'%';V(ac,false)}
    else{V(cr,true);T(cr,'none');crv.textContent='+88,16%';v5mola(ac,lt,v5t(f,'setecentos',2)-.3,200);const t0=v5t(f,'setecentos',2)-.1;acv.textContent=fmt(728*E.o4(P(lt,t0,1.1)))+' mil+'}};}

// ---------- fala do Dr. Oleno (áudio e imagem do vídeo do Condege) ----------
function v5oleno(f,o){const sc=S[f];selo(sc,-300,440,880,.2);
  const cv=v5clipe(sc,o.clip[0],o.clip[1],660,110,1160,561,'border-radius:16px;box-shadow:0 30px 90px rgba(0,0,0,.5)',30);
  H(sc,`<div class="abs" style="left:130px;top:130px;width:470px"><div class="k">${mk(o.k)}</div>
    <div class="t fr" style="font-size:${o.fs||50}px;line-height:1.18;margin-top:26px;font-style:italic">${o.frase.map(l=>mk(l)).join('<br>')}</div>
    <div class="cap nm" style="margin-top:34px">Oleno Inácio de Matos<br>presidente do Condege, 2023–2025</div></div>`);
  const kk=$(sc,'.k .mk'),fr=$$(sc,'.fr .mk'),nm=$(sc,'.nm');
  F[f]=lt=>{entrada(sc,lt,'circ');const t0=TEMPO.falas[f]-B[f],d=o.dur;rev(kk,P(lt,-.4,.6),130);
    const p=spr(lt+.1,9,.7);T(cv.el,`translateY(${(1-p)*600}px) rotate(${(1-C(p))*4}deg)`);cv.upd(lt,t0,1);
    fr.forEach((e,i)=>rev(e,P(lt,t0+(o.lt?o.lt[i]:d*i/fr.length)-.1,.6),130));O(nm,E.o3(P(lt,t0+.6,.6))*.9)};}

// ---------- lista: título + itens que entram na palavra ----------
// o: {k,t,fs,itens:[[texto,sub,palavra]],foto:[img,pos],x0,w}
function v5lista(f,o){const sc=S[f];if(!o.foto)selo(sc,1250,-200,1000,.22);
  const fp=o.foto?v5foto(sc,o.foto[0],0,0,860,1080,o.foto[1],'fade-r'):null;
  const X=o.foto?930:130,tit=v5tit(sc,X,o.y||110,o.foto?900:1600,o.k,o.t,o.fs||92);
  const n=o.itens.length,RH=o.rh||(n>5?96:118),top=o.top||(o.y||110)+(o.t.length*(o.fs||92))+110,W=o.foto?860:(o.w||1200);
  H(sc,o.itens.map(([a,b],i)=>`<div class="v5it it${i}" style="left:${X}px;top:${top+i*RH}px;width:${W}px;height:${RH-16}px">
     <i style="position:absolute;left:26px;top:${(RH-16)/2-9}px;width:18px;height:18px;border-radius:50%;background:var(--ouro)"></i>
     <div style="position:absolute;left:66px;right:20px;top:${b?10:(RH-16)/2-26}px"><div class="t" style="font-size:${b?40:44}px;white-space:nowrap">${a}</div>${b?`<div style="font-size:25px;margin-top:2px;color:rgba(242,239,230,.85)">${b}</div>`:''}</div></div>`).join(''));
  const its=o.itens.map((_,i)=>$(sc,'.it'+i));
  F[f]=lt=>{entrada(sc,lt,o.ent||'dir');if(fp)T(fp,`scale(${L(1.1,1.02,E.o3(C(lt/10)))})`);v5titUpd(tit,lt,-.3);
    o.itens.forEach(([, ,w],i)=>{const t0=v5t(f,w,.8+i*.35)-.3,p=spr(lt-t0,11,.6);V(its[i],lt>=t0);T(its[i],`translateX(${(1-p)*420}px)`)})};}

// ---------- placar do ano ----------
function v5placar(f,ano,TL,kick='Em resumo'){const sc=S[f];selo(sc,1050,-180,1150,.3);
  const n=TL.length,cols=n>5?Math.ceil(n/2):n,W=(1696-(cols-1)*24)/cols,HH=n>5?270:360;
  H(sc,`<div class="abs" style="left:112px;top:${n>5?100:150}px"><div class="k">${mk(kick)}</div><div class="t" style="font-size:${n>5?96:120}px;margin-top:10px">${mk(ano)}</div></div>
  ${TL.map(([v,l],i)=>`<div class="abs tile tl${i}" style="left:${112+(i%cols)*(W+24)}px;top:${(n>5?330:470)+Math.floor(i/cols)*(HH+24)}px;width:${W}px;height:${HH}px;padding:${n>5?26:36}px 26px">
     <div class="num" style="font-size:${v.length>5?(n>5?54:62):v.length>3?(n>5?66:80):(n>5?84:104)}px;line-height:1.1;color:var(--ouro);height:${n>5?86:126}px;display:flex;align-items:flex-end;white-space:nowrap">${v}</div>
     <div style="height:3px;width:56px;background:var(--acento);margin-top:${n>5?14:22}px"></div>
     <div style="font-size:${n>5?26:30}px;line-height:1.25;margin-top:${n>5?12:18}px">${l}</div></div>`).join('')}`);
  const kk=$(sc,'.k .mk'),tt=$(sc,'.t .mk'),ts=TL.map((_,i)=>$(sc,'.tl'+i));
  F[f]=lt=>{entrada(sc,lt,'cima');rev(kk,P(lt,-.45,.6),130);rev(tt,P(lt,-.2,.7),130);
    TL.forEach(([, ,w],i)=>{const t0=v5t(f,w,1+i*.4)-.25,p=spr(lt-t0,11,.55);V(ts[i],lt>=t0);T(ts[i],`translateY(${(1-p)*260}px) scale(${L(.9,1,C(p))})`)})};}

// ---------- organograma da DCL (Lei 2.008/2024): acende cargo a cargo, contador de 1 a 9 ----------
function v5dcl(f){const sc=S[f];selo(sc,-300,-200,820,.2);
  const tit=v5tit(sc,130,90,900,'Diretoria de Compras e Licitações',['Uma estrutura','<em>especializada</em>'],80);
  const BX=[['Diretor de Compras e Licitações',960,330,520,80,'diretoria',0]];
  [0,1,2].forEach(i=>BX.push(['Agente de Contratação e Pregoeiro',520+i*0,460+i*92,0,0,'agentes',i]));
  H(sc,`<div class="abs num cont" style="left:130px;top:430px;font-size:240px;line-height:1;color:var(--ouro)">0</div>
   <div class="abs t cl" style="left:140px;top:680px;font-size:46px">${mk('cargos na DCL')}</div>
   <div class="abs pill sl" style="left:140px;top:790px;font-size:30px">Nova Lei de Licitações · Lei 14.133/2021</div>
   <div class="abs cap rd" style="left:140px;top:870px">Lei Estadual nº 2.008, de 4 de julho de 2024</div>
   <svg class="abs" style="left:0;top:0" width="1920" height="1080"><g class="ln" stroke="rgba(191,242,211,.5)" stroke-width="3" fill="none">
     <path d="M1300 270 V330 M920 330 H1690 M920 330 V360 M1300 330 V360 M1690 330 V360 M1690 640 V700"/></g></svg>
   <div class="v5box b0" style="left:1060px;top:190px;width:480px;height:80px;font-size:28px">Diretor de Compras e Licitações</div>
   ${[0,1,2].map(i=>`<div class="v5box b${1+i}" style="left:780px;top:${360+i*96}px;width:280px;height:80px">Agente de Contratação e Pregoeiro</div>`).join('')}
   ${[0,1,2].map(i=>`<div class="v5box b${4+i}" style="left:1160px;top:${360+i*96}px;width:280px;height:80px">Membro da Equipe de Apoio</div>`).join('')}
   <div class="v5box b7" style="left:1540px;top:360px;width:300px;height:280px;font-size:25px">Divisão de Editais, Publicações e Apoio Operacional</div>
   <div class="v5box b8" style="left:1540px;top:700px;width:300px;height:120px;font-size:25px">Seção de Gestão de Publicações</div>`);
  const bs=Array.from({length:9},(_,i)=>$(sc,'.b'+i)),ct=$(sc,'.cont'),cl=$(sc,'.cl .mk'),sl=$(sc,'.sl'),rd=$(sc,'.rd'),ln=$(sc,'.ln');
  F[f]=lt=>{entrada(sc,lt,'dir');v5titUpd(tit,lt,v5t(f,'estrutura',1)-.5);O(ln,E.o3(P(lt,.1,.6)));
    const ts=[v5t(f,'especializada',1)-.1];const ta=v5t(f,'agentes',2),tb=v5t(f,'equipe',3),te=v5t(f,'chefias',4);
    [ta,ta+.25,ta+.5,tb,tb+.25,tb+.5,te,te+.4].forEach(t=>ts.push(t-.1));
    let k=0;bs.forEach((b,i)=>{const on=lt>=ts[i];if(on)k=i+1;b.classList.toggle('on',on);O(b,on?1:E.o3(P(lt,.1,.6))*.85);T(b,`scale(${on?1+.06*Math.max(0,1-(lt-ts[i])/.35):1})`)});
    ct.textContent=k;pop(ct,lt,ts[0]-.1);rev(cl,P(lt,ts[0],.6),130);pop(sl,lt,v5t(f,'lei',.6)-.1);O(rd,E.o3(P(lt,v5t(f,'avanco',5),.6))*.9)};}

// ---------- 2026: TI de 2 para 5 divisões ----------
function v5ti(f){const sc=S[f];selo(sc,1250,-200,1000,.2);
  const tit=v5tit(sc,130,110,1600,'Nova estrutura · março de 2026',['Tecnologia da <em>Informação</em>'],84);
  const A=['Infraestrutura','Modernização e Governança'],B5=['Infraestrutura e Segurança da Informação','Manutenção e Suporte','Banco de Dados','Desenvolvimento e Gestão de Sistemas','Governança e Projetos'];
  H(sc,`<div class="abs t" style="left:130px;top:360px;font-size:56px;color:rgba(242,239,230,.7)">2025</div><div class="abs num n2" style="left:130px;top:430px;font-size:120px;line-height:1">2</div>
   ${A.map((a,i)=>`<div class="v5box a${i}" style="left:${400+i*330}px;top:380px;width:300px;height:120px;font-size:27px">${a}</div>`).join('')}
   <div class="abs t" style="left:130px;top:610px;font-size:56px;color:var(--ouro)">2026</div><div class="abs num n5" style="left:130px;top:680px;font-size:120px;line-height:1;color:var(--ouro)">5</div>
   ${B5.map((a,i)=>`<div class="v5box c${i}" style="left:${400+i*284}px;top:630px;width:264px;height:150px;font-size:25px">${a}</div>`).join('')}
   <div class="abs pill dv" style="left:${400+3*284}px;top:810px;font-size:28px">só para desenvolver sistemas</div>
   <div class="abs d s4" style="left:130px;top:556px;font-size:30px;color:rgba(242,239,230,.8)">divisões · 4 seções</div><div class="abs d s9" style="left:130px;top:806px;font-size:30px;color:var(--ouro)">divisões · 9 seções</div>`);
  const as=A.map((_,i)=>$(sc,'.a'+i)),cs=B5.map((_,i)=>$(sc,'.c'+i)),dv=$(sc,'.dv'),n2=$(sc,'.n2'),n5=$(sc,'.n5'),s4=$(sc,'.s4'),s9=$(sc,'.s9');
  F[f]=lt=>{entrada(sc,lt,'cima');v5titUpd(tit,lt,-.3);const t2=v5t(f,'duas',1),t5=v5t(f,'cinco',2),td=v5t(f,'desenvolver',3);
    pop(n2,lt,t2-.2);as.forEach((e,i)=>v5mola(e,lt,t2-.1+i*.15,120));pop(n5,lt,t5-.2);
    cs.forEach((e,i)=>{v5mola(e,lt,t5-.1+i*.14,160);e.classList.toggle('on',i==3&&lt>=td-.1)});pop(dv,lt,td);pop(s4,lt,v5t(f,'quatro',1.5)-.1);pop(s9,lt,v5t(f,'nove',3)-.1)};}

// ---------- 2026: caixas novas no organograma ----------
function v5caixas(f){const sc=S[f];selo(sc,-300,-200,820,.2);
  const tit=v5tit(sc,130,100,1600,'Organograma de 2026',['Lugar <em>próprio</em>'],90);
  const G=[['Defensoria Itinerante','itinerante'],['Assessoria de Proteção de Dados','protecao'],['Assessoria Militar','militar'],['Divisão de Transportes','transportes']];
  const OUT=['Corregedoria Adjunta','Gabinete da Diretoria-Geral','Seção de Diligências','Seção de Atendimento Virtual','Seção de Gestão de Frota','Seção de Tributos','Seção de Gestão de Diárias'];
  H(sc,G.map(([a],i)=>`<div class="v5box on g${i}" style="left:${130+i*420}px;top:320px;width:390px;height:170px;font-size:36px">${a}</div>`).join('')+
   `<div class="abs k ok" style="left:130px;top:560px">${mk('E mais')}</div><div class="abs" style="left:130px;top:610px;width:1660px">${OUT.map(a=>`<span class="chip oc">${a}</span>`).join('')}</div>
    <div class="abs cnt" style="left:130px;top:800px;display:flex;gap:70px">${[['Divisões','13','17'],['Seções','20','27']].map(([n,a,b])=>`<div style="display:flex;align-items:baseline;gap:20px"><span class="d" style="font-size:34px">${n}</span><span class="num" style="font-size:80px;color:rgba(242,239,230,.75)">${a}</span><span class="num" style="font-size:60px;color:var(--acento)">→</span><span class="num" style="font-size:80px;color:var(--ouro)">${b}</span></div>`).join('')}</div>`);
  const gs=G.map((_,i)=>$(sc,'.g'+i)),ok=$(sc,'.ok .mk'),oc=$$(sc,'.oc'),cnt=$(sc,'.cnt');
  F[f]=lt=>{entrada(sc,lt,'dir');v5titUpd(tit,lt,v5t(f,'lugar',1)-.5);G.forEach(([,w],i)=>v5mola(gs[i],lt,v5t(f,w,.5+i*.6)-.3,200));
    const t1=v5t(f,'transportes',3)+.4;rev(ok,P(lt,t1,.5),130);oc.forEach((e,i)=>pop(e,lt,t1+.2+i*.12));sobe(cnt,lt,t1+1.2,40)};}

// ---------- sistema próprio: logo + nome + o que faz ----------
// o: {logo:'img/sis/x.svg', lw, nome, k, chips:[[t,w]], grad, acento}
function v5sis(f,o){const sc=S[f];if(o.grad)sc.style.background=o.grad;selo(sc,1250,-200,1000,.18);
  H(sc,`<div class="v5logo lg" style="left:130px;top:170px;width:380px;height:380px"><img src="${o.logo}" style="width:${o.lw||260}px;max-height:300px;object-fit:contain"></div>
   <div class="abs" style="left:600px;top:170px;width:1200px"><div class="k">${mk(o.k||'Sistemas próprios · 2026')}</div>
     <div class="t nm" style="font-size:130px;margin-top:14px;${o.acento?`color:${o.acento}`:''}">${mk(o.nome)}</div>
     <div class="chs" style="margin-top:40px">${o.chips.map(c=>`<span class="chip" style="font-size:33px">${c[0]}</span>`).join('')}</div></div>`);
  const lg=$(sc,'.lg'),kk=$(sc,'.k .mk'),nm=$(sc,'.nm .mk'),ch=$$(sc,'.chs .chip');
  F[f]=lt=>{entrada(sc,lt,'dir');const p=spr(lt+.05,10,.6);T(lg,`translateY(${(1-p)*500}px) rotate(${(1-C(p))*-8}deg)`);
    rev(kk,P(lt,-.4,.6),130);rev(nm,P(lt,-.2,.7),140);o.chips.forEach((c,i)=>pop(ch[i],lt,v5t(f,c[1],1+i*.5)-.15))};}

// ---------- ano: título grande (2025, Jubileu de Prata) ----------
function v5ano(f,dig,ws,l1,l2,w1,w2){const sc=S[f];const sl=selo(sc,880,-60,1200,.36);
  H(sc,`<svg class="abs" style="left:1060px;top:120px" width="760" height="760" viewBox="0 0 760 760"><circle class="ar" cx="380" cy="380" r="330" fill="none" stroke="#D9DEE2" stroke-width="10" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-90 380 380)"/>
     <circle class="ar2" cx="380" cy="380" r="300" fill="none" stroke="rgba(217,222,226,.35)" stroke-width="3" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-90 380 380)"/></svg>
   <div class="abs t num ano" style="left:110px;top:150px;font-size:280px;color:var(--papel)">${dig.split('').map(mk).join('')}</div>
   <div class="abs t sub" style="left:118px;top:470px;font-size:78px">${mk(l1)}</div><div class="abs t sub2" style="left:118px;top:570px;font-size:78px">${mk(l2)}</div>`);
  const dg=$$(sc,'.ano .mk'),s1=$(sc,'.sub .mk'),s2=$(sc,'.sub2 .mk'),ar=$(sc,'.ar'),ar2=$(sc,'.ar2');
  F[f]=lt=>{entrada(sc,lt,'circ');T(sl,`rotate(${lt*2}deg)`);dg.forEach((e,i)=>rev(e,P(lt,v5t(f,ws[i],.2+i*.25)-.12,.55),120));
    rev(s1,P(lt,v5t(f,w1,1.5)-.15,.6),130);rev(s2,P(lt,v5t(f,w2,2)-.15,.6),130);
    const p=E.ioe(P(lt,v5t(f,w2,2)-.3,1.6));ar.setAttribute('stroke-dashoffset',1-p);ar2.setAttribute('stroke-dashoffset',1-E.ioe(P(lt,v5t(f,w2,2),1.8)))};}

// ======================= cenas do Itinerante (v4, ep. 5) que entram nos anos =======================
function v5carreta(f){const sc=S[f];
  const ft=v5foto(sc,'carreta',-60,-150,2040,1360,'50% 50%');
  H(sc,`<div class="abs" style="left:0;right:0;top:420px;bottom:0;background:linear-gradient(180deg,rgba(11,77,53,0) 0%,rgba(11,77,53,.92) 40%,rgba(11,77,53,1) 100%)"></div>
   <div class="abs pill ar" style="left:130px;top:830px;font-size:36px">1ª ação · Arraial do Anauá</div>`);
  const cv=v5clipe(sc,'carreta_video',150,1350,50,450,800,'border-radius:16px;box-shadow:0 30px 90px rgba(0,0,0,.5);border:4px solid rgba(242,239,230,.9);transform-origin:50% 100%',30);
  const tit=v5tit(sc,120,600,1100,'Julho de 2024',['Carreta dos <em>Direitos</em>'],116);const ar=$(sc,'.ar');
  F[f]=lt=>{entrada(sc,lt,'esq');const p=E.o3(C((lt+.4)/2.6));T(ft,`translateX(${(1-p)*110}px) scale(${L(1.0,1.04,C(lt/7))})`);
    rev(tit.k,P(lt,v5t(f,'julho',.3)-.25,.6),130);rev(tit.tt[0],P(lt,v5t(f,'carreta',.8)-.3,.7),140);pop(ar,lt,v5t(f,'arraial',2)-.2);
    {const t0=v5t(f,'chegou',.6)-.5,p=spr(lt-t0,9,.62);V(cv.el,lt>=t0);T(cv.el,`translateY(${(1-p)*900}px) rotate(${2.5+(1-C(p))*8}deg)`);cv.upd(lt,t0,.8)}};}
function v5existir(f){const sc=S[f];selo(sc,1250,-200,1000,.24);
  const fa=v5foto(sc,'existir_fila',0,0,900,1080,'38% 50%','fade-r'),fb=v5foto(sc,'existir_doc',0,0,900,1080,'14% 40%','fade-r');
  const tit=v5tit(sc,960,110,880,'Abril de 2025 · dias 14 e 15',['Direito de','<em>Existir</em>'],104,`<div class="d gr" style="margin-top:20px;font-size:36px">Documentos de graça a quem nunca teve</div>`);
  const DC=[['Registro tardio','registro'],['Certidões','certidoes'],['Identidade','identidade'],['CPF','cpf']];
  H(sc,`<div class="abs dcs" style="left:960px;top:560px;width:860px;height:240px">${DC.map(([n],i)=>`<div class="docc" style="left:${i*216}px"><u></u><i></i><i style="width:70%"></i><b>${n}</b></div>`).join('')}</div>`);
  const gr=$(sc,'.gr'),ds=$$(sc,'.docc');
  F[f]=lt=>{entrada(sc,lt,'cima');const td=v5t(f,'documentos',3);T(fa,`scale(${L(1.1,1.02,E.o3(C(lt/8)))})`);T(fb,`scale(${L(1.12,1.02,E.o3(C((lt-td)/9)))})`);v5troca(fb,lt,td-.3);
    rev(tit.k,P(lt,v5t(f,'abril',.3)-.25,.6),130);tit.tt.forEach((e,i)=>rev(e,P(lt,v5t(f,'direito',1.5)-.3+i*.45,.7),140));O(gr,E.o3(P(lt,v5t(f,'graca',3)-.3,.6))*.95);
    DC.forEach(([,w],i)=>{const t0=v5t(f,w,4+i*.5)-.2,p=spr(lt-t0,11,.55);V(ds[i],lt>=t0);T(ds[i],`translateY(${(1-p)*220}px) rotate(${[-2.5,1.5,-1.5,2.5][i]*C(p)}deg)`)})};}
function v5existirServ(f){const sc=S[f];selo(sc,-300,440,880,.24);
  const fa=v5foto(sc,'existir_dentro',1180,120,620,460,'50% 45%','pol');
  const tit=v5tit(sc,130,110,1000,'Direito de Existir · para quê',['Contra o','<em>sub-registro civil</em>'],96,
    `<div class="d inv" style="margin-top:24px;font-size:36px;width:940px">e a invisibilidade de quem não tem documento</div>`);
  const SV=[['Corrige','e restaura registros','corrige'],['Resolve','registros em duplicidade','resolve'],['Altera','nome','altera'],['Emite','a Carteira de Identidade Nacional','emite']];
  H(sc,SV.map(([a,b],i)=>`<div class="abs tile sv${i}" style="left:${130+i*420}px;top:620px;width:396px;height:230px;padding:30px 26px">
     <div class="t" style="font-size:56px;color:var(--ouro)">${a}</div><div style="height:3px;width:56px;background:var(--acento);margin-top:14px"></div>
     <div style="font-size:31px;line-height:1.2;margin-top:14px">${b}</div></div>`).join(''));
  const inv=$(sc,'.inv'),sv=SV.map((_,i)=>$(sc,'.sv'+i));
  F[f]=lt=>{entrada(sc,lt,'dir');rev(tit.k,P(lt,-.4,.6),130);rev(tit.tt[0],P(lt,v5t(f,'combate',.5)-.3,.7),140);rev(tit.tt[1],P(lt,v5t(f,'sub',1)-.2,.7),140);
    const p=spr(lt-.2,9,.7);V(fa,lt>=.2);T(fa,`translateY(${(1-p)*700}px) rotate(${2.5+(1-C(p))*6}deg)`);
    O(inv,E.o3(P(lt,v5t(f,'invisibilidade',2)-.2,.5))*.95);SV.forEach(([, ,w],i)=>v5mola(sv[i],lt,v5t(f,w,4+i)-.25,220))};}
function v5prev(f){const sc=S[f];selo(sc,-300,440,880,.24);
  const fa=v5foto(sc,'prev_tenda',1080,110,370,640,'50% 30%','pol'),fb=v5foto(sc,'prev_dentro',1486,210,370,640,'50% 60%','pol');
  const tit=v5tit(sc,130,110,900,'Agosto de 2025',['Mutirão','<em>Previdenciário</em>'],104,
    `<div class="pill pin" style="margin-top:26px;font-size:32px">com o INSS</div><div class="chs" style="margin-top:26px">${['Aposentadorias','BPC','Outros benefícios'].map(c=>`<span class="chip" style="font-size:34px">${c}</span>`).join('')}</div>`);
  H(sc,`<div class="abs lgs" style="left:130px;top:650px;width:900px"><div class="k">${mk('No interior de Roraima')}</div>
    <div style="margin-top:22px">${['São João da Baliza','Caroebe'].map(n=>`<div class="lug">${n}</div>`).join('')}</div></div>`);
  const ch=$$(sc,'.chs .chip'),lk=$(sc,'.lgs .mk'),lg=$$(sc,'.lug'),pin=$(sc,'.pin');
  F[f]=lt=>{entrada(sc,lt,'dir');
    [fa,fb].forEach((e,i)=>{const p=spr(lt-(.1+i*.5),9,.7);V(e,lt>=.1+i*.5);T(e,`translateY(${(1-p)*700}px) rotate(${[-2.5,2][i]+(1-C(p))*[-6,6][i]}deg)`)});
    rev(tit.k,P(lt,-.3,.6),130);pop(pin,lt,v5t(f,'inss',2)-.2);tit.tt.forEach((e,i)=>rev(e,P(lt,v5t(f,'mutirao',.8)-.3+i*.5,.7),140));
    ['aposentadorias','bpc','outros'].forEach((w,i)=>pop(ch[i],lt,v5t(f,w,3+i*.4)-.15));
    rev(lk,P(lt,v5t(f,'sao',5)-.5,.6),130);['sao','caroebe'].forEach((w,i)=>sobe(lg[i],lt,v5t(f,w,5+i*.6)-.2,30))};}
function v5prevServ(f){const sc=S[f];
  const fa=v5foto(sc,'prev_dupla',0,0,860,1080,'50% 40%','fade-r');
  const tit=v5tit(sc,930,110,900,'Mutirão Previdenciário · longe da capital',['Resolve','<em>ali mesmo</em>'],104);
  const SV=[['Salário-maternidade','salario'],['Pensão por morte','pensao'],['Benefício por incapacidade','beneficio'],['Extratos','extratos'],['Desbloqueio de benefícios','desbloqueio']];
  H(sc,SV.map(([n],i)=>`<div class="abs sv${i}" style="left:930px;top:${420+i*92}px;width:860px;height:78px;border-radius:12px;background:rgba(6,40,28,.5);border:2px solid rgba(191,242,211,.4);display:flex;align-items:center;gap:22px;padding:0 26px;transform-origin:0 50%">
     <i style="display:block;width:18px;height:18px;border-radius:50%;background:var(--ouro);flex:none"></i><span class="t" style="font-size:42px">${n}</span></div>`).join(''));
  const sv=SV.map((_,i)=>$(sc,'.sv'+i));
  F[f]=lt=>{entrada(sc,lt,'cima');T(fa,`scale(${L(1.1,1.02,E.o3(C(lt/10)))})`);rev(tit.k,P(lt,-.4,.6),130);
    rev(tit.tt[0],P(lt,v5t(f,'resolve',.3)-.3,.7),140);rev(tit.tt[1],P(lt,v5t(f,'ali',.8)-.2,.7),140);
    SV.forEach(([,w],i)=>{const t0=v5t(f,w,2+i*.6)-.3,p=spr(lt-t0,11,.6);V(sv[i],lt>=t0);T(sv[i],`translateX(${(1-p)*420}px)`)})};}
function v5casadosDireitos(f){const sc=S[f];
  const ft=v5foto(sc,'casados_publico',-40,-40,2000,1160,'50% 40%');
  H(sc,`<div class="abs" style="inset:0;background:linear-gradient(90deg,rgba(11,77,53,.97) 0%,rgba(11,77,53,.9) 46%,rgba(11,77,53,.55) 100%)"></div>
   <div class="abs" style="left:130px;top:140px"><div class="k">${mk('Casamento civil gratuito')}</div></div>
   <div class="abs t ls" style="left:124px;top:230px;font-size:112px;line-height:1.16">${mk('Formaliza a <em>união</em>')}<br>${mk('Dá <em>segurança jurídica</em>')}<br>${mk('Protege os <em>direitos</em>')}</div>
   <div class="abs t fm" style="left:130px;top:650px;font-size:74px"><em>${mk('da família')}</em></div>`);
  const kk=$(sc,'.k .mk'),ls=$$(sc,'.ls .mk'),fm=$(sc,'.fm .mk');
  F[f]=lt=>{entrada(sc,lt,'esq');T(ft,`scale(${L(1.08,1,C(lt/9))})`);rev(kk,P(lt,v5t(f,'casamento',.1)-.2,.6),130);
    ['formaliza','da','protege'].forEach((w,i)=>rev(ls[i],P(lt,v5t(f,w,1+i)-.2,.7),130));rev(fm,P(lt,v5t(f,'familia',4)-.25,.6),130)};}
// Enfim, Casados! ano a ano (v5: 2025 = 539, Cadeia Pública 2025 = 20; total da gestão 1.882)
const V5CAS=[[2023,572,''],[2024,369,''],[2025,539,''],[2026,402,'≈ ']];
function v5anoCasados(f,idx,cfg){const sc=S[f],[ano,tot,pre]=V5CAS[idx],n=cfg.rows.length,RH=n>4?62:n>3?100:116,FS=n>4?32:40,MAXV=270;
  sc._m=[120+idx*225+102,980];
  const fts=(cfg.fotos||[]).map(([img,pos])=>v5foto(sc,img,1080,0,840,1080,pos,'fade-l'));
  H(sc,`<div class="abs" style="left:120px;top:70px"><div class="k">${mk('Enfim, Casados! · '+ano)}</div></div>
   <div class="abs cab" style="left:114px;top:104px;display:flex;align-items:baseline;gap:30px;white-space:nowrap">
     <span class="num tot" style="font-size:150px;line-height:1;color:var(--ouro)">0</span><span class="t cs" style="font-size:50px">${mk('casais')}</span></div>
   <div class="abs lst" style="left:120px;top:${cfg.top||300}px;width:${cfg.fotos?900:820}px">${cfg.rows.map(([nm,sub,v])=>`<div class="row" style="height:${RH}px">
      <div style="position:absolute;left:0;top:0;font-size:${FS}px;white-space:nowrap">${nm}${sub?` <span style="color:rgba(242,239,230,.66);font-size:.8em">· ${sub}</span>`:''}</div>
      <div class="bar" style="position:absolute;left:0;top:${Math.round(FS*1.42)}px;height:10px;width:${Math.max(8,v/MAXV*690)}px;background:var(--acento);border-radius:5px;transform-origin:0 50%"></div>
      <div class="num" style="position:absolute;right:0;top:${-Math.round(FS*.22)}px;font-size:${Math.round(FS*1.55)}px;line-height:1.2;color:var(--ouro)">${v}</div></div>`).join('')}</div>
   ${cfg.fotos?`<div class="abs fx" style="left:120px;top:${cfg.fxTop||760}px;width:900px;height:150px">${V5CAS.map(([a,v,pr],i)=>{const h=v/572*64;return `<div style="position:absolute;left:${i*225}px;bottom:0;width:205px;height:150px">
       ${i<=idx?`<div class="yb${i==idx?' cur':''}" style="position:absolute;left:0;bottom:40px;width:205px;height:${h}px;border-radius:6px 6px 0 0;background:${i==idx?'var(--ouro)':'var(--acento)'};transform-origin:50% 100%"></div>
       <div class="num yv${i==idx?' cur':''}" style="position:absolute;left:0;width:205px;text-align:center;bottom:${40+h+4}px;font-size:30px;line-height:1.1;color:${i==idx?'var(--ouro)':'var(--papel)'}">${pr}${v}</div>`:''}
       <div style="position:absolute;left:0;width:205px;text-align:center;bottom:0;font-size:26px;font-weight:600;letter-spacing:.06em;color:${i==idx?'var(--papel)':'rgba(242,239,230,.55)'}">${a}</div></div>`}).join('')}
     <div style="position:absolute;left:0;right:0;bottom:38px;height:2px;background:rgba(242,239,230,.4)"></div></div>`:''}`);
  const kk=$(sc,'.k .mk'),tt=$(sc,'.tot'),cs=$(sc,'.cs .mk'),rw=$$(sc,'.row'),yb=$(sc,'.yb.cur'),yv=$(sc,'.yv.cur');
  const extra=cfg.montar?cfg.montar(sc):null;
  F[f]=lt=>{entrada(sc,lt,'marca');
    fts.forEach((e,i)=>{const t0=i?v5t(f,cfg.fotos[i][2],2)-.3:0;T(e,`scale(${L(1.1,1.02,E.o3(C((lt-t0)/9)))})`);if(i)v5troca(e,lt,t0)});
    rev(kk,P(lt,-.4,.6),130);
    const t0=v5t(f,cfg.w0,1)-.15,t1=v5t(f,cfg.w1,t0+1)+(cfg.fim||.45);v5cnt(tt,lt,t0,t1,tot,pre);rev(cs,P(lt,t1-.25,.5),130);
    if(yb){const p=E.o4(P(lt,t0,t1-t0));T(yb,`scaleY(${p})`);O(yv,E.o3(P(lt,t1-.3,.4)))}
    cfg.rows.forEach(([, , ,w],i)=>{const r0=typeof w=='number'?v5t(f,cfg.cascata,2)-.15+w*.16:v5t(f,w,2+i*.5)-.2,p=E.o3(P(lt,r0,.45));V(rw[i],lt>=r0);O(rw[i],p);T(rw[i],`translateX(${(1-p)*-40}px)`);T(rw[i].querySelector('.bar'),`scaleX(${E.o4(P(lt,r0+.05,.8))})`)});
    if(extra)extra(lt,t0,t1)}}
function v5casados2026(f){v5anoCasados(f,3,{w0:'quatrocentos',w1:'quatrocentos',fim:1.0,top:300,
  rows:[['Boa Vista','4ª edição',265,'quarta'],['Sem Fronteiras','3ª edição',120,'terceira'],['Direito de Amar','sistema prisional',17,'dezessete']],
  montar:sc=>{const BY=760,HM=440,X0=1170,DX=178,W=140;selo(sc,1150,-180,1050,.22);
    H(sc,`<div class="abs gk" style="left:${X0}px;top:120px"><div class="k">${mk('Casais por ano')}</div></div>
     <div class="abs" style="left:${X0-20}px;top:${BY}px;width:${DX*4+10}px;height:3px;background:rgba(242,239,230,.45)"></div>
     ${V5CAS.map(([a,v,pr],i)=>{const h=v/572*HM;return `<div class="abs gb g${i}" style="left:${X0+i*DX}px;top:${BY-h}px;width:${W}px;height:${h}px;border-radius:8px 8px 0 0;background:${i==3?'var(--ouro)':'var(--acento)'};transform-origin:50% 100%"></div>
       <div class="abs num gn gn${i}" style="left:${X0+i*DX-40}px;width:${W+80}px;text-align:center;top:${BY-h-66}px;font-size:52px;line-height:1.1;color:${i==3?'var(--ouro)':'var(--papel)'}">${pr}${v}</div>
       <div class="abs t" style="left:${X0+i*DX-20}px;width:${W+40}px;text-align:center;top:${BY+12}px;font-size:42px;color:${i==3?'var(--papel)':'rgba(242,239,230,.7)'}">${a}</div>`}).join('')}
     <div class="abs sm" style="left:114px;top:690px;display:flex;align-items:baseline;gap:24px;white-space:nowrap"><span class="num" style="font-size:120px;line-height:1;letter-spacing:-.02em;color:var(--ouro)">1.882</span><span class="t" style="font-size:44px">casamentos<br>na gestão</span></div>`);
    const gk=$(sc,'.gk .mk'),gb=V5CAS.map((_,i)=>$(sc,'.g'+i)),gn=V5CAS.map((_,i)=>$(sc,'.gn'+i)),sm=$(sc,'.sm');
    return (lt,t0,t1)=>{rev(gk,P(lt,-.3,.6),130);
      gb.forEach((e,i)=>{const p=i<3?E.o4(P(lt,-.25+i*.18,.9)):E.o4(P(lt,t0,t1-t0));T(e,`scaleY(${p})`);O(gn[i],E.o3(P(lt,i<3?.45+i*.18:t1-.3,.4)))});
      sobe(sm,lt,v5t(f,'prisional',5)+.55,30)}}})}

// cena cuja fala ainda não foi gravada não existe em S: o construtor só avisa e não monta nada
['v5cena','v5atend','v5painel','v5oleno','v5lista','v5placar','v5dcl','v5ti','v5caixas','v5sis','v5ano','v5carreta','v5existir','v5existirServ','v5prev','v5prevServ','v5casadosDireitos','v5anoCasados','v5casados2026']
 .forEach(n=>{const g=window[n];window[n]=(f,...a)=>S[f]?g(f,...a):console.warn('v5: cena sem fala gravada',f)});
// régua: entra só se a cena existir
const v5kr=(f,mes,rot,usaAN=1)=>B[f]==null?[]:[[B[f]-(usaAN?AN:0),mes==null?null:mx(mes),rot||'']];

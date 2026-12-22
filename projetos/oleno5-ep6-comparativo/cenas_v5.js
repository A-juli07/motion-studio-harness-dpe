//@TROCA 08b_leis|['4','revisões gerais','uma a cada ano','quatro'],['2','leis que reestruturaram','cargos e carreiras','duas'],['1','lei complementar','que ampliou o quadro de defensores','lei',2]|['4','revisões gerais anuais','na remuneração dos servidores','quatro'],['2','leis que reestruturaram','cargos e carreiras · Leis 2.008 e 2.326','duas'],['2','leis complementares','para os defensores · LC 329 e LC 370','complementares']
//@SUBST ['7','leis sancionadas','sete']|['8','leis sancionadas','oito']
//@SUBST b:['Lei orçamentária 2027',165.577]|b:['Proposta orçamentária 2027',165.577]
//@SUBST 81.018|91.729
//@SUBST '+45,1%'|'+41,2%'
//@SUBST b:['2026',117.565]|b:['2026',129.565]
//@SUBST qf('02_orcamento','oitenta')|qf('02_orcamento','noventa')
//@SUBST Fonte: execução orçamentária da DPE-RR'|Fonte: Relatório de Gestão 2023 e LOA nº 2.331/2026 · dotação sem o Fundo Especial'
//@SUBST 'Mais que o dobro'|'+80,5%'
//@SUBST qf('03_loa','dobro')|qf('03_loa','oitenta')
//@APAGAR 10b_condege 10c_condege_legado 10d_condege_plano 11_encerramento 12_assinatura
//@SUBST placar('10_social',|false&&placar('10_social',
//@SUBST vinheta('Episódio 6 · 2023 × 2026');|vinheta('Parte final · 2023 × 2026');
// v5 · parte final 1: comparativos; o Condege, o encerramento e a assinatura foram para a parte final 2 (oleno5-ep5-itinerante)
v5painel('10_atend_cresce',0);
v5painel('11_atend_total',1);
// 03b · pizzas por ano: participação de DPE, MPE e TJ no orçamento-base, 2023 a 2026 (Comparativo_Orcamentario_DPE_MPE_TJRR_2023_2027.pdf)
(()=>{const f='03b_fatia';if(!S[f])return;const sc=S[f];selo(sc,1150,-160,1050,.2);
  const tit=titulo(sc,150,90,1600,'Sistema de Justiça de Roraima · orçamento-base',['A fatia da <em>Defensoria</em>'],80);
  const AN=[['2023',[16.12,22.86,61.01],['dezesseis',0],'16,1%'],['2024',[16.27,22.37,61.36],['dezesseis',1],'16,3%'],['2025',[16.31,21.88,61.82],['cinco',0],'16,3%'],['2026',[16.65,22.83,60.52],['dezesseis',2],'16,7%']];
  const COR=['var(--ouro)','#A3C4B1','#4E8F70'],D=300,R=D/2,X0=150,DX=420,Y0=345;
  const NOM=['Defensoria Pública','Ministério Público','Tribunal de Justiça'];
  const CR=[['Defensoria Pública',41.25,['quarenta',0],'+41,2%'],['Ministério Público',36.62,['trinta',0],'+36,6%'],['Tribunal de Justiça',35.70,['trinta',1],'+35,7%']],KB=14;
  const sh=v=>{const t=v[0]+v[1]+v[2];return v.map(x=>x/t)};
  H(sc,`<div class="abs leg" style="left:${X0}px;top:222px;display:flex;gap:44px">${NOM.map((n,j)=>`<span style="display:flex;align-items:center;gap:14px;font-size:28px"><span style="width:28px;height:28px;border-radius:6px;background:${COR[j]}"></span>${n}</span>`).join('')}</div>`+
   AN.map(([a,v,w,lb],i)=>{const s=sh(v),am=s[0]*Math.PI,lx=R+R*Math.sin(am),ly=-44;return `<div class="abs pz${i}" style="left:${X0+i*DX}px;top:${Y0}px;width:${D}px">
     <div class="abs disc" style="left:0;top:0;width:${D}px;height:${D}px;border-radius:50%"></div>
     <div class="abs num pc" style="left:${lx}px;top:${ly}px;transform:translate(-50%,-50%);font-size:46px;color:var(--ouro);white-space:nowrap;letter-spacing:.01em">${lb}</div>
     <div class="abs t ano" style="left:0;width:${D}px;top:${D+18}px;font-size:50px;text-align:center">${a}</div></div>`}).join('')+
   `<div class="abs k ck" style="left:${X0}px;top:740px">Crescimento de 2023 a 2026</div>`+
   CR.map(([n,v,w,lb],j)=>`<div class="abs cr${j}" style="left:${X0}px;top:${788+j*72}px">
     <div class="d" style="position:absolute;left:0;top:10px;width:330px;font-size:30px">${n}</div>
     <div class="abs barra" style="left:340px;top:4px;height:48px;width:${v*KB}px;border-radius:4px;background:${COR[j]};transform-origin:0 50%"></div>
     <div class="abs num val" style="left:${340+v*KB+22}px;top:0;font-size:46px;white-space:nowrap;color:${j?'var(--papel)':'var(--ouro)'}">${lb}</div></div>`).join('')+
   `<div class="abs cap cp" style="left:${X0}px;top:1012px">Fonte: LOAs de 2023 a 2026 · orçamento-base, sem os fundos especiais</div>`);
  const pz=AN.map((_,i)=>({d:$(sc,`.pz${i} .disc`),pc:$(sc,`.pz${i} .pc`),a:$(sc,`.pz${i} .ano`)})),leg=$(sc,'.leg'),ck=$(sc,'.ck'),cp=$(sc,'.cp');
  const cr=CR.map((_,j)=>({b:$(sc,`.cr${j} .barra`),v:$(sc,`.cr${j} .val`),l:$(sc,`.cr${j} .d`)}));
  F[f]=lt=>{entrada(sc,lt,'dir');titUpd(tit,lt,-.35);O(leg,E.o3(P(lt,.2,.6)));
    AN.forEach(([a,v,w],i)=>{const t0=qf(f,w[0],w[1]),p=E.o3(P(lt,t0-.45,1.1)),s=sh(v);let c=0;const st=[];
      s.forEach((x,j)=>{const s0=Math.min(c,p),s1=Math.min(c+x,p);if(s1>s0)st.push(`${COR[j]} ${s0*360}deg ${s1*360}deg`);c+=x});
      st.push(`transparent ${p*360}deg 360deg`);pz[i].d.style.background=`conic-gradient(${st.join(',')})`;
      T(pz[i].d,`scale(${.8+.2*E.o3(P(lt,t0-.5,.5))})`);O(pz[i].a,E.o3(P(lt,t0-.5,.4)));O(pz[i].pc,E.o3(P(lt,t0+.5,.35)))});
    O(ck,E.o3(P(lt,qf(f,'quarenta')-.8,.5)));
    CR.forEach(([n,v,w],j)=>{const t0=qf(f,w[0],w[1]),p=E.o3(P(lt,t0-.3,1.1));O(cr[j].l,E.o3(P(lt,t0-.5,.4)));T(cr[j].b,`scaleX(${p})`);O(cr[j].v,E.o3(P(lt,t0+.2,.4)))});
    O(cp,E.o3(P(lt,qf(f,'dezesseis'),.6))*.9)};})();

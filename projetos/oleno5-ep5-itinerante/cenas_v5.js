//@APAGAR 04_carreta 05_direito_existir 05b_existir_servicos 06_previdenciario 06b_previdenciario_servicos 08b_casados_direitos
//@TROCA 05_casados|oitocentos')+.6,1873)|oitocentos')+.6,1882)
//@TROCA 06_casados_edicoes|'118'|'127'
//@TROCA 06_casados_edicoes|>1.873<|>1.882<
//@SUBST anoCasados('09_casados_2023',|false&&anoCasados('09_casados_2023',
//@SUBST anoCasados('10_casados_2024',|false&&anoCasados('10_casados_2024',
//@SUBST anoCasados('11_casados_2025',|false&&anoCasados('11_casados_2025',
//@SUBST anoCasados('12_casados_2026',|false&&anoCasados('12_casados_2026',
//@SUBST vinheta('Episódio 5 · Itinerante e projetos sociais');|vinheta('Parte final · Itinerante, projetos sociais e Condege');
// v5 · parte final 2: Itinerante e projetos sociais (somas da gestão), Condege, TCE, encerramento e assinatura.
// Carreta, Direito de Existir, Previdenciário e Enfim, Casados! ano a ano foram para os anos (ep1–ep4).
v5placar('07_social','Perto de quem precisa',[['16 mil+','atendimentos no sistema prisional','dezesseis'],['≈ 1.100','atendimentos no Mutirão da Inclusão','cerca'],
  ['3','edições do Direito de Existir','tres'],['2','edições do Mutirão Previdenciário','duas'],['3','prêmios de jornalismo',['tres',1]]],'Em quatro anos');
// 09 · Condege: o que mudou no conselho (era 10c da parte comparativa)
(()=>{const f='09_condege',sc=S[f];selo(sc,1150,-140,1000,.26);
  const tit=titulo(sc,130,130,1200,'Condege · dois mandatos',['O que mudou no <em>conselho</em>'],80);
  const IT=[['Estatuto atualizado','estatuto'],['CNPJ regularizado','cnpj'],['Conta bancária própria','conta'],['Financiamento compartilhado','financiamento']];
  H(sc,IT.map(([n],i)=>`<div class="abs tile it${i}" style="left:${130+i*415}px;top:400px;width:385px;height:380px">
     <div class="num" style="font-size:96px;color:var(--ouro);line-height:1">${i+1}</div>
     <div style="height:3px;width:56px;background:var(--acento);margin-top:26px"></div>
     <div class="t" style="font-size:44px;margin-top:22px">${n}</div></div>`).join('')+`<div class="abs cap fin" style="left:130px;top:830px">entre as Defensorias de todo o país</div>
   <img class="abs lg" src="img/logo-condege-branco.png" style="left:1400px;top:150px;width:390px">`);
  const its=IT.map((_,i)=>$(sc,'.it'+i)),fin=$(sc,'.fin'),lg=$(sc,'.lg');
  F[f]=lt=>{entrada(sc,lt,'cima');titUpd(tit,lt);O(lg,E.o3(P(lt,.2,.6)));
    IT.forEach(([,w],i)=>{const t0=qf(f,w)-.3,p=spr(lt-t0,11,.55);V(its[i],lt>=t0);T(its[i],`translateY(${(1-p)*260}px) scale(${L(.9,1,C(p))})`)});
    O(fin,E.o3(P(lt,qf(f,'entre')-.2,.5)))};})();
v5cena('10_condege_relacoes',{lay:'cards',fotos:[['condege_reuniao_br','50% 40%']],k:'Condege · atuação nacional',t:['Relações','<em>estreitadas</em>'],fs:104,tw:['relacoes','estreitou'],w:820,
  chips:[['ANADEP','anadep'],['DPU','dpu'],['AIDEF','aidef']],d:'no Brasil e fora dele',dw:'brasil'});
v5cena('11_meu_pai_nacional',{fotos:[['meu_pai','50% 40%']],k:'Condege · Meu Pai Tem Nome',t:['Projeto','<em>permanente</em>'],fs:110,tw:['projeto','permanente'],
  d:'em todas as Defensorias do país',dw:'todas',num:{v:14000,l:'atendimentos em 2023 e 2024',w0:'catorze',w1:'atendimentos',fs:130}});
v5cena('12_politicas',{k:'Condege · políticas nacionais',t:['Comunicação','e <em>consenso</em>'],fs:100,tw:['comunicacao','consensual'],w:700,
  chips:[['Política Nacional de Comunicação','comunicacao'],['Solução consensual de conflitos','consensual']],
  clip:['c_comunicacao',90,'politicas',.8],cx:860,cy:300,cwid:960,chei:421});
v5oleno('13_oleno_honra',{clip:['c_honra',244],k:'Doutor Oleno · Condege',fs:36,dur:8.1,lt:[0,1.88,3.86,5.32,7.1],
  frase:['“Foi uma honra presidir','o Condege ao lado de tantas','defensoras e defensores','públicos extremamente','dedicados.”']});
v5cena('14_tce',{lay:'cards',fotos:[['selo_tce','50% 40%']],k:'Tribunal de Contas do Estado',t:['Contas','<em>sem ocorrências</em>'],fs:100,tw:['contas','ocorrencia'],w:820,
  d:'Contas de gestão processadas pelo TCE-RR',dw:'processadas',chips:[['2023','tres'],['2024','quatro'],['2025','cinco']]});
// 15 · encerramento
(()=>{const f='15_encerramento',sc=S[f];
  H(sc,`<div class="foto" style="left:0;top:-40px;width:1920px;height:1280px;background-image:url(fotos/oleno_2026_mesa.jpg);background-position:50% 30%"></div>
  <div class="abs" style="inset:0;background:linear-gradient(0deg,rgba(11,77,53,1) 0%,rgba(11,77,53,.9) 38%,rgba(11,77,53,.25) 70%,rgba(11,77,53,.1) 100%)"></div>
  <div class="abs t fr" style="left:130px;top:680px;font-size:80px;width:1660px">${mk('Uma Defensoria')} <em>${mk('maior,')}</em> ${mk('mais estruturada')}<br>${mk('e mais perto de')} <em>${mk('quem precisa.')}</em></div>`);
  const foto=$(sc,'.foto'),ws=$$(sc,'.fr .mk');
  const tw=[['uma'],['maior'],['mais',0],['mais',1],['quem']];
  F[f]=lt=>{entrada(sc,lt,'circ');T(foto,`scale(${L(1.04,1.12,C(lt/7))})`);ws.forEach((e,i)=>rev(e,P(lt,qf(f,...tw[i])-.2,.6),130))};})();
// 16 · assinatura
(()=>{const f='16_assinatura',sc=S[f];const sl=selo(sc,560,60,800,.32);
  H(sc,`<img class="abs logo" src="img/logo-dpe-contraste.png" style="left:${960-498*1.5/2}px;top:330px;width:${498*1.5}px">
   <div class="abs t sl2" style="left:0;right:0;top:640px;text-align:center;font-size:66px">${mk('Onde há Defensoria,')}<br>${mk('há <em>justiça e cidadania.</em>')}</div>`);
  const lg=$(sc,'.logo'),ss=$$(sc,'.sl2 .mk');
  F[f]=lt=>{entrada(sc,lt,'circ');T(sl,`rotate(${lt*2}deg)`);const p=E.o3(P(lt,0,.9));O(lg,p);T(lg,`scale(${L(.92,1,p)})`);
    ss.forEach((e,i)=>rev(e,P(lt,qf(f,'onde')-.2+i*.9,.7),130))};})();

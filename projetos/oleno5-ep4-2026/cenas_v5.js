//@TROCA 07_revisao|${mk('Revisão geral anual')}|${mk('Revisão geral anual')} · remuneração dos servidores
//@TROCA 05_estrutura|['Tecnologia da Informação','tecnologia'],['Compras e Licitações','compras'],['Controle Interno','controle']|['Tecnologia da Informação','tecnologia'],['Controle Interno','controle']
//@TROCA 05_estrutura|left:${130+i*560}px;top:420px;width:520px|left:${130+i*860}px;top:420px;width:800px
//@TROCA 02_orcamento|['Orçamento final 2026',131.565,'cento',0],['Lei orçamentária 2027 (prevista)',165.577,'cento',1]|['Orçamento inicial 2026',129.565,'cento',0],['Estimativa parcial 2026',131.824,'cento',1],['Proposta orçamentária 2027',165.577,'cento',2]
//@TROCA 02_orcamento|top:${500+i*190}px|top:${430+i*150}px
//@TROCA 02_orcamento|background:${i?'var(--ouro)':'var(--acento)'}|background:${i==2?'var(--ouro)':'var(--acento)'}
//@TROCA 02_orcamento|const ls=[0,1].map|const ls=[0,1,2].map
//@TROCA 02_orcamento|Fonte: execução orçamentária da DPE-RR (2026 regularizado até outubro) e LOA 2027|Fonte: LOA nº 2.331/2026 e créditos no DOE até 24/11/2026 (estimativa parcial, sem o Fundo Especial) · proposta 2027: PL 155/2026
//@TROCA 01_ano|mk('O ano das')} <em>${mk('carreiras')}|mk('O ano da')} <em>${mk('reestruturação')}
//@TROCA 01_ano|qf(f,'carreiras')|qf(f,'reestruturacao')
//@APAGAR 12_site 12b_selo 13b_sistemas 27_placar
// 2026 · v5. Cenas cuja fala ainda não tem áudio (16_tucuna, 18_posses, 18b_meu_pai, 23_casados_ano, 26_papai_noel, 27_placar)
// ficam escritas aqui; o construtor só monta quando o wav existir (ver guarda no fim de v5.js).
v5ti('05b_ti');
v5caixas('05c_novas_caixas');

// 05d · Controle Interno: de 1 cargo específico para 9 previstos (Resolução CSDPE nº 115/2026)
(()=>{const f='05d_controle';if(!S[f])return;const sc=S[f];selo(sc,1150,-160,1050,.2);
  const tit=titulo(sc,130,150,760,'Março · Resolução nº 115',['Controle','<em>Interno</em>'],110);
  const BX='background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.28);border-radius:14px;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 16px;box-sizing:border-box';
  const CX=[['Coordenador do Controle Interno',1060,200,440,120,['coordenacao',0],1],['Coordenador adjunto',1540,215,320,90,['adjunta',0],0]];
  const W=212,G=14,X0=960;
  const LIN=[['Auditor interno',0,0,'auditoria'],['Auditor interno',1,0,'auditoria'],['Gestão de riscos e processos',2,0,'riscos'],['Tecnologia e processos',3,0,'tecnologia'],
             ['Conformidade e integridade',0,1,'integridade'],['Fiscalização',1,1,'fiscalizacao'],['Fiscalização',2,1,'fiscalizacao']];
  H(sc,`<div class="abs nm" style="left:130px;top:470px"><div class="num nv" style="font-size:230px;line-height:1;color:var(--ouro)">1</div>
      <div class="d nl" style="font-size:38px;margin-top:6px">cargos previstos</div>
      <div class="d na" style="font-size:30px;margin-top:18px;opacity:.85">antes: 1 cargo específico, o de chefe</div></div>`+
    `<div class="abs ln" style="left:1278px;top:320px;width:4px;height:100px;background:rgba(255,255,255,.35)"></div>`+
    `<div class="abs lh" style="left:${X0}px;top:418px;width:${4*W+3*G}px;height:4px;background:rgba(255,255,255,.35);transform-origin:50% 50%"></div>`+
    CX.map(([n,x,y,w,h],i)=>`<div class="abs cx${i}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${BX};${i?'':'border-color:var(--ouro);'}"><div class="d" style="font-size:${i?28:34}px">${n}</div></div>`).join('')+
    LIN.map(([n,c,r],j)=>`<div class="abs lb${j}" style="left:${X0+c*(W+G)}px;top:${460+r*170}px;width:${W}px;height:140px;${BX}"><div class="d" style="font-size:27px">${n}</div></div>`).join('')+
    `<div class="abs cap cp" style="left:130px;top:905px">Fonte: Resolução CSDPE nº 115/2026 · cargos previstos na norma, não ocupação efetiva</div>`);
  const nv=$(sc,'.nv'),nl=$(sc,'.nl'),na=$(sc,'.na'),ln=$(sc,'.ln'),lh=$(sc,'.lh'),cp=$(sc,'.cp');
  const cx=CX.map((_,i)=>$(sc,'.cx'+i)),lb=LIN.map((_,j)=>$(sc,'.lb'+j));
  F[f]=lt=>{entrada(sc,lt,'dir');titUpd(tit,lt);
    const tc=qf(f,'chefe')-.3,t9=qf(f,'nove')-.2,p9=E.o3(P(lt,t9,.8));
    O(nv,E.o3(P(lt,tc,.4)));O(na,E.o3(P(lt,tc,.4))*.85);O(nl,E.o3(P(lt,t9,.4)));
    nv.textContent=String(Math.round(L(1,9,p9)));T(nv,`scale(${1+.12*Math.sin(Math.PI*p9)})`);
    CX.forEach(([,,,,,w],i)=>{const t0=qf(f,w[0],w[1])-.3,p=spr(lt-t0,11,.6);V(cx[i],lt>=t0);T(cx[i],`translateY(${(1-p)*-120}px) scale(${L(.9,1,C(p))})`)});
    const tl=qf(f,'auditoria')-.6;O(ln,E.o3(P(lt,tl,.3)));O(lh,E.o3(P(lt,tl,.3)));T(lh,`scaleX(${E.o3(P(lt,tl,.5))})`);
    LIN.forEach(([,,r,w],j)=>{const t0=qf(f,w)-.3+(j==1||j==6?.15:0),p=spr(lt-t0,11,.6);V(lb[j],lt>=t0);T(lb[j],`translateY(${(1-p)*200}px) scale(${L(.9,1,C(p))})`)});
    O(cp,E.o3(P(lt,qf(f,'nove'),.6))*.9)};})();

// 05e · Assessoria Militar: órgão permanente com 4 cargos (LC 370/2026, Resolução CSDPE nº 115/2026)
(()=>{const f='05e_militar';if(!S[f])return;const sc=S[f];selo(sc,1150,-160,1050,.2);
  const tit=titulo(sc,130,150,760,'2026 · Órgão permanente',['Assessoria','<em>Militar</em>'],110);
  const BX='background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.28);border-radius:14px;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 18px;box-sizing:border-box';
  const CX=[['Chefe da Assessoria Militar',1150,170,520,120,'chefe'],['Subchefe',1210,370,400,110,'subchefe'],
            ['Seção de Apoio Administrativo',990,590,400,130,'apoio'],['Grupo de Segurança',1430,590,400,130,'seguranca']];
  H(sc,`<div class="abs nm" style="left:130px;top:470px"><div class="num nv" style="font-size:230px;line-height:1;color:var(--ouro)">4</div>
      <div class="d nl" style="font-size:38px;margin-top:6px">cargos na estrutura</div></div>`+
    `<div class="abs pill pr" style="left:130px;top:800px;font-size:32px">Segurança de quem trabalha e de quem é atendido</div>`+
    `<div class="abs l0" style="left:1408px;top:290px;width:4px;height:80px;background:rgba(255,255,255,.35)"></div>`+
    `<div class="abs l1" style="left:1408px;top:480px;width:4px;height:60px;background:rgba(255,255,255,.35)"></div>`+
    `<div class="abs l2" style="left:1190px;top:538px;width:444px;height:4px;background:rgba(255,255,255,.35)"></div>`+
    `<div class="abs l3" style="left:1188px;top:538px;width:4px;height:52px;background:rgba(255,255,255,.35)"></div>`+
    `<div class="abs l4" style="left:1630px;top:538px;width:4px;height:52px;background:rgba(255,255,255,.35)"></div>`+
    CX.map(([n,x,y,w,h],i)=>`<div class="abs cx${i}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${BX};${i?'':'border-color:var(--ouro);'}"><div class="d" style="font-size:${i?30:34}px">${n}</div></div>`).join('')+
    `<div class="abs cap cp" style="left:130px;top:905px">Fonte: Lei Complementar nº 370/2026 e Resolução CSDPE nº 115/2026</div>`);
  const nv=$(sc,'.nv'),nl=$(sc,'.nl'),pr=$(sc,'.pr'),cp=$(sc,'.cp'),cx=CX.map((_,i)=>$(sc,'.cx'+i)),ls=[0,1,2,3,4].map(i=>$(sc,'.l'+i));
  F[f]=lt=>{entrada(sc,lt,'dir');titUpd(tit,lt);
    const tq=qf(f,'quatro')-.2;pop(nv,lt,tq);O(nl,E.o3(P(lt,tq,.4)));
    const T0=CX.map(c=>qf(f,c[5])-.3);
    CX.forEach((c,i)=>{const p=spr(lt-T0[i],11,.6);V(cx[i],lt>=T0[i]);T(cx[i],`translateY(${(1-p)*160}px) scale(${L(.9,1,C(p))})`)});
    O(ls[0],E.o3(P(lt,T0[1]-.2,.3)));[1,2,3,4].forEach(i=>O(ls[i],E.o3(P(lt,T0[2]-.25,.3))));
    pop(pr,lt,qf(f,'proteger')-.1);O(cp,E.o3(P(lt,tq,.6))*.9)};})();
v5cena('06b_prev_pacaraima',{fotos:[['prev_pacaraima','50% 35%']],k:'Março de 2026',t:['Mutirão','<em>Previdenciário</em>'],fs:100,tw:['mutirao','previdenciario'],pill:['chega a Pacaraima','pacaraima']});
v5cena('07b_existir',{lay:'full',fotos:[['existir_fila','50% 40%']],k:'Abril de 2026 · Boa Vista',t:['Direito','de <em>Existir</em>'],fs:110,tw:['direito','existir'],w:900,pill:['3ª edição','terceira']});
v5cena('08b_solidaria',{lay:'cards',fotos:[['solidaria_2026','50% 40%'],['solidaria_2026_b','50% 45%','defensoria'],['solidaria_2026_f','50% 40%','solidaria'],['solidaria_2026_c','50% 30%','fechou'],['solidaria_2026_g','50% 30%','vez'],['solidaria_2026_e','50% 35%','verde']],ps:[[980,70,-2.5,470,320],[1450,90,2,430,300],[1190,330,-1,420,280],[1000,520,1.5,250,380],[1290,570,-2,250,340],[1580,500,2,280,370]],k:'Maio de 2026',t:['Defensoria','<em>Solidária</em>'],fs:110,tw:['defensoria','solidaria'],pill:['fecha o Maio Verde','verde']});
v5sis('10_atlas',{logo:'img/sis/logo-atlas.svg',lw:300,nome:'Atlas',k:'Sistemas próprios · gestão administrativa',
  chips:[['Contratos','contratos'],['Convênios','convenios'],['Transparência','transparencia'],['Radar de Contratações','radar'],['SEI dentro do sistema','sei']]});
v5sis('11_polaris',{logo:'img/sis/polaris.svg',lw:260,nome:'Polaris',k:'Sistemas próprios · gestão de pessoas',grad:'linear-gradient(135deg,#0B3D3A 0%,#0F8A5F 100%)',acento:'#D4AF37',
  chips:[['Recursos humanos','recursos'],['Férias','ferias'],['Folha de pagamento','folha'],['Integração com o e-Social','integracao'],['Patrimônio','patrimonio']]});
v5sis('12_albatross',{logo:'img/sis/albatross-logo.png',lw:280,nome:'Albatross',k:'Sistemas próprios · eventos e mutirões',
  chips:[['Inscrição pelo celular','inscricao'],['Triagem','triagem'],['Fila sem papel','fila'],['Painel de atendimentos','painel'],['Satisfação','satisfacao']]});
v5sis('13_voto',{logo:'img/sis/simbolo-voto.svg',lw:240,nome:'Voto Eletrônico',k:'Sistemas próprios · eleições internas',
  chips:[['Zerésima','zeresima'],['Link por e-mail','link'],['Voto pelo celular','celular'],['Boletim de urna assinado','boletim']]});
v5sis('14_ilovedpefe',{logo:'img/sis/logo-ilovedpefe.svg',lw:300,nome:'iLoveDPEfe',k:'Sistemas próprios · ferramentas de PDF',
  chips:[['Juntar','junta'],['Dividir','divide'],['Comprimir','comprime'],['Tarja automática de dados pessoais','tarja'],['Converter para Word','converte'],['O arquivo não sai da Defensoria','sair']]});
v5sis('15_dpeplay',{logo:'img/sis/logo-dpe-play.png',lw:260,nome:'DPE Play',k:'Sistemas próprios · direitos em jogos',
  chips:[['Quiz no totem, sem tocar na tela','quiz'],['Balcão da Defensoria','balcao'],['Termo · um desafio por dia','termo']]});
v5sis('16_tucuna',{logo:'img/sis/tucuna.svg',lw:260,nome:'Tucuna',k:'Sistemas próprios · segurança digital',
  chips:[['Conscientização em segurança digital','conscientizacao']]});
v5cena('18_posses',{lay:'cards',fotos:[['posse_2026','50% 35%'],['posse_2026_b','50% 35%','setembro']],k:'Agosto e setembro de 2026',t:['Novos','<em>defensores</em>'],fs:110,tw:['novos','defensores'],w:820,
  num:{v:7,l:'tomaram posse · o quadro chegou a 57',w0:'sete',w1:'posse',fs:150}});
v5cena('18b_meu_pai',{fotos:[['meu_pai_2026','50% 40%']],k:'2026 · além de Boa Vista',t:['Meu Pai','<em>Tem Nome</em>'],fs:104,tw:['meu','nome'],
  chips:[['Rorainópolis','rorainopolis'],['Alto Alegre','alto'],['Pacaraima','pacaraima'],['Bonfim','bonfim'],['Penitenciária Agrícola de Monte Cristo','penitenciaria']]});
v5casados2026('23_casados_ano');
v5cena('23b_redacao',{lay:'cards',cw:820,chh:547,fotos:[['redacao_2026','50% 50%']],k:'Novembro de 2026 · Educação em direitos',t:['Concurso','de <em>Redação</em>'],fs:110,tw:['concurso','redacao'],w:820,
  chips:[['Estudantes','estudantes'],['Professores orientadores','professores']],pill:['6ª edição','sexto']});
v5cena('26_papai_noel',{fotos:[['papai_noel','50% 40%']],k:'Natal de 2026',t:['Papai Noel','<em>dos Correios</em>'],fs:104,tw:['papai','correios'],
  d:'Os presentes saíram da Defensoria em caminhonetes e chegaram à agência dos Correios',dw:'caminhonetes',pill:['mais uma vez','vez']});
v5placar('27_placar','2026',[['3','leis','leis'],['+7','cargos de defensor','sete'],['1','novo prédio','predio'],['7','sistemas próprios','sistemas'],['App','oficial da Defensoria','aplicativo'],['16.158','atendimentos no Liberdade Conectada','mais']]);
//@REGUA
const regua=montarRegua({ano:'2026',prox:[],fim:B['27_placar']!=null?['27_placar','resumo',99]:['25_escola','kits',99],
  KR:[[qq('01_ano','reestruturacao'),mx(0),'JAN'],[qq('02_orcamento','orcamento'),mx(0),'JAN'],[qq('02_orcamento','chegou'),mx(11),'DEZ'],
   ...v5kr('03_lei2326',0,'JAN'),...v5kr('05_estrutura',2,'MAR'),...v5kr('07_revisao',3,'ABR'),...v5kr('08_nucleo',4,'MAI'),
   ...v5kr('09_ti_equipe',null,'',0),...v5kr('18_posses',7,'AGO'),...v5kr('19_liberdade',7,'AGO'),...v5kr('20_residencia',8,'SET'),...v5kr('22_pl173',null,'',0),
   ...v5kr('23_casados_ano',null,'',0),...v5kr('23b_redacao',10,'NOV'),...v5kr('24_premio',11,'DEZ'),...v5kr('27_placar',11,'DEZ')]});

//@APAGAR 12_site 12b_selo 13b_sistemas 27_placar
// 2026 · v5. Cenas cuja fala ainda não tem áudio (16_tucuna, 18_posses, 18b_meu_pai, 23_casados_ano, 26_papai_noel, 27_placar)
// ficam escritas aqui; o construtor só monta quando o wav existir (ver guarda no fim de v5.js).
v5ti('05b_ti');
v5caixas('05c_novas_caixas');
v5cena('06b_prev_pacaraima',{fotos:[['prev_tenda','50% 40%']],k:'Março de 2026',t:['Mutirão','<em>Previdenciário</em>'],fs:100,tw:['mutirao','previdenciario'],pill:['chega a Pacaraima','pacaraima']});
v5cena('07b_existir',{lay:'full',fotos:[['existir_fila','50% 40%']],k:'Abril de 2026 · Boa Vista',t:['Direito','de <em>Existir</em>'],fs:110,tw:['direito','existir'],w:900,pill:['3ª edição','terceira']});
v5cena('08b_solidaria',{fotos:[['solidaria_2026','50% 40%']],k:'Maio de 2026',t:['Defensoria','<em>Solidária</em>'],fs:110,tw:['defensoria','solidaria'],pill:['fecha o Maio Verde','verde']});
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
v5cena('18_posses',{lay:'cards',fotos:[['posse_2026','50% 35%'],['posse_2026_b','50% 35%','setembro']],k:'Agosto e setembro de 2026',t:['Novos','<em>defensores</em>'],fs:110,tw:['mais','defensores'],w:820,
  d:'tomaram posse na Defensoria Pública de Roraima',dw:'posse'});
v5cena('18b_meu_pai',{fotos:[['meu_pai_2026','50% 40%']],k:'2026 · além de Boa Vista',t:['Meu Pai','<em>Tem Nome</em>'],fs:104,tw:['meu','nome'],
  chips:[['Rorainópolis','rorainopolis'],['Alto Alegre','alto'],['Pacaraima','pacaraima'],['Bonfim','bonfim'],['Penitenciária Agrícola de Monte Cristo','penitenciaria']]});
v5casados2026('23_casados_ano');
v5cena('26_papai_noel',{fotos:[['papai_noel','50% 40%']],k:'Natal de 2026',t:['Papai Noel','<em>dos Correios</em>'],fs:104,tw:['papai','correios'],
  d:'Os presentes saíram da Defensoria em caminhonetes e chegaram à agência dos Correios',dw:'caminhonetes',pill:['mais uma vez','vez']});
v5placar('27_placar','2026',[['3','leis','leis'],['+7','cargos de defensor','sete'],['1','novo prédio','predio'],['7','sistemas próprios','sistemas'],['App','oficial da Defensoria','aplicativo'],['16.158','atendimentos no Liberdade Conectada','mais']]);
//@REGUA
const regua=montarRegua({ano:'2026',prox:[],fim:B['27_placar']!=null?['27_placar','resumo',99]:['25_escola','kits',99],
  KR:[[qq('01_ano','carreiras'),mx(0),'JAN'],[qq('02_orcamento','orcamento'),mx(0),'JAN'],[qq('02_orcamento','chegou'),mx(11),'DEZ'],
   ...v5kr('03_lei2326',0,'JAN'),...v5kr('05_estrutura',2,'MAR'),...v5kr('07_revisao',3,'ABR'),...v5kr('08_nucleo',4,'MAI'),
   ...v5kr('09_ti_equipe',null,'',0),...v5kr('18_posses',7,'AGO'),...v5kr('19_liberdade',7,'AGO'),...v5kr('20_residencia',8,'SET'),...v5kr('22_pl173',null,'',0),
   ...v5kr('23_casados_ano',null,'',0),...v5kr('24_premio',11,'DEZ'),...v5kr('27_placar',11,'DEZ')]});

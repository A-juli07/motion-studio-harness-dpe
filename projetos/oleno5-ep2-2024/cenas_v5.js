//@TROCA 07_revisao|${mk('Revisão geral anual')}|${mk('Revisão geral anual')} · remuneração dos servidores
//@TROCA 16b_liberdade_numeros|url(fotos/liberdade_equipe.jpg);background-position:62% 45%|url(fotos/liberdade_2024.jpg);background-position:50% 45%
//@TROCA 02_orcamento|95.343|98.343
//@TROCA 02_orcamento|111.343|113.869
//@TROCA 02_orcamento|99,97% executado|+15,79% no ano
//@TROCA 02_orcamento|Fonte: execução orçamentária da DPE-RR, exercício 2024|Fonte: SEPLAN-RR, Relatório de Avaliação do PPA 2024–2027, exercício 2024 · dotação sem o Fundo Especial
//@TROCA 02_orcamento|qf(f,'executado')|qf(f,'nove')
//@TROCA 01_ano|mk('estrutura')|mk('expansão')
//@TROCA 01_ano|qf(f,'estrutura')|qf(f,'expansao')
//@APAGAR 07_mutirao 26_placar
//@TROCA 09_mutirao_servicos|qf(f,w)-.3|v5t(f,w==='inscricao'?'cadastro':w,1)-.3
//@TROCA 14_lei2008|qf(f,'reorganizou')|qf(f,'criou')
//@TROCA 14_lei2008|Reorganiza a estrutura administrativa|Cria a Diretoria de Compras e Licitações
// 05_caminhao: saiu de 2024 em 18/12 (o caminhão chegou em 04/12/2025); a cena está no ep3 como 26b_caminhao
v5cena('08_mutirao',{lay:'cards',fotos:[['mutirao_v5','45% 40%'],['mutirao_2024_c','50% 40%','cerca'],['mutirao_2024_d','62% 45%','atendimentos']],ps:[[990,90,-2.5,600,420],[1470,330,2,400,330],[1040,560,1.5,470,360]],k:'Maio Verde · Inclusão',t:['1º Mutirão','da <em>Inclusão</em>'],tw:['mutirao','inclusao'],
  num:{v:250,pre:'≈ ',l:'atendimentos em um só dia',w0:'duzentos',w1:'cinquenta',fs:140}});
v5cena('12_solidaria',{lay:'cards',fotos:[['solidaria_2024','50% 30%'],['solidaria_2024_c','50% 45%','associacao'],['solidaria_2024_b','50% 50%','atendimentos'],['solidaria_2024_d','50% 40%','populacao']],ps:[[990,90,-2.5,470,430],[1430,140,2,440,400],[1010,540,1.5,450,400],[1440,560,-2,430,390]],k:'Maio Verde · Boa Vista',t:['Defensoria','<em>Solidária</em>'],tw:['defensoria','solidaria'],w:820,
  d:'A ação que fecha o mês da Defensoria: a equipe inteira, com a Associação dos Defensores, num dia de atendimentos',dw:'equipe'});
v5cena('13_site',{lay:'cards',fotos:[['site_novo','50% 0%'],['site_notebook','50% 50%','moderno'],['site_apresentacao','50% 40%','libras']],k:'3 de julho de 2024',t:['Site','<em>novo</em>'],fs:120,tw:['site','novo'],w:800,
  chips:[['Moderno','moderno'],['Fácil de usar','facil'],['Acessibilidade em Libras','libras'],['Novos recursos','recursos'],['Programa Nacional de Transparência Pública','transparencia']]});
v5dcl('14b_dcl');
v5carreta('15_carreta');
v5cena('16c_posse',{k:'Agosto de 2024',t:['Nova','<em>defensora pública</em>'],fs:110,tw:['nova','defensora'],w:1100,
  num:{v:1,l:'nova defensora pública toma posse',w0:'uma',w1:'posse',fs:220}});
v5cena('17_meu_pai',{fotos:[['meu_pai_2024','50% 30%']],k:'Agosto de 2024',t:['Meu Pai','<em>Tem Nome</em>'],fs:110,tw:['meu','nome'],
  d:'Reconhecimento de paternidade para quem nunca teve o nome do pai no registro',dw:'reconhecimento'});
v5anoCasados('21_casados_ano',1,{w0:'trezentos',w1:'nove',fotos:[['casados_publico','50% 50%'],['amar_casal','50% 30%','toda'],['prisional_mesa','45% 50%','direito']],
  rows:[['Boa Vista','2ª edição',252,'boa'],['Caracaraí','',60,'caracarai'],['Toda Forma de Amar','1ª edição',3,'toda'],['Direito de Amar','Cadeia Pública 19 + PAMC 35',54,'direito']]});
v5cena('23_selo',{lay:'cards',fotos:[['selo_2024_cert','50% 50%'],['selo_2024_equipe','50% 40%','reconhecida']],k:'Transparência · 2024',t:['Selo','<em>Diamante</em>'],fs:130,tw:['selo','diamante'],w:820,
  d:'Certificação máxima do Programa Nacional de Transparência Pública · Atricon',dw:'certificacao'});
v5cena('25_papai_noel',{fotos:[['papai_noel','60% 40%']],k:'Natal de 2024',t:['Papai Noel','<em>dos Correios</em>'],fs:104,tw:['papai','correios'],
  chips:[['Bicicletas','bicicletas'],['Uma beliche','beliche'],['Presentes das cartinhas','presentes']]});
v5placar('26_placar','2024',[['2','leis','leis'],['2','prédios inaugurados','predios'],['1','Receita Cidadã','receita'],['1','site novo','site'],['1','Carreta dos Direitos','carreta'],['1º','Mutirão da Inclusão','mutirao'],['Selo','Diamante de Transparência','selo'],['4.736','atendimentos no sistema prisional',['mil',1]]]);
v5atend('27_atendimentos',2024,{v:201,pre:'+ ',suf:' mil',w0:'duzentos',w1:'mil'});
//@KR
v5cena('23b_selo_nota',{selo:[1150,-160,1050,.28],k:'Transparência · 2024',t:['A maior nota','de <em>Roraima</em>'],fs:100,tw:['maior','roraima'],w:1100,
  num:{v:98.49,dec:2,suf:'%',w0:'noventa',w1:'cento',l:'1º lugar entre 34 órgãos'},chips:[['Em 2023: 45,75%',['quarenta',1]]],pill:['Mais que dobrou em um ano','dobrou']});
v5cena('23c_redacao',{lay:'cards',cw:820,chh:547,fotos:[['redacao_2024','50% 40%']],k:'Dezembro de 2024 · Educação em direitos',t:['Concurso','de <em>Redação</em>'],fs:110,tw:['concurso','redacao'],w:820,
  d:'Tema: a Defensoria e os direitos da população em situação de rua',dw:'tema',pill:['4ª edição','quarto'],chips:[['Estudantes','estudantes'],['Professores','professores']]});
const KR=[[qq('01_ano','expansao'),mx(0),'JAN'],[qq('02_orcamento','comecou'),mx(0),'JAN'],[qq('02_orcamento','fechou'),mx(11),'DEZ'],[B['03_receita']-AN,mx(0),'JAN'],[B['04_receita_doacoes'],null,''],[B['07_revisao']-AN,mx(3),'ABR'],[B['08_mutirao']-AN,mx(4),'MAI'],[B['12_solidaria'],null,''],[B['13_site']-AN,mx(6),'JUL'],[B['16_liberdade'],null,''],[B['16c_posse']-AN,mx(7),'AGO'],[B['19_predios']-AN,mx(8),'SET'],[qq('19_predios','outubro'),mx(9),'OUT'],[B['21_casados_ano'],null,''],[B['22_res102']-AN,mx(10),'NOV'],[B['23c_redacao']-AN,mx(11),'DEZ'],[qq('26_placar','resumo'),mx(11),'DEZ']];

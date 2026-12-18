//@APAGAR 07_mutirao 26_placar
//@TROCA 09_mutirao_servicos|qf(f,w)-.3|v5t(f,w==='inscricao'?'cadastro':w,1)-.3
//@TROCA 14_lei2008|qf(f,'reorganizou')|qf(f,'criou')
//@TROCA 14_lei2008|Reorganiza a estrutura administrativa|Cria a Diretoria de Compras e Licitações
v5lista('05_caminhao',{foto:['receita_rf','50% 40%'],k:'Receita Cidadã · o caminhão-baú',t:['Receita','<em>por Elas</em>'],fs:96,
  itens:[['Ação nacional da Receita Federal','','acao'],['Defensoria Especializada da Mulher','','mulher'],['Pertences de quem sai de casa','por causa da violência','pertences'],['Doações para os abrigos','','abrigos']]});
v5cena('06_condege_convenio',{lay:'cards',fotos:[['condege_conv','50% 0%']],cw:560,chh:760,k:'Abril de 2024 · Condege',t:['Convênio com','o <em>Condege</em>'],tw:['convenio','condege'],w:820,
  num:{v:50,pre:'R$ ',suf:' mil',l:'por ano para manter o conselho',w0:'cinquenta',w1:'ano',fs:130}});
v5cena('08_mutirao',{fotos:[['mutirao_v5','45% 40%']],k:'Maio Verde · Inclusão',t:['1º Mutirão','da <em>Inclusão</em>'],tw:['mutirao','inclusao'],
  num:{v:250,pre:'≈ ',l:'atendimentos em um só dia',w0:'duzentos',w1:'cinquenta',fs:140}});
v5cena('10_condege_reuniao',{lay:'cards',fotos:[['condege_rr_a','50% 40%'],['condege_rr_b','50% 45%','defensores']],k:'Maio de 2024 · Boa Vista',t:['O Condege','em <em>Roraima</em>'],tw:['condege','roraima'],w:820,
  d:'Defensoras e defensores públicos-gerais de todo o país',dw:'defensores'});
v5cena('11_plano_nacional',{k:'Com o Ministério da Justiça',t:['Defensoria em','<em>Todos os Cantos</em>'],fs:84,tw:['defensoria','cantos'],w:700,
  d:'Plano Nacional para levar a Defensoria a lugares sem atendimento',dw:'levar',clip:['c_plano',180,'plano',1],cx:860,cy:330,cwid:960,chei:421});
v5cena('11b_rio_grande',{k:'2024 · enchentes',t:['Rio Grande','<em>do Sul</em>'],fs:96,tw:['rio','sul'],w:700,
  d:'O Condege une as Defensorias do país numa ação nacional de apoio',dw:'uniu',clip:['c_rs',90,'enchentes',.8],cx:860,cy:330,cwid:960,chei:404});
v5cena('12_solidaria',{lay:'cards',fotos:[['solidaria_2024','50% 30%'],['solidaria_2024_b','50% 50%','atendimentos']],cw:600,chh:600,k:'Maio Verde · Boa Vista',t:['Defensoria','<em>Solidária</em>'],tw:['defensoria','solidaria'],w:820,
  d:'A ação que fecha o mês da Defensoria: a equipe inteira, com a Associação dos Defensores, num dia de atendimentos',dw:'equipe'});
v5cena('13_site',{lay:'cards',fotos:[['site_novo','50% 0%'],['site_notebook','50% 50%','moderno'],['site_apresentacao','50% 40%','libras']],k:'3 de julho de 2024',t:['Site','<em>novo</em>'],fs:120,tw:['site','novo'],w:800,
  chips:[['Moderno','moderno'],['Fácil de usar','facil'],['Acessibilidade em Libras','libras'],['Novos recursos','recursos'],['Programa Nacional de Transparência Pública','transparencia']]});
v5dcl('14b_dcl');
v5carreta('15_carreta');
v5cena('17_meu_pai',{fotos:[['meu_pai_2024','50% 30%']],k:'Agosto de 2024',t:['Meu Pai','<em>Tem Nome</em>'],fs:110,tw:['meu','nome'],
  d:'Reconhecimento de paternidade para quem nunca teve o nome do pai no registro',dw:'reconhecimento'});
v5cena('18_reeleicao',{selo:[1150,-160,1050,.28],k:'Atuação nacional',t:['Reeleito','para a presidência do <em>Condege</em>'],fs:90,tw:['reeleito','presidencia'],w:1500,
  num:{v:2,suf:'º mandato',l:'2024–2025',w0:'reeleito',w1:'condege',fs:170}});
v5anoCasados('21_casados_ano',1,{w0:'trezentos',w1:'nove',fotos:[['casados_publico','50% 50%'],['amar_casal','50% 30%','toda'],['prisional_mesa','45% 50%','direito']],
  rows:[['Boa Vista','2ª edição',252,'boa'],['Caracaraí','',60,'caracarai'],['Toda Forma de Amar','1ª edição',3,'toda'],['Direito de Amar','Cadeia Pública 19 + PAMC 35',54,'direito']]});
v5cena('23_selo',{lay:'cards',fotos:[['selo_2024_cert','50% 50%'],['selo_2024_equipe','50% 40%','reconhecida']],k:'Transparência · 2024',t:['Selo','<em>Diamante</em>'],fs:130,tw:['selo','diamante'],w:820,
  d:'Programa Nacional de Transparência Pública',dw:'qualidade'});
v5cena('25_papai_noel',{fotos:[['papai_noel','60% 40%']],k:'Natal de 2024',t:['Papai Noel','<em>dos Correios</em>'],fs:104,tw:['papai','correios'],
  chips:[['Bicicletas','bicicletas'],['Uma beliche','beliche'],['Presentes das cartinhas','presentes']]});
v5placar('26_placar','2024',[['2','leis','leis'],['2','prédios inaugurados','predios'],['1','Receita Cidadã','receita'],['1','site novo','site'],['1','Carreta dos Direitos','carreta'],['1º','Mutirão da Inclusão','mutirao'],['Selo','Diamante de Transparência','selo'],['4.736','atendimentos no sistema prisional',['mil',1]]]);
v5atend('27_atendimentos',2024,{v:201,pre:'+ ',suf:' mil',w0:'duzentos',w1:'mil'});
//@KR
const KR=[[qq('01_ano','estrutura'),mx(0),'JAN'],[qq('02_orcamento','comecou'),mx(0),'JAN'],[qq('02_orcamento','fechou'),mx(11),'DEZ'],[B['03_receita']-AN,mx(0),'JAN'],[B['04_receita_doacoes'],null,''],[B['06_condege_convenio']-AN,mx(3),'ABR'],[B['08_mutirao']-AN,mx(4),'MAI'],[B['12_solidaria'],null,''],[B['13_site']-AN,mx(6),'JUL'],[B['16_liberdade'],null,''],[B['17_meu_pai']-AN,mx(7),'AGO'],[B['18_reeleicao'],null,''],[B['19_predios']-AN,mx(8),'SET'],[qq('19_predios','outubro'),mx(9),'OUT'],[B['21_casados_ano'],null,''],[B['22_res102']-AN,mx(10),'NOV'],[B['24_escola']-AN,mx(11),'DEZ'],[qq('26_placar','resumo'),mx(11),'DEZ']];

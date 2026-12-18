"""Plano das falas do v5 (18/12/2026). Cada episódio: lista de (id_novo, origem, texto).
origem: 'old_id' (mesmo episódio) ou 'ep5:old_id' (outro episódio) -> reaproveita a fala do v4 (áudio e palavras);
        com texto != None, a fala é regravada com o texto novo e a CENA do v4 é reaproveitada.
origem None -> fala e cena novas. 'CLIPE:ini:fim' -> áudio do vídeo do Condege (voz do Dr. Oleno).
uso: python plano_falas_v5.py <pasta projetos>  (só prepara: copia áudios, escreve falas.txt, rename.json e gravar.txt)"""
import json, shutil, sys
from pathlib import Path

EP = {
'ep1-2023': [
 ('01_ano', '01_ano', None), ('02_orcamento', '02_orcamento', None),
 ('03_jornalismo', '10_jornalismo', 'Em janeiro, a Defensoria lançou o seu Prêmio de Jornalismo, para valorizar os profissionais da imprensa e incentivar reportagens sobre direitos humanos, cidadania, inclusão social e acesso à Justiça.'),
 ('04_lc329', '03_lc329', None),
 ('05_posse_marco', None, 'Em março, novos defensores públicos tomaram posse.'),
 ('06_revisao', '04_revisao', None),
 ('07_maio_verde', None, 'Em maio, veio o primeiro Maio Verde da gestão: a programação anual que celebra o aniversário da Defensoria e o Dia Nacional da Defensora e do Defensor Público, em dezenove de maio, com cidadania, educação em direitos e acesso à justiça.'),
 ('08_casados_inicio', None, 'No Maio Verde, em Rorainópolis, começou a primeira edição da gestão do Enfim, Casados!'),
 ('09_casados_direitos', 'ep5-itinerante:08b_casados_direitos', None),
 ('10_condege_eleicao', None, 'Também em maio, o Doutor Oleno foi eleito presidente do Conselho Nacional das Defensoras e Defensores Públicos-Gerais, o Condege.'),
 ('11_resolucoes', '05_resolucoes', None),
 ('12_liberdade', '07_liberdade', None), ('12b_liberdade_recurso', '07b_liberdade_recurso', None), ('12c_liberdade_numeros', '08_liberdade_numeros', None),
 ('13_posse_agosto', None, 'Em agosto, mais defensores públicos tomaram posse.'),
 ('14_jornalismo_edicao', '10b_jornalismo_edicao', 'Em novembro, a primeira edição do Prêmio de Jornalismo foi entregue, com o tema: Onde há Defensoria, há justiça e cidadania, em cinco categorias: texto, áudio, vídeo, fotojornalismo e jornalismo universitário.'),
 ('15_escola', '09_escola', None),
 ('16_casados_ano', 'ep5-itinerante:09_casados_2023', 'E o Enfim, Casados! fechou o ano com quinhentos e setenta e dois casais: em Rorainópolis, em Boa Vista, em São João da Baliza e, em dezembro, na primeira edição Sem Fronteiras, para casais migrantes.'),
 ('17_papai_noel', None, 'No Natal, a Defensoria aderiu à campanha Papai Noel dos Correios, adotando cartinhas de crianças.'),
 ('18_placar', '11_placar', 'Dois mil e vinte e três em resumo: uma lei complementar, a primeira revisão salarial da gestão, três resoluções, quinhentos e setenta e dois casamentos e mais de mil e seiscentos atendimentos no sistema prisional.'),
 ('19_atendimentos', None, 'Ao todo, foram cento e setenta e dois mil, quinhentos e vinte e cinco atendimentos, contra cento e vinte e três mil em dois mil e vinte e dois.'),
],
'ep2-2024': [
 ('01_ano', '01_ano', None), ('02_orcamento', '02_orcamento', None),
 ('03_receita', '03_receita', 'Em janeiro, no dia dezessete, um acordo com a Receita Federal criou o projeto Receita Cidadã: bens apreendidos são descaracterizados e destinados a ações sociais da Defensoria.'),
 ('04_receita_doacoes', '04_receita_doacoes', 'Ao longo da gestão, a parceria trouxe três veículos, bicicletas elétricas, mais de duas toneladas de roupas e calçados, e também ferramentas, tapetes e materiais do dia a dia.'),
 ('04b_receita_frota', '04b_receita_frota', 'Dos veículos, a Saveiro e o caminhão-baú reforçaram a frota, e o Doblô foi doado ao Conselho Estadual dos Direitos da Pessoa com Deficiência, o COEDE. E as roupas e os calçados seguem para quem está em situação de vulnerabilidade.'),
 ('05_caminhao', None, 'O caminhão-baú veio pela ação nacional Receita por Elas e apoia a Defensoria Especializada da Mulher: leva os pertences de quem precisa sair de casa por causa da violência e as doações para os abrigos.'),
 ('06_condege_convenio', None, 'Em abril, a Defensoria firmou convênio com o Condege e passou a contribuir com cinquenta mil reais por ano para manter o conselho.'),
 ('07_revisao', '06_revisao', None),
 ('08_mutirao', None, 'No Maio Verde, o primeiro Mutirão da Inclusão: cerca de duzentos e cinquenta atendimentos em um dia.'),
 ('09_mutirao_servicos', '07b_mutirao_servicos', 'Para pessoas com deficiência, com autismo, com síndromes e doenças raras, e para as suas famílias: assistência jurídica, Cadastro Único, orientação do INSS sobre o BPC, a carteira de identificação da pessoa com autismo e atendimento imediato da DPU para quem teve o benefício negado.'),
 ('10_condege_reuniao', None, 'Também em maio, Roraima recebeu a reunião do Condege, com defensores públicos-gerais de todo o país.'),
 ('11_plano_nacional', None, 'E, com o Ministério da Justiça, o Condege lançou o Plano Nacional Defensoria em Todos os Cantos, para levar a Defensoria a lugares sem atendimento.'),
 ('11b_rio_grande', None, 'E, quando o Rio Grande do Sul enfrentou as enchentes, o Condege uniu as Defensorias do país numa ação nacional de apoio.'),
 ('12_solidaria', None, 'A Defensoria Solidária, a ação que fecha o Maio Verde, o mês da Defensoria, reuniu a equipe inteira, com a Associação dos Defensores, para um dia de atendimentos à população de Boa Vista.'),
 ('13_site', None, 'No dia três de julho, a Defensoria lançou o seu novo site: moderno, fácil de usar, com acessibilidade em Libras, novos recursos e de acordo com o Programa Nacional de Transparência Pública.'),
 ('14_lei2008', '10_lei2008', 'No dia seguinte, a Lei dois mil e oito criou a Diretoria de Compras e Licitações, a Diretoria-Geral Adjunta e a Assessoria de Relações Institucionais, com onze cargos em comissão, nove deles na área de compras e licitações.'),
 ('14b_dcl', None, 'Era a adequação à Nova Lei de Licitações: a antiga Comissão Permanente de Licitação deu lugar a uma estrutura especializada, com agentes de contratação e pregoeiros, equipe de apoio e chefias para editais e publicações. Um avanço em transparência, eficiência e segurança jurídica na aplicação dos recursos públicos.'),
 ('15_carreta', 'ep5-itinerante:04_carreta', 'Também em julho, chegou a Carreta dos Direitos, com a primeira ação no Arraial do Anauá.'),
 ('16_liberdade', '11_liberdade', None), ('16b_liberdade_numeros', '12_liberdade_numeros', None),
 ('17_meu_pai', None, 'Em agosto, o Meu Pai Tem Nome reuniu a Defensoria para garantir o reconhecimento de paternidade a quem nunca teve o nome do pai no registro.'),
 ('18_reeleicao', None, 'E o Doutor Oleno foi reeleito para a presidência do Condege.'),
 ('19_predios', '13_predios', None), ('20_rumo_certo', '14_rumo_certo', None),
 ('21_casados_ano', 'ep5-itinerante:10_casados_2024', 'No Enfim, Casados!, foram trezentos e sessenta e nove casais: Boa Vista, Caracaraí, a primeira edição Toda Forma de Amar e o Direito de Amar, dentro do sistema prisional.'),
 ('22_res102', '15_res102', None),
 ('23_selo', None, 'E a transparência, que já tinha ganhado um site novo, foi reconhecida: a Defensoria recebeu o Selo Diamante de Qualidade em Transparência Pública.'),
 ('24_escola', '16_escola', None),
 ('25_papai_noel', None, 'E, no Natal, mais uma edição do Papai Noel dos Correios, com bicicletas, uma beliche e presentes para as crianças das cartinhas.'),
 ('26_placar', '17_placar', 'Dois mil e vinte e quatro em resumo: duas leis, dois prédios inaugurados, a Receita Cidadã, o novo site, a Carreta dos Direitos, o primeiro Mutirão da Inclusão, o Selo Diamante e mais de quatro mil e setecentos atendimentos no sistema prisional.'),
 ('27_atendimentos', None, 'Ao todo, mais de duzentos e um mil atendimentos.'),
],
'ep3-2025': [
 ('01_ano', '01_ano', 'Dois mil e vinte e cinco. O ano do Jubileu de Prata da Defensoria.'),
 ('02_orcamento', '02_orcamento', None),
 ('03_adm_superior', None, 'No dia dois de janeiro, tomou posse a nova Administração Superior, para o biênio dois mil e vinte e cinco, dois mil e vinte e sete.'),
 ('04_posse', None, 'Em fevereiro, três novos defensores públicos tomaram posse, para chefiar as Defensorias de São Luiz do Anauá, Pacaraima e Rorainópolis.'),
 ('05_carreta_ano', None, 'Ao longo do ano, a Carreta dos Direitos esteve em nove semanas de ação, em bairros como Nova Cidade, Pedra Pintada, Cruviana e Pintolândia, com cerca de mil e duzentos atendimentos.'),
 ('06_canta', '03_canta', None),
 ('07_existir', 'ep5-itinerante:05_direito_existir', 'Também em abril, nos dias catorze e quinze, o projeto Direito de Existir começou a garantir, de graça, documentos a quem nunca teve: registro tardio, certidões, identidade e CPF.'),
 ('08_existir_servicos', 'ep5-itinerante:05b_existir_servicos', 'O projeto combate o sub-registro civil e a invisibilidade de quem não tem documento. Também corrige e restaura registros, resolve registros em duplicidade, altera nome e emite a Carteira de Identidade Nacional.'),
 ('09_mutirao_indigena', None, 'Ainda em abril, nos dias vinte e oito e vinte e nove, o primeiro Mutirão Interinstitucional para presos e presas indígenas atendeu pessoas de diferentes etnias na Penitenciária Agrícola de Monte Cristo.'),
 ('10_revisao', '04_revisao', None), ('11_res109', '05_res109', None),
 ('12_solidaria', None, 'No fim de maio, a Defensoria Solidária, a ação que fecha o Maio Verde, fez cerca de três mil duzentos e noventa atendimentos em um só dia, no Centro Universitário Estácio da Amazônia.'),
 ('13_mutirao', '08_mutirao', None), ('13b_mutirao_total', '09_mutirao_total', None),
 ('14_condege_sede', None, 'Ainda em junho, o Condege inaugurou a sua sede definitiva, em Brasília.'),
 ('14b_oleno_sede', 'CLIPE:305.4:316.55', None),
 ('15_cem_milhoes', None, 'E o Defensoria em Todos os Cantos anunciou mais de cem milhões de reais para ampliar o acesso à justiça.'),
 ('16_carreira_risco', None, 'No mesmo ano, uma conquista nacional: a Lei quinze mil cento e trinta e quatro garantiu que defensoras e defensores públicos passassem a ser carreira de risco.'),
 ('17_previdenciario', 'ep5-itinerante:06_previdenciario', 'Em agosto, começou o Mutirão Previdenciário, com o INSS, levando aposentadorias, BPC e outros benefícios a São João da Baliza e a Caroebe.'),
 ('17b_prev_servicos', 'ep5-itinerante:06b_previdenciario_servicos', None),
 ('18_meu_pai', None, 'No dia dezesseis de agosto, o Meu Pai Tem Nome fechou duzentos e trinta e sete acordos de reconhecimento de paternidade e maternidade, beneficiando cerca de novecentas e sessenta pessoas.'),
 ('19_doblo', None, 'Em setembro, o Doblô recebido da Receita foi doado ao COEDE.'),
 ('20_existir_rorainopolis', None, 'Em outubro, o Direito de Existir chegou a Rorainópolis.'),
 ('21_liberdade', '10_liberdade', None),
 ('22_casados_ano', 'ep5-itinerante:11_casados_2025', 'No Enfim, Casados!, foram cerca de quinhentos e quarenta casais, em sete cerimônias, de Boa Vista a Rorainópolis.'),
 ('23_corrida', None, 'Em novembro, a sexta Corrida da Defensoria Pública reuniu setecentos corredores no Canarinho, e a Corrida Kids, duzentas crianças.'),
 ('24_selo', None, 'E, pelo segundo ano seguido, a Defensoria recebeu o Selo Diamante, o nível mais alto do Programa Nacional de Transparência Pública.'),
 ('25_premio', '11_premio', 'Em dezembro, o segundo Prêmio de Jornalismo celebrou o Jubileu de Prata da Defensoria e criou o Grande Prêmio Defensorial.'),
 ('26_escola', '12_escola', None),
 ('27_papai_noel', None, 'E o Papai Noel dos Correios, pelo terceiro ano: os presentes saíram da Defensoria em caminhonetes e foram entregues na agência dos Correios.'),
 ('28_condege_fim', None, 'No fim de dois mil e vinte e cinco, o Doutor Oleno encerrou os dois mandatos à frente do Condege.'),
 ('29_placar', '13_placar', 'Dois mil e vinte e cinco em resumo: três novos defensores, um novo prédio, o Direito de Existir, o Mutirão Previdenciário, mais de três mil atendimentos na Defensoria Solidária e a revisão de quatro vírgula oitenta e três por cento.'),
 ('30_atendimentos', None, 'Ao todo, duzentos e trinta e um mil, setecentos e quarenta e nove atendimentos: o maior volume da série.'),
],
'ep4-2026': [
 ('01_ano', '01_ano', None), ('02_orcamento', '02_orcamento', None), ('03_lei2326', '03_lei2326', None), ('04_lc370', '04_lc370', None),
 ('05_estrutura', '05_estrutura', None),
 ('05b_ti', None, 'A tecnologia, que tinha duas divisões, passou a ter cinco, uma delas só para desenvolver sistemas.'),
 ('05c_novas_caixas', None, 'A Defensoria Itinerante, a Proteção de Dados e a Assessoria Militar ganharam lugar próprio no organograma, e a Administração ganhou uma Divisão de Transportes.'),
 ('06_itinerante', '06_itinerante', None),
 ('06b_prev_pacaraima', None, 'No mesmo mês, o Mutirão Previdenciário chegou a Pacaraima.'),
 ('07_revisao', '07_revisao', None),
 ('07b_existir', None, 'Também em abril, o Direito de Existir fez a terceira edição, em Boa Vista.'),
 ('08_nucleo', '08_nucleo', None),
 ('08b_solidaria', None, 'Em maio, a Defensoria Solidária fechou mais uma vez o Maio Verde.'),
 ('09_ti_equipe', '13_cargos', 'Com a reestruturação, a tecnologia ganhou uma nova equipe, com quatorze novos cargos, e a Defensoria passou a desenvolver os seus próprios sistemas.'),
 ('10_atlas', None, 'O Atlas reúne a gestão administrativa: contratos, convênios, transparência e o Radar de Contratações, que traz o processo do SEI para dentro do sistema.'),
 ('11_polaris', None, 'O Polaris é um sistema integrado de gestão de pessoas, responsável por gerenciar todo o ciclo da vida funcional e financeira dos servidores, abrangendo recursos humanos, férias, folha de pagamento e integração com o e-Social, e também o patrimônio.'),
 ('12_albatross', None, 'O Albatross organiza os eventos e mutirões, da inscrição pelo celular à triagem, à fila sem papel e ao painel com os atendimentos e a satisfação de quem foi atendido.'),
 ('13_voto', None, 'O Voto Eletrônico faz as eleições internas: a zerésima, o link de votação por e-mail, o voto pelo celular e o boletim de urna assinado pela comissão.'),
 ('14_ilovedpefe', None, 'O Ai lóv dê-pê-é-fe junta, divide e comprime PDFs, tarja sozinho os dados pessoais e converte para Word, sem o arquivo sair da Defensoria.'),
 ('15_dpeplay', None, 'O DPE Play ensina direitos com jogos: o quiz no totem, que se joga sem tocar na tela, o Balcão da Defensoria e o Termo, com um desafio por dia.'),
 ('16_tucuna', None, 'E o Tucuna faz a conscientização em segurança digital.'),
 ('17_app', '13c_app', None),
 ('18_posses', None, 'Em agosto e em setembro, mais defensores públicos tomaram posse.'),
 ('18b_meu_pai', None, 'O Meu Pai Tem Nome voltou em dois mil e vinte e seis e foi além de Boa Vista: Rorainópolis, Alto Alegre, Pacaraima, Bonfim e a Penitenciária Agrícola de Monte Cristo.'),
 ('19_liberdade', '09_liberdade', None), ('19b_liberdade_social', '10_liberdade_social', None),
 ('20_residencia', '11_residencia', None), ('21_rumo_certo', '14_rumo_certo', None), ('22_pl173', '15_pl173', None),
 ('23_casados_ano', 'ep5-itinerante:12_casados_2026', 'No Enfim, Casados!, foram cerca de quatrocentos casais, com a quarta edição de Boa Vista, a terceira Sem Fronteiras e mais dezessete casamentos no sistema prisional.'),
 ('24_premio', '16_premio', None), ('24b_premio_total', '16b_premio_total', None),
 ('25_escola', '17_escola', None),
 ('26_papai_noel', None, 'E, mais uma vez, o Papai Noel dos Correios: os presentes saíram da Defensoria em caminhonetes e chegaram à agência dos Correios.'),
 ('27_placar', '18_placar', 'Dois mil e vinte e seis em resumo: três leis, sete novos cargos de defensor, um novo prédio, os sistemas próprios, o aplicativo oficial e mais de dezesseis mil atendimentos no Liberdade Conectada.'),
],
# final, parte 1 (toca antes da parte 2 no filme): 2023 x 2026 e o quadro dos atendimentos
'ep6-comparativo': [
 ('01_abertura', '01_abertura', None), ('02_orcamento', '02_orcamento', None), ('03_loa', '03_loa', None), ('04_efetivos', '04_efetivos', None),
 ('05_comissionados', '05_comissionados', None), ('06_membros', '06_membros', None), ('07_defensores', '07_defensores', None),
 ('08_beneficios', '08_beneficios', None), ('08b_leis', '08b_leis', None), ('09_obras', '09_obras', None),
 ('10_atend_cresce', None, 'Os atendimentos cresceram oitenta e oito por cento: de cento e vinte e três mil em dois mil e vinte e dois para duzentos e trinta e um mil em dois mil e vinte e cinco.'),
 ('11_atend_total', None, 'De dois mil e vinte e dois a dois mil e vinte e cinco, foram mais de setecentos e vinte e oito mil atendimentos.'),
],
# final, parte 2: itinerante, projetos sociais, Condege e fecho
'ep5-itinerante': [
 ('01_abertura', '01_abertura', None), ('02_itinerante_cresce', '02_itinerante_cresce', None), ('02b_itinerante_efetivos', '02b_itinerante_efetivos', None),
 ('03_itinerante_total', '03_itinerante_total', None), ('04_parcerias', '07_parcerias', None), ('05_casados', '08_casados', None),
 ('06_casados_edicoes', '13_casados_edicoes', None),
 ('07_social', 'ep6-comparativo:10_social', 'Mais de dezesseis mil atendimentos no sistema prisional, cerca de mil e cem no Mutirão da Inclusão, três edições do Direito de Existir, duas do Mutirão Previdenciário e três prêmios de jornalismo.'),
 ('08_escola_kits', '14_escola_kits', None),
 ('09_condege', 'ep6-comparativo:10c_condege_legado', 'No cenário nacional, nos dois mandatos à frente do Condege, o conselho atualizou o estatuto, regularizou o CNPJ, abriu conta própria e passou a ter financiamento compartilhado entre as Defensorias.'),
 ('10_condege_relacoes', None, 'E estreitou as relações com a ANADEP, a DPU e a AIDEF, no Brasil e fora dele.'),
 ('11_meu_pai_nacional', None, 'E o Meu Pai Tem Nome virou projeto permanente em todas as Defensorias do país, com catorze mil atendimentos em dois mil e vinte e três e dois mil e vinte e quatro.'),
 ('12_politicas', None, 'E criou políticas nacionais de comunicação e de solução consensual de conflitos.'),
 ('13_oleno_honra', 'CLIPE:316.6:324.7', None),
 ('14_tce', None, 'E as contas de gestão de dois mil e vinte e três, dois mil e vinte e quatro e dois mil e vinte e cinco foram processadas pelo Tribunal de Contas sem nenhuma ocorrência.'),
 ('15_encerramento', 'ep6-comparativo:11_encerramento', None),
 ('16_assinatura', 'ep6-comparativo:12_assinatura', None),
],
}

if __name__ == '__main__':
    PJ = Path(sys.argv[1])
    d = lambda e: PJ / f'oleno5-{e}'
    # 1) guarda os áudios e palavras do v4 de todos os episódios antes de mexer
    for e in list(EP) + ['ep0-abertura']:
        a = d(e) / 'audio'
        if not (a / 'linhas_v4').exists(): shutil.copytree(a / 'linhas', a / 'linhas_v4')
        if not (d(e) / 'palavras_v4.json').exists(): shutil.copy(d(e) / 'palavras.json', d(e) / 'palavras_v4.json')
        if not (d(e) / 'falas_v4.txt').exists(): shutil.copy(d(e) / 'falas.txt', d(e) / 'falas_v4.txt')
    txt = {e: dict(l.split(' | ', 1) for l in (d(e) / 'falas_v4.txt').read_text(encoding='utf-8').splitlines() if ' | ' in l and not l.startswith('#')) for e in EP}
    pal = {e: json.loads((d(e) / 'palavras_v4.json').read_text(encoding='utf-8')) for e in EP}
    for e, L in EP.items():
        li = d(e) / 'audio' / 'linhas'; shutil.rmtree(li); li.mkdir()
        falas, P, ren, rec = [], {}, {}, []
        for nid, org, t in L:
            if org and org.startswith('CLIPE:'):
                falas.append(f'{nid} | [trecho do vídeo do Condege, voz do Dr. Oleno, {org[6:]} s]'); ren[nid] = org; continue
            se, so = (org.split(':') if org and ':' in org else (e, org))
            if org: ren[nid] = f'{se}:{so}'
            if t is None:
                t = txt[se][so]; shutil.copy(d(se) / 'audio' / 'linhas_v4' / f'{so}.wav', li / f'{nid}.wav'); P[nid] = pal[se][so]
            else: rec.append(nid)
            falas.append(f'{nid} | {t}')
        hd = (d(e) / 'falas_v4.txt').read_text(encoding='utf-8').splitlines()[0].replace('Uma fala', 'v5 (18/12/2026). Uma fala')
        (d(e) / 'falas.txt').write_text(hd + '\n' + '\n'.join(falas) + '\n', encoding='utf-8')
        (d(e) / 'palavras.json').write_text(json.dumps(P, ensure_ascii=False), encoding='utf-8')
        (d(e) / 'rename_v5.json').write_text(json.dumps(ren, ensure_ascii=False, indent=1), encoding='utf-8')
        (d(e) / 'gravar_v5.txt').write_text('\n'.join(rec) + '\n', encoding='utf-8')
        print(e, len(L), 'falas;', len(rec), 'para gravar')

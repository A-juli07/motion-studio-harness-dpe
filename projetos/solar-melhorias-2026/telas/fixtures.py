"""Gera telas/fixtures/*.json: respostas fictícias para as chamadas que o JS real das páginas faz.
Rode o serve, abra as páginas e veja telas/faltando.log para saber o que falta. Todos os dados são inventados.
uso: telas/.venv/bin/python projetos/solar-melhorias-2026/telas/fixtures.py"""
import json
from pathlib import Path

D = Path(__file__).with_name('fixtures')
D.mkdir(exist_ok=True)


def gravar(nome, fix):
    (D / f'{nome}.json').write_text(json.dumps(fix, ensure_ascii=False, indent=1))


# ---------------------------------------------------------------- calendário de agendamentos (novembro/2026)
# hoje fictício: terça, 24/11/2026. Categorias: Inicial (INI) e Retorno (RET), todas juntas ("Todas").
HORAS_INI = ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00']
HORAS_RET = ['14:00', '14:30', '15:00', '15:30']
semana = lambda h, dias=(0, 1, 2, 3, 4): [h if d in dias else [] for d in range(7)]   # 0 = segunda
pauta_ini, pauta_ret = semana(HORAS_INI), semana(HORAS_RET, (0, 2, 4))
horarios = [sorted(a + b) for a, b in zip(pauta_ini, pauta_ret)]
agenda = {
    'id': 41, 'atuacao': 1, 'defensor': 3, 'data_ini': '2026-01-01T00:00:00.000Z', 'data_fim': '2026-12-31T00:00:00.000Z', 'simultaneos': 1,
    'horarios': horarios, 'forma_atendimento': ['P', 'P', 'P', 'P', 'P', None, None],
    'pauta_por_categoria': {'1': [7, 7, 7, 7, 7, 0, 0], '2': [4, 0, 4, 0, 4, 0, 0]},
    'limitar_extra_pauta': False, 'vagas_extra_pauta': 0,
}
# agendamentos por dia (dias úteis a partir de hoje): {dia: {length, 'HH:MM': n}}
ocup = {24: 4, 25: 11, 26: 5, 27: 11, 30: 3}
agendamentos, por_cat = {}, {}
for dia, n in ocup.items():
    hs = (HORAS_INI + HORAS_RET)[:n]
    agendamentos[str(dia)] = {'length': n, **{h: 1 for h in hs}}
    por_cat[str(dia)] = {k: v for k, v in {'1': min(n, 7), '2': max(0, n - 7)}.items() if v}
realizados = {str(d): n for d, n in {3: 9, 4: 7, 5: 10, 6: 6, 9: 8, 10: 9, 11: 10, 12: 7, 13: 5, 16: 9, 17: 8,
                                    18: 6, 19: 10, 23: 7}.items()}
eventos = [
    {'id': 5, 'titulo': 'Finados', 'data_ini': '2026-11-02T00:00:00.000Z', 'data_fim': '2026-11-02T00:00:00.000Z',
     'defensor': None, 'defensoria': None, 'categoria_de_agenda': None},
    {'id': 6, 'titulo': 'Dia da Consciência Negra', 'data_ini': '2026-11-20T00:00:00.000Z', 'data_fim': '2026-11-20T00:00:00.000Z',
     'defensor': None, 'defensoria': None, 'categoria_de_agenda': None},
]
atuacao = {'id': 1, 'nome': '1ª Defensoria Pública Cível - Dra. Helena Maria Prado', 'defensor_id': 3,
           'defensoria_id': 10, 'substituicoes': [],
           'categorias_de_agendas': [{'id': 1, 'nome': 'Inicial'}, {'id': 2, 'nome': 'Retorno'}]}
gravar('agenda', {
    'POST /atendimento/agendamento/calendario/': {
        'pode_agendar_pauta': True, 'pode_agendar_extra': True, 'pode_agendar_com_bloqueio': False,
        'itinerante': False, 'itinerantes': None, 'itinerante_id': None, 'consulta': True,
        'comarca': 1, 'comarcas': [{'id': 1, 'nome': 'Boa Vista'}, {'id': 2, 'nome': 'Caracaraí'}, {'id': 3, 'nome': 'Rorainópolis'}],
        'atuacao': 1, 'atuacoes': [atuacao, {'id': 2, 'nome': '2ª Defensoria Pública Cível - Dr. Rafael Nogueira Lima',
                                             'defensor_id': 4, 'defensoria_id': 11, 'substituicoes': [],
                                             'categorias_de_agendas': [{'id': 1, 'nome': 'Inicial'}]}],
        'area': None, 'areas': [], 'agendas': [agenda], 'eventos': eventos, 'desbloqueios': [],
        'agendamentos': agendamentos, 'indeferimentos': [], 'extra': {'24': 2, '25': 1}, 'realizados': realizados,
        'agendamentos_por_categoria': por_cat, 'extra_por_categoria': {},
        'categorias_nomes': {'1': 'Inicial', '2': 'Retorno'}, 'categorias_siglas': {'1': 'INI', '2': 'RET'},
        'limitar_vagas_extra': False, 'categoria_de_agenda': None, 'hoje': '2026-11-24T00:00:00.000Z',
    },
    '/atendimento/agendamento/conflitos/defensor/3/total/2026/11/': {'qtd': 0},
    '/pwa_service_worker/': {'_status': 404, '_corpo': ''},
})
# ---------------------------------------------------------------- atendimento 261124.000.123 (fictício)
NUM = '261124000123'
hist = [
    {'id': 9001, 'numero': NUM, 'tipo': [1, 'Inicial'], 'ativo': True, 'processo': False, 'realizado': True,
     'data_atendimento': '2026-11-10T09:12:00.000Z', 'data_agendamento': '2026-11-10T09:00:00.000Z', 'data_cadastro': '2026-11-03T14:20:00.000Z',
     'defensoria': '1ª Defensoria Pública Cível', 'defensor': 'Dra. Helena Maria Prado', 'nucleo': None,
     'forma_atendimento': 'Presencial', 'area': 'Família', 'qualificacao': 'Pensão alimentícia', 'assuntos': [],
     'filhos': [], 'historico': 'Assistida orientada sobre a ação de alimentos. Trazer certidão de nascimento da filha e comprovante de renda.',
     'historico_recepcao': '', 'documentos': [], 'atendido_por': 'Dra. Helena Maria Prado'},
    {'id': 9002, 'numero': '261124000140', 'tipo': [2, 'Retorno'], 'ativo': True, 'processo': False, 'realizado': False,
     'data_atendimento': None, 'data_agendamento': '2026-11-24T09:30:00.000Z', 'data_cadastro': '2026-11-10T09:40:00.000Z',
     'defensoria': '1ª Defensoria Pública Cível', 'defensor': 'Dra. Helena Maria Prado', 'nucleo': None,
     'forma_atendimento': 'Presencial', 'area': 'Família', 'qualificacao': 'Pensão alimentícia', 'assuntos': [],
     'filhos': [], 'historico': '', 'documentos': []},
]
gravar('atendimento', {
    f'/atendimento/{NUM}/atender/get/': hist,
    f'/atendimento/{NUM}/acesso/': {'publico': False, 'solicitacoes': [], 'concessoes': [{'id': 1}]},
    f'/api/v1/atendimentos/{NUM}/formularios': {'formularios': []},
    f'/api/v2/atendimentos/{NUM}': {'numero': NUM, 'area': 1, 'qualificacao': 1},
    f'/atendimento/{NUM}/comunidade/listar/': [],
    '/api/v1/atendimentos/tipos-coletividade.json': {'results': []},
    '/api/v1/defensores.json': {'results': []},
    '/atendimento/formas/listar/defensor/': [],
    '/estado/listar/': [],
    f'/atendimento/{NUM}/etiquetas/json/get/': {'etiquetas': [], 'vinculadas': []},
})
# ---------------------------------------------------------------- recepção: pesquisa avançada de pessoa
# nomes parecidos (homônimos) para mostrar por que a pesquisa avançada ajuda: a mãe e o nascimento separam
def pessoa(pid, nome, cpf, nasc, mae):
    return {'pessoa_id': pid, 'id': pid, 'nome': nome, 'nome_tratado': nome, 'cpf': cpf, 'data_nascimento': nasc,
            'eh_pessoa_fisica': True, 'possui_nome_social': False, 'possui_nome_fantasia': False,
            'filiacao': [{'nome': mae}]}
gravar('recepcao', {
    f'/atendimento/recepcao/marcados/{NUM}/json/get/liberacao/': {
        'atendimento': {'id': 5001, 'numero': NUM, 'defensoria': '1ª Defensoria Pública Cível', 'agenda': 1},
        'defensor': {'nome': 'Helena Maria Prado', 'foto': '/static/img/default_person.jpg'},
        'pessoas': [], 'liberar_atendimento_pj_sem_pf': True,
        'requerente_responsavel': {'idoso': False, 'pne': False, 'foto': '/static/img/default_person.jpg', 'nome': 'MARIANA COSTA RIBEIRO',
                                   'eh_pessoa_fisica': True, 'cpf': '12345678909', 'data_nascimento': '1988-03-14',
                                   'filiacao': [{'nome': 'ROSÂNGELA COSTA RIBEIRO'}]}},
    f'/atendimento/{NUM}/json/get/pessoas/0/': {'requerentes': [
        {'pessoa_id': 101, 'nome': 'MARIANA COSTA RIBEIRO', 'nome_tratado': 'Mariana Costa Ribeiro', 'cpf': '12345678909',
         'data_nascimento': '1988-03-14', 'eh_pessoa_fisica': True, 'responsavel': True, 'interessado': True}]},
    f'/atendimento/{NUM}/json/get/pessoas/1/': {'requeridos': []},
    '/defensor/3/supervisores/atuacoes/': [],
    '/nucleo/defensoria/listar/': [],
    'POST /atendimento/recepcao/buscar_pessoa/': {'sucesso': True, 'request': 1, 'pessoas': [
        pessoa(201, 'MARIA APARECIDA DA SILVA', '11122233396', '1979-05-21', 'JOSEFA MARIA DA SILVA'),
    ]},
})
# ---------------------------------------------------------------- suporte: título com formulário de perguntas
# categorias, títulos e perguntas são cadastrados por cada instalação (admin): estes são exemplos fictícios
gravar('suporte', {
    '/suporte/get_modulos': {'modulos': [{'id': 1, 'nome': 'Atendimento'}, {'id': 2, 'nome': 'Agendamento'},
                                         {'id': 3, 'nome': 'Acesso e senha'}, {'id': 4, 'nome': 'Peticionamento'}]},
    '/suporte/get_suportes_enviados': {'suportes_enviados': [
        {'id': 31, 'numero': 'SUP-2026-0031', 'titulo': 'Agenda sem horários', 'estado': 2, 'categoria__nome': 'Agendamento',
         'solicitado_em': '2026-11-18T10:15:00.000Z', 'descricao': ''}]},
    '/suporte/get_suportes/1/': {'templates': [
        {'id': 11, 'titulo': 'Transferir atendimento para outra defensoria', 'requisito': '', 'perguntas': [
            {'id': 1, 'texto': 'Número do atendimento', 'ajuda': 'Como aparece no topo da página do atendimento.', 'tipo': 0, 'alternativas': [], 'obrigatoria': True},
            {'id': 2, 'texto': 'Defensoria de destino', 'ajuda': '', 'tipo': 7, 'alternativas': [], 'obrigatoria': True},
            {'id': 3, 'texto': 'Motivo', 'ajuda': '', 'tipo': 4, 'alternativas': ['Erro no agendamento', 'Mudança de área', 'Outro'], 'obrigatoria': True},
            {'id': 4, 'texto': 'Observações', 'ajuda': '', 'tipo': 1, 'alternativas': [], 'obrigatoria': False}]},
        {'id': 12, 'titulo': 'Excluir anotação duplicada', 'requisito': 'Informe o número do atendimento.', 'perguntas': []}]},
    '/suporte/get_defensorias_defensores': {
        'defensorias': [{'id': 10, 'nome': '1ª Defensoria Pública Cível'}, {'id': 11, 'nome': '2ª Defensoria Pública Cível'},
                        {'id': 12, 'nome': '1ª Defensoria Pública de Família'}],
        'defensores': [{'id': 3, 'nome': 'Helena Maria Prado'}, {'id': 4, 'nome': 'Rafael Nogueira Lima'}]},
})
print('fixtures gravadas em', D)

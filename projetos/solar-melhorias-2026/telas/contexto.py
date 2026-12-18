"""Contexto fictício para renderizar os templates Django reais do SOLAR (telas/django/render.py).
Código: solar-backend, branch main 445d61a7b (tag 25.010.1-rr8, a que está em produção desde 17/11/2026).
Tema Roraima 2026 (TEMA_VISUAL=roraima2026): templates/roraima2026/ vem antes de templates/, como o TemaLoader.
NENHUM dado real: nomes, CPFs, telefones e números inventados."""
import datetime as dt
import os

AGORA = dt.datetime(2026, 11, 24, 9, 0)   # relógio congelado (o mesmo de config.mjs e das fixtures)
TEMA = os.environ.get('TEMA', 'roraima2026')

# {% load %} que dependem do sistema inteiro e viram stub
BIBLIOTECAS = ['contrib_tags', 'spurl', 'widget_tweaks', 'luzfcb_djdocuments_tags', 'crispy_forms_filters',
               'rest_framework', 'i18n']


def dirs_templates(src):
    t = src / 'templates'
    return ([t / TEMA] if TEMA != 'padrao' else []) + [t]


class O(dict):
    """dicionário com acesso por atributo; o que não existe vale '' (falso), como a variável ausente do Django."""
    def __getattr__(self, k):
        if k.startswith('__'):
            raise AttributeError(k)
        return self.get(k, '')

    def __str__(self):
        return str(self.get('_str', ''))


class Perms:
    """perms.app.codigo -> True só para as permissões listadas"""
    def __init__(self, lista=()):
        self.lista = set(lista)

    def __getitem__(self, app):
        lista = self.lista

        class App:
            def __getitem__(self, cod):
                return f'{app}.{cod}' in lista

            def __bool__(self):
                return any(p.startswith(app + '.') for p in lista)
        return App()

    def __contains__(self, p):
        return p in self.lista


CONFIG = O(
    TEMA_VISUAL=TEMA, NOME_INSTITUICAO='Defensoria Pública do Estado de Roraima', NOME_INSTITUICAO_NO_HEADER=True,
    LOGO_POSITION_LEFT=True, LOGO_MENU='/shim/brasao-rr.png',
    # cores da marca (marca/solar/marca.json)
    COR_HEADER_BG='#1B694B', COR_HEADER_FONT='#FFFFFF', COR_MENU_BG='#1B694B', COR_MENU_ICON='#CDCDCD',
    JSVERSION='1', NOME_MODULO_ATENDIMENTO='Atendimento', EXIBIR_SIDEBAR='',
    ATIVAR_DOCUMENTOS_HTML=True, WHATSAPP_URL='https://wa.me/', NOME_PROCESSO_TJ='Processos TJ', NOME_MODULO_PROPAC='Propac',
)

SERVIDOR = O(id=7, nome='Helena Maria Prado', defensor=O(id=3, eh_defensor=True), uso_interno=False)
USER = O(id=7, username='helena.prado', first_name='Helena', last_name='Prado', get_full_name='Helena Maria Prado',
         is_authenticated=True, is_superuser=False, servidor=SERVIDOR)
PERMS = Perms(['atendimento.view_atendimento', 'processo.view_processo', 'assistido.add_pessoa', 'atendimento.add_tarefa',
               'atendimento.view_defensor', 'atendimento.view_painel', 'atendimento.view_agenda', 'atendimento.add_atendimento', 'atendimento.change_atendimento',
               'atendimento.view_recepcao', 'assistido.change_pessoa'])
SESSION = O(nucleo='', comarca=O(id=1, nome='Boa Vista'), defensoria=O(id=10, nome='1ª Defensoria Cível'))
REQUEST = O(user=USER, session=SESSION, GET=O(), POST=O(), path='/', META=O(), method='GET')


def base(**kw):
    c = dict(STATIC_URL='/static/', hoje=AGORA.date(), agora=AGORA, config=CONFIG, request=REQUEST, user=USER,
             perms=PERMS, csrf_token='ficticio')
    c.update(kw)
    return c


# ---------------------------------------------------------------- atendimento fictício
class Qs(list):
    """lista que também responde .count / .all / .exists como um queryset"""
    def count(self):
        return len(self)

    def all(self):
        return self

    def exists(self):
        return bool(self)


TEL_REQ = O(numero_com_mascara='(95) 99123-4567')
REQUERENTE = O(id=101, nome='MARIANA COSTA RIBEIRO', nome_tratado='Mariana Costa Ribeiro', cpf='12345678909',
               data_nascimento=dt.date(1988, 3, 14), telefone_principal=TEL_REQ, telefone_para_whatsapp='95991234567',
               get_foto='/static/img/default_person.jpg', avaliacao=True)
REQUERIDO = O(id=102, nome='Paulo Henrique Ribeiro', nome_tratado='Paulo Henrique Ribeiro', cpf='98765432100',
              data_nascimento=dt.date(1985, 9, 2), telefone_principal=O(numero_com_mascara='(95) 98876-5432'),
              get_foto='/static/img/default_person.jpg')
DEFENSORIA = O(id=10, nome='1ª Defensoria Pública Cível', comarca_id=1, __str__='1ª Defensoria Pública Cível')
AT_FINAL = O(defensor='Dra. Helena Maria Prado', defensoria='1ª Defensoria Pública Cível')
QUALIF = O(area='Família', titulo='Pensão alimentícia', especializado='Não')
ATENDIMENTO = O(
    _str='261124000123', id=5001, numero='261124000123', tipo=1, TIPO_PROCESSO=4, TIPO_NUCLEO=3, get_tipo_display='Inicial',
    requerente=O(pessoa=REQUERENTE, pessoa_id=101), requerido=O(pessoa=REQUERIDO), requerentes=Qs([1]), requeridos=Qs([1]),
    at_final=AT_FINAL, at_inicial=O(numero='261124000123'), qualificacao=QUALIF, defensoria=DEFENSORIA,
    data_agendamento=dt.datetime(2026, 11, 24, 9, 30), forma_atendimento=O(get_tipo_display='Presencial'),
    realizado=False, agendado_futuro=False, arquivado=False, permissao_modificar=True,
)
RELATORIOS_DADOS = [O(titulo='Histórico de Atendimento', eh_historico_atendimento=True),
                    O(titulo='Ficha de Atendimento', name='ficha', resource='ficha')]

CABECALHO_DOC = dict(instituicao='Defensoria Pública do Estado de Roraima', slogan='DPE-RR', logo='/shim/brasao-rr.png')
ENDERECO = 'Rua Exemplo, 123, Centro, Boa Vista - RR'
DOC_HISTORICO = base(
    **CABECALHO_DOC, numero='261124000123', pode_ver_teor=True, servidor_nome='Helena Maria Prado',
    servidor_matricula='000123', nome_arquivo='historico-atendimento-261124000123.pdf',
    identificacao=[('Assistido(a):', 'Mariana Costa Ribeiro'), ('CPF:', '123.456.789-09'),
                   ('Número do atendimento:', '261124.000.123'), ('Área/Pedido:', 'Família/Pensão alimentícia'),
                   ('Defensoria:', '1ª Defensoria Pública Cível'), ('Defensor(a):', 'Helena Maria Prado'),
                   ('Data do atendimento inicial:', dt.datetime(2026, 11, 10, 9, 12))],
    partes=[O(tipo='Requerente', nome='Mariana Costa Ribeiro', cpf='123.456.789-09'),
            O(tipo='Requerido', nome='Paulo Henrique Ribeiro', cpf='987.654.321-00')],
    resumo=[('Atendimentos realizados:', 1), ('Retornos realizados:', 0), ('Encaminhamentos realizados:', 0),
            ('Remarcações:', 1), ('Não compareceu:', 0), ('Anotações:', 1),
            ('Último atendimento:', dt.datetime(2026, 11, 10, 9, 12)), ('Próximo agendamento:', dt.datetime(2026, 11, 24, 9, 30))],
    ocorrencias=[
        O(tipo='Inicial', numero='261103000087', data=dt.datetime(2026, 11, 5, 8, 30), situacao='Remarcado',
          defensoria='1ª Defensoria Pública Cível', defensor='Helena Maria Prado', agendado_por='Carlos Eduardo Souza',
          remarcado_para=dt.datetime(2026, 11, 10, 9, 0), justificativa='Assistida pediu outro dia por motivo de trabalho.'),
        O(tipo='Inicial', numero='261124000123', data=dt.datetime(2026, 11, 10, 9, 12), situacao='Realizado',
          defensoria='1ª Defensoria Pública Cível', defensor='Helena Maria Prado', agendado_por='Carlos Eduardo Souza',
          atendido_por='Helena Maria Prado',
          historico='Assistida orientada sobre a ação de alimentos. Trazer certidão de nascimento da filha e comprovante de renda.'),
        O(tipo='Anotação', eh_anotacao=True, numero='261124000131', data=dt.datetime(2026, 11, 12, 15, 40), situacao='Registrada',
          defensoria='1ª Defensoria Pública Cível', atendido_por='Carlos Eduardo Souza',
          historico='Documentos entregues na recepção.'),
        O(tipo='Retorno', numero='261124000140', data=dt.datetime(2026, 11, 24, 9, 30), situacao='Agendado',
          defensoria='1ª Defensoria Pública Cível', defensor='Helena Maria Prado', agendado_por='Helena Maria Prado'),
    ])
DOC_CARTA = base(
    **CABECALHO_DOC, atendimento=O(numero='261124000140'), modalidade='presencial', assunto='Pensão alimentícia',
    destinatarios=[O(nome='Paulo Henrique Ribeiro')], defensor_nome='Helena Maria Prado', endereco_unidade=ENDERECO,
    data_agendamento=dt.datetime(2026, 12, 3, 9, 30), horario='às 09:30', local='Boa Vista',
    documentos=['Documento de identidade com foto', 'CPF', 'Comprovante de residência atualizado', 'Comprovante de renda'],
    servidor_nome='Carlos Eduardo Souza', servidor_matricula='000456', nome_arquivo='carta-convite-261124000140.pdf')

# nome da página -> (template, contexto)
PAGINAS = {
    # suporte: "Solicitar Suporte" com o formulário de perguntas do título
    'suporte': ('suporte/index.html', base(angular='SuporteCtrl')),
    # recepção: aba Requerentes do atendimento (pesquisa avançada)
    'recepcao': ('atendimento/recepcao/atendimento.html',
                 base(atendimento=ATENDIMENTO, tab='requerentes', angular='RecepcaoAtendimentoCtrl', liberado=True)),
    'doc_historico': ('documentos/historico_atendimento.html', DOC_HISTORICO),
    'doc_carta': ('documentos/carta_convite.html', DOC_CARTA),
    'atender': ('atendimento/atender.html',
                base(atendimento=ATENDIMENTO, atendimento_permissao=True, relatorios_dados=RELATORIOS_DADOS,
                     ultimo_agendamento=O(numero='261124000123'), angular='AtendimentoCtrl', angular_app='atenderApp',
                     pode_ver_historico_do_atendimento=True)),
    # aba Histórico (o ng-view do atendimento carrega este pedaço): só os itens, sem o formulário de registro
    'atender_historico': ('atendimento/atender_tab_historico.html',
                          base(atendimento=ATENDIMENTO, perm_view_tab_historico=True, pode_ver_atendimento=False)),
    'calendario': ('atendimento/agendamento/agendar.html',
                   base(consulta=True, angular='AgendamentoCtrl', dia_um=dt.datetime(2026, 11, 1))),
}

# versão mostrada no topo (a tag que está em produção)
import stubs  # noqa: E402  (telas/django/stubs.py, já no sys.path do render.py)
stubs.register.tag('get_version', lambda p, t: stubs.Texto('25.010.1-rr8'))
stubs.register.filter('get_foto_servidor', lambda v, *a: '/static/img/default_person.jpg')


class _ComarcaServidor(stubs.template.Node):
    def __init__(self, var):
        self.var = var

    def render(self, context):
        context[self.var] = 'Boa Vista'
        return ''


stubs.register.tag('get_comarca_servidor', lambda p, t: _ComarcaServidor(t.split_contents()[-1]))

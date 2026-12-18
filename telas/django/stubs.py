"""Stubs das bibliotecas de template do SOLAR que dependem do app inteiro (contrib_tags, compress...).
As tags desconhecidas são registradas sob demanda pelo render.py: tag simples -> '', tag de bloco -> o
conteúdo renderizado. 'url' vira um caminho fictício e 'static' aponta para /static/."""
from django import template

register = template.Library()


class Vazio(template.Node):
    def __init__(self, var=None):
        self.var = var

    def render(self, context):
        if self.var:
            context[self.var] = ''
        return ''


class Bloco(template.Node):
    def __init__(self, nodelist):
        self.nodelist = nodelist

    def render(self, context):
        return self.nodelist.render(context)


def tag_simples(parser, token):
    bits = token.split_contents()
    var = bits[-1] if len(bits) > 2 and bits[-2] == 'as' else None
    return Vazio(var)


def fabrica_bloco(nome):
    def tag(parser, token):
        nodelist = parser.parse(('end' + nome,))
        parser.delete_first_token()
        return Bloco(nodelist)
    return tag


class Url(template.Node):
    def __init__(self, nome, var):
        self.nome, self.var = nome, var

    def render(self, context):
        valor = '/' + self.nome.strip('"\'').replace(':', '/') + '/'
        if self.var:
            context[self.var] = valor
            return ''
        return valor


@register.tag('url')
def url(parser, token):
    bits = token.split_contents()
    var = bits[-1] if len(bits) > 3 and bits[-2] == 'as' else None
    return Url(bits[1], var)


class Static(template.Node):
    def __init__(self, caminho, var):
        self.caminho, self.var = caminho, var

    def render(self, context):
        valor = '/static/' + str(self.caminho.resolve(context))
        if self.var:
            context[self.var] = valor
            return ''
        return valor


@register.tag('static')
def static(parser, token):
    bits = token.split_contents()
    var = bits[-1] if len(bits) > 3 and bits[-2] == 'as' else None
    return Static(parser.compile_filter(bits[1]), var)


register.tag('compress', fabrica_bloco('compress'))


def registrar(nome, bloco=False):
    if bloco:
        register.tag(nome, fabrica_bloco(nome))
    else:
        register.tag(nome, tag_simples)


def registrar_filtro(nome):
    register.filter(nome, lambda v, *a: v)


# filtros com retorno específico (o resto devolve o valor)
register.filter('jsonmsg', lambda v, *a: '[]')
register.filter('get_foto_servidor', lambda v, *a: '')
register.filter('form_numero_atendimento', lambda v, *a: (lambda s: f'{s[:6]}.{s[6:9]}.{s[9:12]}' if len(s) >= 12 else s)(str(v)))


class Texto(template.Node):
    def __init__(self, txt):
        self.txt = txt

    def render(self, context):
        return self.txt


register.tag('get_version', lambda p, t: Texto('25.010.1'))
register.tag('get_application_id', lambda p, t: Texto(''))
register.filter('form_numero_cpf_cnpj', lambda v, *a: (lambda s: f'{s[:3]}.{s[3:6]}.{s[6:9]}-{s[9:]}' if len(s) == 11 else s)(str(v)))
import json as _json  # noqa: E402
register.filter('jsonify', lambda v, *a: _json.dumps(v if v not in ('', None) else {}, default=str))

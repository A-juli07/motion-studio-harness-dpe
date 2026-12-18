"""Contexto fictício para renderizar os templates Django reais (telas/django/render.py).
NENHUM dado real: nomes, CPFs e números inventados."""
import datetime as dt
import os

AGORA = dt.datetime(2026, 11, 13, 9, 0)   # relógio congelado (o mesmo de config.mjs e das fixtures)
TEMA = os.environ.get('TEMA', 'padrao')

# {% load %} que dependem do sistema inteiro e viram stub
BIBLIOTECAS = []


def dirs_templates(src):
    return [src / 'templates']


BASE = {'STATIC_URL': '/static/', 'hoje': AGORA.date(),
        'user': {'username': 'helena.prado', 'get_full_name': 'Helena Maria Prado', 'is_authenticated': True}}

# nome da página -> (template, contexto)
PAGINAS = {
    'login': ('login.html', dict(BASE)),
}

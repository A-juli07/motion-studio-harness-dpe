"""Renderiza templates Django reais de um sistema da DPE com contexto fictício, sem subir o sistema.
uso: telas/.venv/bin/python telas/django/render.py projetos/<nome> [pagina ...]   ->  <projeto>/pages/<pagina>.html
O projeto traz telas/contexto.py com:
  PAGINAS = {nome: (template, contexto)}   -- dados SEMPRE fictícios
  BIBLIOTECAS = ['solar_tags', ...]        -- {% load %} que viram stub (opcional)
  dirs_templates(src) -> [pastas]          -- onde procurar templates (opcional; padrão: <src>/templates)
  AGORA = datetime(...)                     -- relógio congelado do render (recomendado)
Variáveis: SRC (pasta do código copiado, padrão src), PAGES (saída, padrão pages); o contexto pode ler outras (ex.: TEMA)."""
import json
import re
import sys
from pathlib import Path

import django
from django.conf import settings

import os
RAIZ = Path(sys.argv[1]).resolve()
SRC = os.environ.get('SRC', 'src')
sys.path.insert(0, str(Path(__file__).resolve().parent))   # stubs.py
sys.path.insert(0, str(RAIZ / 'telas'))                     # contexto.py do projeto
import contexto  # noqa: E402
settings.configure(
    DEBUG=True,
    INSTALLED_APPS=['django.contrib.humanize'],
    TEMPLATES=[{
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [str(d) for d in (contexto.dirs_templates(RAIZ / SRC) if hasattr(contexto, 'dirs_templates') else [RAIZ / SRC / 'templates'])],
        'OPTIONS': {
            'string_if_invalid': '',
            'libraries': {n: 'stubs' for n in ['compress', 'static', 'cache', 'staticfiles'] + list(getattr(contexto, 'BIBLIOTECAS', []))},
            'builtins': ['stubs'],
        },
    }],
    CACHES={'default': {'BACKEND': 'django.core.cache.backends.locmem.LocMemCache'}},
    USE_TZ=False, LANGUAGE_CODE='pt-br', TIME_ZONE='America/Boa_Vista',
)
django.setup()
from django.template import TemplateSyntaxError, engines  # noqa: E402

import stubs  # noqa: E402

# relógio congelado: {% now %} e afins usam contexto.AGORA (senão "Hoje" muda conforme o dia do render)
if hasattr(contexto, 'AGORA'):
    import datetime as _dt
    import django.template.defaulttags as _dtags

    class _Congelado(_dt.datetime):
        @classmethod
        def now(cls, tz=None):
            return contexto.AGORA if tz is None else contexto.AGORA.replace(tzinfo=tz)
    _dtags.datetime = _Congelado
PAGINAS = contexto.PAGINAS

eng = engines['django']


def renderizar(nome_tpl, ctx):
    for _ in range(200):
        try:
            # recarrega o template a cada tentativa: os stubs novos entram no parser
            eng.engine.template_loaders[0].reset() if hasattr(eng.engine.template_loaders[0], 'reset') else None
            return eng.get_template(nome_tpl).render(ctx)
        except TemplateSyntaxError as e:
            msg = str(e)
            m = re.search(r"Invalid block tag on line \d+: '(\w+)'", msg)
            f = re.search(r"Invalid filter: '(\w+)'", msg)
            if m:
                tag = m.group(1)
                if tag.startswith('end'):
                    stubs.registrar(tag[3:], bloco=True)
                else:
                    stubs.registrar(tag)
                print('  stub tag', tag)
            elif f:
                stubs.registrar_filtro(f.group(1))
                print('  stub filtro', f.group(1))
            else:
                raise
    raise RuntimeError('muitas tentativas')


saida = RAIZ / os.environ.get('PAGES', 'pages')
saida.mkdir(exist_ok=True)
alvo = sys.argv[2:] or list(PAGINAS)
for nome in alvo:
    tpl, ctx = PAGINAS[nome]
    html = renderizar(tpl, ctx)
    (saida / f'{nome}.html').write_text(html)
    print('ok', nome, len(html))

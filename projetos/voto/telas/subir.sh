#!/bin/sh
# Sobe as telas do Voto Eletrônico: o Django REAL (código do commit em ../src/COMMIT) na :8004, com sqlite e dados
# fictícios (django/seed.py), relógio do servidor congelado em 10/12/2026 10:12 e sessões fictícias por parâmetro
# (django/settings_video.py + sessao_video.py; nada disso altera o código do sistema).
#   sh projetos/voto/telas/subir.sh            (da raiz do harness; log em projetos/voto/telas/django.log)
#   NOVO=1 sh projetos/voto/telas/subir.sh     refaz o banco (a captura "voto_enviado" grava um voto de verdade)
# Primeira vez (da raiz do harness):
#   mkdir -p projetos/voto/src && git -C ~/voto archive 1f4698b | tar -x -C projetos/voto/src
#   cd projetos/voto/src && uv venv --python 3.12 .venv && uv pip install --python .venv/bin/python "django==5.2.18" \
#     "dj-database-url==3.1.2" "python-decouple==3.8" "django-htmx==1.29.0" "django-template-partials==25.3" \
#     "django-crispy-forms==2.7" "crispy-bootstrap5==2026.9" "whitenoise==6.12.0" "pillow==13.0.0" \
#     "procrastinate[django]==3.10.0" "psycopg[binary]==3.3.6" "weasyprint==70.0" time-machine
#   (sem django-auth-ldap: o python-ldap não compila sem cc; o stub em django/django_auth_ldap cobre o import)
# Captura: LANGUAGE=pt_BR LANG=pt_BR.UTF-8 node telas/capture.mjs projetos/voto [cena...]
cd "$(dirname "$0")" || exit 1
export PATH="$HOME/.local/bin:$PATH"
D=django
if [ ! -f $D/video.sqlite3 ] || [ -n "$NOVO" ]; then
  if ss -ltn | grep -q ":8004 "; then echo "pare o servidor da :8004 antes de refazer o banco (ss -ltnp | grep 8004)"; exit 1; fi
  rm -f $D/video.sqlite3
  VIDEO_SEM_RELOGIO=1 sh $D/run.sh manage.py migrate -v0 && VIDEO_SEM_RELOGIO=1 sh $D/run.sh "$(pwd)/$D/seed.py" > /dev/null || exit 1
fi
ss -ltn | grep -q ":8004 " || setsid nohup sh $D/run.sh manage.py runserver --noreload 127.0.0.1:8004 > django.log 2>&1 &
for i in $(seq 30); do curl -s -o /dev/null http://localhost:8004/entrar/ && break; sleep 1; done
echo "Voto Eletrônico em http://localhost:8004 (dados fictícios; ids em django/ids.json)"

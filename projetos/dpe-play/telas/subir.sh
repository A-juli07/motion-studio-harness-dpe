#!/bin/sh
# Sobe o DPE Play real (Django do commit em src/COMMIT) na :8005, com SQLite e o conteúdo inicial do repositório.
#   sh projetos/dpe-play/telas/subir.sh      (da raiz do harness; log em projetos/dpe-play/telas/django.log)
# Na primeira vez copia o código e cria o banco:
#   git -C ~/quizdpe archive 9eb638d | tar -x -C projetos/dpe-play/src   (main no ar em 30/11/2026)
cd "$(dirname "$0")/../src" || exit 1
export PATH="$HOME/.local/bin:$PATH" DEBUG=True
[ -x .venv/bin/python ] || { uv venv -q --python 3.12 .venv && uv pip install -q --python .venv/bin/python -r requirements.txt; }
if [ ! -f db.sqlite3 ]; then
  .venv/bin/python manage.py migrate -v 0          # as migrações já carregam o Balcão e o Termo (balcao/seed, termo/seed)
  .venv/bin/python manage.py createcachetable
  .venv/bin/python manage.py carregar_papeis
  .venv/bin/python manage.py seed_questions        # Em Busca dos Direitos (quiz/seed/conteudo.json)
fi
ss -ltn | grep -q ":8005 " || setsid nohup .venv/bin/python manage.py runserver localhost:8005 --noreload > ../telas/django.log 2>&1 &
for i in $(seq 30); do curl -s -o /dev/null http://localhost:8005/ && break; sleep 1; done
echo "DPE Play em http://localhost:8005 (totem: /dpe-play/?mouse=1)"

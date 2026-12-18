#!/bin/sh
# Sobe as telas do SOLAR deste vídeo: copia os templates/static do commit em produção (se faltar), renderiza as
# páginas com o contexto fictício, gera as fixtures e sobe a API falsa + /static real (telas/serve.mjs) na :8793.
#   sh projetos/solar-melhorias-2026/telas/subir.sh      (da raiz do harness; log em projetos/solar-melhorias-2026/telas/serve.log)
# Depois: node telas/capture.mjs projetos/solar-melhorias-2026 [cena ...]
cd "$(dirname "$0")/../../.." || exit 1
export PATH="$HOME/.local/bin:$PATH"
P=projetos/solar-melhorias-2026
COMMIT=445d61a7b   # main = tag 25.010.1-rr8, em produção desde 17/11/2026
CLONE=${SOLAR_CLONE:-$HOME/solar/solar-backend}
if [ ! -d $P/src/templates ]; then
  mkdir -p $P/src && git -C "$CLONE" archive $COMMIT templates static | tar -x -C $P/src
fi
[ -x telas/.venv/bin/python ] || { uv venv -q --python 3.12 telas/.venv && uv pip install -q --python telas/.venv/bin/python -r telas/requirements.txt; }
telas/.venv/bin/python $P/telas/fixtures.py
telas/.venv/bin/python telas/django/render.py $P | grep -v '^  stub'
ss -ltn | grep -q ":8793 " || PORTA=8793 setsid nohup node telas/serve.mjs $P > $P/telas/serve.log 2>&1 &
sleep 1
echo "SOLAR (telas) em http://127.0.0.1:8793 — ex.: /atendimento/agendamento/calendario/"

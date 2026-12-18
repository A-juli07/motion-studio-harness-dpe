#!/bin/sh
# Sobe as telas do Albatross: API falsa (telas/serve.mjs + fixtures) na :8791, para onde o proxy do Vite manda /api
# (VITE_API_TARGET), e o frontend real (React + Vite) na :5174.
#   sh projetos/albatross/telas/subir.sh      (da raiz do harness; logs em projetos/albatross/telas/*.log)
cd "$(dirname "$0")/../../.." || exit 1
export PATH="$HOME/.local/bin:$PATH"
ss -ltn | grep -q ":8791 " || PORTA=8791 setsid nohup node telas/serve.mjs projetos/albatross > projetos/albatross/telas/serve.log 2>&1 &
cd projetos/albatross/src/frontend || exit 1
ss -ltn | grep -q ":5174 " || VITE_API_TARGET=http://127.0.0.1:8791 setsid nohup npx vite --host localhost --port 5174 --strictPort > ../../telas/vite.log 2>&1 &
for i in $(seq 60); do curl -s -o /dev/null http://localhost:5174/ && break; sleep 1; done
echo "Albatross em http://localhost:5174 (API falsa em :8791)"

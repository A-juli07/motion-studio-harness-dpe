#!/bin/sh
# Sobe as telas do iLoveDPEfe: API falsa (telas/serve.mjs + fixtures) na :3001, que é para onde o proxy do Vite
# manda /api, e o frontend real (React + Vite) na :5173.
#   sh projetos/ilovedpefe/telas/subir.sh      (da raiz do harness; logs em projetos/ilovedpefe/telas/*.log)
cd "$(dirname "$0")/../../.." || exit 1
export PATH="$HOME/.local/bin:$PATH"
ss -ltn | grep -q ":3001 " || PORTA=3001 setsid nohup node telas/serve.mjs projetos/ilovedpefe > projetos/ilovedpefe/telas/serve.log 2>&1 &
cd projetos/ilovedpefe/src/frontend || exit 1
ss -ltn | grep -q ":5173 " || setsid nohup npx vite --host localhost --port 5173 --strictPort > ../../telas/vite.log 2>&1 &
for i in $(seq 60); do curl -s -o /dev/null http://localhost:5173/ && break; sleep 1; done
echo "iLoveDPEfe em http://localhost:5173 (API falsa em :3001)"

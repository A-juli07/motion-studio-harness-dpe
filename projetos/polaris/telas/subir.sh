#!/bin/sh
# Sobe as telas do Polaris: API falsa (telas/api.mjs = serve.mjs + chaves com query; fixtures/*.json) em :8792 e o frontend real (Next.js) em :3020.
#   sh projetos/polaris/telas/subir.sh      (da raiz do harness; logs em projetos/polaris/telas/*.log)
# Código: projetos/polaris/src = git archive do polaris-frontend (ver briefing.md); na primeira vez: (cd projetos/polaris/src && npm ci --ignore-scripts)
cd "$(dirname "$0")/../../.." || exit 1
export PATH="$HOME/.local/bin:$PATH"
PORTA=8792 setsid nohup node projetos/polaris/telas/api.mjs > projetos/polaris/telas/serve.log 2>&1 &
cd projetos/polaris/src || exit 1
for tentativa in 1 2 3; do
  # NEXT_PUBLIC_AMBIENTE=producao: sem a faixa "Sistema em desenvolvimento" (como em produção).
  # Login: a API falsa responde forma "redirecionamento" em /controle-acesso/auth/provedor -> só o botão do acesso único.
  NEXT_PUBLIC_API_URL=http://127.0.0.1:8792/ API_URL_INTERNA=http://127.0.0.1:8792/ NEXT_PUBLIC_AMBIENTE=producao NEXT_PUBLIC_UF=RR \
  SESSAO_COOKIE_SEGURO=false NEXT_TELEMETRY_DISABLED=1 \
    setsid nohup npx next dev -p 3020 > ../telas/next.log 2>&1 &
  for i in $(seq 90); do curl -s -o /dev/null http://localhost:3020/auth/login && break; sleep 1; done
  sleep 8; curl -s -o /dev/null http://localhost:3020/auth/login && break
done
echo "Polaris em http://localhost:3020 (API falsa em :8792)"

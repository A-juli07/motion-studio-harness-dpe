#!/bin/sh
# Sobe as telas do ATLAS: API falsa (telas/serve.mjs + fixtures.json) em :8790 e o frontend real (Next.js) em :3010.
#   sh projetos/atlas/telas/subir.sh      (da raiz do harness; logs em projetos/atlas/telas/*.log)
cd "$(dirname "$0")/../../.." || exit 1
export PATH="$HOME/.local/bin:$PATH"
setsid nohup node telas/serve.mjs projetos/atlas > projetos/atlas/telas/serve.log 2>&1 &
cd projetos/atlas/src/frontend || exit 1
# na primeira subida de uma cópia nova o Next 16 para só para mostrar um aviso de segurança: tenta de novo
for tentativa in 1 2 3; do
  # login SÓ com o acesso único (como em produção, confirmado pela pessoa em 30/11): senha desligada e SSO com valores fictícios (nada é chamado)
  LOGIN_SENHA_HABILITADO=false KEYCLOAK_ISSUER=https://sso.exemplo.def.br/realms/dpe KEYCLOAK_CLIENT_ID=atlas APP_BASE_URL=http://localhost:3010 SSO_INTERNAL_SECRET=ficticio \
  API_URL_INTERNAL=http://127.0.0.1:8790 NEXT_PUBLIC_API_URL=http://127.0.0.1:8790 COOKIE_SECURE=false NEXT_TELEMETRY_DISABLED=1 \
    setsid nohup npx next dev -p 3010 > ../../telas/next.log 2>&1 &
  # espera responder e confere se continua de pé 8 s depois (o aviso derruba o processo logo após subir)
  for i in $(seq 60); do curl -s -o /dev/null http://127.0.0.1:3010/login && break; sleep 1; done
  sleep 8; curl -s -o /dev/null http://127.0.0.1:3010/login && break
done
echo "ATLAS em http://127.0.0.1:3010 (API falsa em :8790)"

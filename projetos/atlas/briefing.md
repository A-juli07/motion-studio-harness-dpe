# Briefing — Atlas (rascunho, aguardando confirmação)

- **Pedido de:** Ana Julia (a confirmar setor)
- **Sistema ou tema:** ATLAS (antigo SIGA), gestão administrativa da DPE-RR
- **Público:** <a confirmar>
- **Onde vai passar:** <a confirmar>
- **Formato:** 1:1 (1080×1080) <padrão, a confirmar>
- **Duração alvo:** <a confirmar>
- **Marca:** marca/dpe-rr + marca/atlas (a criar; verdes institucional #0F2E22…#2C7A5B e dpe #3A8057 do tailwind.config.ts)

## O que é NOVIDADE de verdade (proposta tirada do código; a pessoa decide)
Fonte: ~/atlas, branch uat (dccc7c3, 30/11/2026); main = produção.
| Item | Mudou mesmo? | Fonte |
|---|---|---|
| SIGA vira ATLAS, logo nova | ? | ALT-2026-10-27, ALT-2026-10-26 (em produção) |
| Tela de login no padrão DPE | ? | ALT-2026-10-23-padronizacao-tela-login-dpe |
| Sair do login único (Keycloak) | ? | ALT-2026-11-25 (só UAT) |
| Sírius: perfil gestor, PDF da avaliação, worker/fila, cards | ? | ALT-2026-10-24, 10-27, 10-30, 11-04 |
| Radar: consulta SEI, andamentos, linha do tempo, vínculo processo × item do PCA | ? | ALT-2026-10-26/27, 11-24 (vínculo só UAT) |
| Contratos: Termos de Cooperação, comprovante para todos os instrumentos | ? | ALT-2026-10-23 |
| Contratos: importar termos e correção em lote pela tela | ? | ALT-2026-11-27, 11-30 (só UAT) |
| Responsividade essencial (celular) | ? | ALT-2026-10-19 |

## Falas fixas
- Abertura: "O SIGA mudou. Agora ele se chama ATLAS." (aprovada 30/11)
- Fecho: "ATLAS. A gestão da Defensoria em um só lugar." (aprovada 30/11)

## Telas
- Código: ~/atlas (git@gitlab.rr.def.br:defensoria/atlas.git, porta 2211), commit a definir
- Frontend Next.js 16 + React (não Django): a captura precisa de adaptação do telas/ (Next com API respondida por fixtures)
- Dados: SEMPRE fictícios

## Decisões (30/11/2026)
- Login mostrado: SÓ o acesso único (SSO). Primeiro a pessoa confirmou CPF e senha; depois corrigiu: "as logos dos sistemas devem ter o SSO", "tela somente com acesso único". Fala 3 regravada.
- Telas do código da uat (dccc7c3): o Radar + SEI ainda não está em produção, mas vai subir (decisão da pessoa).

## PRÓXIMA VERSÃO (pedido de 30/11/2026, 16:17 — fazer depois do iLoveDPEfe)
- É o **primeiro contato do Doutor** com o ATLAS: vídeo de **apresentação de cada módulo** (não de novidades).
- Módulos no menu: Patrimônio, Contratos, Convênios, Almoxarifado, Solicitações, Transparência, Sírius,
  Radar de Contratações, Contabilidade. Confirmar com a pessoa quais entram e a ordem.
- Mantém: lançar direto como "ATLAS: Sistema Integrado de Gestão Administrativa", login só com acesso único.

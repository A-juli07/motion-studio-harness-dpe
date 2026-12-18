# Briefing — iLoveDPEfe (lançamento + novidades)

- **Pedido de:** Ana Julia (30/11/2026)
- **Sistema:** iLoveDPEfe, ferramentas de PDF da DPE-RR pelo navegador (git@gitlab.rr.def.br:defensoria/ilovedpefe.git, porta 2211; clone em ~/ilovedpefe)
- **Público:** servidores e defensores (grupo interno)
- **Formato:** 1:1 (1080×1080), ~60 s
- **Marca:** marca/dpe-rr + cores do próprio sistema (frontend/src/styles/index.css: #3A8057 / #204931)

## O que entra (confirmado pela pessoa)
| Item | Onde está | Fonte |
|---|---|---|
| Apresentação do sistema (pelo navegador, arquivo não sai da Defensoria) | produção | README |
| Login só com acesso único | produção (confirmado pela pessoa) | |
| Juntar / Comprimir | produção | features/merge-pdf, compress-pdf |
| Anonimizar PDF | produção | features/anonymize-pdf |
| PDF para Word | só uat (vai subir) | features/pdf-to-word |
| Escanear pelo celular (QR) | só uat (vai subir) | features/escanear-pdf |

Fora: painel de uso, PowerPoint para PDF, logout global (uat) — não pedidos.

## Telas
- Código: ~/ilovedpefe, branch uat (03af230, 27/11/2026). Frontend React + Vite; API (BFF) respondida por fixtures.
- Dados: SEMPRE fictícios.

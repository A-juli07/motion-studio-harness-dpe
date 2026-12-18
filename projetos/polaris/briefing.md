# Briefing — Polaris: apresentação do sistema de gestão de pessoas (16:9)

- **Pedido de:** agente principal do lote de vídeos DPE-RR (30/11/2026), com autorização da Ana Julia (ausente; revisa na volta)
- **Sistema:** Polaris — sistema de RH (gestão de pessoas) da DPE-RR. O mesmo app tem os módulos Patrimônio e Administração.
- **Público:** **a equipe de RH (Diretoria de Gestão de Pessoas)**, não o servidor em geral. O Polaris **não tem nenhuma tela
  de autoatendimento**: não existe "meus dados", férias, contracheque ou pedido ao RH. Todas as telas de RH são de cadastro e
  movimentação feitas pela equipe de RH (com permissões por perfil). Por isso o roteiro fala com quem usa: "você" = equipe de RH.
  **Confirmar com a pessoa.**
- **Formato:** 16:9 (1920×1080), ~2 min (253 palavras de narração em 12 falas)
- **Marca:** marca/dpe-rr + marca/polaris (criada agora, cores de src/theme/tokens.ts; **o Polaris não tem logo próprio no código**)

## Código usado (o que vai ao ar)
- Repositório: `~/polaris-frontend` (remoto gitlab.rr.def.br/defensoria/polaris/frontend). O README diz que ainda não há deploy de produção.
- Branches: `main` 88c9c63 (05/11), `homolog` fc6ed70 (12/11), `develop` aaebd61 (30/11, a mais atual).
- **Telas renderizadas de `feat/login-keycloak` 15c65a2 (30/11/2026) = `develop` aaebd61 + 1 commit (login pelo Keycloak).**
  Escolhi a develop por ser a mais atual (é a que vai subir), e a branch do Keycloak porque a regra do lote é mostrar só o acesso
  único. A tela de login decide a forma pela API (`GET /controle-acesso/auth/provedor` → `redirecionamento`): sem senha.
- Backend não foi clonado: o contrato da API está versionado no frontend (`src/lib/api/polaris-schema.d.ts`) e bastou para as fixtures.

## O que está só em desenvolvimento (não está na homolog 12/11) — CONFERIR
| Item no vídeo | Onde está | Fonte |
|---|---|---|
| Login só com o acesso único (botão "Entrar com Keycloak") | só em `feat/login-keycloak` (não mesclada) | 15c65a2 |
| Ficha: dados complementares, endereço, dados sensíveis, documentos pessoais, formação acadêmica, deficiência | só `develop` | 3a6cda5, 3a31ac4, fa0acc8, 27b5576 |
| Cargos: lei de criação e área de formação | só `develop` | a7d1890, b383d9a |
| Unidades: município da unidade | só `develop` | 09e789f |
| Servidores, cadastro de vínculo, provimento/lotação, movimentar lotação, cargos, unidades + organograma, desligamentos, publicações | já na `homolog` | fc6ed70 |

## O que NÃO entra
- "Gerar ficha": o botão existe, mas só mostra "Geração de ficha em desenvolvimento".
- Módulos **Patrimônio** (bens, notas de entrada, movimentações, inventário) e **Administração** (usuários, perfis, auditoria):
  fora do recorte "sistema de RH". Dá um vídeo próprio.
- Busca de funcionalidades do cabeçalho: a lista não abre por script na captura (combobox do Ark); ficou fora.

## Telas
- Frontend real (`next dev`, porta 3020) + API falsa `telas/api.mjs` (porta 8792) com fixtures fictícias (`telas/fixtures.mjs` gera `telas/fixtures/*.json`).
- Todos os dados são fictícios: nomes inventados, CPFs 111.222.333-0X (dígitos inválidos), CPF de exemplo 123.456.789-09 no cadastro,
  documentos com zeros, e-mails @exemplo.def.br, "Universidade Exemplo". Usuária logada fictícia: Clara Menezes.
- Faixa "Sistema em desenvolvimento" desligada (`NEXT_PUBLIC_AMBIENTE=producao`), como ficará em produção.

# Briefing — Solar: melhorias feitas em 2026

- **Pedido de:** lote de vídeos da DPE-RR (30/11/2026). A pessoa estava ausente e autorizou fazer tudo; revisa na volta.
- **Sistema:** SOLAR (solar-backend da DPE-RR, Django), clone em `~/solar/solar-backend`.
- **Público:** defensores e servidores do atendimento ("agora você…").
- **Formato:** 16:9 (1920×1080), ~2 min (11 falas, 249 palavras).
- **Marca:** `marca/dpe-rr` + `marca/solar` (verde #1B694B, destaque #FFCC00). Fecho fixo: "Solar. Do cadastro à petição."
- **Pedido extra (30/11, via coordenador):** pode entrar o que está em **uat** (homologação), marcado; e o vídeo deve
  avisar que o Solar está **sincronizado com a versão mais recente do Solar do Tocantins** (fala 10).

## Qual branch está em produção
**`main`**, tag **`25.010.1-rr8`** (445d61a7b, 17/11/2026).
- A CI de RR (`.gitlab-ci-rr.yml`) só roda em `dev`, `uat` e `main`; o GitFlow (DEC-0008) promove branch a branch
  dev → uat → main. `master`/`homolog` são ambientes antigos (bloqueados como origem de MR).
- As releases de produção são as tags `25.010.1-rrN`: rr1–rr7 (23/09 a 13/11) foram feitas na `master`; a **rr8
  (17/11) foi feita na `main`**, que contém toda a `master` (f21a3d0, 13/11). A `master` não andou depois.
- `uat` (ab5c5f3, 26/11, tags `uat-121…uat-135`) = `main` + sync com o Tocantins + correções/acesso único (homologação).
- Telas do vídeo: renderizadas do **commit 445d61a7b (main / produção)**, tema Roraima 2026. Tudo o que aparece em tela
  está em produção (a fala 10 é a única sobre algo só em homologação, e não usa tela do sistema).

## Sync com o Solar do Tocantins (fala 10) — só em homologação (uat)
- Produção (`main`) está sobre a base **TO 25.010.1** (out/2025).
- Em 17/11/2026 o Valdeir fez o sync em duas etapas (SOL-149/183/184): `Merge tag '25.11.1' do SOLAR do Tocantins`
  (33ca7a2) e **`Merge tag '26.11.2' do SOLAR do Tocantins`** (668be08, 77 conflitos resolvidos; Python 3.13 e Django 5.2).
  Entrou na `uat` em **18/11/2026** (MR !135, 3c0dec4, "Sync com o SOLAR do Tocantins até a 26.11.2"). **Não está na main.**
- A 26.11.2 é de 13/11/2026 e era a última do TO no dia do sync. **Não consegui confirmar se o TO lançou outra depois**
  (o clone não tem o remoto do TO). Conferir antes de publicar a frase "versão mais recente".
- O CHANGELOG da uat tem **406 itens** entre a 25.010.1 e a 26.11.2 (25.12.1 … 26.11.2), de defensorias de vários estados
  (TO, PR, PA, AL, MT, ES, AC, RO, SE, AM, DPDF…), incluindo uma de RR (alteração de agenda pelo frontend, !3434).
  A fala diz "mais de quatrocentas melhorias" — inclui correções; se preferir, "mais de quatrocentas mudanças".
- Login: o sync manteve o de RR (acesso único/Keycloak por chave, `TELA_LOGIN`).

## O que entrou (todas em produção, main/rr8, salvo indicação)
| # | Melhoria | Fonte (commit, data) | Tela |
|---|---|---|---|
| 02 | Calendário de agendamentos com totais do mês, cor por situação do dia, pautas por categoria e atendimentos realizados | 4035c1f 16/11, 5f60f20 16/11, 931f5a0 17/11, 2290be3 17/11 (rr8) | `cal_d` |
| 03 | Pesquisa avançada de requerente/requerido/terceiro na recepção (SOL-210): nome, CPF/CNPJ, mãe, pai, nascimento, RG, telefone, endereço, bairro | c46b1f8 17/11 (rr8) | `rcp_*` |
| 04 | Botões Copiar nome, CPF e telefone no cartão do assistido | 134de71 16/11 (rr8) | `atd_d`, `atd_copiou` |
| 05 | Copiar a mensagem do lembrete via WhatsApp (agendamento e documentos pendentes) no menu do atendimento | b3bc150 16/11 (rr8) | `atd_whats*` |
| 06 | Documentos em HTML com PDF no navegador: comprovante de agendamento (SOL-101), carta convite com nº do atendimento e novo layout (SOL-102), declarações de hipossuficiência e de comparecimento | 9e421fd 29/10 (rr5), 2bd17af/ac0f590/a18a400 10/11 (rr6), carta-convite-layout 13/11 (rr7) | `atd_imprimir`, `doc_carta` |
| 07 | Histórico de atendimento em HTML (identificação, resumo, índice cronológico, histórico integral) | e559ed4 16/11 (rr8) | `doc_hist*` |
| 08 | Formulário de perguntas nos títulos de suporte (defensoria/defensor em lista) | suporte-formulario-perguntas, 445d61a 17/11 (rr8). **Correção "solicitação com perguntas volta a salvar" (aede805, 23/11) só na uat** | `sup_*` |
| 09 | Tema Roraima 2026 no celular (busca, recepção, atendimento, GED, agenda…) e Solar instalável (PWA) | ana-julia-tema-celular e ana-julia-pwa-instalavel, 13/11 (rr7) | `cel_*` |
| 10 | Sync com o Solar do Tocantins 26.11.2 | 668be08 17/11 → uat 3c0dec4 18/11 (**só uat**) | gráfico (sem tela) |

## O que ficou de fora (e por quê)
- **Já mostrado no "Solar de cara nova":** tema visual das telas internas, login novo, tela de perfis/núcleos, componentes
  de formulário (rr7, 13/11).
- **Funções de administração** (não são do atendimento): copia e cola de perfil (2-anajulia-copia-e-cola-de-perfil,
  15/04), possibilitar alterar permissões (14-…, 20/07), lotar servidores em massa (11/07), período nos grupos de
  permissão individuais (rr7), permissões do peticionamento (rr5), tarja de alerta (20-…, 07/08: aviso configurado no
  admin), tela de bloqueio do controle de acesso (07/08), usuários só de API (26/09).
- **Alteração de agenda pelo frontend** (18-…, 07/08, em produção): é da coordenação/quem monta agenda; ficou para não
  passar de 2 min. Boa candidata se a pessoa quiser trocar algum item.
- **Monitor de disponibilidade dos sistemas judiciais** na lista de processos (10/09, em produção): cortado por tempo.
- **Filtro de situação em audiências** (30/07), **celular no perfil do servidor** (30/07), **painel de tarefas mais
  rápido** (22/09): pequenos ou sem tela.
- **WhatsApp ao protocolar petição** (16-…): em produção só entrou um ajuste do texto da mensagem (01092a6, 15/07).
- **Acesso único (SSO):** existe em produção desligado por padrão (`ATIVAR_LOGIN_OPENID`, rr7); na uat virou o padrão
  OIDC (25–26/11). Como o vídeo "de cara nova" já errou nisso, ficou de fora até a pessoa confirmar o que está no ar.
- **Nunca mesclados:** CNPJ alfanumérico (19-…, 01/09), campos de/para em peticionamentos (8-…, 15/07), status dos sistemas
  no menu Ajuda (07/10), tratamento de erros ao buscar processo, swagger. Não estão nem na uat.

## Dúvidas para a pessoa conferir na volta
1. "Versão mais recente do Tocantins": confirmar que a 26.11.2 ainda é a última do TO, e se pode dizer "já em homologação".
2. `ATIVAR_DOCUMENTOS_HTML` está ligado em produção? (sem ele, o menu da impressora mostra os relatórios antigos).
3. O menu do WhatsApp só aparece com `WHATSAPP_URL` configurado e assistido com telefone de WhatsApp: está assim no ar?
4. Suporte: há títulos com perguntas cadastrados em produção? As categorias, títulos e perguntas da tela são
   **exemplos fictícios** (cada instalação cadastra os seus). E o salvar com perguntas só foi corrigido na uat (23/11).
5. `LOGO_MENU` (brasão no topo): usei `marca/dpe-rr/brasao-rr.png`; conferir se é o mesmo do sistema. Cor do cabeçalho
   #1B694B segue pendente de confirmação (docs/aprendizados.md).

## Telas
- Código: `git -C ~/solar/solar-backend archive 445d61a7b templates static` → `src/` (fora do git).
- Render: `telas/django/render.py` com `telas/contexto.py` (tema `roraima2026` como o TemaLoader: `templates/roraima2026`
  antes de `templates/`); JS real + `/static` real; API respondida por `telas/fixtures/*.json` (gerado por `telas/fixtures.py`).
- Dados: **todos fictícios** (Helena Maria Prado, Mariana Costa Ribeiro, Paulo Henrique Ribeiro, Maria Aparecida da Silva,
  Carlos Eduardo Souza; CPFs de exemplo; endereço "Rua Exemplo, 123"). Dia congelado: terça, 24/11/2026, 09:00.

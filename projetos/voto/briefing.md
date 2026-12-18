# Briefing — Voto Eletrônico (sistema de eleição v2)

- **Pedido de:** Ana Julia (30/11/2026), lote de vídeos DPE-RR. A pessoa revisa na volta.
- **Sistema:** Voto Eletrônico, eleições internas da DPE-RR (git@gitlab.rr.def.br:defensoria/voto.git, porta 2211;
  clone em ~/voto). Django 5.2 + HTMX + Alpine.js + Bootstrap 5.3, login pelo LDAP. Substitui o sistema antigo
  (`docs/legado/visao-geral.md`: Django 2.2, criado na DPE-TO, uma eleição por banco, sem LDAP).
- **Público:** os dois, por partes: Parte 1 quem organiza (secretaria e comissão eleitoral); Parte 2 o servidor eleitor.
- **Peças:**
  1. 16:9 (1920×1080), ~2 min: o sistema completo. `falas.txt`, `roteiro.md`, `video.json`.
  2. 9:16 (1080×1920), ~50 s, para WhatsApp: só "como votar pelo celular". `falas_vertical.txt`, `roteiro_vertical.md`,
     `video_vertical.json` (se o motor só lê `falas.txt`, faça um projeto `voto-vertical` com estas falas e as mesmas
     `assets/`).
- **Marca:** `marca/voto/marca.json` (cores do `static/css/app.css`, símbolo `simbolo-voto.svg`, fonte Public Sans) +
  `marca/dpe-rr`. Cores não confirmadas pela pessoa.

## Qual versão é "a que está no ar" (CONFERIR)
| Branch | Commit | Data | O que tem |
|---|---|---|---|
| main | 36861e7 | 06/11/2026 | visual antigo (antes de "novo design do sistema") |
| **uat** | **1f4698b** (tag uat-30-1f4698ba) | 12/11/2026 | visual novo: moldura com lateral verde, login no padrão DPE, cédula nova, adaptação ao celular, logo do Monte Roraima, telão com logo |
| dev | debb039 | 30/11/2026 | uat + "ajustes na apuração" (só backend; nenhuma tela muda) |

**Telas tiradas da uat 1f4698b** (`src/COMMIT`). É a versão que os dois vídeos de referência mostram e a única com o
visual novo; a main está 36 commits atrás. `git merge-base --is-ancestor` confirma que a main está contida na uat; a dev tem as mesmas telas da uat mais o ajuste de apuração.
**Pergunta para a pessoa:** a produção já roda a uat? Se a eleição real for na main, as telas do vídeo estão adiantadas.

## O que entra (conferido no código E na tela)
| Etapa | Fonte |
|---|---|
| Login com usuário e senha da rede (LDAP); atalho "Vai votar? Use o token" e "Validar comprovante" | `templates/registration/login.html`, `config/ldap.py` |
| Lista de eleições com filtros por situação; as que pedem atenção primeiro | `EleicaoListView` (`_ORDEM_FASES`) |
| Só a **secretaria** cria eleição (título, período, forma de apuração, telão) e adiciona membros da comissão | `SecretariaMixin` em `EleicaoCreateView`/`MembroCreateView` |
| Comissão (ou secretaria) cadastra vagas, candidatos (com foto opcional) e eleitores (um a um ou importando) | `_CadastroView`, `ImportarEleitoresView` |
| Painel com as 5 etapas e as pendências da zerésima | `painel.html`, `services.pendencias_zeresima` |
| Zerésima: a partir de 30 min antes; 3 membros reunidos (ou todos, se menos) **ou** assinatura por link (todos os membros, CPF + senha) | `ANTECEDENCIA_ZERESIMA`, `MEMBROS_NA_ZERESIMA`, `services.assinar` |
| Tokens gerados em segundo plano; link por e-mail; WhatsApp manda **só o aviso, sem o link**; andamento ao vivo; lista com os tokens mostrada uma vez, com CSV | `votacao/services.py`, `tokens_*.html`, `whatsapp_aviso.txt` |
| Comparecimento ao vivo (htmx), estatísticas (pico, tempo para votar, dispositivo), telão público sem dado de eleitor | `ComparecimentoView`, `EstatisticasView`, `TelaoView` |
| Apuração com assinatura da comissão; boletim de urna, relatórios (votantes, não votantes) e PDFs | `ApuracaoView`, `RelatorioView` |
| Eleitor: link do e-mail → "Confirme sua identidade" (CPF + senha da rede) → cédula por vaga (candidato ou branco; quem já foi escolhido some da outra vaga) → "Revise seu voto" → comprovante (PDF/imprimir, "só é exibido agora") | `votacao/views.py`, `cedula.html`, `finalizado.html` |
| Validação pública do comprovante (código XXXX-XXXX-XXXX-XXXX) | `votacao:validar` |

## Fora do roteiro (existe, mas não coube ou é detalhe)
- Votar com token digitado (quem recebeu o token em mãos): tela capturada (`m_token`), sem fala.
- Segunda via do comprovante na tela inicial do eleitor logado (`m_inicio`): capturada, sem fala.
- Telão com o resultado depois da apuração (`telao_resultado`): capturado, opcional.
- Editar/excluir cadastros, forma de apuração "por cargo", limite de tentativas no /admin/.

## Dúvidas para a pessoa conferir na volta
1. **Produção = uat?** (ver tabela acima).
2. **E-mail e WhatsApp estão ligados em produção?** São opcionais no `.env` (`TOKEN_ENTREGA_EMAIL`, `WHATSAPP_API_URL`).
   O roteiro diz que o link chega por e-mail e o aviso pelo WhatsApp; os vídeos de referência dizem o mesmo.
3. **O eleitor confirma a identidade no LDAP** (`VOTO_EXIGE_LDAP`, ligado quando há LDAP)? O roteiro assume que sim.
4. A validade do link (24 h no padrão) não entrou na fala, porque depende do `.env`.
5. Cores e logo do Voto não foram passados pela pessoa (tirados do CSS e do `static/img`).

## Vídeos de referência (entregas/WhatsApp Video 2026-11-30 at 14.43.28 e 14.43.33, feitos por outra pessoa)
Assistidos por folha de contato, só para saber o que já foi comunicado (nada copiado):
- **14.43.28 (40 s, 16:9 com um celular):** "Vote pelo celular em 5 passos": 1 abra o e-mail da Comissão (caixa de entrada
  desenhada; "não chegou? procure também no spam"); 2 confirme sua identidade (CPF só números + senha da rede, "a mesma
  dos sistemas da Defensoria"); 3 escolha em cada vaga (quem foi escolhido na 1ª não aparece na 2ª); 4 revise e confirme
  (não pode alterar depois); 5 guarde o comprovante (PDF ou imprimir; não mostra em quem votou). Fecho "Pronto, voto
  registrado", "Dúvidas? Procure a Comissão Eleitoral. Os nomes deste vídeo são fictícios". Eleição "Eleição de Exemplo 2027".
- **14.43.33 (66 s, 16:9):** "O sistema de votação está de cara nova", 8 blocos: novo login, painel de eleições (filtros),
  ciclo da eleição (5 etapas, o que falta antes da zerésima), assinatura por link, tokens e avisos (e-mail + WhatsApp,
  progresso ao vivo, CSV), comparecimento ao vivo (pico, tempo, dispositivo, PDF), telão público, comprovante e boletim.
  Fecho "Cada eleição, do cadastro ao boletim."
- Diferença deste roteiro: fala com quem usa ("você…"), segue a ordem real da eleição em duas partes, e o vertical é
  só o passo a passo do eleitor, em 9:16.

## Telas (como foram feitas)
- Django REAL do commit, rodando local em sqlite (`telas/subir.sh`, porta 8004), sem tocar no código:
  - `telas/django/settings_video.py`: importa `config.settings` e muda só o ambiente: banco próprio, relógio do servidor
    congelado em **qui 10/12/2026 10:12** (time-machine), LDAP "ligado" para o fluxo do eleitor, e-mail e WhatsApp
    ligados (nada é enviado), endereço fictício `https://voto.exemplo.def.br` nos links absolutos.
  - `telas/django/sessao_video.py`: sessão fictícia por parâmetro (`?_v_usuario=`, `?_v_eleitor=`, `?_v_comprovante=`),
    sem senha nem LDAP.
  - `telas/django/django_auth_ldap/`: stub do pacote só no ambiente de captura (o `python-ldap` não compila nesta máquina,
    sem `cc`); nenhuma tela autentica por ele.
  - `telas/django/seed.py`: 4 eleições fictícias (Conselho Superior 2027 com votação aberta; Representante dos Servidores
    2027 com a zerésima em assinatura; Comissão de Ética 2026 apurada; Ouvidoria Cidadã 2027 em preparação), pessoas,
    logins (000000001xx) e e-mails `@exemplo.def.br` inventados. Os votos passam pelo `registrar_voto` real.
- Venv: `projetos/voto/src/.venv` (uv, python 3.12) com as dependências do `pyproject.toml` menos `django-auth-ldap`,
  mais `time-machine`. Recriar: ver comando no relatório / `telas/subir.sh`.
- Captura com `LANGUAGE=pt_BR LANG=pt_BR.UTF-8` (datas dos campos em dd/mm/aaaa).
- Eleitora do vídeo: Dra. Marina Duarte Lopes (fictícia). A cédula é de um cadastro e o comprovante de outro com o mesmo
  nome (000.000.002-73, o CPF digitado na tela de identidade), para a cédula continuar aberta a cada captura.

# Briefing — DPE Play (apresentação dos jogos)

Preparado em 30/11/2026 com a pessoa ausente (ela autorizou e revisa na volta). Itens marcados **conferir** são suposições.

- **Pedido de:** lote de vídeos DPE-RR de 30/11/2026 (Ana Julia)
- **Sistema:** DPE Play, o site com os jogos educativos da DPE-RR (repositório `defensoria/quizdpe`, clone em `~/quizdpe`)
- **Público:** quem visita o totem nos eventos (famílias, crianças) **e** servidores novos (o Balcão da Defensoria
  serve para conhecer como o atendimento inicial funciona). A narração fala com "você".
- **Onde vai passar:** **conferir** (eventos, redes, integração de servidores novos)
- **Formato:** 16:9 (1920×1080), ~2 min (274 palavras, 15 falas)
- **Marca:** `marca/dpe-rr` + `marca/dpe-play` (criada agora: logo, cores do `tokens.css`/`portal.css`; cores **conferir**)

## O que está no ar (fonte: git)
- Branch no ar: **`main` em `9eb638d`** (merge da `uat` `a1f8246`, 30/11/2026 17:59 UTC). `dev` (`ad71642`) e `uat`
  estão contidas na `main` (`git merge-base --is-ancestor`): não há nada em homologação fora da produção.
  **Conferir** se o deploy da `main` de hoje já subiu no servidor.
- Telas: `projetos/dpe-play/src/` = `git archive 9eb638d` (commit em `src/COMMIT`).

## O que o vídeo mostra (tudo conferido no código e na tela)
| Item | Fonte |
|---|---|
| Página inicial com 3 jogos; "Grátis e sem cadastro"; "No totem ou no navegador" | `templates/pages/portal/index.html`, `portal/views.py` (GAMES) |
| Em Busca dos Direitos (totem): Defensora Nicole 3D, menu com 3 jogos | `templates/pages/quiz/index.html`, `static/js/pages/quiz/app.js` |
| Gestos: ponta do dedo pela câmera (MediaPipe), segurar a mão sobre a opção até o anel encher (1,5 s) | `hand-tracker.js`, `dwell.js`, SETUP.md |
| Quiz da Defensoria: verdadeiro/falso e "Onde devo procurar?", 8 perguntas por partida, explicação depois da resposta | `games/quiz.js`, `quiz/seed/conteudo.json` |
| Quem Pode Me Ajudar?: liga situação ao serviço, 6 pares por partida | `games/match.js` |
| Caça aos Direitos: cenário com 8 personagens, cada um faz uma pergunta | `games/hunt.js` |
| Balcão da Defensoria: plantão de 4 dias × 3 casos; Marta apresenta o painel; até 3 perguntas; marcar na ficha do SOLAR; carimbo (clique ou teclas 1–5); pergunta que julga custa confiança; explicação e base legal | `static/js/pages/balcao/app.js`, `balcao/seed/conteudo.json` |
| Termo da Defensoria: pista na ficha, 6 tentativas, "Você sabia?", Desafio do dia e Treino, teclado físico ou na tela | `static/js/pages/termo/app.js`, `termo/seed/palavras.json` |

## O que NÃO entra
- **Área da equipe** (edição de perguntas, casos e palavras, login pelo acesso único): é para quem administra o conteúdo,
  não para o público deste vídeo.
- **Voz da Nicole** (ElevenLabs): só toca se o servidor tiver a chave configurada; o roteiro não promete que ela "fala".
- O endereço do site (URL pública) não aparece: não está no código (`SITE_URL` vem do ambiente). **Conferir** se a pessoa
  quer mostrar o endereço no fecho.

## Falas fixas
- Propostas (não aprovadas): abertura "DPE Play: aprenda brincando como a Defensoria pode ajudar você." /
  fecho "DPE Play. Conhecer seus direitos também é brincadeira."
- Pronúncia: "DPE Play" = "dê-pê-é plêi" (**conferir**). Na TTS escreva `Dê-pê-é Plêi`.

## Telas
- Django real rodando local (uv + SQLite) na porta 8005, com o conteúdo inicial do próprio repositório
  (`quiz/seed`, `balcao/seed`, `termo/seed`): personagens e casos são os fictícios do jogo (ex.: "Joana Souza" no Balcão,
  "Maria" no Quiz). Nome do jogador no Balcão: "Bia" (fictício). Nenhum dado real.
- O totem foi capturado no modo de teste do próprio jogo (`?mouse=1`): o ponteiro faz o papel da mão (a câmera não roda
  no headless). O cursor verde e o anel de permanência são os mesmos do totem; o texto de ajuda do menu sai "Toque no jogo
  que você quer jogar." (com câmera seria "Aponte com o dedo e segure sobre o jogo por 2 segundos.").
- Dia fictício: 30/11/2026 (Desafio do dia do Termo = ACESSO).

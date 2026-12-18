---
name: video-dpe
description: Faz vídeos de motion graphics da Defensoria Pública de Roraima (DPE-RR), do briefing à entrega, com o harness do motion-studio: telas reais dos sistemas renderizadas do código (SOLAR e outros), narração ElevenLabs sincronizada por palavra medida, trilha e efeitos sintetizados em código, render quadro a quadro e revisão por folha de contato. Use quando pedirem um vídeo, reels, apresentação animada ou "vídeo de novidades" de qualquer sistema, campanha ou serviço da DPE-RR, ou para refazer/ajustar um vídeo existente em projetos/.
---

# Vídeo DPE-RR

O prompt é 10%, o harness é 90%. Siga as etapas na ordem. As marcadas com **PARE** esperam a pessoa
responder: não avance por conta própria. Regras de render, visual e som estão no `CLAUDE.md` da raiz.
Antes de começar, leia `docs/aprendizados.md` (o que já deu errado) e o `marca/*/marca.json` da marca do vídeo.

## 1. Briefing  **PARE**
- `node motor/novo.mjs <nome>` cria `projetos/<nome>/` a partir de `modelos/novo-video/`.
- Preencha `briefing.md` com a pessoa: sistema/tema, público, onde vai passar, formato (1:1 é o padrão),
  duração, falas fixas de abertura e fecho.
- **Liste o que você acha que é novidade e peça para a pessoa confirmar item por item.** Foi aqui que os
  vídeos do Solar mais erraram: "acesso único" ainda não tinha saído; "tarefas e prazos juntos" não tinha mudado;
  os componentes de formulário, que foram o que mais mudou, quase ficaram de fora. Olhe o diff/commit do sistema
  para propor, mas quem decide é a pessoa.

## 2. Roteiro  **PARE**
- Escreva `roteiro.md` (fala, tempo aproximado, o que aparece na tela e em qual palavra) e `falas.txt`
  (`<arquivo> | <texto>`, uma fala por cena, nomes `01_abertura`, `02_...`).
- Corrija o português sem mudar o sentido (ex.: "trazidos", não "tragos") e avise o que mudou.
- Mande o roteiro para a pessoa adaptar ANTES de gravar a voz. Mande o roteiro de novo junto de cada entrega.

## 3. Voz
- Conector ElevenLabs (`creative_generate_speech`) de quem está fazendo o vídeo, com a voz e o modelo de
  `marca/dpe-rr/marca.json` (Isabela, `Pxxu743NJcLUqO1QxfD6`, `eleven_v4`): a mesma voz em todos os vídeos da DPE.
  Tags `[confident, warm]` no início e `[pause]` entre as falas. Baixe com `creative_get_generations`.
  Sem conector, gere no site do ElevenLabs com a mesma voz e baixe o mp3.
- Narração inteira: `node motor/cortar_falas.mjs projetos/<nome> narracao.mp3` corta em `audio/linhas/*.wav`.
  Uma fala regravada: `node motor/cortar_falas.mjs projetos/<nome> nova.mp3 08_carta`.
- `node motor/tempo.mjs projetos/<nome>` gera `tempo.json` e `beats.json` pela duração real das falas (cortes
  na batida).
- `uv run --python 3.12 --with faster-whisper motor/palavras.py projetos/<nome>` mede o instante de cada palavra.
  **Nunca estime tempo de palavra.** Rode os dois de novo sempre que uma fala mudar.

## 4. Telas reais (quando o vídeo mostra um sistema)
- Copie o código do commit que está no ar, a partir do SEU clone do sistema:
  `git -C <clone> archive <commit> templates static | tar -x -C projetos/<nome>/src` (o caminho do clone está em
  `marca/<sistema>/marca.json`; pergunte se não souber). Para o "antes", o master em `src_master/`.
- `telas/contexto.py` (PAGINAS, AGORA, BIBLIOTECAS) com **dados fictícios** → `telas/.venv/bin/python telas/django/render.py projetos/<nome>`.
- `node telas/serve.mjs projetos/<nome>` (em segundo plano) serve `/static` real + `fixtures.json`. O que faltar
  aparece em `telas/faltando.log`. `node telas/shot.mjs projetos/<nome> <pagina> [mobile]` mostra os erros de JS.
- Cenas e camadas em `telas/config.mjs` (`node telas/probe.mjs ... "<seletor>"` ajuda a escolher) →
  `node telas/capture.mjs projetos/<nome>` → `node telas/checar.mjs projetos/<nome>` (proporção das camadas).
- Compare a captura com o sistema de verdade (screenshot da pessoa ou homolog). Tem que ser idêntica e sem bugs.
- Cores da marca: as de `marca/<sistema>/marca.json`, não os padrões do CSS do tema.

## 5. Filme
- `python3 motor/dados.py projetos/<nome>` gera `dados.js` (BOX, TEMPO, PAL).
- Adapte `film.html` (padrões abertura / tela / fecho; motor em `motor/seek.js`). Todo destaque, clique e
  entrada dispara em `q(fala, palavra)`. Enquadramento sempre com `fit()` nas caixas reais, nunca zoom à mão.
- Adapte `trilha.mjs` (efeitos nas mesmas palavras) → `node projetos/<nome>/trilha.mjs` gera `out/mix.wav` a −14 LUFS.

## 6. Revisão (loop do CLAUDE.md, antes de mostrar qualquer coisa)
- `node motor/checar/folha.mjs projetos/<nome> batidas` e OLHE as folhas (Read nas imagens).
- `node motor/checar/sincronia.mjs projetos/<nome>`: em cada quadro a tela mostra o que a voz acabou de dizer.
- Notas de 1 a 10: gancho nos 2 primeiros s, leitura no celular, qualidade do movimento, variedade, fidelidade
  à marca e às telas, sincronia com o som. Corrija os 3 piores e repita até tudo ter 8 ou mais.
- Procure os bugs que já aconteceram: camada esticada, cena anterior aparecendo por baixo, cursor solto, tela
  em branco na primeira batida, celular cobrindo a janela, corte no meio de um logo ou texto.
- `node motor/render.mjs projetos/<nome> at 12.6 30` para conferir quadros soltos em resolução cheia.

## 7. Entrega
- `node motor/render.mjs projetos/<nome> final` → `entregas/<nome>.mp4` (H.264 yuv420p CRF 16, AAC 320k).
- Confira o arquivo final: duração, `ffmpeg -i ... -af ebur128 -f null -` (≈ −14 LUFS) e alguns quadros.
- Mande o vídeo + o roteiro das falas. Diga com clareza: **você conferiu os quadros e a loudness, mas não ouviu
  o áudio**; peça para a pessoa checar o equilíbrio voz × música.
- Registre em `docs/aprendizados.md` o que a pessoa corrigiu nesta rodada.

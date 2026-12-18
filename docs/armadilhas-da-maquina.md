# Armadilhas por máquina

O que é preciso ajustar em cada computador. A primeira parte vale para todos; a segunda é da máquina do Valdeir
(Arch no WSL, sem sudo), onde o harness foi feito.

## Em qualquer máquina
- O render precisa das **fontes Segoe UI e Georgia** instaladas. No Windows já vêm. No Linux, copie de um Windows
  para `~/.local/share/fonts/` e rode `fc-cache -f`. No Mac, Segoe UI não existe: o vídeo vai sair com outra fonte.
- Se o Chromium não abrir, `npx playwright install chromium-headless-shell` (e, no Linux, `npx playwright install-deps`
  com sudo). Caminho próprio: `MOTOR_CHROMIUM=...`; libs fora do lugar: `MOTOR_LIBS=...`.
- O código dos sistemas (Solar etc.) não vem no repositório: cada um usa o seu clone (ver `marca/<sistema>/marca.json`).
- A voz é gerada pela conta ElevenLabs de quem faz o vídeo, sempre com a voz de `marca/dpe-rr/marca.json`.

## Na máquina do Valdeir

- **Chromium headless** precisa de `LD_LIBRARY_PATH=/home/linuxbrew/.linuxbrew/lib` (libs vêm do brew).
  `motor/navegador.mjs` acha sozinho quando a pasta existe.
  Se faltar o navegador: `npx playwright install chromium-headless-shell`.
- **Fontes do Windows** (Segoe UI, Georgia, Arial) linkadas em `~/.local/share/fonts/windows`: é o que faz as telas
  ficarem como as que o pessoal da DPE vê. Sem elas o Chromium troca a fonte e muda o layout.
- **ffmpeg sem `drawtext`:** não dá para escrever texto com ffmpeg (folhas de contato saem sem legenda; a ordem
  dos quadros é impressa no terminal).
- **faster-whisper** roda com `uv run --python 3.12 --with faster-whisper` (modelo `small`, CPU int8; já em
  `~/.cache/huggingface`).
- **Django para renderizar templates:** `telas/.venv` (python 3.15 do brew + `telas/requirements.txt`). Recriar:
  `/home/linuxbrew/.linuxbrew/opt/python@3.15/bin/python3 -m venv telas/.venv && telas/.venv/bin/pip install -r telas/requirements.txt`.
- **Navegador da pessoa** bloqueia exportar o HTML de página logada (homolog): por isso renderizamos do código.
- **Código do Solar:** `~/dpe/solar-ia-docs/solar-backend` (a pessoa às vezes escreve "solar-ai-docs").
  O `static/django_js_reverse/` (gerado pelo Django) e o `brasao-rr.png` faltaram no `src_master/`: se faltarem, copie
  de `projetos/solar-de-cara-nova/src/static/` (pasta local, fora do git).
- Render completo de 88 s em 1080×1080: cerca de 1 min 20 s com 6 workers.

## Na máquina da Ana Julia (WSL, sem sudo)
- **Chromium headless** precisa de `MOTOR_LIBS=$HOME/.local/lib/chromium-libs` (falta `libnspr4.so` no sistema).
- **Ubuntu 26.04 recriado (30/11/2026):** não tinha node, ffmpeg nem uv. Instalados em `~/.local` sem sudo:
  node 22 (tarball do nodejs.org em `~/.local/opt`), ffmpeg estático (johnvansickle.com, tem `drawtext`), uv (astral.sh);
  links em `~/.local/bin` (rode com `export PATH=~/.local/bin:$PATH`). O Playwright não reconhece o 26.04:
  `PLAYWRIGHT_HOST_PLATFORM_OVERRIDE=ubuntu24.04-x64 npx playwright install chromium-headless-shell` e, para abrir,
  `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1`. As libs (`libnss3`, `libnspr4`, `libasound2t64`) saem de
  `apt-get download` + `dpkg-deb -x` copiadas para `~/.local/lib/chromium-libs`.
- **Fontes:** Segoe UI, Georgia e Arial copiadas de `C:\Windows\Fonts` para `~/.local/share/fonts/windows`, e
  `~/.config/fontconfig/fonts.conf` aponta `system-ui` e `sans-serif` para a Segoe UI (é o que o Windows mostra
  quando o CSS pede `system-ui`, caso do ATLAS).
- **GitLab da DPE por SSH:** a porta é **2211** (a 22 é o SSH do servidor e recusa a chave). `~/.ssh/config` tem o host
  `gitlab.rr.def.br` com `Port 2211` e a chave `~/.ssh/id_ed25519_gitlab`.
- **Não use `pkill -f`/`pgrep -f` com o nome do script na mesma linha de comando:** o padrão casa o próprio shell e
  ele se mata (exit 144). Ache o processo pela porta: `ss -ltnp | grep 3010`.
- **Render longo fora da sessão:** quando a sessão do Claude Code no VS Code reinicia, ela mata os processos em segundo
  plano (o WSL continua no ar). Rode o render final destacado:
  `WORKERS=2 setsid nohup sh -c "node motor/render.mjs projetos/<nome> final" > projetos/<nome>/out/render_final.log 2>&1 &`
  `WORKERS=2` porque o WSL tem 7 GB e cada worker é um Chromium em resolução cheia.
- **Para rodar no Windows:** os scripts foram ajustados para rodar também no Windows (caminhos com `fileURLToPath`,

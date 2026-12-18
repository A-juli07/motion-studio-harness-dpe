# motion-studio — vídeos da DPE-RR

Harness para fazer vídeos de motion graphics da Defensoria Pública de Roraima com o Claude Code: telas reais
dos sistemas renderizadas do código, narração sincronizada por palavra medida, trilha sintetizada, render
quadro a quadro e revisão por folha de contato.

## Para quem chega na equipe
1. **Instale:** Node 20+, ffmpeg, Python 3.12+, [uv](https://docs.astral.sh/uv/), git e o Claude Code.
2. **Na pasta do repositório:**
   ```bash
   npm install
   npx playwright install chromium-headless-shell
   python3 -m venv telas/.venv && telas/.venv/bin/pip install -r telas/requirements.txt
   ```
3. **Fontes Segoe UI e Georgia** instaladas (vêm no Windows). Sem elas as telas e os títulos saem com outra fonte.
4. **Conectores do Claude:** ElevenLabs (voz da narração). Figma só se for usar as skills de Figma.
5. **Código dos sistemas:** tenha o seu clone do sistema que o vídeo mostra (ex.: `solar-backend`).
6. **Teste:** abra o Claude Code nesta pasta e peça "rode o teste-harness". Ou, à mão:
   ```bash
   python3 motor/dados.py projetos/teste-harness && node projetos/teste-harness/trilha.mjs && node motor/render.mjs projetos/teste-harness final
   ```
   O teste usa áudio e telas que não vão no git. Se não tiver, peça os arquivos ao Valdeir ou faça um vídeo novo.

Problemas por máquina: `docs/armadilhas-da-maquina.md`.

## Como fazer um vídeo
Abra o Claude Code nesta pasta e peça o vídeo, ou use `/video-dpe`. O fluxo está em
`.claude/skills/video-dpe/SKILL.md`: briefing → confirmar o que é novidade → roteiro → voz → telas → filme →
revisão → entrega. As etapas de novidade e roteiro sempre param para alguém da equipe aprovar.

- Regras de visual, som e render: `CLAUDE.md`.
- O que já deu errado e não pode repetir: `docs/aprendizados.md` (acrescente o que aprender em cada vídeo).
- Skills de motion design e design que vêm junto: `docs/skills.md`.
- Exemplo: `projetos/teste-harness/` (o vídeo completo do Solar não vai no repositório; peça ao Valdeir se precisar).

## O que não vai no git
Código copiado dos sistemas (`src/`), telas renderizadas, capturas, áudio, vídeo e `out/`. Tudo se refaz com os
scripts; para passar um projeto pronto a alguém, compartilhe `projetos/<nome>/audio/` e `assets/` por fora.
**Nunca** coloque dados reais de assistidos nas telas, nem da homologação.

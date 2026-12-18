# Motion studio rules

## Render contract
- Every film is a pure function of time: `window.seek(t)` paints frame t.
- No CSS transitions, no setTimeout, no requestAnimationFrame in render mode,
  no state carried between frames. Seeded noise only (mulberry32), never Math.random.
- Render with `node motor/render.mjs <projeto>`, encode H.264 yuv420p, CRF 16.

## Look
- Banned defaults: centered title on gradient, everything fading in,
  corner labels and frame borders, glow on UI chrome, generic particle bursts.
- One display face, one UI face. One accent color unless the brief says otherwise.
- Every 2 to 4 seconds something new must happen on screen.

## Sound
- Score and SFX are synthesized in code unless a track is supplied.
- Place hits on the measured beat grid (beats.json). Loudness -14 LUFS.

## Loop before you show me anything
1. Render one frame per beat as a contact sheet and LOOK at it.
2. Score it 1-10 on: hook in first 2s, readability at phone size,
   motion quality, variety, brand accuracy, sound sync.
3. Fix the 3 worst problems. Repeat until every score is 8+.
4. Only then do the full render.

---

# Vídeos da DPE-RR

Este repositório é o harness de vídeos da Defensoria Pública de Roraima. Para fazer um vídeo, use a skill
`/video-dpe` (`.claude/skills/video-dpe/SKILL.md`): ela tem o fluxo completo, com as etapas que esperam a pessoa.

## Regras que vieram das correções
- **Confirme o que é novidade de verdade antes de roteirizar.** Proponha a partir do código, a pessoa decide.
- **Mande o roteiro das falas** antes de gravar a voz e junto de cada entrega.
- **Telas idênticas ao sistema:** renderizadas do código real (`telas/`), nunca redesenhadas à mão.
  Cores de `marca/<sistema>/marca.json`.
- **Dados sempre fictícios.** Nenhum nome, CPF ou número real, nem da homologação.
- **Sincronia medida, nunca estimada:** `motor/palavras.py`; todo destaque em `q(fala, palavra)`.
- **Enquadramento calculado** (`fit()` nas caixas reais), nunca zoom fixo à mão.
- Formato padrão **1:1 (1080×1080)**.
- Na entrega, diga que conferiu quadros e loudness mas **não ouviu o áudio**.

## Mapa
- `motor/`: render, `seek.js` (sincronia, câmera, destaques), som (`som/`), tempos, palavras, checagens (`checar/`).
- `telas/`: render de templates Django, servidor com fixtures, captura em camadas, checagem de proporção.
- `marca/`: DPE-RR e sistemas (cores, voz, logos, falas fixas).
- `modelos/novo-video/`: ponto de partida (`node motor/novo.mjs <nome>`).
- `projetos/<nome>/`: um vídeo por pasta. `teste-harness` é o teste de fumaça (o vídeo completo do Solar fica só na máquina do Valdeir, fora do git).
- `.claude/skills/`: `video-dpe` + 53 skills de motion design e design copiadas (índice e origem em `docs/skills.md`).
- `docs/`: aprendizados, armadilhas desta máquina e índice das skills. `entregas/` e `arquivo/` ficam fora do git.

## Não versionar
Código copiado dos sistemas (`src/`, `src_master/`), telas renderizadas e capturas, mídia (`*.mp4`, `*.wav`),
`out/`. Tudo isso se refaz com os scripts. Ver `.gitignore`.

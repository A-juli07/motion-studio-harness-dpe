# Skills de motion design e design neste repositório

Cópias (22/11/2026) das skills instaladas no Claude desta máquina que tratam de motion design e design,
para o repositório levar junto o que usa. Ficam em `.claude/skills/<nome>/` (o Claude só procura um nível abaixo,
por isso não há subpastas por categoria). A skill da casa é a `video-dpe`; as outras são referência e ferramentas.

**Atenção:** são cópias. Se a original for atualizada (plugin ou claude.ai), copie de novo a partir da origem abaixo.
Como as originais continuam instaladas, algumas aparecem duas vezes na lista de skills do Claude.

**Quando usar com o harness:** o motor deste repositório é HTML + `seek(t)` + Playwright + ffmpeg (o mesmo contrato
do HyperFrames). As skills de HyperFrames, GSAP e motion-design servem de repertório de movimento; Remotion é outra
stack (React), útil só se um vídeo pedir isso. Nada delas substitui as regras do `CLAUDE.md`.

## Motion: HyperFrames (HTML → vídeo)

| Skill | Origem | Para quê |
|---|---|---|
| `hyperframes` | ~/.agents/skills | Read first to make, edit, animate or render any video with HyperFrames (HTML rendered to video), including launch films, explainers, music videos, cha… |
| `hyperframes-cli` | ~/.agents/skills | The HyperFrames CLI by job - scaffold, check, look at frames, edit the timeline, preview, render locally or in the cloud, publish, project history - p… |
| `hyperframes-registry` | ~/.agents/skills | About 450 ready-made HyperFrames blocks and components installed as editable source - transitions, overlays, titles, kinetic type, captions, charts, m… |
| `media-use` | ~/.agents/skills | Get or make any media for a HyperFrames video - music, sound effects, images, icons, logos, voiceover, avatar and generated video, transcripts, cutout… |
| `reverse-any-video` | ~/.agents/skills | Rebuild any video file as an editable HyperFrames project - motion graphics, talking heads, live action or AI-generated footage. Measure and watch it,… |
| `remotion-to-hyperframes` | ~/.agents/skills | Bring existing video code or footage into HyperFrames and verify it frame by frame against the original - Remotion first, also Motion Canvas, Lottie, … |
| `style-sampling` | ~/.agents/skills | Make a new episode in a proven video style - Collage Explainer, Finance Explainer, Animated Science Explainer, 3D Brand Explainer, 3D True Crime - on … |
| `slideshow` | ~/.agents/skills | Build a HyperFrames slideshow to present live - slides, fragment reveals, branching hotspots and presenter mode with speaker notes, served by `hyperfr… |
| `figma` | ~/.agents/skills | Bring Figma into a HyperFrames video - rendered assets, brand tokens, components, storyboard frames as reconstructed motion (frames read as states, no… |

## Motion: Remotion (React → vídeo)

| Skill | Origem | Para quê |
|---|---|---|
| `remotion-best-practices` | ~/.agents/skills | Router for all Remotion skills |
| `remotion-create` | ~/.agents/skills | Create a new Remotion video |
| `remotion-markup` | ~/.agents/skills | Content, animation and effects best practices |
| `remotion-render` | ~/.agents/skills | Export a Remotion video |
| `remotion-studio` | ~/.agents/skills | Preview a Remotion video |
| `remotion-captions` | ~/.agents/skills | Transcribing, displaying and animating captions |
| `remotion-multimedia` | ~/.agents/skills | Interacting with Mediabunny |
| `remotion-maps` | ~/.agents/skills | Remotion Map animation knowledge |
| `remotion-interactivity` | ~/.agents/skills | Structure Remotion markup for interactivity |
| `remotion-docs` | ~/.agents/skills | Search Remotion documentation |
| `remotion-saas` | ~/.agents/skills | Build an app with Remotion |
| `remotion-license` | ~/.agents/skills | Find Remotion license information, FAQs, terms, and where to buy a license. |
| `remotion-upgrade` | ~/.agents/skills | Upgrade Remotion, and related packages |

## Motion: princípios e GSAP

| Skill | Origem | Para quê |
|---|---|---|
| `motion-design` | ~/.claude/skills/synced (claude.ai) | Applies motion design principles to create emotionally-driven, technically sound animations and transitions. Provides timing, easing, choreography, an… |
| `gsap-core` | ~/.claude/skills/synced (claude.ai) | Official GSAP skill for the core API — gsap.to(), from(), fromTo(), easing, duration, stagger, defaults, gsap.matchMedia() (responsive, prefers-reduce… |
| `gsap-timeline` | ~/.claude/skills/synced (claude.ai) | Official GSAP skill for timelines — gsap.timeline(), position parameter, nesting, playback. Use when sequencing animations, choreographing keyframes, … |
| `gsap-utils` | ~/.claude/skills/synced (claude.ai) | Official GSAP skill for gsap.utils — clamp, mapRange, normalize, interpolate, random, snap, toArray, wrap, pipe. Use when the user asks about gsap.uti… |
| `gsap-plugins` | ~/.claude/skills/synced (claude.ai) | Official GSAP skill for GSAP plugins — registration, ScrollToPlugin, ScrollSmoother, Flip, Draggable, Inertia, Observer, SplitText, ScrambleText, SVG … |
| `gsap-scrolltrigger` | ~/.claude/skills/synced (claude.ai) | Official GSAP skill for ScrollTrigger — scroll-linked animations, pinning, scrub, triggers. Use when building or recommending scroll-based animation, … |
| `gsap-performance` | ~/.claude/skills/synced (claude.ai) | Official GSAP skill for performance — prefer transforms, avoid layout thrashing, will-change, batching. Use when optimizing GSAP animations, reducing … |
| `gsap-react` | ~/.claude/skills/synced (claude.ai) | Official GSAP skill for React — useGSAP hook, refs, gsap.context(), cleanup. Use when the user wants animation in React or Next.js, or asks about GSAP… |
| `gsap-frameworks` | ~/.claude/skills/synced (claude.ai) | Official GSAP skill for Vue, Svelte, and other non-React frameworks — lifecycle, scoping selectors, cleanup on unmount. Use when the user wants animat… |

## Motion: animação desenhada, arte generativa, GIF, carrossel vivo

| Skill | Origem | Para quê |
|---|---|---|
| `claude-animation` | plugin claude-animation 1.0.0 | Make short hand-drawn 2D animations entirely in JavaScript — storybook / textured-editorial illustration (paper grain, hatching, blue construction gui… |
| `algorithmic-art` | ~/.claude/skills/synced (claude.ai) | Creating algorithmic art using p5.js with seeded randomness and interactive parameter exploration. Use this when users request creating art using code… |
| `slack-gif-creator` | ~/.claude/skills/synced (claude.ai) | Knowledge and utilities for creating animated GIFs optimized for Slack. Provides constraints, validation tools, and animation concepts. Use when users… |
| `criador-de-carrosseis-simples` | ~/.claude/skills | Cria CARROSSÉIS do Instagram de nível de diretor de arte, do tema à entrega: estratégia (arquétipo pelo resultado que se quer: save, share, comentário… |

## Design: visual e temas

| Skill | Origem | Para quê |
|---|---|---|
| `canvas-design` | ~/.claude/skills/synced (claude.ai) | Create beautiful visual art in .png and .pdf documents using design philosophy. You should use this skill when the user asks to create a poster, piece… |
| `theme-factory` | ~/.claude/skills/synced (claude.ai) | Toolkit for styling artifacts with a theme. These artifacts can be slides, docs, reportings, HTML landing pages, etc. There are 10 pre-set themes with… |

## Design: crítica, sistema, acessibilidade, UX

| Skill | Origem | Para quê |
|---|---|---|
| `design-critique` | plugin design 1.2.0 (Anthropic) | Get structured design feedback on usability, hierarchy, and consistency. Trigger with "review this design", "critique this mockup", "what do you think… |
| `design-system` | plugin design 1.2.0 (Anthropic) | Audit, document, or extend your design system. Use when checking for naming inconsistencies or hardcoded values across components, writing documentati… |
| `accessibility-review` | plugin design 1.2.0 (Anthropic) | Run a WCAG 2.1 AA accessibility audit on a design or page. Trigger with "audit accessibility", "check a11y", "is this accessible?", or when reviewing … |
| `ux-copy` | plugin design 1.2.0 (Anthropic) | Write or review UX copy — microcopy, error messages, empty states, CTAs. Trigger with "write copy for", "what should this button say?", "review this e… |
| `design-handoff` | plugin design 1.2.0 (Anthropic) | Generate developer handoff specs from a design. Use when a design is ready for engineering and needs a spec sheet covering layout, design tokens, comp… |
| `user-research` | plugin design 1.2.0 (Anthropic) | Plan, conduct, and synthesize user research. Trigger with "user research plan", "interview guide", "usability test", "survey design", "research questi… |
| `research-synthesis` | plugin design 1.2.0 (Anthropic) | Synthesize user research into themes, insights, and recommendations. Use when you have interview transcripts, survey results, usability test notes, su… |

## Design: Figma (precisa do conector Figma)

| Skill | Origem | Para quê |
|---|---|---|
| `figma-use` | plugin figma | **MANDATORY prerequisite** — you MUST invoke this skill BEFORE every `use_figma` tool call. NEVER call `use_figma` directly without loading this skill… |
| `figma-use-motion` | plugin figma | Motion / animation context for the `use_figma` MCP tool — animating Figma nodes via manual keyframes, animation styles, easing, and timeline duration.… |
| `figma-implement-motion` | plugin figma | Translates Figma motion and animations into production-ready application code. Use when implementing animation/motion from a Figma design — user menti… |
| `figma-design-to-code` | plugin figma | **MANDATORY prerequisite** — you MUST invoke this skill BEFORE calling the `get_design_context` Figma MCP tool. You MUST trigger this skill whenever t… |
| `figma-generate-design` | plugin figma | Use this skill alongside figma-use when the task involves translating an application page, view, or multi-section layout into Figma. Triggers: 'write … |
| `figma-generate-library` | plugin figma | Build or update a professional-grade design system in Figma from a codebase. Use when the user wants to create variables/tokens, build component libra… |
| `figma-create-new-file` | plugin figma | Always use this skill when the user wants to create a new Figma Design, FigJam, or Slides file. You MUST invoke this skill BEFORE every `create_new_fi… |
| `figma-code-workflows` | plugin figma | Import or upload local HTML or project files into Figma, choose editable Design frames, runnable Code Layers or standalone Code (also known as Make), … |
| `figma-shaders` | plugin figma | **MANDATORY prerequisite** — load this skill before calling `create_shader` or `update_shader`. Use when the user asks to create, author, change, fix,… |

## Licenças (repositório compartilhado)
- **Remotion** exige licença de empresa para organizações com mais de 3 pessoas (ver `remotion-license`). Antes de a
  equipe usar Remotion num vídeo da DPE, confirme a licença. O motor do repositório não usa Remotion.
- Só 4 das skills copiadas trazem arquivo de licença (`LICENSE.txt`). As de plugins (design, figma) e do claude.ai
  vieram da conta do Valdeir: servem para uso interno da equipe, não para publicar o repositório.

## Ficaram de fora

- `brand-guidelines`: aplica a marca da Anthropic, não da DPE.
- Figma sem relação com motion/design de tela: `figma-swiftui`, `figma-code-connect`, `figma-use-figjam`, `figma-generate-diagram`, `figma-spec`, `figma-use-slides`, `figma-generative-plugins` e as `skills-figquery`.
- `kimi-design-usage`: sincroniza projetos do Kimi Design (não usamos).
- `web-artifacts-builder`, `pptx`, `docx`, `pdf`, `xlsx` e as de jurídico, finanças, produto, engenharia, marketing.
- `~/testes/teste-video-studio/OpenMontage/` tem skills de animação (threejs, svg, canvas), mas são de um projeto de teste, não instaladas no Claude.

Para trazer outra: `cp -rL <origem>/<nome> .claude/skills/` e acrescente aqui.

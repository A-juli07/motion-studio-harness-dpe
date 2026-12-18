# Cenas por fala — DPE Play (16:9)

Capturas em `projetos/dpe-play/assets/<cena>/{full.png,boxes.json}`. Desktop todas 1440×900 (@2x); celular 390×844 (@3x).
"Palavra" = palavra da fala em que a captura entra (ou o destaque acende). "Ring" = id da caixa em `boxes.json`.
Todas as caixas foram achadas (nenhum erro no capture). Refazer: `sh projetos/dpe-play/telas/subir.sh` e
`node telas/capture.mjs projetos/dpe-play [cena…]`.

| Fala | Cena | Entra na palavra | Ring (na palavra) |
|---|---|---|---|
| 01_abertura | (logo `marca/dpe-play/logo-dpe-play.png`) | "Play" | — |
| 01_abertura | portal_topo | "brincando" | `lead` ("ajudar") |
| 02_portal | portal_jogos | "página" | `j1`,`j2`,`j3` em sequência ("três"); `tags1`/`tags2`/`tags3` opcionais |
| 02_portal | portal_topo | "grátis" | `fatos` ("grátis"), `totem_nav` ("totem") |
| 02_portal | portal_jogos_m (celular, ao lado) | "navegador" | `j1` |
| 03_nicole | totem_menu | "totem" | `nicole` ("Nicole") |
| 03_nicole | totem_quiz_fim | "comemora" | `placar_fim` ("acerto"), `bolha` ("explica") |
| 04_gestos | totem_menu | "aponte" | `quiz` ("segure") — já tem o cursor e o anel enchendo |
| 04_gestos | totem_quiz_mira | "círculo" | `resp_b` ("círculo") |
| 05_quiz | totem_quiz_mira | "Quiz" | `bolha` ("procurar"), `respostas` |
| 05_quiz | totem_quiz_ok | "Acertou" | `resp_b` ("Acertou"), `bolha` ("explica") |
| 06_ligar | totem_match_mira | "Quem" | `remedio` ("Remédio"), `saude` ("Saúde") |
| 06_ligar | totem_match_pares | "Pública" | `situacoes` |
| 07_caca | totem_hunt | "Caça" | `cenario` ("cenário"), `mae` ("pessoas") |
| 07_caca | totem_hunt_q | "ajuda" | `bolha` |
| 07_caca | totem_hunt_ok | "dúvida" | `continuar` |
| 08_balcao | balcao_titulo | "Balcão" | `titulo` ("Balcão"), `form` ("você") |
| 08_balcao | balcao_painel | "plantão" | `hero` ("quatro"), `fila` ("servidor") |
| 09_marta | balcao_marta | "Marta" | `marta` |
| 09_marta | balcao_painel | "missões" | `missoes` ("missões"), `fila` ("fila") |
| 10_ouvir | balcao_fala | "escuta" | `balao` ("escuta"), `pessoa` |
| 10_ouvir | balcao_pergunta | "perguntas" | `perguntas` ("perguntas"), `nova` ("ficha" — a linha que a resposta revelou) |
| 10_ouvir | balcao_ficha | "SOLAR" | `triagem` ("decide") |
| 11_cuidado | balcao_ruim | "cuidado" | `aviso` ("julga"), `indicadores` ("confiança": 60 → 56) |
| 12_carimbo | balcao_ficha | "carimbe" | `carimbos` ("carimbe"), `conciliar` ("teclas") |
| 12_carimbo | balcao_carimbo | "acertou" | `carimbo` ("acertou" — o carimbo "Conciliar" na ficha), `balao` |
| 12_carimbo | balcao_resultado | "explica" | `resultado` ("explica") |
| 13_termo | termo_pista | "Termo" | `ficha` / `pista` ("pista") |
| 13_termo | termo_jogo | "tentativas" | `grade` ("tentativas"), `teclado` ("teclado") |
| 13_termo | termo_m (celular, ao lado) | "celular" | `teclado` |
| 14_saiba | termo_fim | "Acertou" | `palavra` ("Acertou"), `saiba` ("sabia") |
| 14_saiba | termo_pista | "desafio" | `modos` ("desafio": botão "Desafio do dia") |
| 15_fecho | (fecho com logo DPE Play + brasão `marca/dpe-rr`) | "Play" | — |

## Capturas extras (não usadas no roteiro, disponíveis)
- `termo_ajuda`: diálogo "Como jogar" (legenda das cores: lugar certo / outro lugar / não está).
- `balcao_manual`: "Manual do novato" (quando usar cada carimbo) — boa para 12_carimbo se quiser mais conteúdo para o servidor.
- `portal_m`: topo da página inicial no celular. `balcao_fala_m`: o Balcão no celular.

## Notas de montagem
- Totem: fundo cinza-claro com a Nicole 3D à esquerda; o cursor verde é a "mão" (modo `?mouse=1`). Em `totem_menu`
  o anel do card Quiz está a ~40%; em `totem_quiz_mira` a resposta B está a ~35%.
- `balcao_carimbo` está rolada para o topo (mostra o carimbo na ficha e a Joana feliz); `balcao_resultado` está rolada
  até o "Boa decisão." — as duas são 1440×900, mas mostram partes diferentes da mesma página.
- Termo: o desafio de 30/11/2026 é ACESSO; partida PRAZOS → ACORDO → ACESSO (3 de 6).

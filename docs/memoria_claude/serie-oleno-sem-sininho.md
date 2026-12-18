---
name: serie-oleno-sem-sininho
description: "Série do Dr. Oleno: idas e vindas do som em 15/12/2026 (sininho, música); não tirar nem trocar som sem amostra aprovada"
metadata:
  type: feedback
---

Em 15/12/2026 a Ana Julia pediu a prévia do ep. 5 "tirando aquele terrorzinho". Quem me repassa as mensagens dela explicou primeiro como "o barulho tipo de sininho, o blim blim" e, mais tarde no mesmo dia, ao saber que a música de fundo era um pad grave sintetizado, disse "eu acho que era isso que ela tava falando de terrorzinho". Até aqui é suposição de quem repassa; a Ana Julia ainda não confirmou qual dos dois sons era.

**Why:** a trilha original (pad grave escuro, bumbo grave tipo batida de coração, chiado que sobe, impacto grave e sinos) dava clima de suspense num vídeo de prestação de contas.

**How to apply:** na série de prestação de contas, `bell` e `tick` ficam mudos (padrão de `projetos/oleno-serie/trilha_base.mjs`) e o filme inteiro usa a música `institucional` (`OLENO_ESTILO=institucional`: piano, cordas e pulso discreto, acordes maiores, sem percussão). A segunda troca, `alegre` (com chocalho e palma), também foi recusada: "eu queria algo mais institucional". A primeira troca, `claro` (dedilhado lento com um acorde menor, sem ritmo), foi recusada no mesmo dia: "agora essa música parece triste". Ou seja: nem suspense, nem melancolia, nem animação de propaganda; tom sóbrio e positivo. Em vídeo novo, perguntar o tom da música no briefing e pedir uma faixa de referência antes de sintetizar. Os episódios avulsos em `entregas/` ainda estão com a música antiga (`tapete`) até confirmarem. Não consigo ouvir o áudio: mandar amostras lado a lado (`entregas/amostras_som/`) e deixar escolherem. Interpretação minha: tirei também os `tick` por soarem parecidos com o sino. Relacionado: [[serie-oleno-filme-continuo]].

**Atualização do mesmo dia (15/12/2026):** depois de ouvir as três músicas novas, quem conduz o projeto pediu "faça o mesmo vídeo como era antes com o sininho". O filme principal em `entregas/` voltou ao som original (`OLENO_ESTILO=tapete OLENO_SINOS=1`), contínuo e sem logo no meio; a versão institucional ficou guardada ao lado com nome próprio. Não ficou dito se o sininho volta de vez nem o que a Ana Julia chamou de "terrorzinho". Conclusão minha: neste projeto, não trocar nem tirar som por interpretação; mandar amostra curta, esperar a escolha e guardar a versão anterior.

**Sexta rodada (15/12/2026, já com a versão 2 de 18:50 pronta com o som original):** quem conduz o projeto pediu "vamos retirar os sinos e colocar um fundo musical mais animado". Feito em arquivo à parte (`oleno_v2_serie_completa_16x9_musica_animada.mp4`, estilo `alegre`, sem sininho); a v2 com sininho ficou intacta. Ainda não disseram se aprovaram. Ou seja, a última direção conhecida é: sem sininho e música animada (não mais "sóbria").

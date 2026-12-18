---
name: serie-oleno-filme-continuo
description: "Série do Dr. Oleno: o filme inteiro tem de ser contínuo, sem logo nem vinheta entre os episódios"
metadata:
  type: feedback
---

Em 15/12/2026, ao ver o filme inteiro da prestação de contas montado com os sete episódios colados, a pessoa que conduz o projeto mandou a captura do cartão de logo que fechava um episódio e pediu: "vamos deixar os vídeos sem esse corte aqui no meio [...] eu quero algo junto, sem parecer que foi só emendado".

**Why:** a fala diz "começando pelo primeiro ano" e em seguida entra um cartão de logo, como se o vídeo tivesse acabado; fica com cara de vários vídeos colados.

**How to apply:** o filme inteiro sai de `node projetos/oleno-serie/filme.mjs` (não de `montar_filme.sh`): logo só na abertura e no encerramento, a primeira cena de cada parte abre em círculo sobre a última da anterior e a música não recomeça. Olhar as folhas de `filme.mjs quadros` antes do render. Os episódios avulsos continuam fechando com o logo. Relacionado: [[serie-oleno-sem-sininho]].

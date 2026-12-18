# Aprendizados dos vídeos da DPE-RR

Registro do que a pessoa corrigiu e do que deu errado. Leia antes de começar um vídeo; acrescente no fim de cada um.

## Vídeos feitos
| Data | Vídeo | Formato | Observação |
|---|---|---|---|
| 12/11/2026 | `solar_novo_frontend.mp4` | 16:9, 56 s | Telas redesenhadas à mão (arquivo/solar-v1). Mostrava "acesso único", que ainda não existia |
| 13/11/2026 | `solar_novidades_frontend.mp4` | 16:9, 76 s | Primeira vez com telas renderizadas do código real |
| 13/11/2026 | `solar_de_cara_nova.mp4` | 16:9 | Abertura nova, "documentos que devem ser trazidos", correção de telas esticadas |
| 13/11/2026 | `solar_de_cara_nova_1x1.mp4` | 1:1, 88 s | A versão que valeu. Fora do git (máquina do Valdeir) |
| 30/11/2026 | `albatross_16x9.mp4` | 16:9, 1:47 | Albatross em duas partes (quem organiza / servidor); telas da uat 9e90b8f |
| 30/11/2026 | `atlas_apresentacao_16x9.mp4` | 16:9, 1:43 (sem Patrimônio e Contabilidade) | ATLAS para o Doutor: os 9 módulos na ordem do menu; coluna com o mapa dos módulos + janela com as telas |
| 30/11/2026 | `ilovedpefe_1x1.mp4` | 1:1, 59,4 s | iLoveDPEfe, lançamento + novidades (uat 03af230). React + Vite, API por fixtures |
| 30/11/2026 | `atlas_1x1.mp4` | 1:1, 50,4 s | ATLAS. Primeiro vídeo de sistema Next.js; telas da uat (dccc7c3). Lançado direto como ATLAS |

## Conteúdo e roteiro
- **Falar com o usuário final (pedidos de 30/11/2026, para os próximos vídeos):** o roteiro apresenta o que quem usa
  passa a conseguir fazer ("agora você pode…"), não a descrição do módulo. **Perguntar antes de cada sistema quem é o
  usuário final**: nem todo sistema é para o servidor (pode ser gestor, cidadão, defensor).
- **Confirmar a novidade com a pessoa.** Errei duas vezes no Solar:
  - o login novo é com **usuário e senha**; o acesso único vem depois;
  - "tarefas, prazos e agenda juntos" **não mudou**; o que mudou foi a tela de perfis/núcleos ("Selecione um
    perfil"), que quem tem várias lotações vê ao entrar;
  - "painel muito mais rápido" é verdade e pode ficar;
  - os **componentes de formulário** (lista com busca, calendário de período) foram o que mais mudou.
- Falas fixas do Solar: "Nova semana. Solar de cara nova." / "Solar. Do cadastro à petição."
- A pessoa adapta o texto: **sempre mandar o roteiro** (com os tempos e o que aparece na tela).
- Corrigir o português e avisar ("trazidos", não "tragos").
- Uma mensagem da pessoa chegou cortada ("nem conta no sol na…"). **Pendente:** perguntar o resto.

## Telas
- Sem login na homolog e com o navegador da pessoa bloqueando exportar o HTML de uma página logada. A solução
  que funcionou: templates Django reais do commit no ar + `/static` real + API respondida com fixtures fictícias.
- Telas em camadas: cada bloco entra animado e o conjunto continua idêntico ao pixel.
- "Antes × agora": segundo render do master com o tema padrão (`SRC=src_master TEMA=padrao PAGES=pages_antes`,
  captura com `ASSETS=assets_antes`).
- **Cor do header do Solar:** a mensagem veio sem o código; usamos #1B694B (igual ao menu). **Pendente: confirmar.**
- **Relógio congelado** (22/11/2026): sem `AGORA`, o template mostra "13/11 08:00" em vez de "Hoje 08:00" e o JS
  escreve a data real ("Atendimentos de 22/11"). O render e a captura agora congelam o dia fictício.
- **Animações CSS da página** paradas sempre na mesma fase (`FASE_ANIMACAO`): senão cada captura sai diferente.

## Bugs que só apareceram olhando quadro a quadro
- **Camada esticada:** um bloco que passava da borda era capturado cortado e depois esticado no vídeo. Hoje a
  captura recorta só a área visível e `telas/checar.mjs` confere a proporção de cada camada.
- Cena que rolava além do fim e mostrava a cena anterior por baixo.
- Cursor solto no canto da janela.
- Tela em branco na primeira batida da cena (tem que chegar já preenchida).
- Celular cobrindo a janela do computador.
- A pessoa viu "o celular em cima da carta": era a miniatura do player ao passar o mouse na barra, não o vídeo.
- **Enquadramento no 1:1:** zoom fixo à mão cortava o logo e o texto. Conserto: câmera calculada pelas caixas
  reais com margem (`fit`) e janela na proporção da tela (16:10), para cada cena começar mostrando a tela inteira.

## Som e sincronia
- Tempos estimados derivam. Medir cada palavra (faster-whisper) e disparar tudo por `q(fala, palavra)`.
- Um wav por fala + `tempo.json`: se uma fala muda de tamanho, o vídeo se reajusta.
- Voz Isabela (ElevenLabs), a mesma em todas as regravações, para o tom não mudar.
- Não consigo ouvir: confiro loudness (−14 LUFS) e quadros, e peço para a pessoa ouvir.

## Migração para o harness (22/11/2026)
- O Solar migrado para o harness (`projetos/solar-de-cara-nova`, que fica fora do git) reproduz o original: 68 quadros idênticos byte a byte, mix
  com o mesmo hash, vídeo final com SSIM 0,99998 contra o entregue (diferença só do encoder).

## ATLAS (30/11/2026)
- **Não citar o SIGA:** o pessoal não conhece o nome antigo; o ATLAS é lançado direto como "ATLAS: Sistema Integrado de
  Gestão Administrativa" (pedido da Jainny, 30/11). Eu tinha montado a abertura em cima da troca de nome porque o código
  dizia "antigo SIGA": o nome interno do código não é o que o público conhece.
- **Login do ATLAS é só com o acesso único (SSO).** Eu perguntei "o login é CPF e senha?" e veio "sim"; depois da
  entrega a pessoa corrigiu: tela **somente com acesso único**. Pergunta de sim/não sobre o que está no ar não basta:
  mostre as variantes da tela (print) e peça para escolher. No render: `LOGIN_SENHA_HABILITADO=false` + variáveis
  fictícias do Keycloak (ver `projetos/atlas/telas/subir.sh`).
- **Conferir o que está em produção pelo git, não pelo histórico de alterações:** eu disse que o Radar + SEI estava em
  produção e só estava na `uat` (a `main` parou em 04/11). Use `git merge-base --is-ancestor <commit> origin/main`.
  A pessoa decidiu manter (vai subir logo) e as telas saíram da `uat`.
- **Sistema em Next.js/React:** não precisa renderizar template. Roda o frontend real (`next dev`) com
  `API_URL_INTERNAL` apontando para `telas/serve.mjs` (fixtures) e um cookie de sessão fictício (`COOKIES` no config).
  Abrir por **`localhost`**, não `127.0.0.1`: o Next dev bloqueia o HMR de outra origem e a página não hidrata.
  A captura esconde o indicador do modo dev (`nextjs-portal`).
- **Animações da página:** a fase de 1,5 s pegou o reflexo do "ATLAS" do login no meio; 3 s deixa tudo pronto.
- **Pronúncia:** o whisper ouviu "Atuas" no fecho; regravar a fala resolveu. A transcrição medida também serve para
  conferir pronúncia (eu não ouço o áudio).
- **Fixtures em paralelo:** um arquivo por área em `telas/fixtures/*.json` deixou três agentes trabalharem ao mesmo tempo.
- **Marca de destaque em fundo escuro** some com `multiply`; no menu verde usamos `screen` (classe `luz`).
- **Zoom por recorte calculado** (caixa explícita) para a borda cair entre colunas e não no meio de um texto.

## iLoveDPEfe (30/11/2026)
- **Pronúncia:** "ai lóv dê-pê-éfe" (trocadilho com I love PDF). Na TTS: `Ai lóv dê-pê-é-fe`; o whisper transcreve "I love DPF".
- **Narração inteira cortou errado:** a pausa depois de uma pergunta ("…um PDF?") foi maior que a pausa entre falas e
  deslocou todos os cortes. Gerar uma fala por pedido (um mp3 por fala) resolveu.
- **Telas com upload:** as ações buscam PDFs fictícios numa fixture (`GET /api/_video/...`) e os colocam no
  `input[type=file]` real. O pdf.js do sistema usa `Map.prototype.getOrInsertComputed`, que o headless-shell não tem:
  as ações aplicam um polyfill só no navegador da captura.
- **`serve.mjs`** agora responde por método, com status próprio e arquivos binários (`_arquivo`), e lê o corpo antes
  de responder (sem isso o proxy do Vite derrubava uploads grandes). **`capture.mjs`** aceita `respostas` por cena
  (ex.: login com `/api/auth/me` 401 sem deslogar as outras telas; SSE diferente por estado).
- **Comprimir não mostra o tamanho depois** na tela; não inventamos o número.

## ATLAS — apresentação (30/11/2026)
- **Público muda o vídeo:** para o primeiro contato do Doutor, um vídeo por módulo (apresentação), não de novidades;
  a pessoa pediu "mais conteúdo, uns 2 minutos" depois do primeiro roteiro de ~100 s.
- **Mapa dos módulos** na coluna da esquerda ("Módulo 3 de 9" + lista com o atual aceso) orienta quem vê pela primeira vez.
- **Troca de tela só entre capturas do mesmo tamanho** (o overlay usa o tamanho da tela base); uma captura de 1440×1300
  sobre uma de 1440×900 sairia esticada.
- **API falsa ignora a query:** quando a tela chama o mesmo caminho com filtros diferentes (painel de contratos,
  solicitações), uma ação recorta no navegador o que o backend recortaria. Não usamos ação que muda o visual da tela
  (o select de tipos aberto como lista ficou de fora).
- **Máscara do texto (`rev`)**: com fonte grande, o deslocamento padrão deixa pedaços das letras aparecendo antes de
  subir; usar `rev(el, p, 150)` (corrigido também no fecho do ATLAS 1:1).

## Albatross (30/11/2026)
- **Os agentes das telas acharam dois erros do meu roteiro**: a triagem não "cadastra quem chega" (confirma a presença
  de quem já se inscreveu) e o gestor não vê "a escala de cada um" (só o servidor vê a própria). Montar as telas
  ANTES de gravar a voz teria evitado duas regravações: o roteiro descreve o que a tela mostra, então confira a tela.
- **Dois públicos no mesmo vídeo**: perguntar o usuário final; aqui foi "os dois, por partes" (Parte 1 quem organiza,
  Parte 2 servidor), marcado no mapa da coluna e no kicker de cada cena.
- **Logo em imagem com letras escuras**: abertura e fecho em fundo claro (como o lado do acesso no login).
- **Pico depois do AAC**: o mix sai a −1,5 dBTP, mas sinos/impactos curtos podem subir para ~−0,5 dBFS no AAC.

## Prestação de contas Dr. Oleno, ep. 1 · 2023 (11/12/2026)
- Primeiro vídeo **sem telas de sistema**: fotos do Drive + documentos SEI (página do PDF com marca-texto) + números.
  Filme próprio em `projetos/oleno-ep1-2023/film.html` com uma **régua do tempo** (meses de 2023) por cima de todas as cenas.
- Sessão na nuvem sem acesso ao ElevenLabs nem ao Hugging Face: **voz guia** com Kokoro (`pf_dora`, modelo
  `model-files-v1.1` do kokoro-onnx, que devolve a duração de cada fonema). Os tempos de palavra saíram dos fonemas
  medidos, sem whisper. Trocar pela Isabela: gerar no ElevenLabs, `cortar_falas.mjs` + `tempo.mjs` + `palavras.py`.
- Números escritos por extenso no falas.txt ("dois mil e vinte e três"): o leitor da voz guia lê "2023" como várias
  palavras e desalinha o palavras.json.
- Drive compartilhado só tinha fotos da posse (pasta 01); as outras pastas estavam vazias no dia.
- Fontes: na nuvem não há Georgia/Segoe UI; o filme pede `Georgia, Gelasio` e `"Segoe UI", "Open Sans"`.
- **Voz pela API (11/12/2026):** `motor/voz_elevenlabs.mjs` gera as falas com a Isabela e já devolve o tempo de cada
  palavra (endpoint with-timestamps), sem whisper. Precisa de `api.elevenlabs.io` nos sites permitidos do Claude e,
  no node 22, de `NODE_USE_ENV_PROXY=1` para passar pelo proxy. A conta só aceita `mp3_44100_128` (192 é do plano Creator).
- **Drive (correção da pessoa, 11/12/2026):** eu disse que as pastas estavam vazias e estavam cheias. A busca do conector
  com `'<pasta>' in ancestors` e com vários `parentId` juntos por `or` só devolveu a pasta 01. **Liste pasta por pasta
  com `parentId = '<id>'`** antes de dizer que não há fotos.
- **Ep. 1 v4:** vinheta da série (3,6 s), régua do tempo como espinha (o marcador anda antes do corte e a cena nasce dele;
  o mês cresce em amarelo), amarelo #F6C445 só nos números, textos maiores, resumo sem foto borrada, fotos do Drive
  no Condege, nos números do Liberdade e no Prêmio de Jornalismo.
- **Régua (pedido da pessoa):** não repetir o mês em cima do marcador ("DEZ DEZ"). O destaque é o próprio rótulo de baixo, que cresce em amarelo e volta.

## Série Oleno: voz masculina (Samuel)
- A série de prestação de contas do Dr. Oleno usa a voz masculina **Samuel - Deep & Corporate** (`F6z5r8W1ZxTsvUyVlvpG`, da biblioteca do ElevenLabs), escolhida pela Ana Julia por ser parecida com a Isabela. A Isabela continua sendo a voz padrão em `marca.json`.
- Para gravar: `VOZ_ID=F6z5r8W1ZxTsvUyVlvpG NODE_USE_ENV_PROXY=1 node motor/voz_elevenlabs.mjs projetos/<ep>`. O script agora aceita a variável `VOZ_ID`.
- As narrações antigas da Isabela ficaram em `audio/linhas_isabela/`, `palavras_isabela.json` e `tempo_isabela.json`.

## Série Oleno: episódios 0, 3, 4 e 6 e o filme montado (dez/2026)
- Peças comuns em `projetos/oleno-serie/` (serie.css, serie.js com vinheta, régua do ano, cartões, docs com marcação, e trilha_base.mjs). Cada episódio só descreve as cenas.
- Filme montado: ep0 inteiro + ep1–ep6 cortados em 3,6 s (sem repetir a vinheta); o fecho com o logo de cada episódio faz a transição. ffmpeg concat + loudnorm −14.
- Drive: arquivos acima de 10 MB não baixam pelo conector (fotos do prédio da Itinerante). Busca com OR de parentId não funciona: listar pasta por pasta.

## Série Oleno: ep. 5 · Itinerante e projetos sociais (15/12/2026)
- **Fotos baixadas do Drive em zip** (pasta "FOTOS - VÍDEO PRESTAÇÃO DE CONTAS", fora do repositório). Folha de contato
  com rótulo por pasta antes de escolher; HEIC do iPhone abre com `pillow-heif` (`uv run --with pillow --with pillow-heif`).
- **Data de câmera (EXIF) para pôr cada foto no ano certo, mas conferindo o relógio da câmera.** A câmera dos
  arquivos "0V3A…" está com o relógio exatamente 365 dias atrasado: carreta "20/07/2023" é a chegada de jul/2024,
  Direito de Amar "25/10/2023" é a Cadeia Pública de 24/10/2024, plateia "11/05/2023" é Boa Vista de 10/05/2024.
  Por causa disso a foto da plateia entrou primeiro na cena de 2023 e teve de ir para a de 2024 (novo render).
  Antes de usar a data, cruzar com um evento de data conhecida fotografado pela mesma câmera.
  Continua em aberto: Mutirão Previdenciário com fotos de maio/2025 (a pauta fala em ago/2025 e mar/2026); por isso
  não há mês na tela. Não afirmar na tela o que a foto não garante; as dúvidas ficam no fim do `roteiro.md`.
- **Sem sininho na série** (correção da Ana Julia, 15/12/2026: "tira aquele terrorzinho, o blim blim"). `bell` e `tick`
  ficam mudos por padrão em `oleno-serie/trilha_base.mjs` (`cfg.sinos = true` traz de volta); whoosh, sweep e impact
  continuam. Trocar só o áudio não pede novo render: `-c:v copy` no mp4 de `entregas/` com o `out/mix.wav` novo.
- **O "terrorzinho" era mais que o sininho** (15/12/2026, segunda rodada: "acho que era da música de trás que ela falava").
  A trilha antiga somava pad grave escuro, bumbo grave a cada dois tempos (soa como batida de coração), chiado que sobe
  antes dos números e impacto grave: linguagem de trailer de suspense num vídeo institucional. Estilo novo `claro` em
  `trilha_base.mjs` (`OLENO_ESTILO=claro`): dedilhado em Ré maior, pad de senoides, sem bumbo, sem chiado, acorde suave
  no lugar do impacto. Nível conferido por medida (faixa de 300 a 3400 Hz igual à da trilha antiga), não de ouvido.
  Antes de trocar tudo, mandar amostras curtas lado a lado (`entregas/amostras_som/`) para a pessoa apontar o que é.
- **A primeira música nova soou triste** (15/12/2026, terceira rodada: "agora essa música parece triste"). O `claro` tinha
  um acorde menor (Ré, Lá, Si menor, Sol), notas longas, pad lento e nenhum ritmo: tirar o peso sem pôr movimento vira
  melancolia. O `alegre` usa só acordes maiores (Ré, Sol, Ré/Fá#, Lá), notas curtas com acento 3+3+2, baixo que anda,
  chocalho e palma leve. Regra: música institucional "leve" precisa de modo maior E de pulso; e, como não dá para ouvir
  aqui, mandar duas ou três amostras de 45 s antes de aplicar no filme inteiro.
- **"Alegre" também não era: queriam institucional** (15/12/2026, quarta rodada). Chocalho, palma e dedilhado sincopado
  soam animados demais para prestação de contas. O `institucional` é piano + cordas + pulso abafado, em acordes maiores
  e sem percussão. Foram três trocas de música no mesmo dia por adivinhar o tom sem poder ouvir: da próxima vez,
  perguntar o tom logo no briefing (institucional, alegre, emotivo) e pedir uma faixa de referência antes de sintetizar.
- **No fim pediram o som original de volta, com sininho** (15/12/2026, quinta rodada), no filme contínuo. Guardar sempre
  a versão anterior com nome próprio antes de trocar o som e manter o estilo antigo acessível por variável
  (`OLENO_ESTILO=tapete OLENO_SINOS=1`): voltar custou 3 minutos.
- **Os eps. 1 e 2 tinham trilha própria** (cópia do código, sem usar `trilha_base.mjs`): o "sem sininho" não chegou neles
  e a primeira versão do filme inteiro saiu com sininho nesses dois trechos. Agora os sete usam `tocar()`. Ao mudar
  algo "na série toda", conferir com grep que todos os episódios passam pelo arquivo comum.
- **Filme inteiro não é episódios colados** (correção de 15/12/2026: "sem esse corte no meio, não quero que pareça
  só emendado"). O cartão de logo no fim de cada episódio e o recomeço da música denunciavam a emenda.
  `projetos/oleno-serie/filme.mjs` monta o filme contínuo: `window.MODO_FILME` tira o fecho com o logo e põe o último
  quadro da parte anterior no lugar da vinheta, e a primeira cena abre em círculo por cima (a mesma troca de cena de
  dentro dos episódios); a música continua na fase em que parou (`OLENO_FASE`), os efeitos de vinheta e de logo ficam
  de fora e o loudnorm é um só, no fim. Rodar `filme.mjs quadros` e olhar as folhas das emendas antes do render.
- **Ano sem foto (2026):** em vez de foto de outro ano, o gráfico dos quatro anos ocupa o lugar dela.
- **Dados antigos ficam de fora** (pedido da Ana Julia): o relatório da Itinerante de dez/2022 não entrou.
- **Episódio sem régua do ano:** `iniciar(null)`; nas cenas ano a ano a entrada "marca" abre do ano na faixa de baixo
  (`sc._m=[x,y]`).
- **`.env` no Windows** veio como `ELEVENLABS_API_KEY:...`; o script só lê com `=`.
- **`String.replace` com `$$` no texto novo** vira `$` (quebrou `$$(sc,...)` num ajuste por script): usar função.

## Série Oleno: versão 2, ampliada (15/12/2026)
- **Mudança de conteúdo num vídeo já entregue vira vídeo novo** (correção de 15/12/2026: "cria um vídeo novo, não edita
  aquele, deixa aquele salvo"). Copiar as pastas do projeto com outro nome (`projetos/oleno2-*`), trocar as referências
  e o nome do arquivo de saída, e só então mexer. O arquivo antigo e as pastas antigas não são tocados.
- **Ordem dos fatos vem de quem viveu** (correção: "o site institucional foi construído antes de chegarem os novos cargos").
  O site e os selos vêm antes dos 14 cargos; os sistemas próprios é que vêm das contratações. Não ligar dois fatos por
  causa e efeito só porque estão no mesmo tópico da pauta.
- **Pauta em PDF rende mais do que o resumo:** o pedido foi "veja todos os tópicos do arquivo e crie mais conteúdo".
  Passar tópico por tópico e propor fala para tudo o que tem número, data ou nome; mandar a lista de TROCA/NOVA antes de gravar.
- **A ordem das cenas é a ordem alfabética dos wav** em `audio/linhas` (`tempo.mjs`), não a do `falas.txt`. Cena nova
  no meio leva sufixo (`07b_`, `13c_`). Conferir `tempo.json` contra o `falas.txt` depois de gravar.
- **Git Bash converte argumento que começa com `//`** em `/` (um script recebeu `/ 14 · ...` no lugar de `// 14 · ...`
  e o filme parou com erro de regex). Passar texto com `//` por arquivo (JSON de plano), nunca por argumento.
- **Voz: erro de certificado nesta rede** ("self-signed certificate in certificate chain"): `NODE_OPTIONS=--use-system-ca`.
  Nunca desligar a verificação de TLS.
- **Nome que a voz erra:** escrever a pronúncia no `falas.txt` ("Ai lóv dê-pê-é-fe", "Doblô") e a grafia certa na tela
  e no roteiro entregue (o `roteiro_completo.mjs` da v2 troca de volta). Avisar na entrega que ninguém ouviu ainda.
- **Tela de site:** capturar o site no ar por faixas da janela (não página inteira), depois de fechar aviso e cookies.
- **Depois de inserir cenas por script, varrer o filme inteiro** com `seek` a cada 0,2 s procurando erro, além de
  `node --check` no script do `film.html`: um `q()` com palavra errada só estoura no instante da cena.
- **Troca de som em vídeo entregue sai com sufixo no nome** (15/12/2026, sexta rodada de som: "vamos retirar os sinos e
  colocar um fundo musical mais animado"). `OLENO_SUFIXO=_musica_animada` no `trocar_som` do `oleno2-serie/filme.mjs` grava
  ao lado e deixa o arquivo anterior intacto. O estilo `alegre`, recusado de manhã por não ser institucional, era o que
  servia ao pedido da tarde: guardar os estilos recusados, o gosto muda com o vídeo pronto na frente.

## Série Oleno: revisão que virou a versão 3 (17/12/2026)

- **Descobrir de qual versão é a revisão antes de mexer.** A lista de 17/12 citava "minuto 9:01 · Compras e Licitações": isso
  é a versão 1 (15:20); na versão 2 a mesma cena está em 10:39. Parte da lista (novos aplicativos, sino, música) a v2 já resolvia.
- **Pedidos que voltaram da revisão:** antes e depois de cada lei, organograma por setor, logo dos projetos e do CONDEGE,
  foto no lugar de página de ofício ou relatório, foto no lugar de desenho de prédio, CONDEGE num bloco só e no fim,
  não anunciar o ano duas vezes (fim de um bloco + começo do outro), "biênio 2023/2025 e 2025/2027" em vez de "gestão 2026–2027".
- **Foto de pé inteiro de grupo não cabe em painel vertical:** corta gente. Usar moldura 3:2 inteira (ver `08_mutirao` da v3).
- **Medir o pico do arquivo final, não só o da mixagem.** A mixagem saía com pico de −1,5 dBFS e o mp4 (AAC 320k) chegou a
  +0,5 dBFS num transiente em 4:48. Na v3 entrou um limitador a −2,5 dB depois do loudnorm; o final ficou em −1,7 dBFS e −14,2 LUFS.
- **Cortar fala deixa conectivo solto.** Sem as falas do CONDEGE no meio, "Ainda em abril" e "Ainda em junho" ficaram sem
  antecedente e foram regravadas como "Em abril" e "Em junho". Reler a fala seguinte a cada corte.
- **O que depende de terceiros vai num documento numerado** (`pendencias_docx.js`): dúvida, confirmação, foto e dado, cada item
  com número para a pessoa responder pelo número.
- **Voz errada numa fala regravada (17/12).** A fala do biênio foi gravada sem `VOZ_ID` e saiu na voz da marca (Isabela, feminina)
  no meio de um filme todo em voz masculina; quem conduz o projeto ouviu e reclamou. Agora cada projeto pode ter `voz.json`
  (`{voice_id, modelo}`), que o `motor/voz_elevenlabs.mjs` usa antes da voz da marca e mostra na primeira linha da saída. Os sete
  `projetos/oleno3-*` têm `voz.json` com o Samuel. Depois de regravar, medir o tom da fala (`projetos/oleno3-serie/ferramentas/f0.py`:
  masculina ~95–170 Hz, feminina ~230 Hz) já que o áudio não é ouvido.

## 18/12/2026 · Oleno v4: vídeo dentro da cena e pasta do Drive
- Vídeo real numa cena: não usar `<video>` (o seek dele é assíncrono e quebra o "filme = função do tempo"). Tirar os quadros do trecho com
  ffmpeg para `img/<pasta>/q001.jpg…` e mostrar um `<img>` por instante (`clipe()` em `oleno4-serie/serie.js`). Olhar o trecho a 4 quadros
  por segundo antes de escolher: vídeo de rede social costuma ter legenda queimada, que entra no meio do trecho.
- Pasta do Drive: nomes com emoji e muito longos fazem o gdown falhar no Windows (caminho longo). Baixar arquivo por arquivo encurtando o nome.
- Fotos que chegam "para o item X" podem não servir: conferir banner e EXIF. As do Caminho da Escola vieram como 3ª edição e eram da 2ª.

## 18/12/2026 · Oleno v5: montar sobre o v4 sem quebrar
- `projetos/oleno5-serie/aplicar_v5.py` reconstrói cada `film.html` a partir do `film_v4.html` com diretivas no `cenas_v5.js`
  (`//@APAGAR`, `//@TROCA`, `//@SUBST`, `//@TIRA`, `//@KR`, `//@REGUA`). Rodar de novo sempre parte do v4: nada se acumula.
- Cena sem fala gravada não existe em `S`: os construtores `v5*` só avisam e não montam, e a régua usa `v5kr()`, que pula a cena ausente.
  Assim o episódio renderiza com cota de voz esgotada e a cena entra sozinha quando o wav chega.
- Os `trilha.mjs` também citam falas pelo nome: ao renomear ou tirar fala, a trilha quebrava ("palavra não achada"). Agora o efeito
  cuja palavra sumiu é pulado com aviso (`trilha_base.mjs`), e os nomes são trocados a partir do `rename_v5.json` (cópia em `trilha_v4.mjs`).
- Fala que é trecho de vídeo (voz do Dr. Oleno no balanço do Condege) também tem tempo medido: Whisper só naquele wav, juntando ao
  `palavras.json` (rodar `motor/palavras.py` inteiro regravaria os tempos de todas as falas).
- Ao mudar um número na fonte (Cadeia Pública 2025: 11 → 20), procurar o mesmo total nas outras partes: o 1.873 da parte final
  ficou diferente do 1.882 do gráfico de 2026 até a folha de contato mostrar.
- ElevenLabs: chave com permissão restrita responde 401 `missing_permissions` em `/v1/user/subscription`, mas grava normalmente.

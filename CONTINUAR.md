# Continuar em outro PC: vídeo de prestação de contas do Dr. Oleno

## Instalar
1. Node 20+ e Python 3; `npm install` na raiz (recria node_modules).
2. ffmpeg no PATH e Chrome/Chromium (se o render não achar, defina `MOTOR_CHROMIUM` com o caminho do Chrome).
3. Crie o arquivo `.env` na raiz com a chave do ElevenLabs (não vai no zip):
   `ELEVENLABS_API_KEY=...`

## Onde está cada coisa
- `projetos/oleno-ep0-abertura`, `oleno-ep1-2023`, `oleno-ep2-2024`, `oleno-ep3-2025`, `oleno-ep4-2026`, `oleno-ep6-comparativo`: episódios prontos (voz, fotos, film.html, trilha).
- `projetos/oleno-ep5-itinerante`: episódio pronto (voz, fotos, film.html, trilha); não usa a régua do ano.
- `projetos/oleno-serie`: peças comuns (serie.css, serie.js, trilha_base.mjs).
- `projetos/prestacao-contas-oleno`: briefing, roteiros .docx (inclui o Roteiro Completo) e amostras de voz.
- `docs/aprendizados.md`: notas do processo.
- `projetos/oleno2-ep*` e `projetos/oleno2-serie`: a **versão 2 (ampliada, 18:50)**; ver a seção própria abaixo. É nela que o trabalho continua.
- `projetos/oleno2-serie/ferramentas/`: scripts de apoio usados na versão 2 (aplicar blocos de cena por plano JSON, varrer o filme
  atrás de erro, folhas de revisão, conferência do mp4 final, medida da folga voz × música, transcrição para conferir pronúncia,
  captura do site). Vários recebem os caminhos por argumento; ler o cabeçalho de cada um antes de usar.
- `projetos/prestacao-contas-oleno/pauta/`: a pauta atualizada (PDF) e a pauta inicial, de onde saiu o conteúdo.
- `docs/memoria_claude/`: cópia das notas de memória do Claude Code deste projeto (preferências de som, "não sobrescrever vídeo
  entregue", onde ficam os recursos). No outro computador, copiar para a pasta de memória do projeto
  (`~/.claude/projects/<pasta-do-projeto>/memory/`) ou só pedir ao Claude para ler esta pasta e o `CONTINUAR.md`.

## O que vai em cada zip (15/12/2026)
- `oleno_projeto_continuar_2026-12-15.zip`: o harness inteiro com as versões 1 e 2 (voz gravada, fotos, cenas, trilhas, roteiros em
  Word). Ficam de fora: `node_modules` (`npm install`), as pastas `out/` (renders intermediários, refazem-se), os vídeos e o `.env`
  com a chave do ElevenLabs (levar a chave à parte).
- `oleno_videos_prontos_2026-12-15.zip`: os mp4 de `entregas/` (versão 1, versão 2 com sininho, versão 2 com música animada, episódios
  avulsos e amostras de som). Extrair dentro da pasta `entregas/` do harness, se quiser trocar só o som sem renderizar de novo.
- As fotos originais (zip do Drive "FOTOS - VÍDEO PRESTAÇÃO DE CONTAS", ~950 MB) não estão em nenhum dos dois: as fotos usadas
  já estão em `projetos/<ep>/fotos`. Só é preciso baixá-las de novo para escolher fotos novas.

## Gerar um episódio
```
VOZ_ID=F6z5r8W1ZxTsvUyVlvpG node motor/voz_elevenlabs.mjs projetos/<ep>      # voz Samuel
node motor/tempo.mjs projetos/<ep> --respiro 1.0 --cauda 3.5
python3 vinheta.py projetos/<ep>      # desloca tudo 3,6 s para a vinheta (ver abaixo)
python3 motor/dados.py projetos/<ep>
node projetos/<ep>/trilha.mjs
node motor/render.mjs projetos/<ep> at 5 30 60     # quadros soltos para conferir (out/at)
node motor/render.mjs projetos/<ep> final           # vídeo em entregas/
```
`vinheta.py` está em `projetos/oleno-serie/vinheta.py`.

## Filme inteiro (contínuo): `projetos/oleno-serie/filme.mjs`
Refeito em 15/12/2026 depois de duas correções: o filme não pode parecer episódios colados (sem cartão de logo nem
vinheta no meio) e a música de fundo antiga dava clima de suspense (o "terrorzinho").
- `entregas/oleno_serie_completa_16x9.mp4` (15:20, 1920×1080) e a cópia leve `oleno_serie_completa_leve_720p.mp4`.
- Emenda: cada parte sai no primeiro tempo da música depois da última fala; a primeira cena da parte seguinte abre em
  círculo sobre o último quadro da anterior (`window.MODO_FILME` em `serie.js` e nos `film.html` dos eps. 1 e 2).
  Logo só na abertura (vinheta) e no encerramento (assinatura do ep. 6).
- **Estado em 15/12/2026, fim do dia:** a pedido ("faça o mesmo vídeo como era antes com o sininho"), o arquivo principal
  `oleno_serie_completa_16x9.mp4` (e a cópia leve) está com o som ORIGINAL: música `tapete` e sininho
  (`OLENO_ESTILO=tapete OLENO_SINOS=1 node projetos/oleno-serie/filme.mjs som` e depois `... trocar_som`), ainda contínuo e sem
  logo no meio. A versão institucional ficou em `oleno_serie_completa_16x9_musica_institucional.mp4`. Falta dizerem qual fica.
- Som padrão do `filme.mjs`: música `institucional` (piano com acorde no primeiro tempo, cordas sustentadas, pulso abafado em colcheias, acordes
  maiores, sem percussão, sem chiado, sem sininho), contínua de ponta a ponta (`OLENO_FASE`), um loudnorm só. Histórico do
  mesmo dia: a antiga (`tapete`) dava clima de suspense; `claro` soou triste; `alegre` (com chocalho e palma) não era
  institucional o bastante. Sem música: `OLENO_ESTILO=sem`. Se esta também não servir, pedir uma faixa pronta ou de referência.
- Refazer: `node projetos/oleno-serie/filme.mjs quadros` (olhar `out/filme/emendas/`), depois `node projetos/oleno-serie/filme.mjs`
  (uns 15 min). Trocar só a música: `OLENO_ESTILO=... node projetos/oleno-serie/filme.mjs som` e depois `... trocar_som` (uns 3 min, sem recodificar a imagem).
- Amostras de som do mesmo trecho (45 s do ep. 5) em `entregas/amostras_som/`: como era, sem sininho, a clara (que soou triste), sem música, a alegre, a alegre sem percussão, a institucional (a do filme) e a institucional mais sóbria (só piano e cordas).
- Os episódios avulsos em `entregas/` continuam fechando com o logo e com a música antiga (sem sininho) até decidirem a música.
  Para passar um avulso para a música nova: `OLENO_ESTILO=claro node projetos/<ep>/trilha.mjs` e trocar o áudio com `-c:v copy`.
- `montar_filme.sh` é a montagem antiga (episódios colados, com o logo entre eles); ficou só de referência.
- O gancho do ep. 4 foi regravado ("Mas a Defensoria também foi até onde as pessoas estão.") e a cena 19 refeita.

O roteiro das falas com os tempos no filme sai de `node projetos/oleno-serie/roteiro_completo.mjs` (lê `out/filme/filme.json`)
para `projetos/oleno-serie/roteiro_completo.md`. A versão com a coluna "Na tela" está em `roteiro_completo_tela.md`;
as descrições ficam em `tela.js` e o Word sai de `roteiro_tela_docx.js`. Se uma cena mudar, atualizar `tela.js`.

## Versão 2 (ampliada): pastas `projetos/oleno2-*`
Pedido de 15/12/2026: "cria um vídeo novo, não edita aquele, deixa aquele salvo". O filme de 15:20 e as pastas `oleno-*`
NÃO são mais editados. A versão ampliada (mais falas tiradas da pauta atualizada: Condege, jornalismo, tecnologia etc.)
é feita nas cópias `projetos/oleno2-ep*` e `projetos/oleno2-serie`, e sai em `entregas/oleno_v2_serie_completa_16x9.mp4`
(`node projetos/oleno2-serie/filme.mjs`). Som da v2: o mesmo da v1 atual (`OLENO_ESTILO=tapete OLENO_SINOS=1`), salvo pedido em contrário.

**Estado em 15/12/2026:** v2 gravada e montada. 18:50, 113 falas (eram 98): 15 cenas novas e 13 falas regravadas, listadas em
`projetos/oleno2-serie/roteiro_acrescimos.md`. Arquivos: `entregas/oleno_v2_serie_completa_16x9.mp4`, a cópia leve
`oleno_v2_serie_completa_leve_720p.mp4` e os roteiros `entregas/roteiro_v2_falas_prestacao_de_contas_2023-2026.docx` e
`entregas/roteiro_v2_fala_e_tela_2023-2026.docx`.
- **Som novo, pedido no mesmo dia ("vamos retirar os sinos e colocar um fundo musical mais animado"):** saiu ao lado, sem mexer no
  arquivo com sininho: `entregas/oleno_v2_serie_completa_16x9_musica_animada.mp4` e `..._leve_720p_musica_animada.mp4` (música `alegre`,
  com chocalho e palma, sem sininho). Refazer: `OLENO_ESTILO=alegre node projetos/oleno2-serie/filme.mjs som` e depois
  `OLENO_ESTILO=alegre OLENO_SUFIXO=_musica_animada node projetos/oleno2-serie/filme.mjs trocar_som` (uns 3 min; a imagem é copiada).
  `OLENO_BATIDA=0` tira a percussão. O mix com sininho ficou em `out/filme/mix_tapete_sinos.wav`. Falta ouvirem e dizerem qual fica.
- A gravação saiu sem um "pode gravar" explícito: a resposta ao roteiro de acréscimos foi mandar o material (selos, site, GitLab).
  Qualquer fala pode ser regravada: `node motor/voz_elevenlabs.mjs projetos/oleno2-<ep> <fala>`, depois `tempo.mjs --respiro 1.0 --cauda 3.5`,
  `vinheta.py`, `dados.py` e o filme de novo.
- **Voz nesta rede:** `NODE_OPTIONS=--use-system-ca` antes do `voz_elevenlabs.mjs` (a rede inspeciona o TLS; sem isso dá
  "self-signed certificate in certificate chain"). Não desligar a verificação de certificado.
- Refazer a v2: `OLENO_ESTILO=tapete OLENO_SINOS=1 node projetos/oleno2-serie/filme.mjs` (ou por etapas: `plano`, `quadros`, `som`, `video`, `montar`).
  O render da imagem leva uns 15 min.
- Roteiros da v2: `node projetos/oleno2-serie/roteiro_completo.mjs` (md) e, com o pacote `docx` no `NODE_PATH`,
  `node projetos/oleno2-serie/roteiro_docx.js <md> <saida.docx>` e `node projetos/oleno2-serie/roteiro_tela_docx.js <md> <saida.docx> <saida.md>`.
  No `falas.txt`, "iLoveDPEfe" e "Doblò" estão escritos como a voz lê; o `roteiro_completo.mjs` devolve a grafia certa.
- Roteiro ilustrado (a fala e, ao lado, a foto da tela tirada do vídeo pronto; pedido de 15/12/2026):
  `node projetos/oleno2-serie/roteiro_fotos_docx.js entregas/oleno_v2_serie_completa_16x9.mp4 entregas/roteiro_v2_ilustrado_fala_e_fotos_2023-2026.docx`
  (43 páginas, três falas por página; o quadro é tirado logo depois do fim de cada fala).
- Cena do site (ep. 4, `12_site`): captura do site no ar em `projetos/oleno2-ep4-2026/img/site_novo.jpg` (fechar o aviso de golpe e a barra
  de cookies antes de capturar). Selos em `img/selo_2024.png` e `img/selo_2025.png`; logos dos sistemas em `img/sis/` (de `marca/<sistema>/`).
- **A confirmar com quem conduz o projeto (v2):** (1) o filme diz "sete leis" (4 revisões + 2 leis + 1 lei complementar), mas os episódios
  mostram oito (LC 329/2023, 1.809, 1.979, 2.008, 2.200, 2.326, LC 370, 2.365); (2) a frase do Tucuna ("conscientização em segurança digital")
  foi proposta a partir do repositório, e é uma ferramenta interna: confirmar se entra num vídeo público; (3) o Polaris entra como sistema
  desenvolvido, sem logo; (4) valores do Prêmio por edição não confirmados (na tela só o total, R$ 83.500, e "quase 3 vezes");
  (5) a cena do site não cita a queda do site antigo. Os episódios avulsos não foram atualizados para a v2.

## Versão 3 (ajustes da revisão de 17/12/2026): pastas `projetos/oleno3-*`

**Gravada, renderizada e conferida em 17/12/2026** (17:11, −14,2 LUFS, pico −1,7 dBFS): `entregas/oleno_v3_serie_completa_16x9.mp4`
e `…_leve_720p.mp4`, música `alegre`, sem sinos. Copiada da versão 2 (sem `out/`); as versões 1 e 2 ficam intactas.
A lista de ajustes veio de uma revisão feita sobre a **versão 1** (o "minuto 9:01" é a cena da nova estrutura de março/2026; na v2, 10:39).

- O que entrou: saíram as seis falas de passagem de ano e as oito falas do CONDEGE espalhadas pelos anos; entrou um bloco de três falas do
  CONDEGE no ep. 6, depois do comparativo (`10b`, `10c`, `10d`); resumos de 2023, 2024, 2025 e "em quatro anos" regravados sem o CONDEGE;
  "Ainda em abril/junho" virou "Em abril/junho"; logos do CONDEGE e do Liberdade Conectada; fotos novas (equipe e parceiro do 2º Mutirão,
  atendimento prisional, fachada da Itinerante); etiquetas "Biênio 2023/2025" e "Biênio 2025/2027".
- **Voz: Lucas** (GIuLCSVfgJaUuh7hYOY8), escolhida em 17/12 entre sete amostras (`entregas/amostras_voz/`). Cada `projetos/oleno3-*` tem
  `voz.json`; as falas do Samuel ficaram em `audio/linhas_samuel/` (+ `palavras_samuel.json`, `tempo_samuel.json`) e o filme com o
  Samuel em `entregas/oleno_v3_*_voz_samuel.mp4`. Conferência sem ouvir: `ferramentas/confere_voz.py` e `ferramentas/f0.py`.
- `ferramentas/falas_v3.mjs` e `ferramentas/cenas_v3.mjs` já foram rodados uma vez e **não são idempotentes**: não rodar de novo.
- Roteiro das falas da v3: `projetos/oleno3-serie/roteiro_completo.md` e `entregas/roteiro_v3_falas_prestacao_de_contas_2023-2026.docx`.
  O roteiro "fala e tela" e o ilustrado **não** foram refeitos para a v3 (`tela.js` ainda descreve a v2).
- O que falta (dúvidas, confirmações, fotos e dados): `entregas/pendencias_video_prestacao_de_contas_para_Jainny.docx`
  (gerado por `projetos/oleno3-serie/pendencias_docx.js`). A fala do biênio foi aprovada e gravada em 17/12 (o filme da manhã, com "gestão 2026, 2027", ficou ao lado como
  `…_antes_da_fala_bienio.mp4`). Duas falas esperam confirmação e não foram gravadas: a da Lei 2.008 (pelo texto da lei são 11 cargos,
  9 da área de compras e licitações, mais o Diretor-Geral Adjunto e o Chefe da Assessoria de Relações Institucionais) e a da nova
  estrutura de março/2026 (DTIC = "Departamento de Tecnologia da Informação e Comunicação"; falta o nome completo do Controle Interno).
  Respostas de 17/12: CRC = Central de Relacionamento com o Cidadão; gráfico de pizza = comparativo de orçamento TJ × MP × DPE (faltam os
  dados); "sete leis" é a contagem oficial (a LC 329/2023 aparece no vídeo mas não está na relação oficial: perguntado no documento);
  Tucuna pode ficar; do Prêmio só há o total. `OLENO_SO=0` no `filme.mjs video` renderiza só as partes indicadas.
- A abertura ainda diz "E, no fim, a comparação…", mas agora o bloco do CONDEGE vem depois da comparação: ajustar quando regravar a abertura.
- Os episódios da v3 só existem dentro do filme contínuo: as últimas cenas novas não têm o fecho com logo para sair avulsas.
- No som da v3 há um limitador a −2,5 dB depois do loudnorm (`filme.mjs`): sem ele o AAC passava de 0 dBFS num transiente.
- `ferramentas/falas_v2.mjs` e `tela_v2.cjs` dessa pasta ainda apontam para `oleno2` de propósito (são o histórico da v2).

## Versão 4 (fotos e vídeos da Jainny, 17/12/2026): pastas `projetos/oleno4-*`
- Cópia da v3 (sem `out/`), com `oleno3-` trocado por `oleno4-` no código. Saída: `entregas/oleno_v4_serie_completa_16x9.mp4`
  e `…_leve_720p.mp4`. **Nenhuma fala mudou** em relação à v3 (voz Lucas): só imagem.
- Pasta do Drive baixada em `arquivo/drive_jainny_2026-12-17/` (nomes encurtados, sem emoji: o nome longo de um vídeo da carreta passava do limite do Windows).
  Fotos escolhidas copiadas com `oleno4-serie/ferramentas/preparar_fotos_v4.py <pasta_drive> projetos` (a lista está no script).
- Vídeo dentro da cena: `clipe()` em `oleno4-serie/serie.js`. Os quadros saem do mp4 com ffmpeg (`-vf fps=30 -q:v 3`, nomes `q001.jpg…`)
  para `img/<pasta>/` do episódio. Cada quadro é um `<img>` (o `window.ready` espera todos), e a cena mostra um por instante.
  Carreta: `CARRETA DOS DIREITOS (1).mp4`, de 13,5 s a 18,5 s (360×640). Itinerante: `VIDEO ITINERANTE.mp4`, de 0,75 s a 3,25 s (75 quadros; depois disso entra legenda queimada).
- O que mudou: ep2 04b (fotos do Receita Cidadã quando a fala chega às roupas), 07b (equipe do Mutirão), 13 (fachada da Câmara),
  14 (três fotos do Rumo Certo no lugar do documento); ep3 08 (atendimento do Mutirão 2025); ep4 06 (vídeo do prédio da Itinerante);
  ep5 04 (vídeo da carreta chegando); ep6 07 (fotos de posses sobre "47 → 57") e 10b (posse no Condege e reunião em Roraima, no lugar da mesa).
- Não usado e por quê: selo (a arte limpa do Diamante 2025 já estava; as fotos da pasta 19 são da entrega do troféu), Caminho da Escola
  (as 3 fotos são de 2023 e 2024; o banner diz "2ª edição"; nenhuma é da 3ª), pasta `condege` (EXIF de 2020 e 2021, antes da gestão, exceto `_EDU2709`),
  Maio Verde, Meu Pai Tem Nome, Defensorias Solidárias, casamento, redação, Papai Noel, jornalismo (sem pedido ou sem texto).
- Datas a conferir: as fotos do Mutirão na pasta `6 INCLUSÃO` têm EXIF de 26/04/2024 e 26/04/2025. O vídeo diz 04/05/2024 e "28 e 29 de junho" de 2025.
- Esperando aprovação: a fala nova do Doblô (doado ao COEDE) e o vídeo do CONDEGE (ainda não chegou).

## Versão 5, ajustes de 18/12/2026 à noite (textos e fotos da Jainny): pastas `projetos/oleno5-*`
- Proposta e texto de cada fala: `projetos/oleno5-serie/roteiro_v5_acrescimos_jainny_18-12.md`. O estado anterior está no git
  (commit e5ee228); os wav antigos não vão no git.
- Falas gravadas (voz Lucas, tom medido com `ferramentas/f0.py`): 2023 `13b_redacao`; 2024 `01_ano` ("O ano da expansão"),
  `23_selo`, `23b_selo_nota`, `23c_redacao`; 2025 `19_doblo`, `24_selo`, `24b_selo_pais`, `24c_redacao`, `26b_caminhao`;
  2026 `01_ano` ("O ano da reestruturação"). Saiu `05_caminhao` do ep. 2 (o caminhão chegou em 04/12/2025 e foi para o ep. 3).
- Fotos novas: 1º Prêmio de Jornalismo (grupo, 06/11/2023), Caminho da Escola 2023 (kits), posse da Administração Superior
  (02/01/2025, pasta do Drive "posse adm superior 2025"), concursos de redação 2023/2024/2025, vídeo do caminhão (`img/caminhao/`).
- Para a Jainny: banner da JOP19678 (17/11/2023) diz "2ª edição" do Caminho da Escola, o vídeo diz 1ª em dez/2023; tema do
  5º Concurso de Redação; fotos de 2025 e 2026 do Caminho da Escola; pasta "18 Papai Noel/2025" tem EXIF de 09/12/2024.

### Esta máquina (Windows, 18/12/2026)
- ffmpeg instalado pelo winget e fora do PATH do Git Bash: antes dos comandos,
  `export PATH="/c/Users/Softex/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin:$PATH"`.
- `dados.js` não vai no git: rodar `python motor/dados.py projetos/<ep>` em todas as partes antes do `filme.mjs`.
- Regravar uma fala: `node motor/voz_elevenlabs.mjs projetos/<ep> <fala>`, depois `node motor/tempo.mjs projetos/<ep> --respiro 1.0 --cauda 3.5`,
  `python projetos/oleno5-serie/vinheta.py projetos/<ep>`, `python motor/dados.py projetos/<ep>` e
  `python projetos/oleno5-serie/aplicar_v5.py projetos/<ep> projetos/<ep>/cenas_v5.js`.

## Pendências
- Ep. 5: feito em 15/12/2026 (voz, film.html com as fotos da pasta, trilha). Dúvidas de data das fotos no fim do `roteiro.md` do episódio.
- No Windows, o `.env` tem de ser `ELEVENLABS_API_KEY=...` (com `=`; com `:` o script não acha a chave).
- Ninguém ouviu ainda o áudio do filme inteiro: falta a Ana Julia dizer se o "terrorzinho" era o sininho, a música ou os dois (amostras em `entregas/amostras_som/`) e aprovar a música `institucional`.
- No filme contínuo, o gancho do ep. 4 ("...foi até onde as pessoas estão") e a primeira fala do ep. 5 ("...a Defensoria foi até onde as pessoas estão") ficam a 4 s uma da outra: decidir se a repetição fica ou se o gancho muda (passa pelo roteiro antes de regravar).
- Ep. 1: trocar a foto do Caminho da Escola (mostra "2ª edição" em nov/2023).
- Itens da pauta que estavam a decidir (ANADEP/DPU/AIDEF, R$ 180 mil do Rumo Certo, R$ 1,62 mi do Liberdade, R$ 83,5 mil do Prêmio, site novo): entraram na versão 2.
- Os vídeos prontos (entregas/*.mp4) não vão no zip; refazem-se com os comandos acima.

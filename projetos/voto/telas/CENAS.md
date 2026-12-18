# CENAS — Voto Eletrônico (16:9 e 9:16)

Capturas em `projetos/voto/assets/<cena>/{full.png,boxes.json}`. Desktop 1440×900 @2x; celular 390×844 @3x.
Nenhuma cena tem camadas: destaque (ring) e zoom pelas **caixas** (ids abaixo, em `boxes.json`).
Formato: `cena` @ "palavra" → ring `caixa` (→ segundo ring @ "palavra").
Recapturar: `sh projetos/voto/telas/subir.sh` e depois
`LANGUAGE=pt_BR LANG=pt_BR.UTF-8 node telas/capture.mjs projetos/voto [cena…]` (o LANG deixa as datas dos campos
em dd/mm/aaaa; sem ele o Chromium mostra 12/17/2026 05:00 PM). **`tokens_lista` só abre uma vez**: para refazê-la,
pare a :8004 e rode `NOVO=1 sh projetos/voto/telas/subir.sh` (refaz o banco).

Elementos que NÃO são tela do sistema (o filme desenha, com o texto real):
- **E-mail do link** (falas 10 / vertical 02): assunto `Link de votação: Conselho Superior 2027`, remetente
  "Comissão Eleitoral"; corpo = `telas/email_link.txt` (gerado do template real `votacao/email_link.txt`). Mostrar o
  trecho "Para registrar seu voto, acesse o link abaixo…" + o link azul `https://voto.exemplo.def.br/votar/token/?t=…`.
- **Aviso do WhatsApp** (fala 07, opcional): `telas/whatsapp_aviso.txt` (template real). Atenção: ele NÃO leva o link,
  só avisa que o link foi para o e-mail.

---

## Vídeo 16:9

### 01_abertura — "Chegou o novo Voto Eletrônico: as eleições da Defensoria, do cadastro ao boletim."
- Logo (`marca/voto/simbolo-voto.svg` + nome em Public Sans) sobre o verde da lateral (#0C382B / #0B7A4B).
- opcional @ "cadastro": `login` → ring `painel` (o painel verde tem a frase "Cada eleição, do cadastro ao boletim").

### 02_acesso — "Para entrar, use o seu usuário e a senha da rede da Defensoria."
- `login` @ "entrar" → ring `form`
- `login_ok` @ "senha" → ring `entrar`

### Parte 1 — para quem organiza

### 03_painel — "Se você organiza eleições, agora vê todas num painel só, com o que pede atenção primeiro."
- `lista` @ "organiza" (tela inteira) → ring `filtros` @ "painel" → ring `e0` @ "atenção" (a eleição com votação aberta vem primeiro)
- (alternativa de entrada @ "organiza": `inicio_equipe` → ring `atalhos`)

### 04_criar — "Na secretaria, você cria a eleição, define o período e a forma de apuração, e indica quem é da comissão."
- `nova` @ "cria" → ring `inicio`+`fim` @ "período" → ring `apuracao` @ "apuração"
- `membro` @ "comissão" → ring `form`

### 05_cadastro — "Depois, você cadastra as vagas, os candidatos e os eleitores, um a um ou importando a lista de uma vez."
- `painel_prep` @ "cadastra" → ring `cadastro` (botões Nova vaga / Novo candidato / Eleitores / Adicionar membro)
- @ "vagas" ring `vagas` (vagas com os candidatos)
- `eleitores` @ "eleitores" → ring `tabela`
- `importar` @ "importando" → ring `dados`

### 06_zeresima — "O painel mostra o que falta antes da zerésima, que confirma a urna vazia. A comissão assina reunida, ou cada membro pelo seu link, de onde estiver."
- `painel_prep` @ "falta" → ring `pendencias` (vaga sem candidato; horário da zerésima)
- `zeresima` @ "zerésima" → ring `explica` @ "vazia" ("a urna começa sem nenhum voto")
- `zeresima_reunida` @ "reunida" → ring `reunida` (3 membros, usuário e senha)
- `zeresima_link` @ "link" → ring `link` (links pessoais, "Assinou em 10:03" / "Pendente")
- `assinar_m` (celular por cima da janela, sem cobrir a janela) @ "onde" → ring `doc`; troca para `assinar_m_form` → ring `botao`

### 07_tokens — "Depois, você gera os tokens: cada eleitor recebe o link de votação por e-mail e um aviso no WhatsApp, e você acompanha o envio na tela."
- `tokens` @ "tokens" → ring `canais` @ "e-mail" (as duas caixas: e-mail com o link; WhatsApp "o aviso de votação, sem o link")
- `tokens_andamento` @ "acompanha" → ring `contadores` (tokens gerados, e-mails, WhatsApp, falhas) → ring `tabela` @ "tela"
- (opcional, sem fala própria) `tokens_lista` → ring `csv`: a lista com os tokens aparece uma vez, com "Baixar CSV" para entregar em mãos

### 08_aovivo — "Com a votação aberta, você acompanha o comparecimento ao vivo, e o telão público projeta os números sem mostrar nenhum eleitor."
- `painel_aberta` @ "aberta" → ring `etapas` → ring `comparecimento` @ "comparecimento" (ou `indicadores`)
- `estatisticas` (opcional, @ "vivo") → ring `indicadores` → ring `grafico`
- `telao_aberta` @ "telão" → ring `numeros` @ "números"

### 09_apuracao — "No fim, a comissão assina a apuração e o boletim de urna sai pronto, com os relatórios e o documento em PDF."
- `boletim_assinaturas` @ "assina" → ring `assinaturas` (os 3 "Assinado eletronicamente em…")
- `boletim` @ "boletim" → ring `tabela` (classificados) → ring `pdf` @ "PDF"
- `relatorio` @ "relatórios" → ring `tabela`
- (opcional) `telao_resultado` → ring `resultado`: o telão mostra o resultado quando a eleição permite

### Parte 2 — o eleitor (celular 390×844)

### 10_eleitor — "E se você é eleitor, vota pelo celular. Abra o e-mail da Comissão Eleitoral e toque no link de votação."
- O celular entra @ "celular" mostrando o e-mail desenhado (ver acima); destaque do link @ "link" (toque).
  Quem vota pelo link não passa pela tela inicial: não use `m_inicio` aqui.

### 11_identidade — "Confirme sua identidade com o seu usuário, que é o CPF, e a senha da rede."
- `m_identidade` @ "Confirme" → ring `cartao`
- `m_identidade_ok` @ "CPF" (campo com 000.000.002-73) → ring `continuar` @ "rede"

### 12_cedula — "Em cada vaga, toque em Votar no seu candidato ou vote em branco. Quem você já escolheu não aparece de novo."
- `m_cedula` @ "vaga" → ring `vaga1` → ring `votar1` @ "Votar" (toque)
- `m_cedula_v1` @ "candidato" (1ª vaga concluída, 2ª aberta) → ring `vaga2`
- `m_cedula_v2` @ "Quem" → ring `oculto` ("Beatriz Almeida Tavares já foi escolhido para Conselheiro · 1ª vaga e não aparece nesta vaga")

### 13_revisar — "Revise o seu voto e confirme. Depois disso, ele não pode ser alterado."
- `m_cedula_ok` @ "Revise" → ring `confirmar` (2 de 2 vagas)
- `m_revisao` @ "confirme" → ring `modal` → ring `aviso` @ "alterado"; toque em `confirmar`

### 14_comprovante — "Pronto: baixe ou imprima o comprovante. Ele mostra que você votou, mas não em quem, e o código pode ser conferido no sistema."
- `m_comprovante` @ "Pronto" → ring `ok` → ring `acoes` @ "baixe" → ring `comprovante` @ "votou"
- `validar` (desktop) ou `m_validar` (celular) @ "código" → ring `resultado` ("Comprovante válido")

### 15_fecho — "Voto Eletrônico. Cada eleição, do cadastro ao boletim."
- Logo + frase; marca DPE (`marca/voto/brasao.png`).

---

## Vídeo 9:16 (só o eleitor)

### 01_abertura — "Vai votar na eleição da Defensoria? Com o Voto Eletrônico, você vota pelo celular em poucos passos."
- Logo @ "Voto Eletrônico"; o celular entra @ "celular" já com o e-mail (ou `m_identidade` sem ring).

### 02_email — "Abra o e-mail da Comissão Eleitoral e toque no link de votação. O link é só seu e vale para um único acesso."
- E-mail desenhado (texto real) @ "e-mail"; toque no link @ "link"; destaque da frase "pessoal e intransferível, válido para um único acesso" @ "único".

### 03_identidade — "Confirme sua identidade com o seu usuário, que é o CPF, e a senha da rede."
- `m_identidade` @ "Confirme" → `m_identidade_ok` @ "CPF" → ring `continuar` @ "rede"

### 04_cedula — "Em cada vaga, toque em Votar no seu candidato ou vote em branco. Quem você já escolheu não aparece de novo."
- `m_cedula` @ "vaga" → ring `votar1` @ "Votar" → `m_cedula_v1` @ "branco" → `m_cedula_v2` @ "Quem" → ring `oculto`

### 05_revisar — "Revise o seu voto e toque em Confirmar votação. Depois disso, ele não pode ser alterado."
- `m_cedula_ok` @ "Revise" → `m_revisao` @ "Confirmar" → ring `confirmar` → ring `aviso` @ "alterado"

### 06_comprovante — "Pronto: baixe ou imprima o comprovante. Ele mostra que você votou, mas não em quem."
- `m_comprovante` @ "Pronto" → ring `acoes` @ "baixe" → ring `comprovante` @ "votou"

### 07_fecho — "Dúvidas? Procure a Comissão Eleitoral. Voto Eletrônico: votar ficou simples."
- Logo; opcional `m_token` (quem recebeu o token em mãos usa "Vai votar? Use o token") — só se a pessoa quiser citar.

---

## Lista das capturas (todas conferidas, sem erro de caixa)
Desktop: login, login_ok, inicio_equipe, lista, nova, membro, painel_prep, painel_prep_comissao, importar, eleitores,
painel_assin, zeresima, zeresima_link, zeresima_reunida, tokens, tokens_andamento, tokens_lista, painel_aberta,
estatisticas, telao_aberta, boletim, boletim_assinaturas, telao_resultado, relatorio, validar.
Celular: assinar_m, assinar_m_form, m_identidade, m_identidade_ok, m_cedula, m_cedula_v1, m_cedula_v2, m_cedula_ok,
m_revisao, m_comprovante, m_inicio, m_token, m_validar.

# CENAS — o que ilustra cada fala

Capturas em `assets/<cena>/{full.png,boxes.json}` (desktop 1440×900 @2x; celular 390×844 @3x). Todas sem camadas:
destaque/zoom pelas `caixas` (ring) com `fit()`. "→ palavra" = a troca/destaque entra quando a voz diz essa palavra.
Telas do commit 445d61a7b (main, produção). Recapturar: `sh projetos/solar-melhorias-2026/telas/subir.sh` e
`node telas/capture.mjs projetos/solar-melhorias-2026 [cena…]`.

## 01_abertura — "Solar: o que mudou em 2026. …"
- Sem tela do sistema: título sobre o verde da marca (logo `marca/solar/logo-sol.png`). Opcional, ao fundo e desfocado,
  `cal_d` entrando → "dia a dia".

## 02_agenda — "Agora o calendário de agendamentos mostra o mês inteiro…"
1. `cal_d` → "calendário" (tela inteira).
2. ring `totais` → "totais".
3. ring `grade` (ou zoom na última semana: `pauta`) → "cor" — dias em verde (pauta), amarelo (extra pauta), vermelho (feriado).
4. ring `pauta` → "pautas" (30/11: "8 pautas · INI 4 · RET 4").
5. ring `realizado` → "atendimentos" ("9 atendimentos" em 03/11).

## 03_busca — "Na recepção, a pesquisa avançada encontra a pessoa certa mesmo sem o CPF…"
1. `rcp_busca` → "recepção"; ring `avancada` → "pesquisa avançada".
2. `rcp_modal` → "busque"; ring `mae` → "mãe"; ring `nasc` → "nascimento".
3. `rcp_resultado` → "endereço" (ou no fim da fala): ring `resultado` (Maria Aparecida da Silva, mãe Josefa) e `ativa`.

## 04_copiar — "No atendimento, um clique copia o nome, o CPF ou o telefone do assistido…"
1. `atd_d` → "atendimento" (tela inteira), zoom em `requerente` → "clique".
2. ring `cp_nome` → "nome", `cp_cpf` → "CPF", `cp_tel` → "telefone".
3. `atd_copiou` → "selecionar" (o botão do CPF vira "✓ Copiado!"; caixa `cp_cpf`).

## 05_whatsapp — "Também ficou mais fácil lembrar o assistido: copie a mensagem do lembrete de WhatsApp no menu do atendimento e cole direto na conversa."
1. `atd_whats` → "copie" (menu "Mais opções" aberto); ring `copiar_msg` → "lembrete"; ring `enviar` (o item vizinho
   "Enviar lembrete via WhatsApp") → "WhatsApp"; ring `menu` → "menu".
2. `atd_whats_copiou` → "cole" (o item "Copiar mensagem - Agendamento" vira "✓ Copiado!"; caixa `copiar_msg`).

## 06_documentos — "Os documentos agora abrem direto no navegador: carta convite…, comprovante… e declarações…"
1. `atd_imprimir` → "documentos" (menu da impressora: Histórico de Atendimento, Ficha, Carta Convite, Comprovante de
   Agendamento, Declaração de Comparecimento); ring `menu`.
2. `doc_carta` → "carta" (página da carta convite, com "Baixar PDF"); ring `numero` → "número"; ring `pdf` → "PDF".
   (Comprovante e declarações aparecem só como itens do menu do passo 1.)

## 07_historico — "E o novo histórico de atendimento reúne tudo numa folha só…"
1. `atd_imprimir` (curto) com ring `historico` → "histórico" (opcional, ponte com a fala 06).
2. `doc_hist` → "folha" (identificação, partes e resumo); ring `barra` em "Baixar PDF" opcional.
3. `doc_hist_resumo` → "ocorrências" (índice cronológico + histórico integral, com remarcação, registro e anotação).

## 08_suporte — "Precisa de suporte? Agora o pedido vem com perguntas…"
1. `sup_lista` → "suporte"; ring `botao` ("Solicitar Suporte").
2. `sup_form` → "pedido" (título "Transferir atendimento para outra defensoria" com as perguntas); ring `perguntas` → "perguntas".
3. `sup_respondido` → "equipe" (perguntas respondidas, Salvar liberado). Categorias/títulos/perguntas são exemplos fictícios.

## 09_celular — "No celular, o Solar ganhou telas próprias… E dá para instalar como aplicativo…"
Celular (390×844) ao lado/na frente de um fundo verde, sem cobrir uma janela de computador.
1. `cel_atd` → "celular" (atendimento).
2. `cel_agenda` → "agenda" (mês com bolinhas + horários do dia).
3. `cel_pwa` → "instalar" (convite "Instale o app do Solar" do pwa.js); ring `convite`.
   ("recepção" não tem captura de celular própria; se quiser, fazer `cel_rcp` com `pag: 'recepcao', modo: 'mobile'`.)

## 10_tocantins — "E o Solar de Roraima já está em dia com a versão mais recente do Solar do Tocantins…"
- Sem tela do sistema (o sync está só na uat). Gráfico: "Solar RR ⇄ Solar TO 26.11.2" → "Tocantins";
  contador "400+" → "quatrocentas"; selo "em homologação" → "homologação". Não inventar telas do TO.

## 11_fecho — "Solar. Do cadastro à petição."
- Fecho padrão do Solar (logo + frase fixa), sem tela.

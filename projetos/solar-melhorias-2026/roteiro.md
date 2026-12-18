# Roteiro — Solar: o que mudou em 2026 (16:9, ~2 min)

Público: defensores e servidores do atendimento. Voz: Isabela (marca/dpe-rr). Tempos aproximados (~140 palavras/min);
os reais saem de `motor/tempo.mjs` + `motor/palavras.py`. Capturas e caixas: `telas/CENAS.md`.
Tudo o que aparece em tela está em produção (main, tag 25.010.1-rr8). A fala 10 é sobre a homologação (uat).

| Fala | Texto | ~s | Na tela (e em qual PALAVRA) |
|---|---|---|---|
| 01_abertura | Solar: o que mudou em 2026. Melhorias pensadas para o seu dia a dia no atendimento. | 6 | Título "Solar: o que mudou em 2026" no verde da marca; "2026" em amarelo → "2026"; fundo do calendário desfocado → "dia a dia". |
| 02_agenda | Agora o calendário de agendamentos mostra o mês inteiro de uma vez: os totais no topo, a cor de cada dia, as pautas livres e quantos atendimentos já foram feitos. | 12 | `cal_d` → "calendário"; quadros de totais → "totais"; grade colorida → "cor"; "8 pautas · INI 4 · RET 4" → "pautas"; "✓ 9 atendimentos" → "atendimentos". |
| 03_busca | Na recepção, a pesquisa avançada encontra a pessoa certa mesmo sem o CPF: busque pelo nome da mãe, data de nascimento, RG, telefone ou endereço. | 11 | `rcp_busca` → "recepção", botão "Pesquisa avançada" → "pesquisa"; `rcp_modal` → "busque", campo mãe → "mãe", nascimento → "nascimento"; `rcp_resultado` → "endereço". |
| 04_copiar | No atendimento, um clique copia o nome, o CPF ou o telefone do assistido. Sem selecionar texto, sem erro de digitação. | 9 | `atd_d` → "atendimento", zoom no cartão → "clique"; Copiar do nome/CPF/telefone → "nome"/"CPF"/"telefone"; `atd_copiou` ("✓ Copiado!") → "selecionar". |
| 05_whatsapp | Também ficou mais fácil lembrar o assistido: copie a mensagem do lembrete de WhatsApp no menu do atendimento e cole direto na conversa. | 10 | `atd_whats` (menu Mais opções) → "copie"; "Copiar mensagem - Agendamento" → "lembrete"; "Enviar lembrete via WhatsApp" → "WhatsApp"; `atd_whats_copiou` ("✓ Copiado!") → "cole". |
| 06_documentos | Os documentos agora abrem direto no navegador: carta convite com o número do atendimento, comprovante de agendamento e declarações, prontos para baixar em PDF. | 11 | `atd_imprimir` (menu da impressora) → "documentos"; `doc_carta` → "carta"; tabela com o nº → "número"; itens Comprovante/Declaração do menu → "comprovante"/"declarações"; botão "Baixar PDF" → "PDF". |
| 07_historico | E o novo histórico de atendimento reúne tudo numa folha só: o resumo, as ocorrências em ordem e o que foi registrado em cada uma. | 10 | `doc_hist` → "histórico"; quadro do resumo → "resumo"; `doc_hist_resumo` (índice cronológico) → "ocorrências"; "Registro do atendimento" → "registrado". |
| 08_suporte | Precisa de suporte? Agora o pedido vem com perguntas para responder, e a equipe recebe tudo o que precisa logo na primeira mensagem. | 10 | `sup_lista` → "suporte"; `sup_form` → "pedido"; bloco das perguntas → "perguntas"; `sup_respondido` → "equipe". |
| 09_celular | No celular, o Solar ganhou telas próprias: atendimento, agenda e recepção cabem na palma da mão. E dá para instalar como aplicativo, direto na tela inicial. | 12 | celular `cel_atd` → "celular"/"atendimento"; `cel_agenda` → "agenda"; `cel_pwa` (convite "Instale o app do Solar") → "instalar". |
| 10_tocantins | E o Solar de Roraima já está em dia com a versão mais recente do Solar do Tocantins: mais de quatrocentas melhorias, já em homologação. | 12 | Gráfico (sem tela): "Solar RR ⇄ Solar TO 26.11.2" → "Tocantins"; contador "400+" → "quatrocentas"; selo "Em homologação" → "homologação". |
| 11_fecho | Solar. Do cadastro à petição. | 3 | Fecho fixo do Solar (logo + frase). |

Total: 249 palavras, ~1 min 50 s de voz + respiros ≈ 2 min.

## Para a pessoa conferir
- Fala 10: "versão mais recente" (a 26.11.2, de 13/11, era a última no dia do sync, 17/11) e "já em homologação"
  (o sync está na uat desde 18/11, ainda não na produção).
- Fala 08: só os títulos de suporte que têm perguntas cadastradas mostram o formulário; a correção do salvar com perguntas
  (23/11) está na uat. Categorias e perguntas da tela são exemplos.
- Fala 06/07: dependem de `ATIVAR_DOCUMENTOS_HTML` ligado em produção. Fala 05: de `WHATSAPP_URL` configurado.

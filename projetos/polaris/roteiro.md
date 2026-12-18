# Roteiro — Polaris (vídeo 16:9)

Duração estimada: ~2 min (253 palavras) · Formato: 1920×1080 · Voz: Isabela (ElevenLabs, eleven_v4)
Público: a equipe de RH da Defensoria (o Polaris não tem telas para o servidor consultar nada). Telas da `feat/login-keycloak`
15c65a2 (= develop + login pelo Keycloak), dados fictícios. Ordem: a do menu (Servidores, Cargos, Unidades, Desligamentos, Publicações).
Entre colchetes, o que aparece na tela e em qual PALAVRA entra cada troca/destaque. Capturas detalhadas em `telas/CENAS.md`.

---

**01 — Abertura**
> Polaris. O novo sistema de gestão de pessoas da Defensoria Pública.

[Abertura de marca (sem logo próprio do Polaris: nome "Polaris" + brasão DPE-RR, verde #24663b/#2da160). "Polaris" entra na palavra
"Polaris"; "gestão de pessoas" acende em "gestão".]

**02 — Acesso**
> Para entrar, você usa o acesso único da Defensoria: um clique no botão, e você já está no sistema.

[`login` entra em "entrar"; anel no botão "Entrar com Keycloak" em "acesso"; clique no botão em "clique"; corta para
`servidores` em "sistema".]

**03 — Servidores**
> Em Servidores, você vê o quadro inteiro: membros, efetivos, comissionados, requisitados e estagiários, com os totais no topo e a busca por nome ou CPF.

[`servidores` (já na tela). Anel nas pílulas de tipo em "membros"; nos cartões de totais em "totais"; no campo de busca em "busca".]

**04 — Cadastro de vínculo**
> O cadastro de um novo vínculo tem cinco etapas. Você informa o CPF, o sistema confere se já existe vínculo ativo, e você escolhe o tipo.

[`servidores`: anel em "Novo vínculo" em "cadastro". Troca para `cadastro_cpf` em "cinco" com anel nas 5 etapas; anel no campo CPF
em "CPF"; no aviso "CPF liberado" em "confere"; troca para `cadastro_tipo` em "escolhe", anel no cartão "Efetivo" em "tipo".]

**05 — Ficha**
> A ficha do servidor reúne os dados pessoais, o endereço, os documentos e a formação acadêmica. E tudo se edita ali mesmo, bloco por bloco.

[`ficha_topo` em "ficha"; anel em Dados pessoais em "pessoais", em Endereço em "endereço"; troca para `ficha_documentos` em
"documentos" (anel em Documentos pessoais); anel em Formação acadêmica em "formação"; em "edita" os botões Editar (zoom no bloco).]

**06 — Vida funcional**
> Mais abaixo, a vida funcional: o cargo, a posse, o exercício e a lotação vigente, cada um com o seu histórico.

[`ficha_funcional` em "abaixo"; anel na tabela de Provimento em "cargo" (posse e exercício estão nela); na tabela de Lotação em
"lotação"; nos botões "Histórico de provimentos"/"Histórico de lotação" em "histórico".]

**07 — Movimentar**
> Precisa mudar a lotação? Na própria ficha, você escolhe a unidade de destino, a data e o ato. Nomear em comissão, designar função e desligar também ficam ali.

[`ficha_funcional`: anel em "Movimentar lotação" em "mudar"; `mov_busca` (modal com a lista de núcleos) em "própria"; `mov_escolhida`
(NDC escolhido) em "destino"; anel na data em "data", no campo Ato em "ato"; volta para `ficha_funcional` em "Nomear" com anel em
"Nomear em comissão" e "Designar função"; `ficha_topo` em "desligar" com anel no botão Desligar.]

**08 — Cargos**
> Em Cargos, o plano de pessoal da Defensoria: o tipo, a carreira, a lei de criação, a escolaridade e a carga horária de cada cargo.

[`cargos` em "Cargos"; anel nas pílulas de tipo em "tipo"; na coluna "Lei de criação" em "lei"; tabela inteira em "cada".]

**09 — Unidades**
> Em Unidades, a estrutura da Defensoria. No organograma, você arrasta uma unidade para mudar a subordinação, e nada muda antes de você salvar.

[`unidades` em "Unidades"; anel em "Ver organograma" em "organograma" e troca para `organograma`; anel na frase "Arraste uma
unidade…" em "arrasta"; na caixa DPG em "subordinação"; em "Nenhuma alteração pendente" + botão Salvar em "salvar".]

**10 — Desligamentos**
> Em Desligamentos, cada saída aparece com a causa, a data e o ato, com filtros por causa, por período e por situação.

[`desligamentos` em "Desligamentos"; tabela em "saída"; pílulas de causa em "filtros"; datas "a partir de / até" em "período";
pílulas Todos/Vigentes/Anulados em "situação".]

**11 — Publicações**
> E em Publicações ficam as portarias, resoluções e editais, com a indicação de quais já estão ligados a algum servidor.

[`publicacoes` em "Publicações"; tabela em "portarias"; anel no selo "Vinculada" em "ligados".]

**12 — Fecho**
> Polaris. Cada servidor e cada ato, num só lugar.

[Fecho de marca: "Polaris" em "Polaris"; pode passar `servidores` e `publicacoes` ao fundo em "servidor"/"ato".]

---
Correções de português/escolhas: "acesso único" (o botão diz "Entrar com Keycloak"; a fala não cita o nome técnico).
"o ato" na movimentação: o campo é opcional na tela ("Ato (opcional)").

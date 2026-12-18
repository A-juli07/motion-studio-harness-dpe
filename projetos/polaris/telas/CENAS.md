# Cenas do Polaris — capturas por fala

Todas as capturas são desktop 1440×900 @2x (`assets/<cena>/full.png` + `boxes.json`), sem camadas (`camadas: []`).
Caixas = ids em `boxes.json` (coordenadas na tela 1440×900). Palavra = palavra da fala em que a troca/destaque entra (`q(fala, palavra)`).
Ordem das telas = ordem do menu do sistema. Dados fictícios.

| Fala | Cena (na ordem) | Entra na palavra | Destaque (ring) → palavra |
|---|---|---|---|
| 01_abertura | — (marca: "Polaris" + brasão DPE-RR; o sistema não tem logo próprio) | Polaris | — |
| 02_acesso | `login` | entrar | `sso` → acesso; clique em `sso` → clique; (`logo`, `cartao` disponíveis) |
| 02_acesso | `servidores` | sistema | — |
| 03_servidores | `servidores` | (continua) | `chips_tipo` → membros; `stats` → totais; `busca` → busca (alt.: `tabela`, `linha0`, `chips_situacao`) |
| 04_cadastro | `servidores` | (continua) | `novo` → cadastro |
| 04_cadastro | `cadastro_cpf` | cinco | `etapas` → cinco; `cpf` → CPF; `cpf_liberado` → confere (alt.: `bt_verificar`) |
| 04_cadastro | `cadastro_tipo` | escolhe | `tipos` → escolhe; `tipo_efetivo` → tipo (alt.: `etapas` mostra a etapa 1 concluída) |
| 05_ficha | `ficha_topo` | ficha | `cabecalho_ficha` → ficha; `dados_pessoais` → pessoais; `endereco` → endereço (alt.: `complementares`, `dados_funcionais`) |
| 05_ficha | `ficha_documentos` | documentos | `documentos` → documentos; `formacao` → formação; zoom em `documentos` (botões Editar/Cadastrar) → edita |
| 06_vida_funcional | `ficha_funcional` | abaixo | `prov_tabela` → cargo (posse e exercício estão na mesma linha); `lot_tabela` → lotação; `bt_hist_prov` + `bt_hist_lot` → histórico |
| 07_movimentar | `ficha_funcional` | (continua) | `bt_mov_lotacao` → mudar |
| 07_movimentar | `mov_busca` | própria | `campo_lotacao` → unidade; `opcoes` → destino |
| 07_movimentar | `mov_escolhida` | data | `campo_lotacao` (NDC escolhida); `data` → data; `ato` → ato (alt.: `modal`, `bt_movimentar`) |
| 07_movimentar | `ficha_funcional` | Nomear | `bt_comissao` → Nomear; `bt_funcao` → designar |
| 07_movimentar | `ficha_topo` | desligar | `bt_desligar` → desligar |
| 08_cargos | `cargos` | Cargos | `chips_tipo` → tipo; `col_lei` (cabeçalho "Lei de criação") → lei; `tabela` → cada |
| 09_unidades | `unidades` | Unidades | `tabela` → estrutura; `ver_org` → organograma |
| 09_unidades | `organograma` | organograma (logo depois do ring em `ver_org`) | `dica_org` (frase "Arraste uma unidade…") → arrasta; `no_dpg` → subordinação; `pendente` + `bt_salvar` → salvar (alt.: `area_org`, `bt_expandir`) |
| 10_desligamentos | `desligamentos` | Desligamentos | `tabela` → saída; `chips_causa` → filtros; `periodo` → período; `chips_situacao` → situação |
| 11_publicacoes | `publicacoes` | Publicações | `tabela` → portarias; `vinculada0` (selo "Vinculada" da 1ª linha) → ligados (alt.: `busca`, `novo`) |
| 12_fecho | — (marca) ou `servidores`/`publicacoes` ao fundo | Polaris | — |

## Observações para a montagem
- `mov_busca` e `mov_escolhida` têm o fundo escurecido do modal sobre a ficha rolada na mesma posição de `ficha_funcional`
  (a troca `ficha_funcional` → `mov_busca` só escurece o fundo e faz o modal aparecer).
- `ficha_topo`, `ficha_documentos` e `ficha_funcional` são a mesma página em três alturas de rolagem (um "scroll" entre elas funciona).
- Chips (`chips_*`), `stats` e `periodo` são a linha inteira (largura do conteúdo); o ring fica largo — usar como faixa.
- Os campos de data aparecem como `dd/mm/yyyy` (o headless não traduz "aaaa"); em produção o Chrome pt-BR mostra `dd/mm/aaaa`.
- O nome no cabeçalho da ficha quebrava em duas linhas com nome comprido: a servidora principal é "Ana Lacerda".

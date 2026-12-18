// Telas reais do Polaris (frontend Next.js do polaris-frontend + API falsa com fixtures fictícias).
//   sh projetos/polaris/telas/subir.sh          (Next em localhost:3020, API falsa em :8792)
//   LANG=pt_BR.UTF-8 node telas/capture.mjs projetos/polaris [cena…]   (LANG: campos de data em dd/mm)
export { ACOES } from './acoes.mjs';

export const BASE = 'http://localhost:3020';
export const COOKIES = [{ name: 'api_token', value: 'token-ficticio' }];
export const PUBLICAS = ['login'];
export const AGORA = '2026-11-30T09:00:00-04:00';
export const FASE_ANIMACAO = 3000;

const FICHA = '/rh/vinculos/ccccccc1-0000-4000-8000-000000000001';
// url real do sistema -> nome da página
export const ROTAS = {
  '/auth/login': 'login',
  '/rh/vinculos': 'vinculos',
  '/rh/vinculos/novo': 'vinculo_novo',
  [FICHA]: 'ficha',
  '/rh/cargos': 'cargos',
  '/rh/unidades': 'unidades',
  '/rh/unidades/arvore': 'organograma',
  '/rh/desligamentos': 'desligamentos',
  '/rh/publicacoes': 'publicacoes',
};

// caixas: blocos marcados pela ação `marcar` (data-cx), ver acoes.mjs
const C = id => ({ id, sel: `[data-cx="${id}"]` });
const L = (id, sel, extra = {}) => ({ id, sel, ...extra });

export const CENAS = {
  // fala 02 — acesso: só o botão do acesso único (Keycloak)
  login: { pag: 'login', modo: 'desktop', camadas: [],
    caixas: [L('sso', 'form button'), L('cartao', 'form', {}), L('logo', 'img')] },
  // fala 03 — Servidores
  servidores: { pag: 'vinculos', modo: 'desktop', acoes: ['marcar'], camadas: [],
    caixas: [C('stats'), C('chips_tipo'), C('chips_situacao'), C('busca'), C('tabela'), C('linha0'), C('novo')] },
  // fala 04 — cadastro de vínculo em 5 etapas
  cadastro_cpf: { pag: 'vinculo_novo', modo: 'desktop', acoes: ['cpf_digitar', 'cpf_verificar', 'marcar'], camadas: [],
    caixas: [C('etapas'), C('cpf'), C('bt_verificar'), C('cpf_liberado'), C('bt_continuar')] },
  cadastro_tipo: { pag: 'vinculo_novo', modo: 'desktop', acoes: ['cpf_digitar', 'cpf_verificar', 'continuar', 'tipo_efetivo', 'marcar'], camadas: [],
    caixas: [C('etapas'), C('tipos'), C('tipo_efetivo'), C('bt_continuar')] },
  // fala 05 — ficha: topo, depois documentos e formação
  ficha_topo: { pag: 'ficha', modo: 'desktop', acoes: ['marcar'], camadas: [],
    caixas: [C('cabecalho_ficha'), C('dados_pessoais'), C('dados_funcionais'), C('complementares'), C('endereco'), C('bt_estabilizacao'), C('bt_mov_cargo'), C('bt_desligar')] },
  ficha_documentos: { pag: 'ficha', modo: 'desktop', acoes: ['marcar', 'rolar_documentos'], camadas: [],
    caixas: [C('documentos'), C('formacao')] },
  // fala 06 — vida funcional
  ficha_funcional: { pag: 'ficha', modo: 'desktop', acoes: ['marcar', 'rolar_comissao'], camadas: [],
    caixas: [C('comissao'), C('prov_tabela'), C('lot_tabela'), C('bt_hist_prov'), C('bt_hist_lot'), C('bt_mov_lotacao'), C('bt_comissao'), C('bt_funcao')] },
  // fala 07 — movimentar lotação (modal aberto sobre a ficha rolada até Provimento/Lotação)
  mov_busca: { pag: 'ficha', modo: 'desktop', acoes: ['marcar', 'rolar_comissao', 'abrir_mov_lotacao', 'lotacao_digitar', 'espera', 'marcar'], camadas: [],
    caixas: [C('modal'), C('campo_lotacao'), C('opcoes')] },
  mov_escolhida: { pag: 'ficha', modo: 'desktop', acoes: ['marcar', 'rolar_comissao', 'abrir_mov_lotacao', 'lotacao_digitar', 'espera', 'lotacao_escolher_ndc', 'marcar'], camadas: [],
    caixas: [C('modal'), C('campo_lotacao'), L('data', '[role=dialog] input[type=date]'), L('ato', '[role=dialog] input[placeholder^="Selecione o ato"]'), C('bt_movimentar')] },
  // fala 08 — Cargos
  cargos: { pag: 'cargos', modo: 'desktop', acoes: ['marcar'], camadas: [],
    caixas: [C('chips_tipo'), C('busca'), C('tabela'), C('novo'), L('col_lei', '[data-cx="tabela"] *', { txt: 'LEI DE CRIA' })] },
  // fala 09 — Unidades e organograma
  unidades: { pag: 'unidades', modo: 'desktop', acoes: ['marcar'], camadas: [],
    caixas: [C('chips_tipo'), C('chips_comarca'), C('tabela'), C('ver_org'), C('novo')] },
  organograma: { pag: 'organograma', modo: 'desktop', acoes: ['org_centralizar', 'marcar'], camadas: [],
    caixas: [C('dica_org'), C('area_org'), C('no_dpg'), C('pendente'), C('bt_salvar'), C('bt_expandir')] },
  // fala 10 — Desligamentos
  desligamentos: { pag: 'desligamentos', modo: 'desktop', acoes: ['marcar'], camadas: [],
    caixas: [C('chips_causa'), C('chips_situacao'), C('periodo'), C('tabela')] },
  // fala 11 — Publicações
  publicacoes: { pag: 'publicacoes', modo: 'desktop', acoes: ['marcar'], camadas: [],
    caixas: [C('busca'), C('tabela'), C('vinculada0'), C('novo')] },
};

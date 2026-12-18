// Telas reais do ATLAS para a apresentação dos módulos (16:9). Usa o MESMO servidor do projeto atlas:
//   sh projetos/atlas/telas/subir.sh   (Next em localhost:3010; API falsa = telas/serve.mjs com as fixtures de
//   projetos/atlas/telas/fixtures*.json — as fixtures novas desta apresentação também ficam lá)
export { ACOES } from './acoes.mjs';

export const BASE = 'http://localhost:3010';
export const COOKIES = [{ name: 'siga_token', value: 'token-ficticio' }];
export const PUBLICAS = ['login', 'transparencia', 'transparencia_licitacoes', 'transparencia_contratos', 'transparencia_empenhos'];
export const AGORA = '2026-11-30T15:00:00-04:00';
export const FASE_ANIMACAO = 3000;

// url real do sistema -> nome da página (cada agente acrescenta as suas)
export const ROTAS = {
  '/login': 'login',
  '/': 'inicio',
  '/patrimonio': 'pat_painel',
  '/patrimonio/cadastro/bens': 'pat_bens',
  '/patrimonio/cadastro/imoveis': 'pat_imoveis',
  '/patrimonio/cadastro/localizacoes': 'pat_localizacoes',
  '/patrimonio/inventario': 'pat_inventarios',
  '/patrimonio/inventario/7': 'pat_inventario',
  '/patrimonio/inventario/7/conferencias': 'pat_conferencias',
  '/patrimonio/depreciacao': 'pat_depreciacao',
  '/patrimonio/relatorios': 'pat_relatorios',
  '/patrimonio/cadastro/localizacoes/5': 'pat_localizacao',
  '/patrimonio/almoxarifado': 'alm_painel',
  '/patrimonio/almoxarifado/materiais': 'alm_materiais',
  '/patrimonio/almoxarifado/movimentacoes': 'alm_movimentacoes',
  '/patrimonio/almoxarifado/relatorio': 'alm_relatorio',
  '/patrimonio/solicitacao': 'sol_painel',
  '/patrimonio/solicitacao/novo': 'sol_novo',
  '/patrimonio/solicitacao/historico': 'sol_historico',
  '/patrimonio/solicitacao/pendentes': 'sol_pendentes',
  '/compliance-pntp': 'sirius',
  '/compliance-pntp/avaliacao': 'sirius_avaliacoes',
  '/compliance-pntp/avaliacao/12': 'sirius_avaliacao12',
  '/radar-contratacoes/processo-sei': 'radar_sei',
  '/transparencia': 'transparencia',
  '/transparencia/licitacoes': 'transparencia_licitacoes',
  '/transparencia/contratos': 'transparencia_contratos',
  '/transparencia/empenhos': 'transparencia_empenhos',
  '/radar-contratacoes': 'pca_painel',
  '/radar-contratacoes/itens': 'pca_itens',
  '/radar-contratacoes/unidades': 'pca_unidades',
  '/radar-contratacoes/calendario': 'pca_calendario',
  '/radar-contratacoes/prorrogacoes': 'pca_prorrogacoes',
  '/radar-contratacoes/alertas': 'pca_alertas',
  '/contratos/termos-cooperacao': 'termos',
  '/contratos': 'ctr_painel',
  '/contratos/lista?situacao=vigentes': 'ctr_lista',
  '/contratos/41?aba=financeiro': 'ctr_financeiro',
  '/contratos/41?aba=fiscalizacao': 'ctr_fiscalizacao',
  '/contratos/41?aba=eventos': 'ctr_eventos',
  '/contratos/41': 'ctr_detalhe',
  '/convenios': 'conv_painel',
  '/convenios/lista': 'conv_lista',
  '/convenios/7': 'conv_detalhe',
  '/contabilidade/baixas': 'cont_baixas',
};

const L = (id, sel, extra = {}) => ({ id, sel, ...extra });

export const CENAS = {
  inicio_d: { pag: 'inicio', modo: 'desktop', camadas: [], caixas: [L('atalhos', 'section[aria-labelledby="titulo-acesso-rapido"]'), L('saudacao', 'main h1')] },
  // fala 4: Patrimônio — painel, bens, imóveis (mapa), inventário/conferências, depreciação por conta, termo por local
  pat_painel: { pag: 'pat_painel', modo: 'desktop', camadas: [],
    caixas: [L('kpis', 'section[aria-label="Indicadores patrimoniais"]'), L('inventario', 'section[aria-labelledby="titulo-inventario"]'), L('barra', '[role=progressbar]')] },
  pat_bens: { pag: 'pat_bens', modo: 'desktop', camadas: [], caixas: [L('l0', 'tbody tr', { n: 0 })] },
  pat_imoveis: { pag: 'pat_imoveis', modo: 'desktop', acoes: ['pat_mapa_tiles', 'pat_rolar_mapa', 'espera'], camadas: [],
    caixas: [L('mapa', '.leaflet-container'), L('resumo', 'section[aria-label="Resumo dos imóveis filtrados"]')] },
  pat_conferencias: { pag: 'pat_conferencias', modo: 'desktop', camadas: [],
    caixas: [L('totais', 'section[aria-label="Totais das Conferências"]'), L('tabela', 'main table')] },
  pat_depreciacao: { pag: 'pat_relatorios', modo: 'desktop', acoes: ['pat_rolar_depreciacao'], camadas: [],
    caixas: [L('tabela', 'main section:last-of-type table'), L('total', 'main section:last-of-type tfoot')] },
  pat_termo: { pag: 'pat_localizacao', modo: 'desktop', camadas: [],
    caixas: [L('termo', 'a[href*="termo-responsabilidade"]'), L('resp', 'section[aria-labelledby="dados-responsavel"]')] },
  // fala 7: Almoxarifado
  alm_painel: { pag: 'alm_painel', modo: 'desktop', camadas: [],
    caixas: [L('kpis', 'section[aria-label="Indicadores do Almoxarifado"]'), L('movs', 'section[aria-labelledby="ultimas-movimentacoes"]')] },
  alm_materiais: { pag: 'alm_materiais', modo: 'desktop', camadas: [], caixas: [L('saldo', 'thead th:nth-child(4)'), L('tabela', 'main table')] },
  alm_relatorio: { pag: 'alm_relatorio', modo: 'desktop', camadas: [], caixas: [L('tabela', 'main table')] },
  // fala 8: Solicitações (o select de tipo fica como no sistema: sem a ação que o abre em lista)
  sol_novo: { pag: 'sol_novo', modo: 'desktop', vp: { width: 1440, height: 900 }, acoes: ['sol_tipo_material', 'sol_preencher_material'], camadas: [],
    caixas: [L('tipo', '#tipo'), L('item', '#item_0')] },
  sol_painel: { pag: 'sol_painel', modo: 'desktop', acoes: ['sol_painel_pendentes'], camadas: [],
    caixas: [L('kpis', 'section[aria-label="Indicadores de Solicitações"]'), L('fila', 'section[aria-labelledby="fila-decisao"]'), L('tipos', 'section[aria-labelledby="por-tipo"]')] },
  sol_historico: { pag: 'sol_historico', modo: 'desktop', acoes: ['sol_so_historico'], camadas: [], caixas: [L('resultado', 'thead th:last-child'), L('tabela', 'main table')] },
  // fala 5: Contratos — painel (com os 3 quadros separados), lista, financeiro (empenhos e pagamentos), fiscalização, aditivos
  ctr_painel: { pag: 'ctr_painel', modo: 'desktop', acoes: ['ctr_quadros'], camadas: [],
    caixas: [L('kpis', 'section[aria-label="Indicadores de Contratos"]'), L('quadros', 'section[aria-labelledby="situacao-contratos"]')] },
  ctr_lista: { pag: 'ctr_lista', modo: 'desktop', camadas: [], caixas: [L('a0', 'main article', { n: 0 }), L('a1', 'main article', { n: 1 })] },
  ctr_financeiro: { pag: 'ctr_financeiro', modo: 'desktop', camadas: [],
    caixas: [L('resumo', 'dl[aria-label="Resumo do Contrato"]'), L('abas', 'nav[aria-label="Seções do Contrato"]'), L('empenhos', 'main section', { n: 0 })] },
  ctr_fiscalizacao: { pag: 'ctr_fiscalizacao', modo: 'desktop', camadas: [], caixas: [L('mes', 'main article', { n: 0 })] },
  ctr_eventos: { pag: 'ctr_eventos', modo: 'desktop', camadas: [], caixas: [L('e0', 'main article', { n: 0 }), L('e1', 'main article', { n: 1 })] },
  // fala 6: Convênios
  conv_painel: { pag: 'conv_painel', modo: 'desktop', camadas: [], caixas: [L('kpis', 'section[aria-label="Indicadores de Convênios"]')] },
  conv_lista: { pag: 'conv_lista', modo: 'desktop', camadas: [], caixas: [L('chips', 'nav[aria-label="Filtrar convênios por situação"]'), L('tabela', 'main table')] },
  conv_detalhe: { pag: 'conv_detalhe', modo: 'desktop', camadas: [], caixas: [L('dados', 'section[aria-labelledby="dados"]')] },
  // fala 12: Contabilidade
  cont_baixas: { pag: 'cont_baixas', modo: 'desktop', camadas: [], caixas: [L('resumo', 'section[aria-label="Resumo das Baixas Contábeis"]'), L('tabela', 'main table')] },
  // fala 9: Portal da Transparência (público, sem login)
  tra_inicio: { pag: 'transparencia', modo: 'desktop', camadas: [],
    caixas: [L('lic', 'a[href^="/transparencia/"].rounded-xl', { n: 0 }), L('ctr', 'a[href^="/transparencia/"].rounded-xl', { n: 1 }), L('emp', 'a[href^="/transparencia/"].rounded-xl', { n: 2 })] },
  tra_lic: { pag: 'transparencia_licitacoes', modo: 'desktop', camadas: [], caixas: [L('busca', 'input[name=busca]'), L('a0', 'main article', { n: 0 })] },
  tra_ctr: { pag: 'transparencia_contratos', modo: 'desktop', camadas: [], caixas: [L('busca', 'main form'), L('a0', 'main article', { n: 0 }), L('a1', 'main article', { n: 1 })] },
  tra_emp: { pag: 'transparencia_empenhos', modo: 'desktop', camadas: [], caixas: [L('busca', 'input[name=busca]'), L('a0', 'main article', { n: 0 })] },
  // fala 11: Radar — painel do PCA, itens, unidades, calendário, prorrogações, alertas (e o processo SEI já capturado)
  pca_painel: { pag: 'pca_painel', modo: 'desktop', camadas: [],
    caixas: [L('cartoes', 'main section', { n: 0 }), L('c0', 'main section > article', { n: 0 }), L('c1', 'main section > article', { n: 1 }), L('c2', 'main section > article', { n: 2 })] },
  pca_menu: { pag: 'pca_painel', modo: 'desktop', acoes: ['pca_menu'], camadas: [],
    caixas: [...[1, 2, 3, 4, 5, 6, 7].map(i => L('s' + i, '#menu-modulos a[href^="/radar-contratacoes"]', { n: i }))] },
  pca_itens: { pag: 'pca_itens', modo: 'desktop', camadas: [], caixas: [L('i0', 'main a[href^="/radar-contratacoes/itens/"]', { n: 0 })] },
  pca_unidades: { pag: 'pca_unidades', modo: 'desktop', camadas: [], caixas: [L('u0', 'main a[href*="unidade="]', { n: 0 })] },
  pca_calendario: { pag: 'pca_calendario', modo: 'desktop', camadas: [], caixas: [L('nov', 'main section > a', { n: 10 })] },
  pca_prorrogacoes: { pag: 'pca_prorrogacoes', modo: 'desktop', camadas: [], caixas: [L('p0', 'main a, main article', { n: 0 })] },
  pca_alertas: { pag: 'pca_alertas', modo: 'desktop', camadas: [], caixas: [L('a0', 'main section > a', { n: 0 }), L('a1', 'main section > a', { n: 1 })] },
  // telas já prontas no projeto atlas (mesmas fixtures)
  login_d: { pag: 'login', modo: 'desktop', camadas: [],
    caixas: [L('sso', 'main button', { txt: 'Entrar com acesso' }), L('dpe', 'main img')] },
  menu_d: { pag: 'inicio', modo: 'desktop', vp: { width: 1600, height: 1000 }, camadas: [],
    caixas: [L('sidebar', 'aside'), L('atalhos', 'section[aria-labelledby="titulo-acesso-rapido"]'), L('saudacao', 'main h1'),
      ...['Patrim', 'Contratos', 'Conv', 'Almoxarifado', 'Solicita', 'Transpar', 'S\u00edrius', 'Radar', 'Contabilidade'].map((t, i) =>
        L('m' + i, 'aside a', { txt: t })) ] },
  sirius_d: { pag: 'sirius', modo: 'desktop', acoes: ['espera'], camadas: [],
    caixas: [L('indice', 'section[aria-label^="Índice ponderado"]'), L('numeros', 'section.mt-6.grid')] },
  sirius_12: { pag: 'sirius_avaliacao12', modo: 'desktop', acoes: ['espera'], camadas: [],
    caixas: [L('pdf', 'button[aria-busy]'), L('resumo', 'dl.mt-3')] },
  radar_d: { pag: 'radar_sei', modo: 'desktop', acoes: ['radar_numero', 'radar_modalidade', 'radar_consultar', 'espera'], camadas: [],
    caixas: [L('cabecalho', 'section.grid'), L('fase', 'section.space-y-4')] },
  radar_tl: { pag: 'radar_sei', modo: 'desktop', acoes: ['radar_numero', 'radar_modalidade', 'radar_consultar', 'espera', 'radar_rolar_linha'], camadas: [],
    caixas: [L('fases', 'ol.mt-5 > li', { n: 3 })] },
  termos_d: { pag: 'termos', modo: 'desktop', camadas: [],
    caixas: [L('tabela', '[role="region"][aria-label="Termos de cooperação"]')] },
};

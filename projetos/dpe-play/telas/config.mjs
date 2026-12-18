// Telas reais do DPE Play: o Django do commit no ar (main 9eb638d, em src/COMMIT) rodando local na :8005,
// com o banco SQLite criado pelas migrações e pelo conteúdo inicial do próprio repositório.
// Suba antes: sh projetos/dpe-play/telas/subir.sh
export { ACOES } from './acoes.mjs';

export const BASE = 'http://localhost:8005';
// dia fictício das telas: o "Desafio do dia" do Termo depende da data (30/11/2026 = ACESSO)
export const AGORA = '2026-11-30T10:00:00-04:00';
// animações paradas depois de terminarem (virada das letras do Termo, balão da Nicole, entrada da ficha)
export const FASE_ANIMACAO = 3000;

// url real do sistema -> nome da página. O totem abre com ?mouse=1 (modo de teste do próprio jogo: o ponteiro
// faz o papel da mão, porque a câmera/MediaPipe não roda no headless) e dwellMs=6000 (resposta em 6 s, para o
// anel de permanência aparecer pela metade; navegação e escolhas rápidas continuam em 1,5 s, como no totem).
export const ROTAS = {
  '/': 'portal',
  '/dpe-play/?mouse=1&dwellMs=6000': 'totem',
  '/balcao/': 'balcao',
  '/termo/': 'termo',
};

const L = (id, sel, extra = {}) => ({ id, sel, ...extra });

// caixas dos jogos do totem
const T_TOPO = [L('bolha', '#bubble'), L('nicole', '.host__panel'), L('placar', '.topbar__right')];

export const CENAS = {
  // ---------- página inicial ----------
  portal_topo: { pag: 'portal', modo: 'desktop', camadas: [],
    caixas: [L('logo', '.portal-hero__logo'), L('lead', '.portal-hero__lead'), L('fatos', '.portal-hero__facts'), L('totem_nav', '.portal-hero__facts li', { n: 2 })] },
  portal_jogos: { pag: 'portal', modo: 'desktop', acoes: ['portal_jogos'], camadas: [],
    caixas: [L('j1', '.games > li', { n: 0 }), L('j2', '.games > li', { n: 1 }), L('j3', '.games > li', { n: 2 }),
      L('tags1', '.games > li:nth-child(1) .game__tags'), L('tags2', '.games > li:nth-child(2) .game__tags'), L('tags3', '.games > li:nth-child(3) .game__tags')] },
  portal_m: { pag: 'portal', modo: 'mobile', camadas: [], caixas: [L('logo', '.portal-hero__logo'), L('fatos', '.portal-hero__facts')] },
  portal_jogos_m: { pag: 'portal', modo: 'mobile', acoes: ['portal_jogos'], camadas: [], caixas: [L('j1', '.games > li', { n: 0 })] },

  // ---------- Em Busca dos Direitos (totem) ----------
  totem_menu: { pag: 'totem', modo: 'desktop', acoes: ['t_menu_mao'], camadas: [],
    caixas: [...T_TOPO, L('quiz', '[data-game=quiz]'), L('match', '[data-game=match]'), L('hunt', '[data-game=hunt]'), L('menu', '.menu')] },
  totem_quiz_mira: { pag: 'totem', modo: 'desktop', acoes: ['t_quiz', 't_mira_b', 't_mira_espera', 'congelar'], camadas: [],
    caixas: [...T_TOPO, L('resp_a', '#quiz-answers .answer', { n: 0 }), L('resp_b', '#quiz-answers .answer', { n: 1 }), L('resp_c', '#quiz-answers .answer', { n: 2 }), L('respostas', '#quiz-answers')] },
  totem_quiz_ok: { pag: 'totem', modo: 'desktop', acoes: ['t_quiz', 't_resp_b', 'espera', 'congelar'], camadas: [],
    caixas: [...T_TOPO, L('resp_b', '#quiz-answers .answer', { n: 1 }), L('respostas', '#quiz-answers')] },
  totem_quiz_fim: { pag: 'totem', modo: 'desktop', acoes: ['t_quiz', 't_quiz_todo', 'espera', 'congelar'], camadas: [],
    caixas: [...T_TOPO, L('placar_fim', '.score'), L('botoes', '.result-actions')] },
  totem_match_mira: { pag: 'totem', modo: 'desktop', acoes: ['t_match', 't_sit_remedio', 't_mira_saude'], camadas: [],
    caixas: [...T_TOPO, L('situacoes', '#match-situations'), L('servicos', '#match-services'), L('remedio', '#match-situations .is-selected'), L('saude', '[data-service="Saúde Pública"]')] },
  totem_match_pares: { pag: 'totem', modo: 'desktop',
    acoes: ['t_match', 't_sit_remedio', 't_serv_saude', 't_sit_escola', 't_serv_infancia', 't_sit_acordo', 't_serv_conc', 'espera', 'congelar'], camadas: [],
    caixas: [...T_TOPO, L('situacoes', '#match-situations'), L('servicos', '#match-services')] },
  totem_hunt: { pag: 'totem', modo: 'desktop', acoes: ['t_hunt', 't_mira_mae'], camadas: [],
    caixas: [...T_TOPO, L('cenario', '#hunt-scene'), L('mae', '#hunt-scene .char')] },
  totem_hunt_q: { pag: 'totem', modo: 'desktop', acoes: ['t_hunt', 't_abre_mae', 'espera', 'congelar'], camadas: [],
    caixas: [...T_TOPO, L('respostas', '#hunt-answers')] },
  totem_hunt_ok: { pag: 'totem', modo: 'desktop', acoes: ['t_hunt', 't_abre_mae', 't_resp_certa_hunt', 'espera', 'congelar'], camadas: [],
    caixas: [...T_TOPO, L('respostas', '#hunt-answers'), L('continuar', '#hunt-continue')] },

  // ---------- Balcão da Defensoria ----------
  balcao_titulo: { pag: 'balcao', modo: 'desktop', acoes: ['b_nome'], camadas: [],
    caixas: [L('titulo', '#title h1'), L('form', '#f-start'), L('comecar', '#f-start .go')] },
  balcao_marta: { pag: 'balcao', modo: 'desktop', acoes: ['b_nome', 'b_comecar', 'espera', 'b_marta_2'], camadas: [],
    caixas: [L('marta', '#tourCard')] },
  balcao_painel: { pag: 'balcao', modo: 'desktop', acoes: ['b_nome', 'b_comecar', 'espera', 'b_marta_fim'], camadas: [],
    caixas: [L('hero', '.hmain .hero'), L('fila', '.hmain .queue'), L('missoes', '#hubm'), L('indicadores', '#pills'), L('abrir', '.hmain .hero [data-act=start]')] },
  balcao_fala: { pag: 'balcao', modo: 'desktop', acoes: ['b_nome', 'b_comecar', 'espera', 'b_marta_fim', 'b_abrir', 'b_espera'], camadas: [],
    caixas: [L('balao', '#bubble'), L('pessoa', '#person'), L('solar', '#solar'), L('carimbos', '#stamps')] },
  balcao_pergunta: { pag: 'balcao', modo: 'desktop',
    acoes: ['b_nome', 'b_comecar', 'espera', 'b_marta_fim', 'b_abrir', 'b_espera', 'b_continuar', 'b_continuar', 'b_continuar', 'b_perg_pai', 'b_espera'], camadas: [],
    caixas: [L('balao', '#bubble'), L('perguntas', '#iv'), L('solar', '#solar'), L('nova', '.chk .new')] },
  balcao_ruim: { pag: 'balcao', modo: 'desktop',
    acoes: ['b_nome', 'b_comecar', 'espera', 'b_marta_fim', 'b_abrir', 'b_espera', 'b_continuar', 'b_continuar', 'b_continuar', 'b_perg_ruim', 'b_espera'], camadas: [],
    caixas: [L('balao', '#bubble'), L('perguntas', '#iv'), L('aviso', '#res .result'), L('indicadores', '#pills')] },
  balcao_ficha: { pag: 'balcao', modo: 'desktop',
    acoes: ['b_nome', 'b_comecar', 'espera', 'b_marta_fim', 'b_abrir', 'b_espera', 'b_continuar', 'b_continuar', 'b_continuar', 'b_perg_pai', 'b_espera', 'b_marcar'], camadas: [],
    caixas: [L('solar', '#solar'), L('triagem', '.chk'), L('carimbos', '#stamps'), L('conciliar', '#stamps [data-d=B]')] },
  balcao_carimbo: { pag: 'balcao', modo: 'desktop',
    acoes: ['b_nome', 'b_comecar', 'espera', 'b_marta_fim', 'b_abrir', 'b_espera', 'b_continuar', 'b_continuar', 'b_continuar', 'b_perg_pai', 'b_espera', 'b_marcar', 'b_carimbo', 'b_espera', 'b_topo'], camadas: [],
    caixas: [L('solar', '#solar'), L('carimbo', '#ink'), L('balao', '#bubble'), L('resultado', '#res .result'), L('indicadores', '#pills')] },
  balcao_resultado: { pag: 'balcao', modo: 'desktop',
    acoes: ['b_nome', 'b_comecar', 'espera', 'b_marta_fim', 'b_abrir', 'b_espera', 'b_continuar', 'b_continuar', 'b_continuar', 'b_perg_pai', 'b_espera', 'b_marcar', 'b_carimbo', 'b_espera', 'b_rolar_resultado'], camadas: [],
    caixas: [L('resultado', '#res .result'), L('solar', '#solar')] },
  balcao_manual: { pag: 'balcao', modo: 'desktop', acoes: ['b_nome', 'b_comecar', 'espera', 'b_marta_fim', 'b_manual'], camadas: [],
    caixas: [L('manual', '#modal')] },
  balcao_fala_m: { pag: 'balcao', modo: 'mobile', acoes: ['b_nome', 'b_comecar', 'espera', 'b_marta_fim', 'b_abrir', 'b_espera'], camadas: [], caixas: [] },

  // ---------- Termo da Defensoria ----------
  termo_ajuda: { pag: 'termo', modo: 'desktop', camadas: [], caixas: [L('ajuda', '#dHelp')] },
  termo_pista: { pag: 'termo', modo: 'desktop', acoes: ['te_fechar_ajuda'], camadas: [],
    caixas: [L('ficha', '.ficha'), L('pista', '#q'), L('grade', '#grid'), L('teclado', '#kb'), L('modos', '#mDia')] },
  termo_jogo: { pag: 'termo', modo: 'desktop', acoes: ['te_fechar_ajuda', 'te_prazos', 'te_espera', 'te_acordo', 'te_espera', 'te_ace'], camadas: [],
    caixas: [L('pista', '#q'), L('grade', '#grid'), L('teclado', '#kb')] },
  termo_fim: { pag: 'termo', modo: 'desktop', acoes: ['te_fechar_ajuda', 'te_prazos', 'te_espera', 'te_acordo', 'te_espera', 'te_acesso', 'te_espera'], camadas: [],
    caixas: [L('fim', '#dEnd'), L('palavra', '#eWord'), L('saiba', '#eInfo')] },
  termo_m: { pag: 'termo', modo: 'mobile', acoes: ['te_fechar_ajuda', 'te_prazos', 'te_espera', 'te_toque_acordo', 'te_espera'], camadas: [],
    caixas: [L('grade', '#grid'), L('teclado', '#kb')] },
};

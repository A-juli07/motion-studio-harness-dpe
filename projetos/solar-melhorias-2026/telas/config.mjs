// Telas reais do SOLAR (templates Django do solar-backend main 445d61a7b, tag 25.010.1-rr8, em produção) renderizadas
// com telas/django/render.py + contexto.py fictício; /static real e API respondida por fixtures (telas/serve.mjs na :8793).
// Suba antes: sh projetos/solar-melhorias-2026/telas/subir.sh
export { ACOES } from './acoes.mjs';

export const BASE = 'http://127.0.0.1:8793';
// dia e hora fictícios das telas (os mesmos do contexto.py e das fixtures): congela o relógio do navegador
export const AGORA = '2026-11-24T09:00:00-04:00';
// fase (ms) em que as animações CSS ficam paradas na captura (o sol do tema gira)
export const FASE_ANIMACAO = 3000;

// url real do sistema -> pages/<nome>.html (o caminho real faz as URLs relativas do JS funcionarem)
export const ROTAS = {
  '/atendimento/agendamento/calendario/': 'calendario',
  '/atendimento/261124000123/': 'atender',
  '/suporte/': 'suporte',
  '/atendimento/recepcao/marcados/261124000123/': 'recepcao',
  '/atendimento/261124000123/historico-atendimento/': 'doc_historico',
  '/atendimento/recepcao/marcados/261124000140/carta-convite/': 'doc_carta',
  '/atendimento/261124000123/atender/tab/historico/': 'atender_historico',
};

const L = (id, sel, extra = {}) => ({ id, sel, ...extra });

export const CENAS = {
  // calendário de agendamentos (totais do mês, cor por situação, atendimentos realizados)
  cal_d: { pag: 'calendario', modo: 'desktop', camadas: [],
    caixas: [L('totais', '.sl-agenda-totais'), L('grade', '.sl-agenda-grade'), L('filtros', '.sl-agenda-filtros'),
      L('realizado', '.sl-agenda-estado-realizados'), L('pauta', 'td.sl-agenda-pauta'), L('mes', '.sl-agenda-mes')] },
  // atendimento: cartão do assistido com os botões Copiar
  atd_d: { pag: 'atender', modo: 'desktop', camadas: [],
    caixas: [L('requerente', '.sl-atd-pessoa', { n: 0 }), L('requerido', '.sl-atd-requerido'), L('heroi', '.sl-heroi-atendimento'),
      L('cp_nome', '.sl-atd-pessoa .btn-copiar[title="Copiar nome"]'), L('cp_cpf', '.sl-atd-pessoa .btn-copiar[title="Copiar CPF"]'),
      L('cp_tel', '.sl-atd-pessoa .btn-copiar[title="Copiar telefone"]')] },
  atd_copiou: { pag: 'atender', modo: 'desktop', acoes: ['atd_copiou_cpf'], camadas: [],
    caixas: [L('requerente', '.sl-atd-pessoa', { n: 0 }), L('cp_cpf', '.sl-atd-pessoa .btn-copiar.copiado')] },
  // menu "Mais opções": lembrete via WhatsApp e "Copiar mensagem"
  atd_whats: { pag: 'atender', modo: 'desktop', acoes: ['atd_menu_mais'], camadas: [],
    caixas: [L('menu', '.sl-atd-dados-acoes .btn-group.open .dropdown-menu'), L('copiar_msg', '[data-copiar-url]', { n: 0 }),
      L('enviar', '.sl-atd-dados-acoes .open a', { txt: ' ?Enviar lembrete via WhatsApp - Agendamento' })] },
  atd_whats_copiou: { pag: 'atender', modo: 'desktop', acoes: ['atd_menu_mais', 'atd_copiou_msg'], camadas: [],
    caixas: [L('menu', '.sl-atd-dados-acoes .btn-group.open .dropdown-menu'), L('copiar_msg', '[data-copiar-url]', { n: 0 })] },
  // menu da impressora: documentos em HTML
  atd_imprimir: { pag: 'atender', modo: 'desktop', acoes: ['atd_menu_imprimir'], camadas: [],
    caixas: [L('menu', '.sl-atd-dados-acoes .btn-group.open .dropdown-menu'), L('historico', '.sl-atd-dados-acoes .open a', { txt: 'Histórico de Atendimento' })] },
  // documentos em HTML (PDF no navegador)
  doc_hist: { pag: 'doc_historico', modo: 'desktop', camadas: [],
    caixas: [L('titulo', 'h1'), L('folha', '.folha, .pagina, main', { n: 0 }), L('barra', 'button', { txt: 'Baixar PDF' })] },
  doc_hist_resumo: { pag: 'doc_historico', modo: 'desktop', acoes: ['doc_rolar_indice'], camadas: [], caixas: [] },
  doc_carta: { pag: 'doc_carta', modo: 'desktop', camadas: [],
    caixas: [L('numero', 'table', { n: 0 }), L('pdf', '#baixar-pdf')] },
  // recepção: pesquisa avançada de pessoa (aba Requerentes)
  rcp_busca: { pag: 'recepcao', modo: 'desktop', acoes: ['rcp_adicionar'], camadas: [],
    caixas: [L('avancada', '#requerentes .btn', { txt: ' ?Pesquisa avançada' })] },
  rcp_modal: { pag: 'recepcao', modo: 'desktop', acoes: ['rcp_adicionar', 'rcp_avancada'], camadas: [],
    caixas: [L('modal', '#modal-busca-avancada-pessoa'), L('mae', '#busca-avancada-mae'), L('nasc', '#busca-avancada-nascimento')] },
  rcp_resultado: { pag: 'recepcao', modo: 'desktop', acoes: ['rcp_adicionar', 'rcp_avancada', 'rcp_buscar'], camadas: [],
    caixas: [L('ativa', '#requerentes .help-inline'), L('resultado', '#requerentes table', { n: 0 })] },
  // suporte: título com formulário de perguntas
  sup_lista: { pag: 'suporte', modo: 'desktop', camadas: [], caixas: [L('botao', 'a', { txt: 'Solicitar Suporte' })] },
  sup_form: { pag: 'suporte', modo: 'desktop', acoes: ['sup_abrir', 'sup_titulo', 'espera'], camadas: [],
    caixas: [L('modal', '#modal-solicita-suporte'), L('perguntas', '#suporte-perguntas')] },
  sup_respondido: { pag: 'suporte', modo: 'desktop', acoes: ['sup_abrir', 'sup_titulo', 'espera', 'sup_responder'], camadas: [],
    caixas: [L('modal', '#modal-solicita-suporte'), L('perguntas', '#suporte-perguntas')] },
  // celular (tema Roraima 2026 no celular) e convite para instalar o app (PWA)
  cel_atd: { pag: 'atender', modo: 'mobile', camadas: [], caixas: [] },
  cel_agenda: { pag: 'calendario', modo: 'mobile', camadas: [], caixas: [] },
  cel_pwa: { pag: 'atender', modo: 'mobile', acoes: ['pwa_convite', 'espera', 'espera', 'espera', 'espera'], camadas: [],
    caixas: [L('convite', '.pwa-convite')] },
};

// Telas reais do Albatross (React + Vite de ~/albatross, commit em src/COMMIT). Suba antes: sh projetos/albatross/telas/subir.sh
export { ACOES } from './acoes.mjs';

// o Vite serve o frontend; o proxy dele manda /api e /media para o telas/serve.mjs na :8791 (fixtures fictícias)
export const BASE = 'http://localhost:5174';
export const AGORA = '2026-11-30T15:00:00-04:00';
export const FASE_ANIMACAO = 3000;

// url real do sistema -> nome da página (cada agente acrescenta as suas)
export const ROTAS = {
  '/login': 'login',
  '/campo': 'tri_campo',
  '/campo/fila': 'fila_campo',
  '/painel': 'pain_painel',
  // processos seletivos, voluntariado e eventos internos (fixtures/pessoas.json)
  '/processos-seletivos': 'sel_lista',
  '/processos-seletivos/ps-estagio-direito-2027': 'sel_processo',
  '/perfis-atuacao': 'vol_perfis',
  '/eventos/fv-vol-bairros': 'vol_gestao',
  '/voluntarios': 'vol_minhas',
  '/voluntarios/nova': 'vol_nova',
  '/voluntarios/vi-bairros': 'vol_escala',
  '/eventos-internos': 'int_lista',
  '/eventos-internos/int-atendimento': 'int_evento',
  // eventos: lista, montagem (rascunho), divulgação/inscritos/resumo (publicado) e inscrição pública (fixtures/eventos.json)
  '/eventos': 'ev_lista',
  '/eventos/a1f0c3d2-6b1e-4c1e-8b2a-3f5d7e9a0101': 'ev_montagem',
  '/eventos/5f3c2a10-7b1e-4c2d-9a3e-6d1f0e8b2a01': 'ev_publicado',
  '/inscrever/Rk7mQ2vX9tLp4WnZ8cYb3A': 'pub_inscricao',
};

const L = (id, sel, extra = {}) => ({ id, sel, ...extra });

export const CENAS = {
  // falas 3–6: eventos (montagem, assistente, espanhol, divulgar), inscrição pública no celular, inscritos e resumo
  ev_lista_d: { pag: 'ev_lista', modo: 'desktop', camadas: [], caixas: [L('ia', 'main .border-primary\\/35'), L('abrir', 'main button', { txt: 'Abrir assistente' })] },
  ev_assist: { pag: 'ev_lista', modo: 'desktop', acoes: ['ev_abrir_assistente', 'ev_assistente_pedir', 'espera'], camadas: [], caixas: [L('modal', '[role=dialog] > div')] },
  ev_config: { pag: 'ev_montagem', modo: 'desktop', camadas: [], caixas: [L('cab', 'main .border-t-primary'), L('abas', 'nav[aria-label="Seções do evento"]')] },
  ev_es: { pag: 'ev_montagem', modo: 'desktop', acoes: ['ev_rolar_espanhol'], camadas: [], caixas: [] },
  ev_perg: { pag: 'ev_montagem', modo: 'desktop', acoes: ['ev_aba_perguntas', 'ev_previa_perguntas', 'ev_rolar_abas'], camadas: [], caixas: [L('previa', 'main aside')] },
  ev_design: { pag: 'ev_montagem', modo: 'desktop', acoes: ['ev_aba_design', 'ev_rolar_abas'], camadas: [], caixas: [] },
  ev_parc: { pag: 'ev_montagem', modo: 'desktop', acoes: ['ev_aba_parceiros', 'ev_rolar_abas'], camadas: [], caixas: [L('lista', 'main section .divide-y')] },
  ev_divulgar: { pag: 'ev_publicado', modo: 'desktop', acoes: ['ev_aba_divulgar', 'ev_divulgar_url', 'ev_rolar_abas'], camadas: [],
    caixas: [L('link', 'main a.font-mono'), L('qr', 'main img[alt^="QRCode"]')] },
  ev_inscritos: { pag: 'ev_publicado', modo: 'desktop', acoes: ['ev_aba_inscritos', 'ev_rolar_abas'], camadas: [], caixas: [L('excel', 'main button', { txt: 'Baixar Excel' })] },
  ev_resumo: { pag: 'ev_publicado', modo: 'desktop', acoes: ['ev_aba_resumo', 'ev_rolar_abas'], camadas: [], caixas: [L('visao', 'section[aria-label="Visão do evento"]')] },
  ev_graficos: { pag: 'ev_publicado', modo: 'desktop', acoes: ['ev_aba_resumo', 'ev_resumo_secao', 'ev_resumo_graficos'], camadas: [], caixas: [] },
  ev_filtro: { pag: 'ev_publicado', modo: 'desktop', acoes: ['ev_aba_resumo', 'ev_resumo_secao', 'ev_resumo_filtrar', 'ev_resumo_rolar'], camadas: [], caixas: [] },
  pub_topo_m: { pag: 'pub_inscricao', modo: 'mobile', camadas: [], caixas: [] },
  pub_form_m: { pag: 'pub_inscricao', modo: 'mobile', acoes: ['pub_rolar_form', 'pub_preencher'], camadas: [], caixas: [] },
  // fala 7: processo seletivo (gestor)
  sel_lista_d: { pag: 'sel_lista', modo: 'desktop', camadas: [], caixas: [L('l0', 'main .flex.flex-col.gap-2 > div:first-child')] },
  sel_proc: { pag: 'sel_processo', modo: 'desktop', camadas: [],
    caixas: [L('fases', 'main ol[aria-label="Fases do processo seletivo"]'), L('excel', 'main section:has(table) button', { txt: 'Baixar Excel' }), L('pdf', 'main section:has(table) button', { txt: 'Baixar PDF' })] },
  sel_conf: { pag: 'sel_processo', modo: 'desktop', acoes: ['sel_abrir', 'sel_conferir'], camadas: [],
    caixas: [L('doc', '[role=dialog] .min-h-\\[28rem\\]'), L('curriculo', '[aria-label="Conferência de Currículo atualizado"]')] },
  sel_def: { pag: 'sel_processo', modo: 'desktop', acoes: ['sel_abrir', 'sel_conferir', 'sel_deferir'], camadas: [],
    caixas: [L('cab', '[role=dialog] header'), L('status', '[role=dialog] header .rounded-full')] },
  sel_res: { pag: 'sel_processo', modo: 'desktop', acoes: ['sel_aba_resultado'], camadas: [],
    caixas: [L('contagem', 'main section:has(h2) dl'), L('planilha', 'main button', { txt: 'Baixar planilha' })] },
  // fala 8: equipe (gestor)
  vol_perfis_d: { pag: 'vol_perfis', modo: 'desktop', camadas: [], caixas: [L('lista', 'main section.rounded-lg:last-child')] },
  vol_gestao_d: { pag: 'vol_gestao', modo: 'desktop', acoes: ['vol_aba_voluntarios'], camadas: [],
    caixas: [L('perfis', 'main section:has(h3)', { txt: '[\\s\\S]*Perfis de atua' }), L('pendentes', 'main div.flex.flex-col.gap-3:has(h3) table')] },
  // falas 12–13: lado do servidor (sessão de um servidor comum, só nestas capturas)
  int_lista_d: { pag: 'int_lista', modo: 'desktop', respostas: { '**/api/me/': { status: 200, body: JSON.stringify({ id: 7, username: '00000000000', nome: 'Rafael Moura Siqueira', perfis: ['servidor'], is_gerente: false, is_gestor: false, is_servidor: true, is_superuser: false, pode_gerenciar_eventos: false, pode_gerenciar_parceiros: false }) } }, camadas: [], caixas: [L('e0', 'main a[href^="/eventos-internos/"]', { n: 0 }), L('e1', 'main a[href^="/eventos-internos/"]', { n: 1 })] },
  int_ev: { pag: 'int_evento', modo: 'desktop', respostas: { '**/api/me/': { status: 200, body: JSON.stringify({ id: 7, username: '00000000000', nome: 'Rafael Moura Siqueira', perfis: ['servidor'], is_gerente: false, is_gestor: false, is_servidor: true, is_superuser: false, pode_gerenciar_eventos: false, pode_gerenciar_parceiros: false }) } }, camadas: [], caixas: [L('dados', 'main article dl'), L('minha', 'section[aria-labelledby=minha-inscricao]')] },
  int_ok: { pag: 'int_evento', modo: 'desktop', respostas: { '**/api/me/': { status: 200, body: JSON.stringify({ id: 7, username: '00000000000', nome: 'Rafael Moura Siqueira', perfis: ['servidor'], is_gerente: false, is_gestor: false, is_servidor: true, is_superuser: false, pode_gerenciar_eventos: false, pode_gerenciar_parceiros: false }) } }, acoes: ['int_inscrever', 'int_preencher', 'int_confirmar'], camadas: [], caixas: [L('minha', 'section[aria-labelledby=minha-inscricao]')] },
  vol_minhas_d: { pag: 'vol_minhas', modo: 'desktop', respostas: { '**/api/me/': { status: 200, body: JSON.stringify({ id: 7, username: '00000000000', nome: 'Rafael Moura Siqueira', perfis: ['servidor'], is_gerente: false, is_gestor: false, is_servidor: true, is_superuser: false, pode_gerenciar_eventos: false, pode_gerenciar_parceiros: false }) } }, camadas: [], caixas: [L('c0', 'main article', { n: 0 })] },
  vol_nova_d: { pag: 'vol_nova', modo: 'desktop', respostas: { '**/api/me/': { status: 200, body: JSON.stringify({ id: 7, username: '00000000000', nome: 'Rafael Moura Siqueira', perfis: ['servidor'], is_gerente: false, is_gestor: false, is_servidor: true, is_superuser: false, pode_gerenciar_eventos: false, pode_gerenciar_parceiros: false }) } }, acoes: ['vol_observacao'], camadas: [], caixas: [L('evento', 'main section button[aria-disabled=false]')] },
  vol_escala_d: { pag: 'vol_escala', modo: 'desktop', respostas: { '**/api/me/': { status: 200, body: JSON.stringify({ id: 7, username: '00000000000', nome: 'Rafael Moura Siqueira', perfis: ['servidor'], is_gerente: false, is_gestor: false, is_servidor: true, is_superuser: false, pode_gerenciar_eventos: false, pode_gerenciar_parceiros: false }) } }, camadas: [], caixas: [L('freq', 'main section:has(h2)', { txt: '[\\s\\S]*Frequ' })] },
  // falas 9–11: dia do mutirão (triagem, fila, painel)
  tri_busca: { pag: 'tri_campo', modo: 'desktop', acoes: ['tri_buscar'], camadas: [],
    caixas: [L('form', 'main form'), L('cartao', 'main .border-t-primary'), L('botao', 'main .border-t-primary button')] },
  tri_presente: { pag: 'tri_campo', modo: 'desktop', acoes: ['tri_buscar', 'tri_presenca'], camadas: [],
    caixas: [L('cartao', 'main .border-t-primary'), L('botao', 'main .border-t-primary button')] },
  tri_senha: { pag: 'tri_campo', modo: 'desktop', acoes: ['tri_buscar', 'tri_presenca', 'tri_senha'], camadas: [],
    caixas: [L('cartao', 'main .border-t-primary'), L('pulseira', 'main .border-t-primary .border-t > div:first-child'), L('senhas', 'main .border-t-primary ol')] },
  fila_rg: { pag: 'fila_campo', modo: 'desktop', acoes: ['fila_rg'], camadas: [],
    caixas: [L('cab', 'main .border-t-primary'), L('chamando', 'main .border-primary\\/30'), L('proximos', 'main ol')] },
  fila_jur: { pag: 'fila_campo', modo: 'desktop', acoes: ['fila_juridica'], camadas: [], caixas: [L('cab', 'main .border-t-primary'), L('chamando', 'main .border-primary\\/30')] },
  fila_ali: { pag: 'fila_campo', modo: 'desktop', acoes: ['fila_pensao'], camadas: [], caixas: [L('cab', 'main .border-t-primary'), L('chamando', 'main .border-primary\\/30')] },
  painel_d: { pag: 'pain_painel', modo: 'desktop', acoes: ['pain_evento'], camadas: [],
    caixas: [L('contadores', 'main .sm\\:grid-cols-5'), L('servicos', 'main .sm\\:grid-cols-2 > div:first-child'), L('satisfacao', 'main .grid-cols-2.gap-3:not(.sm\\:grid-cols-5) > div:last-child')] },
  // fala 2: login só com o acesso único; a sessão responde 401 só nesta captura
  login_d: { pag: 'login', modo: 'desktop', respostas: { '**/api/me/': { status: 401, body: '{}' } }, camadas: [],
    caixas: [L('sso', 'button', { txt: '[\\s\\S]*acesso' })] },
};

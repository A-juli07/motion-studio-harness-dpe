// Telas reais do ATLAS (Next.js de ~/atlas, commit em src/COMMIT). Suba antes: sh projetos/atlas/telas/subir.sh
export { ACOES } from './acoes.mjs';

// o ATLAS roda no próprio servidor Next; a API dele é o telas/serve.mjs com fixtures fictícias
// localhost, não 127.0.0.1: o Next dev bloqueia o HMR de outra origem e a página não hidrata (sem cliques nem fetch)
export const BASE = 'http://localhost:3010';
// sessão fictícia: o proxy do Next só confere se o cookie existe e pergunta /auth/me à API falsa
export const COOKIES = [{ name: 'siga_token', value: 'token-ficticio' }];
export const PUBLICAS = ['login'];

// o servidor Next usa o relógio real (data e saudação da tela inicial); o do navegador fica neste instante
export const AGORA = '2026-11-30T15:00:00-04:00';
// 3 s: as entradas e o reflexo do "ATLAS" (1,4 s + 0,7 s) do login já terminaram
export const FASE_ANIMACAO = 3000;

export const ROTAS = {
  '/login': 'login',
  '/': 'inicio',
  '/compliance-pntp': 'sirius',
  '/compliance-pntp/avaliacao': 'sirius_avaliacoes',
  '/compliance-pntp/avaliacao/12': 'sirius_avaliacao12',
  '/radar-contratacoes/processo-sei': 'radar_sei',
  '/contratos/termos-cooperacao': 'termos',
};

const L = (id, sel, extra = {}) => ({ id, sel, ...extra });

export const CENAS = {
  // fala 3: login real com o acesso único (SSO) ligado (variáveis fictícias no subir.sh) e CPF e senha. Painel da esquerda e bloco de acesso entram em camadas
  login_d: { pag: 'login', modo: 'desktop', camadas: [
    L('boas', 'section p', { txt: 'BOAS-VINDAS' }), L('titulo', 'section h2'), L('sub', 'section p', { txt: 'Acesse os m' }),
    L('modulos', 'section ul'), L('dpe', 'main img'), L('logo', 'main svg[aria-label="ATLAS"]'),
    L('acesso', 'main div.flex.w-full.flex-col', { txt: 'ACESSO AO SISTEMA' }) ],
    caixas: [L('painel', 'main div.flex.w-full.flex-col', { txt: 'ACESSO AO SISTEMA' }),
      L('sso', 'main button', { txt: 'Entrar com acesso' })] },
  // fala 2 e 4: tela inicial com o menu lateral aberto (só aparece a partir de 1536 px de largura; 1600x1000 = 16:10)
  menu_d: { pag: 'inicio', modo: 'desktop', vp: { width: 1600, height: 1000 }, camadas: [
    L('sidebar', 'aside', { maior: false }), L('saudacao', 'main h1'), L('atalhos', 'section[aria-labelledby="titulo-acesso-rapido"]') ],
    caixas: [
      L('logo', 'aside svg[aria-label="ATLAS"]'),
      ...['Patrim', 'Contratos', 'Conv', 'Almoxarifado', 'Solicita', 'Transpar', 'S\u00edrius', 'Radar', 'Contabilidade'].map((t, i) =>
        L('m' + i, 'aside a', { txt: t })) ] },
  // fala 7: lista de Termos de Cooperação (cada linha é uma camada, entram em cascata)
  termos_d: { pag: 'termos', modo: 'desktop', camadas: [
    L('cabeca', 'main h1'), L('abas', 'nav[aria-label="Filtrar termos por situação"]'),
    ...[1, 2, 3, 4, 5, 6].map(i => L('r' + i, `[role="region"][aria-label="Termos de cooperação"] tbody tr:nth-child(${i})`)) ],
    caixas: [L('tabela', '[role="region"][aria-label="Termos de cooperação"]'), L('pdf', 'a,button', { txt: 'Relatório PDF' }), L('novo', 'a,button', { txt: '\\+?\\s*Novo termo' })] },
  // fala 8: a mesma lista no celular
  termos_m: { pag: 'termos', modo: 'mobile', camadas: [] },

  // fala 6: Radar + SEI. Processo fictício 001234/2026 consultado (o campo não aparece vazio: o placeholder do código
  // é um número de processo do UAT). Cada estado é uma captura; o filme troca na palavra
  radar_d: { pag: 'radar_sei', modo: 'desktop', acoes: ['radar_numero', 'radar_modalidade', 'radar_consultar', 'espera'],
    camadas: [L('cabecalho', 'section.grid'), L('fase', 'section.space-y-4')],
    caixas: [L('numero', 'input[placeholder="000604/2025"]'), L('form', 'main form')] },
  radar_doc: { pag: 'radar_sei', modo: 'desktop', acoes: ['radar_numero', 'radar_modalidade', 'radar_consultar', 'espera', 'radar_rolar_abas'], camadas: [],
    caixas: [L('abas', '[role=tablist]'), L('tab', '[role=tab]', { n: 0 }), L('tabela', 'section:has([role=tablist]) table')] },
  radar_and: { pag: 'radar_sei', modo: 'desktop', acoes: ['radar_numero', 'radar_modalidade', 'radar_consultar', 'espera', 'radar_rolar_abas', 'radar_aba_andamentos'], camadas: [],
    caixas: [L('tab', '[role=tab]', { n: 1 }), L('tabela', 'section:has([role=tablist]) table')] },
  radar_tl: { pag: 'radar_sei', modo: 'desktop', acoes: ['radar_numero', 'radar_modalidade', 'radar_consultar', 'espera', 'radar_rolar_linha'], camadas: [],
    caixas: [L('linha', 'section:has(ol.mt-5)'), L('fases', 'ol.mt-5 > li', { n: 3 })] },
  // fala 5: Sírius. Painel (índice da última avaliação) -> lista com a #14 em andamento -> detalhe da #12 com o botão de PDF
  sirius_d: { pag: 'sirius', modo: 'desktop', acoes: ['espera'], camadas: [L('indice', 'section[aria-label^="Índice ponderado"]'), L('numeros', 'section.mt-6.grid')] },
  sirius_av: { pag: 'sirius_avaliacoes', modo: 'desktop', acoes: ['espera', 'espera'], camadas: [],
    caixas: [L('andamento', 'section[aria-label="Avaliação em andamento"]'), L('barra', 'section[aria-label="Avaliação em andamento"] [role="progressbar"]')] },
  sirius_12: { pag: 'sirius_avaliacao12', modo: 'desktop', acoes: ['espera'], camadas: [],
    caixas: [L('pdf', 'button[aria-busy]'), L('resumo', 'dl.mt-3')] },
};

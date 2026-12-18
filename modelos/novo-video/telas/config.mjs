// Telas reais deste vídeo. Lido por telas/serve.mjs, telas/capture.mjs, telas/shot.mjs e telas/probe.mjs.
export { ACOES } from './acoes.mjs';

// dia e hora fictícios das telas (os mesmos do contexto.py e das fixtures): congela o relógio do navegador
export const AGORA = '2026-11-13T09:00:00-04:00';
// fase (ms) em que as animações CSS ficam paradas na captura
export const FASE_ANIMACAO = 1500;

// url real do sistema -> pages/<nome>.html (o caminho real faz as URLs relativas do JS funcionarem)
export const ROTAS = { '/login/': 'login' };

// L(id, seletor CSS, {n: índice, txt: regex do innerText, maior: maior bloco})
const L = (id, sel, extra = {}) => ({ id, sel, ...extra });

// cena: {pag, modo: 'desktop' (1440×900 @2x) | 'mobile' (390×844 @3x), vp?, acoes?: [nomes de ACOES], camadas: [...], caixas?: [...]}
// camadas viram PNGs separados (entram animadas); caixas só guardam posição (para destaque/zoom)
export const CENAS = {
  login_d: { pag: 'login', modo: 'desktop', camadas: [L('titulo', 'h1'), L('form', 'form')] },
};

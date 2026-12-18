import fs from 'node:fs';
// Telas reais do iLoveDPEfe (React + Vite de ~/ilovedpefe, commit em src/COMMIT). Suba antes: sh projetos/ilovedpefe/telas/subir.sh
export { ACOES } from './acoes.mjs';

// o Vite serve o frontend; o proxy dele manda /api para o telas/serve.mjs na :3001 (fixtures fictícias)
export const BASE = 'http://localhost:5173';
export const AGORA = '2026-11-30T15:00:00-04:00';
export const FASE_ANIMACAO = 3000;

export const ROTAS = {
  '/': 'inicio',
  '/entrar': 'entrar',
  '/ferramentas/juntar-pdf': 'juntar',
  '/ferramentas/comprimir-pdf': 'comprimir',
  '/ferramentas/anonimizar-pdf': 'anonimizar',
  '/ferramentas/pdf-para-word': 'word',
  '/ferramentas/escanear-pdf': 'escanear',
  // o token fictício vai no fragmento, como no QR real (a fixture de /celular/conectar aceita qualquer token)
  '/celular#tk-demo-ficticio-0001': 'celular',
};

const L = (id, sel, extra = {}) => ({ id, sel, ...extra });

export const CENAS = {
  // fala 3: login só com o acesso único (modo keycloak); a sessão responde 401 só nesta captura
  login_d: { pag: 'entrar', modo: 'desktop', respostas: { '**/api/auth/me': { status: 401, body: '{}' } },
    camadas: [L('vitrine', 'section, aside', { txt: '[\\s\\S]*Simplifique' }), L('logo', 'main img[alt*="DPE"], main svg', { n: 0 })],
    caixas: [L('sso', 'button', { txt: 'Entrar com acesso' }), L('dpe', 'img', { n: 0 })] },
  // falas 2 e 4: tela inicial (grade de ferramentas) e o painel de uso
  inicio_d: { pag: 'inicio', modo: 'desktop', vp: { width: 1440, height: 1600 }, camadas: [],
    caixas: [L('titulo', 'h1'), L('filtros', 'button', { txt: 'Todas' }),
      ...['Juntar PDF', 'Dividir PDF', 'Comprimir PDF', 'Proteger PDF', 'Numerar p'].map((t, i) => L('f' + i, 'a.tool-card', { txt: '[\\s\\S]*' + t }))] },
  // fala 5: Juntar com 3 arquivos fictícios -> Comprimir (arquivo de 5.8 MB) -> resultado
  juntar_d: { pag: 'juntar', modo: 'desktop', acoes: ['juntar_carregar'], camadas: [],
    caixas: [L('lista', 'ul.tool__files'), L('a0', '.file-card', { n: 0 }), L('a1', '.file-card', { n: 1 }), L('a2', '.file-card', { n: 2 }), L('cta', '.tool__cta')] },
  comprimir_d: { pag: 'comprimir', modo: 'desktop', acoes: ['comprimir_carregar'], camadas: [],
    caixas: [L('arquivo', '.file-card', { n: 0 }), L('tamanho', '.file-card__size'), L('niveis', '.tool__panel__body fieldset'), L('cta', '.tool__cta')] },
  comprimir_ok: { pag: 'comprimir', modo: 'desktop', acoes: ['comprimir_carregar', 'comprimir_resultado'], camadas: [],
    caixas: [L('titulo', '.tool__success__title'), L('baixar', 'a.tool__success__download')] },
  // fala 6: Anonimizar. Original (sem tarjas) e a prévia tarjada; as tarjas do vídeo usam as caixas medidas no original
  anon_d: { pag: 'anonimizar', modo: 'desktop', acoes: ['anon_carregar'], camadas: [],
    caixas: [L('pagina', '.tool__canvas .redaction-preview__page img'), L('info', '.tool__panel .unlock__panel .tool__panel__info'), L('cta', '.tool__cta')] },
  anon_ok: { pag: 'anonimizar', modo: 'desktop', acoes: ['anon_carregar', 'anon_resultado'], camadas: [],
    caixas: [L('titulo', '.tool__success__title'), L('resumo', '.redaction-result > p:nth-of-type(2)')] },
  // fala 7: PDF para Word (petição fictícia) -> conversão pronta
  word_d: { pag: 'word', modo: 'desktop', acoes: ['word_carregar'], camadas: [],
    caixas: [L('arquivo', '.file-card', { n: 0 }), L('modo', '.tool__panel fieldset'), L('cta', '.tool__cta')] },
  word_ok: { pag: 'word', modo: 'desktop', acoes: ['word_carregar', 'word_converter'], camadas: [],
    caixas: [L('titulo', '.tool__success__title'), L('baixar', '.tool__success__download'), L('resumo', 'section[aria-label="Resumo da conversão"]')] },
  // fala 8: escanear. Computador com o QR -> celular (fotos fictícias, recorte do OpenCV real) -> computador recebendo 3 páginas
  scan_qr: { pag: 'escanear', modo: 'desktop', camadas: [], caixas: [L('qr', '.escanear__qr'), L('moldura', '.escanear__moldura')] },
  scan_rec: { pag: 'escanear', modo: 'desktop', acoes: ['scan_sem_avisos'], camadas: [],
    respostas: { '**/api/scanner/pareamentos/*/eventos': { tipo: 'text/event-stream',
      body: fs.readFileSync(new URL('../assets_extra/escanear/sse-recebendo-3.txt', import.meta.url), 'utf8') } },
    caixas: [L('lista', '.tool__files'), L('p0', '.tool__files .file-card', { n: 0 }), L('cta', '.tool__cta')] },
  scan_cel_m: { pag: 'celular', modo: 'mobile', camadas: [],
    acoes: ['scan_foto_1', 'scan_salvar', 'scan_mais', 'scan_foto_2', 'scan_salvar', 'scan_mais', 'scan_foto_3', 'scan_salvar'],
    caixas: [L('enviar', '.celular__rodape .celular__botao:not(.celular__botao--claro)')] },
};

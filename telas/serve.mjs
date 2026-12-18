// Serve as páginas renderizadas + /static real do sistema e responde a API com fixtures fictícias.
//   node telas/serve.mjs projetos/<nome>          (PORTA=8790, SRC=src, PAGES=pages)
// Rotas: <projeto>/telas/config.mjs (ROTAS: url -> pages/<nome>.html). Fixtures: <projeto>/telas/fixtures.json
// ({caminho: resposta}); recarrega sozinho quando o arquivo muda. Chamadas sem fixture vão para
// <projeto>/telas/faltando.log, para você criar a fixture depois.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const RAIZ = path.resolve(process.argv[2] || '.');
const { ROTAS } = await import(path.join(RAIZ, 'telas', 'config.mjs'));
const FIXF = path.join(RAIZ, 'telas', 'fixtures.json');
// também junta <projeto>/telas/fixtures/*.json (uma por área da tela), relidas a cada pedido
const FIXD = path.join(RAIZ, 'telas', 'fixtures');
const lerJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { console.error('fixture inválida', f, e.message); return {}; } };
let FIX = {};
const lerFix = () => { FIX = Object.assign({}, fs.existsSync(FIXF) ? lerJson(FIXF) : {},
  ...(fs.existsSync(FIXD) ? fs.readdirSync(FIXD).filter(n => n.endsWith('.json')).sort().map(n => lerJson(path.join(FIXD, n))) : [])); };
lerFix();
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'application/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.json': 'application/json', '.ico': 'image/x-icon', '.gif': 'image/gif', '.eot': 'application/vnd.ms-fontobject', '.pdf': 'application/pdf', '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', '.webp': 'image/webp' };
const PORTA = +process.env.PORTA || 8790;

function arquivo(res, p) {
  if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) return false;
  res.writeHead(200, { 'Content-Type': TIPOS[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res); return true;
}
http.createServer((req, res) => {
  // lê (e descarta) o corpo antes de responder: sem isso o proxy do Vite derruba uploads grandes com EPIPE/502
  if (req.method !== 'GET' && req.method !== 'HEAD' && !req.readableEnded) {
    req.on('end', () => responder(req, res)); req.on('error', () => responder(req, res)); req.resume(); return;
  }
  responder(req, res);
}).listen(PORTA, '127.0.0.1', () => console.log('telas em http://127.0.0.1:' + PORTA));

function responder(req, res) {
  lerFix();
  const u = new URL(req.url, 'http://x');
  if (u.pathname.startsWith('/static/') && arquivo(res, path.join(RAIZ, process.env.SRC || 'src', decodeURIComponent(u.pathname)))) return;
  if (req.method === 'GET' && ROTAS[u.pathname] && arquivo(res, path.join(RAIZ, process.env.PAGES || 'pages', ROTAS[u.pathname] + '.html'))) return;
  if (u.pathname.startsWith('/pages/') && arquivo(res, path.join(RAIZ, decodeURIComponent(u.pathname)))) return;
  if (u.pathname.startsWith('/shim/') && arquivo(res, path.join(RAIZ, 'telas', u.pathname.slice(6)))) return;
  // fixtures: chave = "MÉTODO /caminho" ou só "/caminho" (com ou sem barra final). Valor = JSON da resposta, ou
  // {_status, _corpo, _arquivo, _tipo, _cabecalhos}: status próprio (ex.: 401), corpo JSON, ou um arquivo binário
  // (caminho relativo ao projeto, ex.: um PDF fictício devolvido por uma ferramenta)
  const cands = [u.pathname, u.pathname.replace(/\/$/, ''), u.pathname + '/'];
  const k = [...cands.map(c => `${req.method} ${c}`), ...cands].find(c => FIX[c] !== undefined);
  if (k) {
    const v = FIX[k], esp = v && typeof v === 'object' && !Array.isArray(v) && ('_status' in v || '_arquivo' in v || '_corpo' in v);
    if (!esp) { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify(v)); }
    const cab = { ...(v._cabecalhos || {}) };
    if (v._arquivo) { const p = path.join(RAIZ, v._arquivo); if (fs.existsSync(p)) {
      res.writeHead(v._status || 200, { 'Content-Type': v._tipo || TIPOS[path.extname(p)] || 'application/octet-stream', ...cab }); return fs.createReadStream(p).pipe(res); } }
    res.writeHead(v._status || 200, { 'Content-Type': 'application/json', ...cab }); return res.end(v._corpo === undefined ? '' : JSON.stringify(v._corpo));
  }
  fs.appendFileSync(path.join(RAIZ, 'telas', 'faltando.log'), `${req.method} ${u.pathname}${u.search}\n`);
  res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(u.pathname.endsWith('.html') ? '' : '[]');
}

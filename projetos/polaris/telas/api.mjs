// API falsa do Polaris: igual a telas/serve.mjs (fixtures em fixtures/*.json, chave "MÉTODO /caminho"), mais
// chaves COM query ("GET /rh/vinculos?tipo=MEMBRO&limit=1"): casa quando todos os parâmetros da chave estão no
// pedido com o mesmo valor, e a chave mais específica vence. O Polaris faz as consultas no servidor do Next
// (não dá para usar `respostas` da captura) e conta cada tipo com uma chamada filtrada (?tipo=X&limit=1).
//   PORTA=8792 node projetos/polaris/telas/api.mjs
// Sem fixture: responde [] e anota em faltando.log (como o serve.mjs).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const FIXD = path.join(AQUI, 'fixtures');
const PORTA = +process.env.PORTA || 8792;
const lerJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { console.error('fixture inválida', f, e.message); return {}; } };
const lerFix = () => Object.assign({}, ...fs.readdirSync(FIXD).filter(n => n.endsWith('.json')).sort().map(n => lerJson(path.join(FIXD, n))));

function achar(FIX, metodo, u) {
  const sem = p => p.replace(/\/$/, '') || '/';
  const alvo = sem(u.pathname);
  let melhor = null, nMelhor = -1;
  for (const k of Object.keys(FIX)) {
    let [m, resto] = k.includes(' ') ? k.split(' ', 2) : [null, k];
    if (m && m !== metodo) continue;
    const [p, q = ''] = resto.split('?');
    if (sem(p) !== alvo) continue;
    const ps = [...new URLSearchParams(q)];
    if (!ps.every(([a, b]) => u.searchParams.get(a) === b)) continue;
    const n = ps.length * 2 + (m ? 1 : 0);
    if (n > nMelhor) { melhor = k; nMelhor = n; }
  }
  return melhor;
}

http.createServer((req, res) => {
  // o navegador (localhost:3020) chama a API direto nas buscas client-side (React Query): libera o CORS
  const o = req.headers.origin;
  if (o) { res.setHeader('Access-Control-Allow-Origin', o); res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Headers', req.headers['access-control-request-headers'] || '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS'); }
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  const fim = () => {
    const FIX = lerFix();
    const u = new URL(req.url, 'http://x');
    const k = achar(FIX, req.method, u);
    if (k) {
      const v = FIX[k], esp = v && typeof v === 'object' && !Array.isArray(v) && ('_status' in v || '_corpo' in v);
      res.writeHead(esp ? (v._status || 200) : 200, { 'Content-Type': 'application/json' });
      return res.end(esp ? (v._corpo === undefined ? '' : JSON.stringify(v._corpo)) : JSON.stringify(v));
    }
    fs.appendFileSync(path.join(AQUI, 'faltando.log'), `${req.method} ${u.pathname}${u.search}\n`);
    res.writeHead(200, { 'Content-Type': 'application/json' }); res.end('[]');
  };
  if (req.method !== 'GET' && req.method !== 'HEAD') { req.on('end', fim); req.on('error', fim); req.resume(); } else fim();
}).listen(PORTA, '127.0.0.1', () => console.log('API falsa do Polaris em http://127.0.0.1:' + PORTA));

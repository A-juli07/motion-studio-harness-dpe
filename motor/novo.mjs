// Cria um projeto de vídeo novo a partir do modelo: node motor/novo.mjs <nome>  ->  projetos/<nome>/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const nome = process.argv[2];
if (!nome || !/^[a-z0-9][a-z0-9-]*$/.test(nome)) { console.error('uso: node motor/novo.mjs <nome-em-minusculas-com-hifens>'); process.exit(1); }
const dest = path.join(RAIZ, 'projetos', nome);
if (fs.existsSync(dest)) { console.error('já existe:', path.relative(RAIZ, dest)); process.exit(1); }
fs.cpSync(path.join(RAIZ, 'modelos', 'novo-video'), dest, { recursive: true });
const vj = path.join(dest, 'video.json');
fs.writeFileSync(vj, fs.readFileSync(vj, 'utf8').replace('<nome-do-video>', nome));
console.log('criado', path.relative(RAIZ, dest));
console.log('próximo: preencher briefing.md com a pessoa e confirmar o que é novidade de verdade');

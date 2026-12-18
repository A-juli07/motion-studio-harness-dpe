// folha_at.mjs <pasta com jpgs> <saida.jpg> <colunas> [largura de cada quadro] [de] [ate]
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const [d, out, cols = '3', w = '960', de = '0', ate = '9999'] = process.argv.slice(2);
const fs_ = fs.readdirSync(d).filter(f => f.endsWith('.jpg')).sort().slice(+de, +ate); const rows = Math.ceil(fs_.length / +cols);
const lista = out + '.txt'; fs.writeFileSync(lista, fs_.map(f => `file '${path.join(d, f).replace(/\\/g, '/')}'\nduration 1\n`).join(''));
execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lista, '-vf', `scale=${w}:-1,tile=${cols}x${rows}:padding=6:color=black`, '-frames:v', '1', '-q:v', '3', out]);
fs.unlinkSync(lista); console.log(fs_.length, 'quadros:', fs_.join(' '));

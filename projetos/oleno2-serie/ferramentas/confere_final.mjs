// Confere o mp4 final da v2: ffprobe, loudness, e folhas de quadros tirados DO ARQUIVO FINAL (emendas e cenas novas).
// uso: node confere_final.mjs <raiz do harness> <mp4> <pasta de saida>
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync, spawnSync } from 'node:child_process';
const [raiz, mp4, saida] = process.argv.slice(2);
fs.mkdirSync(saida, { recursive: true });
const FILME = JSON.parse(fs.readFileSync(path.join(raiz, 'projetos/oleno2-serie/out/filme/filme.json')));
const pr = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_name,pix_fmt,width,height,r_frame_rate,nb_frames,duration,sample_rate,channels,bit_rate', '-show_entries', 'format=duration,size', '-of', 'json', mp4]).toString();
const J = JSON.parse(pr);
for (const s of J.streams) console.log(s.codec_name, s.pix_fmt || '', s.width ? s.width + 'x' + s.height : '', s.r_frame_rate, 'quadros', s.nb_frames, 'dur', s.duration, s.sample_rate ? s.sample_rate + ' Hz ' + s.channels + ' canais' : '', 'kbps', Math.round(s.bit_rate / 1000));
console.log('arquivo', (J.format.size / 1e6).toFixed(1), 'MB; duração', J.format.duration, '; plano', FILME.total);
const lu = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', mp4, '-map', '0:a', '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 1 << 28 });
const fim = lu.stderr.slice(lu.stderr.lastIndexOf('Summary:'));
console.log(fim.replace(/\s*\n\s*/g, ' | ').slice(0, 400));

const tempos = [];
// emendas: um pouco antes e um pouco depois da entrada de cada parte
FILME.partes.forEach((p, i) => { if (i) tempos.push([`e${i}a`, p.inicio - 0.5], [`e${i}b`, p.inicio + 0.9], [`e${i}c`, p.inicio + 2.5]); });
const NOVAS = { 'oleno2-ep0-abertura': ['05_objetivo'], 'oleno2-ep1-2023': ['07b_liberdade_recurso', '10_jornalismo', '10b_jornalismo_edicao'], 'oleno2-ep2-2024': ['04b_receita_frota', '07b_mutirao_servicos'],
  'oleno2-ep3-2025': ['06b_condege_espaco', '07b_condege_articulacao'], 'oleno2-ep4-2026': ['12_site', '12b_selo', '13_cargos', '13b_sistemas', '13c_app', '16b_premio_total'],
  'oleno2-ep5-itinerante': ['02b_itinerante_efetivos', '05b_existir_servicos', '06b_previdenciario_servicos', '07_parcerias', '08b_casados_direitos'], 'oleno2-ep6-comparativo': ['08b_leis'] };
for (const p of FILME.partes) {
  const T = JSON.parse(fs.readFileSync(path.join(raiz, 'projetos', p.nome, 'tempo.json')));
  const ks = Object.keys(T.falas).sort((a, b) => T.falas[a] - T.falas[b]);
  for (const k of NOVAS[p.nome] || []) {
    const i = ks.indexOf(k), t0 = T.falas[k], t1 = i + 1 < ks.length ? T.falas[ks[i + 1]] : p.corte;
    tempos.push([`n_${p.nome.slice(7, 10)}_${k}`, p.inicio + (t0 + (t1 - t0) * 0.85) - p.ini]);
  }
}
tempos.push(['z_fim', FILME.total - 1.2]);
const arqs = { e: [], n: [], z: [] };
for (const [n, t] of tempos) {
  const o = path.join(saida, n + '.jpg');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', t.toFixed(3), '-i', mp4, '-frames:v', '1', '-vf', 'scale=640:-1', '-q:v', '4', o]);
  arqs[n[0]].push(o);
}
const folha = (lista, out, cols) => {
  const l = out + '.txt'; fs.writeFileSync(l, lista.map(f => `file '${f.replace(/\\/g, '/')}'\nduration 1\n`).join(''));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', l, '-vf', `tile=${cols}x${Math.ceil(lista.length / cols)}:padding=4:color=black`, '-frames:v', '1', '-q:v', '4', out]); fs.unlinkSync(l);
};
folha(arqs.e, path.join(saida, 'folha_emendas.jpg'), 3);
folha(arqs.n.slice(0, 10).concat(arqs.z), path.join(saida, 'folha_novas_1.jpg'), 3);
folha(arqs.n.slice(10), path.join(saida, 'folha_novas_2.jpg'), 3);
console.log(tempos.map(([n, t]) => n + '@' + t.toFixed(1)).join('  '));

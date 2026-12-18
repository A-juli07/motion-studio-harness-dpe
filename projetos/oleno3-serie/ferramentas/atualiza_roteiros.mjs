// Atualiza os geradores dos roteiros em Word depois do gancho novo do ep. 4.
// uso: node atualiza_roteiros.mjs <pasta dos geradores>
import fs from 'node:fs';
import path from 'node:path';
const D = process.argv[2];
const troca = (arq, pares) => { const f = path.join(D, arq); let s = fs.readFileSync(f, 'utf8');
  for (const [a, b] of pares) { if (!s.includes(a)) throw new Error(`${arq}: não achei "${a.slice(0, 50)}"`); s = s.split(a).join(b); }
  fs.writeFileSync(f, s, 'utf8'); };

// duração total lida do roteiro_completo.md, em vez de escrita à mão
const lerTotal = "const TOTAL = (fs.readFileSync(entrada, 'utf8').match(/Duração total: (\\d+:\\d\\d)/) || [])[1] || '?';\n";

let s = fs.readFileSync(path.join(D, 'roteiro_docx.js'), 'utf8');
const i0 = s.indexOf("  if (/^Episódio 4/.test(ep.titulo)) {"), i1 = s.indexOf('});', i0);
if (i0 < 0 || i1 < 0) throw new Error('roteiro_docx.js: não achei a nota do ep. 4');
s = s.slice(0, i0) + s.slice(i1);
fs.writeFileSync(path.join(D, 'roteiro_docx.js'), s, 'utf8');
troca('roteiro_docx.js', [['Duração total: 15:39.', 'Duração total: ${TOTAL}.'], ['const eps = [];', lerTotal + 'const eps = [];']]);

troca('roteiro_tela_docx.js', [
  ['Duração total: 15:39. São', 'Duração total: ${TOTAL}. São'],
  ["'Sete episódios emendados (a vinheta só na abertura). Duração total: 15:39. Voz: Samuel (ElevenLabs).'", '`Sete episódios emendados (a vinheta só na abertura). Duração total: ${TOTAL}. Voz: Samuel (ElevenLabs).`'],
  ['const eps = [];', lerTotal + 'const eps = [];'],
]);

s = fs.readFileSync(path.join(D, 'tela.js'), 'utf8');
const n0 = s.indexOf("    4: 'Em todo o episódio"), n1 = s.indexOf('\n', n0);
s = s.slice(0, n0) + "    4: 'Em todo o episódio, uma régua com os meses de 2026 corre na base da tela e marca o mês de cada fato.'," + s.slice(n1);
const g0 = s.indexOf("      'Hoje: “2023 × 2026 · o que mudou”"), g1 = s.indexOf('\n', g0);
if (n0 < 0 || g0 < 0) throw new Error('tela.js: não achei as linhas do ep. 4');
s = s.slice(0, g0) + "      '“A seguir · Itinerante e projetos sociais”. “A Defensoria também foi” e, em letras grandes, “até onde as pessoas estão”. Embaixo, uma rota tracejada se desenha passando por cinco pontos; o último, em dourado, pulsa. Fecha com o logo da Defensoria.'," + s.slice(g1);
fs.writeFileSync(path.join(D, 'tela.js'), s, 'utf8');
console.log('geradores atualizados');

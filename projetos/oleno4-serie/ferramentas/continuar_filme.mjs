// Atualiza o CONTINUAR.md depois de o filme inteiro ter sido montado. uso: node continuar_filme.mjs <CONTINUAR.md>
import fs from 'node:fs';
const f = process.argv[2];
let s = fs.readFileSync(f, 'utf8');
const a = s.indexOf('## Próximo vídeo: o filme inteiro'), b = s.indexOf('## Pendências');
if (a < 0 || b < 0) throw new Error('não achei as seções');
const nova = `## Filme inteiro: feito em 15/12/2026
Os sete episódios foram renderizados nesta máquina e montados em \`entregas/oleno_serie_completa_16x9.mp4\`
(15:38, 1920×1080, -13,9 LUFS) e numa cópia leve \`oleno_serie_completa_leve_720p.mp4\`. Nesta rodada:
- O gancho do ep. 4 foi regravado ("Mas a Defensoria também foi até onde as pessoas estão.") e a cena 19 refeita.
- A trilha da série ficou sem sininho (\`bell\` e \`tick\` mudos em \`trilha_base.mjs\`; \`cfg.sinos = true\` traz de volta).
- Para refazer tudo: trilha de cada episódio, \`node motor/render.mjs projetos/<ep> final\` (1 a 3 min cada) e
  \`sh ../projetos/oleno-serie/montar_filme.sh\` dentro de \`entregas/\`.
O roteiro das falas de todos os episódios, com os tempos no filme, está em \`projetos/oleno-serie/roteiro_completo.md\`
(gerado das falas e dos \`tempo.json\`). A versão com a coluna "Na tela" está em \`roteiro_completo_tela.md\`;
as descrições ficam em \`tela.js\` e o Word sai de \`roteiro_tela_docx.js\`. Se uma cena mudar, atualizar \`tela.js\`.

`;
s = s.slice(0, a) + nova + s.slice(b);
const l0 = s.indexOf('- Ep. 4: regravar só a fala'), l1 = s.indexOf('\n', l0);
if (l0 < 0) throw new Error('não achei a pendência do ep. 4');
s = s.slice(0, l0) + '- Ninguém ouviu ainda o áudio do filme inteiro: pedir para a Ana Julia conferir a fala nova do ep. 4 e o som sem sininho.' + s.slice(l1);
fs.writeFileSync(f, s, 'utf8');
console.log('CONTINUAR.md atualizado');

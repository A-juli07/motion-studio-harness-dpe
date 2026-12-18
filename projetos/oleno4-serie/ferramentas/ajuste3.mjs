// 3ª revisão do ep. 5: a foto da plateia é de Boa Vista 2024 (a câmera 0V3A marca 365 dias a menos), então sai de 2023 e vai para 2024.
import fs from 'node:fs';
const arq = process.argv[2]; let s = fs.readFileSync(arq, 'utf8'); let n = 0;
const tr = (a, b) => { if (!s.includes(a)) throw new Error('não achei: ' + a.slice(0, 70)); s = s.replace(a, () => b); n++; };
tr("fotos:[['casados_publico','50% 50%'],['fronteiras_ginasio','40% 50%',['sem']]],", "fotos:[['fronteiras_ginasio','40% 50%'],['fronteiras_aliancas','45% 35%',['sem']]],");
tr("fotos:[['casados_palco','55% 40%'],['amar_casal','50% 30%',['toda']],['prisional_mesa','45% 50%',['direito']]],", "fotos:[['casados_publico','50% 50%'],['amar_casal','50% 30%',['toda']],['prisional_mesa','45% 50%',['direito']]],");
fs.writeFileSync(arq, s); console.log('trocas', n);

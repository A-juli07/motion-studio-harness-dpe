// Versão 3 (aprovado em 17/12/2026): tira as falas de passagem de ano e as do CONDEGE espalhadas pelos anos,
// ajusta os resumos e cria o bloco do CONDEGE no fim do comparativo. Mexe só em projetos/oleno5-ep*.
// uso: node projetos/oleno5-serie/ferramentas/falas_v3.mjs   (apaga os wavs das falas que saem ou mudam; depois gravar as que faltam)
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const PROJ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const M = {
 'oleno5-ep0-abertura': { remove: ['08_transicao'] },
 'oleno5-ep1-2023': { remove: ['06_condege', '12_gancho'], troca: { '11_placar': 'Dois mil e vinte e três em resumo: uma lei complementar, a primeira revisão salarial da gestão, três resoluções e mais de mil e seiscentos atendimentos no sistema prisional.' } },
 'oleno5-ep2-2024': { remove: ['05_convenio_condege', '08_todos_os_cantos', '09_reconducao', '18_gancho'], troca: { '17_placar': 'Dois mil e vinte e quatro em resumo: duas leis, dois prédios inaugurados, duas novas parcerias, o primeiro Mutirão da Inclusão e mais de quatro mil e setecentos atendimentos no sistema prisional.' } },
 'oleno5-ep3-2025': { remove: ['06_condege_sede', '06b_condege_espaco', '07_condege_legado', '07b_condege_articulacao', '14_gancho'], troca: { '13_placar': 'Dois mil e vinte e cinco em resumo: um novo prédio, a revisão de quatro vírgula oitenta e três por cento e oitocentos e quarenta e sete atendimentos no Mutirão da Inclusão.' } },
 'oleno5-ep4-2026': { remove: ['19_gancho'] },
 'oleno5-ep5-itinerante': { remove: ['15_gancho'] },
 'oleno5-ep6-comparativo': { troca: { '09_obras': 'Em quatro anos: sete leis sancionadas e quatro prédios inaugurados.' },
   nova: [['10_social', '10b_condege', 'No cenário nacional, o Doutor Oleno presidiu por dois mandatos consecutivos, de dois mil e vinte e três a dois mil e vinte e cinco, o Conselho Nacional das Defensoras e Defensores Públicos-Gerais, o Condege.'],
          ['10b_condege', '10c_condege_legado', 'Nesse período, o conselho atualizou o estatuto, regularizou o CNPJ, abriu conta própria e passou a ter financiamento compartilhado entre as Defensorias.'],
          ['10c_condege_legado', '10d_condege_plano', 'Com o Ministério da Justiça, lançou o Plano Nacional Defensoria em Todos os Cantos. E, em Brasília, inaugurou a sua sede definitiva.']] },
};
for (const [ep, { remove = [], troca = {}, nova = [] }] of Object.entries(M)) { const dir = path.join(PROJ, ep), fp = path.join(dir, 'falas.txt');
  let ls = fs.readFileSync(fp, 'utf8').split('\n'); const nome = l => l.includes('|') && !l.startsWith('#') ? l.slice(0, l.indexOf('|')).trim() : null;
  for (const r of remove) { if (!ls.some(l => nome(l) === r)) console.log('  (já sem)', ep, r); ls = ls.filter(l => nome(l) !== r); }
  ls = ls.map(l => troca[nome(l)] ? `${nome(l)} | ${troca[nome(l)]}` : l);
  for (const [dep, n, txt] of nova) { if (ls.some(l => nome(l) === n)) continue; const i = ls.findIndex(l => nome(l) === dep); if (i < 0) throw new Error(ep + ': não achei ' + dep); ls.splice(i + 1, 0, `${n} | ${txt}`); }
  fs.writeFileSync(fp, ls.join('\n'));
  const pal = path.join(dir, 'palavras.json'), PAL = fs.existsSync(pal) ? JSON.parse(fs.readFileSync(pal)) : {};
  for (const r of [...remove, ...Object.keys(troca)]) { const w = path.join(dir, 'audio', 'linhas', r + '.wav');
    if (fs.existsSync(w) && (remove.includes(r) || !fs.existsSync(w + '.v3'))) { fs.rmSync(w); console.log('  wav apagado', ep, r); } delete PAL[r]; }
  fs.writeFileSync(pal, JSON.stringify(PAL));
  console.log(ep, '->', ls.filter(nome).length, 'falas'); }

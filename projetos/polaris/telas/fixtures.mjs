// Gera fixtures/*.json (dados FICTÍCIOS: nomes inventados, CPFs e números de documento sem valor real).
//   node projetos/polaris/telas/fixtures.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const AQUI = path.dirname(fileURLToPath(import.meta.url));
const salvar = (nome, obj) => fs.writeFileSync(path.join(AQUI, 'fixtures', nome + '.json'), JSON.stringify(obj, null, 1));
const pag = (result, count = result.length) => ({ count, limit: 10, offset: 0, result });
const uid = (p, n) => `${p}-0000-4000-8000-${String(n).padStart(12, '0')}`;

// ---------- unidades (lotações) ----------
const UN = {
  DPG: { id: uid('aaaaaaa1', 1), sigla: 'DPG', nome: 'Defensoria Pública-Geral' },
  DGP: { id: uid('aaaaaaa1', 2), sigla: 'DGP', nome: 'Diretoria de Gestão de Pessoas' },
  NDC: { id: uid('aaaaaaa1', 3), sigla: 'NDC', nome: 'Núcleo de Defesa do Consumidor' },
  NDF: { id: uid('aaaaaaa1', 4), sigla: 'NDF', nome: 'Núcleo de Defesa da Família' },
  DTI: { id: uid('aaaaaaa1', 5), sigla: 'DTI', nome: 'Diretoria de Tecnologia da Informação' },
  NCR: { id: uid('aaaaaaa1', 6), sigla: 'NCR', nome: 'Núcleo Criminal' },
  DAF: { id: uid('aaaaaaa1', 7), sigla: 'DAF', nome: 'Diretoria Administrativo-Financeira' },
  NIN: { id: uid('aaaaaaa1', 8), sigla: 'NIN', nome: 'Núcleo do Interior' },
};

// ---------- cargos ----------
const CG = {
  DEF: { id: uid('bbbbbbb1', 1), nome: 'Defensor Público' },
  ANA: { id: uid('bbbbbbb1', 2), nome: 'Analista Jurídico' },
  TEC: { id: uid('bbbbbbb1', 3), nome: 'Técnico Administrativo' },
  ATI: { id: uid('bbbbbbb1', 4), nome: 'Analista de Tecnologia da Informação' },
  ASS: { id: uid('bbbbbbb1', 5), nome: 'Assessor Técnico' },
  CHF: { id: uid('bbbbbbb1', 6), nome: 'Chefe de Divisão' },
  EST: { id: uid('bbbbbbb1', 7), nome: 'Estagiário de Direito' },
  REQ: { id: uid('bbbbbbb1', 8), nome: 'Agente Administrativo (requisitado)' },
};

// ---------- servidores (todos fictícios) ----------
const S = [
  ['Ana Lacerda', '111.222.333-01', 'EFETIVO', 'ANA', 'DGP'],
  ['Bruno Henrique Tavares', '111.222.333-02', 'MEMBRO', 'DEF', 'NDC'],
  ['Camila Rocha Valente', '111.222.333-03', 'COMISSIONADO', 'ASS', 'DPG'],
  ['Daniel Prado Siqueira', '111.222.333-04', 'EFETIVO', 'ATI', 'DTI'],
  ['Elisa Furtado Nogueira', '111.222.333-05', 'MEMBRO', 'DEF', 'NDF'],
  ['Fábio Costa Albuquerque', '111.222.333-06', 'EFETIVO', 'TEC', 'DAF'],
  ['Gabriela Lins Barreto', '111.222.333-07', 'ESTAGIARIO', 'EST', 'NCR'],
  ['Heitor Mendes Carvalho', '111.222.333-08', 'REQUISITADO', 'REQ', 'NIN'],
  ['Isadora Vieira Campos', '111.222.333-09', 'COMISSIONADO', 'CHF', 'DGP'],
  ['João Pedro Sampaio', '111.222.333-10', 'EFETIVO', 'ANA', 'NDC'],
];
const vinc = S.map(([nome, cpf, tipo, cargo, lot], i) => ({
  id: uid('ccccccc1', i + 1), ativo: true, tipo,
  pessoa: { id: uid('ddddddd1', i + 1), nome, cpf },
  vinculo_vigente: { cargo: CG[cargo], lotacao: { id: UN[lot].id, sigla: lot }, provimento_id: uid('eeeeeee1', i + 1), vinculo_lotacao_id: uid('fffffff1', i + 1) },
}));
const TOT = { MEMBRO: 64, EFETIVO: 187, COMISSIONADO: 92, REQUISITADO: 23, ESTAGIARIO: 118 };
const vincFix = { 'GET /rh/vinculos': pag(vinc, 484), 'GET /rh/vinculos?limit=1': pag(vinc.slice(0, 1), 484) };
for (const [t, n] of Object.entries(TOT)) vincFix[`GET /rh/vinculos?tipo=${t}&limit=1`] = pag(vinc.filter(v => v.tipo === t).slice(0, 1), n);

// ---------- ficha da servidora principal (Ana Beatriz, efetiva) ----------
const PUB = (numero, ano, tipo = 'PORTARIA', n = 1) => ({ id: uid('9999999' + n, Number(numero.replace(/\D/g, '')) || n), numero, ano, tipo });
const ana = vinc[0];
const detalhe = {
  id: ana.id, tipo: 'EFETIVO', ativo: true, criado_em: '2026-03-02T10:15:00-04:00',
  criado_por: { id: uid('ababab01', 1), nome: 'Clara Menezes' },
  designacao_de_funcao_de_confianca_vigente: null, desligamento: null,
  estabilizacao: null,
  pessoa: {
    id: ana.pessoa.id, nome: ana.pessoa.nome, cpf: ana.pessoa.cpf, nome_social: null, data_nascimento: '1991-06-14', sexo: 'F',
    email: 'ana.lacerda@exemplo.def.br', telefone: '(95) 90000-0101', estado_civil: 'CASADO', escolaridade: 'ESPECIALIZACAO',
    nome_mae: 'Rita Moraes Lacerda', nome_pai: 'Paulo Lacerda',
    contato_emergencia_nome: 'Paulo Lacerda', contato_emergencia_telefone: '(95) 90000-0202',
    nacionalidade: { codigo_iso: 'BR', nome: 'Brasil' }, pais_nascimento: { codigo_iso: 'BR', nome: 'Brasil' },
    naturalidade: { codigo: 1400100, nome: 'Boa Vista', uf_sigla: 'RR' },
    endereco: { logradouro: 'Rua das Acácias', numero: '100', complemento: 'Casa 2', bairro: 'Centro', cep: '69300-000',
      municipio: { codigo: 1400100, nome: 'Boa Vista', uf_sigla: 'RR' } },
  },
  provimento_de_base: {
    id: ana.vinculo_vigente.provimento_id, cargo: CG.ANA, data_exercicio: '2026-03-16',
    posse: { data_posse: '2026-03-09', publicacao: PUB('118', 2026) },
    publicacao: PUB('097', 2026, 'PORTARIA', 2), publicacao_exercicio: PUB('131', 2026, 'PORTARIA', 3),
  },
  provimento_em_comissao: null,
  totais: { provimentos_historicos: 1, vinculos_lotacao_historicos: 2 },
  vinculo_lotacao_vigente: { id: ana.vinculo_vigente.vinculo_lotacao_id, data_inicio: '2026-08-03', lotacao: UN.DGP, publicacao: PUB('402', 2026, 'PORTARIA', 4) },
};
const base = `/rh/vinculos/${ana.id}`;
const fichaFix = {
  [`GET ${base}`]: detalhe,
  [`GET ${base}/dados-sensiveis`]: { doador_de_orgaos: true, doador_de_sangue: true, fator_rh: 'POSITIVO', grupo_sanguineo: 'O', orientacao_sexual: null, raca_cor: 'PARDA' },
  [`GET ${base}/deficiencia`]: null,
  [`GET ${base}/documentos-pessoais`]: {
    rg: { numero: '0000101', orgao_emissor: 'SSP', uf: 'RR', data_expedicao: '2009-05-20', segunda_via: false },
    titulo_eleitor: { numero: '0000 0000 0101', zona: 1, secao: 101, data_emissao: '2009-08-11', municipio: { codigo: 1400100, nome: 'Boa Vista', uf_sigla: 'RR' } },
    cnh: { numero: '00000000101', categoria: 'B', uf: 'RR', validade: '2030-06-14', data_emissao: '2025-06-14', primeira_habilitacao: '2010-02-01' },
    nis: null, reservista: null,
    conselho_profissional: { conselho: 'OAB', numero: '0101', uf: 'RR', data_inscricao: '2015-04-10' },
  },
  [`GET ${base}/formacoes-academicas`]: [
    { id: uid('cfcfcf01', 1), grau: 'SUPERIOR_COMPLETO', curso: 'Direito', instituicao: 'Universidade Exemplo', situacao: 'CONCLUIDA', data_inicio: '2009-02-01', data_conclusao: '2013-12-15', carga_horaria: 3700 },
    { id: uid('cfcfcf01', 2), grau: 'ESPECIALIZACAO', curso: 'Gestão Pública', instituicao: 'Instituto Exemplo de Ensino', situacao: 'CONCLUIDA', data_inicio: '2018-03-01', data_conclusao: '2019-09-30', carga_horaria: 420 },
  ],
};

salvar('vinculos', vincFix);
salvar('localidades', {
  'GET /localidades/ufs': [{ sigla: 'RR', nome: 'Roraima' }, { sigla: 'AM', nome: 'Amazonas' }],
  'GET /localidades/paises': [{ codigo_iso: 'BR', nome: 'Brasil' }],
});
salvar('ficha', fichaFix);

// ---------- cargos ----------
const cargo = (k, tipo, cod, esc, ch, carreira, area, vt, vp, pub) => ({ id: CG[k].id, nome: CG[k].nome, tipo, codigo: cod, escolaridade_minima: esc,
  carga_horaria_semanal: ch, carreira, area_de_formacao: area, ativo: true, vagas_total: vt, vagas_providas: vp, vagas_livres: vt == null ? null : vt - vp, publicacao: pub });
const cargos = [
  cargo('ANA', 'EFETIVO', 'AJ-01', 'SUPERIOR', 40, 'Apoio Técnico', 'Direito', 60, 52, { id: uid('99999990', 11), numero: '012', ano: 2019, tipo: 'LEI' }),
  cargo('ATI', 'EFETIVO', 'AT-02', 'SUPERIOR', 40, 'Apoio Técnico', 'Tecnologia da Informação', 15, 11, { id: uid('99999990', 11), numero: '012', ano: 2019, tipo: 'LEI' }),
  cargo('ASS', 'COMISSAO', 'CC-04', 'SUPERIOR', 40, null, null, 40, 33, { id: uid('99999990', 12), numero: '031', ano: 2022, tipo: 'LEI' }),
  cargo('CHF', 'COMISSAO', 'CC-03', 'SUPERIOR', 40, null, null, 18, 16, { id: uid('99999990', 12), numero: '031', ano: 2022, tipo: 'LEI' }),
  cargo('DEF', 'MEMBRO', 'DP-01', 'SUPERIOR', 40, 'Defensoria Pública', 'Direito', 80, 64, { id: uid('99999990', 13), numero: '053', ano: 2001, tipo: 'LEI' }),
  { id: uid('bbbbbbb1', 9), nome: 'Coordenador de Núcleo', tipo: 'FUNCAO_CONFIANCA', codigo: 'FC-02', escolaridade_minima: 'SUPERIOR', carga_horaria_semanal: 40, carreira: null, area_de_formacao: null, ativo: true, vagas_total: 12, vagas_providas: 10, vagas_livres: 2, publicacao: { id: uid('99999990', 12), numero: '031', ano: 2022, tipo: 'LEI' } },
  cargo('TEC', 'EFETIVO', 'TA-03', 'MEDIO', 40, 'Apoio Administrativo', null, 90, 81, { id: uid('99999990', 11), numero: '012', ano: 2019, tipo: 'LEI' }),
  cargo('REQ', 'REQUISITADO', null, 'MEDIO', 40, null, null, null, null, null),
];
salvar('cargos', { 'GET /rh/cargos': pag(cargos, 21) });

// ---------- unidades ----------
const TU = { ORG: { id: uid('7a7a7a7a', 1), nome: 'Órgão' }, DIR: { id: uid('7a7a7a7a', 2), nome: 'Diretoria' }, NUC: { id: uid('7a7a7a7a', 3), nome: 'Núcleo' }, DIV: { id: uid('7a7a7a7a', 4), nome: 'Divisão' }, COO: { id: uid('7a7a7a7a', 5), nome: 'Coordenação' } };
const CM = { BV: { id: uid('7b7b7b7b', 1), nome: 'Boa Vista' }, CA: { id: uid('7b7b7b7b', 2), nome: 'Caracaraí' }, RO: { id: uid('7b7b7b7b', 3), nome: 'Rorainópolis' } };
const pai = k => ({ id: UN[k].id, nome: UN[k].nome, sigla: UN[k].sigla });
const extraUn = {
  DCP: { id: uid('aaaaaaa1', 9), sigla: 'DCP', nome: 'Divisão de Cadastro e Pagamento' },
  DDP: { id: uid('aaaaaaa1', 10), sigla: 'DDP', nome: 'Divisão de Desenvolvimento de Pessoas' },
  NCA: { id: uid('aaaaaaa1', 11), sigla: 'NCA', nome: 'Núcleo de Caracaraí' },
  NRO: { id: uid('aaaaaaa1', 12), sigla: 'NRO', nome: 'Núcleo de Rorainópolis' },
  CNU: { id: uid('aaaaaaa1', 13), sigla: 'CNU', nome: 'Coordenação dos Núcleos' },
};
Object.assign(UN, extraUn);
const un = (k, tipo, pk, cm = CM.BV) => ({ id: UN[k].id, nome: UN[k].nome, sigla: k, ativo: true, tipo_unidade: TU[tipo], comarca: cm, unidade_pai: pk ? pai(pk) : null });
const unidades = [
  un('DPG', 'ORG', null), un('DGP', 'DIR', 'DPG'), un('DAF', 'DIR', 'DPG'), un('DTI', 'DIR', 'DPG'),
  un('DCP', 'DIV', 'DGP'), un('DDP', 'DIV', 'DGP'),
  un('CNU', 'COO', 'DPG'),
  un('NDC', 'NUC', 'CNU'), un('NDF', 'NUC', 'CNU'), un('NCR', 'NUC', 'CNU'), un('NIN', 'NUC', 'CNU'),
  un('NCA', 'NUC', 'NIN', CM.CA), un('NRO', 'NUC', 'NIN', CM.RO),
];
const unOrd = [...unidades].sort((a, b) => a.nome.localeCompare(b.nome));
salvar('unidades', {
  'GET /estrutura/unidades': pag(unOrd, 13),
  // busca do campo de lotação (autocomplete): ?q=
  'GET /estrutura/unidades?q=Núcleo': pag(unOrd.filter(u => u.nome.startsWith('Núcleo')), 6),
  'GET /estrutura/tipos-unidade': pag(Object.values(TU).map(t => ({ ...t, ativo: true, descricao: t.nome })), 5),
  'GET /estrutura/comarcas': pag([
    { ...CM.BV, municipio_sede: { codigo: 1400100, nome: 'Boa Vista', uf_sigla: 'RR' }, quantidade_municipios: 4 },
    { ...CM.CA, municipio_sede: { codigo: 1400209, nome: 'Caracaraí', uf_sigla: 'RR' }, quantidade_municipios: 2 },
    { ...CM.RO, municipio_sede: { codigo: 1400472, nome: 'Rorainópolis', uf_sigla: 'RR' }, quantidade_municipios: 2 },
  ], 3),
});

// ---------- desligamentos ----------
const desl = (n, nome, tipoP, tipo, data, pubn) => ({ id: uid('dededede', n), anulado: false, data, tipo,
  pessoa: { id: uid('ddddddd2', n), nome, tipo: tipoP }, publicacao: pubn ? { id: uid('99999991', n), numero: pubn, ano: 2026, tipo: 'PORTARIA' } : null });
salvar('desligamentos', { 'GET /rh/desligamentos': pag([
  desl(1, 'Lucas Andrade Peixoto', 'SERVIDOR', 'EXONERACAO', '2026-11-24', '688'),
  desl(2, 'Mariana Teles Fontes', 'ESTAGIARIO', 'DESLIGAMENTO_DE_ESTAGIARIO', '2026-11-18', '671'),
  desl(3, 'Otávio Reis Damasceno', 'SERVIDOR', 'APOSENTADORIA', '2026-11-03', '640'),
  desl(4, 'Patrícia Gomes Aranha', 'SERVIDOR', 'FIM_DE_REQUISICAO', '2026-10-27', '622'),
  desl(5, 'Renato Brito Salgado', 'SERVIDOR', 'POSSE_EM_CARGO_INACUMULAVEL', '2026-10-15', '603'),
  desl(6, 'Sofia Lemos Quintela', 'ESTAGIARIO', 'DESLIGAMENTO_DE_ESTAGIARIO', '2026-09-30', '577'),
], 6) });

// ---------- publicações ----------
const pubL = (n, tipo, numero, data, ementa, veic, vinc) => ({ id: uid('99999992', n), tipo, numero, ano: 2026, data_expedicao: data,
  data_publicacao: veic ? data : null, ementa, veiculo_publicacao: veic, vinculada: vinc });
salvar('publicacoes', { 'GET /publicacoes': pag([
  pubL(1, 'PORTARIA', '702', '2026-11-27', 'Nomeia João Pedro Sampaio para o cargo de Analista Jurídico.', 'DOE-RR', true),
  pubL(2, 'PORTARIA', '698', '2026-11-26', 'Lota Daniel Prado Siqueira na Diretoria de Tecnologia da Informação.', 'DOE-RR', true),
  pubL(3, 'PORTARIA', '688', '2026-11-24', 'Exonera, a pedido, Lucas Andrade Peixoto do cargo de Técnico Administrativo.', 'DOE-RR', true),
  pubL(4, 'PORTARIA', '681', '2026-11-20', 'Designa Isadora Vieira Campos para a função de Coordenador de Núcleo.', 'DOE-RR', true),
  pubL(5, 'RESOLUCAO', '044', '2026-11-19', 'Aprova o calendário de recesso forense de 2026.', 'DOE-RR', false),
  pubL(6, 'PORTARIA', '671', '2026-11-18', 'Desliga a estagiária Mariana Teles Fontes por conclusão do estágio.', 'DOE-RR', true),
  pubL(7, 'PORTARIA', '665', '2026-11-13', 'Renova a cessão de Heitor Mendes Carvalho por mais doze meses.', 'DOE-RR', true),
  pubL(8, 'EDITAL', '009', '2026-11-10', 'Abre seleção pública de estagiários de Direito.', 'DOE-RR', false),
], 214),
});

// ---------- históricos da ficha ----------
salvar('historicos', {
  [`GET ${base}/historico-de-lotacoes`]: pag([
    { id: uid('fffffff1', 1), data_inicio: '2026-08-03', data_fim: null, vigente: true, lotacao: UN.DGP, publicacao: PUB('402', 2026, 'PORTARIA', 4) },
    { id: uid('fffffff2', 1), data_inicio: '2026-03-16', data_fim: '2026-08-02', vigente: false, lotacao: UN.NDC, publicacao: PUB('132', 2026, 'PORTARIA', 5) },
  ], 2),
  [`GET ${base}/provimentos`]: pag([
    { id: ana.vinculo_vigente.provimento_id, cargo: { ...CG.ANA, codigo: 'AJ-01', tipo: 'EFETIVO' }, forma: 'NOMEACAO', natureza: 'BASE', vigente: true,
      data_inicio: '2026-03-09', data_fim: null, data_exercicio: '2026-03-16', exoneracao: null,
      posse: { data_posse: '2026-03-09', publicacao: PUB('118', 2026) }, publicacao: PUB('097', 2026, 'PORTARIA', 2), publicacao_exercicio: PUB('131', 2026, 'PORTARIA', 3) },
  ], 1),
});

export { UN, CG, vinc, uid, pag, PUB };

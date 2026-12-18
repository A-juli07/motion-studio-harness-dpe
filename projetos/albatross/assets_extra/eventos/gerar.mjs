// Gera as fixtures das telas de Eventos (lista, detalhe, assistente, divulgar, inscritos, resumo, inscrição pública)
// e os arquivos de apoio (banner, QR com URL fictícia). Tudo fictício; ruído semeado (mulberry32).
//   cd /home/anaju/motion-studio-harness && node projetos/albatross/assets_extra/eventos/gerar.mjs [--sem-imagens]
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const PROJ = path.resolve(AQUI, '..', '..');
const SAIDA = path.join(PROJ, 'telas', 'fixtures', 'eventos.json');

function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rnd = mulberry32(20261130);
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const pesado = (pares) => { const tot = pares.reduce((s, [, w]) => s + w, 0); let r = rnd() * tot; for (const [v, w] of pares) { if ((r -= w) < 0) return v; } return pares[pares.length - 1][0]; };

// ── IDs ─────────────────────────────────────────────────────────
export const TOKEN = 'Rk7mQ2vX9tLp4WnZ8cYb3A';
export const URL_FICTICIA = 'https://eventos.exemplo.def.br';
const ID = {
  mutRasc: 'a1f0c3d2-6b1e-4c1e-8b2a-3f5d7e9a0101', mutRascEv: 'b2e1d4c3-7c2f-4d2f-9c3b-4a6e8f0b0101',
  mutPub: '5f3c2a10-7b1e-4c2d-9a3e-6d1f0e8b2a01' /* mesmo id do Painel/Triagem (fixtures/campo.json) */, mutPubEv: 'b2e1d4c3-7c2f-4d2f-9c3b-4a6e8f0b0102',
  rural: 'a1f0c3d2-6b1e-4c1e-8b2a-3f5d7e9a0103', ruralEv: 'b2e1d4c3-7c2f-4d2f-9c3b-4a6e8f0b0103',
  capac: 'a1f0c3d2-6b1e-4c1e-8b2a-3f5d7e9a0104', capacEv: 'b2e1d4c3-7c2f-4d2f-9c3b-4a6e8f0b0104',
  itin: 'a1f0c3d2-6b1e-4c1e-8b2a-3f5d7e9a0105', itinEv: 'b2e1d4c3-7c2f-4d2f-9c3b-4a6e8f0b0105',
  migr: 'a1f0c3d2-6b1e-4c1e-8b2a-3f5d7e9a0106', migrEv: 'b2e1d4c3-7c2f-4d2f-9c3b-4a6e8f0b0106',
  pensao: 'a1f0c3d2-6b1e-4c1e-8b2a-3f5d7e9a0107', pensaoEv: 'b2e1d4c3-7c2f-4d2f-9c3b-4a6e8f0b0107',
};
const pid = (n) => `c3d2e1f0-9a8b-4c7d-8e6f-5a4b3c2d${String(n).padStart(4, '0')}`;

// ── Perguntas do Mutirão ────────────────────────────────────────
const P = (n, o) => ({ id: pid(n), label_es: '', opcoes: null, opcoes_es: null, allow_other: false, descricao: '', descricao_es: '', obrigatoria: true, ...o });
const ASSUNTOS = ['Pensão alimentícia', 'Divórcio e guarda de filhos', 'Documentos e registro civil', 'Direito do consumidor', 'Moradia e posse'];
const ASSUNTOS_ES = ['Pensión alimenticia', 'Divorcio y custodia de hijos', 'Documentos y registro civil', 'Derecho del consumidor', 'Vivienda y posesión'];
const RENDAS = ['Até 1 salário mínimo', 'De 1 a 2 salários mínimos', 'De 2 a 3 salários mínimos', 'Mais de 3 salários mínimos'];
const RENDAS_ES = ['Hasta 1 salario mínimo', 'De 1 a 2 salarios mínimos', 'De 2 a 3 salarios mínimos', 'Más de 3 salarios mínimos'];
const CANAIS = ['Rádio', 'WhatsApp', 'Redes sociais', 'Escola', 'Agente comunitário'];
const CANAIS_ES = ['Radio', 'WhatsApp', 'Redes sociales', 'Escuela', 'Agente comunitario'];
const PERGUNTAS = [
  P(1, { ordem: 0, tipo: 'section', obrigatoria: false, label: 'Atendimento', label_es: 'Atención', descricao: 'Conte o que você precisa resolver com a Defensoria.', descricao_es: 'Cuéntenos qué necesita resolver con la Defensoría.' }),
  P(2, { ordem: 1, tipo: 'select', label: 'Qual assunto você quer tratar?', label_es: '¿Qué asunto quiere tratar?', opcoes: ASSUNTOS, opcoes_es: ASSUNTOS_ES, allow_other: true }),
  P(3, { ordem: 2, tipo: 'select', label: 'Já foi atendido pela Defensoria antes?', label_es: '¿Ya fue atendido por la Defensoría antes?', opcoes: ['Sim', 'Não'], opcoes_es: ['Sí', 'No'] }),
  P(4, { ordem: 3, tipo: 'textarea', obrigatoria: false, label: 'Conte brevemente a sua situação', label_es: 'Cuente brevemente su situación', descricao: 'Opcional. Ajuda a equipe a separar os documentos do seu caso.', descricao_es: 'Opcional. Ayuda al equipo a preparar los documentos de su caso.' }),
  P(5, { ordem: 4, tipo: 'section', obrigatoria: false, label: 'Sobre você', label_es: 'Sobre usted', descricao: 'Dados usados só para organizar o atendimento.', descricao_es: 'Datos usados solo para organizar la atención.' }),
  P(6, { ordem: 5, tipo: 'date', label: 'Data de nascimento', label_es: 'Fecha de nacimiento' }),
  P(7, { ordem: 6, tipo: 'select', label: 'Renda familiar mensal', label_es: 'Ingreso familiar mensual', opcoes: RENDAS, opcoes_es: RENDAS_ES }),
  P(8, { ordem: 7, tipo: 'number', label: 'Quantas pessoas moram na sua casa?', label_es: '¿Cuántas personas viven en su casa?' }),
  P(9, { ordem: 8, tipo: 'multiselect', obrigatoria: false, label: 'Como ficou sabendo do mutirão?', label_es: '¿Cómo se enteró de la jornada?', opcoes: CANAIS, opcoes_es: CANAIS_ES }),
  P(10, { ordem: 9, tipo: 'checkbox', label: 'Declaro que as informações acima são verdadeiras', label_es: 'Declaro que la información anterior es verdadera' }),
];
const semSecao = PERGUNTAS.filter((p) => p.tipo !== 'section');

// ── Textos do evento ────────────────────────────────────────────
const TITULO = 'Mutirão de Atendimento – Bairro Exemplo';
const TITULO_ES = 'Jornada de Atención – Barrio Ejemplo';
const LOCAL = 'Escola Estadual Exemplo – Rua Exemplo, 100, Bairro Exemplo';
const DESCRICAO = [
  'Atendimento gratuito, por ordem de chegada, com prioridade para idosos e pessoas com deficiência.',
  'Traga documento com foto, CPF e comprovante de residência.',
  'Chegue até as 8h30 para a triagem.',
].join('\n');
const DESCRICAO_ES = [
  'Atención gratuita, por orden de llegada, con prioridad para adultos mayores y personas con discapacidad.',
  'Traiga un documento con foto, CPF y comprobante de domicilio.',
  'Llegue antes de las 8:30 para la clasificación.',
].join('\n');

const base = (o) => ({
  tipo: 'evento', evento_descricao: '', evento_data: null, evento_permite_multiplos_parceiros_publico: false,
  titulo_es: '', descricao_es: '', publico_alvo: 'externo', endereco_acesso: '', data_fim: null, hora_inicio: null, hora_fim: null,
  inscricoes_inicio: null, inscricoes_fim: null, inscricoes_encerradas_em: null, inscricoes_abertas: false,
  capacidade_participantes: null, situacao_inscricoes: 'indisponiveis', vagas_ocupadas: 0, vagas_restantes: null,
  status: 'draft', public_token: null, banner: null, logo: null, background_image: null, background_color: '',
  layout_publico: 'split', perguntas: [], perguntas_resumo: { total: 0, obrigatorias: 0, secoes: 0 }, ...o,
});
const resumoP = (ps) => ({ total: ps.filter((p) => p.tipo !== 'section').length, obrigatorias: ps.filter((p) => p.tipo !== 'section' && p.obrigatoria).length, secoes: ps.filter((p) => p.tipo === 'section').length });
const simples = (labels) => labels.map((l, i) => P(900 + i + labels.length * 7, { ordem: i, tipo: l[1] || 'text', label: l[0], opcoes: l[2] || null }));

const CAPACIDADE = 450;
const mutirao = (id, evento, extra) => base({
  id, evento, evento_titulo: TITULO, evento_local: LOCAL, evento_descricao: DESCRICAO, evento_data: '2026-12-12',
  titulo_es: TITULO_ES, descricao_es: DESCRICAO_ES, data_fim: '2026-12-12', hora_inicio: '08:00:00', hora_fim: '17:00:00',
  inscricoes_inicio: '2026-11-20', inscricoes_fim: '2026-12-10', capacidade_participantes: CAPACIDADE,
  banner: '/media/eventos/mutirao-bairro-exemplo/banner.png', logo: '/media/eventos/mutirao-bairro-exemplo/logo.png',
  background_color: '#0a5c3e', layout_publico: 'split', evento_permite_multiplos_parceiros_publico: true, perguntas: PERGUNTAS, perguntas_resumo: resumoP(PERGUNTAS),
  created_at: '2026-11-18T09:40:00-04:00', updated_at: '2026-11-20T08:05:00-04:00', ...extra,
});

// ── Inscritos (fictícios, semeados) ─────────────────────────────
const NOMES = ['Ana', 'Bruno', 'Carla', 'Daniel', 'Eliane', 'Fábio', 'Gabriela', 'Hugo', 'Isabela', 'João', 'Kelly', 'Leandro', 'Márcia', 'Nilton', 'Olívia', 'Paulo', 'Quitéria', 'Rafael', 'Sandra', 'Tiago', 'Úrsula', 'Valter', 'Wanda', 'Yasmin', 'Zélia', 'Antônio', 'Benedita', 'Cícero', 'Doralice', 'Edson', 'Francisca', 'Geraldo', 'Helena', 'Ivone', 'Josué', 'Lúcia', 'Marcos', 'Neide', 'Otávio', 'Raimunda', 'Sebastião', 'Teresa', 'Vânia', 'Wellington'];
const NOMES_ES = ['José Gregorio', 'María Alejandra', 'Yorman', 'Daniela', 'Luis Alberto', 'Yuleisy', 'Carlos Eduardo', 'Rosmary', 'Jesús', 'Génesis'];
const SOBRE = ['Almeida', 'Barbosa', 'Cardoso', 'Duarte', 'Esteves', 'Farias', 'Gomes', 'Holanda', 'Leal', 'Macedo', 'Nogueira', 'Oliveira', 'Pacheco', 'Queiroz', 'Rocha', 'Siqueira', 'Teixeira', 'Valente', 'Xavier', 'Moura', 'Brandão', 'Coelho', 'Freitas', 'Lima'];
const SOBRE_ES = ['Rodríguez', 'Pérez', 'González', 'Hernández', 'Márquez', 'Guzmán', 'Rivas', 'Salazar'];
// mesmos bairros fictícios do Painel (fixtures/campo.json)
const BAIRROS = [['Bairro Exemplo', 164], ['Vila Modelo', 87], ['Parque das Gaivotas', 63], ['Conjunto Horizonte', 51], ['Residencial Ipê Amarelo', 47]];
const SITUACOES = ['Preciso revisar o valor da pensão dos meus dois filhos.', 'Quero tirar a segunda via da certidão de nascimento.', 'Comprei um fogão que veio com defeito e a loja não troca.', 'Moro há 10 anos no terreno e não tenho documento.', 'Quero formalizar a guarda do meu neto.', 'Cobrança indevida na conta de luz.', 'Preciso registrar meu filho com o nome do pai.', 'Divórcio consensual, já temos acordo.'];
const PARCEIROS_V = [
  { id: 'd4c3b2a1-1111-4a1a-9b1b-0c1d2e3f0001', parceiro: 'e5d4c3b2-2222-4b2b-8c2c-1d2e3f400001', parceiro_nome: 'NPJ – Faculdade Exemplo', parceiro_email: 'npj@faculdade-exemplo.edu.br', parceiro_telefone: '(95) 3000-1001', especialidade_nome: 'Orientação jurídica', capacidade_referencia: 100, cor: '#0a5c3e', observacao: 'Estudantes supervisionados por professores, sala 4.' },
  { id: 'd4c3b2a1-1111-4a1a-9b1b-0c1d2e3f0002', parceiro: 'e5d4c3b2-2222-4b2b-8c2c-1d2e3f400002', parceiro_nome: 'Cartório Exemplo de Registro Civil', parceiro_email: 'atendimento@cartorio-exemplo.org.br', parceiro_telefone: '(95) 3000-1002', especialidade_nome: 'Certidões e registro civil', capacidade_referencia: 100, cor: '#1d4ed8', observacao: '' },
  { id: 'd4c3b2a1-1111-4a1a-9b1b-0c1d2e3f0003', parceiro: 'e5d4c3b2-2222-4b2b-8c2c-1d2e3f400003', parceiro_nome: 'Instituto de Identificação Exemplo', parceiro_email: 'contato@identificacao-exemplo.org.br', parceiro_telefone: '(95) 3000-1003', especialidade_nome: 'Emissão de RG', capacidade_referencia: 140, cor: '#b45309', observacao: 'Somente no período da manhã.' },
  { id: 'd4c3b2a1-1111-4a1a-9b1b-0c1d2e3f0004', parceiro: 'e5d4c3b2-2222-4b2b-8c2c-1d2e3f400004', parceiro_nome: 'Unidade Básica de Saúde Exemplo', parceiro_email: 'ubs@saude-exemplo.org.br', parceiro_telefone: '(95) 3000-1004', especialidade_nome: 'Aferição de pressão e glicemia', capacidade_referencia: 120, cor: '#be123c', observacao: '' },
  { id: 'd4c3b2a1-1111-4a1a-9b1b-0c1d2e3f0005', parceiro: 'e5d4c3b2-2222-4b2b-8c2c-1d2e3f400005', parceiro_nome: 'CRAS Exemplo', parceiro_email: 'cras@assistencia-exemplo.org.br', parceiro_telefone: '(95) 3000-1005', especialidade_nome: 'Atendimento psicossocial', capacidade_referencia: 40, cor: '#7c3aed', observacao: 'Escuta e encaminhamento da assistência social.' },
];
const ALFABETO = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
function cpf() {
  const d = Array.from({ length: 9 }, () => Math.floor(rnd() * 10));
  for (const t of [9, 10]) { let s = 0; for (let i = 0; i < t; i++) s += d[i] * (t + 1 - i); d.push(((s * 10) % 11) % 10); }
  const s = d.join(''); return `${s.slice(0, 3)}.${s.slice(3, 6)}.${s.slice(6, 9)}-${s.slice(9)}`;
}
const pad = (n) => String(n).padStart(2, '0');
const N_INSCRITOS = 414, N_CANCELADAS = 2; // 412 confirmadas = inscritos do Painel
const inscritos = [];
const usados = new Set();
for (let k = 0; k < N_INSCRITOS; k++) {
  const migrante = rnd() < 0.16;
  let nome; do { nome = migrante ? `${pick(NOMES_ES)} ${pick(SOBRE_ES)} ${pick(SOBRE_ES)}` : `${pick(NOMES)} ${pick(SOBRE)} ${pick(SOBRE)}`; } while (usados.has(nome) || nome.split(' ').at(-1) === nome.split(' ').at(-2));
  usados.add(nome);
  // de 20/11 08:00 até 30/11 14:50, mais recentes primeiro
  // entre 20/11 e 30/11 (até 14h50, antes do AGORA), das 7h às 22h; a lista sai ordenada depois
  const dia = 20 + Math.min(10, Math.floor(Math.pow(rnd(), 0.8) * 11));
  const hora = dia === 30 ? 7 + Math.floor(rnd() * 7) : 7 + Math.floor(rnd() * 15);
  const loc = new Date(Date.UTC(2026, 10, dia, hora, Math.floor(rnd() * 60))); // relógio de Boa Vista guardado em UTC
  const inscrito_em = `${pad(loc.getUTCDate())}/${pad(loc.getUTCMonth() + 1)}/${loc.getUTCFullYear()} às ${pad(loc.getUTCHours())}:${pad(loc.getUTCMinutes())}`;
  const iso = `${loc.getUTCFullYear()}-${pad(loc.getUTCMonth() + 1)}-${pad(loc.getUTCDate())}T${pad(loc.getUTCHours())}:${pad(loc.getUTCMinutes())}:00-04:00`;
  const assunto = migrante ? pesado([[ASSUNTOS[2], 6], [ASSUNTOS[0], 2], [ASSUNTOS[4], 1]]) : pesado([[ASSUNTOS[0], 9], [ASSUNTOS[1], 6], [ASSUNTOS[2], 5], [ASSUNTOS[3], 4], [ASSUNTOS[4], 3], ['Aposentadoria', 1]]);
  const parceiroIdx = assunto === ASSUNTOS[2] ? pesado([[1, 3], [2, 2]]) : pesado([[0, 6], [3, 2], [4, 2]]);
  const pv = PARCEIROS_V[parceiroIdx];
  const idade = Math.floor(18 + rnd() * 55);
  const nasc = `${2026 - idade}-${pad(1 + Math.floor(rnd() * 12))}-${pad(1 + Math.floor(rnd() * 28))}`;
  const renda = pesado([[RENDAS[0], 8], [RENDAS[1], 6], [RENDAS[2], 2], [RENDAS[3], 1]]);
  const pessoas = pesado([[1, 1], [2, 3], [3, 4], [4, 4], [5, 3], [6, 2], [7, 1]]);
  const canais = CANAIS.filter((c, i) => rnd() < [0.25, 0.55, 0.35, 0.2, 0.18][i]);
  const situacao = rnd() < 0.45 ? pick(SITUACOES) : '';
  const valores = {
    [pid(2)]: assunto, [pid(3)]: rnd() < 0.38 ? 'Sim' : 'Não', ...(situacao ? { [pid(4)]: situacao } : {}),
    [pid(6)]: nasc, [pid(7)]: renda, [pid(8)]: pessoas, ...(canais.length ? { [pid(9)]: canais } : {}), [pid(10)]: true,
  };
  const fmt = (v) => (Array.isArray(v) ? v.join(', ') : typeof v === 'boolean' ? (v ? 'Sim' : 'Não') : v === undefined ? '' : String(v));
  const servicos = [{ nome: pv.especialidade_nome, cor: pv.cor }];
  if (rnd() < 0.28) { const extra = PARCEIROS_V[pesado([[2, 4], [0, 3], [3, 2], [4, 1]])]; if (extra !== pv) servicos.push({ nome: extra.especialidade_nome, cor: extra.cor }); }
  inscritos.push({
    protocolo: `MDA-${Array.from({ length: 6 }, () => ALFABETO[Math.floor(rnd() * ALFABETO.length)]).join('')}`,
    nome, bairro: migrante && rnd() < 0.4 ? 'Centro' : pesado(BAIRROS), prioridade: idade >= 60 || rnd() < 0.06,
    origem: rnd() < 0.86 ? 'Online' : 'Presencial', presente: false, inscrito_em,
    servicos: servicos.map((s) => s.nome), servicos_detalhes: servicos,
    respostas: semSecao.map((p) => fmt(valores[p.id])),
    status: 'confirmada', telefone: `(95) 90000-${String(1000 + Math.floor(rnd() * 8999))}`,
    documento: migrante && rnd() < 0.6 ? { tipo: 'passaporte', tipo_label: 'Passaporte', valor: `${'ABCDEFGH'[Math.floor(rnd() * 8)]}${Math.floor(10000000 + rnd() * 89999999)}` } : { tipo: 'cpf', tipo_label: 'CPF', valor: cpf() },
    inscrito_em_iso: iso, valores,
  });
}
// duas canceladas no meio da lista (não contam na vaga)
inscritos.sort((a, b) => b.inscrito_em_iso.localeCompare(a.inscrito_em_iso));
inscritos[17].status = 'cancelada'; inscritos[203].status = 'cancelada';
// a inscrita que aparece na Triagem (fixtures/campo.json)
Object.assign(inscritos[2], { nome: 'Antônia Celestina Barros', protocolo: 'MDA-7KQ4P2', prioridade: true, bairro: 'Bairro Exemplo',
  servicos: ['Emissão de RG', 'Orientação jurídica'], servicos_detalhes: [PARCEIROS_V[2], PARCEIROS_V[0]].map((v) => ({ nome: v.especialidade_nome, cor: v.cor })) });
const OCUPADAS = N_INSCRITOS - N_CANCELADAS;

// ── Eventos ─────────────────────────────────────────────────────
const rascunho = mutirao(ID.mutRasc, ID.mutRascEv, { status: 'draft', situacao_inscricoes: 'indisponiveis' });
const publicado = mutirao(ID.mutPub, ID.mutPubEv, {
  status: 'published', public_token: TOKEN, inscricoes_abertas: true, situacao_inscricoes: 'abertas',
  vagas_ocupadas: OCUPADAS, vagas_restantes: CAPACIDADE - OCUPADAS,
});
const outros = [
  base({ id: ID.rural, evento: ID.ruralEv, evento_titulo: 'Ação Itinerante – Zona Rural Exemplo', evento_local: 'Escola Municipal Exemplo – Vicinal Exemplo, km 12',
    evento_data: '2027-01-23', status: 'draft', perguntas: simples([['Atendimento', 'section'], ['Qual assunto você quer tratar?', 'select', ['Documentos', 'Família', 'Terra e posse']], ['Comunidade onde mora'], ['Telefone para recado', 'phone']]),
    created_at: '2026-11-27T10:12:00-04:00', updated_at: '2026-11-27T10:12:00-04:00' }),
  publicado,
  base({ id: ID.capac, evento: ID.capacEv, publico_alvo: 'interno', evento_titulo: 'Capacitação: Atendimento Humanizado ao Público', evento_local: 'Auditório da Sede – Centro',
    evento_data: '2026-12-08', status: 'published', inscricoes_abertas: true, situacao_inscricoes: 'abertas', capacidade_participantes: 60, vagas_ocupadas: 41, vagas_restantes: 19,
    perguntas: simples([['Lotação'], ['Precisa de recurso de acessibilidade?', 'select', ['Não', 'Sim']], ['Expectativas para o curso', 'textarea']]),
    created_at: '2026-11-12T15:20:00-04:00', updated_at: '2026-11-13T09:00:00-04:00' }),
  base({ id: ID.itin, evento: ID.itinEv, evento_titulo: 'Defensoria Itinerante – Vila Exemplo', evento_local: 'Ginásio Poliesportivo Exemplo – Vila Exemplo',
    evento_data: '2026-12-05', status: 'published', public_token: 'Hn4pW8sT1qZc6VbM2xKd9e', inscricoes_abertas: true, situacao_inscricoes: 'abertas', capacidade_participantes: 200, vagas_ocupadas: 163, vagas_restantes: 37,
    perguntas: simples([['Atendimento', 'section'], ['Qual assunto você quer tratar?', 'select', ['Família', 'Consumidor', 'Documentos']], ['Data de nascimento', 'date'], ['Quantas pessoas moram na sua casa?', 'number'], ['Como ficou sabendo?', 'multiselect', ['Rádio', 'WhatsApp']], ['Declaro que as informações são verdadeiras', 'checkbox']]),
    created_at: '2026-11-06T11:05:00-04:00', updated_at: '2026-11-07T08:30:00-04:00' }),
  base({ id: ID.migr, evento: ID.migrEv, evento_titulo: 'Mutirão de Documentação para Migrantes', titulo_es: 'Jornada de Documentación para Migrantes', evento_local: 'Centro Comunitário Exemplo',
    evento_data: '2026-10-24', status: 'closed', public_token: 'Tb5yL3mR8kWq1ZpD7nVc2f', situacao_inscricoes: 'encerradas', capacidade_participantes: 180, vagas_ocupadas: 176, vagas_restantes: 4,
    perguntas: simples([['Documento que precisa', 'select', ['CPF', 'Carteira de trabalho', 'Protocolo de refúgio']], ['País de origem'], ['Idioma preferido', 'select', ['Português', 'Español']], ['Telefone para contato', 'phone'], ['Declaro que as informações são verdadeiras', 'checkbox']]),
    created_at: '2026-10-01T10:00:00-04:00', updated_at: '2026-10-25T18:00:00-04:00' }),
  base({ id: ID.pensao, evento: ID.pensaoEv, evento_titulo: 'Mutirão Pensão Alimentícia em Dia', evento_local: 'Escola Estadual Exemplo II – Parque Exemplo',
    evento_data: '2026-09-12', status: 'closed', public_token: 'Jc8vN2rX5tQm9WbL4zKp1s', situacao_inscricoes: 'encerradas', capacidade_participantes: 120, vagas_ocupadas: 118, vagas_restantes: 2,
    perguntas: simples([['Você é quem recebe ou quem paga a pensão?', 'select', ['Recebo', 'Pago']], ['Número do processo, se houver'], ['Quantos filhos?', 'number'], ['Declaro que as informações são verdadeiras', 'checkbox']]),
    created_at: '2026-08-20T09:15:00-04:00', updated_at: '2026-09-13T17:00:00-04:00' }),
];
for (const e of outros) e.perguntas_resumo = resumoP(e.perguntas);

// ── Assistente com IA: a prévia que ele devolve ────────────────
const PREVIA = {
  titulo: TITULO, titulo_es: TITULO_ES, local: LOCAL, data: '2026-12-12', descricao: DESCRICAO, descricao_es: DESCRICAO_ES,
  perguntas: PERGUNTAS.map(({ id, ordem, ...p }) => ({ ...p, ordem, opcoes: p.opcoes || [], opcoes_es: p.opcoes_es || [] })),
};

// ── Parceiros ───────────────────────────────────────────────────
const vinculos = PARCEIROS_V.map((v) => ({ ...v, evento: ID.mutRascEv, ativo: true, created_at: '2026-11-18T10:00:00-04:00', updated_at: '2026-11-18T10:00:00-04:00' }));
const ESPEC = ['Orientação jurídica', 'Certidões e registro civil', 'Emissão de RG', 'Aferição de pressão e glicemia', 'Atendimento psicossocial', 'Mediação de conflitos', 'Orientação previdenciária'];
const parceiros = [
  ...PARCEIROS_V.map((v, i) => ({ id: v.parceiro, evento: null, nome: v.parceiro_nome, responsavel: ['Prof.ª Helena Duarte', 'Marcos Valente', 'Lúcia Farias', 'Enf. Paulo Siqueira', 'Raimunda Coelho'][i], tipo_pessoa: 'juridica', endereco: `Rua Exemplo, ${100 + i * 20} – Centro`, telefone: v.parceiro_telefone, email: v.parceiro_email, especialidade: `f6e5d4c3-3333-4c3c-9d3d-2e3f4a50000${i + 1}`, especialidade_nome: ESPEC[i], latitude: null, longitude: null })),
  { id: 'e5d4c3b2-2222-4b2b-8c2c-1d2e3f400006', evento: null, nome: 'Câmara de Mediação Exemplo', responsavel: 'Otávio Brandão', tipo_pessoa: 'juridica', endereco: 'Avenida Exemplo, 500 – Centro', telefone: '(95) 3000-1006', email: 'mediacao@camara-exemplo.org.br', especialidade: 'f6e5d4c3-3333-4c3c-9d3d-2e3f4a500006', especialidade_nome: ESPEC[5], latitude: null, longitude: null },
  { id: 'e5d4c3b2-2222-4b2b-8c2c-1d2e3f400007', evento: null, nome: 'Posto de Orientação Previdenciária Exemplo', responsavel: 'Neide Pacheco', tipo_pessoa: 'juridica', endereco: 'Rua Exemplo, 820 – Jardim Exemplo', telefone: '(95) 3000-1007', email: 'orienta@previdencia-exemplo.org.br', especialidade: 'f6e5d4c3-3333-4c3c-9d3d-2e3f4a500007', especialidade_nome: ESPEC[6], latitude: null, longitude: null },
];

// ── Página pública ──────────────────────────────────────────────
const publico = {
  evento: { tipo: 'evento', titulo: TITULO, titulo_es: TITULO_ES, local: LOCAL, data: '2026-12-12', data_fim: '2026-12-12', hora_inicio: '08:00:00', hora_fim: '17:00:00',
    descricao: DESCRICAO, descricao_es: DESCRICAO_ES, banner_url: publicado.banner, logo_url: publicado.logo, background_image_url: null, background_color: '#0a5c3e',
    layout: 'split', permite_multiplos_parceiros_publico: true },
  inscricoes: { situacao: 'abertas', inicio: '2026-11-20', fim: '2026-12-10', vagas_restantes: CAPACIDADE - OCUPADAS },
  parceiros: PARCEIROS_V.map((v) => ({ id: v.id, especialidade: v.especialidade_nome, cor: v.cor })),
  servicos: [],
  perguntas: PERGUNTAS.map(({ ordem, ...p }) => p),
};

const fixtures = {
  '/api/eventos/': [rascunho, ...outros].filter((e) => e.id !== ID.mutRasc),
  [`/api/eventos/${ID.mutRasc}/`]: rascunho,
  ...Object.fromEntries(outros.map((e) => [`/api/eventos/${e.id}/`, e])),
  [`/api/eventos/${ID.mutPub}/inscritos/`]: { total: inscritos.length, colunas_perguntas: semSecao.map((p) => p.label), inscritos },
  [`/api/eventos/${ID.mutRasc}/inscritos/`]: { total: 0, colunas_perguntas: semSecao.map((p) => p.label), inscritos: [] },
  'POST /api/eventos/assistente/previa/': PREVIA,
  'POST /api/eventos/assistente/criar/': rascunho,
  'POST /api/traduzir/': { traducao_es: TITULO_ES },
  '/api/eventos-parceiros/': vinculos,
  '/api/parceiros/': parceiros,
  [`/api/publico/inscrever/${TOKEN}/`]: publico,
  '/media/eventos/mutirao-bairro-exemplo/banner.png': { _arquivo: 'assets_extra/eventos/banner.png', _tipo: 'image/png' },
  '/media/eventos/mutirao-bairro-exemplo/logo.png': { _arquivo: 'assets_extra/eventos/logo-dpe-rr.png', _tipo: 'image/png' },
  '/media/eventos/mutirao-bairro-exemplo/qrcode-divulgar.png': { _arquivo: 'assets_extra/eventos/qrcode-divulgar.png', _tipo: 'image/png' },
};
fs.writeFileSync(SAIDA, JSON.stringify(fixtures, null, 1));
console.log('fixtures:', SAIDA, Object.keys(fixtures).length, 'chaves;', inscritos.length, 'inscritos');

if (!process.argv.includes('--sem-imagens')) {
  // QR com as mesmas opções do DivulgarPanel, mas com a URL fictícia (o sistema usaria window.location.origin)
  const require = createRequire(path.join(PROJ, 'src', 'frontend', 'package.json'));
  const QRCode = require('qrcode');
  await QRCode.toFile(path.join(AQUI, 'qrcode-divulgar.png'), `${URL_FICTICIA}/inscrever/${TOKEN}`, { errorCorrectionLevel: 'M', margin: 2, width: 320, color: { dark: '#063f2b', light: '#ffffff' } });
  const { abrirNavegador } = await import('/home/anaju/motion-studio-harness/motor/navegador.mjs');
  const b = await abrirNavegador();
  const pg = await b.newPage({ viewport: { width: 1200, height: 300 } });
  await pg.goto('file://' + path.join(AQUI, 'banner.html'));
  await pg.screenshot({ path: path.join(AQUI, 'banner.png') });
  await b.close();
  console.log('imagens: banner.png, qrcode-divulgar.png');
}

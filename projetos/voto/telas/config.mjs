// Telas reais do Voto Eletrônico: o Django do commit em ../src/COMMIT rodando na :8004 com dados fictícios.
// Suba antes: sh projetos/voto/telas/subir.sh   (ver django/settings_video.py e django/seed.py)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export { ACOES } from './acoes.mjs';

const IDS = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'django', 'ids.json'), 'utf8'));

export const BASE = 'http://localhost:8004';
// o servidor também está congelado neste instante (settings_video.py): quinta, 10/12/2026, 10:12
export const AGORA = '2026-12-10T10:12:00-04:00';
export const FASE_ANIMACAO = 3000;

// sessão fictícia por parâmetro (sessao_video.py): cada cena abre um navegador novo e entra por aqui
const EQUIPE = '_v_usuario=00000000101';   // Helena Prado Vasconcelos, secretaria

// url real do sistema (+ parâmetro da sessão fictícia) -> nome da página
export const ROTAS = {
  // equipe (desktop)
  '/entrar/?_v_sair=1': 'login',
  ['/?' + EQUIPE]: 'inicio_equipe',
  ['/comissao/?' + EQUIPE]: 'lista',
  ['/comissao/eleicoes/nova/?' + EQUIPE]: 'nova',
  [`/comissao/eleicoes/${IDS.D}/membros/novo/?` + EQUIPE]: 'membro',
  [`/comissao/eleicoes/${IDS.D}/?` + EQUIPE]: 'painel_prep',
  [`/comissao/eleicoes/${IDS.D}/candidatos/novo/?` + EQUIPE]: 'candidato',
  [`/comissao/eleicoes/${IDS.D}/eleitores/importar/?` + EQUIPE]: 'importar',
  [`/comissao/eleicoes/${IDS.D}/eleitores/?` + EQUIPE]: 'eleitores',
  [`/comissao/eleicoes/${IDS.B}/?` + EQUIPE]: 'painel_assin',
  [`/comissao/eleicoes/${IDS.B}/zeresima/?` + EQUIPE]: 'zeresima',
  [`/comissao/eleicoes/${IDS.A}/tokens/?` + EQUIPE]: 'tokens',
  [`/comissao/eleicoes/${IDS.A}/tokens/${IDS.lote_andamento}/?` + EQUIPE]: 'tokens_andamento',
  [`/comissao/eleicoes/${IDS.A}/tokens/${IDS.lote_concluido}/?` + EQUIPE]: 'tokens_lista',   // a lista abre UMA vez (refazer: NOVO=1 subir.sh)
  [`/comissao/eleicoes/${IDS.A}/?` + EQUIPE]: 'painel_aberta',
  [`/comissao/eleicoes/${IDS.A}/estatisticas/?` + EQUIPE]: 'estatisticas',
  [`/comissao/eleicoes/${IDS.A}/relatorios/votantes/?` + EQUIPE]: 'relatorio',
  [`/comissao/eleicoes/${IDS.C}/apuracao/?` + EQUIPE]: 'boletim',
  [`/telao/${IDS.telao_A}/`]: 'telao_aberta',
  [`/telao/${IDS.telao_C}/`]: 'telao_resultado',
  '/votar/validar/?_v_sair=1': 'validar',
  // membro da comissão no celular: link pessoal de assinatura (Lúcia, eleição B)
  [`/comissao/assinar/${IDS.assinar_lucia}/?_v_sair=1`]: 'assinar',
  // eleitor no celular
  [`/votar/token/?t=${IDS.token_link}`]: 'eleitor_link',              // link do e-mail -> "Confirme sua identidade"
  [`/votar/?_v_eleitor=${IDS.eleitor_cedula}`]: 'cedula',
  [`/votar/finalizado/?_v_comprovante=${IDS.comprovante_participacao}`]: 'finalizado',
  '/?_v_usuario=00000000272': 'inicio_eleitor',
  '/votar/token/?_v_sair=1': 'token_manual',
  '/votar/validar/?_v_sair=1&celular=1': 'validar_celular',
};

const L = (id, sel, extra = {}) => ({ id, sel, ...extra });
const D = 'desktop', M = 'mobile';

// Nenhuma cena usa camadas: o filme destaca pelas caixas (ring/zoom com fit()).
export const CENAS = {
  // ---------- acesso da equipe ----------
  login: { pag: 'login', modo: D, camadas: [], caixas: [L('painel', 'section.painel-login'), L('form', 'section.acesso-login form'),
    L('votar', 'section.acesso-login a', { txt: 'Vai votar' })] },
  login_ok: { pag: 'login', modo: D, acoes: ['login_preencher'], camadas: [], caixas: [L('form', 'section.acesso-login form'), L('entrar', 'section.acesso-login form button')] },
  inicio_equipe: { pag: 'inicio_equipe', modo: D, camadas: [], caixas: [L('atalhos', 'nav.atalhos'), L('ciclo', 'section.ciclo')] },

  // ---------- Parte 1: quem organiza ----------
  lista: { pag: 'lista', modo: D, camadas: [], caixas: [L('filtros', '.filtros'), L('lista', '.lista-eleicoes'),
    L('e0', '.lista-eleicoes > *', { n: 0 }), L('nova', 'main a', { txt: '\\s*Nova eleição' })] },
  nova: { pag: 'nova', modo: D, acoes: ['nova_preencher'], camadas: [], caixas: [L('form', 'main form'),
    L('inicio', '#id_inicio'), L('fim', '#id_fim'), L('apuracao', '#id_apuracao'), L('telao', '#id_resultado_no_telao')] },
  membro: { pag: 'membro', modo: D, acoes: ['membro_preencher'], camadas: [], caixas: [L('form', 'main form')] },
  painel_prep: { pag: 'painel_prep', modo: D, camadas: [], caixas: [L('etapas', 'ol.etapas'), L('cadastro', '.acoes-cadastro'),
    L('vagas', 'section.area-vagas'), L('pendencias', 'ul.pendencias'), L('indicadores', '.area-indicadores .indicadores')] },
  painel_prep_comissao: { pag: 'painel_prep', modo: D, acoes: ['painel_rolar_comissao'], camadas: [], caixas: [L('comissao', 'section.card', { txt: 'Comissão eleitoral' })] },
  importar: { pag: 'importar', modo: D, acoes: ['importar_preencher'], camadas: [], caixas: [L('form', 'main form'), L('dados', '#id_dados')] },
  eleitores: { pag: 'eleitores', modo: D, camadas: [], caixas: [L('tabela', 'main table'), L('importar', 'main a', { txt: 'Importar' })] },

  painel_assin: { pag: 'painel_assin', modo: D, camadas: [], caixas: [L('etapas', 'ol.etapas'), L('pronto', '.cartao-votacao .alert-success'),
    L('assinatura', '.cartao-votacao .alert-info')] },
  zeresima: { pag: 'zeresima', modo: D, camadas: [], caixas: [L('explica', 'main section.card', { n: 0 }), L('pronto', 'section.quadro-pronto')] },
  zeresima_link: { pag: 'zeresima', modo: D, acoes: ['zer_rolar_link'], camadas: [], caixas: [L('link', 'main section.card', { txt: 'Assinatura por link' })] },
  zeresima_reunida: { pag: 'zeresima', modo: D, acoes: ['zer_rolar_reunida'], camadas: [], caixas: [L('reunida', 'main form.card', { txt: 'Com a comissão reunida' })] },
  assinar_m: { pag: 'assinar', modo: M, camadas: [], caixas: [L('doc', 'article.documento')] },
  assinar_m_form: { pag: 'assinar', modo: M, acoes: ['assinar_preencher', 'assinar_rolar_form'], camadas: [], caixas: [L('form', 'form.card'), L('botao', 'form.card button')] },

  tokens: { pag: 'tokens', modo: D, camadas: [], caixas: [L('form', 'form.card.formulario'), L('canais', 'form.card.formulario .card-body', { n: 0 }),
    L('todos', 'form button', { txt: 'Gerar para todos' })] },
  tokens_andamento: { pag: 'tokens_andamento', modo: D, camadas: [], caixas: [L('contadores', 'main section.card', { n: 0 }), L('tabela', 'main section.card.tabela')] },
  tokens_lista: { pag: 'tokens_lista', modo: D, camadas: [], caixas: [L('tabela', '#tabela-tokens'), L('csv', 'main button', { txt: 'Baixar CSV' })] },

  painel_aberta: { pag: 'painel_aberta', modo: D, camadas: [], caixas: [L('etapas', 'ol.etapas'), L('indicadores', '.area-indicadores .indicadores'),
    L('comparecimento', '.area-indicadores section.card'), L('telao', 'aside a', { txt: 'Telão público' }), L('acoes', '.grade-acoes')] },
  estatisticas: { pag: 'estatisticas', modo: D, camadas: [], caixas: [L('indicadores', 'main .indicadores'), L('grafico', 'main section.card', { n: 0 })] },
  telao_aberta: { pag: 'telao_aberta', modo: D, camadas: [], caixas: [L('numeros', '.numeros'), L('grafico', 'main section.card, body section.card', { n: 0 })] },

  boletim: { pag: 'boletim', modo: D, camadas: [], caixas: [L('indicadores', 'article.documento .indicadores'), L('tabela', 'article.documento table', { n: 0 }),
    L('pdf', 'main a, main button', { txt: 'Documento PDF' })] },
  boletim_assinaturas: { pag: 'boletim', modo: D, acoes: ['bol_rolar_assinaturas'], camadas: [], caixas: [L('assinaturas', 'article.documento .assinaturas'), L('brancos', 'article.documento ul.lista-comissao')] },
  telao_resultado: { pag: 'telao_resultado', modo: D, camadas: [], caixas: [L('resultado', 'ul.resultado')] },
  relatorio: { pag: 'relatorio', modo: D, camadas: [], caixas: [L('tabela', 'main table'), L('pdf', 'main a, main button', { txt: 'Documento PDF' })] },
  validar: { pag: 'validar', modo: D, acoes: ['val_preencher', 'val_enviar'], camadas: [], caixas: [L('resultado', 'section.resultado-validacao')] },

  // ---------- Parte 2: o eleitor no celular (390×844) ----------
  m_identidade: { pag: 'eleitor_link', modo: M, camadas: [], caixas: [L('cartao', 'form.cartao-eleitor')] },
  m_identidade_ok: { pag: 'eleitor_link', modo: M, acoes: ['ident_preencher'], camadas: [], caixas: [L('cartao', 'form.cartao-eleitor'), L('continuar', 'form.cartao-eleitor button')] },
  m_cedula: { pag: 'cedula', modo: M, camadas: [], caixas: [L('vaga1', 'section.vaga', { n: 0 }), L('votar1', 'button[aria-label^="Votar em Beatriz"]')] },
  m_cedula_v1: { pag: 'cedula', modo: M, acoes: ['ced_v1', 'ced_rolar_topo'], camadas: [], caixas: [L('vaga1', 'section.vaga', { n: 0 }), L('vaga2', 'section.vaga', { n: 1 })] },
  m_cedula_v2: { pag: 'cedula', modo: M, acoes: ['ced_v1', 'ced_rolar_v2'], camadas: [], caixas: [L('vaga2', 'section.vaga', { n: 1 }), L('oculto', 'p.nota-oculto'),
    L('votar2', 'button[aria-label^="Votar em Fernanda"]')] },
  m_cedula_ok: { pag: 'cedula', modo: M, acoes: ['ced_v1', 'ced_v2', 'ced_rolar_topo'], camadas: [], caixas: [L('vaga1', 'section.vaga', { n: 0 }), L('vaga2', 'section.vaga', { n: 1 }),
    L('rodape', 'footer.rodape-cedula'), L('confirmar', 'footer.rodape-cedula button')] },
  m_revisao: { pag: 'cedula', modo: M, acoes: ['ced_v1', 'ced_v2', 'ced_confirmar'], camadas: [], caixas: [L('modal', '.caixa-modal'), L('aviso', '.caixa-modal .aviso-final'),
    L('confirmar', '.caixa-modal .acoes-modal .btn-primary')] },
  m_comprovante: { pag: 'finalizado', modo: M, camadas: [], caixas: [L('ok', '.voto-registrado'), L('comprovante', 'main section, main .card', { n: 0 }),
    L('acoes', '.acoes-eleitor')] },
  m_inicio: { pag: 'inicio_eleitor', modo: M, camadas: [], caixas: [L('aviso', 'section.aviso-votar'), L('minhas', '#minhas-eleicoes')] },
  m_token: { pag: 'token_manual', modo: M, camadas: [], caixas: [L('cartao', 'form.cartao-eleitor')] },
  m_validar: { pag: 'validar_celular', modo: M, acoes: ['val_preencher', 'val_enviar'], camadas: [], caixas: [L('resultado', 'section.resultado-validacao')] },
};

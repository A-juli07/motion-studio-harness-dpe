// Ações executadas na página real antes da captura. Só mexem em estado de UI e digitam dados fictícios.
// Exceção: nenhuma ação envia formulário que grave no banco, menos "val_enviar" (a validação só consulta).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const IDS = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'django', 'ids.json'), 'utf8'));

// preenche campos pelo seletor com o setter nativo (+ input/change, para o Alpine ver) e tira o foco
const P = mapa => `(() => { const m = ${JSON.stringify(mapa)};
  for (const [s, v] of Object.entries(m)) { const e = document.querySelector(s); if (!e) continue;
    if (e.type === 'checkbox') { if (e.checked !== v) e.click(); continue; }
    const proto = e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : e.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(e, v);
    e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }
  document.activeElement && document.activeElement.blur(); })()`;
// clica no botão/link cujo texto (aparado) é exatamente t, dentro de raiz
const C = (t, raiz = 'body', n = 0) => `[...document.querySelectorAll('${raiz} button, ${raiz} a')].filter(b => b.textContent.trim() === ${JSON.stringify(t)})[${n}]?.click()`;
// rola até o elemento ficar a `margem` px do topo
const R = (sel, margem = 90) => `(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (e) window.scrollTo(0, e.getBoundingClientRect().top + scrollY - ${margem}); })()`;

export const ACOES = {
  espera: `0`,

  // --- acesso da equipe (login com usuário e senha da rede) ---
  login_preencher: P({ '#id_username': '000.000.001-01', '#id_password': 'senhaficticia' }),

  // --- secretaria: nova eleição e comissão ---
  nova_preencher: P({ '#id_titulo': 'Ouvidoria Cidadã 2027',
    '#id_descricao': 'Escolha da lista para a Ouvidoria. Eleição de demonstração, com dados fictícios.',
    '#id_inicio': '2026-12-17T08:00', '#id_fim': '2026-12-17T17:00', '#id_apuracao': 'soma', '#id_resultado_no_telao': true }),
  membro_preencher: P({ '#id_identificador': '00000000104', '#id_nome': 'Tiago Nogueira Bastos', '#id_cargo': 'Secretário',
    '#id_email': 'tiago.bastos@exemplo.def.br' }),

  // --- comissão: cadastro ---
  importar_preencher: P({ '#id_dados': [
    '00000000401;Aurora Benedito Lins;aurora.lins@exemplo.def.br;95 98110-2201;Dra.',
    '00000000402;Davi Esteves Paranhos;davi.paranhos@exemplo.def.br;95 98110-2202',
    '00000000403;Flávia Rocha Quaresma;flavia.quaresma@exemplo.def.br;95 98110-2203',
    '00000000404;Igor Matias Vilaça;igor.vilaca@exemplo.def.br;95 98110-2204;Dr.',
    '00000000405;Lorena Pacheco Abreu;lorena.abreu@exemplo.def.br;95 98110-2205',
    '00000000406;Murilo Antunes Sá;murilo.sa@exemplo.def.br;95 98110-2206',
    '00000000407;Nádia Furtado Leme;nadia.leme@exemplo.def.br;95 98110-2207;Dra.',
    '00000000408;Otto Ramalho Brito;otto.brito@exemplo.def.br;95 98110-2208' ].join('\n') }),
  painel_rolar_comissao: R('.area-vagas ~ section, section.card:has(.lista-comissao)', 120),

  // --- zerésima (assinatura por link) ---
  zer_rolar_link: R('section.card:has(input[readonly]), section:has(.btn-outline-danger)', 90),
  zer_rolar_reunida: `(() => { const h = [...document.querySelectorAll('h2, h3')].find(e => e.textContent.trim().startsWith('Com a comissão reunida')); if (h) window.scrollTo(0, h.getBoundingClientRect().top + scrollY - 110); })()`,
  assinar_preencher: P({ 'input[name=usuario]': '000.000.001-03', 'input[name=senha]': 'senhaficticia' }),
  assinar_rolar_form: R('form.card', 70),

  // --- tokens ---
  tok_rolar_canais: R('form.card.formulario', 80),

  // --- boletim ---
  bol_rolar_assinaturas: R('.assinaturas', 520),

  // --- telão: aba Comparecimento / Resultado ---
  telao_comparecimento: C('Comparecimento'),

  // --- validar comprovante ---
  val_preencher: P({ 'input[name=codigo]': IDS.codigo_comprovante }),
  val_enviar: `document.querySelector('.validacao form, form:has(input[name=codigo])').requestSubmit()`,

  // --- eleitor no celular ---
  ident_preencher: P({ 'input[name=usuario]': '000.000.002-73', 'input[name=senha]': 'senhaficticia' }),
  ced_v1: `document.querySelector('button[aria-label="Votar em Beatriz Almeida Tavares para Conselheiro · 1ª vaga"]')?.click()`,
  ced_v2: `document.querySelector('button[aria-label="Votar em Fernanda Rios Cavalcanti para Conselheiro · 2ª vaga"]')?.click()`,
  ced_rolar_v2: `(() => { const s = document.querySelectorAll('section.vaga')[1]; window.scrollTo(0, s.getBoundingClientRect().top + scrollY - 120); })()`,
  ced_rolar_topo: `window.scrollTo(0, 0)`,
  ced_confirmar: `document.querySelector('.rodape-cedula button.btn-primary')?.click()`,
  fin_rolar_acoes: R('.acoes-eleitor', 520),
};

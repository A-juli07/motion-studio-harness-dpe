// Ações executadas na página real antes da captura. Só mexem em estado de UI e em dados fictícios.
// Campos controlados pelo React: valor pelo setter nativo + evento 'input'.
const digitar = (sel, v) => `(() => { const el = document.querySelector(${JSON.stringify(sel)});
  Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value').set.call(el, ${JSON.stringify(v)});
  el.dispatchEvent(new Event('input', { bubbles: true })); el.focus(); })()`;
const clicar = (txt, sel = 'button') => `(() => { const b = [...document.querySelectorAll(${JSON.stringify(sel)})].find(b => b.innerText.trim().startsWith(${JSON.stringify(txt)})); b.click(); })()`;
// a página rola dentro de um contêiner (não no documento): rola o maior contêiner rolável até o elemento
const rolarAte = (sel, txt) => `(() => { const e = [...document.querySelectorAll(${JSON.stringify(sel)})].find(e => !${JSON.stringify(txt || '')} || e.innerText.trim().startsWith(${JSON.stringify(txt || '')})); e.scrollIntoView({ block: 'start' }); })()`;

// Marca blocos da tela com data-cx="<id>" (as caixas do config usam [data-cx=...]).
// card(texto): o menor contêiner com borda que contém um rótulo com esse texto (sem diferenciar maiúsculas).
const MARCAR = `(() => {
  const borda = e => { const s = getComputedStyle(e); return parseFloat(s.borderTopWidth) > 0 && parseFloat(s.borderBottomWidth) > 0 && parseFloat(s.borderLeftWidth) > 0; };
  const vis = e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
  // o menor elemento visível cujo texto é exatamente t (fora de um modal, se houver modal aberto e fora=true)
  const rotulo = (t, raiz = document) => [...raiz.querySelectorAll('main *, [role=dialog] *')].filter(e => vis(e) && e.textContent.trim().toLowerCase() === t.toLowerCase())
    .sort((a, b) => a.offsetWidth * a.offsetHeight - b.offsetWidth * b.offsetHeight)[0];
  const marca = (e, id) => { if (e && e !== document.body && !e.hasAttribute('data-cx') && !document.querySelector('[data-cx="' + id + '"]')) e.setAttribute('data-cx', id); };
  const cardDe = e => { while (e && e !== document.body && !borda(e)) e = e.parentElement; return e; };
  const card = (t, id) => marca(cardDe(rotulo(t)), id);
  const pai = (t, id, n = 1) => { let e = rotulo(t); for (let i = 0; e && i < n; i++) e = e.parentElement; marca(e, id); };
  const botao = (t, id) => marca([...document.querySelectorAll('main button, main a, [role=dialog] button, form button')].find(b => vis(b) && b.innerText.trim() === t), id);
  // ficha do servidor
  card('Dados pessoais', 'dados_pessoais'); card('Dados funcionais', 'dados_funcionais'); card('Dados complementares', 'complementares');
  card('Endereço', 'endereco'); card('Dados sensíveis', 'sensiveis'); card('Deficiência', 'deficiencia');
  card('Documentos pessoais', 'documentos'); card('Formação acadêmica', 'formacao'); card('Cargo em comissão/Função de confiança', 'comissao');
  card('Data da posse', 'prov_tabela'); card('Período', 'lot_tabela');
  marca(document.querySelector('main h1') && cardDe(document.querySelector('main h1')), 'cabecalho_ficha');
  // listagens
  card('Cargo / Função', 'tabela'); card('Lei de criação', 'tabela'); card('Unidade-pai', 'tabela'); card('Ato', 'tabela'); card('Ementa', 'tabela');
  pai('Total', 'stats', 0); { const t = document.querySelector('[data-cx=stats]'); if (t) { const c = cardDe(t); t.removeAttribute('data-cx'); marca(c && c.parentElement, 'stats'); } }
  const chip = (t, id) => { const b = [...document.querySelectorAll('main button, main a')].find(b => vis(b) && b.innerText.trim() === t); marca(b && b.parentElement, id); };
  chip('Membros', 'chips_tipo'); chip('Efetivos', 'chips_tipo'); chip('Ativos', 'chips_situacao'); chip('Exoneração', 'chips_causa'); chip('Vigentes', 'chips_situacao');
  chip('Órgão', 'chips_tipo'); chip('Boa Vista', 'chips_comarca');
  // botões e campos
  for (const [t, id] of [['Novo vínculo', 'novo'], ['Novo cargo', 'novo'], ['Nova unidade', 'novo'], ['Nova publicação', 'novo'], ['Ver organograma', 'ver_org'],
    ['Movimentar lotação', 'bt_mov_lotacao'], ['Registrar estabilização', 'bt_estabilizacao'], ['Movimentar cargo', 'bt_mov_cargo'], ['Desligar', 'bt_desligar'],
    ['Nomear em comissão', 'bt_comissao'], ['Designar função', 'bt_funcao'], ['Histórico de provimentos', 'bt_hist_prov'], ['Histórico de lotação', 'bt_hist_lot'],
    ['Expandir tudo', 'bt_expandir'], ['Salvar', 'bt_salvar'], ['Verificar CPF', 'bt_verificar'], ['Continuar', 'bt_continuar'], ['Entrar com Keycloak', 'sso'], ['Movimentar', 'bt_movimentar']]) botao(t, id);
  // linha da tabela com esse nome
  const linha = (t, id) => { let e = rotulo(t); while (e && e.offsetWidth < 1000) e = e.parentElement; marca(e, id); };
  linha('Ana Lacerda', 'linha0');
  // cadastro de vínculo
  marca(cardDe(rotulo('CPF liberado')), 'cpf_liberado'); { const i = document.querySelector('input[placeholder="000.000.000-00"]'); if (i) marca(i, 'cpf'); }
  { const p = rotulo('Verificação por CPF'); let e = p; while (e && e.offsetHeight < 250) e = e.parentElement; marca(e, 'etapas'); }
  { const c = [...document.querySelectorAll('main button')].find(b => b.innerText.includes('Aprovado em concurso')); marca(c, 'tipo_efetivo'); marca(c && c.parentElement, 'tipos'); }
  // organograma
  { const c = [...document.querySelectorAll('main div')].find(e => (e.style.transform || '').includes('scale(')); marca(c && c.parentElement, 'area_org'); }
  marca(cardDe(rotulo('Defensoria Pública-Geral')), 'no_dpg');
  marca(rotulo('Nenhuma alteração pendente'), 'pendente');
  { const d = [...document.querySelectorAll('main p')].find(p => p.textContent.startsWith('A estrutura da Defensoria em caixas')); marca(d, 'dica_org'); }
  // desligamentos: o filtro de período
  { const l = rotulo('Desligamentos a partir de'); let e = l; while (e && !e.querySelector('input[type=date] ~ *, input[type=date]')) e = e.parentElement; while (e && e.querySelectorAll('input[type=date]').length < 2) e = e.parentElement; marca(e, 'periodo'); }
  // publicações: a coluna "Vinculada" da 1ª linha
  { const b = [...document.querySelectorAll('main span, main div')].filter(e => e.children.length === 0 && e.textContent.trim() === 'Vinculada'); marca(b[1] || b[0], 'vinculada0'); }
  // modal de lotação: o campo e a lista de opções
  { const i = document.querySelector('[role=dialog] input[placeholder^="Buscar unidade"]'); if (i) marca(cardDe(i) || i, 'campo_lotacao'); }
  { const l = [...document.querySelectorAll('[role=listbox]')].find(vis); marca(l, 'opcoes'); }
  const busca = document.querySelector('main input[placeholder^="Buscar"]'); if (busca) marca(cardDe(busca) || busca, 'busca');
  const sel = (q, id) => marca(document.querySelector(q), id);
  sel('[role=dialog]', 'modal');
})()`;

const rolarCx = id => `(() => { const e = document.querySelector('[data-cx=${id}]'); e.scrollIntoView({ block: 'start' });
  let c = e.parentElement; while (c && !(c.scrollHeight > c.clientHeight + 20 && ['auto', 'scroll'].includes(getComputedStyle(c).overflowY))) c = c.parentElement; if (c) c.scrollTop -= 20; })()`;

export const ACOES = {
  marcar: MARCAR,
  espera: `0`,
  // rola o contêiner da página até o bloco marcado (com 20 px de folga em cima)
  rolar_documentos: rolarCx('documentos'),
  rolar_comissao: rolarCx('comissao'),
  // cadastro de vínculo: CPF fictício de teste (123.456.789-09, dígitos válidos, número de exemplo)
  cpf_digitar: digitar('input[placeholder="000.000.000-00"]', '12345678909'),
  cpf_verificar: clicar('Verificar CPF'),
  continuar: clicar('Continuar'),
  tipo_efetivo: `[...document.querySelectorAll('main button')].find(b => b.innerText.includes('Aprovado em concurso')).click()`,
  // ficha: rola até a seção e abre o modal
  rolar_lotacao: rolarAte('main h2, main h3, main p, main div', 'LOTAÇÃO'),
  abrir_mov_lotacao: clicar('Movimentar lotação'),
  rolar_formacao: rolarAte('main h2, main h3, main p, main div', 'FORMAÇÃO ACADÊMICA'),
  // busca por funcionalidade (header)
  busca_digitar: digitar('input[placeholder^="Buscar funcionalidade"]', 'lota'),
  // organograma: expande tudo, diminui o zoom e centraliza o conteúdo na área (pela roda, como o usuário faria)
  org_expandir: clicar('Expandir tudo'),
  // abre só os núcleos (o botão de filhos embaixo da caixa da CNU)
  org_abrir_cnu: `(() => { const cx = [...document.querySelectorAll('main *')].find(e => e.children.length === 0 && e.textContent.trim() === 'Coordenação dos Núcleos');
    let n = cx; while (n && !n.parentElement.querySelector('button')) n = n.parentElement; n.parentElement.querySelector('button').click(); })()`,
  org_menos: `document.querySelector('[aria-label="Diminuir zoom"]').click()`,
  org_centralizar: `(() => { const c = [...document.querySelectorAll('main div')].find(e => (e.style.transform || '').includes('scale(')); const a = c.parentElement;
    const rc = c.getBoundingClientRect(), ra = a.getBoundingClientRect();
    const dx = (rc.left + rc.width / 2) - (ra.left + ra.width / 2), dy = (rc.top + rc.height / 2) - (ra.top + ra.height / 2);
    a.dispatchEvent(new WheelEvent('wheel', { deltaX: dx, deltaY: dy, bubbles: true, cancelable: true })); })()`,
  lotacao_escolher_ndc: `[...document.querySelectorAll('[role=option]')].find(o => o.innerText.startsWith('NDC')).click()`,
  lotacao_digitar: digitar('[role=dialog] input[placeholder^="Buscar unidade"]', 'Núcleo'),
};
export { digitar, clicar, rolarAte };

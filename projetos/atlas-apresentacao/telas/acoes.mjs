// Ações executadas na página real antes da captura. Só mexem em estado de UI e em dados fictícios.
export const ACOES = {
  // Radar de Contratações · Processo SEI (/radar-contratacoes/processo-sei). Campos controlados pelo React:
  // valor pelo setter nativo + evento. Fixture: fixtures/radar.json (pregão fictício 001234/2026).
  radar_numero: `(() => { const el = document.querySelector('input[placeholder="000604/2025"]');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, '001234/2026');
    el.dispatchEvent(new Event('input', { bubbles: true })); })()`,
  radar_modalidade: `(() => { const el = document.querySelector('main form select') || document.querySelector('form select');
    Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(el, 'pregao');
    el.dispatchEvent(new Event('change', { bubbles: true })); })()`,
  radar_consultar: `document.querySelector('form button[type=submit]').click()`,
  radar_aba_andamentos: `[...document.querySelectorAll('[role=tab]')].find(b => b.textContent.startsWith('Andamentos')).click()`,
  radar_aba_documentos: `[...document.querySelectorAll('[role=tab]')].find(b => b.textContent.startsWith('Documentos')).click()`,
  radar_rolar_linha: `[...document.querySelectorAll('section h2')].find(h => h.textContent.startsWith('Linha do tempo')).closest('section').scrollIntoView({ block: 'start' })`,
  // esconde o indicador do Next em modo dev ("N · 1 Insight"), que não existe no sistema em produção
  radar_sem_devtools: `document.querySelectorAll('nextjs-portal').forEach(e => { e.style.display = 'none'; })`,
  radar_rolar_abas:`document.querySelector('[role=tablist]').closest('section').scrollIntoView({ block: 'start' })`,
  // não faz nada: só dá mais 900 ms (o capture.mjs espera entre ações)
  espera: `0`,
  // Patrimônio · Imóveis: com o relógio congelado (AGORA) o fade dos tiles do Leaflet nunca passa de opacidade 0;
  // força os tiles visíveis (só apresentação; os tiles são do OpenStreetMap, precisam de internet)
  pat_mapa_tiles: `(() => { const s = document.createElement('style'); s.textContent = '.leaflet-tile{opacity:1!important}'; document.head.appendChild(s); })()`,
  // rola até o mapa de imóveis (cartões de resumo + mapa no quadro)
  pat_rolar_mapa: `document.querySelector('section[aria-label="Resumo dos imóveis filtrados"]').scrollIntoView({ block: 'start' }); window.scrollBy(0, -88)`,
  // Relatórios do Patrimônio: rola até a tabela "Depreciação por Conta Contábil" (fim da página)
  pat_rolar_depreciacao: `[...document.querySelectorAll('main section h2')].find(h => h.textContent.startsWith('Depreciação por Conta')).closest('section').scrollIntoView({ block: 'center' })`,
  // Solicitações · Nova: abre a lista de tipos (o <select> nativo não aparece aberto na captura; vira listbox com todos os tipos)
  sol_tipos_abertos: `(() => { const el = document.getElementById('tipo'); el.size = el.options.length; el.style.height = 'auto'; })()`,
  // escolhe Material de Consumo (React: setter nativo + change) e preenche a primeira linha de itens
  sol_tipo_material: `(() => { const el = document.getElementById('tipo');
    Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(el, 'MATERIAL_CONSUMO');
    el.dispatchEvent(new Event('change', { bubbles: true })); })()`,
  // preenche o pedido de Material de Consumo (depois de sol_tipo_material): destino, 2 itens e justificativa (dados fictícios)
  sol_preencher_material: `(() => { const set = (el, v) => { const P = el.tagName === 'SELECT' ? HTMLSelectElement : el.tagName === 'TEXTAREA' ? HTMLTextAreaElement : HTMLInputElement;
      Object.getOwnPropertyDescriptor(P.prototype, 'value').set.call(el, v); el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })); };
    set(document.getElementById('localizacao_destino_id'), '8');
    set(document.getElementById('item_0'), '300'); set(document.getElementById('qtd_0'), '10');
    [...document.querySelectorAll('button')].find(b => b.textContent.includes('Adicionar outro item'))?.click();
    setTimeout(() => { const i1 = document.getElementById('item_1'), q1 = document.getElementById('qtd_1'); if (i1) set(i1, '308'); if (q1) set(q1, '4');
      set(document.getElementById('justificativa'), 'Reposição mensal do atendimento de família.'); }, 300); })()`,
  // Solicitações: a API falsa ignora ?situacao=, então todas as abas recebem a mesma lista (fixtures/patrimonio.json).
  // Estas ações fazem no navegador o recorte que o backend faria (como ctr_quadros).
  // Painel: "Aguardando sua decisão" fica só com as 4 pendentes (#1291 a #1288, as primeiras da lista)
  sol_painel_pendentes: `document.querySelectorAll('section[aria-labelledby="fila-decisao"] ul > li').forEach((li, i) => { if (i >= 4) li.style.setProperty('display', 'none', 'important'); })`,
  // Histórico: só Concluídas e Rejeitadas (esconde as linhas Pendente/Aprovada)
  sol_so_historico: `document.querySelectorAll('table tbody tr').forEach(tr => { const s = [...tr.querySelectorAll('td:last-child span')].map(e => e.textContent.trim());
    if (s.includes('Pendente') || s.includes('Aprovada')) tr.style.setProperty('display', 'none', 'important'); })`,
  // Radar (PCA): abre o menu lateral de módulos (diálogo #menu-modulos); numa página /radar-contratacoes/* o
  // submenu do Radar já vem expandido (Painel, Itens, Por Unidade, Calendário, Prorrogações, Alertas, Processo SEI)
  pca_menu: `document.querySelector('button[aria-controls="menu-modulos"]').click()`,
  // Radar (PCA): rola a página até a seção "Distribuição mensal" do painel executivo
  pca_rolar_mensal: `[...document.querySelectorAll('main section h2')].find(h => h.textContent.startsWith('Distribuição mensal')).closest('section').scrollIntoView({ block: 'center' })`,
  // Contratos · Painel (/contratos): o painel faz 3 consultas a /contratos (vigentes, perto de vencer, com
  // pendência) e a API falsa ignora a query, então os 3 quadros recebem a mesma lista. Esta ação faz no navegador
  // o recorte que o backend faria: cada quadro fica só com os 3 cartões da sua situação (fixtures/gestao.json).
  ctr_quadros: `(() => { const q = { 'quadro-em-execucao': [41, 42, 43], 'quadro-perto-de-vencer': [44, 45, 46], 'quadro-com-pendencia': [47, 48, 49] };
    for (const [id, ids] of Object.entries(q)) { const s = document.getElementById(id)?.closest('section'); if (!s) continue;
      s.querySelectorAll('a[href^="/contratos/"]').forEach(a => { const m = a.getAttribute('href').match(/^\\/contratos\\/(\\d+)$/);
        if (m && !ids.includes(+m[1])) a.style.setProperty('display', 'none', 'important'); }); } })()`,
};

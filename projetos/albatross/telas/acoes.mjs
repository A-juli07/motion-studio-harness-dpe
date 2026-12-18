// Ações executadas na página real antes da captura. Só mexem em estado de UI e em dados fictícios.
export const ACOES = {
  // não faz nada: só dá mais 900 ms (o capture.mjs espera entre ações)
  espera: `0`,

  // --- dia do mutirão (campo.json) ---
  // triagem: digita o CPF fictício e busca (POST /api/campo/buscar/ -> cidadã "Ausente")
  tri_buscar: `(() => { const i = document.querySelector('form input'); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    set.call(i, '123.456.789-00'); i.dispatchEvent(new Event('input', { bubbles: true })); i.blur();
    setTimeout(() => document.querySelector('form button[type=submit]').click(), 50); })()`,
  // triagem: "Confirmar presença" (-> "Presente" + botão "Gerar senha e pulseira")
  tri_presenca: `[...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Confirmar presença')?.click()`,
  // triagem: "Gerar senha e pulseira" (-> pulseira dourada + encaminhamento com 3 senhas/salas)
  tri_senha: `[...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Gerar senha e pulseira')?.click()`,
  // fila: escolhe o serviço (abre a fila com "Chamando agora" + próximos)
  fila_rg: `[...document.querySelectorAll('button')].find(b => b.textContent.startsWith('Emissão de RG'))?.click()`,
  fila_juridica: `[...document.querySelectorAll('button')].find(b => b.textContent.startsWith('Orientação jurídica'))?.click()`,
  fila_pensao: `[...document.querySelectorAll('button')].find(b => b.textContent.startsWith('Pensão alimentícia'))?.click()`,
  // painel: escolhe o evento do mutirão (abre contadores, serviços, bairros, tempo e satisfação)
  pain_evento: `[...document.querySelectorAll('button')].find(b => b.textContent.includes('Bairro Exemplo'))?.click()`,

  // --- processos seletivos, voluntariado, eventos internos (pessoas.json) ---
  // processo: abre a análise da candidata EST27-0041 (gaveta com documento + checklist, 4 de 5 conferidos)
  sel_abrir: `[...document.querySelectorAll('tbody button')].find(b => b.textContent.trim() === 'EST27-0041')?.click()`,
  // análise: marca "Adequado" no último item (Currículo) -> checklist 5/5, "Deferir" liberado
  sel_conferir: `document.querySelector('[aria-label="Conferência de Currículo atualizado"] button')?.click()`,
  // análise: "Deferir" (sem alertas, registra direto) -> situação Deferida + aviso "EST27-0041: deferida"
  sel_deferir: `[...document.querySelectorAll('[role=dialog] header button')].find(b => b.textContent.trim() === 'Deferir')?.click()`,
  // processo: troca de aba
  sel_aba_checklist: `[...document.querySelectorAll('nav[aria-label="Seções do processo seletivo"] button')].find(b => b.textContent.trim() === 'Checklist')?.click()`,
  sel_aba_resultado: `[...document.querySelectorAll('nav[aria-label="Seções do processo seletivo"] button')].find(b => b.textContent.trim() === 'Resultado')?.click()`,
  // evento do mutirão (gestor): aba Voluntários (perfis do evento + pendentes/aprovados)
  vol_aba_voluntarios: `[...document.querySelectorAll('nav[aria-label="Seções do evento"] button')].find(b => b.textContent.trim() === 'Voluntários')?.click()`,
  // nova inscrição voluntária: escreve a observação
  vol_observacao: `(() => { const t = document.querySelector('textarea'); const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set;
    set.call(t, 'Disponível no sábado o dia todo. Tenho experiência com acolhimento.'); t.dispatchEvent(new Event('input', { bubbles: true })); })()`,
  // evento interno: "Inscrever-me" (abre o formulário com os dados do servidor)
  int_inscrever: `[...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Inscrever-me')?.click()`,
  // evento interno: preenche lotação e forma de participação
  int_preencher: `(() => { const f = document.querySelector('section[aria-labelledby=minha-inscricao] form');
    const i = f.querySelector('input[type=text], input:not([type])'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, 'Núcleo de Atendimento Cível');
    i.dispatchEvent(new Event('input', { bubbles: true }));
    [...f.querySelectorAll('label')].find(l => l.textContent.trim() === 'Presencial')?.querySelector('input[type=radio]')?.click(); })()`,
  // evento interno: "Confirmar inscrição" -> "Você está inscrito desde ..." + aviso "Inscrição confirmada"
  int_confirmar: `[...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Confirmar inscrição')?.click()`,

  // --- eventos (eventos.json): ev_lista, ev_montagem (rascunho), ev_publicado, pub_inscricao ---
  // detalhe do evento: troca de aba (estado React, sem URL)
  ev_aba_configuracoes: `[...document.querySelectorAll('nav[aria-label="Seções do evento"] button')].find(b => b.textContent.trim() === 'Configurações')?.click()`,
  ev_aba_perguntas: `[...document.querySelectorAll('nav[aria-label="Seções do evento"] button')].find(b => b.textContent.trim() === 'Perguntas')?.click()`,
  ev_aba_design: `[...document.querySelectorAll('nav[aria-label="Seções do evento"] button')].find(b => b.textContent.trim() === 'Design')?.click()`,
  ev_aba_parceiros: `[...document.querySelectorAll('nav[aria-label="Seções do evento"] button')].find(b => b.textContent.trim() === 'Parceiros')?.click()`,
  ev_aba_divulgar: `[...document.querySelectorAll('nav[aria-label="Seções do evento"] button')].find(b => b.textContent.trim() === 'Divulgar')?.click()`,
  ev_aba_inscritos: `[...document.querySelectorAll('nav[aria-label="Seções do evento"] button')].find(b => b.textContent.trim() === 'Inscritos')?.click()`,
  ev_aba_resumo: `[...document.querySelectorAll('nav[aria-label="Seções do evento"] button')].find(b => b.textContent.trim() === 'Resumo')?.click()`,
  // rola a página até a aba ficar logo abaixo do topo (mostra o conteúdo da aba, mantendo a barra de abas)
  ev_rolar_abas: `(() => { const n = document.querySelector('nav[aria-label="Seções do evento"]'); window.scrollTo(0, n.getBoundingClientRect().top + scrollY - 76); })()`,
  // Configurações: rola até os campos em espanhol (Título em espanhol no topo)
  ev_rolar_espanhol: `(() => { const l = [...document.querySelectorAll('main form label')].find(e => e.textContent.startsWith('Título do evento')); window.scrollTo(0, l.getBoundingClientRect().top + scrollY - 90); })()`,
  // Perguntas: liga a prévia do formulário ao lado das perguntas
  ev_previa_perguntas: `[...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Mostrar prévia')?.click()`,
  // Divulgar: o sistema monta link e QR com window.location.origin (localhost); troca pela URL fictícia
  // e pelo QR gerado com as mesmas opções do DivulgarPanel (assets_extra/eventos/gerar.mjs)
  ev_divulgar_url: `(() => { const de = location.origin, para = 'https://eventos.exemplo.def.br';
    const w = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) if (n.nodeValue.includes(de)) n.nodeValue = n.nodeValue.split(de).join(para);
    document.querySelectorAll('main a[href^="' + de + '"]').forEach(a => a.setAttribute('href', a.href.replace(de, para)));
    const img = document.querySelector('main img[alt^="QRCode"]'); if (img) img.src = '/media/eventos/mutirao-bairro-exemplo/qrcode-divulgar.png'; })()`,
  // Resumo: rola até os filtros (filtros + indicadores + gráficos na tela)
  ev_resumo_rolar: `(() => { const s = document.querySelector('section[aria-label="Filtros"]'); window.scrollTo(0, s.getBoundingClientRect().top + scrollY - 76); })()`,
  // Resumo: só a seção "Atendimento" do formulário (gráficos das respostas)
  ev_resumo_secao: `[...document.querySelectorAll('nav[aria-label="Seções do formulário"] button')].find(b => b.textContent.trim().startsWith('1. Atendimento'))?.click()`,
  // Resumo: clica na barra "Pensão alimentícia" (vira filtro: chip + indicadores e gráficos recalculados)
  ev_resumo_filtrar: `[...document.querySelectorAll('button[title="Filtrar: Pensão alimentícia"]')][0]?.click()`,
  // Resumo: rola até os gráficos da seção escolhida
  ev_resumo_graficos: `(() => { const n = document.querySelector('nav[aria-label="Seções do formulário"]'); window.scrollTo(0, n.getBoundingClientRect().top + scrollY - 76); })()`,
  // lista: abre o assistente de IA
  ev_abrir_assistente: `[...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Abrir assistente')?.click()`,
  // assistente: escreve o pedido e envia (POST /api/eventos/assistente/previa/ -> prévia com orientações e perguntas)
  ev_assistente_pedir: `(() => { const t = document.querySelector('[role=dialog] textarea'); const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set;
    set.call(t, 'Mutirão de atendimento no Bairro Exemplo, dia 12 de dezembro, das 8h às 17h, na Escola Estadual Exemplo. Quero saber o assunto, a renda da família, quantas pessoas moram na casa e como a pessoa soube do mutirão.');
    t.dispatchEvent(new Event('input', { bubbles: true }));
    setTimeout(() => [...document.querySelectorAll('[role=dialog] button')].find(b => b.textContent.trim() === 'Enviar')?.click(), 60); })()`,
  // página pública: rola até o formulário
  pub_rolar_form: `(() => { const f = document.querySelector('form'); window.scrollTo(0, f.getBoundingClientRect().top + scrollY - 12); })()`,
  // página pública: escolhe "Orientação jurídica" e digita nome/CPF/telefone/bairro fictícios (não envia)
  pub_preencher: `(() => { [...document.querySelectorAll('form button')].find(b => b.textContent.trim() === 'Orientação jurídica')?.click();
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    const ins = [...document.querySelectorAll('form input:not([type=checkbox])')].filter(i => i.offsetParent);
    ['Joana Ribeiro Exemplo', '123.456.789-09', '(95) 90000-1234', 'Bairro Exemplo'].forEach((v, k) => { if (ins[k]) { set.call(ins[k], v); ins[k].dispatchEvent(new Event('input', { bubbles: true })); } });
    document.activeElement?.blur(); })()`,
  // página pública: troca para Español
  pub_espanhol: `[...document.querySelectorAll('button')].find(b => /espa(n|ñ)ol|^ES$/i.test(b.textContent.trim()))?.click()`,
};

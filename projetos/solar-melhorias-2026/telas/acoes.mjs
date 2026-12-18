// Ações executadas na página real antes da captura (strings JS avaliadas na página). Só mexem em estado de UI e em
// dados fictícios. Escopo do AngularJS: angular.element(el).scope().
const escopo = sel => `angular.element(document.querySelector('${sel}')).scope()`;

export const ACOES = {
  espera: `0`,

  // --- atendimento (página do atendimento 261124.000.123) ---
  // "Mais opções" (o menu com os lembretes do WhatsApp e os "Copiar mensagem")
  atd_menu_mais: `document.getElementById('btn-formularios-nucleos').click()`,
  // estado do item depois do clique em "Copiar mensagem - Agendamento": o mesmo HTML que o utils.js escreve
  // (a cópia em si usa a área de transferência, que o navegador da captura não tem)
  atd_copiou_msg: `(() => { const a = [...document.querySelectorAll('[data-copiar-url]')].find(e => e.textContent.includes('Agendamento'));
    a.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> Copiado!'; })()`,
  // botão Copiar do CPF da requerente: o estado "Copiado!" que o utils.js mostra por 2 s
  atd_copiou_cpf: `(() => { const b = document.querySelector('.sl-atd-pessoa .btn-copiar[title="Copiar CPF"]');
    b.classList.add('copiado'); b.innerHTML = '<i class="fas fa-check"></i> Copiado!'; })()`,
  atd_copiou_tel: `(() => { const b = document.querySelector('.sl-atd-pessoa .btn-copiar[title="Copiar telefone"]');
    b.classList.add('copiado'); b.innerHTML = '<i class="fas fa-check"></i> Copiado!'; })()`,
  // menu da impressora (Histórico de Atendimento, Carta Convite, Comprovante, Declaração)
  atd_menu_imprimir: `document.querySelector('.sl-atd-dados-acoes .fa-print').closest('a').click()`,

  // --- documentos em HTML ---
  doc_rolar_indice: `window.scrollTo(0, document.querySelector('h2, .secao') ? [...document.querySelectorAll('h2')].find(h => /ÍNDICE|Índice/.test(h.textContent))?.getBoundingClientRect().top + scrollY - 80 : 700)`,
  doc_fechar_campos: `(() => { const b = [...document.querySelectorAll('button')].find(e => e.textContent.trim() === '×'); b && b.click(); })()`,

  // --- recepção: pesquisa avançada de pessoa na aba Requerentes ---
  rcp_adicionar: `[...document.querySelectorAll('#requerentes .btn')].find(b => b.textContent.includes('Adicionar')).click()`,
  rcp_avancada: `(() => { const s = ${escopo('#text_requerente')}; s.$apply(() => { s.filtro.query = 'MARIA APARECIDA';
      s.filtro.filiacao_mae = 'JOSEFA'; s.filtro.data_nascimento = '21051979'; });
    [...document.querySelectorAll('#requerentes .btn')].find(b => b.textContent.includes('Pesquisa avançada')).click(); })()`,
  rcp_buscar: `(() => { const s = ${escopo('#text_requerente')}; s.$apply(() => s.buscar_avancada()); })()`,

  // --- suporte: "Solicitar Suporte" com o formulário de perguntas ---
  sup_abrir: `[...document.querySelectorAll('a')].find(a => a.textContent.trim() === 'Solicitar Suporte').click()`,
  sup_titulo: `(() => { const s = ${escopo('#modal-solicita-suporte select')}; s.$apply(() => { s.suporte.modulo = 1; s.carregar_templates(); });
    setTimeout(() => s.$apply(() => { s.suporte.template = 11; }), 300);
    setTimeout(() => $('#modal-solicita-suporte select').trigger('change'), 500); })()`,
  sup_responder: `(() => { const s = ${escopo('#modal-solicita-suporte select')}; s.$apply(() => {
      s.suporte.respostas[1] = '261124.000.123'; s.suporte.respostas[2] = 12; s.suporte.respostas[3] = 'Mudança de área'; });
    setTimeout(() => $('#modal-solicita-suporte select').trigger('change'), 200); })()`,

  // --- celular: convite para instalar o app (o mesmo caminho do Chrome no Android: o pwa.js recebe o
  // "beforeinstallprompt" e mostra o convite 2,5 s depois). O evento é sintético; o convite é o do pwa.js.
  pwa_convite: `(() => { const e = new Event('beforeinstallprompt'); e.prompt = () => {}; e.userChoice = Promise.resolve({ outcome: 'dismissed' });
    window.dispatchEvent(e); })()`,
};

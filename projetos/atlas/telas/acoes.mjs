// Ações executadas na página real antes da captura (abrir menu, preencher campo, abrir calendário...).
// Só mexem em estado de UI e em dados fictícios.
export const ACOES = {
  // exemplo: abrir o menu do celular
  // gaveta: `document.querySelector('.menu-botao').click()`,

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
  // não faz nada: só dá mais 900 ms (o capture.mjs espera entre ações) para a resposta da consulta chegar
  espera: `0`,
};

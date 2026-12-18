// Ações executadas na página real antes da captura (abrir menu, preencher campo, abrir calendário...).
// Só mexem em estado de UI e em dados fictícios.
export const ACOES = {
  // exemplo: abrir o menu do celular
  // gaveta: `document.querySelector('.menu-botao').click()`,
  // Juntar/Comprimir: "sobe" PDFs fictícios (servidos pela fixture GET /api/_video/juntar/<nome>) pelo input real
  // do dropzone e espera as miniaturas; o resultado clica no botão real e espera a tela de sucesso.
  juntar_carregar: carregar(['Oficio_112-2026_DPE-RR.pdf', 'Termo_de_Declaracao_2026-004871.pdf', 'Relatorio_de_Atendimento_nov-2026.pdf']),
  juntar_resultado: processar(),
  comprimir_carregar: carregar(['Anexo_Fotografico_Vistoria_031-2026.pdf']),
  comprimir_resultado: processar(),
  // Anonimizar: polyfill de Map.getOrInsertComputed (o pdfjs-dist do sistema usa; o Chromium do harness não tem),
  // "sobe" o termo fictício (fixture GET /api/_video/anonimizar/...) e espera a prévia da página.
  anon_carregar: `(async () => {
    for (const C of [Map, WeakMap]) if (!C.prototype.getOrInsertComputed) Object.defineProperty(C.prototype, 'getOrInsertComputed',
      { configurable: true, writable: true, value(k, f) { if (this.has(k)) return this.get(k); const v = f(k); this.set(k, v); return v; } });
    const n = 'termo-declaracao-ficticio.pdf';
    const b = await (await fetch('/api/_video/anonimizar/' + n)).blob();
    const input = document.querySelector('input[type=file]');
    const dt = new DataTransfer(); dt.items.add(new File([b], n, { type: 'application/pdf', lastModified: Date.parse('2026-11-24T10:00:00-04:00') }));
    input.files = dt.files; input.dispatchEvent(new Event('change', { bubbles: true }));
    const ok = () => { const i = document.querySelector('.redaction-preview__page img'); return i && i.complete && i.naturalWidth > 0; };
    for (let i = 0; i < 200 && !ok(); i++) await new Promise(r => setTimeout(r, 100));
    await new Promise(r => setTimeout(r, 300));
  })()`,
  // clica "Aplicar tarjas e verificar" (POST /api/tools/anonymize-pdf devolve documento-tarjado.pdf) e espera a prévia tarjada
  anon_resultado: `(async () => {
    document.querySelector('.tool__cta').click();
    const ok = () => { const i = document.querySelector('.redaction-result .redaction-preview__page img'); return i && i.complete && i.naturalWidth > 0; };
    for (let i = 0; i < 200 && !ok(); i++) await new Promise(r => setTimeout(r, 100));
    await new Promise(r => setTimeout(r, 300));
  })()`,
  // mesma tela de resultado, rolada para a página tarjada ficar no topo (24 px abaixo da borda)
  anon_rolar_previa: `(() => { const s = document.querySelector('.redaction-result .redaction-preview'); window.scrollTo({ top: scrollY + s.getBoundingClientRect().top - 24, behavior: 'instant' }); })()`,
  // PDF para Word: "sobe" a petição fictícia (fixture GET /api/_demo/word/peticao-alimentos.pdf) e espera a miniatura;
  // word_converter clica "Converter para Word" (POST /api/tools/pdf-to-word devolve o .docx + X-Conversion-Report)
  word_carregar: `(async () => {
    for (const C of [Map, WeakMap]) if (!C.prototype.getOrInsertComputed) C.prototype.getOrInsertComputed = function (k, f) {
      if (!this.has(k)) this.set(k, f(k)); return this.get(k); };
    for (const C of [Map, WeakMap]) if (!C.prototype.getOrInsert) C.prototype.getOrInsert = function (k, v) {
      if (!this.has(k)) this.set(k, v); return this.get(k); };
    const n = 'peticao-alimentos.pdf';
    const b = await (await fetch('/api/_demo/word/' + n)).blob();
    const input = document.querySelector('input[type=file]');
    const dt = new DataTransfer(); dt.items.add(new File([b], n, { type: 'application/pdf', lastModified: Date.parse('2026-11-27T10:00:00-04:00') }));
    input.files = dt.files; input.dispatchEvent(new Event('change', { bubbles: true }));
    const ok = () => { const i = document.querySelector('.file-card__thumb'); return i && i.complete && i.naturalWidth > 0; };
    for (let i = 0; i < 150 && !ok(); i++) await new Promise(r => setTimeout(r, 100));
    await new Promise(r => setTimeout(r, 300));
  })()`,
  word_converter: `(async () => {
    document.querySelector('.tool__cta').click();
    for (let i = 0; i < 150 && !document.querySelector('.tool__success__download'); i++) await new Promise(r => setTimeout(r, 100));
    await new Promise(r => setTimeout(r, 300));
  })()`,
  // Escanear, CELULAR (/celular#tk-demo-ficticio-0001, sem câmera no headless => tela "Fotografar página"):
  // scan_foto_N põe a foto fictícia N no input real e espera o OpenCV desenhar o recorte; scan_salvar salva e volta à lista;
  // scan_mais abre a câmera de novo; scan_enviar manda tudo e espera "No computador" nas páginas.
  scan_foto_1: scanFoto(1),
  scan_foto_2: scanFoto(2),
  scan_foto_3: scanFoto(3),
  scan_salvar: `(async () => {
    [...document.querySelectorAll('.celular__rodape button')].find(b => /Salvar página/.test(b.textContent)).click();
    const ok = () => document.querySelector('.celular__lista') && !document.querySelector('.celular__item--rascunho');
    for (let i = 0; i < 300 && !ok(); i++) await new Promise(r => setTimeout(r, 100));
    await new Promise(r => setTimeout(r, 300));
  })()`,
  scan_mais: `(async () => {
    [...document.querySelectorAll('.celular__rodape button')].find(b => /Mais páginas/.test(b.textContent)).click();
    for (let i = 0; i < 100 && !document.querySelector('.celular__camera--sem input[type=file]'); i++) await new Promise(r => setTimeout(r, 100));
  })()`,
  // Escanear, COMPUTADOR: espera os avisos "Página recebida do celular." sumirem (4 s cada); senão cobrem o "Gerar PDF"
  scan_sem_avisos: `(async () => {
    for (let i = 0; i < 100 && document.querySelector('.fixed.bottom-4.right-4 > *'); i++) await new Promise(r => setTimeout(r, 100));
  })()`,
  scan_enviar: `(async () => {
    document.querySelector('.celular__rodape .celular__botao:not(.celular__botao--claro)').click();
    const ok = () => document.querySelectorAll('.celular__item').length === document.querySelectorAll('.celular__item--enviada').length;
    for (let i = 0; i < 150 && !ok(); i++) await new Promise(r => setTimeout(r, 100));
    await new Promise(r => setTimeout(r, 300));
  })()`,
};

// ---- scan_ (helper) ----
function scanFoto(k) {
  return `(async () => {
    for (let i = 0; i < 100 && !document.querySelector('.celular__camera--sem input[type=file]'); i++) await new Promise(r => setTimeout(r, 100));
    const b = await (await fetch('/api/_demo/escanear/foto-${k}.jpg')).blob();
    const input = document.querySelector('.celular__camera--sem input[type=file]');
    const dt = new DataTransfer(); dt.items.add(new File([b], 'IMG_20261130_1500${k}.jpg', { type: 'image/jpeg', lastModified: Date.parse('2026-11-30T15:00:00-04:00') }));
    input.files = dt.files; input.dispatchEvent(new Event('change', { bubbles: true }));
    for (let i = 0; i < 600 && !document.querySelector('.celular__recorte polygon'); i++) await new Promise(r => setTimeout(r, 100));
    await new Promise(r => setTimeout(r, 600));
  })()`;
}

// ---- juntar_/comprimir_ (helpers; declarações de função sobem, podem ficar aqui embaixo) ----
function carregar(nomes) {
  return `(async () => {
    // o pdf.js do sistema usa Map#getOrInsertComputed (Chrome recente); o headless-shell da captura é mais velho
    for (const C of [Map, WeakMap]) if (!C.prototype.getOrInsertComputed) C.prototype.getOrInsertComputed = function (k, f) {
      if (!this.has(k)) this.set(k, f(k)); return this.get(k); };
    for (const C of [Map, WeakMap]) if (!C.prototype.getOrInsert) C.prototype.getOrInsert = function (k, v) {
      if (!this.has(k)) this.set(k, v); return this.get(k); };
    const nomes = ${JSON.stringify(nomes)};
    const files = await Promise.all(nomes.map(async n => {
      const b = await (await fetch('/api/_video/juntar/' + n)).blob();
      return new File([b], n, { type: 'application/pdf', lastModified: Date.parse('2026-11-24T10:00:00-04:00') });
    }));
    const input = document.querySelector('input[type=file]');
    const dt = new DataTransfer(); files.forEach(f => dt.items.add(f));
    input.files = dt.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
    for (let i = 0; i < 150; i++) {
      const cards = document.querySelectorAll('.file-card');
      if (cards.length === nomes.length && document.querySelectorAll('.file-card__thumb').length === nomes.length) break;
      await new Promise(r => setTimeout(r, 100));
    }
    await new Promise(r => setTimeout(r, 300));
  })()`;
}
function processar() {
  return `(async () => {
  // o serve.mjs responde sem ler o corpo do pedido e o proxy do Vite derruba uploads de MB (502);
  // só aqui, troca o PDF enviado por um stub do mesmo nome (a resposta vem da fixture de qualquer jeito)
  if (!window.__fetchOriginal) {
    window.__fetchOriginal = window.fetch;
    window.fetch = (url, opts = {}) => {
      if (String(url).includes('/api/tools/') && opts.body instanceof FormData) {
        const fd = new FormData();
        for (const [k, v] of opts.body.entries()) fd.append(k, v instanceof File ? new File(['%PDF-stub'], v.name, { type: v.type }) : v);
        opts = { ...opts, body: fd };
      }
      return window.__fetchOriginal(url, opts);
    };
  }
  document.querySelector('.tool__cta').click();
  for (let i = 0; i < 150 && !document.querySelector('.tool__success__download'); i++) await new Promise(r => setTimeout(r, 100));
  await new Promise(r => setTimeout(r, 300));
})()`;
}

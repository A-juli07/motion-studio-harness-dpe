// Ações executadas na página real antes da captura (telas/capture.mjs faz page.evaluate de cada uma e espera 900 ms).
// Só mexem em estado de UI: cliques, teclas e o ponteiro, como um jogador faria. Nenhum dado é inventado:
// as perguntas, casos e palavras são o conteúdo inicial do próprio repositório (quiz/seed, balcao/seed, termo/seed).

// sorteio repetível: os jogos do totem embaralham com Math.random; mulberry32 com semente fixa
// deixa cada captura igual (semente escolhida para a pergunta/os pares que o roteiro cita)
const semear = s => `(() => { let a = ${s}; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; })();`;
// o totem lê a posição da mão; com ?mouse=1 o ponteiro faz o papel da mão (modo de teste do próprio jogo)
const mover = sel => `{ const e = document.querySelector(${JSON.stringify(sel)});
  if (e) { const r = e.getBoundingClientRect(); window.dispatchEvent(new PointerEvent('pointermove', { clientX: r.left + r.width * 0.62, clientY: r.top + r.height * 0.55 })); } }`;
const apontar = sel => `(() => ${mover(sel)})()`;
// aponta, espera o anel encher um pouco (menos que o tempo de permanência) e congela
const apontarEcongelar = (sel, ms) => `(async () => { ${mover(sel)} await new Promise(r => setTimeout(r, ${ms})); window.requestAnimationFrame = () => 0; })()`;
// para o laço de quadros (cursor, anel de permanência e a Nicole 3D) no estado atual
const congelar = `(() => { window.requestAnimationFrame = () => 0; })()`;
const espera = ms => `new Promise(r => setTimeout(r, ${ms}))`;
const clicarTexto = (sel, txt) => `[...document.querySelectorAll(${JSON.stringify(sel)})].find(b => b.textContent.includes(${JSON.stringify(txt)}))?.click()`;
// tecla no documento (Termo e Balcão escutam keydown no document)
const teclas = palavra => `(async () => { for (const k of ${JSON.stringify(palavra)}) { document.body.dispatchEvent(new KeyboardEvent('keydown', { key: k === '\\n' ? 'Enter' : k, bubbles: true })); await new Promise(r => setTimeout(r, 60)); } })()`;

export const ACOES = {
  espera: `0`,

  // --- portal ---
  portal_jogos: `window.scrollTo(0, document.querySelector('.games').getBoundingClientRect().top + scrollY - 40)`,

  // --- Em Busca dos Direitos (totem), em /dpe-play/?mouse=1&dwellMs=6000 ---
  // menu: a "mão" sobre o Quiz, com o anel de permanência começando a encher (navegação = 1,5 s; para antes)
  t_menu_mao: apontarEcongelar('[data-game=quiz]', 650),
  // quiz: semente 57 -> 1ª pergunta "Maria precisa pedir pensão para o filho..." (A Área Criminal, B Família, C Saúde Pública)
  t_quiz: `${semear(57)} document.querySelector('[data-game=quiz]').click()`,
  // a mão sobre a resposta B (Família); resposta = 6 s com ?dwellMs=6000, então o anel fica pela metade
  t_mira_b: apontar('#quiz-answers .answer:nth-child(2)'),
  t_mira_espera: espera(2200),
  congelar,
  // escolhe a B (o mesmo caminho do toque ou da permanência completa)
  t_resp_b: `document.querySelector('#quiz-answers .answer:nth-child(2)').click()`,
  // partida inteira acertando tudo, até o resultado (8 perguntas; espera a Nicole mudar de pergunta)
  t_quiz_todo: `(async () => { const w = ms => new Promise(r => setTimeout(r, ms));
    for (let n = 0; n < 8; n++) {
      for (let i = 0; i < 200 && !document.querySelector('#quiz-answers .answer:not(.is-locked)'); i++) await w(100);
      const c = document.querySelector('#quiz-answers .answer[data-correct="1"]:not(.is-locked)'); if (!c) return 'parou na ' + n; c.click(); await w(400);
    }
    for (let i = 0; i < 200 && document.getElementById('stage').dataset.state !== 'result'; i++) await w(100);
    return document.getElementById('stage').dataset.state; })()`,
  // Quem Pode Me Ajudar?: semente 7 -> acordo, divórcio, violência, imóvel, medicamento, escola
  t_match: `${semear(7)} document.querySelector('[data-game=match]').click()`,
  t_sit_remedio: clicarTexto('#match-situations .pick', 'medicamento'),
  t_mira_saude: apontarEcongelar('[data-service="Saúde Pública"]', 800),
  t_serv_saude: `document.querySelector('[data-service="Saúde Pública"]').click()`,
  t_sit_escola: clicarTexto('#match-situations .pick', 'escola'),
  t_serv_infancia: `document.querySelector('[data-service="Infância e Juventude"]').click()`,
  t_sit_acordo: clicarTexto('#match-situations .pick', 'acordo'),
  t_serv_conc: `document.querySelector('[data-service="Câmara de Conciliação"]').click()`,
  // Caça aos Direitos: cenário com os 8 personagens; abre a mãe com a criança e responde
  t_hunt: `document.querySelector('[data-game=hunt]').click()`,
  t_mira_mae: apontarEcongelar('#hunt-scene .char', 700),
  t_abre_mae: `document.querySelector('#hunt-scene .char').click()`,
  t_resp_certa_hunt: `document.querySelector('#hunt-answers .answer[data-correct="1"]').click()`,

  // --- Balcão da Defensoria ---
  // tela inicial: escreve o nome do jogador (fictício)
  b_nome: `(() => { const i = document.getElementById('nome'); i.value = 'Bia'; i.dispatchEvent(new Event('input', { bubbles: true })); })()`,
  b_comecar: `document.getElementById('f-start').requestSubmit()`,
  // a conversa da Marta abre sozinha 0,9 s depois do painel; avança até o passo pedido
  b_marta_2: `document.querySelector('[data-tour=next]')?.click()`,
  b_marta_fim: `document.querySelector('[data-tour=end]')?.click()`,
  b_abrir: `document.querySelector('.hmain .hero [data-act=start]').click()`,
  b_continuar: `document.getElementById('bnext').click()`,
  // espera a fala terminar de ser "digitada" no balão
  b_espera: espera(1500),
  // perguntas da entrevista (caso 1, Joana): 1 = onde o pai mora e trabalha; 3 = a pergunta que julga
  b_perg_pai: `document.querySelector('[data-q="1"]').click()`,
  b_perg_ruim: `document.querySelector('[data-q="3"]').click()`,
  // marca na ficha do SOLAR as duas pistas que decidem o caso (linhas 1 e 3)
  b_marcar: `(() => { document.querySelector('.chk [data-k="1"]').click(); document.querySelector('.chk [data-k="3"]').click(); })()`,
  // carimba "Conciliar" com a tecla 2
  b_carimbo: teclas('2'),
  b_rolar_resultado: `(() => { const r = document.querySelector('#res .result'); if (r) window.scrollTo(0, r.getBoundingClientRect().top + scrollY - 420); })()`,
  b_topo: `window.scrollTo(0, 0)`,
  b_manual: teclas('M'),

  // --- Termo da Defensoria (desafio de 30/11/2026: ACESSO) ---
  te_fechar_ajuda: `document.getElementById('bHelpOk').click()`,
  te_prazos: teclas('PRAZOS\n'),
  te_acordo: teclas('ACORDO\n'),
  te_ace: teclas('ACE'),
  te_acesso: teclas('ACESSO\n'),
  te_espera: espera(1600),
  // no celular, o jogador usa o teclado da tela (os botões .k)
  te_toque_acordo: `(async () => { for (const k of ['A','C','O','R','D','O','ENTER']) { document.querySelector('[data-k="' + k + '"]').click(); await new Promise(r => setTimeout(r, 60)); } })()`,
};

// Voto Eletrônico — apresentação 16:9 (motor/apresentacao16.js). Parte 1 quem organiza; Parte 2 o eleitor no celular.
// O e-mail do link não é tela do sistema: é desenhado com o texto real do template (telas/email_link.txt).
const EMAIL = `<div style="position:absolute;inset:0;background:#fff;font-family:'Segoe UI',sans-serif;color:#1f2a24">
  <div style="position:absolute;left:0;right:0;top:0;height:104px;background:#f1f4f2;border-bottom:1px solid #e1e6e3"></div>
  <div style="position:absolute;left:24px;top:62px;font-size:17px;font-weight:600;color:#55635b">‹ Caixa de entrada</div>
  <div style="position:absolute;left:24px;top:124px;width:44px;height:44px;border-radius:50%;background:#0B7A4B;color:#fff;font-weight:700;font-size:18px;display:flex;align-items:center;justify-content:center">CE</div>
  <div style="position:absolute;left:80px;top:124px;font-size:16px;font-weight:700">Comissão Eleitoral</div>
  <div style="position:absolute;left:80px;top:147px;font-size:13px;color:#6b7770">para mim · 09:00</div>
  <div style="position:absolute;left:24px;top:190px;right:24px;font-size:21px;font-weight:700;line-height:1.25">Link de votação: Conselho Superior 2027</div>
  <div style="position:absolute;left:24px;top:262px;right:24px;font-size:14.5px;line-height:1.5;color:#33413a">Olá, Dra. Marina Duarte Lopes.<br><br>A Comissão Eleitoral da Defensoria Pública do Estado de Roraima informa que seu nome consta na lista de eleitores habilitados da eleição "Conselho Superior 2027", cuja votação estará aberta no dia 10 de dezembro, das 08:00 às 18:00.<br><br>Para registrar seu voto, acesse o link abaixo, gerado exclusivamente em seu nome:</div>
  <div style="position:absolute;left:20px;top:552px;width:350px;height:62px;border-radius:10px;background:#eef5ff;padding:10px 12px;font-size:14.5px;color:#1a5fd0;text-decoration:underline;word-break:break-all">https://voto.exemplo.def.br/votar/token/?t=Vt7kQ2mZx9Pa</div>
  <div style="position:absolute;left:24px;top:630px;right:24px;font-size:14.5px;line-height:1.5;color:#33413a">O link é pessoal e intransferível, válido para um único acesso por até 24 hora(s) a partir deste envio.</div>
  <div style="position:absolute;left:24px;top:716px;right:24px;font-size:14.5px;line-height:1.5;color:#33413a">Atenciosamente,<br>Comissão Eleitoral</div></div>`;
const LINK = { x: 18, y: 550, w: 354, h: 66 }, UNICO = { x: 18, y: 624, w: 354, h: 80 };
window.EMAIL_VOTO = { EMAIL, LINK, UNICO };
window.SPEC = {
  cores: { fundo1: '#0B7A4B', fundo2: '#0C5A3A', fundo3: '#0C382B', acento: '#E3C46F', acentoTexto: '#0B7A4B', papel: '#F5F8F6', texto: '#0C382B' },
  mapa: ['Painel', 'Criar a eleição', 'Cadastro', 'Zerésima', 'Tokens', 'Ao vivo', 'Apuração', 'O e-mail', 'Identidade', 'Cédula', 'Revisar', 'Comprovante'],
  separarMapa: 7, mapaTopo: 560,
  logo: { src: '../../marca/voto/marca-texto.svg', w: 1240, h: 300 },
  abertura: { fala: '01_abertura', linhas: [[['As eleições', 'eleicoes']], [['da <em>Defensoria</em>,', 'defensoria']], [['do cadastro', 'cadastro'], ['ao <em>boletim</em>.', 'boletim']]] },
  fecho: { fala: '15_fecho', linhas: ['Cada <em class="u1">eleição</em>,', 'do cadastro ao <em class="u2">boletim</em>.'],
    gatilhos: ['cada', 'do'], sublinhar: [['u1', 'eleicao'], ['u2', 'boletim']] },
  cenas: [
    { fala: '02_acesso', tela: 'login', kicker: 'Entrada', titulo: 'Usuário e <em>senha</em> da rede', desc: 'O mesmo login da rede da Defensoria.',
      passos: [{ w: 'entrar', ring: 'form', dur: 1.2 }, { w: 'senha', troca: 'login_ok', ring: 'login_ok:entrar', clique: 'login_ok:entrar' }] },
    { fala: '03_painel', idx: 0, tela: 'lista', kicker: 'Parte 1 · Quem organiza', titulo: 'Todas num <em>painel</em>', desc: 'O que pede atenção aparece primeiro.',
      passos: [{ w: 'painel', ring: 'filtros', dur: 1 }, { w: 'atencao', foco: ['e0'], pad: 40, smax: 1.4, ring: 'e0' }] },
    { fala: '04_criar', idx: 1, tela: 'nova', kicker: 'Parte 1 · Quem organiza', titulo: 'Criar a <em>eleição</em>', desc: 'Período, forma de apuração e a comissão.',
      passos: [{ w: 'cria', ring: 'form', dur: .9 }, { w: 'periodo', foco: ['inicio', 'fim'], pad: 40, smax: 1.4, ring: 'inicio', dur: .8 },
        { w: 'apuracao', foco: ['apuracao'], pad: 40, smax: 1.4, ring: 'apuracao', dur: .8 }, { w: 'comissao', troca: 'membro', foco: 'cheio', ring: 'membro:form' }] },
    { fala: '05_cadastro', idx: 2, tela: 'painel_prep', kicker: 'Parte 1 · Quem organiza', titulo: 'Vagas, candidatos e <em>eleitores</em>', desc: 'Um a um ou importando a lista.',
      passos: [{ w: 'cadastra', ring: 'cadastro', dur: .8 }, { w: 'vagas', foco: ['vagas'], pad: 30, smax: 1.3, ring: 'vagas', dur: .9 },
        { w: 'eleitores', troca: 'eleitores', foco: 'cheio', ring: 'eleitores:tabela', dur: .9 }, { w: 'importando', troca: 'importar', ring: 'importar:dados' }] },
    { fala: '06_zeresima', idx: 3, tela: 'painel_prep', kicker: 'Parte 1 · Quem organiza', titulo: 'A <em>zerésima</em>', desc: 'A urna começa vazia. A comissão assina reunida ou pelo link.',
      passos: [{ w: 'falta', ring: 'pendencias', dur: .9 }, { w: 'zeresima', troca: 'zeresima', ring: 'zeresima:explica', dur: 1.2 },
        { w: 'reunida', troca: 'zeresima_reunida', ring: 'zeresima_reunida:reunida', dur: .8 }, { w: 'link', troca: 'zeresima_link', ring: 'zeresima_link:link' }],
      celular: { tela: 'assinar_m', w: 'onde', rings: [['assinar_m:doc', 'onde']] } },
    { fala: '07_tokens', idx: 4, tela: 'tokens', kicker: 'Parte 1 · Quem organiza', titulo: 'Os <em>tokens</em>', desc: 'O link vai por e-mail; o WhatsApp só avisa.',
      passos: [{ w: 'tokens', ring: 'form', dur: .9 }, { w: 'mail', ring: 'canais', dur: 1.2 }, { w: 'acompanha', troca: 'tokens_andamento', ring: 'tokens_andamento:contadores', dur: .9 },
        { w: 'tela', ring: 'tokens_andamento:tabela' }] },
    { fala: '08_aovivo', idx: 5, tela: 'painel_aberta', kicker: 'Parte 1 · Quem organiza', titulo: 'Ao <em>vivo</em>', desc: 'Comparecimento em tempo real e o telão público, sem nenhum eleitor.',
      passos: [{ w: 'aberta', ring: 'etapas', dur: .9 }, { w: 'comparecimento', foco: ['comparecimento'], pad: 30, smax: 1.3, ring: 'comparecimento', dur: 1 },
        { w: 'telao', troca: 'telao_aberta', foco: 'cheio', dur: .6 }, { w: 'numeros', ring: 'telao_aberta:numeros' }] },
    { fala: '09_apuracao', idx: 6, tela: 'boletim_assinaturas', kicker: 'Parte 1 · Quem organiza', titulo: 'Apuração e <em>boletim</em>', desc: 'Assinado pela comissão, com relatórios e PDF.',
      passos: [{ w: 'assina', ring: 'assinaturas', dur: 1 }, { w: 'boletim', troca: 'boletim', ring: 'boletim:tabela', dur: .9 },
        { w: 'relatorios', troca: 'relatorio', ring: 'relatorio:tabela', dur: .8 }, { w: 'pdf', troca: 'boletim', ring: 'boletim:pdf' }] },
    { fala: '10_eleitor', idx: 7, soCelular: true, kicker: 'Parte 2 · O eleitor', titulo: 'Vote pelo <em>celular</em>', desc: 'O link de votação chega no seu e-mail.',
      celular: { html: EMAIL, rings: [[LINK, 'link']] } },
    { fala: '11_identidade', idx: 8, soCelular: true, kicker: 'Parte 2 · O eleitor', titulo: 'Confirme a <em>identidade</em>', desc: 'Usuário (o CPF) e a senha da rede.',
      celular: { tela: 'm_identidade', trocas: [['m_identidade_ok', 'cpf']], rings: [['m_identidade:cartao', 'confirme'], ['m_identidade_ok:continuar', 'rede']] } },
    { fala: '12_cedula', idx: 9, soCelular: true, kicker: 'Parte 2 · O eleitor', titulo: 'A <em>cédula</em>', desc: 'Votar no candidato ou em branco, vaga por vaga.',
      celular: { tela: 'm_cedula', trocas: [['m_cedula_v1', 'candidato'], ['m_cedula_v2', 'quem']], rings: [['m_cedula:votar1', 'votar'], ['m_cedula_v2:oculto', 'aparece']] } },
    { fala: '13_revisar', idx: 10, soCelular: true, kicker: 'Parte 2 · O eleitor', titulo: 'Revisar e <em>confirmar</em>', desc: 'Depois de confirmado, o voto não muda.',
      celular: { tela: 'm_cedula_ok', trocas: [['m_revisao', 'confirme']], rings: [['m_cedula_ok:confirmar', 'revise'], ['m_revisao:aviso', 'alterado']] } },
    { fala: '14_comprovante', idx: 11, soCelular: true, kicker: 'Parte 2 · O eleitor', titulo: 'O <em>comprovante</em>', desc: 'Mostra que você votou, não em quem.',
      celular: { tela: 'm_comprovante', trocas: [['m_validar', 'codigo']], rings: [['m_comprovante:acoes', 'baixe'], ['m_comprovante:comprovante', 'votou'], ['m_validar:resultado', 'sistema']] } },
  ],
};

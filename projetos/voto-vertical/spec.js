// Voto Eletrônico — como votar no celular (vertical 9:16, motor/apresentacao9x16.js). Telas: as do projeto voto.
const EV = window.EMAIL_VOTO || {};
window.SPEC = {
  cores: { fundo1: '#0B7A4B', fundo2: '#0C5A3A', fundo3: '#0C382B', acento: '#E3C46F', acentoTexto: '#0B7A4B', papel: '#F5F8F6', texto: '#0C382B' },
  logo: { src: '../../marca/voto/marca-texto.svg', w: 1240, h: 300 },
  abertura: { fala: '01_abertura', linhas: [[['Vai votar', 'vai']], [['na eleição', 'eleicao']], [['da Defensoria?', 'defensoria']], [['Pelo <em>celular</em>,', 'celular']], [['em poucos <em>passos</em>.', 'passos']]] },
  fecho: { fala: '07_fecho', linhas: ['Dúvidas? <em>Comissão Eleitoral</em>.', 'Votar ficou <em class="u1">simples</em>.'], gatilhos: ['duvidas', 'votar'], sublinhar: [['u1', 'simples']] },
  cenas: [
    { fala: '02_email', kicker: 'Passo 1', titulo: 'Abra o <em>e-mail</em>', celular: { html: EV.EMAIL, rings: [[EV.LINK, 'link'], [EV.UNICO, 'unico']] } },
    { fala: '03_identidade', kicker: 'Passo 2', titulo: 'Confirme a <em>identidade</em>', celular: { tela: 'm_identidade', trocas: [['m_identidade_ok', 'cpf']], rings: [['m_identidade_ok:continuar', 'rede']] } },
    { fala: '04_cedula', kicker: 'Passo 3', titulo: 'Vote em cada <em>vaga</em>', celular: { tela: 'm_cedula', trocas: [['m_cedula_v1', 'branco'], ['m_cedula_v2', 'quem']], rings: [['m_cedula:votar1', 'votar'], ['m_cedula_v2:oculto', 'aparece']] } },
    { fala: '05_revisar', kicker: 'Passo 4', titulo: 'Revise e <em>confirme</em>', celular: { tela: 'm_cedula_ok', trocas: [['m_revisao', 'confirmar']], rings: [['m_cedula_ok:confirmar', 'revise'], ['m_revisao:aviso', 'alterado']] } },
    { fala: '06_comprovante', kicker: 'Passo 5', titulo: 'O <em>comprovante</em>', celular: { tela: 'm_comprovante', rings: [['m_comprovante:acoes', 'baixe'], ['m_comprovante:comprovante', 'votou']] } },
  ],
};

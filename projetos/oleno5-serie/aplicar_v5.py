"""Aplica o v5 num film.html copiado do v4 (18/12/2026).
uso: python aplicar_v5.py <pasta do episódio> <arquivo .js com as cenas novas>
O .js de cenas tem seções marcadas:
  //@APAGAR id id ...          ids (já no nome novo) cujas cenas do v4 saem (são refeitas nas cenas novas)
  //@SUBST antigo|novo         troca de texto no arquivo todo
  //@TIRA texto                tira a linha (fora de bloco) que começa com texto
  //@TROCA id|antigo|novo      troca de texto dentro do bloco da cena id (palavras, rótulos)
  //@KR ...                    (só ep1/ep2) nova lista de chaves da régua, uma linha começando com 'const KR='
  o resto: código das cenas novas, inserido antes da régua (ep1/ep2) ou antes do montarRegua/iniciar (ep3+).
Lê rename_v5.json para renomear as cenas reaproveitadas do próprio episódio. Guarda o original em film_v4.html."""
import json, re, shutil, sys
from pathlib import Path

D = Path(sys.argv[1]); src = Path(sys.argv[2]).read_text(encoding='utf-8')
fh = D / 'film.html'
if not (D / 'film_v4.html').exists(): shutil.copy(fh, D / 'film_v4.html')
s = (D / 'film_v4.html').read_text(encoding='utf-8')
ep = D.name.replace('oleno5-', '')
ren = json.loads((D / 'rename_v5.json').read_text(encoding='utf-8'))
mp = {v.split(':', 1)[1]: k for k, v in ren.items() if v.startswith(ep + ':')}
# renomeia com marcador para não encadear trocas
for i, (old, new) in enumerate(mp.items()): s = s.replace(f"'{old}'", f"'@@{i}@@'")
for i, (old, new) in enumerate(mp.items()): s = s.replace(f"'@@{i}@@'", f"'{new}'")

def bloco(s, fid):
    a = s.find(f"(()=>{{const f='{fid}'")
    if a < 0: raise SystemExit('cena não achada: ' + fid)
    b = s.find('})();', a) + 5
    return a, b

apagar, trocas, kr, novo, regua, emR, tiras, substs = [], [], None, [], [], False, [], []
for l in src.splitlines():
    if l.startswith('//@REGUA'): emR = True; continue
    if emR: regua.append(l); continue
    if l.startswith('//@APAGAR'): apagar += l.split()[1:]
    elif l.startswith('//@SUBST'): substs.append(l[len('//@SUBST'):].strip().split('|'))
    elif l.startswith('//@TIRA'): tiras.append(l[len('//@TIRA'):].strip())
    elif l.startswith('//@TROCA'): trocas.append(l[len('//@TROCA'):].strip().split('|'))
    elif l.startswith('const KR=') and '//@KR' in src: kr = l
    elif l.startswith('//@KR'): pass
    else: novo.append(l)
for fid, a_, b_ in trocas:
    a, b = bloco(s, fid); blk = s[a:b]
    if a_ not in blk: raise SystemExit(f'troca não achada em {fid}: {a_}')
    s = s[:a] + blk.replace(a_, b_) + s[b:]
for fid in apagar:
    a, b = bloco(s, fid); s = s[:a] + f'// ({fid}: cena do v4 refeita no v5)' + s[b:]
for a_, b_ in substs:  # troca de texto no arquivo todo (fora de bloco)
    if a_ not in s: raise SystemExit('subst não achado: ' + a_)
    s = s.replace(a_, b_)
for pre_ in tiras:  # tira a linha (fora de bloco) que começa com esse texto
    i = s.find('\n' + pre_)
    if i < 0: raise SystemExit('linha não achada: ' + pre_)
    j = s.find('\n', i + 1); s = s[:i] + s[j:]
# css e js do v5
s = s.replace('</head>', '<link rel="stylesheet" href="../oleno5-serie/v5.css">\n</head>', 1)
s = s.replace('<script src="../../motor/seek.js"></script>', '<script src="../../motor/seek.js"></script>\n<script src="../oleno5-serie/v5.js"></script>', 1)
# pré-carrega todas as fotos do episódio (o window.ready espera as <img> decodificarem)
pre = ''.join(f'<img src="fotos/{p.name}">' for p in sorted((D / 'fotos').glob('*.jpg')))
s = s.replace('<div id="stage"></div>', '<div id="stage"></div>\n<div style="position:absolute;width:1px;height:1px;overflow:hidden;opacity:0">' + pre + '</div>', 1)
code = '\n// ======================= v5: cenas novas =======================\n' + '\n'.join(novo) + '\n'
for mark in ['// ======================= régua do tempo', 'const regua=montarRegua(', 'iniciar(null);']:
    if mark in s: s = s.replace(mark, code + mark, 1); break
else: raise SystemExit('sem ponto de inserção')
if regua:
    a = s.find('const regua=montarRegua('); b = s.find('iniciar(regua);')
    if a < 0 or b < 0: raise SystemExit('montarRegua não achado')
    s = s[:a] + '\n'.join(regua) + '\n' + s[b:]
if kr:
    s2 = re.sub(r"const KR=\[.*?\]\];", lambda m: kr, s, count=1, flags=re.S)
    if s2 == s: raise SystemExit('KR não trocado')
    s = s2
fh.write_text(s, encoding='utf-8'); print('ok', D.name, len(mp), 'renomeadas,', len(apagar), 'apagadas,', len(trocas), 'trocas')

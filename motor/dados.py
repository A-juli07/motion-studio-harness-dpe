"""Junta as caixas das telas capturadas, os tempos das cenas/falas e os tempos das palavras em <projeto>/dados.js,
que o film.html carrega (window.BOX, window.TEMPO, window.PAL).
uso: python3 motor/dados.py projetos/<nome>"""
import glob
import json
import sys
from pathlib import Path

P = Path(sys.argv[1]).resolve()
box = {Path(d).parent.name: json.load(open(d)) for d in sorted(glob.glob(str(P / 'assets*/*/boxes.json')))}
pal = (P / 'palavras.json').read_text() if (P / 'palavras.json').exists() else '{}'
(P / 'dados.js').write_text('window.BOX=' + json.dumps(box) + ';window.TEMPO=' + (P / 'tempo.json').read_text() + ';window.PAL=' + pal + ';')
print('dados.js:', len(box), 'telas')

# Confere, sem ouvir, as falas regravadas: transcreve cada wav (faster-whisper), compara com o texto do falas.txt,
# compara a duração com a gravação anterior (audio/linhas_samuel) e aponta as que merecem ser ouvidas.
#   uv run --python 3.12 --with faster-whisper --with numpy python -I confere_voz.py projetos/oleno4-ep0-abertura [...]
import sys, os, re, wave, subprocess, unicodedata, difflib
import numpy as np
from faster_whisper import WhisperModel

NUM = {'zero': '0', 'um': '1', 'uma': '1', 'dois': '2', 'duas': '2', 'tres': '3', 'quatro': '4', 'cinco': '5', 'seis': '6', 'sete': '7',
       'oito': '8', 'nove': '9', 'dez': '10', 'onze': '11', 'doze': '12', 'treze': '13', 'quatorze': '14', 'catorze': '14', 'quinze': '15',
       'dezesseis': '16', 'dezessete': '17', 'dezoito': '18', 'dezenove': '19'}

def norm(t):
    t = unicodedata.normalize('NFD', t.lower()); t = ''.join(c for c in t if unicodedata.category(c) != 'Mn')
    return [NUM.get(w, w) for w in re.findall(r'[a-z0-9]+', t)]

def dur(p):
    w = wave.open(p); d = w.getnframes() / w.getframerate(); w.close(); return d

m = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4)
ruins = 0
for proj in sys.argv[1:]:
    falas = [l.split('|', 1) for l in open(os.path.join(proj, 'falas.txt'), encoding='utf-8').read().split('\n') if l.strip() and not l.startswith('#')]
    for k, txt in falas:
        k = k.strip(); f = os.path.join(proj, 'audio', 'linhas', k + '.wav'); ant = os.path.join(proj, 'audio', 'linhas_samuel', k + '.wav')
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
        segs, _ = m.transcribe(np.frombuffer(raw, dtype=np.float32), language='pt', beam_size=5)
        ouvi = ' '.join(s.text.strip() for s in segs)
        r = difflib.SequenceMatcher(None, norm(txt), norm(ouvi)).ratio()
        d = dur(f); rd = d / dur(ant) if os.path.exists(ant) else 1
        marca = '' if (r >= .8 and .7 <= rd <= 1.4) else '  <<< OUVIR'
        ruins += bool(marca)
        print(f"{os.path.basename(proj)[7:]:16s} {k:24s} texto {r:.2f}  dur {d:5.1f}s ({rd:.2f}x){marca}")
        if marca or r < .9: print('      texto:', txt.strip()); print('      ouvi :', ouvi)
print('falas a ouvir:', ruins)

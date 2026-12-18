"""Mede quando cada palavra é dita em cada fala (um wav por frase em <projeto>/audio/linhas/).
uso: uv run --python 3.12 --with faster-whisper motor/palavras.py projetos/<nome>
Saída: <projeto>/palavras.json = {fala: [{w, a, b}]} com tempos relativos ao início do arquivo da fala.
Nunca estime tempo de palavra à mão: rode isto sempre que uma fala for regravada."""
import glob
import json
import os
import subprocess
import sys
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

P = Path(sys.argv[1]).resolve()
m = WhisperModel(os.environ.get('WHISPER', 'small'), device='cpu', compute_type='int8')
out = {}
for f in sorted(glob.glob(str(P / 'audio' / 'linhas' / '*.wav'))):
    pcm = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
    segs, _ = m.transcribe(np.frombuffer(pcm, dtype=np.float32), language='pt', word_timestamps=True, beam_size=5)
    k = os.path.basename(f)[:-4]
    out[k] = [{'w': w.word.strip(), 'a': round(w.start, 2), 'b': round(w.end, 2)} for s in segs for w in s.words]
    print(k, ' '.join(f"{w['w']}@{w['a']}" for w in out[k]))
json.dump(out, open(P / 'palavras.json', 'w'), ensure_ascii=False, indent=0)

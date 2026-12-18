# transcreve wavs com faster-whisper para conferir, sem ouvir, o que a voz gravada disse
import sys, subprocess
import numpy as np
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=2)
for f in sys.argv[1:]:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    segs, _ = m.transcribe(np.frombuffer(raw, dtype=np.float32), language="pt", beam_size=5)
    print("##", f.replace("\\", "/").split("/projetos/")[-1])
    print(" ".join(s.text.strip() for s in segs))

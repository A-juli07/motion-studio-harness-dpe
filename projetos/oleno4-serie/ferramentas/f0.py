# mediana da frequência fundamental (Hz) de cada wav: voz masculina ~90-140, feminina ~170-260
import sys, wave, numpy as np
def f0(p):
    w = wave.open(p); sr = w.getframerate(); n = w.getnframes(); ch = w.getnchannels(); sw = w.getsampwidth()
    raw = w.readframes(n); w.close()
    if sw == 2: x = np.frombuffer(raw, '<i2').astype(np.float32) / 32768
    elif sw == 3:
        b = np.frombuffer(raw, np.uint8).reshape(-1, 3); x = (b[:, 0].astype(np.int32) | (b[:, 1].astype(np.int32) << 8) | (b[:, 2].astype(np.int8).astype(np.int32) << 16)) / 8388608.0
    else: x = np.frombuffer(raw, '<i4').astype(np.float32) / 2147483648
    if ch > 1: x = x.reshape(-1, ch).mean(1)
    step = sr // 16000 if sr >= 32000 else 1; x = x[::step]; sr //= step
    N = int(.04 * sr); H = int(.02 * sr); lo, hi = int(sr / 400), int(sr / 65); out = []
    for i in range(0, len(x) - N, H):
        f = x[i:i + N] - x[i:i + N].mean()
        if np.sqrt((f ** 2).mean()) < .02: continue
        ac = np.correlate(f, f, 'full')[N - 1:]
        if ac[0] <= 0: continue
        k = lo + int(np.argmax(ac[lo:hi]))
        if ac[k] / ac[0] > .45: out.append(sr / k)
    return float(np.median(out)) if out else 0.0
for p in sys.argv[1:]:
    print(f"{f0(p):6.0f} Hz  {p}")

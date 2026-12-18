import sys
from pathlib import Path
from PIL import Image
try:
    import pillow_heif; pillow_heif.register_heif_opener()
except Exception: pass
raiz = Path(sys.argv[1])
for pasta in sorted(p for p in raiz.iterdir() if p.is_dir() and any(p.name.startswith(x) for x in sys.argv[2:])):
    for f in sorted(pasta.iterdir()):
        if f.suffix.lower() not in ('.jpg', '.jpeg', '.heic'): continue
        try:
            ex = Image.open(f).getexif(); d = ex.get_ifd(0x8769).get(36867) or ex.get(306)
        except Exception as e: d = 'erro ' + str(e)
        print(pasta.name.split(' ')[0].ljust(6), str(d).ljust(20), f.name)

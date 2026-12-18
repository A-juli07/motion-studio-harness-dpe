"""Folhas de contato das pastas de fotos (com rótulo), para escolher as fotos do episódio.
uso: python -I folhas_fotos.py <raiz_fotos> <saida> <prefixo> [<prefixo> ...]"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps
try:
    import pillow_heif
    pillow_heif.register_heif_opener()
except Exception as e:  # sem HEIC
    print('sem pillow_heif:', e)

raiz, saida, prefixos = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3:]
saida.mkdir(parents=True, exist_ok=True)
W, H, COLS = 640, 427, 3
try:
    fonte = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 26)
except Exception:
    fonte = ImageFont.load_default()
for pasta in sorted(p for p in raiz.iterdir() if p.is_dir() and any(p.name.startswith(x) for x in prefixos)):
    arqs = sorted(f for f in pasta.iterdir() if f.is_file() and f.suffix.lower() in ('.jpg', '.jpeg', '.png', '.heic'))
    if not arqs:
        continue
    linhas = (len(arqs) + COLS - 1) // COLS
    folha = Image.new('RGB', (W * COLS, H * linhas), 'black')
    d = ImageDraw.Draw(folha)
    for i, f in enumerate(arqs):
        try:
            im = ImageOps.exif_transpose(Image.open(f)).convert('RGB')
            tam = im.size
            im.thumbnail((W, H))
            x, y = (i % COLS) * W, (i // COLS) * H
            folha.paste(im, (x + (W - im.width) // 2, y + (H - im.height) // 2))
            rot = f'{i + 1}  {tam[0]}x{tam[1]}'
            d.rectangle([x, y, x + 12 + d.textlength(rot, font=fonte), y + 36], fill=(0, 0, 0))
            d.text((x + 6, y + 2), rot, fill=(255, 220, 80), font=fonte)
            print(pasta.name.split(' ')[0], i + 1, f.name, tam)
        except Exception as e:
            print('FALHOU', f.name, e)
    folha.save(saida / (pasta.name.split(' ')[0] + '.jpg'), quality=82)

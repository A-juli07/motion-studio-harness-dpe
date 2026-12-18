import sys
import fitz
from PIL import Image

pdf, saida = sys.argv[1], sys.argv[2]
doc = fitz.open(pdf)
imgs = []
for pg in doc:
    px = pg.get_pixmap(dpi=70)
    imgs.append(Image.frombytes("RGB", (px.width, px.height), px.samples))
cols = 4
for i in range(0, len(imgs), cols * 2):
    lote = imgs[i:i + cols * 2]
    w, h = lote[0].size
    lin = (len(lote) + cols - 1) // cols
    folha = Image.new("RGB", (cols * w + (cols + 1) * 8, lin * h + (lin + 1) * 8), (90, 90, 90))
    for j, im in enumerate(lote):
        folha.paste(im, (8 + (j % cols) * (w + 8), 8 + (j // cols) * (h + 8)))
    nome = f"{saida}_{i // (cols * 2) + 1}.jpg"
    folha.save(nome, quality=85)
    print(nome, folha.size)
print("paginas", len(imgs))

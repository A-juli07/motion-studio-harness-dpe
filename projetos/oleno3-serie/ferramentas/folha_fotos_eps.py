import sys
from pathlib import Path
from PIL import Image, ImageDraw

raiz, saida = Path(sys.argv[1]), sys.argv[2]
itens = [
    ("oleno-ep0-abertura", ["termo", "mesa", "entrevista"]),
    ("oleno-ep1-2023", ["equipe", "condege_entrevista", "liberdade_equipe", "premio_vencedores"]),
    ("oleno-ep2-2024", ["ale_homenagem", "receita_reuniao", "mutirao_atendimento", "camara_inauguracao", "sede_projeto", "escola_entrega"]),
    ("oleno-ep3-2025", ["canta_predio", "mutirao_2025"]),
    ("oleno-ep4-2026", ["oleno_2026_fala", "app_lancamento", "selo_tce"]),
    ("oleno-ep6-comparativo", ["oleno_2026_mesa"]),
]
W, H, cols = 560, 400, 5
cel = []
for ep, nomes in itens:
    for n in nomes:
        p = raiz / ep / "fotos" / f"{n}.jpg"
        im = Image.open(p).convert("RGB")
        im.thumbnail((W, H - 30))
        c = Image.new("RGB", (W, H), (30, 30, 30))
        c.paste(im, ((W - im.width) // 2, 0))
        ImageDraw.Draw(c).text((6, H - 24), f"{ep[6:9]} / {n}", fill=(255, 255, 255))
        cel.append(c)
lin = (len(cel) + cols - 1) // cols
folha = Image.new("RGB", (cols * W, lin * H), (0, 0, 0))
for i, c in enumerate(cel):
    folha.paste(c, ((i % cols) * W, (i // cols) * H))
folha.save(saida, quality=85)
print(saida, folha.size, len(cel))

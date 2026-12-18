"""Copia as fotos escolhidas para <projeto>/fotos, girando pelo EXIF e reduzindo (lado maior = 2400 px).
uso: python -I preparar_fotos.py <raiz_fotos> <destino>"""
import sys
from pathlib import Path
from PIL import Image, ImageOps
import pillow_heif; pillow_heif.register_heif_opener()
raiz, dest = Path(sys.argv[1]), Path(sys.argv[2]); dest.mkdir(parents=True, exist_ok=True)
ESC = {
 'itin_van': ('02.4', '02 - IMG_4084'), 'itin_atende': ('02.4', '03 - IMG_4237'),
 'carreta': ('02.1', '01 - DPE10772'),
 'existir_fila': ('02.2', '01 - VAL_0055'), 'existir_doc': ('02.2', '02 - VAL_0140'), 'existir_dentro': ('02.2', '03 - VAL_0272'),
 'prev_tenda': ('02.3', 'IMG_4359'), 'prev_dentro': ('02.3', 'IMG_5104'), 'prev_dupla': ('02.3', 'IMG_5112'),
 'casados_publico': ('07.1a', '05 - 0V3A9893'), 'casados_noivos': ('07.1a', '04 - DSC_9109'), 'casados_amor': ('07.1a', '03 - MEG09073'),
 'casados_palco': ('07.1a', 'N1 - Natanael - DPE_1108'),
 'fronteiras_ginasio': ('07.1d', '01 - 292A0600'), 'fronteiras_aliancas': ('07.1d', '02 - DSC09595'), 'fronteiras_2025': ('07.1d', '05 - 2M1A0594'),
 'amar_casal': ('07.1c', '04 - DPE17815'), 'amar_bandeira': ('07.1c', '02 - DPE18488'),
 'prisional_mesa': ('07.1b', '01 - DPE16008'), 'prisional_fala': ('07.1b', '02 - DPE16284'),
 'escola_kits': ('07.3', '04 - 0V3A8080'), 'escola_entrega': ('07.3', '01 - 292A1486'),
}
for nome, (pref, ini) in ESC.items():
    pasta = next(p for p in raiz.iterdir() if p.is_dir() and p.name.startswith(pref + ' '))
    f = next(x for x in pasta.iterdir() if x.name.startswith(ini))
    im = ImageOps.exif_transpose(Image.open(f)).convert('RGB'); im.thumbnail((2400, 2400), Image.LANCZOS)
    im.save(dest / (nome + '.jpg'), quality=88, optimize=True)
    print(nome.ljust(20), im.size, f.name)

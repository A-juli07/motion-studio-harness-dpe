"""v4: copia as fotos escolhidas da pasta do Drive da Jainny (17/12) para os episódios, girando pelo EXIF
e reduzindo (lado maior 2400 px). uso: python -I preparar_fotos_v4.py <pasta_drive> <pasta_projetos>"""
import sys
from pathlib import Path
from PIL import Image, ImageOps
raiz, proj = Path(sys.argv[1]), Path(sys.argv[2])
ESC = {  # destino: origem (relativa à pasta do Drive)
 'oleno4-ep2-2024/fotos/camara_fachada.jpg': '10 FACHADA CAMARA DE CONCILIAÇAO/camara (1).jpeg',
 'oleno4-ep2-2024/fotos/receita_entrega.jpg': '05 RECEITA/2M1A9577.JPG',
 'oleno4-ep2-2024/fotos/receita_calcados.jpg': '05 RECEITA/_7800270.JPG',
 'oleno4-ep2-2024/fotos/mutirao_equipe.jpg': '6 INCLUSÃO/0V3A0469.JPG',
 'oleno4-ep2-2024/fotos/rumo_grupo.jpg': '01RUMO/2M1A8889.JPG',
 'oleno4-ep2-2024/fotos/rumo_jovens.jpg': '01RUMO/2M1A8943.JPG',
 'oleno4-ep2-2024/fotos/rumo_roda.jpg': '01RUMO/2M1A8992.JPG',
 'oleno4-ep3-2025/fotos/mutirao_2025_atende.jpg': '6 INCLUSÃO/DPM00330.JPG',
 'oleno4-ep6-comparativo/fotos/condege_roraima.jpg': '13 REUNIÃO CONDEGE RORAIMA/DPE_7903.JPG',
 'oleno4-ep6-comparativo/fotos/condege_posse.jpg': '14 POSSE CONDEGE/POSSE CONDEGE ..png',
 'oleno4-ep6-comparativo/fotos/posse_a.jpg': '09 POSSE NOVOS DEFENSORES/5 NOVOS/Cópia de 0V3A9759.JPG',
 'oleno4-ep6-comparativo/fotos/posse_b.jpg': '09 POSSE NOVOS DEFENSORES/5 NOVOS/2M1A7214.JPG',
 'oleno4-ep6-comparativo/fotos/posse_c.jpg': '09 POSSE NOVOS DEFENSORES/5 NOVOS/Cópia de 2M1A5121.JPG',
}
for dest, orig in ESC.items():
    im = ImageOps.exif_transpose(Image.open(raiz / orig)).convert('RGB')
    im.thumbnail((2400, 2400), Image.LANCZOS)
    (proj / dest).parent.mkdir(parents=True, exist_ok=True)
    im.save(proj / dest, quality=90)
    print(dest, im.size)

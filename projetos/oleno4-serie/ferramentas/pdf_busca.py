import sys
import fitz

pdf, termos = sys.argv[1], sys.argv[2:]
doc = fitz.open(pdf)
for n, pg in enumerate(doc, 1):
    linhas = pg.get_text().splitlines()
    for i, l in enumerate(linhas):
        if any(t in l for t in termos):
            print(f"p{n}:", " | ".join(x.strip() for x in linhas[max(0, i - 6):i + 7]))
            print("--")

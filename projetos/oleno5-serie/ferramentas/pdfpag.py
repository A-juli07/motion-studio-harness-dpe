import sys, fitz
pdf, saida, *pags = sys.argv[1:]
d = fitz.open(pdf)
for p in pags:
    d[int(p) - 1].get_pixmap(dpi=80).save(f"{saida}_{p}.png")
print(len(d), "paginas")

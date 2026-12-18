import sys, fitz
doc = fitz.open(sys.argv[1]); doc[0].get_pixmap(dpi=80).save(sys.argv[2]); print(len(doc))

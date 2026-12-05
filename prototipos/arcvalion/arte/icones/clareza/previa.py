# Folha de prévia: cada ícone grande e a 24 px em fundo claro e escuro.  Uso: python3 previa.py saida.jpg id ...
import os, sys
from PIL import Image, ImageDraw
AQ = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(AQ, '..', '..', '..', 'roguelite', 'kit_web', 'icones', 'clareza')
saida, ids = sys.argv[1], sys.argv[2:]
W = 170; c = Image.new('RGB', (W * len(ids), 230), '#f2ede2'); dr = ImageDraw.Draw(c)
dr.rectangle([0, 170, c.width, 230], fill='#1b1b22')
for k, i in enumerate(ids):
    im = Image.open(os.path.join(D, f'ic_{i}.png')); g = im.resize((150, 150), Image.LANCZOS); c.paste(g, (k * W + 10, 8), g)
    t = im.resize((24, 24), Image.LANCZOS); c.paste(t, (k * W + 40, 186), t); c.paste(t, (k * W + 110, 140), t)
    dr.text((k * W + 70, 190), i[:14], fill='#ddd')
c.save(saida, quality=88)

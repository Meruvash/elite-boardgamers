# Encaixes de melhoria (modelo do Unstoppable): um superior e um inferior, na mesma altura em todas as cartas.
# Frente do mercador: entalhe na borda direita. Verso (Vulto): na borda esquerda, porque a carta foi virada.
import numpy as np
from PIL import Image, ImageDraw

W, H = 1360, 2048
D = 175                                  # profundidade do entalhe (cerca de 8 mm na carta de 63 mm)
SLOTS = {'sup': (520, 760), 'inf': (1240, 1480)}
DOURADO = (201, 160, 72, 255)
# dobradiças desenhadas em cada moldura (y inicial, y final), apagadas clonando a borda de cima
DOBRAS = {'espada_b': [(585, 690), (1310, 1425)], 'palavra_b': [(578, 662), (1282, 1368)],
          'mercador_b': [(540, 652), (1186, 1298)], 'vulto_b': [(452, 532), (1382, 1462)]}


def poligono(lado, y0, y1):
    x, s, c = (W, -1, 42) if lado == 'dir' else (0, 1, 42)
    return [(x, y0), (x + s * (D - c), y0), (x + s * D, y0 + c), (x + s * D, y1 - c), (x + s * (D - c), y1), (x, y1)]


def apagar_dobradicas(a, faixas, de_baixo=(), x0=1240):
    a = a.copy()
    for i, (y0, y1) in enumerate(faixas):
        h = y1 - y0
        k = (h + 20) if i in de_baixo else -(h + 20)
        a[y0:y1, x0:W] = a[y0 + k:y1 + k, x0:W]
    return a


def recortar(img, lado, raio=72):
    """Fura os dois entalhes (transparentes) e desenha o filete dourado."""
    img = img.convert('RGBA')
    m = Image.new('L', img.size, 0)
    d = ImageDraw.Draw(m)
    d.rounded_rectangle((0, 0, img.width - 1, img.height - 1), raio, fill=255)   # cantos arredondados transparentes
    for y0, y1 in SLOTS.values():
        d.polygon(poligono(lado, y0, y1), fill=0)
    alfa = np.minimum(np.array(img.split()[3]), np.array(m))
    img.putalpha(Image.fromarray(alfa))
    o = Image.new('RGBA', img.size, (0, 0, 0, 0))
    od = ImageDraw.Draw(o)
    for y0, y1 in SLOTS.values():
        p = poligono(lado, y0, y1)
        od.line(p[1:-1], fill=(60, 40, 20, 255), width=16, joint='curve')
        od.line(p[1:-1], fill=DOURADO, width=9, joint='curve')
    return Image.alpha_composite(img, o)


def moldura_nova(nome):
    a = np.array(Image.open(nome + '.png').convert('RGB'))
    a = apagar_dobradicas(a, DOBRAS[nome], (1,) if nome == "mercador_b" else (), 1262 if nome == "mercador_b" else 1240)
    return Image.fromarray(a)


if __name__ == '__main__':
    for nome in DOBRAS:
        lado = 'esq' if nome.startswith('vulto') else 'dir'
        im = moldura_nova(nome)
        im.save(nome.replace('_b', '_c') + '.png')                     # sem dobradiças, ainda inteira (para compor a arte)
        recortar(im, lado).save(nome.replace('_b', '_c') + '_furada.png')
    print('ok')

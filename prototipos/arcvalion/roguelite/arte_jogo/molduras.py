# Molduras do jogo de navegador, tiradas das peças do jogo físico (nada gerado aqui):
#  - carta de ação: arte/cartas/visual_codex/moldura_espada.png (janela magenta = ilustração, verde = abas de melhoria)
#  - carta de Vulto: arte/cartas/vigia_dos_mil_olhos.jpg (a moldura do Vigia, com a arte furada e os textos apagados)
# Uso (da pasta roguelite): python3 -I arte_jogo/molduras.py
import colorsys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

BASE = '../arte/cartas/'
OUT = 'web/img/'


def preencher(img, caixa, modo, limiar=40, raio=10, dil=5):
    """Apaga texto numa caixa: 'escuro' (texto escuro em fundo claro) ou 'claro' (texto claro em fundo escuro)."""
    x0, y0, x1, y1 = caixa
    reg = img.crop(caixa).convert('RGB')
    a = np.asarray(reg).astype(float)
    lum = a.mean(2)
    fundo = np.median(lum)
    m = (lum < fundo - limiar) if modo == 'escuro' else (lum > fundo + limiar)
    mk = Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.MaxFilter(dil))
    m = np.asarray(mk) > 0
    k = (~m).astype(float)
    num = np.stack([np.asarray(Image.fromarray((a[..., c] * k).astype('uint8')).filter(ImageFilter.GaussianBlur(raio))).astype(float) for c in range(3)], 2)
    den = np.asarray(Image.fromarray((k * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(raio))).astype(float)[..., None] / 255
    cheio = num / np.maximum(den, 1e-3)
    # devolve um pouco do grão do papel
    ruido = (np.random.default_rng(7).normal(0, 4, a.shape[:2]))[..., None]
    novo = np.where(m[..., None], np.clip(cheio + ruido, 0, 255), a)
    img.paste(Image.fromarray(novo.astype('uint8')), (x0, y0))


def recolorir(a, matiz, sat=None):
    """Troca o vermelho da moldura por outra cor (hue em graus)."""
    f = a[..., :3].astype(float) / 255
    r, g, b = f[..., 0], f[..., 1], f[..., 2]
    mx, mn = f[..., :3].max(2), f[..., :3].min(2)
    s = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    verm = (r == mx) & (s > .38) & (g < r * .62) & (b < r * .62)
    out = a.copy()
    ys, xs = np.where(verm)
    for y, x in zip(ys, xs):
        h, l, ss = colorsys.rgb_to_hls(*f[y, x, :3])
        nr, ng, nb = colorsys.hls_to_rgb(matiz / 360, l * (1.15 if matiz in (205, 275) else 1), sat if sat is not None else ss)
        out[y, x, :3] = [int(nr * 255), int(ng * 255), int(nb * 255)]
    return out


def acao():
    im = Image.open(BASE + 'visual_codex/moldura_espada.png').convert('RGBA')
    a = np.asarray(im).copy()
    r, g, b = a[..., 0].astype(int), a[..., 1].astype(int), a[..., 2].astype(int)
    mag = (r > 170) & (g < 120) & (b > 170) & (r - g > 90)
    a[mag, 3] = 0                                            # janela da ilustração vira buraco
    ver = (g > 150) & (r < 140) & (b < 140) & (g - r > 60)
    # aba de melhoria vazia: encaixe escuro e fundo
    ys, xs = np.where(ver)
    for y, x in zip(ys, xs):
        t = (x - 898) / 121
        v = int(26 + 18 * t)
        a[y, x, :3] = [v, int(v * .8), int(v * .7)]
    base = a
    tipos = {'golpe': None, 'guarda': 205, 'palavra': 160, 'tecnica': 275}
    for nome, matiz in tipos.items():
        m = base if matiz is None else recolorir(base, matiz)
        Image.fromarray(m).resize((600, 900), Image.LANCZOS).save(OUT + f'moldura_{nome}.webp', quality=88, method=6)
    print('molduras de ação ok')


def vulto():
    im = Image.open(BASE + 'vigia_dos_mil_olhos.jpg').convert('RGB')
    # textos e números apagados (o jogo escreve por cima)
    for caixa, modo in [((330, 108, 1005, 196), 'escuro'), ((1092, 112, 1240, 184), 'claro'), ((118, 136, 208, 244), 'claro'),
                        ((132, 962, 218, 1052), 'claro'), ((1132, 958, 1220, 1062), 'escuro'),
                        ((96, 1128, 1264, 1188), 'claro'), ((106, 1212, 1272, 1612), 'escuro'),
                        ((84, 1660, 652, 1702), 'claro'), ((698, 1660, 1282, 1702), 'claro'),
                        ((84, 1716, 652, 1852), 'escuro'), ((698, 1716, 1282, 1852), 'escuro'), ((88, 1900, 1272, 1950), 'claro')]:
        preencher(im, caixa, modo, limiar=34 if modo == 'escuro' else 40)
    a = np.asarray(im.convert('RGBA')).copy()
    H, W = a.shape[:2]
    # buraco da arte: retângulo interno, menos o pentágono, o escudo e o medalhão
    buraco = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(buraco)
    d.rectangle((80, 214, 1273, 1081), fill=255)
    d.polygon([(40, 150), (262, 150), (236, 279), (60, 279)], fill=0)          # pentágono do nível
    # escudo: os pixels do escudo são quase cinza; enche a partir do centro
    f = a[..., :3].astype(int)
    croma = f.max(2) - f.min(2)
    escudo = np.zeros((H, W), bool)
    pilha = [(168, 1000)]
    x0, y0, x1, y1 = 66, 892, 272, 1138
    while pilha:
        x, y = pilha.pop()
        if x < x0 or x > x1 or y < y0 or y > y1 or escudo[y, x]:
            continue
        if croma[y, x] > 52 and f[y, x].mean() > 70:
            continue
        escudo[y, x] = True
        pilha += [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]
    forma = Image.new('L', (W, H), 0)
    ImageDraw.Draw(forma).polygon([(76, 942), (168, 904), (262, 944), (264, 1042), (168, 1136), (72, 1042)], fill=255)
    escudo &= np.asarray(forma) > 0                                            # só o formato do escudo
    esc = Image.fromarray((escudo * 255).astype('uint8')).filter(ImageFilter.MaxFilter(5))
    d.bitmap((0, 0), esc, fill=0)
    d.ellipse((1177 - 108, 1012 - 108, 1177 + 108, 1012 + 108), fill=0)          # medalhão do Ataque
    d.polygon([(1040, 1082), (1080, 1030), (1110, 1082)], fill=0)               # volutas do medalhão
    d.polygon([(262, 1082), (262, 1020), (300, 1082)], fill=0)                  # voluta do escudo
    bm = np.asarray(buraco.filter(ImageFilter.GaussianBlur(1.2)))
    a[..., 3] = np.minimum(a[..., 3], 255 - bm)
    Image.fromarray(a).resize((600, 904), Image.LANCZOS).save(OUT + 'moldura_vulto.webp', quality=88, method=6)
    print('moldura de Vulto ok')


if __name__ == '__main__':
    acao()
    vulto()

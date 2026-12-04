# Melhorias passivas da Descida (roguelite/mesa/MELHORIAS.md, 04/12/2026): 18 ilustrações (arte/ilustracoes/melhorias_descida/,
# gerar.sh) e 4 molduras (bronze, prata, ouro e rara; geradas com fundo magenta, ou feitas em código se faltar) com miolo transparente.
# Saída em roguelite/kit_web/melhorias_descida/:
#   arte/<id>.webp (512, só a ilustração), moldura_<nivel>.webp (512, miolo transparente),
#   <id>_<nivel>.webp (512, já composta: as 12 com níveis × 3, as 6 raras × 1) e corvo.webp (256).
import os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
AQ = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQ)
ART = os.path.join(RAIZ, 'arte', 'ilustracoes', 'melhorias_descida'); SAIDA = os.path.join(RAIZ, 'roguelite', 'kit_web', 'melhorias_descida')
NIVEIS = ['coracao', 'escudo', 'lamina', 'lingua', 'folego', 'mao', 'sangue', 'couro', 'bolsa', 'curandeiro', 'elo', 'latao']
RARAS = ['coroa', 'eco', 'degrau', 'corrente', 'espelho', 'sorte']
# cor escura, cor média, cor clara de cada metal; joias = quantos pontos no topo
METAL = {'bronze': ((70, 38, 18), (166, 98, 52), (236, 178, 120), 1), 'prata': ((60, 66, 76), (160, 168, 180), (240, 244, 250), 2),
         'ouro': ((92, 62, 10), (212, 164, 50), (255, 232, 150), 3), 'rara': ((44, 16, 70), (140, 70, 200), (226, 180, 255), 0)}
sys.path.insert(0, AQ)
from render_playmat import chave
N = 512; S = 4  # desenha em 4× e reduz (borda lisa)


def moldura(nivel):
    a = os.path.join(ART, f'moldura_{nivel}.png')   # moldura ornamentada gerada (fundo magenta); sem ela, a de código
    if os.path.exists(a):
        im = chave(Image.open(a), 'magenta'); return im.crop(im.getbbox()).resize((N, N), Image.LANCZOS)
    esc, med, clr, joias = METAL[nivel]; n = N * S
    im = Image.new('RGBA', (n, n), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    if nivel == 'rara':   # brilho roxo por fora
        g = Image.new('RGBA', (n, n), (0, 0, 0, 0)); ImageDraw.Draw(g).rounded_rectangle((40, 40, n - 40, n - 40), 150, outline=(190, 120, 255, 200), width=70)
        im.alpha_composite(g.filter(ImageFilter.GaussianBlur(40)))
    e = 40 * S // 4 + 24; L = 30 * S   # margem e espessura
    d.rounded_rectangle((e, e, n - e, n - e), 120, fill=esc + (255,))
    # degradê metálico em faixas concêntricas (claro em cima à esquerda)
    for k in range(L):
        t = k / L; c = tuple(int(med[i] + (clr[i] - med[i]) * (1 - abs(2 * t - .55)) ** 2) for i in range(3))
        d.rounded_rectangle((e + k, e + k, n - e - k, n - e - k), max(10, 120 - k), outline=c + (255,), width=2)
    d.rounded_rectangle((e + L, e + L, n - e - L, n - e - L), 90, outline=esc + (255,), width=10 * S // 4 + 6)
    d.rounded_rectangle((e + L + 14, e + L + 14, n - e - L - 14, n - e - L - 14), 80, fill=(0, 0, 0, 0))
    # furo transparente no miolo
    m = Image.new('L', (n, n), 255); ImageDraw.Draw(m).rounded_rectangle((e + L + 14, e + L + 14, n - e - L - 14, n - e - L - 14), 80, fill=0)
    a = np.minimum(np.asarray(im.split()[3]), np.asarray(m)); im.putalpha(Image.fromarray(a))
    # joias do nível no topo (1, 2 ou 3); a rara ganha uma estrela de 4 pontas
    cx = n // 2; cy = e + L // 2; r = 15 * S
    if joias:
        for j in range(joias):
            x = cx + (j - (joias - 1) / 2) * r * 3
            d2 = ImageDraw.Draw(im); d2.ellipse((x - r - 6, cy - r - 6, x + r + 6, cy + r + 6), fill=esc + (255,))
            d2.ellipse((x - r, cy - r, x + r, cy + r), fill=clr + (255,)); d2.ellipse((x - r // 2, cy - r // 2 - 6, x, cy - 6), fill=(255, 255, 255, 200))
    else:
        R = 34 * S; pts = []
        for k in range(8):
            ang = np.pi / 4 * k - np.pi / 2; rr = R if k % 2 == 0 else R * .35
            pts.append((cx + rr * np.cos(ang), cy + rr * np.sin(ang)))
        d2 = ImageDraw.Draw(im); d2.polygon(pts, fill=clr + (255,), outline=esc + (255,))
    return im.resize((N, N), Image.LANCZOS)


def arte(i, w=N):
    im = Image.open(os.path.join(ART, i + '.png')).convert('RGB')
    s = min(im.size); im = im.crop(((im.width - s) // 2, (im.height - s) // 2, (im.width + s) // 2, (im.height + s) // 2))
    return im.resize((w, w), Image.LANCZOS)


def main():
    os.makedirs(os.path.join(SAIDA, 'arte'), exist_ok=True)
    M = {nv: moldura(nv) for nv in METAL}
    for nv, im in M.items(): im.save(os.path.join(SAIDA, f'moldura_{nv}.webp'), quality=95, method=6, lossless=True)
    falta = [i for i in NIVEIS + RARAS + ['corvo'] if not os.path.exists(os.path.join(ART, i + '.png'))]
    for i in NIVEIS + RARAS:
        if i in falta: continue
        a = arte(i); a.save(os.path.join(SAIDA, 'arte', i + '.webp'), quality=88, method=6)
        for nv in (['rara'] if i in RARAS else ['bronze', 'prata', 'ouro']):
            c = Image.new('RGBA', (N, N), (0, 0, 0, 0)); fundo = a.convert('RGBA')
            mk = Image.new('L', (N, N), 0); ImageDraw.Draw(mk).rounded_rectangle((20, 20, N - 20, N - 20), 32, fill=255); fundo.putalpha(mk)
            c.alpha_composite(fundo); c.alpha_composite(M[nv]); c.save(os.path.join(SAIDA, f'{i}_{nv}.webp'), quality=90, method=6)
    if 'corvo' not in falta:
        arte('corvo', 256).save(os.path.join(SAIDA, 'corvo.webp'), quality=90, method=6)
    print('ok; faltam:', falta)


if __name__ == '__main__':
    main()

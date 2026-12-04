# Tela inicial: arte em arte/ilustracoes/titulo/ (gerar.sh). A arte sai 1024×1536 e a tela é 1170×2532: em vez de cortar
# (perderia os guardiões), estende o céu em cima (espaço do título) e a névoa embaixo (espaço dos botões), com emenda suave.
# Saída: roguelite/kit_web/titulo/capa_titulo_{a,b}.webp (1170) e _780.webp, e titulo_arcvalion.webp (fundo transparente).
import os, sys
import numpy as np
from PIL import Image, ImageFilter
AQ = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQ)
ART = os.path.join(RAIZ, 'arte', 'ilustracoes', 'titulo'); SAIDA = os.path.join(RAIZ, 'roguelite', 'kit_web', 'titulo')
sys.path.insert(0, AQ)
from render_playmat import chave
W, H, TOPO = 1170, 2532, 0.62   # fração da sobra que vai para cima


def estender(im):
    im = im.convert('RGB'); im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
    sobra = H - im.height; cima = round(sobra * TOPO); baixo = sobra - cima
    tela = np.zeros((H, W, 3), float); a = np.asarray(im, float)
    tela[cima:cima + im.height] = a
    # em cima: a faixa mais alta do céu, borrada e esticada, escurecendo para o topo
    faixa = Image.fromarray(a[:40].astype('uint8')).filter(ImageFilter.GaussianBlur(12)).resize((W, cima + 120), Image.BICUBIC)
    f = np.asarray(faixa.filter(ImageFilter.GaussianBlur(30)), float)
    esc = np.linspace(.55, 1, cima + 120)[:, None, None]; f = f * esc
    t = np.clip((np.arange(cima + 120) - cima) / 120, 0, 1)[:, None, None]   # emenda de 120 px
    tela[:cima + 120] = f * (1 - t) + tela[:cima + 120] * t
    # embaixo: a névoa da base, esticada e escurecida
    fb = Image.fromarray(a[-60:].astype('uint8')).filter(ImageFilter.GaussianBlur(14)).resize((W, baixo + 160), Image.BICUBIC)
    fb = np.asarray(fb.filter(ImageFilter.GaussianBlur(30)), float) * np.linspace(1, .45, baixo + 160)[:, None, None]
    t = np.clip(1 - np.arange(baixo + 160) / 160, 0, 1)[:, None, None]
    y0 = H - baixo - 160; tela[y0:] = tela[y0:] * t + fb * (1 - t)
    # grão leve para a parte estendida não ficar lisa
    tela += np.random.default_rng(3).normal(0, 3.5, tela.shape)
    return Image.fromarray(np.clip(tela, 0, 255).astype('uint8'))


def main():
    os.makedirs(SAIDA, exist_ok=True)
    for v in ('a', 'b'):
        im = estender(Image.open(os.path.join(ART, f'capa_titulo_{v}.png')))
        im.save(os.path.join(SAIDA, f'capa_titulo_{v}.webp'), quality=90, method=6)
        im.resize((780, round(H * 780 / W)), Image.LANCZOS).save(os.path.join(SAIDA, f'capa_titulo_{v}_780.webp'), quality=88, method=6)
    lg = chave(Image.open(os.path.join(ART, 'titulo_arcvalion.png')), 'magenta')
    lg = lg.crop(lg.getbbox()); lg.save(os.path.join(SAIDA, 'titulo_arcvalion.webp'), quality=92, method=6)
    print('ok', lg.size)


if __name__ == '__main__':
    main()

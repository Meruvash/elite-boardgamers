# Recorta ícones e brasões gerados sobre fundo chapado (verde #00FF00 ou magenta #FF00FF) e salva com fundo transparente.
# Uso: python3 ferramentas/recortar_icones.py   (lê arte/icones/materias/*.png)
import os
import numpy as np
from PIL import Image
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIG = os.path.join(RAIZ, 'arte', 'icones', 'materias')

def chave(im):
    a = np.asarray(im.convert('RGB')).astype(float)
    canto = np.median(np.concatenate([a[:8, :8].reshape(-1, 3), a[-8:, -8:].reshape(-1, 3)]), 0)
    d = np.sqrt(((a - canto) ** 2).sum(-1))
    al = np.clip((d - 60) / 90, 0, 1)
    if canto[1] > 200 and canto[0] < 80:      # verde: tira o verde que vaza na borda
        a[..., 1] = np.minimum(a[..., 1], np.maximum(a[..., 0], a[..., 2]) + 30 * al)
    else:                                       # magenta
        m = np.minimum(a[..., 0], a[..., 2]); x = np.maximum(a[..., 1] + 40, 0)
        a[..., 0] = np.where(al < 1, np.minimum(a[..., 0], x + 60), a[..., 0]); a[..., 2] = np.where(al < 1, np.minimum(a[..., 2], x + 60), a[..., 2])
    out = np.dstack([a, al * 255]).astype(np.uint8)
    return Image.fromarray(out, 'RGBA')

def quadrado(im, lado, folga=0.0):
    bb = im.split()[3].point(lambda v: 255 if v > 20 else 0).getbbox(); im = im.crop(bb)
    s = lado * (1 - folga) / max(im.size); im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
    c = Image.new('RGBA', (lado, lado), (0, 0, 0, 0)); c.paste(im, ((lado - im.width) // 2, (lado - im.height) // 2), im); return c

if __name__ == '__main__':
    web = os.path.join(RAIZ, 'roguelite', 'web', 'img'); kit = os.path.join(RAIZ, 'roguelite', 'kit_web', 'icones'); bra = os.path.join(RAIZ, 'roguelite', 'kit_web', 'brasoes')
    os.makedirs(kit, exist_ok=True); os.makedirs(bra, exist_ok=True)
    num = {'grao': 27, 'sal': 28, 'ferro': 29, 'pergaminho': 30, 'madeira': 31, 'cera': 32}
    for n in sorted(os.listdir(ORIG)):
        if not n.endswith('.png'): continue
        b = n[:-4]; im = chave(Image.open(os.path.join(ORIG, n)))
        if b.startswith('brasao_'):
            quadrado(im, 512, .02).save(os.path.join(RAIZ, 'arte', 'icones', b + '.png'))
            quadrado(im, 256, .02).save(os.path.join(bra, b + '.png'))
        else:
            quadrado(im, 512, .02).save(os.path.join(RAIZ, 'arte', 'icones', f'{num[b]}_{b}.png'))
            quadrado(im, 128, .02).save(os.path.join(kit, f'ic_{b}.png')); quadrado(im, 112, .02).save(os.path.join(web, f'ic_{b}.png'))
        print('ok', b)

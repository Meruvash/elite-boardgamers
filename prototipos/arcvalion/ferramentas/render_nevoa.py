# Peças do mapa da Descida pela Névoa (roguelite/mesa/DESCIDA_NEVOA.md): lajes, salas, rastros, peão, brilho do chefe,
# ícone de Óleo, cortes da masmorra e a textura de névoa que se repete sem emenda (feita em código).
# Artes em arte/ilustracoes/nevoa/ (gerar.sh). Saída: roguelite/kit_web/descida/ e roguelite/kit_web/manifesto_nevoa.json
import json, os, sys
import numpy as np
from PIL import Image, ImageFilter

AQ = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQ)
ART = os.path.join(RAIZ, 'arte', 'ilustracoes', 'nevoa'); SAIDA = os.path.join(RAIZ, 'roguelite', 'kit_web', 'descida')
sys.path.insert(0, AQ)
from render_playmat import chave


def salvar(img, nome, w):
    if img.width != w: img = img.resize((w, round(img.height * w / img.width)), Image.LANCZOS)
    img.save(os.path.join(SAIDA, nome + '.webp'), quality=88, method=6)


def cobrir(im, W, H):
    s = max(W / im.width, H / im.height); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x, y = (im.width - W) // 2, (im.height - H) // 2
    return im.crop((x, y, x + W, y + H))


def recortar_quadro(im, margem=0.06):
    """Corta pela caixa do que não é transparente e põe num quadrado com margem fixa."""
    a = np.array(im.split()[3]); ys, xs = np.where(a > 20)
    if not len(xs): return im
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max(); lado = max(x1 - x0, y1 - y0)
    lado = int(lado * (1 + 2 * margem)); cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
    q = Image.new('RGBA', (lado, lado), (0, 0, 0, 0)); q.alpha_composite(im, (lado // 2 - cx, lado // 2 - cy))
    return q


def brilho(im):
    """Fundo preto vira transparente: alfa = luz do pixel (para pôr em cima da névoa)."""
    a = np.array(im.convert('RGB')).astype(float); l = a.max(axis=2)
    alfa = np.clip((l - 12) / 180, 0, 1) ** 0.9
    rgb = np.clip(a / np.maximum(alfa[..., None], 1e-3), 0, 255)
    return Image.fromarray(np.dstack([rgb, alfa * 255]).astype('uint8'), 'RGBA')


def nevoa_camada(n=1024, semente=7):
    """Ruído fractal periódico (filtrado no espaço de Fourier), por isso emenda nas quatro bordas."""
    r = np.random.default_rng(semente); f = np.fft.fftfreq(n)
    k = np.sqrt(f[:, None] ** 2 + f[None, :] ** 2); k[0, 0] = 1
    campo = np.zeros((n, n))
    for oit, peso in ((1, 1.0), (2, .3), (4, .1)):
        ruido = r.standard_normal((n, n))
        esp = np.fft.fft2(ruido) / (k * n / (5 * oit)) ** 2.6
        esp[k * n < 2.5] = 0; campo += peso * np.real(np.fft.ifft2(esp))
    campo = (campo - campo.min()) / (campo.max() - campo.min())
    alfa = np.clip(campo, 0, 1) ** 1.7 * 215
    cor = np.empty((n, n, 3)); cor[..., 0] = 196 + 30 * campo; cor[..., 1] = 188 + 26 * campo; cor[..., 2] = 214 + 30 * campo
    return Image.fromarray(np.dstack([np.clip(cor, 0, 255), alfa]).astype('uint8'), 'RGBA')


def main():
    os.makedirs(SAIDA, exist_ok=True)
    L = [l.rstrip('\n').split('\t')[:2] for l in open(os.path.join(ART, 'lista.tsv'))]
    man = {'laje': {}, 'sala': {}, 'rastro': {}, 'peca': {}, 'corte': {}, 'textura': {}}
    for n, k in L:
        im = Image.open(os.path.join(ART, n + '.png'))
        if k == 'sala':
            q = cobrir(im.convert('RGB'), 1024, 1024)
            salvar(q, n, 512); grupo = 'laje' if n.startswith('laje') else 'sala'
            man[grupo][n] = {'arquivo': f'descida/{n}.webp', 'tamanho': [512, 512]}
        elif k == 'corte':
            salvar(cobrir(im.convert('RGB'), 1170, 2532), n, 1170)
            man['corte'][n] = {'arquivo': f'descida/{n}.webp', 'tamanho': [1170, 2532]}
        elif k in ('icone', 'peao'):
            q = recortar_quadro(chave(im, 'magenta'), .04 if k == 'icone' else .06)
            salvar(q, n, 256); g = 'rastro' if n.startswith('rastro') else 'peca'
            man[g][n] = {'arquivo': f'descida/{n}.webp', 'tamanho': [256, 256], 'fundo': 'transparente'}
        else:
            salvar(brilho(cobrir(im, 1024, 1024)), n, 512)
            man['peca'][n] = {'arquivo': f'descida/{n}.webp', 'tamanho': [512, 512], 'fundo': 'transparente (luz sobre a névoa)'}
    salvar(nevoa_camada(), 'nevoa_camada', 1024)
    man['textura']['nevoa_camada'] = {'arquivo': 'descida/nevoa_camada.webp', 'tamanho': [1024, 1024], 'repete': 'sem emenda nas 4 bordas',
                                       'nota': 'Feita em código (ruído periódico). Duas camadas deslizando em sentidos opostos dão o movimento.'}
    man['_nota'] = ('Peças do mapa da Descida pela Névoa. Sem texto. Salas e lajes 512×512 vistas de cima; rastros, peão e ícone de Óleo '
                    '256×256 com fundo transparente; brilho do chefe 512×512, transparente; cortes em pé 1170×2532, com o meio escuro para a grade.')
    json.dump(man, open(os.path.join(os.path.dirname(SAIDA), 'manifesto_nevoa.json'), 'w'), ensure_ascii=False, indent=1)
    print('ok', sum(len(v) for v in man.values() if isinstance(v, dict)))


if __name__ == '__main__':
    main()

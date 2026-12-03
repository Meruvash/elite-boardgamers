# Playmat da luta: moldura (miolo transparente), superfície e brinquedos de canto (fundo transparente).
# Artes em arte/ilustracoes/playmat/ (gerar.sh). Saída: roguelite/kit_web/{tela,ficha,mao}/ e manifesto_playmat.json
import json, os
import numpy as np
from PIL import Image, ImageFilter

AQ = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQ)
ART = os.path.join(RAIZ, 'arte', 'ilustracoes', 'playmat'); SAIDA = os.path.join(RAIZ, 'roguelite', 'kit_web')
W, H = 1170, 2000


def chave(im, cor):
    """Tira o fundo chapado (magenta ou verde) e devolve RGBA, com a borda suavizada e sem halo da cor."""
    a = np.array(im.convert('RGB')).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    d = (np.minimum(r, b) - g) if cor == 'magenta' else (g - np.maximum(r, b))
    alfa = 1 - np.clip((d - 40) / 80, 0, 1)
    if cor == 'magenta': a[..., 0] = np.minimum(r, g + 40); a[..., 2] = np.minimum(b, g + 40)
    else: a[..., 1] = np.minimum(g, np.maximum(r, b) + 10)
    out = np.dstack([a, alfa * 255]).astype('uint8')
    img = Image.fromarray(out, 'RGBA')
    al = img.split()[3].filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1))
    img.putalpha(al); return img


def salvar(img, pasta, nome, w=None):
    os.makedirs(os.path.join(SAIDA, pasta), exist_ok=True)
    if w: img = img.resize((w, round(img.height * w / img.width)), Image.LANCZOS)
    img.save(os.path.join(SAIDA, pasta, nome + '.webp'), quality=88, method=6)


def main():
    man = {'moldura': {}, 'superficie': {}, 'brinquedos': {}}
    # moldura: esticada para 1170×2000 (só madeira, aguenta), miolo transparente
    m = chave(Image.open(os.path.join(ART, 'moldura.png')).resize((W, H), Image.LANCZOS), 'magenta')
    salvar(m, 'tela', 'playmat_moldura'); salvar(m, 'jogo', 'playmat_moldura', 585)
    al = np.array(m.split()[3]); ys, xs = np.where(al[H // 2:H // 2 + 1, :][0] < 20)[0], None
    linha, coluna = al[H // 2], al[:, W // 2]
    x0, x1 = int(np.argmax(linha < 20)), int(W - np.argmax(linha[::-1] < 20))
    y0, y1 = int(np.argmax(coluna < 20)), int(H - np.argmax(coluna[::-1] < 20))
    man['moldura']['playmat_moldura'] = {'tamanho': [W, H], 'miolo': [round(x0 / W, 4), round(y0 / H, 4), round(x1 / W, 4), round(y1 / H, 4)]}
    # superfície: cobre 1170×2000
    s = Image.open(os.path.join(ART, 'superficie.png')).convert('RGB'); k = max(W / s.width, H / s.height)
    s = s.resize((round(s.width * k), round(s.height * k)), Image.LANCZOS); x, y = (s.width - W) // 2, (s.height - H) // 2
    s = s.crop((x, y, x + W, y + H)); salvar(s, 'tela', 'playmat_superficie'); salvar(s, 'jogo', 'playmat_superficie', 585)
    man['superficie']['playmat_superficie'] = {'tamanho': [W, H]}
    for nome in ('sino_parado', 'sino_balancando', 'sino_rachado', 'braseiro_aceso', 'braseiro_faiscando', 'braseiro_apagado', 'corvo_pousado', 'corvo_voando'):
        im = chave(Image.open(os.path.join(ART, nome + '.png')), 'verde')
        # mesma caixa quadrada para todos os estados do mesmo brinquedo: corta pela caixa da imagem inteira com margem fixa
        q = Image.new('RGBA', (1024, 1024), (0, 0, 0, 0)); im = im.resize((1024, 1024), Image.LANCZOS); q.alpha_composite(im)
        salvar(q, 'ficha', 'brinquedo_' + nome, 512); salvar(q, 'mao', 'brinquedo_' + nome, 256)
        obj, est = nome.split('_', 1)
        man['brinquedos'].setdefault(obj, {})[est] = f'ficha/brinquedo_{nome}.webp (512) e mao/brinquedo_{nome}.webp (256)'
    man['nota'] = ('A moldura vai POR CIMA da superfície e das peças; o miolo (fração [x0,y0,x1,y1]) é transparente. '
                   'Brinquedos: quadrados com fundo transparente, todos os estados do mesmo objeto no mesmo enquadramento, '
                   'para trocar de estado sem pular de lugar.')
    json.dump(man, open(os.path.join(SAIDA, 'manifesto_playmat.json'), 'w'), ensure_ascii=False, indent=1)
    print('ok')


if __name__ == '__main__':
    main()

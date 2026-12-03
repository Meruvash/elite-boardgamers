"""Recorta a folha de ícones (grade 5 x 5, fundo verde #00FF00) em um PNG transparente por símbolo.

Uso: python3 ferramentas/extrair_icones.py <folha.png> [pasta_saida]
Acha cada ícone pelas manchas que não são verdes, em vez de cortar a grade às cegas,
então aguenta grade torta ou espaçamento desigual. Ordena por linha e depois por coluna.
"""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage

NOMES = ['espada', 'confianca', 'valor', 'urgencia', 'estrela_da_manha',
         'dado', 'facanha', 'reves', 'mira', 'defesa',
         'alcance', 'olhar', 'reforco', 'carta', 'acao',
         'credito', 'prestigio', 'esperanca', 'vida', 'ataque',
         'fortificacao', 'muralha', 'integridade', 'vigilia']

def verde(a):
    r, g, b = a[..., 0].astype(int), a[..., 1].astype(int), a[..., 2].astype(int)
    return (g > 140) & (g - r > 60) & (g - b > 60)

def main(src, out):
    img = Image.open(src).convert('RGB'); a = np.array(img)
    fundo = verde(a); obj = ndimage.binary_closing(~fundo, iterations=6)
    lab, n = ndimage.label(obj)
    H, W = a.shape[:2]; COLS = ROWS = 5
    area_min = H * W / 25 * 0.002                        # descarta sujeira
    celulas = {}
    for i, s in enumerate(ndimage.find_objects(lab)):
        if s is None or (s[0].stop - s[0].start) * (s[1].stop - s[1].start) < area_min: continue
        cy, cx = (s[0].start + s[0].stop) / 2, (s[1].start + s[1].stop) / 2
        k = (int(cy * ROWS / H), int(cx * COLS / W))    # cada pedaço vai para a célula da grade onde está o centro
        y0, y1, x0, x1 = s[0].start, s[0].stop, s[1].start, s[1].stop
        if k in celulas:
            a0 = celulas[k]; celulas[k] = (min(a0[0], y0), max(a0[1], y1), min(a0[2], x0), max(a0[3], x1))
        else: celulas[k] = (y0, y1, x0, x1)
    ordem = [(slice(c[0], c[1]), slice(c[2], c[3])) for k, c in sorted(celulas.items())]
    os.makedirs(out, exist_ok=True)
    rgba = np.dstack([a, np.where(fundo, 0, 255).astype(np.uint8)])
    g = rgba[..., 1].astype(int); m = (~fundo) & (g > rgba[..., 0] + 20) & (g > rgba[..., 2] + 20)
    rgba[..., 1] = np.where(m, np.maximum(rgba[..., 0], rgba[..., 2]), rgba[..., 1])   # tira o halo verde das bordas
    print(f'{len(ordem)} ícones achados (esperados {len(NOMES)})')
    for i, s in enumerate(ordem):
        nome = NOMES[i] if i < len(NOMES) else f'extra_{i + 1}'
        y0, y1, x0, x1 = s[0].start, s[0].stop, s[1].start, s[1].stop; p = 8
        corte = Image.fromarray(rgba[max(0, y0 - p):y1 + p, max(0, x0 - p):x1 + p])
        lado = max(corte.size); q = Image.new('RGBA', (lado, lado), (0, 0, 0, 0))
        q.paste(corte, ((lado - corte.width) // 2, (lado - corte.height) // 2))
        q.resize((512, 512), Image.LANCZOS).save(os.path.join(out, f'{i + 1:02d}_{nome}.png'))
    if len(ordem) != len(NOMES): print('ATENÇÃO: confira a ordem; o número de ícones não bate.')

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else 'arte/icones')

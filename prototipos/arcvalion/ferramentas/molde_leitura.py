# Moldura de LEITURA (pedido do autor, 04/12/2026: letra grande no celular sem descaracterizar a carta).
# Parte da mesma moldura (molde/<m>_c.png): tira as caixas de Apoio e Ardil, que o jogo digital não usa, e estende o
# painel de texto da própria moldura até o rodapé (topo e base do painel copiados, miolo repetido). Nada redesenhado.
import json, os
from PIL import Image
AQ = os.path.dirname(os.path.abspath(__file__)); MOLDE = os.path.join(AQ, 'molde')

def gerar(m):
    im = Image.open(os.path.join(MOLDE, f'{m}_c.png')).convert('RGBA'); B = json.load(open(os.path.join(MOLDE, f'caixas_{m}_b.json')))
    t0, t1 = B['texto'][1], B['texto'][3]; fim = max(B['apoio'][3], B['ardil'][3])
    xl = min(B['apoio'][0], B['texto'][0]) - 8; xr = max(B['ardil'][2], B['texto'][2]) + 8
    d = 14; topo = im.crop((xl, t0 - d, xr, t0 + 70)); base = im.crop((xl, t1 - 70, xr, t1 + d))
    meio = im.crop((xl, t0 + 120, xr, t0 + 200))
    H = (fim + d) - (t0 - d); painel = Image.new('RGBA', (xr - xl, H))
    painel.paste(topo, (0, 0)); y = topo.height
    while y < H - base.height: painel.paste(meio, (0, y)); y += meio.height
    painel.paste(base, (0, H - base.height))
    im.paste(painel, (xl, t0 - d))
    B2 = {k: v for k, v in B.items() if k not in ('apoio', 'ardil', 'apoio_h', 'ardil_h')}
    B2['texto'] = [B['texto'][0], t0, B['texto'][2], fim]
    return im, B2

if __name__ == '__main__':
    for m in ('espada', 'palavra', 'mercador'):
        im, B = gerar(m); im.save(os.path.join(MOLDE, f'{m}_leitura.png')); json.dump(B, open(os.path.join(MOLDE, f'caixas_{m}_leitura.json'), 'w'))
        print(m, B['texto'])

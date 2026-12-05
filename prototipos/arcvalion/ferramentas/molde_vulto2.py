# Molde "vulto2" (placa do Vulto menor, pedido da sessão de gráficos, 05/12/2026, item 9 da auditoria):
# a caixa de pergaminho da frase cabia ~5 linhas e a frase usa 1 ou 2. Aqui a caixa perde DELTA px no meio,
# e a janela da arte (com escudo, círculo e a faixa do tipo) desce DELTA px. O molde original (vulto_c) não muda.
# Uso: python3 ferramentas/molde_vulto2.py   Saída: molde/vulto2_c.png e molde/caixas_vulto2_b.json
import json, os
import numpy as np
from PIL import Image

AQ = os.path.dirname(os.path.abspath(__file__)); MOLDE = os.path.join(AQ, 'molde')
DELTA = 151          # quanto a caixa da frase encolhe (de 401 para 250 px de altura)
DUP = (500, 651)     # faixa da janela da arte repetida (só borda lateral e magenta)
CORTE = 1300         # meio da caixa da frase: as linhas [CORTE, CORTE+DELTA) saem


def gerar():
    a = np.array(Image.open(os.path.join(MOLDE, 'vulto_c.png')).convert('RGB'))
    assert DUP[1] - DUP[0] == DELTA
    b = np.concatenate([a[:DUP[1]], a[DUP[0]:DUP[1]], a[DUP[1]:CORTE], a[CORTE + DELTA:]])
    assert b.shape == a.shape
    B = json.load(open(os.path.join(MOLDE, 'caixas_vulto_b.json')))
    def mexe(y): return y + DELTA if DUP[1] <= y < CORTE else y
    B2 = {k: [x0, mexe(y0), x1, mexe(y1) if not (k == 'texto') else y1] for k, (x0, y0, x1, y1) in B.items()}
    B2['arte'][1] = B['arte'][1]
    B2['marcas'] = [290, 940 + DELTA, 1060, 1100 + DELTA]
    return Image.fromarray(b), B2


if __name__ == '__main__':
    im, B2 = gerar()
    im.save(os.path.join(MOLDE, 'vulto2_c.png'))
    json.dump(B2, open(os.path.join(MOLDE, 'caixas_vulto2_b.json'), 'w'))
    print(B2)

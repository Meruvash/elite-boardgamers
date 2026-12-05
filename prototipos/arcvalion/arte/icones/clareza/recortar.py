# Recorta os ícones de clareza (fundo magenta) e salva 512 aqui, 256 e 128 em roguelite/kit_web/icones/clareza/.
# Uso: python3 arte/icones/clareza/recortar.py [id ...]
import os, sys
AQ = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(AQ)))
sys.path.insert(0, os.path.join(RAIZ, 'ferramentas'))
from recortar_icones import chave, quadrado
from PIL import Image
SAI = os.path.join(RAIZ, 'roguelite', 'kit_web', 'icones', 'clareza'); os.makedirs(os.path.join(AQ, 'transparente'), exist_ok=True); os.makedirs(SAI, exist_ok=True)
ids = sys.argv[1:] or [l.split('\t')[0] for l in open(os.path.join(AQ, 'lista.tsv')) if l.strip()]
for i in ids:
    p = os.path.join(AQ, i + '.png')
    if not os.path.exists(p): print('falta', i); continue
    im = chave(Image.open(p))
    quadrado(im, 512, .04).save(os.path.join(AQ, 'transparente', f'ic_{i}.png'))
    quadrado(im, 256, .04).save(os.path.join(SAI, f'ic_{i}.png')); quadrado(im, 128, .04).save(os.path.join(SAI, f'ic_{i}_128.png'))
    print('ok', i)

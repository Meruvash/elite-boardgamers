# Renderiza os 4 Espólios novos do digital (kit/espolios_novos_arte.py) com o mesmo molde das melhorias
# e grava em roguelite/kit_web/{alta,jogo,mao}/<id>_{frente,verso}.webp, somando ao manifesto.
# Uso: python3 ferramentas/render_espolios_novos.py
import json, os, sys
AQ = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQ)
sys.path.insert(0, AQ); sys.path.insert(0, os.path.join(RAIZ, 'kit'))
import cartas as K
from espolios_novos_arte import ESPOLIOS_NOVOS
import render_melhorias as RM
from PIL import Image
K.MELHORIAS = ESPOLIOS_NOVOS          # só nesta execução: o render_melhorias lê K.MELHORIAS
RM.main()
import render_kit as RK
mp = os.path.join(RK.SAIDA, 'manifesto.json'); man = json.load(open(mp))
for m in ESPOLIOS_NOVOS:
    s = RM.slug(m['nome'])
    for face in ('frente', 'verso'):
        RK.salvar(Image.open(os.path.join(RM.SAIDA, f'{s}_{face}.png')).convert('RGBA'), f'{s}_{face}')
    man['melhorias'][s] = {'nome': m['nome'], 'tipo': m['tipo'], 'encaixe': m['enc'], 'custo': m['custo'], 'texto': m['texto'],
                           'vulto_ganha': K.VULTO_GANHA[m['vu']][0]}
json.dump(man, open(mp, 'w'), ensure_ascii=False, indent=1)
print('ok', len(ESPOLIOS_NOVOS))

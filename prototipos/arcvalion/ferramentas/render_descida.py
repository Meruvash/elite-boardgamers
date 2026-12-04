# Telas da Descida (roguelite/mesa/DESCIDA.md): fundo de masmorra das lutas e abertura de cada Profundeza.
# Artes em arte/ilustracoes/descida/ (gerar.sh). Saída: roguelite/kit_web/{tela,jogo}/ e manifesto_descida.json
import json, os
from PIL import Image
AQ = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQ)
ART = os.path.join(RAIZ, 'arte', 'ilustracoes', 'descida'); SAIDA = os.path.join(RAIZ, 'roguelite', 'kit_web')
TELAS = {'fundo_masmorra': 'Fundo das lutas da Descida; o meio do chão fica livre para as peças.',
         'abertura_criptas': 'Profundeza 1: As Criptas sob Valderren (chefe de dificuldade 1).',
         'abertura_rio': 'Profundeza 2: O Rio de Cinza (chefe de dificuldade 2).',
         'abertura_saloes': 'Profundeza 3: Os Salões Afundados (o outro chefe de dificuldade 2).',
         'abertura_floresta': 'Profundeza 4: A Floresta sem Sol (chefe de dificuldade 3).',
         'abertura_coracao': 'Profundeza 5: O Coração da Névoa (o Rei-Cinza).'}


def cobrir(src, W, H):
    im = Image.open(src).convert('RGB'); s = max(W / im.width, H / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x, y = (im.width - W) // 2, (im.height - H) // 2
    return im.crop((x, y, x + W, y + H))


man = {}
for i, nota in TELAS.items():
    im = cobrir(os.path.join(ART, i + '.png'), 1170, 2532)
    for pasta, w in (('tela', 1170), ('jogo', 585)):
        os.makedirs(os.path.join(SAIDA, pasta), exist_ok=True)
        (im if w == 1170 else im.resize((w, round(2532 * w / 1170)), Image.LANCZOS)).save(os.path.join(SAIDA, pasta, i + '.webp'), quality=86, method=6)
    man[i] = {'arquivo': f'tela/{i}.webp (1170×2532) e jogo/{i}.webp (585)', 'nota': nota}
man['_nota'] = 'Telas em pé, sem texto: o jogo escreve por cima. Cortadas para cobrir 1170×2532 a partir de 1024×1536.'
json.dump(man, open(os.path.join(SAIDA, 'manifesto_descida.json'), 'w'), ensure_ascii=False, indent=1)
print('ok', len(TELAS))

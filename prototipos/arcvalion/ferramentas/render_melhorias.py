# Renderiza as cartas de melhoria (frente e verso) a partir de kit/cartas.py (MELHORIAS) e das artes de
# arte/ilustracoes/melhorias/, com o molde molde/melhoria_carta.html. Cada face sai furada na altura do OUTRO encaixe,
# para a outra melhoria aparecer quando as duas estão atrás da carta.
# Uso: python3 ferramentas/render_melhorias.py    Saída: arte/cartas/melhorias/<slug>_{frente,verso}.png (1360×2048)
# Depois: python3 ferramentas/render_kit.py --melhorias   (copia para roguelite/kit_web e atualiza o manifesto)
import json, os, subprocess, sys, tempfile, unicodedata
import numpy as np
from PIL import Image, ImageDraw

AQ = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQ)
MOLDE = os.path.join(AQ, 'molde'); ART = os.path.join(RAIZ, 'arte', 'ilustracoes', 'melhorias')
SAIDA = os.path.join(RAIZ, 'arte', 'cartas', 'melhorias')
sys.path.insert(0, MOLDE); sys.path.insert(0, os.path.join(RAIZ, 'kit'))
import cartas as K
from espolios_expansao import ESPOLIOS_NOVOS
# Espólios novos (04/12/2026): no molde, o ícone de custo −1 é Y e o de "volta para a mão" é K.
ICONE_MOLDE = {'A': 'Y', 'V': 'K'}
NOVOS = [dict(m, fr=[[n, ICONE_MOLDE.get(i, i)] for n, i in m['fr']]) for m in ESPOLIOS_NOVOS]
from encaixes import SLOTS, poligono

slug = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c.isalnum() or c == ' ').replace(' ', '_')


def itens():
    L = []
    so = [a for a in sys.argv[1:] if not a.startswith('--')]
    for m in K.MELHORIAS + NOVOS:
        if so and slug(m['nome']) not in so: continue
        s = slug(m['nome']); vtx, vcor = K.VULTO_GANHA[m['vu']]; vn, vl = vtx.split(' ', 1)
        raro = 'Raro.' in m['texto']
        nota = 'Vale quando a carta volta às Brumas.' + (' ' + K.REGRA_ENCAIXE if m['tipo'] == 'Preceito' else '')
        base = dict(nome=m['nome'], tipo=m['tipo'], enc=m['enc'], custo=m['custo'], fr=m['fr'], cor=m['cor'], rot=m.get('rot', ''),
                    texto=m['texto'].replace(' Raro.', '').replace('Raro.', ''), raro=raro, vtx=vtx, vcor=vcor, vn=vn, vl=vl, notaV=nota,
                    arte='file://' + os.path.join(ART, s + '.png'))
        for face in ('frente', 'verso'):
            L.append(dict(base, face=face, png=os.path.join(SAIDA, f'{s}_{face}.png')))
    return L


def main():
    os.makedirs(SAIDA, exist_ok=True)
    L = itens(); tmp = tempfile.mkdtemp()
    falta = [x['arte'] for x in L if not os.path.exists(x['arte'][7:])]
    if falta: sys.exit('faltam artes: ' + ', '.join(sorted(set(falta))))
    lista = os.path.join(tmp, 'l.json'); json.dump(L, open(lista, 'w'), ensure_ascii=False)
    js = os.path.join(tmp, 's.js')
    open(js, 'w').write("""const {chromium}=require('playwright');const L=require(process.argv[2]);(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1360,height:2048}});
await p.goto('file://'+process.argv[3]);await p.waitForFunction(()=>window.PRONTO);
for(const c of L){await p.evaluate(D=>window.montar(D),c);await p.waitForTimeout(80);await p.screenshot({path:c.png,omitBackground:true});}
await b.close();})();""")
    subprocess.run(['node', js, lista, os.path.join(MOLDE, 'melhoria_carta.html')], check=True)
    for it in L:   # fura a altura do outro encaixe
        im = Image.open(it['png']).convert('RGBA')
        y0, y1 = SLOTS['inf' if it['enc'] == 'sup' else 'sup']
        m = Image.new('L', im.size, 255)
        ImageDraw.Draw(m).polygon(poligono('dir' if it['face'] == 'frente' else 'esq', y0 - 14, y1 + 14), fill=0)
        im.putalpha(Image.fromarray(np.minimum(np.array(im.split()[3]), np.array(m))))
        im.save(it['png'])
    print('ok', len(L), 'faces')


if __name__ == '__main__':
    main()

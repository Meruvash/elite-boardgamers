# Renderiza as cartas nas molduras novas (com os dois encaixes de melhoria) e fura os entalhes.
import json, os, subprocess, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from encaixes import recortar

AQ = os.path.dirname(os.path.abspath(__file__))


def comp(frame_png, caixas, arte_png, out, desloc=0.5):
    B = json.load(open(caixas))
    a = np.array(Image.open(frame_png).convert('RGB')).astype(float)
    m = np.clip(((np.minimum(a[..., 0], a[..., 2]) - a[..., 1]) - 60) / 120, 0, 1)
    x0, y0, x1, y1 = B['arte']; p = 6; w, h = x1 - x0 + 2 * p, y1 - y0 + 2 * p
    im = Image.open(arte_png).convert('RGB'); s = max(w / im.width, h / im.height)
    im = im.resize((int(im.width * s) + 1, int(im.height * s) + 1), Image.LANCZOS)
    ox = (im.width - w) // 2; oy = int((im.height - h) * desloc)
    bg = np.zeros_like(a); bg[y0 - p:y1 + p, x0 - p:x1 + p] = np.array(im.crop((ox, oy, ox + w, oy + h)))
    Image.fromarray((a * (1 - m[..., None]) + bg * m[..., None]).astype('uint8')).save(out)


os.chdir(os.path.join(AQ, 'cartas'))
dados = json.load(open('dados.json'))
for d in dados:
    fr = d['fr'].replace('_b', '_c')
    comp(f'../{fr}.png', f'../caixas_{d["fr"]}.json', f'../../arte/{d["id"]}.png', f'_c_{d["id"]}.png')
comp('../vulto_c.png', '../caixas_vulto_b.json', '../../arte/monstros/01_entidade_dos_olhos.png', '_c_vigia.png', 0.35)

subprocess.run(['node', 'shot2.js'], env={**os.environ, 'T': 'carta3.html', 'P': '_r3_'}, check=True, capture_output=True)
js = ("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();"
      "const p=await b.newPage({viewport:{width:1360,height:2048}});await p.goto('file://'+__dirname+'/vigia3.html');"
      "await p.waitForFunction(()=>window.PRONTO,{timeout:20000}).catch(()=>{});await p.waitForTimeout(400);"
      "await p.screenshot({path:__dirname+'/_r3_vigia.png'});await b.close();})();")
open('_shot_vigia3.js', 'w').write(js)
subprocess.run(['node', '_shot_vigia3.js'], check=True)

os.makedirs('encaixe', exist_ok=True)
for i, d in enumerate(dados, 1):
    recortar(Image.open(f'_r3_{d["id"]}.png'), 'dir').save(f'encaixe/{i:02d}_{d["id"]}.png')
recortar(Image.open('_r3_vigia.png'), 'esq').save('encaixe/vigia_dos_mil_olhos.png')
print('ok')

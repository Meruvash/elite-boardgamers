# Renderiza as melhorias (frente e verso) e monta a maquete de uma carta com 2 melhorias encaixadas.
import json, os, subprocess, sys, unicodedata
from PIL import Image, ImageFilter
AQ = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, '/home/user/elite-boardgamers/prototipos/arcvalion/kit')
import cartas as K
from encaixes import SLOTS, D

os.chdir(os.path.join(AQ, 'cartas'))
os.makedirs('melhorias', exist_ok=True)
slug = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c.isalnum() or c == ' ').replace(' ', '_')

itens = []
for m in K.MELHORIAS:
    vtx, vcor = K.VULTO_GANHA[m['vu']]
    n, rot = vtx.split(' ', 1)
    base = dict(nome=m['nome'], tipo=m['tipo'], enc=m['enc'], custo=m['custo'], fr=m['fr'], cor=m['cor'],
                rot=m.get('rot', ''), texto=m['texto'], vtx=vtx, vcor=vcor,
                vs=f'<span class="n">{n}</span><span class="l">{rot}</span>')
    for face in ('frente', 'verso'):
        itens.append(dict(base, face=face, arq=f'melhorias/{slug(m["nome"])}_{face}.png'))
json.dump(itens, open('_melhorias.json', 'w'), ensure_ascii=False)

js = """const {chromium}=require('playwright');const L=require('./_melhorias.json');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1360,height:2048}});
for(const m of L){await p.addInitScript(x=>{window.M=x},m);await p.goto('file://'+__dirname+'/melhoria.html');
await p.waitForFunction(()=>window.PRONTO);await p.waitForTimeout(150);
await p.screenshot({path:__dirname+'/'+m.arq,omitBackground:true});}
await b.close();})();"""
open('_shot_melhorias.js', 'w').write(js)
subprocess.run(['node', '_shot_melhorias.js'], check=True)

# cada melhoria é recortada na altura do OUTRO encaixe, para a outra melhoria aparecer
from PIL import ImageDraw
from encaixes import poligono
for it in itens:
    im = Image.open(it['arq']).convert('RGBA')
    outro = 'inf' if it['enc'] == 'sup' else 'sup'
    y0, y1 = SLOTS[outro]
    lado = 'dir' if it['face'] == 'frente' else 'esq'
    m = Image.new('L', im.size, 255)
    ImageDraw.Draw(m).polygon(poligono(lado, y0 - 14, y1 + 14), fill=0)
    a = im.split()[3]
    im.putalpha(Image.fromarray(__import__('numpy').minimum(__import__('numpy').array(a), __import__('numpy').array(m))))
    im.save(it['arq'])


def maquete(carta, melhorias, saida):
    """carta: PNG furado; melhorias: PNGs (mesma face) que ficam atrás dela."""
    W, H = 1360, 2048
    base = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    for mm in melhorias:
        base.alpha_composite(Image.open(mm).convert('RGBA'))
    base.alpha_composite(Image.open(carta).convert('RGBA'))
    f = Image.new('RGBA', (W + 80, H + 80), (236, 232, 224, 255))
    sh = Image.new('RGBA', f.size, (0, 0, 0, 0)); sh.paste((0, 0, 0, 90), (50, 50, W + 50, H + 50), base.split()[3])
    f = Image.alpha_composite(f, sh.filter(ImageFilter.GaussianBlur(14))); f.alpha_composite(base, (40, 40))
    f.convert('RGB').save(saida, quality=92)
    return f


a = maquete('encaixe/01_golpe.png', ['melhorias/lamina_do_ferreiro_frente.png', 'melhorias/a_porta_aberta_frente.png'], 'maquete_frente.jpg')
b = maquete('encaixe/vigia_dos_mil_olhos.png', ['melhorias/lamina_do_ferreiro_verso.png', 'melhorias/a_porta_aberta_verso.png'], 'maquete_verso.jpg')
m1 = Image.open('melhorias/lamina_do_ferreiro_frente.png'); m2 = Image.open('melhorias/a_porta_aberta_frente.png')
par = Image.new('RGB', (a.width * 4 + 180, a.height), (236, 232, 224))
for i, im in enumerate([a, b]):
    par.paste(im.convert('RGB'), (i * (a.width + 60), 0))
for i, im in enumerate([m1, m2]):
    bg = Image.new('RGBA', a.size, (236, 232, 224, 255)); bg.alpha_composite(im.convert('RGBA'), (40, 40))
    par.paste(bg.convert('RGB'), ((i + 2) * (a.width + 60), 0))
par.save('maquete_encaixes.jpg', quality=90)
par.resize((par.width // 3, par.height // 3)).save('/tmp/claude-0/-home-user/1bd268eb-ce9d-5160-9d7c-11fd64734d13/scratchpad/maquete_encaixes.jpg', quality=88)
print(len(itens), 'faces de melhoria')

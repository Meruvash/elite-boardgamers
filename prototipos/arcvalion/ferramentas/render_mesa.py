# Renderiza as peças da mesa digital a partir de kit/cartas.py e das artes de arte/ilustracoes/mesa/:
# cartas de Invasão e de Esperança, versos (Brumas e Invasão), Distritos, tabuleiro, torres, medalhões da Jornada,
# mapa da Jornada e telas de vitória e derrota.
# Uso: python3 ferramentas/render_mesa.py    Saída: roguelite/kit_web/... e roguelite/kit_web/manifesto_mesa.json
import json, os, subprocess, sys, tempfile, unicodedata
from PIL import Image, ImageDraw, ImageFilter

AQ = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQ)
MOLDE = os.path.join(AQ, 'molde'); SAIDA = os.path.join(RAIZ, 'roguelite', 'kit_web'); ART = os.path.join(RAIZ, 'arte', 'ilustracoes', 'mesa')
sys.path.insert(0, os.path.join(RAIZ, 'kit'))
import cartas as K

slug = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower().replace('-', ' ')) if c.isalnum() or c == ' ').replace(' ', '_')
art = lambda i: 'file://' + os.path.join(ART, i + '.png')
DIST_S = {'vida': [56, 230, 266, 800], 'bastiao1': [1270, 230, 1480, 500], 'bastiao2': [1270, 540, 1480, 800]}


def pecas():
    L = []
    for n, (nome, dist, ef) in enumerate(K.INVASAO, 1):
        L.append(dict(kind='carta', id=slug(nome), nome=nome, arte=art(slug(nome)), tipo='Invasão · onda', dir=f'Ataca: <em>{dist}</em>',
                      texto=(f'<b>{ef}</b>' if ef else f'A onda vai para o <b>{dist}</b>.') + f'<div class="fl">Explorar: chegam 1 Vulto, mais 1 a cada 2 jogadores, do topo das Brumas.</div>',
                      rodE='Invasão', rodD=f'{n:02d}/{len(K.INVASAO)}', distrito=dist, w=1360, h=2048, grupo='invasao'))
    for n, (nome, ef) in enumerate(K.ESPERANCA, 1):
        L.append(dict(kind='carta', id=slug(nome), nome=nome, arte=art(slug(nome)), tipo='Esperança', dir='a cada 4',
                      texto=f'{ef}', rodE='Esperança', rodD=f'{n:02d}/{len(K.ESPERANCA)}', w=1360, h=2048, grupo='esperanca'))
    L.append(dict(kind='verso', id='verso_brumas', nome='BRUMAS', arte=art('verso_brumas'), w=1360, h=2048, grupo='verso'))
    L.append(dict(kind='verso', id='verso_invasao', nome='INVASÃO', arte=art('verso_invasao'), w=1360, h=2048, grupo='verso'))
    for nome, ef, defesa, no_teste in K.DISTRITOS:
        if not no_teste: continue
        i = 'distrito_' + slug(nome)
        L.append(dict(kind='distrito', id=i, nome=nome, arte=art(i), texto=ef, defesa=defesa, vida=4 + 2 * defesa, S=DIST_S, w=1536, h=1024, grupo='distrito'))
    return L


def cantos(img, raio):
    m = Image.new('L', img.size, 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, img.width - 1, img.height - 1], raio, fill=255)
    img = img.convert('RGBA'); img.putalpha(m); return img


def salvar(img, nome, larguras):
    for t, w in larguras:
        os.makedirs(os.path.join(SAIDA, t), exist_ok=True)
        im = img if w == img.width else img.resize((w, round(img.height * w / img.width)), Image.LANCZOS)
        im.save(os.path.join(SAIDA, t, nome + '.webp'), quality=86, method=6)


def cobrir(src, W, H):
    im = Image.open(src).convert('RGB'); s = max(W / im.width, H / im.height)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x, y = (im.width - W) // 2, (im.height - H) // 2
    return im.crop((x, y, x + W, y + H))


def ficha(src, n=512):
    """Arte redonda com aro de latão e fundo transparente."""
    S = n * 4; arte = cobrir(src, S, S)
    m = Image.new('L', (S, S), 0); ImageDraw.Draw(m).ellipse([S * .06, S * .06, S * .94, S * .94], fill=255)
    out = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    sombra = Image.new('L', (S, S), 0); ImageDraw.Draw(sombra).ellipse([S * .03, S * .05, S * .97, S * .99], fill=150)
    out.paste((0, 0, 0, 255), (0, 0), sombra.filter(ImageFilter.GaussianBlur(S * .015)))
    d = ImageDraw.Draw(out)
    d.ellipse([S * .025, S * .025, S * .975, S * .975], fill=(11, 13, 18, 255))
    d.ellipse([S * .035, S * .035, S * .965, S * .965], fill=(201, 160, 72, 255))
    d.ellipse([S * .05, S * .05, S * .95, S * .95], fill=(60, 44, 20, 255))
    out.paste(arte, (0, 0), m)
    d.ellipse([S * .06, S * .06, S * .94, S * .94], outline=(240, 214, 140, 255), width=int(S * .006))
    return out.resize((n, n), Image.LANCZOS)


def main():
    L = pecas(); tmp = tempfile.mkdtemp()
    for c in L: c['png'] = os.path.join(tmp, c['id'] + '.png')
    lista = os.path.join(tmp, 'l.json'); json.dump(L, open(lista, 'w'), ensure_ascii=False)
    js = os.path.join(tmp, 's.js')
    open(js, 'w').write("""const {chromium}=require('playwright');const L=require(process.argv[2]);(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1536,height:2048}});
await p.goto('file://'+process.argv[3]);await p.waitForFunction(()=>window.PRONTO);
for(const c of L){await p.evaluate(D=>window.montar(D),c);await p.waitForTimeout(80);
 await p.screenshot({path:c.png,omitBackground:true,clip:{x:0,y:0,width:c.w,height:c.h}});}
await b.close();})();""")
    subprocess.run(['node', js, lista, os.path.join(MOLDE, 'mesa_carta.html')], check=True)
    fr = lambda b, W, H: [round(b[0] / W, 4), round(b[1] / H, 4), round(b[2] / W, 4), round(b[3] / H, 4)]
    man = {'invasao': {}, 'esperanca': {}, 'verso': {}, 'distrito': {}, 'torre': {}, 'jornada': {}, 'tela': {}}
    for c in L:
        img = Image.open(c['png'])
        if c['grupo'] == 'distrito':
            img = cantos(img, 40); salvar(img, c['id'], (('alta', 1536), ('jogo', 768), ('mao', 384)))
            man['distrito'][c['id']] = {'nome': c['nome'], 'vida': c['vida'], 'proporcao': '1536×1024', **{k: fr(b, 1536, 1024) for k, b in DIST_S.items()}}
        else:
            img = cantos(img, 72); salvar(img, c['id'], (('alta', 1360), ('jogo', 680), ('mao', 340)))
            man[c['grupo']][c['id']] = {'nome': c['nome']} | ({'distrito': c['distrito']} if c.get('distrito') else {})
    for i in ('torre_balestra', 'torre_muralha_reforcada', 'torre_tenda_de_parlamento'):
        f = ficha(os.path.join(ART, i + '.png')); salvar(f, i, (('ficha', 512), ('mao', 256)))
        man['torre'][i] = {'arquivo': f'ficha/{i}.webp (512) e mao/{i}.webp (256)'}
    for i in ('ferreiro', 'guilda', 'mercado_da_estrada', 'taverna', 'poco_fundo'):
        f = ficha(os.path.join(ART, 'jornada_' + i + '.png')); salvar(f, 'jornada_' + i, (('ficha', 512), ('mao', 256)))
        man['jornada']['jornada_' + i] = {'arquivo': f'ficha/jornada_{i}.webp (512) e mao/jornada_{i}.webp (256)'}
    for i in ('tabuleiro', 'mapa_jornada', 'vitoria', 'derrota'):
        salvar(cobrir(os.path.join(ART, i + '.png'), 1170, 2532), i, (('tela', 1170), ('jogo', 585)))
        man['tela'][i] = {'arquivo': f'tela/{i}.webp (1170×2532) e jogo/{i}.webp (585)'}
    man['tela']['tabuleiro']['zonas'] = {'nota': 'A estrada fica no terço de cima (Campo, Muralha, Portão de cima para baixo), Valderren no quarto de baixo; o meio é escuro e livre para as peças.'}
    man['nota'] = ('Cartas 1360×2048 (alta, jogo 680, mao 340) com cantos transparentes. Distritos deitados, 1536×1024 (alta, jogo 768, mao 384), '
                   'com as caixas livres em fração [x0,y0,x1,y1]: vida (losangos: Integridade 4 + 2 por ponto de Defesa; 6, ou 8 na Muralha; regra de 05/12/2026), bastiao1 e bastiao2. '
                   'Torres e medalhões: redondos, fundo transparente, 512 e 256 px. Telas em pé 1170×2532, sem texto: o jogo escreve por cima.')
    json.dump(man, open(os.path.join(SAIDA, 'manifesto_mesa.json'), 'w'), ensure_ascii=False, indent=1)
    print('ok', len(L))


if __name__ == '__main__':
    main()

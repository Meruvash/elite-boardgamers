# Vídeo promocional das cartas, feito só em código (sem gerador de IA, sem crédito).
# Vertical 1080x1920, 30 fps, sem áudio (a música entra no app da rede social).
# Uso: python3 video_promo.py <saida.mp4>
import math, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

AQ = os.path.dirname(os.path.abspath(__file__))
ART = os.path.join(AQ, '..', 'arte')
FONTES = os.environ.get('FONTES', '/tmp/claude-0/-home-user/1bd268eb-ce9d-5160-9d7c-11fd64734d13/scratchpad/fontes')
W, H, FPS = 1080, 1920, 30
SAIDA = sys.argv[1] if len(sys.argv) > 1 else 'arcvalion_promo.mp4'

F = lambda n, s: ImageFont.truetype(os.path.join(FONTES, n), s)
TIT = F('BarlowCondensed-ExtraBold.ttf', 190)
SUB = F('BarlowCondensed-SemiBold.ttf', 64)
ROT = F('BarlowCondensed-ExtraBold.ttf', 54)
ITA = F('SourceSerif4-Italic.ttf', 52)
OURO = (232, 196, 110)

# arquivo da carta, ilustração, tipo, frase de destaque do efeito, moldura
CARTAS = [('11_lamina', 'lamina_de_aluguel', 'ESPADA', 'ESPADA +3 · RÁPIDA', 'espada_b'),
          ('12_grito', 'grito_de_guerra', 'ESPADA', 'ESPADA +4 · DERRUBA FORTIFICAÇÕES', 'espada_b'),
          ('13_escudo', 'escudo_da_muralha', 'ESPADA', 'DEFESA +3 · RECUPERA 2 DE VIDA', 'espada_b'),
          ('14_conversa', 'conversa_ao_pe_do_fogo', 'PALAVRA', 'GANHE A CONFIANÇA DO VULTO', 'palavra_b'),
          ('15_promessa', 'a_promessa_cumprida', 'PALAVRA', 'URGÊNCIA +2 · VALOR +2', 'palavra_b'),
          ('16_mapa', 'mapa_das_brumas', 'PALAVRA', 'OLHE AS BRUMAS ANTES DE AGIR', 'palavra_b'),
          ('17_carga', 'carga_ao_portao', 'ESPADA', 'ESPADA +5 NO PORTÃO', 'espada_b'),
          ('18_aperto', 'aperto_de_mao_no_portao', 'PALAVRA', 'FECHE O ACORDO · +1 ESPERANÇA', 'palavra_b')]
NOMES = {'11_lamina': 'Lâmina de Aluguel', '12_grito': 'Grito de Guerra', '13_escudo': 'Escudo da Muralha',
         '14_conversa': 'Conversa ao Pé do Fogo', '15_promessa': 'A Promessa Cumprida', '16_mapa': 'Mapa das Brumas',
         '17_carga': 'Carga ao Portão', '18_aperto': 'Aperto de Mão no Portão'}
import json
CAIXAS = {q: json.load(open(os.path.join(AQ, f'caixas_{q}.json'))) for q in ('espada_b', 'palavra_b')}
SO = os.environ.get('CENAS')            # ex.: CENAS=2 para gerar só um trecho na conferência
quer = lambda n: not SO or str(n) in SO.split(',')
CW = 760                                    # largura da carta na tela
CH = int(CW * 2048 / 1360)


def ease(t): t = max(0, min(1, t)); return 1 - (1 - t) ** 3
def inout(t): t = max(0, min(1, t)); return t * t * (3 - 2 * t)


def carta(caminho, w=CW):
    return Image.open(caminho).convert('RGBA').resize((w, int(w * 2048 / 1360)), Image.LANCZOS)


def fundo(caminho, escuro=0.45, blur=18):
    im = Image.open(caminho).convert('RGB')
    s = max(W * 1.25 / im.width, H * 1.25 / im.height)
    im = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
    if blur: im = im.filter(ImageFilter.GaussianBlur(blur))
    return Image.blend(im, Image.new('RGB', im.size, (8, 10, 18)), escuro)


def kenburns(im, t, z0=1.0, z1=1.12):
    z = z0 + (z1 - z0) * t
    w, h = int(W * 1.25 / z), int(H * 1.25 / z)
    x, y = (im.width - w) // 2, (im.height - h) // 2
    return im.crop((x, y, x + w, y + h)).resize((W, H), Image.BILINEAR)


FAIXA = Image.new('RGBA', (W, H), (0, 0, 0, 0))
for _y in range(1480, H):
    ImageDraw.Draw(FAIXA).line((0, _y, W, _y), fill=(6, 6, 10, min(235, int((_y - 1480) * 1.6))))
VINH = Image.new('L', (W, H), 0)
d = ImageDraw.Draw(VINH)
for i in range(60):
    d.rectangle((i * 9, i * 16, W - i * 9, H - i * 16), fill=int(255 * (1 - i / 60) ** 2 * 0.85))
VINH = VINH.filter(ImageFilter.GaussianBlur(60))


def vinheta(img):
    return Image.composite(Image.new('RGB', (W, H), (0, 0, 0)), img, VINH)


def texto(img, s, fonte, y, cor=(245, 236, 214), alfa=1.0, sombra=True):
    if alfa <= 0: return
    camada = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    dd = ImageDraw.Draw(camada)
    w = dd.textlength(s, font=fonte)
    if sombra: dd.text(((W - w) / 2 + 4, y + 5), s, font=fonte, fill=(0, 0, 0, 200))
    dd.text(((W - w) / 2, y), s, font=fonte, fill=cor + (255,))
    if alfa < 1: camada.putalpha(camada.split()[3].point(lambda v: int(v * alfa)))
    img.alpha_composite(camada)


def colar(base, im, cx, cy, ang=0, esc=1.0, alfa=1.0, sombra=True):
    if esc != 1: im = im.resize((max(1, int(im.width * esc)), max(1, int(im.height * esc))), Image.BILINEAR)
    if ang: im = im.rotate(ang, Image.BICUBIC, expand=True)
    if alfa < 1: im = im.copy(); im.putalpha(im.split()[3].point(lambda v: int(v * alfa)))
    x, y = int(cx - im.width / 2), int(cy - im.height / 2)
    if sombra:
        sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); sh.putalpha(im.split()[3].point(lambda v: int(v * 0.55)))
        sh = sh.filter(ImageFilter.GaussianBlur(22))
        base.alpha_composite(sh, (x + 18, y + 30)) if 0 <= x + 18 and 0 <= y + 30 else base.paste(sh, (x + 18, y + 30), sh)
    if x >= 0 and y >= 0 and x + im.width <= base.width and y + im.height <= base.height:
        base.alpha_composite(im, (x, y))
    else:
        base.paste(im, (x, y), im)


def cenas():
    enc = os.path.join(ART, 'cartas', 'encaixe')
    # 1. Abertura (0 a 3,2 s)
    bg = fundo(os.path.join(ART, 'monstros', '01_entidade_dos_olhos.png'), 0.35, 0)
    n = int(3.2 * FPS) if quer(1) else 0
    for f in range(n):
        t = f / n
        img = vinheta(kenburns(bg, t, 1.0, 1.15)).convert('RGBA')
        texto(img, 'ARCVALION', TIT, 700, OURO, ease((t - 0.15) / 0.3))
        texto(img, 'A cidade caiu nas Brumas.', ITA, 930, alfa=ease((t - 0.4) / 0.25))
        texto(img, 'Os mercadores ficaram.', ITA, 1005, alfa=ease((t - 0.6) / 0.25))
        if t > 0.9: img = Image.blend(img, Image.new('RGBA', (W, H), (0, 0, 0, 255)), (t - 0.9) / 0.1)
        yield img
    # 2. As cartas, uma a uma, com destaques (8 x 3 s): entra, aproxima na arte, desce ao efeito, sai
    seg = int(3.0 * FPS)
    BASE = CW / 1360
    for k, (arq, ilu, tipo, frase, quadro) in enumerate(CARTAS):
        if not quer(2): break
        bg = fundo(os.path.join(ART, 'ilustracoes', ilu + '.png'))
        cheia = Image.open(os.path.join(enc, arq + '.png')).convert('RGBA')
        c = carta(os.path.join(enc, arq + '.png'))
        Bx = CAIXAS[quadro]
        ax0, ay0, ax1, ay1 = Bx['arte']; tx0, ty0, tx1, ty1 = Bx['texto']
        # câmera: (escala, foco x, foco y) em coordenadas da carta
        K0 = (BASE, 680, 1024)
        K1 = (min(W * 0.92 / (ax1 - ax0), 1.0), (ax0 + ax1) / 2, (ay0 + ay1) / 2)
        K2 = (min(W * 0.9 / (tx1 - tx0), 0.9), (tx0 + tx1) / 2, (ty0 + ty1) / 2 - 40)
        lado = 1 if k % 2 == 0 else -1
        cor = OURO if tipo == 'ESPADA' else (150, 214, 226)
        for f in range(seg):
            t = f / seg
            img = vinheta(kenburns(bg, t)).convert('RGBA')
            e = ease(t / 0.13); sai = inout((t - 0.88) / 0.12)
            if t < 0.17 or t > 0.84:          # entrada e saída: carta inteira girando
                cx = W / 2 + lado * (1 - e) * 700 - lado * sai * 900
                colar(img, c, cx, 860, lado * (1 - e) * 14 - lado * sai * 10)
                texto(img, tipo, ROT, 1640, cor, e * (1 - sai))
                yield img; continue
            # aproxima na arte (0,17–0,45), desce ao efeito (0,45–0,74), volta (0,74–0,84)
            if t < 0.45: a, b, u = K0, K1, inout((t - 0.17) / 0.12)
            elif t < 0.74: a, b, u = K1, K2, inout((t - 0.45) / 0.12)
            else: a, b, u = K2, K0, inout((t - 0.74) / 0.10)
            s, fx, fy = (a[i] + (b[i] - a[i]) * u for i in range(3))
            cy_tela = 860
            im = cheia.resize((int(1360 * s), int(2048 * s)), Image.BILINEAR)
            x, y = int(W / 2 - fx * s), int(cy_tela - fy * s)
            img.paste(im, (x, y), im)
            img.alpha_composite(FAIXA)          # faixa escura embaixo para as legendas não brigarem com o texto da carta
            if 0.55 < t < 0.76:               # foco no efeito: escurece o resto e acende a moldura dourada
                g = ease((t - 0.55) / 0.06) * (1 - inout((t - 0.72) / 0.04))
                r = (x + tx0 * s - 16, y + ty0 * s - 16, x + tx1 * s + 16, y + ty1 * s + 16)
                sombra_ = Image.new('RGBA', (W, H), (0, 0, 0, int(200 * g)))
                ImageDraw.Draw(sombra_).rounded_rectangle(r, 24, fill=(0, 0, 0, 0))
                img.alpha_composite(sombra_)
                brilho = Image.new('RGBA', (W, H), (0, 0, 0, 0)); bd = ImageDraw.Draw(brilho)
                pulso = 0.75 + 0.25 * math.sin(f * 0.5)
                bd.rounded_rectangle(r, 28, outline=(255, 226, 140, int(255 * g * pulso)), width=14)
                halo = brilho.filter(ImageFilter.GaussianBlur(18))
                img.alpha_composite(halo); img.alpha_composite(halo); img.alpha_composite(brilho)
                texto(img, frase, ROT, 1690, cor, g)
            elif 0.24 < t < 0.47:            # na arte: o nome da carta
                g = ease((t - 0.24) / 0.06) * (1 - inout((t - 0.43) / 0.04))
                texto(img, NOMES[arq], SUB, 1690, (245, 236, 214), g)
            texto(img, f'{k + 1} / 8', SUB, 1780, alfa=0.6)
            yield img
    # 3. Melhorias encaixadas (6 s)
    mel = os.path.join(ART, 'cartas', 'melhorias')
    frente = carta(os.path.join(enc, '01_golpe.png'))
    verso = carta(os.path.join(enc, 'vigia_dos_mil_olhos.png'))
    m_sup = [carta(os.path.join(mel, 'lamina_do_ferreiro_' + l + '.png')) for l in ('frente', 'verso')]
    m_inf = [carta(os.path.join(mel, 'a_porta_aberta_' + l + '.png')) for l in ('frente', 'verso')]
    bg = fundo(os.path.join(ART, 'ilustracoes', 'mapa_das_brumas.png'), 0.6)
    n = int(6.4 * FPS) if quer(3) else 0
    for f in range(n):
        t = f / n
        img = vinheta(kenburns(bg, t)).convert('RGBA')
        cy = 900
        if t < 0.55:            # frente: as duas melhorias entram por trás e encaixam
            a1, a2 = ease((t - 0.12) / 0.16), ease((t - 0.3) / 0.16)
            colar(img, m_sup[0], W / 2 + (1 - a1) * 520, cy, 0, 1, min(1, a1 * 3), False)
            colar(img, m_inf[0], W / 2 + (1 - a2) * 520, cy, 0, 1, min(1, a2 * 3), False)
            colar(img, frente, W / 2, cy, 0, 1, 1, True)
            texto(img, 'MELHORE SUAS CARTAS', ROT, 1650, OURO, ease(t / 0.12))
            texto(img, 'Espólio em cima, Preceito embaixo', ITA, 1730, alfa=ease((t - 0.1) / 0.12))
        else:                   # vira a carta: no verso, o Vulto também cresce
            v = (t - 0.55) / 0.45
            gira = inout(v / 0.25)
            lado = 0 if gira < 0.5 else 1
            sx = abs(1 - 2 * gira)
            pilha = Image.new('RGBA', (CW, CH), (0, 0, 0, 0))
            for im in (m_sup[lado], m_inf[lado], frente if lado == 0 else verso):
                pilha.alpha_composite(im)
            pilha = pilha.resize((max(2, int(CW * sx)), CH), Image.BILINEAR)
            colar(img, pilha, W / 2, cy, 0, 1, 1, True)
            texto(img, 'NO VERSO, O VULTO', ROT, 1650, OURO, ease((v - 0.25) / 0.15))
            texto(img, 'também fica mais forte', ITA, 1730, alfa=ease((v - 0.35) / 0.15))
        yield img
    # 4. Fecho: leque com as 8 cartas (4,4 s)
    bg = fundo(os.path.join(ART, 'monstros', '01_entidade_dos_olhos.png'), 0.6)
    pequenas = [carta(os.path.join(enc, a + '.png'), 430) for a, *_ in CARTAS]
    n = int(4.4 * FPS) if quer(4) else 0
    for f in range(n):
        t = f / n
        img = vinheta(kenburns(bg, t, 1.1, 1.0)).convert('RGBA')
        for i, c in enumerate(pequenas):
            a = ease((t - i * 0.03) / 0.3)
            alvo = (i - 3.5) * 9
            rad = math.radians(alvo * a)
            cx = W / 2 + math.sin(rad) * 900
            cy = 1080 + (1 - math.cos(rad)) * 900 + (1 - a) * 300
            colar(img, c, cx, cy, -alvo * a, 1, min(1, a * 2), True)
        texto(img, 'ARCVALION', TIT, 230, OURO, ease((t - 0.25) / 0.2))
        texto(img, 'Deck-building semi-cooperativo', SUB, 450, alfa=ease((t - 0.35) / 0.2))
        texto(img, 'Protótipo em teste', ITA, 1690, alfa=ease((t - 0.5) / 0.2))
        if t > 0.92: img = Image.blend(img, Image.new('RGBA', (W, H), (0, 0, 0, 255)), (t - 0.92) / 0.08)
        yield img


ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}',
                       '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20',
                       '-pix_fmt', 'yuv420p', '-movflags', '+faststart', SAIDA], stdin=subprocess.PIPE)
for i, fr in enumerate(cenas()):
    if os.environ.get('AMOSTRAS') and i % 45 == 0:
        fr.convert('RGB').resize((W // 3, H // 3)).save(os.path.join(os.environ['AMOSTRAS'], f'q{i:04d}.jpg'))
    ff.stdin.write(fr.convert('RGB').tobytes())
ff.stdin.close(); ff.wait()
print('ok', SAIDA)

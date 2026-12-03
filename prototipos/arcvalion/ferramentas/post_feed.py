# Post do feed (4:5): fundo da mesa de guerra + leque de cartas reais + título. Só código.
import math, os
from PIL import Image, ImageDraw, ImageFilter, ImageFont
AQ = os.path.dirname(os.path.abspath(__file__)); ART = os.path.join(AQ, '..', 'arte')
FON = os.environ.get('FONTES', '/tmp/claude-0/-home-user/1bd268eb-ce9d-5160-9d7c-11fd64734d13/scratchpad/fontes')
W, H = 1080, 1350
bg = Image.open(os.path.join(ART, 'ilustracoes', 'promo_mesa_feed.png')).convert('RGB')
s = max(W / bg.width, H / bg.height); bg = bg.resize((int(bg.width * s) + 1, int(bg.height * s) + 1), Image.LANCZOS)
bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H)).convert('RGBA')
# escurece o centro de leve para o texto e as cartas saltarem
m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).ellipse((90, 160, W - 90, H - 160), fill=110)
bg = Image.composite(Image.new('RGBA', (W, H), (10, 8, 14, 255)), bg, m.filter(ImageFilter.GaussianBlur(120)))
cartas = ['14_conversa', '17_carga', '12_grito', '15_promessa', '13_escudo']
cw = 330
for i, a in enumerate(cartas):
    c = Image.open(os.path.join(ART, 'cartas', 'encaixe', a + '.png')).convert('RGBA').resize((cw, int(cw * 2048 / 1360)), Image.LANCZOS)
    ang = (i - 2) * 11; r = math.radians(ang)
    cx = W / 2 + math.sin(r) * 760; cy = 880 + (1 - math.cos(r)) * 760
    c = c.rotate(-ang, Image.BICUBIC, expand=True)
    sh = Image.new('RGBA', c.size, (0, 0, 0, 0)); sh.putalpha(c.split()[3].point(lambda v: int(v * .6)))
    sh = sh.filter(ImageFilter.GaussianBlur(16))
    x, y = int(cx - c.width / 2), int(cy - c.height / 2)
    bg.paste(sh, (x + 14, y + 22), sh); bg.paste(c, (x, y), c)
d = ImageDraw.Draw(bg)
def t(s, f, y, cor):
    w = d.textlength(s, font=f); d.text(((W - w) / 2 + 4, y + 5), s, font=f, fill=(0, 0, 0, 210)); d.text(((W - w) / 2, y), s, font=f, fill=cor)
t('ARCVALION', ImageFont.truetype(os.path.join(FON, 'BarlowCondensed-ExtraBold.ttf'), 150), 250, (232, 196, 110))
t('Deck-building semi-cooperativo', ImageFont.truetype(os.path.join(FON, 'BarlowCondensed-SemiBold.ttf'), 54), 420, (245, 236, 214))
t('Protótipo em teste', ImageFont.truetype(os.path.join(FON, 'SourceSerif4-Italic.ttf'), 40), 1240, (245, 236, 214))
bg.convert('RGB').save(os.path.join(AQ, '..', 'promo', 'post_feed_mesa.jpg'), quality=92)
print('ok')

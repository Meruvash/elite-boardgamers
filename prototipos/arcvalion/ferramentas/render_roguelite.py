# Renderiza as cartas do roguelite (herói e Vultos) nas molduras do jogo de mesa.
# Uso: python3 ferramentas/render_roguelite.py [id ...]   (sem ids: todas)
# Saída: roguelite/cartas/{alta,jogo,mao}/<id>.webp e roguelite/cartas/manifesto.json
import json, os, re, subprocess, sys, tempfile
import numpy as np
from PIL import Image, ImageDraw

AQ = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQ)                      # prototipos/arcvalion
MOLDE = os.path.join(AQ, 'molde')
SAIDA = os.path.join(RAIZ, 'roguelite', 'cartas')
ARTE = os.path.join(RAIZ, 'arte')
WEBIMG = os.path.join(RAIZ, 'roguelite', 'web', 'img')

MOLDURA = {'lamina': 'espada', 'arauto': 'palavra', 'mercador': 'mercador'}
TIPO = {'golpe': 'Golpe', 'guarda': 'Guarda', 'palavra': 'Palavra', 'tecnica': 'Técnica'}
SOBE = {'lamina': '<b>+2 Fúria</b> por degrau', 'arauto': '<b>+1 Palavra</b> por degrau', 'mercador': '<b>+1 Crédito</b> por degrau'}
REPETE = '<b>+2 Defesa</b> por repetição'

# Vultos: os 6 da Estrada (motor.js) e os 15 do bestiário (roguelite/BESTIARIO.md)
ORIGEM_ANTIGOS = {'cinzento': '05_carnical_das_ruinas', 'uivante': '02_quimera', 'sentinela': '04_rei_coroado',
                  'brutamontes': '03_besta_de_chifres', 'vigia': '01_entidade_dos_olhos'}
BESTIARIO = [
    # id, nome, nível, rápido, palavra, regra, nota de origem
    ('kikimora', 'Kikimora', 'Comum', False, {'C': 2, 'U': 1}, '<b>Pesadelo:</b> ao entrar, põe 1 Pesadelo no seu descarte (custo 1, não faz nada, some ao ser jogado).', 'Espírito eslavo da casa e do pântano.'),
    ('rusalka', 'Rusalka', 'Comum', True, {'C': 2, 'M': 1}, '<b>Ciranda:</b> seu primeiro Golpe de cada turno custa +1.', 'Espírito eslavo das águas, que chama para a dança.'),
    ('estriga', 'Estriga', 'Comum', False, {'U': 2, 'M': 1}, '<b>Duas almas:</b> na primeira vez que cair, volta com 5 de Vida.', 'Morta-viva da Polônia e da Silésia.'),
    ('cavalo_dagua', "Cavalo-d'Água", 'Comum', False, {'M': 2, 'C': 1}, '<b>Pele que gruda:</b> enquanto estiver no Portão, cada Guarda que você jogar dá 2 de Defesa a menos.', 'Cavalo dos lagos da Escócia e da Irlanda.'),
    ('barrete_vermelho', 'Barrete Vermelho', 'Comum', False, {'U': 2, 'C': 1}, '<b>Barrete:</b> +1 Ataque a cada turno em que não ferir você.', 'Duende das torres da fronteira escocesa.'),
    ('cao_negro', 'Cão Negro', 'Comum', True, {'C': 1, 'U': 2}, '<b>Presságio:</b> enquanto estiver na fila, os outros Vultos têm +1 Ataque.', 'Cão das névoas da Ânglia Oriental.'),
    ('senhora_do_meio_dia', 'Senhora do Meio-Dia', 'Elite', False, {'U': 3, 'M': 1}, '<b>Pergunta do meio-dia:</b> se você encerrar o turno com mana sobrando, sofre +3.', 'Espírito eslavo dos campos ao meio-dia.'),
    ('leshy', 'Leshy, Senhor da Mata', 'Elite', False, {'C': 3, 'M': 1}, '<b>Trilha falsa:</b> a cada 2 turnos, embaralha a ordem da fila.', 'Guardião eslavo da floresta.'),
    ('vodianoi', 'Vodianói', 'Elite', False, {'M': 2, 'C': 2}, '<b>Afoga:</b> se você estiver com Defesa 0 quando ele atacar, sofre +4.', 'Espírito eslavo dos rios e lagos.'),
    ('besta_ladradora', 'Besta Ladradora', 'Elite', True, {'U': 3, 'C': 1}, '<b>Caçada sem fim:</b> se não cair em 4 turnos, foge (luta vencida, sem prêmio).', 'A caçada sem fim dos romances arturianos.'),
    ('gato_de_palug', 'Gato de Palug', 'Elite', False, {'M': 3, 'U': 1}, '<b>Garras:</b> ataca 2 vezes por turno.', 'O gato monstruoso das Tríades galesas.'),
    ('afanc', 'Afanc', 'Elite', False, {'C': 2, 'U': 2}, '<b>Invisível:</b> só pode receber Golpe depois que você jogar uma Técnica no turno.', 'O monstro do lago galês vencido por Peredur.'),
    ('twrch_trwyth', 'Twrch Trwyth', 'Chefe', False, None, '<b>Fuga pelas terras:</b> ao cair à metade da Vida, vai para o fim da fila e chama 2 Javalis.', 'O Javali-Rei de Culhwch e Olwen.'),
    ('zmei', 'Zmei', 'Chefe', False, None, '<b>Três cabeças:</b> ataca 3 vezes; a cada 20 de dano sofrido, perde uma cabeça.', 'O dragão das lendas eslavas.'),
    ('nuckelavee', 'Nuckelavee', 'Chefe', False, None, '<b>Bafo negro:</b> no fim de cada turno, 2 de dano que ignora Defesa.', 'O cavalo sem pele das Órcadas.'),
]
NUM_BEST = {'kikimora': '06', 'rusalka': '07', 'estriga': '08', 'cavalo_dagua': '09', 'barrete_vermelho': '10', 'cao_negro': '11',
            'senhora_do_meio_dia': '12', 'leshy': '13', 'vodianoi': '14', 'besta_ladradora': '15', 'gato_de_palug': '16',
            'afanc': '17', 'twrch_trwyth': '18', 'zmei': '19', 'nuckelavee': '20'}
PAL = {'C': 'Confiança', 'M': 'Valor', 'U': 'Urgência'}
NIVEL = {'Comum': 1, 'Elite': 2, 'Chefe': 3}
# deslocamento vertical do recorte da arte (0 = topo, 1 = base): artes em pé cortadas para a janela deitada
DESLOC = {'kikimora': .18, 'rusalka': .2, 'estriga': .22, 'cavalo_dagua': .15, 'barrete_vermelho': .2, 'cao_negro': .2,
          'senhora_do_meio_dia': .15, 'leshy': .2, 'vodianoi': .25, 'besta_ladradora': .25, 'gato_de_palug': .2, 'afanc': .2,
          'twrch_trwyth': .25, 'zmei': .2, 'nuckelavee': .25}


def motor():
    js = ("const A=require(process.argv[1]);console.log(JSON.stringify({C:A.CARTAS,K:A.CLASSES,V:A.VULTOS}))")
    out = subprocess.run(['node', '-e', js, os.path.join(RAIZ, 'roguelite', 'motor.js')], capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def comp(frame, caixas, arte, out, desloc=0.5):
    B = json.load(open(caixas))
    a = np.array(Image.open(frame).convert('RGB')).astype(float)
    m = np.clip(((np.minimum(a[..., 0], a[..., 2]) - a[..., 1]) - 60) / 120, 0, 1)
    x0, y0, x1, y1 = B['arte']; p = 6; w, h = x1 - x0 + 2 * p, y1 - y0 + 2 * p
    im = Image.open(arte).convert('RGB'); s = max(w / im.width, h / im.height)
    im = im.resize((int(im.width * s) + 1, int(im.height * s) + 1), Image.LANCZOS)
    ox = (im.width - w) // 2; oy = int((im.height - h) * desloc)
    bg = np.zeros_like(a); bg[y0 - p:y1 + p, x0 - p:x1 + p] = np.array(im.crop((ox, oy, ox + w, oy + h)))
    Image.fromarray((a * (1 - m[..., None]) + bg * m[..., None]).astype('uint8')).save(out)
    return B


def negrito(t):
    t = re.sub(r'^(Golpe[^:]*:)', r'<b>\1</b>', t)
    t = re.sub(r'(Força (\d+|igual[^.]*))', r'<b>\1</b>', t)
    t = re.sub(r'([+−-]?\d+ (de )?(Defesa|Crédito|Confiança|Valor|Urgência|Fúria|Vida|Palavra|de cada Palavra))', r'<b>\1</b>', t)
    t = re.sub(r'(Ímpeto \+\d+|Fúria ×2|Compre \d+ cartas?)', r'<b>\1</b>', t)
    return t


def arte_heroi(i):
    alta = os.path.join(ARTE, 'ilustracoes', 'roguelite', f'{i}.png')
    return alta if os.path.exists(alta) else os.path.join(WEBIMG, f'c_{i}.jpg')


def dados_herois(M):
    lista, vistos = [], set()
    for k, c in M['K'].items():
        ids = list(dict.fromkeys(c['baralho'] + c['premios'] + (c.get('catalogo') or [])))
        for i in ids:
            if i in vistos: continue
            vistos.add(i)
            d = M['C'][i]
            texto = d['texto']
            if i == 'mercenario': texto = f"Golpe: Força {d['forca']}."   # o texto do motor diz 7, a Força é 9
            origem = 'Balcão · ' + str(d['preco']) + ' Crédito' if i in (c.get('catalogo') or []) else ('Inicial' if i in c['baralho'] else 'Prêmio')
            sk = []
            if d['tipo'] == 'palavra':
                for p, n in (d.get('icones') or {}).items(): sk += [p] * n
            elif d['tipo'] == 'golpe': sk = ['E'] * (d.get('vezes') or 1)
            elif d['tipo'] == 'guarda': sk = ['D']
            elif d.get('credito'): sk = ['$']
            alc = {'golpe': 'Fila toda' if d.get('alvo') == 'fila' else 'Portão', 'palavra': 'Qualquer Vulto'}.get(d['tipo'], 'Você')
            lista.append(dict(kind='heroi', id=i, classe=c['nome'], moldura=MOLDURA[k], custo=d['custo'], nome=d['nome'],
                              fita=TIPO[d['tipo']].upper(), fitaSub=c['nome'], sk=sk[:3], tipo=f"{TIPO[d['tipo']]} · {c['nome']} · {origem}",
                              alcance=alc, texto=negrito(texto), sobe=SOBE[k], repete=REPETE, arte=arte_heroi(i)))
    for n, d in enumerate(lista, 1): d['n'] = f'{n:02d}/{len(lista)}'
    return lista


def palavra_txt(p):
    return ' · '.join(f'<b>{n}</b> {PAL[k]}' for k, n in p.items()) if p else 'Não ouve. Não negocia. Nunca vira Aliado.'


def dados_vultos(M):
    lista = []
    for i, v in M['V'].items():
        if i in ORIGEM_ANTIGOS: arte = os.path.join(ARTE, 'monstros', ORIGEM_ANTIGOS[i] + '.png')
        else: arte = os.path.join(WEBIMG, f'vulto_{i}.jpg')
        nivel = 'Chefe' if v.get('chefe') else ('Elite' if v['vida'] >= 13 else 'Comum')
        regra = []
        if v.get('rapido'): regra.append('<b>Rápido:</b> ataca também da segunda posição da fila.')
        if v.get('escudo'): regra.append(f"<b>Escudo {v['escudo']}:</b> todo Golpe nele perde {v['escudo']} de dano.")
        if v.get('regra'): regra.append(v['regra'].replace('Mil Olhos:', '<b>Mil Olhos:</b>'))
        if not regra: regra.append('<b>Da Estrada:</b> anda em bando e espera a vez de chegar ao Portão.')
        lista.append(dict(kind='vulto', id=i, nome=v['nome'], nivel=NIVEL[nivel], fita=nivel.upper(), fitaSub='rápido' if v.get('rapido') else 'da Estrada',
                          tipo='Vulto · Criatura da Cinza', tipoDir='Chefe: não negocia' if v.get('chefe') else 'Pode virar Aliado',
                          texto=''.join(f'<p>{r}</p>' for r in regra) + '<p class="fl">Veio da Cinza pela Estrada.</p>',
                          recompensa=f"<b>+{v.get('credito', 1)} Crédito</b> e um prêmio de carta.", palavra=palavra_txt(v.get('palavra')),
                          rodape=f'A Estrada · {nivel}', arte=arte, desloc=.35))
    for i, nome, nivel, rap, pal, regra, nota in BESTIARIO:
        arte = os.path.join(ARTE, 'monstros', 'bestiario', f'{NUM_BEST[i]}_{i}.png')
        extra = '<p><b>Rápido:</b> ataca também da segunda posição da fila.</p>' if rap else ''
        lista.append(dict(kind='vulto', id=i, nome=nome, nivel=NIVEL[nivel], fita=nivel.upper(), fitaSub='rápido' if rap else 'do folclore',
                          tipo='Vulto · Bestiário', tipoDir='Chefe: não negocia' if nivel == 'Chefe' else 'Pode virar Aliado',
                          texto=f'<p>{regra}</p>{extra}<p class="fl">{nota}</p>',
                          recompensa={'Comum': '<b>+1 Crédito</b> e um prêmio de carta.', 'Elite': '<b>+2 Crédito</b> e um prêmio raro.',
                                      'Chefe': '<b>+6 Crédito</b> e o fim do trecho.'}[nivel],
                          palavra=palavra_txt(pal), rodape=f'Bestiário · {nivel}', arte=arte, desloc=DESLOC.get(i, .3)))
    return lista


def cantos(img, raio=58):
    m = Image.new('L', img.size, 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, img.width - 1, img.height - 1], raio, fill=255)
    img = img.convert('RGBA'); img.putalpha(m); return img


def main():
    M = motor()
    cartas = dados_herois(M) + dados_vultos(M)
    if len(sys.argv) > 1: cartas = [c for c in cartas if c['id'] in sys.argv[1:]]
    tmp = tempfile.mkdtemp()
    caixas = {}
    for c in cartas:
        mol = c.get('moldura', 'vulto')
        fundo = os.path.join(tmp, f"f_{c['kind']}_{c['id']}.png")
        B = comp(os.path.join(MOLDE, f'{mol}_c.png'), os.path.join(MOLDE, f'caixas_{mol}_b.json'), c['arte'], fundo, c.get('desloc', .5))
        c['B'] = B; c['fundo'] = 'file://' + fundo; c['png'] = os.path.join(tmp, f"r_{c['kind']}_{c['id']}.png")
        caixas[mol] = B
    lista = os.path.join(tmp, 'cartas.json'); json.dump(cartas, open(lista, 'w'), ensure_ascii=False)
    js = os.path.join(tmp, 'shot.js')
    open(js, 'w').write("""const {chromium}=require('playwright');const L=require(process.argv[2]);(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1360,height:2048}});
await p.goto('file://'+process.argv[3]);await p.waitForFunction(()=>window.PRONTO);
for(const c of L){await p.evaluate(D=>window.montar(D),c);await p.waitForTimeout(80);await p.screenshot({path:c.png,omitBackground:true});}
await b.close();})();""")
    subprocess.run(['node', js, lista, os.path.join(MOLDE, 'rl_carta.html')], check=True, cwd=RAIZ)
    for t, w in (('alta', 1360), ('jogo', 680), ('mao', 340)): os.makedirs(os.path.join(SAIDA, t), exist_ok=True)
    man_path = os.path.join(SAIDA, 'manifesto.json')
    man = json.load(open(man_path)) if os.path.exists(man_path) else {'heroi': {}, 'vulto': {}}
    for c in cartas:
        img = cantos(Image.open(c['png']))
        for t, w in (('alta', 1360), ('jogo', 680), ('mao', 340)):
            im = img if w == 1360 else img.resize((w, round(2048 * w / 1360)), Image.LANCZOS)
            im.save(os.path.join(SAIDA, t, f"{c['id']}.webp"), quality=88 if t == 'alta' else 84, method=6)
        rel = lambda k: [round(c['B'][k][0] / 1360, 4), round(c['B'][k][1] / 2048, 4), round(c['B'][k][2] / 1360, 4), round(c['B'][k][3] / 2048, 4)]
        if c['kind'] == 'vulto':
            man['vulto'][c['id']] = {'nome': c['nome'], 'nivel': c['fita'].title(), 'vida': rel('vida'), 'ataque': rel('ataque')}
        else:
            man['heroi'][c['id']] = {'nome': c['nome'], 'classe': c['classe']}
    man['nota'] = ('Caixas em fração da carta [x0, y0, x1, y1]. As cartas de Vulto saem com os círculos de Vida e Ataque vazios: '
                   'o jogo escreve os números vivos por cima. Proporção 1360×2048 (63×95 mm).')
    json.dump(man, open(man_path, 'w'), ensure_ascii=False, indent=1)
    print('ok', len(cartas))


if __name__ == '__main__':
    main()

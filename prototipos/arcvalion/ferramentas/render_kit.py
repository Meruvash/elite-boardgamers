# Renderiza o kit do Teste 1 (kit/cartas.py) para o jogo digital: frente do mercador, verso de Vulto,
# melhorias e o Rei-Cinza, com os entalhes dos encaixes furados.
# Uso: python3 ferramentas/render_kit.py [id ...]   Saída: roguelite/kit_web/{alta,jogo,mao}/ e manifesto.json
import json, os, subprocess, sys, tempfile, unicodedata
from PIL import Image, ImageDraw

AQ = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(AQ)
MOLDE = os.path.join(AQ, 'molde'); SAIDA = os.path.join(RAIZ, 'roguelite', 'kit_web')
ILU = os.path.join(RAIZ, 'arte', 'ilustracoes'); MELH = os.path.join(RAIZ, 'arte', 'cartas', 'melhorias')
sys.path.insert(0, MOLDE); sys.path.insert(0, os.path.join(RAIZ, 'kit'))
import cartas as K
from cartas_expansao import EXPANSAO   # expansão "Degraus e Muralhas" (04/12/2026), mesma oferta
from cartas_etapa3 import ETAPA3   # Etapa 3 "Sangue Frio e Língua Afiada" (04/12/2026), mesma oferta
from cartas_custo_alto import CUSTO_ALTO   # custo 4 a 7 (05/12/2026), energia que cresce
OFERTA = K.OFERTA + EXPANSAO + ETAPA3 + CUSTO_ALTO
from cartas_exclusivas import EXCLUSIVAS   # dadas por conquista (05/12/2026), fora da oferta
from encaixes import recortar, SLOTS, D as FUNDO_ENTALHE
from render_roguelite import comp

slug = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower().replace('-', ' ')) if c.isalnum() or c == ' ').replace(' ', '_').replace('__', '_')
# moldura de cada frente (a mesma das cartas já impressas em arte/cartas/encaixe/)
MOLD = {'golpe_de_guarda': 'espada', 'golpe_de_guarda_2': 'espada', 'investida': 'espada', 'carrocas_em_barricada': 'espada', 'tregua_armada': 'espada',
        'palavra_mansa': 'palavra', 'o_espelho_do_amanha': 'palavra', 'proposta_selada': 'palavra',
        'ouvir_nas_tavernas': 'mercador', 'bolsa_de_viagem': 'mercador', 'vicio_medo_de_insistir': 'mercador',
        'lamina_de_aluguel': 'espada', 'grito_de_guerra': 'espada', 'escudo_da_muralha': 'espada',
        'conversa_ao_pe_do_fogo': 'palavra', 'a_promessa_cumprida': 'palavra', 'mapa_das_brumas': 'mercador',
        'golpe_do_cacador': 'espada', 'carga_ao_portao': 'espada', 'a_palavra_do_cacador': 'palavra', 'aperto_de_mao_no_portao': 'palavra'}
CAMINHO = {'espada': 'Espada', 'palavra': 'Palavra', 'mercador': 'Mercador'}
GRUPOS = (('Inicial', K.INICIAIS), ('Guardião', K.GUARDIAO), ('Vigia-Mor', K.VIGIAMOR),
          ('Comum', [x for x in OFERTA if x[0]['rar'] == 'comum']), ('Incomum', [x for x in OFERTA if x[0]['rar'] == 'incomum']),
          ('Rara', [x for x in OFERTA if x[0]['rar'] == 'rara']), ('Exclusiva', EXCLUSIVAS))
NV = {'f': ('FRACO', ''), 'F': ('FORTE', '')}
TIPO_OBJ = {'Preço': 'Preço', 'Confiança': 'Confiança', 'Autoridade': 'Autoridade', 'Prazo': 'Prazo'}


def arte(nome):
    p = os.path.join(ILU, nome + '.png')
    if os.path.exists(p): return p
    for pasta in ('kit', 'oferta', 'expansao', 'etapa3', 'exclusivas', 'custo_alto'):
        p = os.path.join(ILU, pasta, nome + '.png')
        if os.path.exists(p): return p
    return p   # ainda não gerada: só falha se a carta for renderizada


def frente(f, grupo, n, total):
    i = f.get('id') or slug(f['nome'].replace(':', ''))
    m = f.get('molde') or MOLD[i]
    ap = f['ap']
    return dict(kind='frente', id=i, mold=m, arte=arte(slug(f['nome'].replace(':', ''))), c=f['custo'], nm=f['nome'], s=f['vel'], e=f['elem'], r=f['alc'], x=f['ef'],
                ap=ap[1] if ap else '—', apc=ap[0] if ap else None, ar=f['ar'][1], arc=f['ar'][0],
                tipo=f"Ação · {CAMINHO[m]} · {grupo}", rar=f.get('rar'), rod=f"{grupo} · {n:02d}/{total}")


def verso(v, id_frente, grupo):
    i = id_frente + '_vulto'
    nivel, forca = v['nv'][0], v['nv'][1]
    tx = ''
    if v.get('habil'): tx += f"<p>{v['habil']}</p>"
    if v['pal']:
        tx += f"<p class=\"obj\">“{v['obj']}”</p><p class=\"fl\">Objeção de {v['tipo']}</p>"
        esp = f"Lutar custa <b>1 Prestígio</b>. Vencer: <b>{v['esp']}</b>."
        cam, rod = 'Espada ou Palavra', f"Se a Cinza o tomar: {v['caido']} (Ataque {v['caido_atk']})"
        fam = 'Pessoa'
    else:
        if not v.get('habil'): tx += '<p class="fl">A Cinza o criou. Não há o que negociar.</p>'
        esp = f"<b>{v['esp']}</b>."
        cam, rod, fam = 'só Espada', f'Criatura da Cinza · Nível {nivel}', 'Criatura da Cinza'
    return dict(kind='vulto', id=i, mold='vulto', arte=arte(slug(v['nome'])), desloc=.4, nivel=nivel, nome=v['nome'],
                fita=NV[forca][0], fitaSub=f'nível {nivel} · {grupo}', tipo=f'Vulto · {fam}', caminho=cam, texto=tx, esp=esp,
                pal=v['pal'] and {k: v['pal'][k] for k in ('C', 'V', 'U') if k in v['pal']}, social=(v.get('social') or '') + '.',
                palTxt='Não ouve. Não negocia. Nunca vira Aliado.', rod=rod, vida=v['vida'], ataque=v['atk'], familia=fam)


def rei():
    R = K.REI
    return dict(kind='vulto', id='rei_cinza', mold='vulto', arte=os.path.join(RAIZ, 'arte', 'monstros', '04_rei_coroado.png'), desloc=.3,
                nivel='★', nome=R['nome'], fita='CHEFE', fitaSub='a última onda', tipo='Vulto · Chefe', caminho='Espada ou Palavra',
                texto=''.join(f'<p>{r}</p>' for r in R['regras'][:3]), esp='Cai quando a Vida zera. Vida: <b>' + R['vida'] + '</b>.',
                pal=None, palTxt='Rendição: <b>Confiança 3, Valor 4 e Urgência 4 por jogador</b>. Quem conseguir: <b>+5 Prestígio</b>.',
                rod='Ataque ' + R['atk'], sem_entalhe=True)


def chefe(C, elite=False):
    a = os.path.join(ILU, 'chefes', C['id'] + '.png')
    if C.get('arte'): a = os.path.join(RAIZ, 'arte', 'monstros', C['arte'] + '.png')
    return dict(kind='vulto', id=C['id'], mold='vulto', arte=a if os.path.exists(a) else arte(C['id']), desloc=.4, nivel='★', nome=C['nome'], fita='ELITE' if elite else 'GUARDIÃO',
                fitaSub=f"elite · descida" if elite else ('profundeza 5' if C['dificuldade'] == 'final' else f"dificuldade {C['dificuldade']}"), tipo='Vulto · ' + ('Elite' if elite else 'Chefe') + ' da Descida', caminho='Espada ou Palavra' if C['pal'] else 'só Espada',
                texto=''.join(f'<p>{r}</p>' for r in C['regras'] + [K.REVIDE]) + f'<p class="obj">“{C["fala"]}”</p>',
                esp='Cai quando a Vida zera.', pal=C['pal'], social='Rendição: ' + ('ela' if elite else 'o guardião') + ' deixa você passar.',
                palTxt='Não ouve. Não negocia. Só cai pela Espada.', rod=('Elite' if elite else 'Chefe') + ' da Descida', vida=C['vida'], ataque=C['atk'], familia='Elite' if elite else 'Chefe', sem_entalhe=True)


def dados():
    L = []
    for grupo, lst in GRUPOS:
        for n, (f, v) in enumerate(lst, 1):
            a = frente(f, grupo, n, len(lst))
            if grupo == 'Exclusiva': a.update(exclusiva=True, rod='Exclusiva · só para 7')
            L.append(a); L.append(verso(v, a['id'], grupo))
    L.append(rei())
    L += [chefe(C) for C in K.CHEFES + [K.REI_DESCIDA]] + [chefe(C, True) for C in K.ELITES]
    L += [subchefe(C) for C in K.SUBCHEFES]
    L.append(sombra_de_treino())
    return L


def subchefe(C):
    # Subchefes da Descida (pedido da sessão do jogo, 05/12/2026): 2 por Profundeza, no andar 3, caem pela Espada ou pela Palavra.
    c = chefe(dict(C, dificuldade=C['prof'] + 1))
    a = os.path.join(ILU, 'subchefes', C['id'] + '.png')
    if os.path.exists(a): c['arte'] = a
    c.update(fita='SUBCHEFE', fitaSub=f"profundeza {C['prof'] + 1}", tipo='Vulto · Subchefe da Descida', rod='Subchefe da Descida',
             familia='Subchefe', caminho='Espada ou Palavra', social='Rendição: o subchefe deixa você passar.')
    return c


def sombra_de_treino():
    # Chefe só do tutorial digital (pedido da sessão do jogo, 04/12/2026; especificação em mesa/TREINO.md).
    # Não é carta do jogo físico: não entra em K.CHEFES.
    C = dict(id='sombra_de_treino', nome='Sombra de Treino', dificuldade='treino', vida=30, atk=3, pal=None,
             regras=['<b>Boneco do pátio:</b> a Névoa entrou no espantalho de treino da guarda. Serve para aprender a lutar.'],
             fala='Bata. Eu aguento. É para isso que sirvo.')
    c = chefe(C)
    c.update(arte=os.path.join(ILU, 'tutorial', 'sombra_de_treino.png'), fita='TREINO', fitaSub='tutorial', tipo='Vulto · Treino',
             rod='Só no tutorial', familia='Chefe')
    return c


def cantos(img, raio=72):
    m = Image.new('L', img.size, 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, img.width - 1, img.height - 1], raio, fill=255)
    img = img.convert('RGBA'); img.putalpha(m); return img


def salvar(img, nome):
    for t, w in (('alta', 1360), ('jogo', 680), ('mao', 340)):
        os.makedirs(os.path.join(SAIDA, t), exist_ok=True)
        im = img if w == 1360 else img.resize((w, round(2048 * w / 1360)), Image.LANCZOS)
        im.save(os.path.join(SAIDA, t, nome + '.webp'), quality=88 if t == 'alta' else 84, method=6)


def fr(b): return [round(b[0] / 1360, 4), round(b[1] / 2048, 4), round(b[2] / 1360, 4), round(b[3] / 2048, 4)]


def main():
    cartas = dados()
    so = [x for x in sys.argv[1:] if not x.startswith('--')]; so_mel = '--melhorias' in sys.argv
    if so_mel: cartas = []
    elif so: cartas = [c for c in cartas if c['id'] in so or c['id'].replace('_vulto', '') in so]
    tmp = tempfile.mkdtemp()
    for c in cartas:
        fundo = os.path.join(tmp, f"f_{c['id']}.png")
        c['B'] = comp(os.path.join(MOLDE, f"{c['mold']}_c.png"), os.path.join(MOLDE, f"caixas_{c['mold']}_b.json"), c['arte'], fundo, c.get('desloc', .5))
        c['fundo'] = 'file://' + fundo; c['png'] = os.path.join(tmp, f"r_{c['id']}.png")
    lista = os.path.join(tmp, 'cartas.json'); json.dump(cartas, open(lista, 'w'), ensure_ascii=False)
    out = os.path.join(tmp, 'pal.json'); js = os.path.join(tmp, 'shot.js')
    open(js, 'w').write("""const {chromium}=require('playwright');const fs=require('fs');const L=require(process.argv[2]);(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1360,height:2048}});
await p.goto('file://'+process.argv[3]);await p.waitForFunction(()=>window.PRONTO);const P={};
for(const c of L){P[c.id]=await p.evaluate(D=>window.montar(D),c);await p.waitForTimeout(80);await p.screenshot({path:c.png,omitBackground:true});}
fs.writeFileSync(process.argv[4],JSON.stringify(P));await b.close();})();""")
    P = {}
    if cartas:
        subprocess.run(['node', js, lista, os.path.join(MOLDE, 'kit_carta.html'), out], check=True, cwd=RAIZ)
        P = json.load(open(out))
    mp = os.path.join(SAIDA, 'manifesto.json')
    man = json.load(open(mp)) if os.path.exists(mp) else {}
    man.setdefault('cartas', {}); man.setdefault('melhorias', {})
    W = FUNDO_ENTALHE
    for c in cartas:
        img = Image.open(c['png'])
        lado = 'dir' if c['kind'] == 'frente' else 'esq'
        img = cantos(img) if c.get('sem_entalhe') else recortar(img, lado)
        salvar(img, c['id'])
        x0, x1 = (1360 - W, 1360) if lado == 'dir' else (0, W)
        e = {'nome': c.get('nm') or c['nome'], 'lado': 'frente' if c['kind'] == 'frente' else 'vulto'}
        if c.get('rar'): e['raridade'] = c['rar']
        if not c.get('sem_entalhe'):
            e['encaixe_sup'] = fr([x0, SLOTS['sup'][0], x1, SLOTS['sup'][1]]); e['encaixe_inf'] = fr([x0, SLOTS['inf'][0], x1, SLOTS['inf'][1]])
        if c['kind'] == 'vulto':
            e.update(vida_base=c.get('vida'), ataque_base=c.get('ataque'), familia=c.get('familia', 'Chefe'),
                     vida=fr(c['B']['vida']), ataque=fr(c['B']['ataque']), marcas=fr([290, 940, 1060, 1100]),
                     palavra={k: fr(b) for k, b in (P.get(c['id']) or {}).items()})
            if c['id'].endswith('_vulto'): e['frente'] = c['id'][:-6]
        else:
            e['vulto'] = c['id'] + '_vulto'
        man['cartas'][c['id']] = e
    if not so or so_mel:   # melhorias: já renderizadas de cartas.py (ferramentas: molde3/render_melhorias.py), mesmo tamanho da carta
        from espolios_expansao import ESPOLIOS_NOVOS
        for m in K.MELHORIAS + ESPOLIOS_NOVOS:
            s = slug(m['nome'])
            for face in ('frente', 'verso'):
                salvar(Image.open(os.path.join(MELH, f'{s}_{face}.png')).convert('RGBA'), f'{s}_{face}')
            man['melhorias'][s] = {'nome': m['nome'], 'tipo': m['tipo'], 'encaixe': m['enc'], 'custo': m['custo'], 'texto': m['texto'],
                                   'vulto_ganha': K.VULTO_GANHA[m['vu']][0]}
    man['nota'] = ('Caixas em fração da carta [x0, y0, x1, y1], proporção 1360×2048 (63×95 mm). Os entalhes dos encaixes saem furados '
                   '(transparentes): a melhoria é uma imagem do mesmo tamanho da carta, posta ATRÁS dela, e a aba aparece pelo entalhe '
                   '(frente da melhoria atrás da frente da carta, verso atrás do verso). No verso de Vulto, os círculos de Vida e Ataque '
                   'saem vazios: o jogo escreve os números vivos. "palavra" traz a caixa de cada ícone (C Confiança, V Valor, U Urgência), '
                   'com a quantidade pedida já impressa ao lado; "marcas" é a faixa livre para progresso e Fortificação.')
    json.dump(man, open(mp, 'w'), ensure_ascii=False, indent=1)
    print('ok', len(cartas))


if __name__ == '__main__':
    main()

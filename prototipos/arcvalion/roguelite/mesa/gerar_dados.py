# Gera dados_kit.js a partir da fonte única das cartas do jogo de mesa (kit/cartas.py).
# Uso (desta pasta): python3 -I gerar_dados.py
import json, os, re, sys, unicodedata
KIT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'kit')
sys.path.insert(0, KIT)
import cartas as K  # noqa: E402

def slug(s):
    s = unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '_', s).strip('_')

def frente(f, origem):
    d = dict(f); d['id'] = f.get('id') or slug(f['nome']); d['origem'] = origem
    d['ap'] = list(f['ap']) if f.get('ap') else None
    d['ar'] = list(f['ar']) if f.get('ar') else None
    return d

try:
    import espolios_expansao as KE  # Espólios novos e texto digital dos antigos (kit/espolios_expansao.py)
    _jm = {slug(m['nome']) for m in K.MELHORIAS}
    ESP_NOVOS = [dict(m, id=slug(m['nome']), novo=True) for m in KE.ESPOLIOS_NOVOS if slug(m['nome']) not in _jm]
    for m in K.MELHORIAS:
        if slug(m['nome']) in KE.TEXTO_DIGITAL: m['texto_fisico'] = m['texto']; m['texto'] = KE.TEXTO_DIGITAL[slug(m['nome'])]
except ImportError:
    ESP_NOVOS = []
cartas = []
try:
    import cartas_expansao as KX  # expansão "Degraus e Muralhas" (kit/cartas_expansao.py)
    _ja = {slug(f['nome']) for f, v in getattr(K, 'OFERTA', [])}
    EXP = [(dict(f, expansao=True), v) for f, v in KX.EXPANSAO if slug(f['nome']) not in _ja]
except ImportError:
    EXP = []
try:
    import cartas_etapa3 as K3  # Etapa 3 de PROFUNDIDADE.md (kit/cartas_etapa3.py); só entra no jogo quando a arte chegar (campo 'arte')
    _ja3 = _ja | {slug(f['nome']) for f, v in EXP}
    EXP = EXP + [(dict(f, expansao=True, etapa3=True), v) for f, v in K3.ETAPA3 if slug(f['nome']) not in _ja3]
except ImportError:
    pass
try:
    import cartas_custo_alto as KCA  # custos 4 a 7 (kit/cartas_custo_alto.py; energia que cresce por turno, 05/12/2026); só entram com a arte
    _jaA = {slug(f['nome']) for f, v in EXP}
    EXP = EXP + [(dict(f, expansao=True, etapa3=True, alto=True), v) for f, v in KCA.CUSTO_ALTO if slug(f['nome']) not in _jaA]
except ImportError:
    pass
try:
    import cartas_exclusivas as KXC  # cartas dadas por conquista (kit/cartas_exclusivas.py); nunca entram em oferta
    EXC = [(dict(f, exclusiva=True), v) for f, v in KXC.EXCLUSIVAS]
except ImportError:
    EXC = []
for lista, origem in ((K.INICIAIS, 'inicial'), (K.GUARDIAO, 'guardiao'), (K.VIGIAMOR, 'vigiamor'), (getattr(K, 'OFERTA', []), 'oferta'), (EXP, 'oferta'), (EXC, 'exclusiva')):
    for f, v in lista:
        c = frente(f, origem); c['vulto'] = v
        # arte já renderizada e copiada para a mesa? (sem ela, o jogo mostra a carta em texto)
        c['arte'] = all(os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cartas', t, n + '.webp')) for t in ('mao', 'jogo') for n in (c['id'], c['id'] + '_vulto'))
        # versão de leitura para celular (mesma moldura e fontes, caixa de texto maior), quando o render das cartas já a entregou
        c['leitura'] = os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cartas', 'leitura', c['id'] + '.webp'))
        cartas.append(c)
dados = dict(
    fonte='prototipos/arcvalion/kit/cartas.py',
    cartas=cartas,
    reserva=K.RESERVA,
    invasao=[dict(id=slug(n), nome=n, distrito=d, efeito=e) for n, d, e in K.INVASAO],
    distritos=[dict(id=slug(n), nome=n, bonus=b, defesa=df, teste=t) for n, b, df, t in K.DISTRITOS],
    esperanca=[dict(id=slug(n), nome=n, efeito=e) for n, e in K.ESPERANCA],
    # REGRA DO AUTOR (04/12/2026): nada entra no jogo sem arte. 'arte' diz se a imagem já está na mesa.
    melhorias=[dict(m, arte=os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cartas', 'mao', m['id'] + '_frente.webp'))) for m in [dict(m, id=slug(m['nome'])) for m in K.MELHORIAS] + ESP_NOVOS],
    rei=K.REI,
    vulto_ganha={k: v[0] for k, v in K.VULTO_GANHA.items()},
    regra_encaixe=K.REGRA_ENCAIXE,
    chefes=getattr(K, 'CHEFES', []),
    elites=getattr(K, 'ELITES', []),
    # subchefes (05/12/2026): 'arte' diz se a carta já chegou (cartas/mao e cartas/jogo/<id>.webp); sem ela, o subchefe não entra
    subchefes=[dict(c, arte=all(os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cartas', t, c['id'] + '.webp')) for t in ('mao', 'jogo'))) for c in getattr(K, 'SUBCHEFES', [])],
    # ilustrações dos dilemas que já chegaram (mesa/img/dilemas/<id>.webp); a tela só mostra imagem para estes
    eventos_arte=sorted(f[:-5] for f in os.listdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'img', 'eventos')) if f.endswith('.webp')),
    # mapas temáticos de cada Profundeza (05/12/2026): mesa/img/descida/mesa_<lugar>.webp (fundo da luta) e chao_<lugar>.webp (chão do tabuleiro animado)
    mapas_arte=sorted(f[:-5] for f in os.listdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'img', 'descida')) if f.endswith('.webp') and f.startswith(('mesa_', 'chao_'))),
    dilemas_arte=sorted(f[:-5] for f in os.listdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'img', 'dilemas')) if f.endswith('.webp')),
)
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dados_kit.js')
with open(out, 'w', encoding='utf-8') as f:
    f.write('// GERADO por gerar_dados.py a partir de kit/cartas.py. Não edite à mão.\n')
    f.write('(function (G) { G.KIT_DADOS = ' + json.dumps(dados, ensure_ascii=False, indent=1) + ';\n')
    f.write("  if (typeof module !== 'undefined') module.exports = G.KIT_DADOS; })(typeof globalThis !== 'undefined' ? globalThis : this);\n")
print(len(cartas), 'cartas;', len(dados['melhorias']), 'melhorias;', [c['id'] for c in cartas])

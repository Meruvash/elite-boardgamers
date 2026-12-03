# Gera kit_teste1.html (folhas A4, cartas 63x88 mm, 3x3) a partir de cartas.py
import cartas as K

IC = {'E': '⚔', 'C': '♥', 'M': '◎', 'U': '⧗'}
NV = {'1f': '1 fraco', '1F': '1 forte', '2f': '2 fraco', '2F': '2 forte', '3f': '3 fraco', '3F': '3 forte'}
SIMB = {'C': '♥', 'V': '◎', 'U': '⧗'}


def ent(lado, enc, conteudo='', cls=''):
    return f"<div class='ent {lado} {enc} {cls}'>{conteudo}</div>"


def pal(p):
    return ' '.join(f'<span class="ic {k}">{SIMB[k]} {n}</span>' for k, n in p.items())


def frente(f, tag):
    if f['ap']:
        ap = f"<div class='fx ap'><b>Apoio · {f['ap'][0]} ação</b>{f['ap'][1]}</div>"
    else:
        ap = "<div class='fx ap'><b>Apoio</b>—</div>"
    ar = f"<div class='fx ar'><b>Ardil · {f['ar'][0]} ação</b>{f['ar'][1]}</div>"
    vel = 'RÁPIDA' if f['vel'] == 'R' else 'LENTA'
    elem = ''.join(IC[e] for e in f['elem'])
    return (f"<div class='c m'><div class='hd'><span class='lac'>{f['custo']}</span><span class='nm'>{f['nome']}</span>"
            f"<span class='vel {f['vel']}'>{vel}</span></div>"
            f"<div class='tp'>{tag} · {elem}<span>Alcance: {f['alc']}</span></div><div class='tx'>{f['ef']}</div>"
            f"<div class='fxs'>{ap}{ar}</div><div class='ft'>Arcvalion · Teste 1</div>"
            + ent('dir', 'sup', 'cortar', 'corte') + ent('dir', 'inf', 'cortar', 'corte') + "</div>")


def vulto(v):
    if v['pal']:
        pw = (f"<div class='pw'><b>Palavra</b> {pal(v['pal'])}<i>“{v['obj']}” ({v['tipo']})</i>"
              f"<div>Vencer: {v['social']}.</div></div>")
        cai = f"<div class='cai'>Se cair: <b>{v['caido']}</b> (só Espada, Ataque {v['caido_atk']})</div>"
        esp = f"Lutar custa 1 Prestígio. Vencer: {v['esp']}."
    else:
        pw = "<div class='pw'><b>Palavra</b> não negocia</div>"
        cai = ''
        esp = f"Vencer: {v['esp']}."
    hb = f"<div class='hb'>{v['habil']}</div>" if v.get('habil') else ''
    forca = 'FORTE' if v['nv'][1] == 'F' else 'FRACO'
    return (f"<div class='c v'><div class='hd'><span class='lac'>{v['nv'][0]}</span><span class='nm'>{v['nome']}</span>"
            f"<span class='vel F'>{forca}</span></div>"
            f"<div class='tp'>Vulto · {v['fam']} · nível {NV[v['nv']]}</div>"
            f"<div class='st'><span class='vd'>{v['vida']}<small>VIDA</small></span>"
            f"<span class='at'>{v['atk']}<small>ATAQUE</small></span></div>"
            f"<div class='tx sm'><div class='es'><b>Espada</b> {esp}</div>{pw}{hb}</div>{cai}"
            f"<div class='ft'>Vulto · verso</div>"
            + ent('esq', 'sup', 'cortar', 'corte') + ent('esq', 'inf', 'cortar', 'corte') + "</div>")


def simples(cls, titulo, tag, corpo, rod='Arcvalion · Teste 1'):
    return (f"<div class='c {cls}'><div class='hd'><span class='nm s'>{titulo}</span></div><div class='tp'>{tag}</div>"
            f"<div class='tx'>{corpo}</div><div class='ft'>{rod}</div></div>")


def folhas(cards, verso=None):
    out = []
    for i in range(0, len(cards), 9):
        g = cards[i:i + 9]
        out.append('<section class="pg">' + ''.join(g) + '</section>')
        if verso:
            b = verso[i:i + 9] + ['<div class="c x"></div>'] * (9 - len(g))
            linhas = [b[j:j + 3][::-1] for j in range(0, 9, 3)]  # espelhado para frente e verso pela borda longa
            out.append('<section class="pg">' + ''.join(sum(linhas, [])) + '</section>')
    return ''.join(out)


P = []


def bloco(t, txt):
    P.append(f'<section class="capa"><h2>{t}</h2><p>{txt}</p></section>')


mer = ([(f, 'Inicial · Arauto', v) for f, v in K.INICIAIS]
       + [(f, 'Ofício de Guardião · 3 Crédito', v) for f, v in K.GUARDIAO]
       + [(f, 'Ofício de Vigia-Mor · 4 Crédito', v) for f, v in K.VIGIAMOR])
bloco('Cartas do mercador (20)', 'Frente e verso. Imprima frente e verso pela borda longa, ou imprima as duas folhas e cole. '
      'A folha de verso já vem espelhada.')
P.append(folhas([frente(f, t) for f, t, _ in mer], [vulto(v) for _, _, v in mer]))

SIMBK = {'E': '⚔', 'C': '♥', 'M': '◎', 'U': '⧗', 'T': '★', 'D': '⚄', 'S': '⛨', 'R': '↔', 'O': '👁', 'G': '¢', 'F': '+'}


def ent(lado, enc, conteudo='', cls=''):
    return f"<div class='ent {lado} {enc} {cls}'>{conteudo}</div>"


def mel_frente(m):
    outro = 'inf' if m['enc'] == 'sup' else 'sup'
    mod = ' '.join(f"{n}{SIMBK[k]}" for n, k in m['fr'])
    vtx = K.VULTO_GANHA[m['vu']][0]
    cls = 'eo' if m['tipo'] == 'Espólio' else 'pr'
    return (f"<div class='c ml {cls}'><div class='hd'><span class='nm s'>{m['nome']}</span><span class='lac'>{m['custo']}</span></div>"
            f"<div class='tp'>{m['tipo']} · encaixe {'superior' if m['enc'] == 'sup' else 'inferior'}</div>"
            f"<div class='tx'>{m['texto']}<p><i>Verso, para o Vulto: {vtx}.</i></p></div><div class='ft'>Custo em Crédito no canto</div>"
            + ent('dir', m['enc'], mod, 'mod ' + m['cor']) + ent('dir', outro, 'cortar', 'corte') + '</div>')


def mel_verso(m):
    outro = 'inf' if m['enc'] == 'sup' else 'sup'
    vtx = K.VULTO_GANHA[m['vu']][0]
    cls = 'eo' if m['tipo'] == 'Espólio' else 'pr'
    return (f"<div class='c ml {cls}'><div class='hd'><span class='nm s'>{m['nome']}</span></div><div class='tp'>Melhoria · verso</div>"
            f"<div class='tx'>O Vulto desta carta ganha <b>{vtx}</b>.<p><i>{K.REGRA_ENCAIXE}</i></p></div><div class='ft'>Vale quando a carta volta às Brumas</div>"
            + ent('esq', m['enc'], vtx.replace(' ', '<br>'), 'mod v' + m['vu']) + ent('esq', outro, 'cortar', 'corte') + '</div>')


mel = [mel_frente(m) for m in K.MELHORIAS]
melv = [mel_verso(m) for m in K.MELHORIAS]
bloco('Melhorias (18)', 'Modelo do Unstoppable: a melhoria fica dentro do sleeve, entre a carta do mercador e a do Vulto, e aparece pelos '
      'entalhes. Espólio no encaixe superior, Preceito no inferior, no máximo 1 de cada por carta. Recorte as áreas marcadas '
      '"cortar" nas cartas do mercador, nos Vultos e nas melhorias.')
P.append(folhas(mel, melv))

inv = [simples('iv', n, f'Invasão · ataca: {d}', (t or 'Onda comum.') + f'<div class="big">{d}</div>') for n, d, t in K.INVASAO]
dis = [simples('di', n, 'Distrito' + (' · Teste 1' if u else ' · reserva'),
               f'Integridade: 2 + jogadores (solo: 3)<br>Defesa: {df}<br>Bastiões: 2<br><br><b>Bônus:</b> {b}')
       for n, b, df, u in K.DISTRITOS]
esp = [simples('ep', n, 'Esperança · 1 a cada 4', t) for n, t in K.ESPERANCA]
rei = [simples('rc', K.REI['nome'], 'Chefe final',
               f"<b>Vida:</b> {K.REI['vida']}<br><b>Ataque:</b> {K.REI['atk']}" + ''.join(f'<p>{r}</p>' for r in K.REI['regras']))]
bloco('Mesa (23)', 'Invasão (8), Distritos (8), Esperança (6) e Rei-Cinza (1). Um lado só.')
P.append(folhas(inv + dis + esp + rei))
if K.RESERVA: bloco(f'Reserva ({len(K.RESERVA)})', 'Vultos reescalados para trocar versos depois do primeiro teste.')
if K.RESERVA: P.append(folhas([vulto(v) for v in K.RESERVA]))

cas = [simples('ca', f'{c} · {m}', f'Casa · selo de {sel} · {papel}', u) for c, sel, m, papel, u in K.CASAS]
eco = [simples('ec', t, 'Economia das Casas · Teste 2', x) for t, x in K.ECONOMIA]
bloco('Teste 2: Economia das Casas (10)', '6 Casas e 4 cartas de regra. Use as fichas de matéria-prima e uma trilha de produção de 0 a 4 por Casa.')
P.append(folhas(cas + eco))

CSS = open('kit.css').read()
doc = ('<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Arcvalion Teste 1</title>'
       '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800'
       '&family=Barlow+Semi+Condensed:ital,wght@0,600;0,700;0,800;1,700&family=Source+Serif+4:ital,wght@0,400;0,700;1,400&display=swap">'
       f'<style>{CSS}</style></head><body>{"".join(P)}</body></html>')
open('kit_teste1.html', 'w').write(doc)
print('cartas no kit:', len(mer) + len(mel) + len(inv) + len(dis) + len(esp) + 1, '+ reserva', len(K.RESERVA))

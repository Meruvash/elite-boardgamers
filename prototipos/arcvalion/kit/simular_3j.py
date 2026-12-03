# Simulação grosseira de uma partida de 3 jogadores (robôs) para testar "Mandar o Vulto" e a Disputa.
# Base: o pacote das 4 regras aprovado (mão volta no fim da rodada, subir de Posto não seca a mão,
# Rei-Cinza é a última onda, falha na Espada custa 1 ou 2). Simplificações: cada jogador tem 1 Distrito
# (Integridade 3) e explora 1 Vulto por rodada no próprio Campo; sem torres, melhorias, Ardil nem Casas.
# A cidade perde se 2 dos 3 Distritos caírem ou se um mercador cair. Se o Rei-Cinza cair, vence quem tem mais Prestígio.
#
# Chaves (variáveis de ambiente):
#   MANDA=0|1|2   0 desligado; 1 robô prudente (só manda se a cidade está bem); 2 afoito (manda sempre que pode)
#   DISPUTA=0|1   1 = qualquer um ataca Vulto em qualquer Distrito; 1º em dano leva a Recompensa, 2º leva 1 Prestígio
#   ESTANDARTE=0|1  2 de Prestígio no fim para quem venceu mais Vultos
#   SOLTA=0|1     soltar Vulto no próprio Distrito (regra já testada no solo)
import os, random, statistics as st, sys
from collections import Counter
import cartas as K

E = lambda k, d: int(os.environ.get(k, d))
MANDA, DISPUTA, ESTAND, SOLTA = E('MANDA', 0), E('DISPUTA', 0), E('ESTANDARTE', 0), E('SOLTA', 0)
REL = E('REL', 8)   # rodada em que o Rei-Cinza entra (versão equilibrada para 3 jogadores: 7)
INTEG, QUEDA, REIV = E('INTEG', 3), E('QUEDA', 2), E('REIV', 24)   # calibração da partida-base
ONDA = E('ONDA', 3)   # quantos jogadores exploram por rodada (3 = todos; 1 = um, em rodízio)
MLIM, MDANO = E('MLIM', 0), E('MDANO', 1)   # freios: 1 Vulto mandado vivo por jogador; Vulto mandado ataca o Distrito (1) ou só saqueia (0)
QUEM = [int(x) for x in os.environ.get('QUEM', '0,1,2').split(',')]   # quais jogadores usam Mandar o Vulto
DCUSTO = E('DCUSTO', 0)   # ações a mais para atacar Vulto no Distrito de outro jogador
ROTA = E('ROTA', 0)   # 1 = o primeiro jogador muda a cada rodada
MORIGEM = E('MORIGEM', 0)   # 0 = o Vulto mandado sai da mão (ameaça nova); 1 = desvia um Vulto do Campo do próprio Distrito
ESTILO = os.environ.get('ESTILO', 'D,D,D').split(',')   # por jogador: D = dados como hoje; F = Firme (sem dados); O = Ousado (dados com Façanha e Revés)
FTAB = [int(x) for x in os.environ.get('FTAB', '1,1,2').split(',')]   # Firme: pontos garantidos por degrau da Vigília (Sentinela, Guardião, Vigia-Mor)
OREVMODO = os.environ.get('OREVMODO', 'um')   # Revés: 'um' = cada 1 natural custa Vida; 'zero' = nenhum acerto custa Vida
INSIST = E('INSIST', 0)   # Ousado: pode rolar de novo os dados que erraram; se nenhum acertar, Revés
ORPRES = E('ORPRES', 0)   # Revés também custa este Prestígio
INSMIN = E('INSMIN', 1)   # o robô Ousado só insiste com pelo menos este número de dados errados
FACHIT = E('FACHIT', 1)   # Façanha: o 20 natural vale este número de acertos a mais
# Duelo (estilo U, inspirado na batalha do Andromeda's Edge): o Vulto rola d20 iguais ao nível; vence o maior dado único
UCRED, UMAX, UMIRA, UCONS, UREV = E('UCRED', 1), E('UMAX', 6), E('UMIRA', 5), E('UCONS', 1), E('UREV', 1)
UREI = E('UREI', 3)   # dados do Rei-Cinza no Duelo
UK = os.environ.get('UK', 'nv')   # dados do Vulto no Duelo: 'nv' (nível), 'atk' (Ataque, cresce quando ele avança) ou 'nv1' (nível + 1)
UFAC1 = E('UFAC1', 0)   # Façanha só uma vez: vencer com um 20 natural
UMUR = E('UMUR', 0)   # +1 dado no Duelo quando o Vulto está no seu Distrito e você tem Muralha erguida
OFI = E('OFI', 1)   # 0 = ninguém recruta Ofício
PINI, PS = E('PINI', 0), E('PS', 1)   # Posto inicial; PS=0: não sobe pelo fim das Brumas
PROD = [int(x) for x in os.environ.get('PROD', '').split(',') if x]   # todos sobem de nível no começo destas rodadas
PVIT = [int(x) for x in os.environ.get('PVIT', '').split(',') if x]   # sobe de Posto ao vencer este número de Vultos
UGAN, UPRECO, UCOMPRA = E('UGAN', 0), E('UPRECO', 1), E('UCOMPRA', 9)   # UGAN>0: vencer o Duelo vale UGAN acertos fixos; preço do dado comprado; máximo de dados comprados
OPRES, OREVES = E('OPRES', 1), E('OREVES', 1)   # Ousado: Prestígio por 20 natural; Vida perdida se nenhum dado acertar
MCARTA = E('MCARTA', 0)   # cartas da mão descartadas para desviar
MPREMIO = os.environ.get('MPREMIO', 'nv')   # prêmio de quem mandou: 'nv' (nível do Vulto) ou um número fixo
N = 3
R = random.Random(int(sys.argv[1]) if len(sys.argv) > 1 else 7)
FR = {'Golpe de Guarda': ('E', 2, 1, 1), 'Investida': ('E', 4, 2, 2), 'Carroças em Barricada': ('E', 1, 1, 1),
      'Trégua Armada': ('E', 1, 1, 1), 'Palavra Mansa': ('P', 1.35, 1, 1), 'O Espelho do Amanhã': ('P', 2, 1, 1),
      'Proposta Selada': ('P', 2, 2, 2), 'Ouvir nas Tavernas': ('P', 1, 1, 1), 'Bolsa de Viagem': ('$', 2, 0, 1),
      'Vício: Medo de Insistir': ('-', 0, 1, 0), 'Lâmina de Aluguel': ('E', 3, 1, 1), 'Grito de Guerra': ('E', 4, 2, 2),
      'Escudo da Muralha': ('E', 1, 1, 1), 'Conversa ao Pé do Fogo': ('P', 3, 1, 1), 'A Promessa Cumprida': ('P', 4, 2, 2),
      'Mapa das Brumas': ('P', 2, 1, 1), 'Golpe do Caçador': ('E', 4, 1, 2), 'Carga ao Portão': ('E', 5, 2, 2),
      'A Palavra do Caçador': ('P', 4, 1, 1), 'Aperto de Mão no Portão': ('P', 4, 2, 2)}


def carta(f, v): return dict(fr=f['nome'], v=v)


def novo_vulto(c, dono_dist, quem_mandou=None):
    v = c['v']
    need = v['vida'] if v['pal'] is None else sum(v['pal'].values())
    return dict(c=c, need=need, path='E' if v['pal'] is None else 'P', atk=v['atk'], prog=0, nv=int(v['nv'][0]),
                dist=dono_dist, mandou=quem_mandou, idade=0, dano={})


def jogo():
    J = []
    for i in range(N):
        ini = [carta(f, v) for f, v in K.INICIAIS]; R.shuffle(ini)
        ofi = {1: [carta(f, v) for f, v in K.GUARDIAO], 2: [carta(f, v) for f, v in K.VIGIAMOR]}
        for l in ofi.values(): R.shuffle(l)
        J.append(dict(mao=ini[:3], brumas=ini[3:], desc=[], posto=PINI, cr=0, vida=10, pres=0, vit=0, ofi=ofi, esp=0))
    integ = [INTEG] * N; mur = [0] * N                     # Muralhas (2 Crédito cada, até 2 por Distrito; cada uma tira 2 de dano)
    estrada = [[[], [], []] for _ in range(N)]           # por Distrito: Campo, Muralha, Portão
    acamp = [[] for _ in range(N)]
    desl = R.randrange(N)                               # sorteia quem começa e quem explora primeiro
    rei = None; rodada = 0; mandados = 0; lider6 = None; derrubou = 0
    vivos = lambda d: estrada[d][0] + estrada[d][1] + estrada[d][2] + acamp[d]

    def tentar(p, j, alvo, acoes, boss=False):
        path = 'E' if boss else alvo['path']
        ops = [c for c in j['mao'] if FR[c['fr']][0] == path and FR[c['fr']][2] <= acoes]
        if not ops and path == 'P':                     # Palavra sem carta: troca para a Espada
            v = alvo['c']['v']; alvo['path'] = path = 'E'; alvo['need'] = v['vida']; alvo['prog'] = 0
            ops = [c for c in j['mao'] if FR[c['fr']][0] == 'E' and FR[c['fr']][2] <= acoes]
        if not ops: return None, 0
        c = max(ops, key=lambda c: FR[c['fr']][1]); _, val, cost, _ = FR[c['fr']]
        j['mao'].remove(c); j['desc'].append(c)
        nd = 2 + j['posto']; est = ESTILO[p]
        bonus = FTAB[j['posto']] if est == 'F' else (0.6 * nd if est == 'U' else 0.35 * nd)
        falta = alvo['need'] - alvo['prog'] - val - bonus
        ref = sorted([x for x in j['mao'] if FR[x['fr']][0] != '-'], key=lambda x: FR[x['fr']][3], reverse=True)
        soma = 0; nref = 0
        for x in ref[:2]:
            if falta - soma <= 0.3: break
            nref += 1; soma += FR[x['fr']][3]; j['mao'].remove(x); j['desc'].append(x)
        if est == 'F':
            dado = FTAB[j['posto']]
        elif est == 'U':
            extra = 0                                   # compra de dados: 1 Crédito por dado, até UMAX dados (guarda 2 para a Muralha)
            if UCRED:
                livre = j['cr'] - (2 if mur[p] < 2 else 0)
                extra = max(0, min(livre // UPRECO, UMAX - nd, UCOMPRA)); j['cr'] -= extra * UPRECO
            n = min(UMAX, nd + extra + (UMUR if (not boss and alvo['dist'] == p and mur[p] > 0) else 0))
            mira = nref   # Mira = reforços jogados (0 a 2)
            meu = [R.randint(1, 20) for _ in range(n)]
            meu = [R.randint(1, 20) if x <= UMIRA * mira else x for x in meu]   # Mira: rola de novo uma vez os dados baixos
            k = UREI if boss else (alvo['atk'] if UK == 'atk' else alvo['nv'] + (1 if UK == 'nv1' else 0))
            dele = sorted((R.randint(1, 20) for _ in range(k)), reverse=True)
            a, b = sorted(meu, reverse=True), dele
            venceu = None
            for x, y in zip(a, b):
                if x != y: venceu = x > y; break
            if venceu is None: venceu = len(a) > len(b) if len(a) != len(b) else None
            j['pres'] += OPRES * ((1 if venceu and 20 in meu else 0) if UFAC1 else meu.count(20))
            if venceu:
                dado = UGAN if UGAN else sum(1 for x in meu if x > b[0])   # vitória: UGAN fixo, ou 1 acerto por dado acima do maior do Vulto
            else:
                dado = 0
                if venceu is False:
                    j['pres'] = max(0, j['pres'] - UREV)          # Revés
                    if UCONS and j['desc']: R.shuffle(j['desc']); j['mao'].append(j['desc'].pop())   # consolo de quem perde: 1 carta
        else:
            rol = [R.randint(1, 20) for _ in range(nd)]
            dado = sum(1 for x in rol if x <= 7)   # 7 de 20 faces servem à trilha = 35% de acerto
            if est == 'O':
                dado += FACHIT * rol.count(20)         # Façanha: o 20 natural vale 1 acerto a mais
                j['pres'] += OPRES * rol.count(20)
                if INSIST:
                    erros = sum(1 for x in rol if x > 7 and x != 20)
                    if erros >= INSMIN and alvo['need'] - alvo['prog'] - val - soma - dado > 0:   # ainda falta: insiste
                        rol2 = [R.randint(1, 20) for _ in range(erros)]
                        novo = sum(1 for x in rol2 if x <= 7) + FACHIT * rol2.count(20); j['pres'] += OPRES * rol2.count(20)
                        dado += novo
                        if novo == 0: j['vida'] -= OREVES; j['pres'] = max(0, j['pres'] - ORPRES)
                else:
                    j['vida'] -= OREVES * (rol.count(1) if OREVMODO == 'um' else (dado == 0))   # Revés
        ganho = val + soma + dado
        alvo['prog'] += ganho
        if not boss: alvo['dano'][p] = alvo['dano'].get(p, 0) + ganho
        if alvo['prog'] >= alvo['need']: return True, cost
        if path == 'E': j['vida'] -= (2 if boss or alvo['atk'] >= 4 else 1)
        return False, cost

    def vencido(a, matador):
        d = a['dist']
        for l in estrada[d] + [acamp[d]]:
            if a in l: l.remove(a)
        ordem = sorted(a['dano'], key=lambda q: -a['dano'][q]) if DISPUTA else [matador]
        primeiro = ordem[0] if DISPUTA else matador
        jg = J[primeiro]
        jg['pres'] += a['nv'] + (1 if a['mandou'] is not None and a['mandou'] != primeiro else 0)
        jg['cr'] += a['nv']; jg['vit'] += 1; jg['esp'] += 1
        if jg['vit'] in PVIT: jg['posto'] = min(2, jg['posto'] + 1)
        J[matador]['mao'].append(a['c'])                 # a carta volta para a mão de quem venceu
        if DISPUTA and len(ordem) > 1: J[ordem[1]]['pres'] += 1

    while rodada < 24:
        rodada += 1
        if rodada in PROD:
            for jj in J: jj['posto'] = min(2, jj['posto'] + 1)
        for p in ([(rodada + desl + k) % N for k in range(N)] if ROTA else [(desl + k) % N for k in range(N)]):
            j = J[p]; acoes = 3; d = p; j['cr'] += 2           # crescimento: +2 Crédito, como no solo
            for c in [c for c in j['mao'] if FR[c['fr']][0] == '$']: j['mao'].remove(c); j['desc'].append(c); j['cr'] += 2
            # Soltar o Vulto no próprio Distrito
            if SOLTA and j['mao'] and not rei and not any(x['mandou'] == p and x['dist'] == p for x in vivos(p)):
                c = min(j['mao'], key=lambda c: (novo_vulto(c, p)['need'], FR[c['fr']][1])); x = novo_vulto(c, p, p)
                forca = sum(sorted([FR[o['fr']][1] + FR[o['fr']][3] for o in j['mao'] if o is not c and FR[o['fr']][0] == x['path']], reverse=True)[:2])
                if forca >= x['need'] - 1:
                    j['mao'].remove(c); estrada[p][0].append(x)
                    for _ in range(2):
                        if j['desc']: R.shuffle(j['desc']); j['mao'].append(j['desc'].pop())
            # Mandar o Vulto no Distrito de quem tem Prestígio igual ou maior (custa 1 ação)
            meu_vivo = any(x['mandou'] == p and x['dist'] != p for q in range(N) for x in vivos(q))
            pode = (bool(estrada[p][0]) and len(j['mao']) >= MCARTA + 1) if MORIGEM else bool(j['mao'])
            if MANDA and p in QUEM and not rei and pode and acoes >= 2 and not (MLIM and meu_vivo):
                alvos = [q for q in range(N) if q != p and J[q]['pres'] >= j['pres'] and integ[q] > 0]
                cidade_ok = sum(1 for i in integ if i <= 0) == 0 and sum(len(vivos(q)) for q in range(N)) <= 5
                if alvos and (MANDA == 2 or (cidade_ok and max(J[q]['pres'] for q in alvos) > j['pres'])):
                    q = max(alvos, key=lambda q: (J[q]['pres'], R.random()))   # empate: sorteio
                    if MORIGEM:                             # desvia o Vulto mais forte do próprio Campo (não pode o que você soltou)
                        ops = [x for x in estrada[p][0] if x['mandou'] != p] or estrada[p][0]
                        x = max(ops, key=lambda x: x['need']); estrada[p][0].remove(x)
                        x['dist'] = q; x['mandou'] = p; x['idade'] = 0; x['dano'] = {}; estrada[q][0].append(x)
                        for _ in range(MCARTA):                 # paga o desvio com a carta mais fraca da mão
                            c = min(j['mao'], key=lambda c: FR[c['fr']][1] + FR[c['fr']][3]); j['mao'].remove(c); j['desc'].append(c)
                    else:
                        c = max(j['mao'], key=lambda c: (novo_vulto(c, q)['need'] - 2 * FR[c['fr']][1]))
                        j['mao'].remove(c); estrada[q][0].append(novo_vulto(c, q, p))
                    acoes -= 1; mandados += 1
            # combate: o próprio Distrito primeiro (Portão antes); com Disputa, depois o Vulto mais fraco de qualquer um
            guard = 0
            while acoes > 0 and guard < 10:
                guard += 1
                if rei and not any(vivos(q) for q in range(N)):
                    r, cost = tentar(p, j, rei, acoes, True); acoes -= cost
                    if r: return fim(J, True, rodada, mandados, lider6, derrubou)
                    if r is None: break
                    continue
                meus = sorted(vivos(d), key=lambda x: (x not in estrada[d][2], x['need'] - x['prog']))
                outros = []
                if DISPUTA:
                    outros = sorted([x for q in range(N) if q != d for x in vivos(q)], key=lambda x: x['need'] - x['prog'])
                feito = False
                for a in meus + outros:
                    extra = DCUSTO if a['dist'] != d else 0
                    if acoes - extra < 1: continue
                    r, cost = tentar(p, j, a, acoes - extra); cost += extra if r is not None else 0
                    if r is None: continue
                    acoes -= cost; feito = True
                    if r: vencido(a, p)
                    break
                if not feito: break
                if j['vida'] <= 0: return fim(J, False, rodada, mandados, lider6, derrubou, 'mercador caiu')
            # recrutar Ofício
            if OFI and j['posto'] >= 1 and j['ofi'][min(j['posto'], 2)] and j['cr'] >= 2 + j['posto']:
                j['cr'] -= 2 + j['posto']; j['brumas'].append(j['ofi'][min(j['posto'], 2)].pop())
            while j['cr'] >= 2 and mur[p] < 2: j['cr'] -= 2; mur[p] += 1
            if j['esp'] >= 4: j['esp'] -= 4; j['vida'] = min(10, j['vida'] + 3)
            if acoes == 3 and j['mao']:                      # turno parado: Recolher troca a mão inteira
                j['desc'] += j['mao']; j['mao'] = []
            # mão volta no fim do turno
            lim = 4 + j['posto']
            if len(j['mao']) < lim and j['desc']:
                R.shuffle(j['desc']); k = lim - len(j['mao']); j['mao'] += j['desc'][:k]; del j['desc'][:k]
        # invasão
        if rei:
            dd = max(range(N), key=lambda i: integ[i])
            if integ[dd] > 0:
                integ[dd] -= max(0, rei['atk'] - 1 - 2 * mur[dd])
                if integ[dd] <= 0: integ[dd] = 0
        for d in range(N):
            atq = sum(x['atk'] for x in estrada[d][2] + acamp[d] if MDANO or x['mandou'] in (None, d))
            if estrada[d][2] and integ[d] > 0:
                antes = integ[d]
                integ[d] -= max(0, atq - 1 - 2 * mur[d])
                if integ[d] <= 0:
                    integ[d] = 0                    # conta só se, sem o ataque dos Vultos mandados, o Distrito teria ficado de pé
                    proprio = sum(x['atk'] for x in estrada[d][2] + acamp[d] if x['mandou'] in (None, d))
                    if MDANO and antes - max(0, proprio - 1 - 2 * mur[d]) > 0: derrubou += 1
            acamp[d] += estrada[d][2]
            for x in estrada[d][1]: x['need'] += 2 if x['path'] == 'E' else 1; x['atk'] += 1
        # prêmio de quem mandou: Vulto mandado vivo no fim da rodada seguinte
        for d in range(N):
            for x in vivos(d):
                x['idade'] += 1
                if x['mandou'] is not None and x['mandou'] != d and x['idade'] == 2: J[x['mandou']]['pres'] += (x['nv'] if MPREMIO == 'nv' else int(MPREMIO))
        # nova onda: cada jogador explora 1 Vulto das próprias Brumas
        quem = [(rodada + desl + k) % N for k in range(ONDA)]
        for d in range(N):
            j = J[d]; novos = []
            if not rei and d in quem:
                if not j['brumas'] and j['desc']:
                    R.shuffle(j['desc']); k = max(0, 4 + j['posto'] + 1 - len(j['mao']))
                    j['mao'] += j['desc'][:k]; del j['desc'][:k]
                    j['brumas'] = j['desc'][:]; j['desc'] = []; j['posto'] = min(2, j['posto'] + PS)
                if j['brumas']: novos.append(novo_vulto(j['brumas'].pop(0), d))
            estrada[d] = [novos, estrada[d][0], estrada[d][1]]
        if rodada == 6: lider6 = max(range(N), key=lambda i: J[i]['pres'])
        if sum(1 for i in integ if i <= 0) >= QUEDA: return fim(J, False, rodada, mandados, lider6, derrubou, 'Distritos caíram')
        if not rei and rodada >= REL:
            rei = dict(need=REIV, prog=0, atk=4, path='E')
    return fim(J, False, rodada, mandados, lider6, derrubou, 'não terminou')


def fim(J, venceu, rodada, mandados, lider6, derrubou, motivo=''):
    pres = [j['pres'] for j in J]
    if ESTAND:
        m = max(j['vit'] for j in J); ganh = [i for i in range(N) if J[i]['vit'] == m]
        if len(ganh) == 1: pres[ganh[0]] += 2
    desempate = [R.random() for _ in range(N)]          # empate de Prestígio: sorteio (no jogo: critério de desempate)
    ordem = sorted(range(N), key=lambda i: (-pres[i], desempate[i]))
    return dict(v=venceu, r=rodada, motivo=motivo, mandados=mandados, vencedor=ordem[0], lider6=lider6,
                difer=pres[ordem[0]] - pres[ordem[1]], derrubou=derrubou, estilo=ESTILO[ordem[0]], postos=[j['posto'] for j in J], ofis=sum(10 - len(j['ofi'][1]) - len(j['ofi'][2]) for j in J))


res = [jogo() for _ in range(3000)]
v = [x for x in res if x['v']]
print(f"Cidade vence: {len(v) / len(res):.0%}")
if v:
    print('Rodadas (mediana):', st.median(x['r'] for x in v))
    vir = [x for x in v if x['lider6'] is not None]
    print(f"Virada (quem liderava na rodada 6 não venceu): {sum(1 for x in vir if x['vencedor'] != x['lider6']) / max(1, len(vir)):.0%}")
    print('Diferença de Prestígio entre 1º e 2º (mediana):', st.median(x['difer'] for x in v))
print('Vencedor por jogador (quando a cidade vence):', {k: f'{c / max(1, len(v)):.0%}' for k, c in sorted(Counter(x['vencedor'] for x in v).items())})
if len(set(ESTILO)) > 1 and v:
    print('Vitória por estilo (por jogador desse estilo):', {e: f"{sum(1 for x in v if x['estilo'] == e) / len(v) / ESTILO.count(e):.0%}" for e in sorted(set(ESTILO))})
print('Posto no fim (0/1/2):', Counter(p for x in res for p in x['postos']), '| Ofícios recrutados por partida:', round(st.mean(x['ofis'] for x in res), 2))
print('Vultos mandados por partida:', round(st.mean(x['mandados'] for x in res), 2))
print('Derrotas:', Counter(x['motivo'] for x in res if not x['v']))
print(f"Partidas com Distrito derrubado por Vulto mandado: {sum(1 for x in res if x['derrubou']) / len(res):.0%}")

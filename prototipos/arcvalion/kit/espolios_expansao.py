# Arcvalion, ESPÓLIOS NOVOS (04/12/2026). Pedido do autor: "parece que o jogo não tem incentivo para pegar outro tipo de
# espólio que não seja aumento de dano". Quatro Espólios novos que mudam COMO a carta joga, e não quanto ela bate.
# Mesmo formato do MELHORIAS de cartas.py. Pesquisa e razões: roguelite/mesa/ESPOLIOS.md.
ESPOLIOS_NOVOS=[
 dict(nome='Bainha Oleada',tipo='Espólio',enc='sup',custo=4,fr=[['−1','A']],cor='R',texto='Esta carta custa 1 a menos (mínimo 0). Raro.',vu='A'),
 dict(nome='Amuleto de Ervas',tipo='Espólio',enc='sup',custo=3,fr=[['+2','H']],cor='S',texto='Quando esta carta vencer um Vulto, recupere 2 de Vida.',vu='V'),
 dict(nome='Anel de Guilda',tipo='Espólio',enc='sup',custo=3,fr=[['','L']],cor='G',texto='Esta carta faz Elo com qualquer carta jogada antes dela.',vu='V'),
 dict(nome='Gancho de Ferro',tipo='Espólio',enc='sup',custo=4,fr=[['','V']],cor='D',texto='Na primeira vez que você jogar esta carta em cada luta, ela volta para a sua mão. Raro.',vu='A'),
]
# Texto DIGITAL dos Espólios antigos que não faziam nada no jogo web (sem Reforço, sem Alcance, sem "falhar com Defesa").
# Se o autor aprovar, a carta física muda junto (regra dele: carta e jogo com os mesmos números).
TEXTO_DIGITAL={
 'escudo_de_carvalho':'Ao jogar esta carta, ganhe 2 de Guarda.',
 'couraca_amassada':'Ao jogar esta carta, ganhe 3 de Guarda.',
 'escudo_de_ferro_batido':'+1 Espada e, ao jogar, 1 de Guarda. Raro.',
 'elmo_de_vigia':'+1 Espada. Na primeira vez em cada turno que jogar esta carta, compre 1 carta. Raro.',
 'botas_de_estrada':'Esta carta sempre sobe 1 degrau da Escada, seja qual for o custo.',
 'cinto_de_couro_cru':'Quando esta carta vencer um Vulto, ganhe 1 de energia.',
 # PRECEITOS (Etapa 1 de PROFUNDIDADE.md, 04/12/2026): o ícone continua; cada um ganhou uma regra que muda como a carta joga
 'a_porta_aberta':'+1 Confiança. Se esta for a primeira carta neste alvo, role 1 dado a mais.',
 'o_fio_de_ariadne':'+1 Confiança e +1 dado de Palavra. Ao convencer com esta carta, compre 1 carta.',
 'o_peso_do_silencio':'+1 Urgência e +1 dado de Palavra. Ameaçar com esta carta não tira Confiança.',
 'o_sinal_verde':'+1 ícone à escolha. Esta carta passa pelo cadeado: o Valor conta mesmo sem a Urgência cheia.',
 'a_sombra_do_vizinho':'+2 Urgência. A Urgência que sobrar desta carta vira Valor.',
 'o_caminho_desenhado':'+1 Valor e +1 Urgência. Se a Confiança do alvo já está cheia, +2 ícones à escolha.',
 'o_alivio_vendido':'+2 Valor. Ao convencer com esta carta, recupere 2 de Vida.',
 'a_acusacao_honesta':'+2 Confiança. Ao Confundir com esta carta, +2 de Confuso.',
}

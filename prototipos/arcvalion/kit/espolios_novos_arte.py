# Arcvalion: os 4 Espólios novos do jogo digital (pedido da sessão do jogo, 04/12/2026), para renderizar a carta.
# Textos copiados do pedido. Custo, ícone e o que o Vulto ganha no verso foram escolhidos pela sessão de arte
# seguindo os Espólios existentes (comum custa 2 e dá +1 Vida ao Vulto; raro custa 3 e dá +1 Ataque).
# Se a fonte do jogo (kit/espolios_expansao.py, no branch do jogo) trouxer outros valores, ela manda.
ESPOLIOS_NOVOS=[
 dict(id='bainha_oleada',nome='Bainha Oleada',tipo='Espólio',enc='sup',custo=3,fr=[['−1','Y']],cor='Y',texto='Esta carta custa 1 a menos (mínimo 0). Raro.',vu='A',rot='custo'),
 dict(id='amuleto_de_ervas',nome='Amuleto de Ervas',tipo='Espólio',enc='sup',custo=2,fr=[['+2','H']],cor='H',texto='Quando esta carta vencer um Vulto, recupere 2 de Vida.',vu='V',rot='vida'),
 dict(id='anel_de_guilda',nome='Anel de Guilda',tipo='Espólio',enc='sup',custo=2,fr=[['','L']],cor='L',texto='Esta carta faz Elo com qualquer carta jogada antes dela.',vu='V',rot='elo'),
 dict(id='gancho_de_ferro',nome='Gancho de Ferro',tipo='Espólio',enc='sup',custo=3,fr=[['','K']],cor='K',texto='Na primeira vez que você jogar esta carta em cada luta, ela volta para a sua mão. Raro.',vu='A',rot='volta'),
]

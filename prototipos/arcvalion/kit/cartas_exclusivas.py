# Arcvalion, CARTAS EXCLUSIVAS (05/12/2026). Não entram em oferta, prêmio nem Mascate: são dadas por conquista.
# Pedido do autor (05/12/2026): "uma carta exclusiva chamada O Monge Estudioso, dada somente aos 7 primeiros que
# completarem todo o tutorial. A carta precisa ser muito forte."
# Como é dada: roguelite/mesa/TREINO.md, "Recompensas do treino". Quem tem a carta começa toda Descida com ela no baralho.
# Mesmo formato de cartas_expansao.py. REGRA DO AUTOR: a carta só aparece no jogo depois que a arte chegar.
from cartas import pessoa

EXCLUSIVAS=[
 (dict(nome='O Monge Estudioso',custo=0,vel='R',elem='ECMU',alc='Aqui',rar='exclusiva',molde='palavra',linha='exclusiva',
   ef='Escolha: <b>Espada +3</b> ou <b>Palavra: +3 ícones à escolha</b> em 1 Vulto. <b>Compre 1 carta.</b> Tem os quatro ícones: faz Elo com qualquer carta.',
   ap=(0,'+1 Espada ou +1 ícone à escolha'),ar=(0,'−1 ícone'),
   efx=dict(cam='EP',E=3,qualquer=3,compra=1)),
  pessoa('Noviço que Largou os Livros','2f',dict(C=3,V=2,U=2),'Li tudo. Não achei nenhum motivo para ficar.','Confiança','+2 Crédito','Noviço de Cinza')),
]

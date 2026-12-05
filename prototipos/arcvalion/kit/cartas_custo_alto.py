# Arcvalion, CARTAS DE CUSTO ALTO (05/12/2026). 8 cartas novas de OFERTA, duas de cada custo de 4 a 7.
# Decisão do autor (05/12/2026): "Energias pros custos mais elevados aumenta a cada turno."
# A energia começa em 3 no 1º turno da luta e sobe 1 por turno, até 7 (motor_mesa.js, RAMPA). Estas cartas
# são a razão de guardar a luta para o 4º turno ou mais: pagam caro e resolvem muito de uma vez.
# Antes destas não havia carta de ação acima de custo 3. Os Vultos do verso são os mais fortes da oferta (3f e 3F).
# Mesmo formato de cartas_etapa3.py. REGRA DO AUTOR: a carta só entra no jogo depois que a arte chegar.
from cartas import criatura, pessoa

CUSTO_ALTO=[
 # ---------- custo 4 (dá para jogar a partir do 2º turno) ----------
 (dict(nome='Brado da Muralha',custo=4,vel='L',elem='EEE',alc='Aqui',rar='rara',molde='espada',linha='alto',
   ef='<b>Espada +6</b> contra 1 Vulto e <b>Espada +3</b> em todos os outros Vultos na estrada.',ap=(2,'+2 Espada'),ar=(2,'−2 Espada'),
   efx=dict(cam='E',E=6,todos=3)),
  criatura('Torre de Fuligem','3f')),
 (dict(nome='Assembleia no Mercado',custo=4,vel='L',elem='CMU',alc='Aqui',rar='rara',molde='palavra',linha='alto',
   ef='<b>Palavra: +4 ícones à escolha</b> em 1 Vulto. Compre 1 carta.',ap=(2,'+2 ícones à escolha'),ar=(2,'−2 ícones'),
   efx=dict(cam='P',ic=dict(T=4),compra=1)),
  pessoa('Pregoeira dos Lenmark','3f',dict(C=3,V=3,U=3),'Quem fala mais alto vende primeiro.','Autoridade','+3 Crédito','Pregoeira de Cinza')),
 # ---------- custo 5 (a partir do 3º turno) ----------
 (dict(nome='Malho do Mestre-Ferreiro',custo=5,vel='L',elem='EEE',alc='Aqui',rar='rara',molde='espada',linha='alto',
   ef='<b>Espada +9</b> contra 1 Vulto. Nesta carta, cada degrau da Escada vale <b>+2</b>.',ap=(2,'+2 Espada'),ar=(2,'−2 Espada'),
   efx=dict(cam='E',E=9,E_por_degrau=1)),
  criatura('Bigorna Viva','3f')),
 (dict(nome='Promessa Diante de Todos',custo=5,vel='L',elem='CMU',alc='Aqui',rar='rara',molde='palavra',linha='alto',
   ef='<b>Palavra: +3 Urgência, +2 Confiança e +2 Valor</b> em 1 Vulto. Ao convencer com esta carta, compre 1 carta.',ap=(2,'+2 ícones à escolha'),ar=(2,'−2 ícones'),
   efx=dict(cam='P',ic=dict(U=3,C=2,V=2),vit_compra=1)),
  pessoa('Juíza dos Druvar','3f',dict(C=3,V=3,U=3),'Jure na frente de todos. Desdizer custa caro.','Autoridade','+1 Esperança','Juíza de Cinza')),
 # ---------- custo 6 (a partir do 4º turno) ----------
 (dict(nome='Carga dos Lanceiros',custo=6,vel='L',elem='EEE',alc='Aqui',rar='rara',molde='espada',linha='alto',
   ef='<b>Espada +8</b> contra 1 Vulto e <b>Espada +4</b> em todos os outros Vultos na estrada. Ganhe <b>3 de Guarda</b>.',ap=(3,'+3 Espada'),ar=(2,'−2 Espada'),
   efx=dict(cam='E',E=8,todos=4,def_=3)),
  pessoa('Capitão das Lanças','3F',dict(C=4,V=2,U=4),'A Muralha não pede licença.','Confiança','+1 Prestígio','Capitão de Cinza')),
 (dict(nome='Palavra do Conselho',custo=6,vel='L',elem='CMU',alc='Aqui',rar='rara',molde='palavra',linha='alto',
   ef='<b>Palavra: +3 Urgência, +3 Confiança e +3 Valor</b> em 1 Vulto. Role <b>2 dados a mais</b>.',ap=(3,'+3 ícones à escolha'),ar=(2,'−2 ícones'),
   efx=dict(cam='P',ic=dict(U=3,C=3,V=3),dadoExtra=2)),
  pessoa('Conselheira dos Vhalden','3F',dict(C=4,V=2,U=4),'O Conselho ouve. Decidir já é outra conversa.','Prazo','+1 Prestígio','Conselheira de Cinza')),
 # ---------- custo 7 (o teto; a partir do 5º turno) ----------
 (dict(nome='Golpe Decisivo',custo=7,vel='L',elem='EEE',alc='Aqui',rar='rara',molde='espada',linha='alto',
   ef='<b>Espada +12</b> contra 1 Vulto. Se ele está <b>Confuso</b>, o Confuso vale <b>em dobro</b>. Ganhe <b>4 de Guarda</b>.',ap=(3,'+3 Espada'),ar=(2,'−2 Espada'),
   efx=dict(cam='E',E=12,confusoDobro=True,def_=4)),
  criatura('Colosso de Cinza','3F')),
 (dict(nome='O Grande Acordo',custo=7,vel='L',elem='CMU',alc='Aqui',rar='rara',molde='palavra',linha='alto',
   ef='<b>Palavra: +4 Urgência, +4 Confiança e +4 Valor</b> em 1 Vulto. Ao convencer com esta carta, ganhe <b>5 Crédito</b> e compre 2 cartas.',ap=(3,'+3 ícones à escolha'),ar=(2,'Desvio: leva o Crédito'),
   efx=dict(cam='P',ic=dict(U=4,C=4,V=4),vit_credito=5,vit_compra=2)),
  pessoa('Tesoureiro da Guilda','3F',dict(C=4,V=2,U=4),'A Guilda compra de todos. E cobra de todos.','Preço','+1 Prestígio','Tesoureiro de Cinza')),
]

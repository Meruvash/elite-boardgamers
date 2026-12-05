# Arcvalion, ETAPA 3 "Sangue Frio e Língua Afiada" (04/12/2026). 17 cartas novas de OFERTA.
# Pedido do autor (04/12/2026): "As próprias cartas do jogo não estão dando tantas opções de profundidade."
# Diagnóstico e fontes: roguelite/mesa/PROFUNDIDADE.md (seções 3.3 e 3.5). O que este conjunto faz:
#  - sobe a curva de custo (5 de custo 0, 3 de custo 1, 7 de custo 2, 2 de custo 3), para a Escada ter degraus de verdade;
#  - dá cartas "pagadoras" para Confundir, Ameaçar, Escada, Elo e Guarda;
#  - deixa o jogador agir sobre os dados (rolar a mais).
# Os Vultos do verso são gente das seis Casas nos bairros (decisão do autor: "pode haver representantes das famílias neles").
# Mesmo formato de cartas_expansao.py. REGRA DO AUTOR: a carta só entra no jogo depois que a arte chegar.
from cartas import criatura, pessoa

ETAPA3=[
 # ---------- Confundir ----------
 (dict(nome='Isca',custo=1,vel='R',elem='C',alc='Aqui',rar='comum',molde='palavra',linha='mistura',
   ef='<b>Palavra: +1 Confiança</b> em 1 Vulto. Se <b>Confundir</b>, +1 de Confuso a mais.',ap=(1,'+1 Confiança'),ar=(1,'−1 ícone'),
   efx=dict(cam='P',ic=dict(C=1),confusoMais=1)),
  pessoa('Peixeira dos Corwen','1f',dict(C=2,V=1,U=2),'Peixe fresco e conversa fiada: os dois têm prazo.','Prazo','+1 Crédito','Peixeira de Cinza')),
 (dict(nome='Meias Verdades',custo=2,vel='R',elem='CU',alc='Aqui',rar='incomum',molde='palavra',linha='mistura',
   ef='<b>Palavra: +2 ícones à escolha</b> em 1 Vulto. Se <b>Confundir</b>, +2 de Confuso a mais.',ap=(1,'+1 ícone à escolha'),ar=(1,'−1 ícone'),
   efx=dict(cam='P',ic=dict(T=2),confusoMais=2)),
  pessoa('Escrivão dos Lenmark','2f',dict(C=3,V=2,U=2),'Sem carimbo não existe. Com carimbo, depende.','Autoridade','+2 Crédito','Escrivão de Cinza')),
 (dict(nome='Golpe Certeiro',custo=2,vel='R',elem='EE',alc='Aqui',rar='incomum',molde='espada',linha='mistura',
   ef='<b>Espada +3</b> contra 1 Vulto. Se ele está <b>Confuso</b>, o Confuso vale <b>em dobro</b> nesta carta.',ap=(1,'+1 Espada'),ar=(1,'−1 Espada'),
   efx=dict(cam='E',E=3,confusoDobro=True)),
  criatura('Coruja de Fuligem','2f')),
 # ---------- Ameaçar ----------
 (dict(nome='Punho na Mesa',custo=1,vel='R',elem='EU',alc='Aqui',rar='comum',molde='espada',linha='mistura',
   ef='<b>Espada +2</b> contra 1 Vulto. Se <b>Ameaçar</b>, +1 Urgência a mais.',ap=(1,'+1 Espada'),ar=(1,'−1 Espada'),
   efx=dict(cam='E',E=2,ameacaMais=1)),
  pessoa('Capataz dos Vhalden','1F',dict(C=2,V=2,U=2),'A ceifa atrasou. Alguém vai pagar o atraso.','Prazo','+1 Esperança','Capataz de Cinza')),
 (dict(nome='Ultimato',custo=2,vel='R',elem='EU',alc='Aqui',rar='incomum',molde='espada',linha='mistura',
   ef='<b>Espada +4</b> contra 1 Vulto. Se <b>Ameaçar</b>, não tira Confiança e a Urgência que sobra vira Valor.',ap=(1,'+1 Espada'),ar=(1,'O Vulto ganha +1 Ataque'),
   efx=dict(cam='E',E=4,ameacaLimpa=True,sobraValor=True)),
  pessoa('Lanceira dos Druvar','2F',dict(C=3,V=2,U=3),'Ordem é ordem. A sua não é.','Autoridade','+1 Esperança','Lanceira de Cinza')),
 # ---------- Escada, Elo e Guarda ----------
 (dict(nome='Cerco Paciente',custo=3,vel='L',elem='EEE',alc='Aqui',rar='rara',molde='espada',linha='escada',
   ef='<b>Espada +5</b> contra 1 Vulto. Nesta carta, cada degrau da Escada vale <b>+2</b>.',ap=(2,'+2 Espada'),ar=(1,'−1 Espada'),
   efx=dict(cam='E',E=5,E_por_degrau=1)),
  criatura('Golem de Escora','3f')),
 (dict(nome='Elo Final',custo=2,vel='R',elem='EC',alc='Aqui',rar='incomum',molde='espada',linha='elo',
   ef='<b>Espada +3</b> contra 1 Vulto. Se você já fez <b>2 Elos</b> neste turno, <b>+3</b>.',ap=(1,'+1 Espada'),ar=(1,'−1 Espada'),
   efx=dict(cam='E',E=3,se_elos=2,E_elos=3)),
  criatura('Cão de Guarda Perdido','2f')),
 (dict(nome='Avanço em Linha',custo=2,vel='R',elem='EE',alc='Aqui',rar='comum',molde='espada',linha='defesa',
   ef='<b>Espada +3</b> contra 1 Vulto. Ganhe <b>1 de Guarda</b> para cada carta já jogada neste turno (até 3).',ap=(1,'+1 Espada'),ar=(1,'−1 Espada'),
   efx=dict(cam='E',E=3,guarda_por_jogada=1,max=3)),
  criatura('Javali do Aterro','1F')),
 # ---------- Dados ----------
 (dict(nome='Mão Firme',custo=1,vel='R',elem='E',alc='Aqui',rar='comum',molde='espada',linha='dados',
   ef='<b>Espada +1</b> contra 1 Vulto. Role <b>2 dados a mais</b>.',ap=(1,'+1 dado'),ar=(1,'−1 dado'),
   efx=dict(cam='E',E=1,dadoExtra=2)),
  criatura('Vespa de Cinza','1f')),
 (dict(nome='Palavra Pesada',custo=2,vel='L',elem='UU',alc='Aqui',rar='comum',molde='palavra',linha='dados',
   ef='<b>Palavra: +2 Urgência</b> em 1 Vulto. Role <b>1 dado a mais</b>.',ap=(1,'+1 Urgência'),ar=(1,'−1 Urgência'),
   efx=dict(cam='P',ic=dict(U=2),dadoExtra=1)),
  pessoa('Cereira dos Sevrin','1F',dict(C=2,V=2,U=2),'Vela custa. Escuro custa mais.','Preço','+1 Esperança','Cereira de Cinza')),
 # ---------- Palavra de custo alto ----------
 (dict(nome='Trato Fechado',custo=2,vel='L',elem='V',alc='Aqui',rar='incomum',molde='palavra',linha='palavra',
   ef='<b>Palavra: +2 Valor</b> em 1 Vulto. Ao convencer com esta carta, ganhe <b>3 Crédito</b> e compre 1 carta.',ap=(1,'+1 Valor'),ar=(1,'Desvio: leva o Crédito'),
   efx=dict(cam='P',ic=dict(V=2),vit_credito=3,vit_compra=1)),
  pessoa('Feitor do Cais','2f',dict(C=2,V=2,U=3),'Carga parada é dinheiro afogado.','Prazo','+2 Crédito','Feitor de Cinza')),
 (dict(nome='Discurso na Praça',custo=3,vel='L',elem='CVU',alc='Aqui',rar='rara',molde='palavra',linha='palavra',
   ef='<b>Palavra: +2 Urgência, +2 Confiança e +2 Valor</b> em 1 Vulto.',ap=(2,'+2 ícones à escolha'),ar=(1,'−1 ícone'),
   efx=dict(cam='P',ic=dict(U=2,C=2,V=2))),
  pessoa('Ferreira dos Therion','3f',dict(C=3,V=3,U=3),'Ferro eu tenho. Motivo para dar, não.','Preço','+3 Crédito','Ferreira de Cinza')),
 # ---------- custo 0 (pedido do autor, 04/12/2026: "faltaram cartas de custo 0; quase não existe Palavra de custo 0") ----------
 # Antes havia 8 cartas de custo 0 e só 2 eram de Palavra (Troco Miúdo e Meia Palavra). Entram 3 de Palavra e 2 de Espada.
 (dict(nome='Cumprimento',custo=0,vel='R',elem='C',alc='Aqui',rar='comum',molde='palavra',linha='escada',
   ef='<b>Palavra: +1 Confiança</b> em 1 Vulto. Se esta for a primeira carta do turno, <b>+1 ícone à escolha</b>.',ap=(0,'+1 Confiança'),ar=(0,'−1 ícone'),
   efx=dict(cam='P',ic=dict(C=1),primeira_qualquer=1)),
  pessoa('Menino de Recados','1f',dict(C=2,V=1,U=2),'Recado eu levo. Resposta custa.','Preço','+1 Crédito','Recadeiro de Cinza')),
 (dict(nome='Deixa no Ar',custo=0,vel='R',elem='U',alc='Aqui',rar='comum',molde='palavra',linha='elo',
   ef='<b>Palavra: +1 Urgência</b> em 1 Vulto. A próxima carta que você jogar neste turno faz <b>Elo</b> com qualquer ícone (custa 1 a menos).',ap=(0,'+1 Urgência'),ar=(0,'−1 ícone'),
   efx=dict(cam='P',ic=dict(U=1),elo_livre=True)),
  pessoa('Aguadeira dos Corwen','1f',dict(C=2,V=1,U=2),'Água eu carrego. Fofoca vem de brinde.','Confiança','+1 Esperança','Aguadeira de Cinza')),
 (dict(nome='Carta na Manga',custo=0,vel='R',elem='CU',alc='Aqui',rar='incomum',molde='palavra',linha='palavra',
   ef='<b>Palavra: +2 ícones à escolha</b> em 1 Vulto. <b>Esgota.</b>',ap=(0,'+1 ícone à escolha'),ar=(0,'−1 ícone'),
   efx=dict(cam='P',ic=dict(T=2),esgota=True)),
  pessoa('Jogador de Dados','2f',dict(C=2,V=2,U=3),'Aposto que você não tem o que eu quero.','Preço','+2 Crédito','Trapaceiro de Cinza')),
 (dict(nome='Empurrão',custo=0,vel='R',elem='E',alc='Aqui',rar='comum',molde='espada',linha='defesa',
   ef='<b>Espada +1</b> contra 1 Vulto. Ganhe <b>1 de Guarda</b>.',ap=(0,'+1 Espada'),ar=(0,'−1 Espada'),
   efx=dict(cam='E',E=1,def_=1)),
  criatura('Bode de Cinza','1f')),
 (dict(nome='Provocação',custo=0,vel='R',elem='EU',alc='Aqui',rar='incomum',molde='espada',linha='mistura',
   ef='<b>Espada +1</b> contra 1 Vulto. Se <b>Ameaçar</b>, +2 Urgência a mais.',ap=(0,'+1 Espada'),ar=(0,'O Vulto ganha +1 Ataque'),
   efx=dict(cam='E',E=1,ameacaMais=2)),
  criatura('Gralha de Fuligem','1f')),
]

# Arcvalion, kit do Teste 1 (solo, cerca de 20 a 40 min). Fonte única das cartas.
# Números: tabela "Os Vultos por nível" (escala de dez/2026) + modificadores de família.
# Criatura: Vida+1, Ataque+1, sem Palavra, sempre 1 Espólio. Pessoa: Espada com Vida+2 e custa 1 Prestígio.
# Habilidade forte: o Vulto perde 1 de Vida para pagar.
TAB={'1f':(6,1,5),'1F':(7,2,6),'2f':(8,2,7),'2F':(9,3,8),'3f':(10,3,9),'3F':(11,4,10)}
REC={'1':'+1 Crédito','2':'+2 Crédito','3':'+3 Crédito'}
def criatura(nome,nv,habil='',forte=False,extra=''):
    v,a,_=TAB[nv];v+=1;a+=1
    if forte:v-=1
    esp=REC[nv[0]]+' e 1 Espólio'+(' raro' if nv[0]=='3' else '')
    if nv in('2F',):esp+=', +1 Esperança'
    if nv=='3F':esp+=', +1 Prestígio'
    return dict(fam='Criatura da Cinza',nome=nome,nv=nv,vida=v,atk=a,pal=None,habil=habil,esp=esp+extra)
def pessoa(nome,nv,pal,obj,tipo,social,caido,habil=''):
    v,a,p=TAB[nv];assert sum(pal.values())==p,(nome,pal,p)
    assert max(pal.values())*2<=p and (pal.get('V',0)==0 or pal.get('U',0)>0),nome
    esp=REC[nv[0]]+(', +1 Esperança' if nv=='2F' else '')+(', +1 Prestígio' if nv=='3F' else '')
    return dict(fam='Pessoa',nome=nome,nv=nv,vida=v+2,atk=a,pal=pal,obj=obj,tipo=tipo,social=social+' e 1 Aliado',esp=esp,caido=caido,caido_atk=a+1,habil=habil)

# ---------- Lado do mercador ----------
# campos: nome, custo (ações), vel (R/L), elem, alcance, efeito, apoio (custo, texto), ardil (custo, texto)
INICIAIS=[
 (dict(nome='Golpe de Guarda',custo=1,vel='R',elem='E',alc='Aqui',ef='<b>Espada +2</b> contra 1 Vulto. Se ele tiver Fortificação, remova 1 em vez de somar.',ap=(1,'+1 Espada'),ar=(1,'−1 Espada')),
  criatura('Batedor de Cinza','1f')),
 (dict(nome='Investida',custo=2,vel='L',elem='EE',alc='Vizinho',ef='Mova-se para um Distrito vizinho. <b>Espada +4</b> contra 1 Vulto lá. Se vencer, +1 Esperança.',ap=(2,'+2 Espada'),ar=(2,'−2 Espada')),
  pessoa('Saqueador de Celeiro','1F',dict(C=2,V=2,U=2),'Meus filhos comem o que eu levo.','Preço','+1 Esperança','Saqueador Cinzento')),
 (dict(nome='Carroças em Barricada',custo=1,vel='R',elem='E',alc='Aqui',ef='O Distrito ganha <b>+2 Defesa</b> até o fim da rodada. Se nenhum Vulto o devastar, +1 Esperança.',ap=(1,'+1 Espada e +2 Defesa'),ar=(1,'O Vulto ganha +2 Ataque')),
  pessoa('Mercenário sem Soldo','1F',dict(C=1,V=3,U=2),'Sem soldo, sem espada.','Preço','+1 Crédito','Mercenário da Cinza')),
 (dict(nome='Trégua Armada',custo=1,vel='L',elem='EC',alc='Aqui',ef='Troque o caminho de 1 Vulto (Espada ↔ Palavra) <b>sem perder o progresso</b>. Depois, +1 no caminho novo.',ap=(1,'Falhou: sem penalidade'),ar=(1,'Falhou: zera o progresso')),
  criatura('Sentinela de Cinza','1F')),
 (dict(nome='Palavra Mansa',custo=1,vel='R',elem='C',alc='Aqui',ef='<b>Palavra: +1 Confiança ou +1 Urgência</b> em 1 Vulto. No primeiro avanço nele, role 1 dado a mais.',ap=(1,'+1 Confiança ou Urgência'),ar=(1,'−1 ícone')),
  criatura('Lobo da Fumaça','1f')),
 (dict(nome='O Espelho do Amanhã',custo=1,vel='L',elem='UU',alc='Vizinho',ef='<b>Palavra: +2 Urgência</b> em 1 Vulto. Se a Urgência completar, ele <b>não devasta</b> nesta rodada.',ap=(1,'+1 Urgência'),ar=(1,'−1 Urgência')),
  pessoa('Desertor Assustado','1f',dict(C=2,V=1,U=2),'Ninguém vai me proteger lá dentro.','Confiança','Olhe as 3 próximas cartas das suas Brumas','Desertor Cinzento')),
 (dict(nome='Proposta Selada',custo=2,vel='L',elem='MM',alc='Vizinho',ef='<b>Palavra: +2 Valor</b> em 1 Vulto. <b>Portão:</b> só conta com a Urgência cheia. Se vencer, +2 Crédito.',ap=(2,'+2 Valor'),ar=(1,'Desvio: leva o Crédito')),
  pessoa('Cobrador dos Lenmark','1F',dict(C=2,V=2,U=2),'Dívida é dívida. Quem paga a minha?','Preço','A próxima melhoria custa 1 Crédito a menos','Cobrador da Cinza')),
 (dict(nome='Ouvir nas Tavernas',custo=1,vel='R',elem='CU',alc='Qualquer',ef='Olhe as 3 próximas cartas das suas Brumas e reordene <b>ou</b> olhe a próxima Invasão. +1 Confiança em 1 Vulto.',ap=(1,'+2 dados'),ar=(1,'−2 dados')),
  pessoa('Contrabandista','1f',dict(C=2,V=2,U=1),'O que eu ganho ficando do seu lado?','Preço','Olhe a próxima carta de Invasão','Contrabandista Cinzento')),
 (dict(nome='Bolsa de Viagem',custo=0,vel='R',elem='M',alc='—',ef='Ganhe <b>2 Crédito</b>. Se jogar outra carta com Moeda nesta rodada, +1 Crédito.',ap=(0,'Pague 2 Crédito: +2 dados'),ar=(1,'Desvio: leva o Prestígio')),
  pessoa('Arauto do Rei-Cinza','1f',dict(C=2,V=1,U=2),'O Rei-Cinza já venceu. Eu só cheguei antes.','Autoridade','+1 Esperança','Voz do Rei-Cinza')),
 (dict(nome='Vício: Medo de Insistir',custo=1,vel='L',elem='U',alc='—',ef='<i>Na mão:</i> ao rolar para Urgência, role 1 dado a menos. <i>Jogada:</i> descarte-a e conte 1 Ampulheta.',ap=None,ar=(0,'−1 dado (o medo contagia)')),
  criatura('Sombra do Medo','1f')),
]
GUARDIAO=[
 (dict(nome='Lâmina de Aluguel',custo=1,vel='R',elem='EE',alc='Aqui',ef='<b>Espada +3</b> contra 1 Vulto.',ap=(1,'+1 Espada'),ar=(1,'−1 Espada')),
  criatura('Serpente do Poço','2f','Quem falhar contra ela descarta 1 carta da mão (ela sussurra).',forte=True)),
 (dict(nome='Grito de Guerra',custo=2,vel='L',elem='EE',alc='Vizinho',ef='<b>Espada +4</b> contra 1 Vulto. Se vencer, cada outro Vulto no mesmo Distrito perde 1 Fortificação.',ap=(2,'+2 Espada'),ar=(1,'O Vulto ganha +2 Ataque')),
  criatura('Enxame de Gafanhotos','2F','<b>Devastar:</b> cada mercador perde 1 Crédito (come a colheita).',forte=True)),
 (dict(nome='Escudo da Muralha',custo=1,vel='R',elem='E',alc='Aqui',ef='O Distrito ganha <b>+3 Defesa</b> até o fim da rodada e você recupera 2 de Vida.',ap=(1,'+1 Espada e +2 Defesa'),ar=(1,'O Vulto ganha +2 Ataque')),
  criatura('Gigante de Cinza','2F','Uma Sentinela que o vencer ganha +2 Prestígio (o menor derruba o maior).')),
 (dict(nome='Conversa ao Pé do Fogo',custo=1,vel='R',elem='CC',alc='Aqui',ef='<b>Palavra: +2 Confiança e +1 Urgência</b> em 1 Vulto.',ap=(1,'+1 Confiança'),ar=(1,'−1 ícone')),
  pessoa('Coletor dos Lenmark','2f',dict(C=3,V=2,U=2),'Quanto você ganha nisso?','Preço','+2 Crédito','Usurário Cinzento')),
 (dict(nome='A Promessa Cumprida',custo=2,vel='L',elem='MU',alc='Vizinho',ef='<b>Palavra: +2 Urgência e +2 Valor</b> em 1 Vulto. A Urgência conta primeiro (portão).',ap=(2,'+2 Valor'),ar=(1,'Desvio: leva o Crédito')),
  pessoa('Filho que Partiu','2f',dict(C=3,V=1,U=3),'Meu pai não vai me receber.','Confiança','+1 Esperança e todos no Distrito recuperam 2 de Vida','Filho Perdido')),
 (dict(nome='Mapa das Brumas',custo=1,vel='R',elem='CU',alc='Qualquer',ef='Olhe as 3 próximas cartas das suas Brumas e ponha 1 no fundo. Depois, <b>+1 Confiança e +1 Urgência</b> em 1 Vulto.',ap=(1,'+2 dados'),ar=(1,'−2 dados')),
  pessoa('Sargento Druvar Faminto','2F',dict(C=3,V=2,U=3),'A tropa não come promessa.','Prazo','+1 Defesa permanente num Distrito','Saqueador Druvar')),
]
VIGIAMOR=[
 (dict(nome='Golpe do Caçador',custo=1,vel='R',elem='EE',alc='Vizinho',ef='Remova 1 Fortificação do Vulto. Depois, <b>Espada +4</b> contra ele.',ap=(2,'+2 Espada'),ar=(2,'−2 Espada')),
  criatura('Cavaleiro Sem Rosto','3f','<b>Devastar:</b> o Relógio avança 1.',forte=True)),
 (dict(nome='Carga ao Portão',custo=2,vel='L',elem='EEM',alc='Qualquer',ef='<b>Espada +5</b> contra 1 Vulto no Portão ou Acampado. Se vencer, o Distrito recupera 1 de Integridade.',ap=(2,'+2 Espada'),ar=(2,'−2 Espada')),
  criatura('Serpe Alada','3F','Voa: ataca qualquer Distrito, e as torres não a alcançam na estrada.',forte=True)),
 (dict(nome='A Palavra do Caçador',custo=1,vel='L',elem='CUM',alc='Vizinho',ef='<b>Palavra: +2 Confiança, +1 Urgência e +1 Valor</b> em 1 Vulto (portão no Valor).',ap=(1,'+1 ícone à escolha'),ar=(1,'−1 ícone')),
  pessoa('Capitã dos Mercenários','3f',dict(C=3,V=3,U=3),'Quem paga mais leva a minha espada.','Preço','+1 Defesa em 2 Distritos até o fim da onda','Senhora da Guerra')),
 (dict(nome='Aperto de Mão no Portão',custo=2,vel='L',elem='UUM',alc='Qualquer',ef='<b>Palavra: +2 Urgência e +2 Valor</b> em 1 Vulto. Se completar, +1 Esperança.',ap=(2,'+2 ícones à escolha'),ar=(1,'Desvio: leva o Prestígio')),
  pessoa('Cavaleiro Exilado','3F',dict(C=4,V=3,U=3),'Já traí um rei. Por que você confiaria em mim?','Confiança','Vira companheiro: +1 Espada em toda carta sua enquanto ele estiver na mão','Cavaleiro da Cinza')),
]
# Reserva: os outros Vultos já escritos, reescalados (para trocar versos depois do teste)
RESERVA=[
 criatura('Cão de Cinza','1f','Matilha: entra na estrada junto com o próximo Vulto.',forte=True),
 criatura('Corvo Agourento','1f','Ao chegar, dá 1 Suspeita a um mercador no Distrito.',forte=True),
 criatura('Lobo das Brumas','1F','Rápido: anda 2 casas na estrada.',forte=True),
 pessoa('Desertor de Cinza','1f',dict(C=2,V=1,U=2),'Se eu voltar, me enforcam.','Confiança','Olhe os 3 próximos Vultos das Brumas','Carrasco de Cinza'),
 pessoa('Viúva do Moinho','1f',dict(C=2,V=1,U=2),'Ninguém veio quando o moinho queimou.','Confiança','+1 Esperança','Carpideira das Brumas'),
 pessoa('Menino da Ponte','1F',dict(C=2,V=2,U=2),'Vocês só aparecem quando querem alguma coisa.','Confiança','Pegue 1 carta do descarte e ganhe 1 Crédito','Ladrão das Brumas'),
 criatura('O Vigia dos Mil Olhos','3F','Mil olhos: enquanto ele estiver na estrada, ninguém olha nem reordena as Brumas. <b>Devastar:</b> o Relógio avança 1.',forte=True),
]
INVASAO=[
 ('Fumaça no Celeiro','Celeiro',''),('Fome no Celeiro','Celeiro','Ao devastar, o Celeiro perde 1 de Integridade a mais.'),
 ('Saque no Mercado','Mercado',''),('Boatos no Mercado','Mercado','Os Vultos desta onda chegam com 1 Fortificação.'),
 ('Brasas na Forja','Forja',''),('Fornalha Apagada','Forja','Enquanto esta onda estiver na estrada, as torres da Forja não disparam.'),
 ('Escadas na Muralha','Muralha',''),('Aríete na Muralha','Muralha','No Devastar, cada Vulto desta onda tem +1 de Ataque.'),
]
DISTRITOS=[
 ('Celeiro','Quem começa a rodada aqui recupera 1 de Vida no Crescimento.',1,True),
 ('Mercado','Uma vez por rodada, a melhoria comprada por quem está aqui custa 1 Crédito a menos.',1,True),
 ('Forja','A primeira tentativa de Espada da rodada feita aqui ganha +1 Espada.',1,True),
 ('Muralha','Defesa 2 em vez de 1.',2,True),
 ('Porto','Quem está aqui e escolhe Investir ganha 3 Crédito em vez de 2.',1,False),
 ('Templo','Uma vez por rodada, vencer um Vulto pela Palavra aqui dá +1 Esperança.',1,False),
 ('Cais','Quem está aqui pode olhar a próxima carta de Invasão a qualquer momento.',1,False),
 ('Banco','Recrutar um Ofício aqui custa 1 Crédito a menos.',1,False),
]
ESPERANCA=[
 ('Degelo','Pule o próximo Explorar.'),
 ('Água Correndo','Tire todas as Fortificações de 1 onda.'),
 ('Pássaro na Janela','1 Distrito recupera 2 de Integridade (nunca acima do máximo; Distrito caído não volta).'),
 ('Broto na Neve','Cada mercador recupera 3 de Vida e pega 1 carta do descarte para a mão.'),
 ('Pegadas na Neve','Olhe as 3 próximas cartas de Invasão e ponha na ordem que quiser.'),
 ('Sino ao Longe','A onda que está no Portão volta para a Muralha.'),
]
# melhorias: nome, tipo, custo em Crédito, frente (cerca de 2 pontos), verso no Vulto (cerca de 1 ponto)
PRECEITOS=[
 ('A Porta Aberta','Lei 8',2,'+1 Confiança. Ao jogar a carta, olhe a próxima carta das suas Brumas.','+1 Confiança'),
 ('O Fio de Ariadne','Lei 9',3,'+1 Confiança e +1 dado nas tentativas de Palavra.','+1 Confiança'),
 ('O Peso do Silêncio','Lei 12',2,'+1 Urgência e +1 dado nas tentativas de Palavra.','+1 Urgência'),
 ('O Sinal Verde','Lei 13',2,'+1 Coração. Depois de rolar, se falhar, não ganha Suspeita.','+1 Urgência'),
 ('A Sombra do Vizinho','Lei 19',3,'+1 Urgência. Se a Urgência do Vulto completar, +1 Esperança.','+1 Urgência'),
 ('O Caminho Desenhado','Lei 20',3,'+1 Valor e +1 Urgência.','+1 Valor'),
 ('O Alívio Vendido','Lei 21',4,'+2 Valor (portão: só com a Urgência cheia).','+1 Valor'),
 ('A Acusação Honesta','Lei 23',3,'+1 Confiança, ou +2 se a objeção do Vulto for de Confiança.','+1 Confiança'),
]
ESPOLIOS=[
 ('Lâmina do Ferreiro','espada',3,'+1 Espada e +1 elemento Espada.','+1 Vida'),
 ('Lâmina Dentada','espada · raro',4,'+2 Espada contra Vulto sem Fortificação.','+1 Ataque'),
 ('Escudo de Carvalho','escudo',2,'Ao falhar na Espada, +2 Defesa contra o Ataque do Vulto.','+1 Vida'),
 ('Escudo de Ferro Batido','escudo · raro',3,'+1 Espada e +1 Defesa ao falhar.','+1 Ataque'),
 ('Elmo Rachado','elmo',2,'+1 dado nas tentativas de Espada.','+1 Vida'),
 ('Elmo de Vigia','elmo · raro',3,'+1 Espada. Ao jogar a carta, olhe a próxima Invasão.','+1 Ataque'),
 ('Couraça Amassada','couraça',3,'Ao falhar na Espada, tome 2 de dano a menos.','+1 Vida'),
 ('Botas de Estrada','calçado',2,'O Alcance desta carta sobe um passo (Aqui → Vizinho → Qualquer).','+1 Ataque'),
 ('Cinto de Couro Cru','cinto',2,'Quando esta carta for usada como Reforço, soma 1 a mais.','+1 Vida'),
 ('Cinto de Fivela de Bronze','cinto · raro',3,'+1 Crédito toda vez que você jogar esta carta.','+1 Vida'),
]
REI=dict(nome='O Rei-Cinza',vida='12 por jogador, +2 por Cinza, +2 por degrau de Vigília acima de Sentinela',atk='4, +1 por Cinza',
 regras=['Entra quando o Relógio enche ou quando há 3 de Cinza sobre ele.',
  '<b>Guarda:</b> não pode ser atacado enquanto houver Vulto Acampado ou onda na estrada.',
  '<b>Ação:</b> depois de cada Invasão, devasta o Distrito com mais Integridade (Ataque menos Defesa).',
  '<b>Espada:</b> cai quando a Vida zera. O progresso fica de uma rodada para a outra.',
  '<b>Palavra (rendição):</b> Confiança 3, Valor 4 e Urgência 4 por jogador. Quem conseguir ganha 5 Prestígio.'])

# ---------- Teste 2: Economia das Casas (modelo do Terraforming Mars) ----------
# Papel de cada matéria-prima, copiado da estrutura do TM (não das regras nem dos nomes):
#  desconto por tipo (aço 2, titânio 3) · acumular e converter no avanço global (plantas, calor) · sobra que se transforma (energia vira calor)
CASAS=[
 ('Therion','Forja','Ferro','Desconto','Vale <b>2 Crédito</b> ao pagar Espólios e a torre Balestra.'),
 ('Druvar','Lanças','Madeira','Desconto','Vale <b>2 Crédito</b> ao pagar torres. <b>2 Madeira:</b> um Distrito recupera 1 de Integridade.'),
 ('Lenmark','Pena','Pergaminho','Desconto','Vale <b>3 Crédito</b> ao pagar Preceitos e ao recrutar Ofícios.'),
 ('Vhalden','Trigo','Grão','Acumular','<b>Banquete (5 Grão):</b> +1 Esperança e cada mercador no Distrito escolhido recupera 3 de Vida.'),
 ('Sevrin','Chama','Cera','Acumular','<b>Vigília (5 Cera):</b> +2 Esperança, ou tire 2 de Suspeita.'),
 ('Corwen','Água','Sal','Consumir','<b>1 Sal:</b> olhe as 3 próximas cartas das suas Brumas e reordene. <b>2 Sal:</b> Chame das Brumas sem gastar o Crescimento. Na Coleta, o Sal que sobrou conserva o Grão: cada 1 vira 1 Grão.'),
]
ECONOMIA=[
 ('Coleta','No começo da rodada, receba a produção de cada Casa sua (o marcador na trilha de produção dela).'),
 ('Produção','Selo da Casa: produção 1. Aliado posto numa Casa sua: +1 (no máximo 2 Aliados por Casa).'),
 ('Mercado','Sem a Casa, compre 1 matéria-prima por 3 Crédito. Desconto só vale no tipo certo, como o aço e o titânio do Terraforming Mars.'),
 ('Teste 2 (solo)','Entram 3 Casas sorteadas. Você começa com o selo de 1 delas. As outras 2 fecham vencendo o líder (Pessoa de nível 2) pela Palavra.'),
]

# ---------- Melhorias no modelo do Unstoppable (encaixe por entalhe) ----------
# Cada melhoria entra num encaixe só: Espólio no superior, Preceito no inferior. No entalhe cabe só ícone e número.
# fr = o que aparece na frente (lista de [número, ícone]); vu = o que o Vulto ganha (V Vida, A Ataque, C/M/U ícone da Palavra).
# Ícones: E Espada, C Confiança, M Valor, U Urgência, T Estrela (qualquer ícone da Palavra), D dado, S Defesa, R Alcance, O olhar, G Crédito
MELHORIAS=[
 dict(nome='Lâmina do Ferreiro',tipo='Espólio',enc='sup',custo=3,fr=[['+1','E']],cor='E',texto='+1 Espada nesta carta.',vu='V'),
 dict(nome='Lâmina Dentada',tipo='Espólio',enc='sup',custo=4,fr=[['+2','E']],cor='E',texto='+2 Espada nesta carta. Raro.',vu='A'),
 dict(nome='Escudo de Carvalho',tipo='Espólio',enc='sup',custo=2,fr=[['+2','S']],cor='S',texto='Ao falhar na Espada, +2 Defesa contra o golpe do Vulto.',vu='V'),
 dict(nome='Escudo de Ferro Batido',tipo='Espólio',enc='sup',custo=3,fr=[['+1','E'],['+1','S']],cor='S',texto='+1 Espada e, ao falhar, +1 Defesa. Raro.',vu='A'),
 dict(nome='Elmo Rachado',tipo='Espólio',enc='sup',custo=2,fr=[['+1','D']],cor='D',texto='+1 dado nas tentativas de Espada com esta carta.',vu='V'),
 dict(nome='Elmo de Vigia',tipo='Espólio',enc='sup',custo=3,fr=[['+1','E'],['','O']],cor='D',texto='+1 Espada. Ao jogar, olhe a próxima carta de Invasão. Raro.',vu='A'),
 dict(nome='Couraça Amassada',tipo='Espólio',enc='sup',custo=3,fr=[['+3','S']],cor='S',texto='Ao falhar na Espada, +3 Defesa contra o golpe do Vulto.',vu='V'),
 dict(nome='Botas de Estrada',tipo='Espólio',enc='sup',custo=2,fr=[['+1','R']],cor='R',texto='O Alcance sobe um passo: Aqui, Vizinho, Qualquer.',vu='A'),
 dict(nome='Cinto de Couro Cru',tipo='Espólio',enc='sup',custo=2,fr=[['+1','F']],cor='F',texto='Quando esta carta for Reforço, soma 1 a mais.',vu='V',rot='reforço'),
 dict(nome='Cinto de Fivela de Bronze',tipo='Espólio',enc='sup',custo=3,fr=[['+1','G']],cor='G',texto='+1 Crédito toda vez que você jogar esta carta. Raro.',vu='V'),
 dict(nome='A Porta Aberta',tipo='Preceito',enc='inf',custo=2,fr=[['+1','C'],['','O']],cor='C',texto='+1 Confiança. Ao jogar, olhe a próxima carta das suas Brumas. (Guia, Lei 8)',vu='C'),
 dict(nome='O Fio de Ariadne',tipo='Preceito',enc='inf',custo=3,fr=[['+1','C'],['+1','D']],cor='C',texto='+1 Confiança e +1 dado nas tentativas de Palavra. (Guia, Lei 9)',vu='C'),
 dict(nome='O Peso do Silêncio',tipo='Preceito',enc='inf',custo=2,fr=[['+1','U'],['+1','D']],cor='U',texto='+1 Urgência e +1 dado nas tentativas de Palavra. (Guia, Lei 12)',vu='U'),
 dict(nome='O Sinal Verde',tipo='Preceito',enc='inf',custo=2,fr=[['+1','T']],cor='T',texto='+1 ícone da Palavra, do tipo que você escolher. (Guia, Lei 13)',vu='U'),
 dict(nome='A Sombra do Vizinho',tipo='Preceito',enc='inf',custo=3,fr=[['+2','U']],cor='U',texto='+2 Urgência. (Guia, Lei 19)',vu='U'),
 dict(nome='O Caminho Desenhado',tipo='Preceito',enc='inf',custo=3,fr=[['+1','M'],['+1','U']],cor='M',texto='+1 Valor e +1 Urgência. (Guia, Lei 20)',vu='M'),
 dict(nome='O Alívio Vendido',tipo='Preceito',enc='inf',custo=3,fr=[['+2','M']],cor='M',texto='+2 Valor. O Valor só conta com a Urgência cheia. (Guia, Lei 21)',vu='M'),
 dict(nome='A Acusação Honesta',tipo='Preceito',enc='inf',custo=3,fr=[['+2','C']],cor='C',texto='+2 Confiança. (Guia, Lei 23)',vu='C'),
]
VULTO_GANHA={'V':('+1 Vida','#6e1b1b'),'A':('+1 Ataque','#3a3027'),'C':('+1 Confiança','#2f7f99'),'M':('+1 Valor','#a07a1c'),'U':('+1 Urgência','#5e4890')}
REGRA_ENCAIXE='Preceito no verso de uma Criatura (que não negocia) vale +1 Vida.'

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
# O Vício: Medo de Insistir saiu do baralho inicial (decisão do autor, 03/12/2026: nenhuma carta inútil).
INICIAIS=[
 (dict(nome='Golpe de Guarda',custo=1,vel='R',elem='E',alc='Aqui',ef='<b>Espada +2</b> contra 1 Vulto. Se ele tiver Fortificação, remova 1 em vez de somar.',ap=(1,'+1 Espada'),ar=(1,'−1 Espada')),
  criatura('Batedor de Cinza','1f')),
 (dict(nome='Investida',custo=2,vel='L',elem='EE',alc='Vizinho',ef='Mova-se para um Distrito vizinho. <b>Espada +4</b> contra 1 Vulto lá. Se vencer, +1 Esperança.',ap=(2,'+2 Espada'),ar=(2,'−2 Espada')),
  pessoa('Saqueador de Celeiro','1F',dict(C=2,V=2,U=2),'Meus filhos comem o que eu levo.','Preço','+1 Esperança','Saqueador Cinzento')),
 (dict(nome='Carroças em Barricada',custo=1,vel='R',elem='E',alc='Aqui',ef='<b>Espada +2</b> contra 1 Vulto. O Distrito onde você está ganha <b>+2 Defesa</b> neste turno.',ap=(1,'+1 Espada e +2 Defesa'),ar=(1,'O Vulto ganha +2 Ataque')),
  pessoa('Mercenário sem Soldo','1F',dict(C=1,V=3,U=2),'Sem soldo, sem espada.','Preço','+1 Crédito','Mercenário da Cinza')),
 (dict(nome='Trégua Armada',custo=1,vel='L',elem='C',alc='Aqui',molde='palavra',ef='<b>Palavra: +1 ícone à escolha</b> em 1 Pessoa. Se ela estava na Espada, passa para a Palavra <b>sem perder o progresso</b>.',ap=(1,'Falhou: sem penalidade'),ar=(1,'Falhou: zera o progresso')),
  criatura('Sentinela de Cinza','1F')),
 (dict(nome='Palavra Mansa',custo=1,vel='R',elem='C',alc='Aqui',ef='<b>Palavra: +1 Confiança ou +1 Urgência</b> em 1 Vulto. No primeiro avanço nele, role 1 dado a mais.',ap=(1,'+1 Confiança ou Urgência'),ar=(1,'−1 ícone')),
  criatura('Lobo da Fumaça','1f')),
 (dict(nome='O Espelho do Amanhã',custo=1,vel='L',elem='UU',alc='Vizinho',ef='<b>Palavra: +2 Urgência</b> em 1 Vulto. Se a Urgência completar, ele <b>não devasta</b> nesta rodada.',ap=(1,'+1 Urgência'),ar=(1,'−1 Urgência')),
  pessoa('Desertor Assustado','1f',dict(C=2,V=1,U=2),'Ninguém vai me proteger lá dentro.','Confiança','Olhe as 3 próximas cartas das suas Brumas','Desertor Cinzento')),
 (dict(nome='Proposta Selada',custo=2,vel='L',elem='MM',alc='Vizinho',ef='<b>Palavra: +2 Valor</b> em 1 Vulto. <b>Portão:</b> só conta com a Urgência cheia. Se vencer, +2 Crédito.',ap=(2,'+2 Valor'),ar=(1,'Desvio: leva o Crédito')),
  pessoa('Cobrador dos Lenmark','1F',dict(C=2,V=2,U=2),'Dívida é dívida. Quem paga a minha?','Preço','A próxima melhoria custa 1 Crédito a menos','Cobrador da Cinza')),
 (dict(nome='Ouvir nas Tavernas',custo=1,vel='R',elem='CU',alc='Qualquer',ef='Olhe as 3 próximas cartas das suas Brumas e reordene <b>ou</b> olhe a próxima Invasão. +1 Confiança em 1 Vulto.',ap=(1,'+2 dados'),ar=(1,'−2 dados')),
  pessoa('Contrabandista','1f',dict(C=2,V=2,U=1),'O que eu ganho ficando do seu lado?','Preço','Olhe a próxima carta de Invasão','Contrabandista Cinzento')),
 (dict(nome='Bolsa de Viagem',custo=0,vel='R',elem='EM',alc='Aqui',ef='<b>Espada +1</b> contra 1 Vulto. Ganhe <b>2 Crédito</b>.',ap=(0,'Pague 2 Crédito: +2 dados'),ar=(1,'Desvio: leva o Prestígio')),
  pessoa('Arauto do Rei-Cinza','1f',dict(C=2,V=1,U=2),'O Rei-Cinza já venceu. Eu só cheguei antes.','Autoridade','+1 Esperança','Voz do Rei-Cinza')),
 (dict(nome='Golpe de Guarda',id='golpe_de_guarda_2',custo=1,vel='R',elem='E',alc='Aqui',ef='<b>Espada +2</b> contra 1 Vulto. Se ele tiver Fortificação, remova 1 em vez de somar.',ap=(1,'+1 Espada'),ar=(1,'−1 Espada')),
  criatura('Sombra do Medo','1f')),
]
GUARDIAO=[
 (dict(nome='Lâmina de Aluguel',custo=1,vel='R',elem='EE',alc='Aqui',ef='<b>Espada +3</b> contra 1 Vulto.',ap=(1,'+1 Espada'),ar=(1,'−1 Espada')),
  criatura('Serpente do Poço','2f','Quem falhar contra ela descarta 1 carta da mão (ela sussurra).',forte=True)),
 (dict(nome='Grito de Guerra',custo=2,vel='L',elem='EE',alc='Vizinho',ef='<b>Espada +4</b> contra 1 Vulto. Se vencer, cada outro Vulto no mesmo Distrito perde 1 Fortificação.',ap=(2,'+2 Espada'),ar=(1,'O Vulto ganha +2 Ataque')),
  criatura('Enxame de Gafanhotos','2F','<b>Devastar:</b> cada mercador perde 1 Crédito (come a colheita).',forte=True)),
 (dict(nome='Escudo da Muralha',custo=1,vel='R',elem='E',alc='Aqui',ef='<b>Espada +2</b> contra 1 Vulto. O Distrito onde você está ganha <b>+3 Defesa</b> neste turno e você recupera 2 de Vida.',ap=(1,'+1 Espada e +2 Defesa'),ar=(1,'O Vulto ganha +2 Ataque')),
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
# ---------- Cartas de oferta: recompensa da Etapa e loja do Mascate (pedido do autor, 03/12/2026) ----------
# Modelo de raridade do Slay the Spire (recompensa de luta comum: 60% comum, 37% incomum, 3% rara;
# slaythespire.wiki.gg/wiki/Card_Rewards). Combo condicional no molde do Dropkick (slaythespire.wiki.gg/wiki/Dropkick):
# a carta faz mais se uma condição do turno estiver cumprida. Nomes, textos e artes são do Arcvalion.
# Raridade decide o nível do Vulto no verso: comum nível 1, incomum nível 2, rara nível 3 (carta forte traz monstro forte).
# Campos novos: rar (comum/incomum/rara), molde (espada/palavra/mercador: é o "tipo" que as condições leem),
#   efx = resumo para o motor do jogo digital (o texto impresso em ef manda).
# Palavras-chave: "Compre 1 carta" = pegue 1 carta do seu descarte, ao acaso.
#   "Esgota" = depois de jogada, a carta fica fora do baralho até o fim da Etapa.
#   "Carta de Espada/Palavra" = carta com esse molde; "carta com Moeda" = tem o ícone de Moeda.
#   "Fica" = no fim do turno, esta carta não vai para o descarte com o resto da mão.
# Regra do autor (03/12/2026): nenhuma carta inútil. Toda carta causa Espada ou avança a Palavra.
OFERTA=[
 # comuns (9)
 (dict(nome='Estocada Rápida',custo=0,vel='R',elem='E',alc='Aqui',rar='comum',molde='espada',ef='<b>Espada +1</b> contra 1 Vulto. <b>Compre 1 carta.</b>',ap=(0,'+1 Espada'),ar=(0,'−1 Espada'),
   efx=dict(cam='E',E=1,compra=1)),
  criatura('Cão de Cinza','1f','Matilha: entra na estrada junto com o próximo Vulto.',forte=True)),
 (dict(nome='Corte Duplo',custo=1,vel='R',elem='EE',alc='Aqui',rar='comum',molde='espada',ef='<b>Espada +2</b> contra 1 Vulto. Se você já jogou outra carta de Espada neste turno, <b>Espada +4</b> em vez disso.',ap=(1,'+1 Espada'),ar=(1,'−1 Espada'),
   efx=dict(cam='E',E=2,se_jogou='espada',E_se=4)),
  criatura('Lobo das Brumas','1F','Rápido: anda 2 casas na estrada.',forte=True)),
 (dict(nome='Pergunta Certa',custo=1,vel='R',elem='C',alc='Aqui',rar='comum',molde='palavra',ef='<b>Palavra: +1 Confiança</b> em 1 Vulto. Se você já jogou uma carta de Espada neste turno, <b>+2 Confiança e +1 Urgência</b> em vez disso.',ap=(1,'+1 Confiança'),ar=(1,'−1 ícone'),
   efx=dict(cam='P',ic=dict(C=1),se_jogou='espada',ic_se=dict(C=2,U=1))),
  pessoa('Desertor de Cinza','1f',dict(C=2,V=1,U=2),'Se eu voltar, me enforcam.','Confiança','Olhe os 3 próximos Vultos das Brumas','Carrasco de Cinza')),
 (dict(nome='Ameaça Velada',custo=1,vel='R',elem='E',alc='Aqui',rar='comum',molde='espada',ef='<b>Espada +2</b> contra 1 Vulto. Se você já jogou uma carta de Palavra neste turno, <b>Espada +2 a mais</b>.',ap=(1,'+1 Espada'),ar=(1,'−1 Espada'),
   efx=dict(cam='E',E=2,se_jogou='palavra',E_mais=2)),
  pessoa('Menino da Ponte','1F',dict(C=2,V=2,U=2),'Vocês só aparecem quando querem alguma coisa.','Confiança','Pegue 1 carta do descarte e ganhe 1 Crédito','Ladrão das Brumas')),
 (dict(nome='Fôlego',custo=0,vel='R',elem='EU',alc='Aqui',rar='comum',molde='espada',ef='<b>Espada +1</b> contra 1 Vulto. <b>Ganhe 1 ação.</b> <b>Esgota.</b>',ap=(0,'+1 Espada'),ar=(0,'−1 dado'),
   efx=dict(cam='E',E=1,acao=1,esgota=True)),
  criatura('Fogo-Fátuo','1f','Engana: quem falhar contra ele tem 1 ação a menos no próximo turno.',forte=True)),
 (dict(nome='Troco Miúdo',custo=0,vel='R',elem='MM',alc='Aqui',rar='comum',molde='palavra',ef='<b>Palavra: +1 Valor</b> em 1 Vulto. Ganhe <b>1 Crédito</b>.',ap=(0,'Pague 1 Crédito: +1 dado'),ar=(0,'Desvio: leva 1 Crédito'),
   efx=dict(cam='P',ic=dict(V=1),cred=1)),
  criatura('Corvo Agourento','1f','Ao chegar, o mercador no Distrito perde 1 Crédito.',forte=True)),
 (dict(nome='Escudo Erguido',custo=1,vel='R',elem='E',alc='Aqui',rar='comum',molde='espada',ef='<b>Espada +1</b> contra 1 Vulto. O Distrito ganha <b>+2 Defesa</b> neste turno. A próxima carta de Espada neste turno ganha <b>Espada +2</b>.',ap=(1,'+2 Defesa'),ar=(1,'O Vulto ganha +2 Ataque'),
   efx=dict(cam='E',E=1,def_=2,proxima=dict(molde='espada',E=2))),
  pessoa('Viúva do Moinho','1f',dict(C=2,V=1,U=2),'Ninguém veio quando o moinho queimou.','Confiança','+1 Esperança','Carpideira das Brumas')),
 (dict(nome='Promessa de Pão',custo=1,vel='R',elem='CM',alc='Aqui',rar='comum',molde='palavra',ef='<b>Palavra: +1 Confiança e +1 Valor</b> em 1 Vulto. Se você tem 5 Crédito ou mais, <b>+1 Urgência</b>.',ap=(1,'+1 Valor'),ar=(1,'Desvio: leva o Crédito'),
   efx=dict(cam='P',ic=dict(C=1,V=1),se_credito=5,ic_mais=dict(U=1))),
  pessoa('Mendiga da Encruzilhada','1f',dict(C=2,V=1,U=2),'Pão hoje. Promessa é para quem já comeu.','Preço','+1 Esperança','Fome Cinzenta')),
 (dict(nome='Lenha na Fogueira',custo=1,vel='R',elem='U',alc='Aqui',rar='comum',molde='palavra',ef='<b>Palavra: +2 Urgência</b> em 1 Vulto. Conta como <b>2 cartas</b> para o Combo.',ap=(1,'+1 Urgência'),ar=(1,'−1 Urgência'),
   efx=dict(cam='P',ic=dict(U=2),combo_conta=2)),
  pessoa('Ferreiro sem Freguesia','1F',dict(C=2,V=2,U=2),'Ninguém compra ferro de quem perdeu a guerra.','Confiança','+2 Crédito','Ferreiro da Cinza')),
 # incomuns (6)
 (dict(nome='Fúria Crescente',custo=1,vel='R',elem='EE',alc='Aqui',rar='incomum',molde='espada',ef='<b>Espada +2</b> contra 1 Vulto, e <b>+1</b> para cada carta de Espada que você já jogou neste turno.',ap=(1,'+1 Espada'),ar=(1,'−1 Espada'),
   efx=dict(cam='E',E=2,por_jogada='espada',E_por=1)),
  criatura('Lobisomem','2F','Cada falha contra ele lhe dá +1 Ataque até ele cair.',forte=True)),
 (dict(nome='Boa Prosa',custo=1,vel='R',elem='CU',alc='Aqui',rar='incomum',molde='palavra',ef='<b>Palavra: +1 ícone à escolha</b> em 1 Vulto para cada carta que você já jogou neste turno (até +3).',ap=(1,'+1 ícone à escolha'),ar=(1,'−1 ícone'),
   efx=dict(cam='P',qualquer_por_jogada=1,max=3)),
  pessoa('Juiz Comprado','2F',dict(C=3,V=2,U=3),'A lei é de quem paga a vela.','Autoridade','+2 Crédito','Juiz da Cinza')),
 (dict(nome='Golpe e Recuo',custo=1,vel='R',elem='E',alc='Aqui',rar='incomum',molde='espada',ef='<b>Espada +3</b> contra 1 Vulto. Se vencer, <b>ganhe 1 ação e compre 1 carta</b>.',ap=(1,'+1 Espada'),ar=(1,'−1 Espada'),
   efx=dict(cam='E',E=3,vit_acao=1,vit_compra=1)),
  criatura('Lavadeira da Noite','2f','<b>Devastar:</b> o Distrito não recupera Integridade até o fim da onda.',forte=True)),
 (dict(nome='Bolsa Cheia',custo=1,vel='R',elem='MM',alc='Aqui',rar='incomum',molde='palavra',ef='<b>Palavra: +1 Valor</b> em 1 Vulto. Ganhe <b>2 Crédito</b>. Até o fim do turno, cada carta com Moeda que você jogar dá <b>+1 Crédito</b>.',ap=(1,'Pague 2 Crédito: +2 dados'),ar=(1,'Desvio: leva o Crédito'),
   efx=dict(cam='P',ic=dict(V=1),cred=2,turno_moeda_cred=1)),
  pessoa('Moleiro Endividado','2f',dict(C=2,V=2,U=3),'O moinho é do banco. Eu sou só o barulho.','Preço','+2 Crédito','Moleiro Cinzento')),
 (dict(nome='Duas Línguas',custo=1,vel='R',elem='EC',alc='Aqui',rar='incomum',molde='palavra',ef='Escolha: <b>Espada +3</b> ou <b>Palavra: +2 ícones à escolha</b> em 1 Vulto. Trocar de caminho com esta carta <b>não zera</b> o progresso.',ap=(1,'+1 Espada ou +1 ícone'),ar=(1,'−1 ícone'),
   efx=dict(cam='EP',E=3,qualquer=2,troca_sem_zerar=True)),
  pessoa('Capitão do Porto','2f',dict(C=3,V=1,U=3),'O porto fecha ao pôr do sol. Para todos.','Prazo','Olhe as 3 próximas cartas das suas Brumas','Capitão da Cinza')),
 (dict(nome='Fogo Cruzado',custo=2,vel='R',elem='EE',alc='Aqui',rar='incomum',molde='espada',ef='<b>Espada +3</b> contra 1 Vulto e <b>Espada +2</b> contra outro Vulto da mesma onda ou do mesmo Distrito.',ap=(2,'+2 Espada'),ar=(1,'O Vulto ganha +2 Ataque'),
   efx=dict(cam='E',E=3,segundo_alvo=2)),
  criatura('Kikimora','2f','Ao chegar, 1 carta da sua mão, ao acaso, vai para o descarte.',forte=True)),
 # raras (3)
 (dict(nome='Lâmina Faminta',custo=1,vel='R',elem='EE',alc='Aqui',rar='rara',molde='espada',ef='<b>Espada +3</b> contra 1 Vulto. Cada vez que vencer um Vulto, esta carta ganha <b>Espada +1</b> até o fim da partida.',ap=(1,'+1 Espada'),ar=(1,'−1 Espada'),
   efx=dict(cam='E',E=3,cresce_ao_vencer=1)),
  criatura('Mula sem Cabeça','3f','<b>Devastar:</b> o Distrito vizinho também perde 1 de Integridade.',forte=True)),
 (dict(nome='Voz do Arauto',custo=2,vel='R',elem='CUM',alc='Aqui',rar='rara',molde='palavra',ef='<b>Palavra: +2 Confiança e +2 Urgência</b> em 1 Vulto. Até o fim do turno, suas cartas de Palavra custam <b>1 ação a menos</b>.',ap=(2,'+2 ícones à escolha'),ar=(1,'Desvio: leva o Prestígio'),
   efx=dict(cam='P',ic=dict(C=2,U=2),turno_desconto=dict(molde='palavra',n=1))),
  pessoa('Magistrada dos Lenmark','3F',dict(C=3,V=3,U=4),'Assine aqui, e Valderren será sua. No papel.','Autoridade','+1 Esperança e a próxima melhoria custa 2 Crédito a menos','Juíza da Cinza')),
 (dict(nome='Hora da Coragem',custo=1,vel='R',elem='EU',alc='Aqui',rar='rara',molde='espada',ef='<b>Espada +2</b> contra 1 Vulto. Até o fim do turno, o <b>Combo não tem teto</b>: cada carta jogada dá +1 na próxima tentativa. <b>Esgota.</b>',ap=(1,'+1 Espada'),ar=(1,'−1 dado'),
   efx=dict(cam='E',E=2,combo_sem_teto=True,esgota=True)),
  criatura('O Vigia dos Mil Olhos','3F','Mil olhos: enquanto ele estiver na estrada, ninguém olha nem reordena as Brumas. <b>Devastar:</b> o Relógio avança 1.',forte=True)),
 # ---- lote 2 (03/12/2026) ----
 # comuns (6)
 (dict(nome='Martelo de Cerco',custo=1,vel='R',elem='EE',alc='Aqui',rar='comum',molde='espada',ef='<b>Espada +2</b> contra 1 Vulto. Se ele tiver Fortificação, remova todas e <b>Espada +2 a mais</b>.',ap=(1,'+1 Espada'),ar=(1,'−1 Espada'),
   efx=dict(cam='E',E=2,tira_toda_fort=True,E_se_fort=2)),
  criatura('Rato das Criptas','1f','Roedor: ao chegar, 1 carta do seu descarte sai do baralho até o fim da Etapa.',forte=True)),
 (dict(nome='Sangue Quente',custo=0,vel='R',elem='E',alc='Aqui',rar='comum',molde='espada',ef='Perca <b>2 de Vida</b>. <b>Espada +3</b> contra 1 Vulto.',ap=(0,'+1 Espada'),ar=(0,'−1 Espada'),
   efx=dict(cam='E',E=3,perde_vida=2)),
  criatura('Gato Preto da Viela','1F','Azar: a primeira tentativa contra ele em cada turno rola 1 dado a menos.',forte=True)),
 (dict(nome='Palavra Guardada',custo=1,vel='R',elem='C',alc='Aqui',rar='comum',molde='palavra',ef='<b>Palavra: +2 Confiança</b> em 1 Vulto. <b>Fica.</b>',ap=(1,'+1 Confiança'),ar=(1,'−1 ícone'),
   efx=dict(cam='P',ic=dict(C=2),fica=True)),
  pessoa('Coveiro Bêbado','1f',dict(C=2,V=1,U=2),'Enterro gente boa todo dia. Por que ajudar você?','Confiança','+1 Esperança','Coveiro da Cinza')),
 (dict(nome='Olhar Firme',custo=1,vel='R',elem='U',alc='Aqui',rar='comum',molde='palavra',ef='<b>Palavra: +2 Urgência</b> em 1 Vulto. Se for a primeira carta do turno, <b>compre 1 carta</b>.',ap=(1,'+1 Urgência'),ar=(1,'−1 Urgência'),
   efx=dict(cam='P',ic=dict(U=2),se_primeira_compra=1)),
  pessoa('Vendedora de Velas','1f',dict(C=2,V=1,U=2),'Vela acesa não espanta a Névoa. Mas vende.','Preço','+1 Crédito','Vela Apagada')),
 (dict(nome='Pedras do Caminho',custo=1,vel='R',elem='E',alc='Aqui',rar='comum',molde='espada',ef='<b>Espada +1</b> contra 1 Vulto, e <b>+1</b> para cada carta de Espada no seu descarte (até +4).',ap=(1,'+1 Espada'),ar=(1,'−1 Espada'),
   efx=dict(cam='E',E=1,por_descarte='espada',E_por=1,max=4)),
  criatura('Sapo de Cinza','1f','Veneno: quem falhar contra ele perde 1 de Vida a mais.',forte=True)),
 (dict(nome='Moeda no Chão',custo=1,vel='R',elem='EM',alc='Aqui',rar='comum',molde='espada',ef='<b>Espada +2</b> contra 1 Vulto. Se você tem 5 Crédito ou mais, <b>compre 1 carta</b>.',ap=(1,'+1 Espada'),ar=(1,'Desvio: leva 1 Crédito'),
   efx=dict(cam='E',E=2,se_credito=5,compra_se=1)),
  pessoa('Aprendiz Fugido','1F',dict(C=2,V=2,U=2),'Meu mestre me batia. Você vai bater também?','Confiança','Compre 1 carta','Aprendiz da Cinza')),
 # incomuns (4)
 (dict(nome='Carga de Cavalaria',custo=2,vel='R',elem='EE',alc='Aqui',rar='incomum',molde='espada',ef='<b>Espada +6</b> contra 1 Vulto. Se vencer, outro Vulto da mesma onda leva <b>Espada +2</b>.',ap=(2,'+2 Espada'),ar=(2,'−2 Espada'),
   efx=dict(cam='E',E=6,vit_segundo_alvo=2)),
  criatura('Cavalo d’Água','2F','Afoga: quem falhar contra ele descarta 1 carta da mão.',forte=True)),
 (dict(nome='Desarmar',custo=1,vel='R',elem='EC',alc='Aqui',rar='incomum',molde='espada',ef='<b>Espada +2</b> contra 1 Vulto, e ele tem <b>−2 de Ataque</b> até o fim do turno. Se for uma Pessoa, também <b>+1 Confiança</b>.',ap=(1,'+1 Espada'),ar=(1,'−1 Espada'),
   efx=dict(cam='E',E=2,ataque_menos=2,se_pessoa_ic=dict(C=1))),
  pessoa('Velha do Pântano','2F',dict(C=3,V=2,U=3),'Já vi três reis caírem. Você é só o quarto erro.','Autoridade','+1 Esperança e recupere 3 de Vida','Velha da Cinza')),
 (dict(nome='Coro da Taverna',custo=1,vel='R',elem='CU',alc='Aqui',rar='incomum',molde='palavra',ef='<b>Palavra: +1 Confiança e +1 Urgência</b> em 1 Vulto, e <b>+1 ícone à escolha</b> para cada carta de Palavra no seu descarte (até +3).',ap=(1,'+1 ícone à escolha'),ar=(1,'−1 ícone'),
   efx=dict(cam='P',ic=dict(C=1,U=1),qualquer_por_descarte='palavra',max=3)),
  pessoa('Agiota das Criptas','2f',dict(C=2,V=2,U=3),'Os mortos também devem. E pagam juros.','Preço','+3 Crédito','Agiota da Cinza')),
 (dict(nome='Sangria',custo=1,vel='R',elem='E',alc='Aqui',rar='incomum',molde='espada',ef='<b>Espada +2</b> contra 1 Vulto. Depois, se quiser, perca <b>1 de Vida</b> e <b>compre 2 cartas</b>.',ap=(1,'+1 Espada'),ar=(1,'−1 Espada'),
   efx=dict(cam='E',E=2,opcional=dict(perde_vida=1,compra=2))),
  criatura('Nixe do Poço','2f','Canto: ao chegar, a carta mais cara da sua mão custa 1 a mais neste turno.',forte=True)),
 # raras (2)
 (dict(nome='Fúria do Sangue',custo=1,vel='R',elem='EE',alc='Aqui',rar='rara',molde='espada',ef='<b>Espada +2</b> contra 1 Vulto, e <b>+1</b> para cada 2 de Vida que faltam a você (até +6).',ap=(1,'+1 Espada'),ar=(1,'−1 Espada'),
   efx=dict(cam='E',E=2,por_vida_faltando=2,max=6)),
  criatura('Draugr','3F','Morto que volta: na primeira vez que a Vida dele zerar, ele volta com 3 de Vida.',forte=True)),
 (dict(nome='Acordo de Ouro',custo=2,vel='R',elem='MMC',alc='Aqui',rar='rara',molde='palavra',ef='<b>Palavra: +1 ícone à escolha</b> em 1 Vulto para cada 3 Crédito que você tem (até +4). O Crédito <b>não</b> é gasto.',ap=(2,'+2 ícones à escolha'),ar=(1,'Desvio: leva o Crédito'),
   efx=dict(cam='P',qualquer_por_credito=3,max=4)),
  pessoa('Duquesa sem Herdeiros','3f',dict(C=3,V=3,U=3),'Tudo o que é meu morre comigo. Inclusive você.','Prazo','+1 Esperança e +3 Crédito','Duquesa da Cinza')),

]
# Reserva: os outros Vultos já escritos, reescalados (para trocar versos depois do teste)
RESERVA=[  # os 7 Vultos que estavam aqui foram para o verso das cartas de OFERTA (03/12/2026)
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

# Chefes da Descida (roguelite/mesa/DESCIDA.md). Sorteio por dificuldade (pedido do autor, 04/12/2026):
# cada Profundeza sorteia o guardião entre os chefes da dificuldade dela (1, 2 ou 3). O Rei-Cinza (REI) não entra no
# sorteio: é sempre o chefe final, depois do guardião da Profundeza 3.
# Chefe tem de ser humanoide de lenda, para convencer pela Palavra fazer sentido (pedido do autor, 04/12/2026).
# Fontes: Baba Yaga en.wikipedia.org/wiki/Baba_Yaga; Cavaleiro Verde en.wikipedia.org/wiki/Green_Knight;
# Koschei en.wikipedia.org/wiki/Koshchei; Arawn en.wikipedia.org/wiki/Arawn (consultadas em 04/12/2026).
# Números na escala da Descida (Carpideira 13/3, Barqueiro 17/4, Rei-Cinza 20/4).
CHEFES=[
 dict(id='carpideira',nome='A Carpideira da Névoa',dificuldade=1,vida=20,atk=3,pal=dict(C=3,V=3,U=5),sala='sala_chefe_criptas',
  regras=['<b>Lamento:</b> enquanto houver Vulto na estrada, ela recupera 2 de Vida por turno.','<b>Pranto:</b> na metade da Vida, recupera 6 e chama 2 Vultos.'],fala='Choro por todos que a Névoa levou. Logo chorarei por você.'),
 dict(id='senhora_meio_dia',nome='A Senhora do Meio-Dia',dificuldade=1,vida=18,atk=3,pal=dict(C=3,V=2,U=5),sala='sala_chefe_meio_dia',origem='Eslava (Południca)',
  regras=['<b>Pergunta do meio-dia:</b> encerrou o turno com ação sobrando, perde 2 de Vida.','<b>Sol a pino:</b> a cada 3 turnos, ataca em dobro.'],
  fala='Responda antes que o sol se mova. Quem hesita, eu ceifo.',vitoria='A sombra volta ao chão. O sol de pedra se apaga e a escada aparece.'),
 dict(id='barqueiro',nome='O Barqueiro sem Rosto',dificuldade=2,vida=26,atk=4,pal=dict(C=5,V=5,U=5),sala='sala_chefe_rio',
  regras=['<b>Pedágio:</b> a cada turno, cobra 1 Crédito; sem Crédito, cobra 1 de Vida.','<b>Moeda na boca:</b> todo turno leva 1 carta da sua mão; todas voltam quando ele cai.'],fala='Toda travessia tem preço. O seu já foi pago por outros.'),
 dict(id='baba_yaga',nome='A Baba Yaga',dificuldade=2,vida=24,atk=4,pal=dict(C=5,V=5,U=3),sala='sala_chefe_baba_yaga',origem='Eslava (Baba Yaga)',
  regras=['<b>Tarefa impossível:</b> turno com carta de Palavra, ela ataca −2; sem, ataca +2.','<b>O caldeirão:</b> na metade da Vida, recupera 8; depois, +2 a cada turno sem Palavra.'],
  fala='Veio por vontade própria ou foi mandado? Responda direito.',vitoria='A cabana dobra as pernas e se deita. A velha aponta a escada e some no mato.'),
 dict(id='cavaleiro_verde',nome='O Cavaleiro Verde',dificuldade=3,vida=33,atk=4,pal=dict(C=6,V=5,U=6),sala='sala_chefe_cavaleiro',origem='Inglesa (Sir Gawain e o Cavaleiro Verde, séc. XIV)',
  regras=['<b>Golpe por golpe:</b> depois de um turno em que você tirou 9+ de Vida dele, o próximo ataque vem com +3.','<b>A cabeça volta:</b> na primeira vez que cai, se levanta com metade da Vida.'],
  fala='Um golpe seu agora. Um golpe meu depois. Esse é o trato.',vitoria='O gigante verde recolhe o machado e faz uma reverência. O trato está cumprido.'),
 dict(id='koschei',nome='Koschei, o Imortal',dificuldade=3,vida=30,atk=4,pal=dict(C=5,V=6,U=6),sala='sala_chefe_koschei',origem='Eslava (A morte de Koschei, o Imortal)',
  regras=['<b>A morte no ovo:</b> pela Espada, não cai abaixo de 1 de Vida até você completar uma trilha de Palavra.','<b>Imortal:</b> não perde mais de 9 de Vida por turno.'],
  fala='Pode me cortar quanto quiser. Minha morte não está aqui.',vitoria='O ovo racha, a agulha quebra. O velho rei vira pó dentro da coroa.'),
 dict(id='arawn',nome='Arawn, Rei do Outro Mundo',dificuldade=3,vida=32,atk=4,pal=dict(C=6,V=6,U=5),sala='sala_chefe_arawn',origem='Galesa (Pwyll, Primeiro Ramo do Mabinogi)',
  regras=['<b>A matilha:</b> no início do turno, se não houver Cão Branco (3/2, só Espada) na estrada, solta 1.','<b>A caçada:</b> os Cães Brancos na estrada ganham +1 de Ataque a cada turno.'],
  fala='Você caçou na minha terra. Ou paga com sangue, ou fazemos um acordo.',vitoria='O rei sopra a trompa e a matilha recua para a névoa. O acordo está feito.'),
]
# Vida dos chefes ×1,5, Elites ×1,25, Palavra dos chefes ×1,5 (arredonda para cima); regras de Vida em proporção; Ira a cada 3 turnos;
# revide na hora ("O chefe bate NA TELA", DESCIDA.md, 04/12/2026). Mesmos números no digital e na mesa.
# Chefes mais fortes e 5 Profundezas (autor, 04/12/2026; roguelite/mesa/DESCIDA.md): todo chefe e toda Elite ataca todo turno,
# revida (REVIDE), está na mesa desde o 1º turno da luta e, no fim de todo turno, ataca a cidade (o bairro mais forte, contra a Defesa dele)
# e o mercador; a Guarda segura no máximo metade do golpe do chefe ("O chefe SEMPRE bate", DESCIDA.md). Antes: entrava depois de 3 ondas (o Rei-Cinza, depois de 2; na Profundeza 5 a Elite é a comum, sem criatura; meta de 35% de Descidas completas com o Legado inteiro, mesa/LEGADO.md). P1 dificuldade 1; P2 e P3 os dois de dificuldade 2, sem repetir; P4 um de
# dificuldade 3; P5 o Rei-Cinza da Descida (REI_DESCIDA). Elites: P2 Vodianói; P3 e P4 criaturas de dificuldade 3, sem repetir. Audiência: votam no máximo 3 Aliados; o Rei-Cinza resiste 9.
REVIDE='<b>Revida na hora:</b> cada carta que o acerta e não o derruba leva 1 de dano de volta.'
# Ira (regra geral, fora da carta, 04/12/2026; era "Fúria", trocado para não confundir com Fúria Crescente e Fúria do Sangue): todo chefe e toda Elite ganha +1 de Ataque a cada 3 turnos na mesa, em todas as Profundezas. O Rei-Cinza não tem Ira: as 3 fases são a fúria dele (Acampamento 2.0, mesa/LEGADO.md, 04/12/2026).
REI_DESCIDA=dict(id='rei_cinza_descida',nome='O Rei-Cinza',dificuldade='final',vida=20,atk=4,pal=dict(C=3,V=4,U=4),sala='sala_chefe_coracao',
  arte='04_rei_coroado',
  regras=['<b>Três fases:</b> ao cair, renasce com 16 de Vida e +1 de Ataque. Na metade dessa Vida, arde: cada carta jogada custa 1 de Vida, e ele não perde mais de 5 por turno.'],
  fala='A Névoa sou eu. Você só chegou ao fundo dela.')
# O Rei-Cinza de REI é o da mesa de Valderren (outro modo); o da Descida é REI_DESCIDA, sempre na Profundeza 5.

# Elites da Descida: criaturas grandes do bestiário, lutas só de Espada no meio da Profundeza (pal=None: não ouvem, não negociam).
# Eram chefes; viraram Elites porque não faz sentido convencer um bicho (autor, 04/12/2026).
ELITES=[
 dict(id='vodianoi',nome='O Vodianói',dificuldade=2,vida=16,atk=3,pal=None,sala='sala_chefe_vodianoi',origem='Eslava (Vodyanoy)',
  regras=['<b>Afoga:</b> quando ele ataca, se você não ganhou Defesa neste turno, perde 2 de Vida a mais.'],
  fala='A água guarda tudo o que cai nela. Você também vai ficar.',vitoria='O açude baixa. No fundo, entre as lanternas afogadas, uma passagem seca.'),
 dict(id='twrch_trwyth',nome='Twrch Trwyth, o Javali-Rei',dificuldade=3,vida=20,atk=4,pal=None,sala='sala_chefe_twrch',origem='Galesa (Culhwch e Olwen)',
  regras=['<b>Fuga pelas terras:</b> na primeira vez que cair à metade da Vida, sai da mesa por 1 turno e deixa 2 Javalis (Vultos de nível 1) na estrada.'],
  fala='(Um bramido que faz a pedra tremer. Entre as orelhas, o pente e a tesoura brilham.)',vitoria='O Javali-Rei tomba. O pente e a tesoura rolam até os seus pés.'),
 dict(id='zmei',nome='O Zmei de Três Cabeças',dificuldade=3,vida=19,atk=2,pal=None,sala='sala_chefe_zmei',origem='Eslava (Zmei)',
  regras=['<b>Três cabeças:</b> ataca 3 vezes por turno. A cada 7 de dano que sofre, perde uma cabeça (um ataque).'],
  fala='Uma cabeça pergunta, outra ri, a terceira já tem fome.',vitoria='A última cabeça se cala. O ouro do covil é seu.'),
 dict(id='nuckelavee',nome='O Nuckelavee',dificuldade=3,vida=18,atk=3,pal=None,sala='sala_chefe_nuckelavee',origem='Órcadas, Escócia',
  regras=['<b>Bafo negro:</b> no fim de cada turno, você perde 2 de Vida, e a Defesa não segura.'],
  fala='(O bafo negro murcha tudo o que toca. O único olho se fixa em você.)',vitoria='A fumaça se desfaz no mar escuro. O ar volta a ser respirável.'),
]

# Subchefes da Descida (pedido do autor, 05/12/2026: "precisamos também de mais sub-bosses, subchefes de cada fase").
# Dois por Profundeza, um sorteado por partida. Ficam no meio da Profundeza (andar 3 do mapa, a fileira inteira): todo caminho
# passa por um. São gente da Forração a serviço da Névoa, com Palavra (dá para convencer, sem Audiência). Personagens originais.
# Só entram no jogo quando a carta chegar da sessão de arte (cartas/mao e cartas/jogo/<id>.webp).
SUBCHEFES=[
 dict(id='coveiro_de_cinza',nome='O Coveiro de Cinza',prof=0,vida=12,atk=2,pal=dict(C=2,V=2,U=2),efeito='cova',
  regras=['<b>Cova rasa:</b> no fim do turno, se há menos de 2 Vultos na estrada, ele desenterra 1.'],
  fala='Cada cova que eu abro já tem dono. Esta aqui tem o seu tamanho.',vitoria='A pá cai no chão. As covas abertas ficam vazias, pela primeira vez.'),
 dict(id='sineira_das_criptas',nome='A Sineira das Criptas',prof=0,vida=11,atk=2,pal=dict(C=2,V=2,U=2),efeito='dobre',
  regras=['<b>Dobre:</b> a cada 2 turnos, o sino toca e você perde 1 de energia nesse turno.'],
  fala='Cada badalada é um nome. O próximo nome é o seu.',vitoria='A corda arrebenta. O sino fica mudo, e o silêncio pesa mais que o som.'),
 dict(id='pescadora_de_rostos',nome='A Pescadora de Rostos',prof=1,vida=14,atk=3,pal=dict(C=3,V=2,U=3),efeito='anzol',
  regras=['<b>Anzol:</b> no fim do turno, se você tem 3 ou mais de Crédito, ela fisga 2.'],
  fala='No rio de cinza, todo rosto boia. Eu só pesco os que valem alguma coisa.',vitoria='A rede rasga. Os rostos afundam devagar, e alguns parecem aliviados.'),
 dict(id='faroleiro_afogado',nome='O Faroleiro Afogado',prof=1,vida=15,atk=3,pal=dict(C=3,V=3,U=2),efeito='mare',
  regras=['<b>Maré:</b> nos turnos pares, a maré sobe e ele recupera 3 de Vida.'],
  fala='A luz não é para guiar. É para atrair.',vitoria='A lanterna do farol se apaga. No escuro, você enxerga a outra margem.'),
 dict(id='mordomo_dos_saloes',nome='O Mordomo dos Salões',prof=2,vida=16,atk=3,pal=dict(C=3,V=3,U=3),efeito='etiqueta',
  regras=['<b>Etiqueta:</b> a 1ª carta que você joga em cada turno custa 1 de energia a mais.'],
  fala='O senhor da casa não recebe sem hora marcada. E a sua hora já passou.',vitoria='O mordomo dobra a toalha, faz uma mesura e sai por uma porta que não estava ali.'),
 dict(id='escultora_de_ecos',nome='A Escultora de Ecos',prof=2,vida=15,atk=3,pal=dict(C=3,V=3,U=3),efeito='eco',
  regras=['<b>Eco:</b> no fim do turno, ataca você uma segunda vez, com metade do Ataque.'],
  fala='Toda voz que bate nestas paredes fica presa. Eu dou forma a ela.',vitoria='As estátuas racham. Por um instante, os salões repetem o seu nome, e depois esquecem.'),
 dict(id='lenhador_sem_sombra',nome='O Lenhador sem Sombra',prof=3,vida=18,atk=3,pal=dict(C=4,V=3,U=3),efeito='corte',
  regras=['<b>Corte raso:</b> no fim do turno, todos os bairros que ainda estão de pé perdem 1 de vida.'],
  fala='Lá em cima vocês cortaram as árvores. Aqui embaixo eu corto o que vocês plantaram.',vitoria='O machado fica cravado numa raiz. A raiz sangra seiva, e a seiva brilha.'),
 dict(id='pastora_de_raizes',nome='A Pastora de Raízes',prof=3,vida=17,atk=3,pal=dict(C=3,V=4,U=3),efeito='seiva',
  regras=['<b>Seiva:</b> na metade da Vida, recupera 5 e ganha +1 de Ataque.'],
  fala='As raízes não têm pressa. Elas esperam você deitar.',vitoria='As raízes se encolhem para o teto. No chão, a trilha volta a aparecer.'),
 dict(id='arauto_do_trono',nome='O Arauto do Trono',prof=4,vida=20,atk=3,pal=dict(C=4,V=4,U=4),efeito='decreto',
  regras=['<b>Decreto:</b> a cada turno, lê mais uma lei do Rei-Cinza e ganha +1 de Ataque.'],
  fala='Por ordem do trono, toda luz é proibida. Inclusive a sua.',vitoria='O pergaminho dos decretos vira cinza nas mãos dele. Ninguém mais lê as leis do trono.'),
 dict(id='guardia_do_veu',nome='A Guardiã do Véu',prof=4,vida=19,atk=4,pal=dict(C=4,V=4,U=4),efeito='veu',
  regras=['<b>Véu:</b> não perde mais de 6 de Vida por turno.'],
  fala='Atrás deste véu está o trono. Atrás do trono, o fim de Valderren.',vitoria='O véu se rasga de cima a baixo. Lá no fundo, o trono espera, vazio de desculpas.'),
]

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
 dict(nome='Escudo de Carvalho',tipo='Espólio',enc='sup',custo=2,fr=[['+2','S']],cor='S',texto='Ao jogar esta carta, ganhe 2 de Guarda.',vu='V'),
 dict(nome='Escudo de Ferro Batido',tipo='Espólio',enc='sup',custo=3,fr=[['+1','E'],['+1','S']],cor='S',texto='+1 Espada e, ao jogar, 1 de Guarda. Raro.',vu='A'),
 dict(nome='Elmo Rachado',tipo='Espólio',enc='sup',custo=2,fr=[['+1','D']],cor='D',texto='+1 dado nas tentativas de Espada com esta carta.',vu='V'),
 dict(nome='Elmo de Vigia',tipo='Espólio',enc='sup',custo=3,fr=[['+1','E'],['+1','N']],cor='D',texto='+1 Espada. Na primeira vez em cada turno que jogar esta carta, compre 1 carta. Raro.',vu='A'),
 dict(nome='Couraça Amassada',tipo='Espólio',enc='sup',custo=3,fr=[['+3','S']],cor='S',texto='Ao jogar esta carta, ganhe 3 de Guarda.',vu='V'),
 dict(nome='Botas de Estrada',tipo='Espólio',enc='sup',custo=2,fr=[['+1','P']],cor='U',texto='Esta carta sempre sobe 1 degrau da Escada, seja qual for o custo.',vu='A'),
 dict(nome='Cinto de Couro Cru',tipo='Espólio',enc='sup',custo=2,fr=[['+1','Z']],cor='T',texto='Quando esta carta vencer um Vulto, ganhe 1 de energia.',vu='V'),
 dict(nome='Cinto de Fivela de Bronze',tipo='Espólio',enc='sup',custo=3,fr=[['+1','G']],cor='G',texto='+1 Crédito toda vez que você jogar esta carta. Raro.',vu='V'),
 dict(nome='A Porta Aberta',tipo='Preceito',enc='inf',custo=2,fr=[['+1','C'],['','O']],cor='C',texto='+1 Confiança. Se esta for a primeira carta neste alvo, role 1 dado a mais. (Guia, Lei 8)',vu='C'),
 dict(nome='O Fio de Ariadne',tipo='Preceito',enc='inf',custo=3,fr=[['+1','C'],['+1','D']],cor='C',texto='+1 Confiança e +1 dado de Palavra. Ao convencer com esta carta, compre 1 carta. (Guia, Lei 9)',vu='C'),
 dict(nome='O Peso do Silêncio',tipo='Preceito',enc='inf',custo=2,fr=[['+1','U'],['+1','D']],cor='U',texto='+1 Urgência e +1 dado de Palavra. Ameaçar com esta carta não tira Confiança. (Guia, Lei 12)',vu='U'),
 dict(nome='O Sinal Verde',tipo='Preceito',enc='inf',custo=2,fr=[['+1','T']],cor='T',texto='+1 ícone à escolha. Esta carta passa pelo cadeado: o Valor conta mesmo sem a Urgência cheia. (Guia, Lei 13)',vu='U'),
 dict(nome='A Sombra do Vizinho',tipo='Preceito',enc='inf',custo=3,fr=[['+2','U']],cor='U',texto='+2 Urgência. A Urgência que sobrar desta carta vira Valor. (Guia, Lei 19)',vu='U'),
 dict(nome='O Caminho Desenhado',tipo='Preceito',enc='inf',custo=3,fr=[['+1','M'],['+1','U']],cor='M',texto='+1 Valor e +1 Urgência. Se a Confiança do alvo já está cheia, +2 ícones à escolha. (Guia, Lei 20)',vu='M'),
 dict(nome='O Alívio Vendido',tipo='Preceito',enc='inf',custo=3,fr=[['+2','M']],cor='M',texto='+2 Valor. Ao convencer com esta carta, recupere 2 de Vida. (Guia, Lei 21)',vu='M'),
 dict(nome='A Acusação Honesta',tipo='Preceito',enc='inf',custo=3,fr=[['+2','C']],cor='C',texto='+2 Confiança. Ao Confundir com esta carta, +2 de Confuso. (Guia, Lei 23)',vu='C'),
]
VULTO_GANHA={'V':('+1 Vida','#6e1b1b'),'A':('+1 Ataque','#3a3027'),'C':('+1 Confiança','#2f7f99'),'M':('+1 Valor','#a07a1c'),'U':('+1 Urgência','#5e4890')}
REGRA_ENCAIXE='Preceito no verso de uma Criatura (que não negocia) vale +1 Vida.'

# Simulação grosseira de uma partida SOLO do kit do Teste 1, com um robô guloso.
# Simplificações (otimistas para o jogador): alcance ignorado, Palavra conta ícones no total (sem tipo nem portão),
# sem torres, sem melhorias, sem Chamar das Brumas. (Pessimistas): o robô não compra melhoria nem torre.
import random,statistics as st,sys
import cartas as K,os
CAIVOLTA=os.environ.get('CAIVOLTA','0')=='1';KEEP=os.environ.get('KEEP','0')=='1';DANO1=os.environ.get('DANO1','0')=='1';RELN=int(os.environ.get('REL','8'));REFILP=os.environ.get('REFILP','0')=='1';CALMA=int(os.environ.get('CALMA','0'));TORRES=os.environ.get('TORRES','0')=='1';REFIL=int(os.environ.get('REFIL','0'));FIM=os.environ.get('FIM','1')=='1';GUARDA=os.environ.get('GUARDA','toda');REIA=int(os.environ.get('REIA','1'));VULTOS=os.environ.get('VULTOS','fila');REC=int(os.environ.get('REC','2'));BOT=os.environ.get('BOT','portao');ESPP=os.environ.get('ESPP','0')=='1';MAO0=int(os.environ.get('MAO0','3'))
SOLTA=int(os.environ.get('SOLTA','0'));SPREMIO=int(os.environ.get('SPREMIO','2'));SESP=int(os.environ.get('SESP','0'))  # Esperança extra ao vencer um Vulto solto  # Soltar o Vulto: 0 desligado, 1 robô prudente, 2 robô afoito; prêmio em cartas
R=random.Random(int(sys.argv[1]) if len(sys.argv)>1 else 7)
# valor de cada frente: (caminho, valor, custo, reforço)
FR={'Golpe de Guarda':('E',2,1,1),'Investida':('E',4,2,2),'Carroças em Barricada':('E',1,1,1),'Trégua Armada':('E',1,1,1),
'Palavra Mansa':('P',1.35,1,1),'O Espelho do Amanhã':('P',2,1,1),'Proposta Selada':('P',2,2,2),'Ouvir nas Tavernas':('P',1,1,1),
'Bolsa de Viagem':('$',2,0,1),'Vício: Medo de Insistir':('-',0,1,0),
'Lâmina de Aluguel':('E',3,1,1),'Grito de Guerra':('E',4,2,2),'Escudo da Muralha':('E',1,1,1),'Conversa ao Pé do Fogo':('P',3,1,1),
'A Promessa Cumprida':('P',4,2,2),'Mapa das Brumas':('P',2,1,1),'Golpe do Caçador':('E',4,1,2),'Carga ao Portão':('E',5,2,2),
'A Palavra do Caçador':('P',4,1,1),'Aperto de Mão no Portão':('P',4,2,2)}
def carta(fr,vu):return dict(fr=fr['nome'],v=vu)
def jogo():
  ini=[carta(f,v) for f,v in K.INICIAIS];R.shuffle(ini)
  ofi={1:[carta(f,v) for f,v in K.GUARDIAO],2:[carta(f,v) for f,v in K.VIGIAMOR]}
  for l in ofi.values():R.shuffle(l)
  recr=[0]
  mao=ini[:MAO0];brumas=ini[MAO0:];desc=[];posto=PINI;cr=0;vida=10;esp=0;integ=[INTEGS]*4;cinza=0;rel=0
  estrada=[[],[],[]]  # Campo, Muralha, Portão: listas de Vultos vivos {c,need,prog,fort}
  acamp=[];rei=None;rodadas=0;vitorias=0;bal=[0]*4;mur=[0]*4
  def nv(c):v=c['v'];return dict(c=c,need=(v['vida'] if v['pal'] is None else sum(v['pal'].values())),path=('E' if v['pal'] is None else 'P'),atk=v['atk'],prog=0,dist=R.randrange(4))
  while rodadas<24:
    rodadas+=1;acoes=3
    if rodadas in PROD:posto=min(2,posto+1)
    # crescimento
    lim=(4+posto*PM) if REFILP else REFIL
    if lim and len(mao)<lim and desc:
      R.shuffle(desc);k=lim-len(mao);mao+=desc[:k];del desc[:k]
    if len(mao)<=2 and desc: R.shuffle(desc);mao+=desc[:REC];del desc[:REC]
    else: cr+=2
    # Soltar o Vulto (1x por turno): vira 1 carta da mão para o lado do Vulto, no Campo do seu Distrito; compra SPREMIO cartas
    soltos_vivos=sum(1 for l in estrada+[acamp] for x in l if x.get('solto'))
    if SOLTA and mao and not rei and soltos_vivos<(1 if SOLTA==1 else 3):
      cand=sorted(mao,key=lambda c:(nv(c)['need'],FR[c['fr']][1]))
      c=cand[0];x=nv(c)
      forca=sum(sorted([FR[o['fr']][1]+FR[o['fr']][3] for o in mao if o is not c and FR[o['fr']][0] in (x['path'],)],reverse=True)[:2])
      if SOLTA==2 or forca>=x['need']-1:
        mao.remove(c);x['solto']=True;x['dist']=max(range(4),key=lambda i:integ[i]);estrada[0].append(x);SOLT[0]+=1
        for _ in range(SPREMIO):
          if desc:R.shuffle(desc);mao.append(desc.pop())
          elif brumas:mao.append(brumas.pop(0))
    alvos=lambda:[x for x in estrada[2]+estrada[1]+estrada[0]+acamp]
    def tentar(alvo,boss=False):
      nonlocal acoes,vida,cr,esp,mao,desc
      path='E' if boss else alvo['path']
      ops=[c for c in mao if FR[c['fr']][0]==path and FR[c['fr']][2]<=acoes]
      if not ops and ESPP and path=='P':
        v=alvo['c']['v'];alvo['path']=path='E';alvo['need']=v['vida']+alvo.get('fortn',0)*2
        ops=[c for c in mao if FR[c['fr']][0]=='E' and FR[c['fr']][2]<=acoes]
      if not ops:return False
      c=max(ops,key=lambda c:FR[c['fr']][1]);_,val,cost,_r=FR[c['fr']];acoes-=cost;mao.remove(c);desc.append(c)
      nd=2+posto*PD;falta=alvo['need']-alvo['prog']-val-((nd//2) if ESTILO=='F' else (0.6 if ESTILO=='U' else 0.35*nd))
      ref=sorted([x for x in mao if FR[x['fr']][0] not in('-',)],key=lambda x:FR[x['fr']][3],reverse=True)
      soma=0;nref=0
      for x in ref[:2]:
        if falta-soma<=0.3:break
        nref+=1;soma+=FR[x['fr']][3];mao.remove(x);desc.append(x)
      if ESTILO=='F':dado=nd//2
      elif ESTILO=='U':   # Duelo: o Vulto rola d20 iguais ao nível (Rei-Cinza: 3); vence o maior dado único
        extra=1 if cr>=1+(2 if min(mur)<2 else 0) else 0;cr-=extra
        meu=[R.randint(1,20) for _ in range(min(6,nd+extra))];meu=[R.randint(1,20) if x<=5*nref else x for x in meu]
        dele=sorted((R.randint(1,20) for _ in range(3 if boss else int(alvo['c']['v']['nv'][0]))),reverse=True);a=sorted(meu,reverse=True);venc=None
        for x,y in zip(a,dele):
          if x!=y:venc=x>y;break
        if venc is None and len(a)!=len(dele):venc=len(a)>len(dele)
        if venc:dado=1;esp+=OESP*(20 in meu)
        else:
          dado=0
          if venc is False:
            vida-=OREV
            if desc:R.shuffle(desc);mao.append(desc.pop())
      else:
        rol=[R.randint(1,20) for _ in range(nd)];dado=sum(1 for x in rol if x<=7)
        if ESTILO=='O':
          esp+=OESP*rol.count(20);erros=sum(1 for x in rol if x>7)
          if erros>=INSMIN and alvo['need']-alvo['prog']-val-soma-dado>0:
            rol2=[R.randint(1,20) for _ in range(erros)];novo=sum(1 for x in rol2 if x<=7);esp+=OESP*rol2.count(20);dado+=novo
            if novo==0:vida-=OREV
      ganho=val+soma+dado
      alvo['prog']+=ganho
      if alvo['prog']>=alvo['need']:return True
      if path=='E':vida-=((1 if alvo['atk']<4 else 2) if DANO1 else alvo['atk'])
      return None
    # bolsa
    for c in [c for c in mao if FR[c['fr']][0]=='$']:mao.remove(c);desc.append(c);cr+=2
    # combate
    guard=0
    while acoes>0 and guard<10:
      guard+=1
      bloq=alvos() if GUARDA=='toda' else (acamp if GUARDA=='acamp' else [])
      if rei and not bloq:
        r=tentar(rei,True)
        if r:return dict(v=1,r=rodadas,posto=posto,vida=vida,vit=vitorias)
        if r is False:break
        continue
      al=alvos()
      if not al:break
      al.sort(key=(lambda x:(x not in estrada[2],x['need']-x['prog'])) if BOT=='portao' else (lambda x:x['need']-x['prog']))
      feito=False
      for a in al:
        r=tentar(a)
        if r is False:continue
        feito=True
        if r:
          for l in estrada+[acamp]:
            if a in l:l.remove(a)
          mao.append(a['c']);vitorias+=1;posto=min(2,posto+1) if vitorias in PVIT else posto;SOLTV[0]+=1 if a.get('solto') else 0;esp+=SESP if a.get('solto') else 0;esp+=2 if a['path']=='P' else 1
          v=a['c']['v'];cr+=int(v['esp'][1])
        break
      if not feito:break
      if vida<=0:
        if not CAIVOLTA:return dict(v=0,r=rodadas,motivo='mercador caiu',posto=posto,vit=vitorias,rei=bool(rei))
        desc+=mao;mao=[];vida=5;acoes=0;break
    # recrutar
    if PO and posto>=1 and ofi[min(posto,2)] and cr>=2+posto and recr[0]<POMAX and (not POMUR or cr>=2+posto+2*POMUR):
      cr-=2+posto;(desc if PODESC else brumas).append(ofi[min(posto,2)].pop());recr[0]+=1
      if POTROCA:
        novo=(desc if PODESC else brumas)[-1]
        pool=[(l,c) for l in (desc,brumas) for c in l if c is not novo]
        if pool:
          l,c=min(pool,key=lambda lc:FR[lc[1]['fr']][1]+FR[lc[1]['fr']][3])
          l.remove(c)
    if TORRES:
      while True:
        livres=[i for i in range(4) if integ[i]>0 and bal[i]+mur[i]<2]
        if not livres:break
        alvo_d=[x['dist'] for x in estrada[0]+estrada[1]]
        i=next((d for d in alvo_d if d in livres),R.choice(livres))
        if cr>=3 and bal[i]<=mur[i]:cr-=3;bal[i]+=1
        elif cr>=2:cr-=2;mur[i]+=1
        else:break
    if esp>=4:
      esp-=4;e=R.randrange(3)
      if e==0 and estrada[1]:[x.update(need=x['need']-2) for x in estrada[1] if x['path']=='E']
      elif e==1:
        vivos=[i for i in range(4) if integ[i]>0]
        if vivos:i=min(vivos,key=lambda i:integ[i]);integ[i]=min(3,integ[i]+2)
      else:vida=min(10,vida+3)
    # invasão
    if TORRES:
      for i in range(4):
        for _ in range(bal[i]):
          ok=[x for x in estrada[0]+estrada[1] if x['dist']==i and x['path']=='E' and x['need']-x['prog']>1]
          if ok:ok[0]['prog']+=min(2,ok[0]['need']-ok[0]['prog']-1)
    if rei:
      if rodadas%REIA==0:
        d=max(range(4),key=lambda i:integ[i])
        if integ[d]>0:
          integ[d]-=max(0,rei['atk']-1-(2*mur[d] if TORRES else 0))
          if integ[d]<=0:integ[d]=0;cinza+=1
    ataque={}
    if estrada[2]:
      d0=estrada[2][0]['dist'];ataque[d0]=sum(x['atk'] for x in estrada[2]+acamp if x['dist']==d0)
    for d,a in ataque.items():
      if integ[d]>0:
        dano=max(0,a-1-(2*mur[d] if TORRES else 0));integ[d]-=dano
        if integ[d]<=0:integ[d]=0;cinza+=1
        vida-=1 if dano>0 and R.random()<0.25 else 0
    acamp+=estrada[2]
    for x in estrada[1]:
      x['need']+=2 if x['path']=='E' else 1;x['atk']+=1;x['fortn']=x.get('fortn',0)+1
    novos=[];dw=R.randrange(4)
    n=1+(1 if rel>=RELN-VERM else 0)   # zona vermelha: VERM rodadas com 2 Vultos
    if rel<CALMA:n=0
    if rei and FIM:n=0
    for _ in range(n):
      if not brumas:
        if desc:
          R.shuffle(desc)
          if KEEP:
            k=max(0,4+posto*PM+1-len(mao));mao+=desc[:k];del desc[:k]
          brumas=desc[:];desc=[];posto=min(2,posto+PS)
          if not brumas:break
        else:break
      x=nv(brumas.pop(0));x['dist']=dw;novos.append(x)
    estrada=[novos,estrada[0],estrada[1]]
    rel+=1
    if TRACE:print(f'r{rodadas} posto={posto} vida={vida} mao={len(mao)} desc={len(desc)} brumas={len(brumas)} estrada={[len(l) for l in estrada]} acamp={len(acamp)} integ={integ} cinza={cinza} vit={vitorias} rei={rei and (rei["need"]-rei["prog"])}')
    if sum(1 for i in integ if i<=0)>=3:return dict(v=0,r=rodadas,motivo='3 Distritos caíram',posto=posto,vit=vitorias,rei=bool(rei))
    if vida<=0:
      if not CAIVOLTA:return dict(v=0,r=rodadas,motivo='mercador caiu',posto=posto,vit=vitorias,rei=bool(rei))
      desc+=mao;mao=[];vida=5
    if not rei and (rel>=RELN or cinza>=3):
      rei=dict(need=12+2*cinza+2*posto,prog=0,atk=4+cinza,path='E')
  return dict(v=0,r=rodadas,motivo='não terminou em 24 rodadas',posto=posto)
ESTILO=os.environ.get('ESTILO','D');VERM=int(os.environ.get('VERM','2'));INTEGS=int(os.environ.get('INTEG','3'));OREV=int(os.environ.get('OREV','1'));OESP=int(os.environ.get('OESP','1'));INSMIN=int(os.environ.get('INSMIN','2'))  # D dados de hoje; F Firme (metade dos dados, sem rolar); O Ousado (20 = Façanha: +Esperança; Insistir; Revés: -Vida)
PD,PM,PO,PS=(int(os.environ.get(k,'1')) for k in ('PD','PM','PO','PS'));POTROCA=int(os.environ.get('POTROCA','0'));POMAX=int(os.environ.get('POMAX','99'));POMUR=int(os.environ.get('POMUR','0'));PODESC=int(os.environ.get('PODESC','0'));PINI=int(os.environ.get('PINI','0'));PROD=[int(x) for x in os.environ.get('PROD','').split(',') if x];PVIT=[int(x) for x in os.environ.get('PVIT','').split(',') if x]  # Posto inicial; subir de Posto por Vultos vencidos (em vez de pelo fim das Brumas)  # Ofício substitui a carta mais fraca; máximo de Ofícios  # o Posto dá: dados, mão, Ofícios; PS=0: o Posto nunca sobe
TRACE=os.environ.get('TRACE')=='1';SOLT=[0];SOLTV=[0]
if TRACE:print(jogo());print(jogo());sys.exit()
res=[jogo() for _ in range(3000)]
v=[x for x in res if x['v']];print(f"Vitórias: {len(v)/len(res):.0%}")
if v:print("Rodadas até vencer (mediana e faixa):",st.median(x['r'] for x in v),min(x['r'] for x in v),max(x['r'] for x in v))
from collections import Counter
print("faixa12 Partidas vencidas entre 12 e 15 rodadas:",f"{sum(1 for x in v if 12<=x['r']<=15)/max(1,len(v)):.0%}")
print("Derrotas:",Counter(x['motivo'] for x in res if not x['v']))
print("Vigília ao fim:",Counter(['Sentinela','Guardião','Vigia-Mor'][x['posto']] for x in res))

print('Rodada média da derrota:',st.mean(x['r'] for x in res if not x['v']))
print('Vultos vencidos por partida (média):',st.mean(x.get('vit',0) for x in res))
print('Vultos soltos por partida:',round(SOLT[0]/len(res),2),'vencidos:',round(SOLTV[0]/len(res),2))
print('Derrotas com o chefe já em campo:',sum(1 for x in res if not x['v'] and x.get('rei')))

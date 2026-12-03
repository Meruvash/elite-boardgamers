import numpy as np
from PIL import Image
from scipy import ndimage as nd
OUT='/home/user/elite-boardgamers/prototipos/arcvalion/roguelite/web/img/'
ids=[['corte','estocada','varrida','golpe_pesado','aparar','grito','investida','lamina_dupla','furia_rubra'],
['escudo_carvalho','execucao','palavra_mansa','promessa','prazo','argumento','escuta','cajado','juramento'],
['clamor','abrigo','sermao','eco','moeda','contrato','lamina_contratada','suborno','bolsa_pesada'],
['balcao_guarda','besta','mercenario','pavio','escudeiro','agiota','lucro','extra_balanca','extra_caravana']]
def linhas(g,axis,n):
    prof=g.mean(axis=axis); L=len(prof); cuts=[]
    for k in (1,2):
        c=int(L*k/3); w=int(L*0.06)
        seg=prof[c-w:c+w]; cuts.append(c-w+int(seg.argmax()))
    return cuts
for s,nomes in enumerate(ids):
    a=np.asarray(Image.open(f'cartas{s+1}.png').convert('RGB')).astype(int)
    r,g,b=a[...,0],a[...,1],a[...,2]; gm=((g>180)&(r<120)&(b<120)).astype(float)
    xs=linhas(gm,0,3); ys=linhas(gm,1,3)
    X=[0]+xs+[a.shape[1]]; Y=[0]+ys+[a.shape[0]]
    im=Image.fromarray(a.astype('uint8'))
    for i,nm in enumerate(nomes):
        rr,cc=divmod(i,3); ins=10
        box=(X[cc]+ins,Y[rr]+ins,X[cc+1]-ins,Y[rr+1]-ins)
        im.crop(box).resize((360,360),Image.LANCZOS).save(OUT+f'c_{nm}.jpg',quality=84)
    print(s,xs,ys)
# vultos
a=np.asarray(Image.open('vultos.png').convert('RGB')).astype(float)
r,g,b=a[...,0],a[...,1],a[...,2]
alpha=1-np.clip(((g-np.maximum(r,b))-40)/70,0,1)
# despill
sp=g>np.maximum(r,b); a2=a.copy(); a2[...,1]=np.where(sp,np.maximum(r,b)*0.98+g*0.02,g)
rgba=np.dstack([a2,alpha*255]).astype('uint8')
H,W=alpha.shape
nomes=['cinzento','uivante','sentinela','brutamontes','lobo_cinza','vigia']
for i,nm in enumerate(nomes):
    rr,cc=divmod(i,3); sub=rgba[rr*H//2:(rr+1)*H//2, cc*W//3:(cc+1)*W//3]
    m=sub[...,3]>40; lab,n=nd.label(m); 
    if n: 
        sz=nd.sum(m,lab,range(1,n+1)); keep=np.isin(lab,1+np.where(sz>300)[0]); 
        sub=sub.copy(); sub[...,3]=np.where(nd.binary_dilation(keep,iterations=3),sub[...,3],0)
    ys,xs=np.where(sub[...,3]>40); sub=sub[ys.min():ys.max()+1, xs.min():xs.max()+1]
    im=Image.fromarray(sub); im.thumbnail((440,440),Image.LANCZOS); im.save(OUT+f'sp_{nm}.webp',quality=86)
    print(nm,im.size)
f=Image.open('fundo.png').convert('RGB'); f=f.resize((768,1152),Image.LANCZOS); f.save(OUT+'fundo.jpg',quality=80)

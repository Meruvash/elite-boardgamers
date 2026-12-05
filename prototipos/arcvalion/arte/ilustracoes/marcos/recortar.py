import sys, numpy as np
from PIL import Image, ImageFilter
D='/home/user/elite-boardgamers/prototipos/arcvalion/arte/ilustracoes/marcos/'
O='/home/user/elite-boardgamers/prototipos/arcvalion/roguelite/kit_web/marcos/'
import os; os.makedirs(O,exist_ok=True)
BG={'criptas':'m','rio':'m','saloes':'m','floresta':'b','coracao_base':'g','coracao':'g'}
def alpha(a,k):
    r,g,b=[a[...,i].astype(float) for i in range(3)]
    if k=='m': d=np.minimum(r,b)-g
    elif k=='g': d=g-np.maximum(r,b)
    else: d=b-np.maximum(r,g)
    al=np.clip((90-d)/60,0,1)  # d>90 -> 0, d<30 -> 1
    return al,d
def despill(a,al,k):
    a=a.astype(float); r,g,b=a[...,0],a[...,1],a[...,2]; e=al<1
    if k=='m': a[...,0]=np.where(e,np.minimum(r,g+40),r); a[...,2]=np.where(e,np.minimum(b,g+40),b)
    elif k=='g': a[...,1]=np.where(e,np.minimum(g,np.maximum(r,b)+10),g)
    else: a[...,2]=np.where(e,np.minimum(b,np.maximum(r,g)+10),b)
    return a.clip(0,255).astype(np.uint8)
res={}
for n,k in BG.items():
    im=Image.open(D+n+'.png').convert('RGB'); a=np.array(im)
    al,_=alpha(a,k)
    A=Image.fromarray((al*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8))
    rgb=Image.fromarray(despill(a,al,k))
    out=rgb.convert('RGBA'); out.putalpha(A)
    # contorno escuro para a silhueta ler em 100 px
    co=A.point(lambda v:255 if v>100 else 0).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(1.2))
    ln=Image.new('RGBA',out.size,(12,10,16,0)); ln.putalpha(co); ln.alpha_composite(out); res[n]=ln
# enquadrar: bbox do objeto; pé a 85%
def enq(im,bbox=None,foot=.85,size=640,scale=None):
    bb=bbox or im.getbbox()
    obj=im.crop(bb); w,h=obj.size
    s=scale or min(size*.86/w, size*foot*.92/h)
    obj=obj.resize((round(w*s),round(h*s)),Image.LANCZOS)
    c=Image.new('RGBA',(size,size),(0,0,0,0))
    x=(size-obj.width)//2; y=round(size*foot)-obj.height
    from PIL import ImageDraw
    sh=Image.new('L',(size,size),0); fy=round(size*foot); hw=obj.width*.5
    ImageDraw.Draw(sh).ellipse([size/2-hw,fy-obj.height*.12,size/2+hw,fy+size*.05],fill=120)
    sh=sh.filter(ImageFilter.GaussianBlur(18)); som=Image.new('RGBA',(size,size),(10,8,14,0)); som.putalpha(sh)
    c.alpha_composite(som); c.alpha_composite(obj,(x,y)); return c,s,bb,(x,y)
for n in ('criptas','rio','saloes','floresta'):
    c,*_=enq(res[n]); c.save(O+f'marco_{n}.webp',quality=86,method=6,lossless=False)
# coração: base e coração no mesmo quadro: compõe juntos para calcular uma escala comum
base,cor=res['coracao_base'],res['coracao']
bb=base.getbbox(); bc=cor.getbbox()
cb,s,_,(x,y)=enq(base)
# coração: mesma escala, centrado em x, assentado na concavidade: centro dele a 40% da altura da base acima do topo
co=cor.crop(bc); co=co.resize((round(co.width*s*0.75),round(co.height*s*0.75)),Image.LANCZOS)
top=y  # topo da base no quadro
cy=top+ round((640*.85-top)*0.25)  # um quarto da altura da base abaixo do topo
c2=Image.new('RGBA',(640,640),(0,0,0,0)); c2.alpha_composite(co,((640-co.width)//2, max(0,cy-co.height//2)))
cb.save(O+'marco_coracao_base.webp',quality=86,method=6); c2.save(O+'marco_coracao.webp',quality=86,method=6)
print('ok')

# Peatones de barrio: arma cada uno a partir de dos personas que ya están en dist/calle (cabeza de una, cuerpo de
# otra), sin Blender ni las mallas originales. Ensancha la ropa, la repinta, pinta tatuajes y agrega gorra, gorro o
# bufanda. Uso: python3 source/personas/barrio.py [clave...]   y después
#   node source/comprimir.mjs dist/calle/<clave>.bin && node source/personas/lejos.mjs 1300 <clave>   (usa la meta de extras.lejos)
# La receta de cada uno está en source/personas/modelos/<clave>.json (la que trae "derivado"). Requiere numpy y Pillow.
import gzip,io,json,os,struct,sys,glob
import numpy as np
from PIL import Image,ImageFilter

aqui=os.path.dirname(os.path.abspath(__file__))
calle=os.path.join(aqui,'..','..','dist','calle')
LADO=1024
C={5121:np.uint8,5123:np.uint16,5126:np.float32}
N={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}

# --- Lectura ------------------------------------------------------------------
def leer(clave):
 d=gzip.decompress(open(os.path.join(calle,clave+'.bin'),'rb').read())
 n=struct.unpack_from('<I',d,12)[0];j=json.loads(d[20:20+n]);b=d[28+n:]
 def vista(i):
  v=j['bufferViews'][i];o=v.get('byteOffset',0);return b[o:o+v['byteLength']]
 def acc(i):
  a=j['accessors'][i]
  return np.frombuffer(vista(a['bufferView']),C[a['componentType']],a['count']*N[a['type']],a.get('byteOffset',0)).reshape(a['count'],-1).copy()
 p=j['meshes'][0]['primitives'][0];at=p['attributes']
 nombres=[j['nodes'][i]['name'] for i in j['skins'][0]['joints']]
 padre={h:i for i,x in enumerate(j['nodes']) for h in x.get('children',[])}
 def mundo(i):return np.array(j['nodes'][i].get('translation',[0,0,0]))+(mundo(padre[i]) if i in padre else 0)
 w=np.zeros((len(at) and j['accessors'][at['POSITION']]['count'],len(nombres)))
 ji,wi=acc(at['JOINTS_0']),acc(at['WEIGHTS_0'])
 for c in range(4):np.add.at(w,(np.arange(len(w)),ji[:,c]),wi[:,c])
 return dict(j=j,vista=vista,acc=acc,P=acc(at['POSITION']).astype(float),N=acc(at['NORMAL']).astype(float),
  UV=acc(at['TEXCOORD_0']).astype(float),W=w,I=acc(p['indices']).reshape(-1,3).astype(int),huesos=nombres,
  art={j['nodes'][i]['name']:mundo(i) for i in j['skins'][0]['joints']},
  lamina=np.array(Image.open(io.BytesIO(vista(j['images'][0]['bufferView']))).convert('RGBA')))

def peso(w,H,*nombres):return w[:,[H.index(n) for n in nombres]].sum(1)

# Islas de la lámina: triángulos que comparten vértices.
def islas(I,nv):
 p=list(range(nv))
 def raiz(x):
  while p[x]!=x:p[x]=p[p[x]];x=p[x]
  return x
 for a,b,c in I:p[raiz(b)]=raiz(a);p[raiz(c)]=raiz(a)
 _,e=np.unique([raiz(int(t[0])) for t in I],return_inverse=True)
 return e

# --- Unión de cabeza y cuerpo ----------------------------------------------------
# Corta por la altura y0 los triángulos que la cruzan y se queda con un lado. Los vértices nuevos quedan sobre el plano.
def recortar(q,tri,y0,arriba):
 extra={k:list(q[k]) for k in ('P','N','UV','W')};hechos={}
 def corte(a,b):
  k=(min(a,b),max(a,b))
  if k not in hechos:
   a,b=k;t=(y0-q['P'][a,1])/(q['P'][b,1]-q['P'][a,1]);hechos[k]=len(extra['P'])
   for c in extra:extra[c].append(q[c][a]*(1-t)+q[c][b]*t)
   extra['P'][-1][1]=y0
  return hechos[k]
 sal=[]
 for t in tri:
  dentro=(q['P'][t,1]>y0)==arriba;poli=[]
  for i in range(3):
   a,b=int(t[i]),int(t[(i+1)%3])
   if dentro[i]:poli.append(a)
   if dentro[i]!=dentro[(i+1)%3]:poli.append(corte(a,b))
  sal+=[[poli[0],poli[i],poli[i+1]] for i in range(1,len(poli)-1)]
 return {**q,**{k:np.array(v) for k,v in extra.items()}},np.array(sal)

def color_en(q,v):
 h,w=q['lamina'].shape[:2];u=np.clip((q['UV'][v]*[w,h]).astype(int),0,[w-1,h-1])
 return np.median(q['lamina'][u[:,1],u[:,0],:3],0).astype(float)

# La cara de A de medio cuello para arriba sobre el cuello, el pecho y el cuerpo de B. El corte de arriba toma el
# contorno del de abajo, así que no queda escalón ni rendija.
def unir(A,B,cfg):
 H=B['huesos'];assert A['huesos']==H
 paso=B['art']['Neck']-A['art']['Neck'];cuello=B['art']['Neck'][1];y0=cuello+.018
 A={**A,'P':A['P']+paso}
 isla=islas(A['I'],len(A['P']));w=peso(A['W'],H,'Head','Neck');quita=np.zeros(len(A['I']),bool)
 for i in range(isla.max()+1):
  v=np.unique(A['I'][isla==i]);x=A['P'][v,0]
  aretes=cfg.get('sin_aretes') and len(v)<30 and np.abs(x).min()>.052 and (x>0).all()!=(x<0).all()
  if w[v].mean()<=.4 or aretes:quita[isla==i]=True
 # El pecho de la cara queda metido bajo la ropa: tapa lo que se quitó (capota, pelo) sin verse por fuera.
 bajo,tri_bajo=recortar(A,A['I'][~quita],y0,False)
 A,triA=recortar(A,A['I'][~quita],y0,True)
 isla=islas(B['I'],len(B['P']));w=peso(B['W'],H,'Head','Neck')
 piel=np.zeros(len(B['I']),bool);ropa=np.zeros(len(B['I']),bool)
 for i in range(isla.max()+1):
  t=isla==i;v=np.unique(B['I'][t]);P=B['P'][v];luz=luma(color_en(B,v))
  if w[v].mean()>.4:
   # La pieza grande es cuello y pecho; las chicas son pelo, ojos o un cordón.
   if len(v)>500:piel[t]=True
   continue
  # Mechones sueltos sobre la espalda: piezas chicas, oscuras y angostas detrás del cuello.
  h,w_=B['lamina'].shape[:2];u=B['UV'][v]*[w_,h];(x0,y0_),(x1,y1)=np.clip(u.min(0),0,None).astype(int),np.ceil(u.max(0)).astype(int)
  # El pelo viene recortado con transparencia; la tela, aunque sea oscura, no.
  calado=(B['lamina'][y0_:y1+1,x0:x1+1,3]<128).mean()>.08
  mechon=calado and len(v)<200 and P[:,1].max()>cuello-.16 and np.abs(P[:,0]).max()<.11 and P[:,2].max()<.07 and luz<70
  # Para una camiseta se quita también la capota.
  capota=cfg.get('sin_capota') and len(v)>30 and P[:,1].mean()>cuello-.11
  if not (mechon or capota or P[:,1].max()>cuello+.07):ropa[t]=True
 nb=len(B['P'])
 B,tri_piel=recortar(B,B['I'][piel],y0,False)
 aro=lambda q,tri:(lambda v:v[np.abs(q['P'][v,1]-y0)<1e-6])(np.unique(tri))
 va,vb=aro(A,triA),aro(B,tri_piel)
 cx,cz=(B['P'][vb][:,[0,2]].max(0)+B['P'][vb][:,[0,2]].min(0))/2
 polar=lambda P:(np.arctan2(P[:,0]-cx,P[:,2]-cz),np.hypot(P[:,0]-cx,P[:,2]-cz))
 va=va[polar(A['P'][va])[1]<.095];vb=vb[polar(B['P'][vb])[1]<.095]
 piel_cara,piel_cuello=color_en(A,va),color_en(B,vb)
 ab,rb=polar(B['P'][vb]);aa,ra=polar(A['P'][va])
 de_b=lambda a:np.interp(a,ab[np.argsort(ab)],rb[np.argsort(ab)],period=2*np.pi)
 de_a=lambda a:np.interp(a,aa[np.argsort(aa)],ra[np.argsort(aa)],period=2*np.pi)
 cerca=np.argmin(np.abs(np.angle(np.exp(1j*(aa[:,None]-ab[None])))),1)
 v=np.unique(triA);P=A['P'][v];a,r=polar(P);alto=.03
 q=(P[:,1]<y0+alto)&(r<.095)
 k=1+(np.clip(de_b(a)/de_a(a),.82,1.18)-1)*(1-liso(y0,y0+alto,P[:,1]))
 A['P']=A['P'].copy()
 A['P'][v[q],0]=cx+(P[q,0]-cx)*k[q];A['P'][v[q],2]=cz+(P[q,2]-cz)*k[q]
 A['N'][va]=B['N'][vb][cerca];A['W'][va]=B['W'][vb][cerca]
 bajo['P']=bajo['P'].copy();P=bajo['P'];P[:,0]=cx+(P[:,0]-cx)*.8;P[:,2]=cz+(P[:,2]-cz)*.8-.004
 tri_bajo=tri_bajo[(P[tri_bajo,1].min(1)>cuello-.11)&(np.abs(P[tri_bajo,0]).max(1)<.085)]
 m=dict(P=[],N=[],UV=[],W=[],I=[],fuente=[],cuello=[]);base=0
 for q,tri,f,es_cuello in ((B,B['I'][ropa],0,False),(B,tri_piel,0,True),(A,triA,1,False),(bajo,tri_bajo,1,False)):
  usados,inv=np.unique(tri,return_inverse=True)
  for c in ('P','N','UV','W'):m[c].append(q[c][usados])
  m['I'].append(inv.reshape(-1,3)+base);m['fuente'].append(np.full(len(usados),f));m['cuello'].append(np.full(len(usados),es_cuello));base+=len(usados)
 m={k:np.concatenate(v) for k,v in m.items()}
 m['piel_cara'],m['piel_cuello']=piel_cara,piel_cuello
 return m

# --- Lámina nueva: cada pieza de las dos fuentes, reacomodada en un cuadro ------
def reacomodar(m,laminas,libre=64):
 I=m['I'];isla=islas(I,len(m['P']));cajas=[]
 for i in range(isla.max()+1):
  v=np.unique(I[isla==i]);f=int(m['fuente'][v[0]]);l=laminas[f];h,w=l.shape[:2]
  u=m['UV'][v]*[w,h]
  x0,y0=np.clip(np.floor(u.min(0))-3,0,None).astype(int);x1,y1=np.minimum(np.ceil(u.max(0))+3,[w,h]).astype(int)
  cajas.append([f,x0,y0,x1,y1,set([i])])
 # Las piezas que se montan unas sobre otras (espejos) viajan juntas.
 cambio=True
 while cambio:
  cambio=False
  for a in range(len(cajas)):
   for b in range(len(cajas)-1,a,-1):
    p,q=cajas[a],cajas[b]
    if p[0]==q[0] and p[1]<q[3]-6 and q[1]<p[3]-6 and p[2]<q[4]-6 and q[2]<p[4]-6:
     p[1],p[2]=min(p[1],q[1]),min(p[2],q[2]);p[3],p[4]=max(p[3],q[3]),max(p[4],q[4]);p[5]|=q[5];cajas.pop(b);cambio=True
 def estantes(k):
  x,y,alto,pos=0,0,0,{}
  for n in sorted(range(len(cajas)),key=lambda n:cajas[n][2]-cajas[n][4]):
   _,x0,y0,x1,y1,_=cajas[n];w,h=int(np.ceil((x1-x0)*k)),int(np.ceil((y1-y0)*k))
   if x+w>LADO:x,y,alto=0,y+alto,0
   if w>LADO or y+h>LADO-libre:return None
   pos[n]=(x,y,w,h);x+=w;alto=max(alto,h)
  return pos
 k=1.
 while (pos:=estantes(k)) is None:k*=.97
 lienzo=Image.new('RGBA',(LADO,LADO))
 uv=m['UV'].copy()
 for n,(x,y,w,h) in pos.items():
  f,x0,y0,x1,y1,dentro=cajas[n];l=laminas[f]
  lienzo.paste(Image.fromarray(l[y0:y1,x0:x1]).resize((w,h),Image.LANCZOS),(x,y))
  v=np.unique(I[np.isin(isla,list(dentro))]);s=np.array([l.shape[1],l.shape[0]])
  uv[v]=([x,y]+(m['UV'][v]*s-[x0,y0])*[w/(x1-x0),h/(y1-y0)])/LADO
 m['UV']=uv;m['isla']=isla
 return np.array(lienzo).astype(float),k

# Qué punto del cuerpo cae en cada texel: así se pinta en 3D y nada se deforma ni se corta en las costuras.
def rasterizar(m):
 pos=np.zeros((LADO,LADO,3));tri=np.full((LADO,LADO),-1)
 for t,(a,b,c) in enumerate(m['I']):
  u=m['UV'][[a,b,c]]*LADO-.5
  x0,y0=np.clip(np.floor(u.min(0))-1,0,LADO-1).astype(int);x1,y1=np.clip(np.ceil(u.max(0))+1,0,LADO-1).astype(int)
  d=(u[1,1]-u[2,1])*(u[0,0]-u[2,0])+(u[2,0]-u[1,0])*(u[0,1]-u[2,1])
  if abs(d)<1e-9:continue
  X,Y=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1))
  l0=((u[1,1]-u[2,1])*(X-u[2,0])+(u[2,0]-u[1,0])*(Y-u[2,1]))/d
  l1=((u[2,1]-u[0,1])*(X-u[2,0])+(u[0,0]-u[2,0])*(Y-u[2,1]))/d
  L=np.stack([l0,l1,1-l0-l1],-1)
  # Un borde de un par de texeles para que el filtrado no traiga el color de antes.
  e=1.8/max(1,np.sqrt(abs(d)));libre=tri[Y,X]<0
  adentro=(L>=-1e-6).all(-1)|((L>=-e).all(-1)&libre)
  pos[Y[adentro],X[adentro]]=L[adentro]@m['P'][[a,b,c]];tri[Y[adentro],X[adentro]]=t
 return pos,tri

def luma(c):return c[...,0]*.299+c[...,1]*.587+c[...,2]*.114
def ruido(semilla,lado):
 r=np.random.default_rng(semilla).random((lado,lado))
 return np.array(Image.fromarray((r*255).astype(np.uint8)).resize((LADO,LADO),Image.BICUBIC))/255-.5

# --- Qué es cada pieza ----------------------------------------------------------
def clasificar(m,H):
 W=m['W'];pieza={}
 for i in range(m['isla'].max()+1):
  t=m['I'][m['isla']==i];v=np.unique(t);w=W[v]
  p=lambda *n:peso(w,H,*n).mean()
  if m['fuente'][v[0]]:clase='cabeza'
  elif m['cuello'][v[0]]:clase='cuello'
  elif p('Foot_L','Foot_R')>.5:clase='zapatos'
  elif p('Hand_L','Hand_R')>.5:clase='manos'
  elif p('UpperLeg_L','UpperLeg_R','LowerLeg_L','LowerLeg_R')>.35 or (p('Hips')>.6 and m['P'][v,1].mean()<m['cadera']+.02):clase='abajo'
  else:clase='arriba'
  pieza[i]=clase
 return pieza

# Punto más cercano de un hueso: parámetro a lo largo y vector radial.
def respecto(p,a,b):
 e=b-a;t=np.clip((p-a)@e/(e@e),0,1)
 return t,p-(a+t[...,None]*e)

def brazos(A):
 return [(s,k,A['UpperArm_'+s],A['LowerArm_'+s],A['Hand_'+s]) for s,k in (('L',1),('R',-1))]

# --- Pintura --------------------------------------------------------------------
def trazo(d,grosor):return np.clip((grosor/2-d)/.0012+.5,0,1)
def segmento(u,v,a,b):
 a=np.array(a);e=np.array(b)-a;t=np.clip(((u-a[0])*e[0]+(v-a[1])*e[1])/(e@e),0,1)
 return np.hypot(u-a[0]-t*e[0],v-a[1]-t*e[1])
def flor(u,v,r,petalos=6,g=.0032):
 d=np.hypot(u,v);a=np.arctan2(v,u)
 return np.maximum(trazo(np.abs(d-r*(.45+.55*np.abs(np.cos(a*petalos/2)))),g),trazo(d,r*.45))
def rombo(u,v,r,g=.003):return trazo(np.abs(np.abs(u)+np.abs(v)-r),g)
# u: alrededor del miembro, v: a lo largo, en metros.
def antebrazo(u,v,lado):
 if lado>0:
  x=flor(u,v-.075,.028)
  for n in range(3):x=np.maximum(x,trazo(np.abs(v-.13-n*.02-.007*np.sin(u*150+n*2)),.0035))
  x=np.maximum(x,trazo(np.abs(v-.21),.006));x=np.maximum(x,trazo(np.abs(v-.222),.0025))
  return np.maximum(x,flor(u+.055,v-.04,.014,5))
 x=rombo(u,v-.09,.036);x=np.maximum(x,rombo(u,v-.09,.02));x=np.maximum(x,trazo(np.hypot(u,v-.09),.01))
 for a,b in (((-.022,.145),(-.022,.19)),((-.022,.19),(.004,.168)),((.004,.168),(-.022,.145)),((.014,.145),(.03,.19)),((.03,.19),(.044,.145)),((.02,.162),(.04,.162))):
  x=np.maximum(x,trazo(segmento(u,v,a,b),.0042))
 return np.maximum(x,trazo(np.abs(v-.035-.008*np.abs(((u*40)%1)*2-1)),.0035))
def mano(u,v):
 x=rombo(u,v-.04,.014)
 for k in (-1,0,1):x=np.maximum(x,trazo(np.hypot(u-k*.016,v-.066-.006*(k==0)),.0065))
 return x

def pintar(m,H,A,lienzo,cfg,pieza,semilla):
 pos,tri=rasterizar(m);hay=tri>=0;rgb=lienzo[...,:3];orig=rgb.copy()
 nombres=sorted(set(pieza.values()));por_isla=np.array([nombres.index(pieza[i]) for i in range(len(pieza))])
 clase=np.full(tri.shape,-1);clase[hay]=por_isla[m['isla'][tri[hay]]]
 es=lambda n:clase==nombres.index(n) if n in nombres else np.zeros(tri.shape,bool)
 peso_v=lambda *n:peso(m['W'],H,*n)[m['I']].mean(1)
 en=lambda *n:hay&(peso_v(*n)[np.maximum(tri,0)]>.5)
 def media(mask):return np.median(rgb[mask&(lienzo[...,3]>200)],0)
 piel_cuerpo=media(es('manos')|(hay&(clase!=(nombres.index('cabeza') if 'cabeza' in nombres else -9))&en('Hand_L','Hand_R')))
 # La piel del cuerpo prestado toma el tono de la cara; el cuello, el que tiene justo en la unión.
 croma=lambda c:c/np.maximum(1,c.sum(-1,keepdims=True))
 parece=(np.abs(croma(rgb)-croma(piel_cuerpo)).max(-1)<.05)&(luma(rgb)>luma(piel_cuerpo)*.45)&(luma(rgb)<luma(piel_cuerpo)*1.7)
 miembro=en('LowerArm_L','LowerArm_R','Hand_L','Hand_R','UpperArm_L','UpperArm_R','Neck','Head')|(hay&(pos[...,1]>A['Neck'][1]-.14)&(np.abs(pos[...,0])<.09))
 cuello=es('cuello')
 piel=es('manos')|cuello|(es('arriba')&miembro&parece)
 corta=np.zeros(tri.shape,bool)
 if cfg.get('manga_corta'):
  for s,k,hombro,codo,muneca in brazos(A):
   largo=np.linalg.norm(muneca-hombro);t,r=respecto(pos,hombro,muneca)
   corta|=es('arriba')&(pos[...,0]*k>0)&(np.linalg.norm(r,axis=-1)<.11)&(t*largo>.19)&en('UpperArm_'+s,'LowerArm_'+s,'Hand_'+s)
 piel_cara=m['piel_cara']
 tono=np.clip(piel_cara/np.maximum(1,piel_cuerpo),.4,1.8)
 rgb[piel&~cuello]*=tono
 rgb[cuello]*=np.clip(piel_cara/np.maximum(1,m['piel_cuello']),.4,1.8)
 if corta.any():
  grano=1+ruido(semilla,256)*.12+ruido(semilla+1,40)*.08
  rgb[corta]=(piel_cuerpo*tono)*grano[corta][:,None];piel|=corta
 # Ropa: color plano de la receta con los pliegues de la foto. Recortar el contraste borra rótulos y estampados.
 suave=np.array(Image.fromarray(np.clip(luma(orig),0,255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5))).astype(float)
 gasto=cfg.get('gastado',0)
 for nombre,color in cfg['ropa'].items():
  if nombre=='debajo':continue
  zona=es(nombre)&~piel
  if nombre=='arriba':zona&=~en('Hand_L','Hand_R')
  if not zona.any():continue
  rel=suave/max(8,np.median(suave[zona]))
  color=np.array(color,float)
  plano=np.broadcast_to(color,rgb.shape).copy()
  # La capa de debajo (camiseta, buzo): lo que en la foto era de otro color que la chaqueta.
  if nombre=='arriba' and 'debajo' in cfg['ropa']:
   frente=zona&(np.abs(pos[...,0])<.1)&en('Spine','Chest','Hips','Neck')&(np.abs(suave-np.median(suave[zona]))>28)
   plano[frente]=cfg['ropa']['debajo']
  nuevo=plano*np.clip(rel,.62,1.45)[...,None]**.6
  if gasto:
   # Tela desteñida y rozada por zonas amplias, sin manchones.
   nuevo*=(1+ruido(semilla+2,20)*.3+ruido(semilla+3,300)*.14)[...,None]
   desteñido=np.clip(ruido(semilla+4,11)*1.6,0,.45)[...,None]
   nuevo=nuevo*(1-desteñido)+(luma(nuevo)[...,None]*1.12+10)*desteñido
  rgb[zona]=nuevo[zona]
 if 'franjas' in cfg:
  alto=A['Chest'][1]
  d=pos[...,1]-alto
  f=np.clip(np.maximum((.028-np.abs(d-.01))/.006,(.009-np.abs(d+.04))/.006)+.5,0,1)*(es('arriba')&~piel&(np.abs(pos[...,0])<.2))
  tela=np.array(cfg['franjas'])*np.clip(luma(rgb)/max(1,luma(np.array(cfg['ropa']['arriba'],float))),.7,1.2)[...,None]
  rgb[:]=rgb+(tela-rgb)*f[...,None]
 if cfg.get('tatuajes'):
  tinta=np.zeros(tri.shape)
  def marco(a,b,hacia):
   e=(b-a)/np.linalg.norm(b-a);f=hacia-e*(hacia@e);f/=np.linalg.norm(f);return e,f,np.cross(e,f)
  def rollo(mask,a,b,hacia,radio):
   e,f,g=marco(a,b,hacia);p=pos[mask]-a;v=p@e;r=p-v[:,None]*e
   return np.arctan2(r@g,r@f)*radio,v,np.linalg.norm(r,axis=1)
  for s,k,hombro,codo,muneca in brazos(A):
   lado=pos[...,0]*k>0
   if 'brazos' in cfg['tatuajes']:
    q=piel&lado&en('LowerArm_'+s,'Hand_'+s,'UpperArm_'+s)
    # Dos caras del antebrazo: la de afuera y la del frente.
    for hacia,dib in ((np.array([k,0,.2]),antebrazo),(np.array([0,0,1.]),lambda u,v,l:antebrazo(u,v,-l))):
     u,v,r=rollo(q,codo,muneca,hacia,.036)
     largo=np.linalg.norm(muneca-codo)
     tinta[q]=np.maximum(tinta[q],dib(u,v,k)*(r<.08)*(v<largo-.012))
    u,v,r=rollo(piel&lado&en('UpperArm_'+s),hombro,codo,np.array([k,0,.3]),.045)
    q2=piel&lado&en('UpperArm_'+s)
    tinta[q2]=np.maximum(tinta[q2],np.maximum(flor(u,v-.2,.03,8),trazo(np.abs(v-.245-.008*np.sin(u*130)),.004))*(r<.09))
   if 'manos' in cfg['tatuajes']:
    q=piel&lado&en('Hand_'+s)
    e,f,g=marco(muneca,muneca+(muneca-codo),np.array([k,0,0.]))
    p=pos[q]-muneca
    tinta[q]=np.maximum(tinta[q],mano(p@g,p@e)*(p@f>.004))
  if 'cuello' in cfg['tatuajes']:
   q=(es('cabeza')|piel)&(pos[...,1]>A['Neck'][1]-.03)&(pos[...,1]<A['Head'][1]+.035)&en('Neck','Head','Chest')
   eje=A['Neck']
   p=pos[q]-eje;ang=np.arctan2(p[:,0],p[:,2]);u=(ang-1.45)*.062;v=p[:,1]-(.042)
   dib=np.maximum(flor(u,v,.022,5),np.maximum(trazo(segmento(u,v,(.02,-.012),(.052,-.034)),.0035),flor(u-.042,v+.008,.009,4)))
   tinta[q]=np.maximum(tinta[q],dib*(np.abs(ang-1.45)<1.))
  a=(tinta*.82)[...,None]
  rgb[:]=rgb*(1-a)+np.array([28,40,52])*(.35+.65*np.clip(luma(rgb)/150,0,1))[...,None]*a
 lienzo[...,:3]=np.clip(rgb,0,255)
 # Vértices que son piel: la tela no se los lleva.
 xy=np.clip((m['UV']*LADO).astype(int),0,LADO-1)
 return piel[xy[:,1],xy[:,0]]

# --- Tela ancha -----------------------------------------------------------------
def liso(a,b,x):
 t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)

def ensanchar(m,H,A,cfg,pieza,piel):
 P=m['P'].copy();nv=len(P);h=cfg['holgura'];D=np.zeros((nv,3))
 clase=np.empty(nv,object)
 for i,c in pieza.items():clase[np.unique(m['I'][m['isla']==i])]=c
 W=lambda *n:peso(m['W'],H,*n)
 cadera=A['Hips'][1];x,y,z=P.T
 # Pantalón: ancho desde la cadera, más en la canilla, y el tiro bajo.
 abajo=clase=='abajo'
 for s,k in (('L',1),('R',-1)):
  a,b,c=A['UpperLeg_'+s],A['LowerLeg_'+s],A['Foot_'+s]
  yy=np.clip(y,c[1],a[1])
  centro=np.where((yy>b[1])[:,None],b+(a-b)*((yy-b[1])/(a[1]-b[1]))[:,None],c+(b-c)*((yy-c[1])/(b[1]-c[1]))[:,None])
  r=P-centro;r[:,1]=0
  ancho=np.interp(yy,[c[1],c[1]+.07,b[1],b[1]+.25,a[1]],[.22,.55,.42,.26,.08])*h['pantalon']
  q=abajo&(x*k>0)
  D[q]=(r*ancho[:,None])[q]
  # Pliegues amontonados sobre el zapato.
  n=np.linalg.norm(r,axis=1,keepdims=True)
  D[q]+=(r/np.maximum(n,1e-6)*(.007*np.sin(y*95+k*2+3*np.arctan2(r[:,0],r[:,2]))*(1-liso(c[1]+.08,c[1]+.3,y)))[:,None]*min(1,h['pantalon']))[q]
 tiro=.075*h['pantalon']*liso(cadera-.34,cadera-.13,y)*(1-liso(cadera-.1,cadera+.04,y))*(1-liso(.03,.13,np.abs(x)))
 D[abajo,1]-=tiro[abajo]
 # Torso: holgado y más largo.
 arriba=clase=='arriba'
 brazo=W('UpperArm_L','UpperArm_R','LowerArm_L','LowerArm_R','Hand_L','Hand_R')
 torso=np.zeros((nv,3))
 zc=A['Spine'][2]
 # La tela cae recta desde lo más ancho del pecho, sin marcar la cintura.
 if cfg.get('recta'):
  t=arriba&(brazo<.35);ang=np.arctan2(x,z-zc);rad=np.hypot(x,z-zc);caja=((ang+np.pi)/(2*np.pi)*20).astype(int)%20
  pecho=t&(y>A['Chest'][1]-.04)&(y<A['Chest'][1]+.12)
  ref=np.array([rad[pecho&(caja==c)].max(initial=0) for c in range(20)]);ref=(np.roll(ref,1)+2*ref+np.roll(ref,-1))/4
  cae=(1-liso(A['Chest'][1],A['Chest'][1]+.1,y))*t
  k=1+(np.maximum(1,ref[caja]*1.06/np.maximum(rad,1e-6))-1)*cae
  P[:,0]=np.where(t,x*k,x);P[:,2]=np.where(t,zc+(z-zc)*k,z);x,y,z=P.T
 torso[:,0]=x*.16*h['torso'];torso[:,2]=(z-zc)*.24*h['torso']
 torso*=(1-liso(A['Neck'][1]-.14,A['Neck'][1],y))[:,None]
 bajo=1-liso(cadera+.02,cadera+.24,y)
 vuelo=np.array([x*.14,np.zeros(nv),(z-zc)*.2]).T*bajo[:,None]*min(1,h['torso'])
 torso+=vuelo;torso[:,1]-=h['largo']*bajo
 torso*=(1-liso(.25,.75,brazo))[:,None]
 D[arriba]+=torso[arriba]
 # Mangas: radiales desde el hueso del brazo.
 for s,k,hombro,codo,muneca in brazos(A):
  w=peso(m['W'],H,'UpperArm_'+s,'LowerArm_'+s,'Hand_'+s)
  t1,r1=respecto(P,hombro,codo);t2,r2=respecto(P,codo,muneca)
  cerca=np.linalg.norm(r1,axis=1)<np.linalg.norm(r2,axis=1)
  r=np.where(cerca[:,None],r1,r2)
  a=np.where(cerca,.18+.2*t1,.38-.3*liso(.8,1,t2))*h['mangas']*liso(.2,.8,w)
  q=arriba&(x*k>0)
  D[q]+=(r*a[:,None])[q]
  # La piel descubierta se ciñe al brazo, aunque la foto traiga una manga recogida.
  if cfg.get('manga_corta'):
   desnudo=q&piel&(w>.5)
   n=np.linalg.norm(r,axis=1)
   tope=np.where(cerca,.047,.043-.018*t2)
   D[desnudo]=(r*(np.minimum(1,tope/np.maximum(n,1e-6))-1)[:,None])[desnudo]
 # Ni la piel, ni la cabeza, ni las manos ni las suelas se mueven; las costuras se mueven juntas.
 quieto=(clase=='cabeza')|(clase=='manos')|(W('Hand_L','Hand_R')>.5)|(y<.03)
 D*=(1-W('Foot_L','Foot_R'))[:,None]
 if not cfg.get('manga_corta'):D[piel]=0
 D[quieto]=0
 _,g=np.unique(np.round(P,4),axis=0,return_inverse=True);g=g.ravel()
 suma=np.zeros((g.max()+1,3));cuenta=np.zeros(g.max()+1);ancla=np.zeros(g.max()+1,bool)
 np.add.at(suma,g,D);np.add.at(cuenta,g,1);np.logical_or.at(ancla,g,(W('Hand_L','Hand_R')>.5)|(y<.03))
 D=(suma/cuenta[:,None])[g];D[ancla[g]]=0
 m['P']=P+D
 alisar(m,g,arriba&(brazo>.6)&~piel&~quieto)
 # El ruedo largo acompaña a los muslos al caminar, como una falda: si no, la pierna atraviesa la tela.
 sigue=.92*(1-liso(cadera-.14,cadera+.1,y))*arriba*(brazo<.25)
 izq=liso(-.09,.09,x)
 m['W']*=(1-sigue)[:,None]
 m['W'][:,H.index('UpperLeg_L')]+=sigue*izq
 m['W'][:,H.index('UpperLeg_R')]+=sigue*(1-izq)
 # La pierna ancha no cruza a la otra.
 for k in (1,-1):
  q=abajo&(P[:,0]*k>.004)
  m['P'][q,0]=k*np.maximum(m['P'][q,0]*k,.004)
 normales(m,g,D)
 # Lo que queda bajo el ruedo se ciñe a la pierna para que no asome al caminar.
 ruedo=np.percentile(m['P'][arriba&(brazo<.25),1],4)
 for s,k in (('L',1),('R',-1)):
  t,r=respecto(m['P'],A['UpperLeg_'+s],A['LowerLeg_'+s])
  q=abajo&(x*k>0)
  m['P'][q]-=(r*(.22*liso(ruedo-.02,ruedo+.1,m['P'][:,1]))[:,None])[q]

# Lima los quiebres del contorno: cada punto se acerca al promedio de sus vecinos.
def alisar(m,g,q,pasos=3):
 I=g[m['I']];a=np.r_[I[:,0],I[:,1],I[:,2]];b=np.r_[I[:,1],I[:,2],I[:,0]];n=g.max()+1
 mueve=np.zeros(n,bool);np.logical_or.at(mueve,g,q)
 # Los bordes (puños) se quedan donde están.
 lados,veces=np.unique(np.sort(np.c_[a,b],1),axis=0,return_counts=True);mueve[lados[veces==1].ravel()]=False;q=q&mueve[g]
 for _ in range(pasos):
  P=np.zeros((n,3));P[g]=m['P'];s=np.zeros((n,3));c=np.zeros(n)
  np.add.at(s,a,P[b]);np.add.at(c,a,1);np.add.at(s,b,P[a]);np.add.at(c,b,1)
  P[mueve]+=.45*(s[mueve]/np.maximum(c[mueve],1)[:,None]-P[mueve])
  m['P'][q]=P[g][q]

# Zapato plano: la planta baja hasta el piso y el tacón se engorda.
def aplanar(m,pieza,A):
 q=np.zeros(len(m['P']),bool)
 for i,c in pieza.items():
  if c=='zapatos':q[np.unique(m['I'][m['isla']==i])]=True
 P=m['P']
 for s,k in (('L',1),('R',-1)):
  pie=A['Foot_'+s];t=q&(P[:,0]*k>0)
  atras=(1-liso(pie[2]-.01,pie[2]+.03,P[:,2]))*(1-liso(.03,.09,P[:,1]))*t
  P[:,0]+=(P[:,0]-pie[0])*.7*atras
  P[t&(P[:,1]<.05)&(m['N'][:,1]<-.15),1]=0

# Lo que siempre queda bajo la ropa de arriba no se dibuja: así nunca la atraviesa al caminar.
def destapar(m,pieza):
 clase=np.array([pieza[i] for i in range(len(pieza))])[m['isla']]
 y=m['P'][:,1];ruedo=np.percentile(y[np.unique(m['I'][clase=='arriba'])],3)
 fuera=(clase=='abajo')&(y[m['I']].min(1)>ruedo+.07)
 m['I']=m['I'][~fuera];m['isla']=m['isla'][~fuera]

# Normales nuevas donde la tela se movió, sin romper los cantos que ya había.
def normales(m,g,D):
 I=m['I'];P=m['P']
 cara=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]])
 _,h=np.unique(np.c_[g,np.round(m['N'],1)],axis=0,return_inverse=True);h=h.ravel()
 s=np.zeros((h.max()+1,3))
 for c in range(3):np.add.at(s,h[I[:,c]],cara)
 n=s[h];L=np.linalg.norm(n,axis=1,keepdims=True)
 mueve=(np.linalg.norm(D,axis=1)>.001)&(L[:,0]>1e-12)
 signo=np.where((n*m['N']).sum(1)<0,-1,1)[:,None]
 m['N'][mueve]=(n*signo/np.maximum(L,1e-12))[mueve]

# --- Gorra, gorro y bufanda ------------------------------------------------------
def parche(m,lienzo,H,hueso,puntos,color,franja,semilla,canale=.07):
 # puntos: rejilla (filas, columnas, 3). Cada pieza tiene su muestra de color en la franja libre de abajo.
 f,c=puntos.shape[:2];x0=franja*128;y0=LADO-60
 tela=np.array(color,float)*(1+ruido(semilla,200)[y0:y0+56,x0:x0+120]*.22)[...,None]
 tela*=(1+canale*np.sin(np.arange(120)*1.3))[None,:,None]
 lienzo[y0:y0+56,x0:x0+120,:3]=np.clip(tela,0,255);lienzo[y0:y0+56,x0:x0+120,3]=255
 U,V=np.meshgrid((x0+8+104*np.linspace(0,1,c))/LADO,(y0+8+40*np.linspace(0,1,f))/LADO)
 P=puntos.reshape(-1,3);base=len(m['P'])
 I=[]
 for i in range(f-1):
  for j in range(c-1):
   a=base+i*c+j;I+=[[a,a+c,a+1],[a+1,a+c,a+c+1]]
 I=np.array(I)
 du,dv=np.gradient(puntos,axis=0),np.gradient(puntos,axis=1)
 nor=np.cross(du,dv).reshape(-1,3);nor[np.linalg.norm(nor,axis=1)<1e-9]=[0,1,0]
 nor/=np.linalg.norm(nor,axis=1,keepdims=True)
 w=np.zeros((len(P),len(H)));w[:,H.index(hueso)]=1
 m['P']=np.r_[m['P'],P];m['N']=np.r_[m['N'],nor];m['UV']=np.r_[m['UV'],np.c_[U.ravel(),V.ravel()]]
 m['W']=np.r_[m['W'],w];m['I']=np.r_[m['I'],I];m['fuente']=np.r_[m['fuente'],np.full(len(P),2)]

# Distancia desde el punto c, en cada rumbo de d, hasta la primera capa de los triángulos T (0 si no toca): el cuero cabelludo,
# no el moño ni el pelo suelto que haya por encima.
def rayos(c,d,T):
 v0=T[:,0];e1=T[:,1]-v0;e2=T[:,2]-v0;s=c-v0;q=np.cross(s,e1);sal=np.zeros(len(d))
 for i,r in enumerate(d):
  p=np.cross(r,e2);det=(e1*p).sum(1);det=np.where(np.abs(det)<1e-12,np.inf,det)
  u=(s*p).sum(1)/det;v=q@r/det;t=(e2*q).sum(1)/det
  t=t[(u>=-1e-6)&(v>=-1e-6)&(u+v<=1+1e-6)&(t>.055)]
  sal[i]=t.min() if len(t) else 0
 return sal

# Gorra o gorro calcado sobre el cráneo: el borde queda a 4,5 mm de la piel y lo que sobra del pelo por dentro se quita.
def tocado(m,lienzo,H,A,ojos,cfg,semilla):
 gorra='gorra' in cfg
 ojo=A['Head'][1]+ojos
 cabeza=(m['fuente']==1)&(peso(m['W'],H,'Head')>.5)
 tri=m['I'][cabeza[m['I']].all(1)]
 # Las mechas con transparencia no son cráneo: la copa no se agranda para cubrirlas.
 xy=np.clip((m['UV'][tri].mean(1)*LADO).astype(int),0,LADO-1);claro=lienzo[xy[:,1],xy[:,0],3]<128
 isla=m['isla'][cabeza[m['I'][:len(m['isla'])]].all(1)]
 mecha=np.array([claro[:len(isla)][isla==i].mean()>.08 if (isla==i).any() else False for i in range(isla.max()+1)])
 craneo=m['P'][tri[:len(isla)][~mecha[isla]]]
 v=craneo.reshape(-1,3);alto=v[:,1]>ojo+.03
 c=np.array([0,ojo+.005,(np.percentile(v[alto,2],1)+np.percentile(v[alto,2],99))/2])
 # Altura del borde según el rumbo (0 es la frente): el gorro tapa lo alto de las orejas y baja en la nuca.
 rumbos=np.radians([0,45,65,90,115,140,180])
 alturas=[.05,.046,.036,.03,.012,-.006,-.016] if gorra else [.046,.042,.022,-.01,-.02,-.029,-.035]
 borde=lambda a:ojo+np.interp(np.abs(a),rumbos,alturas)+cfg.get('frente',0)*np.clip(1-np.abs(a),0,1)
 az=np.linspace(-np.pi,np.pi,73);el=np.linspace(-np.pi/4,np.pi/2,55)
 d=np.stack([np.outer(np.cos(el),np.sin(az)),np.outer(np.sin(el),np.ones(len(az))),np.outer(np.cos(el),np.cos(az))],-1)
 R=rayos(c,d.reshape(-1,3),craneo).reshape(len(el),len(az))
 for j in range(len(az)):
  si=R[:,j]>.02;R[:,j]=np.interp(el,el[si],R[si,j])
 # Las orejas sobresalen de lado: se les quita el bulto para que la copa siga el cráneo.
 ventana=lambda M,f:f.reduce([np.roll(M,k,1) for k in range(-6,7)])
 abre=ventana(ventana(R[:,:-1],np.minimum),np.maximum)
 lado=(np.abs(az[:-1])>np.radians(55))&(np.abs(az[:-1])<np.radians(135))
 R[:,:-1]=np.where(lado,abre,R[:,:-1]);R[:,-1]=R[:,0]
 # Un moño no es cráneo: atrás la copa no pasa de 2 mm sobre el elipsoide que mejor ajusta la cabeza.
 sube=el>0;M=(d[sube]**2).reshape(-1,3);k=np.linalg.lstsq(M,1/R[sube].ravel()**2,rcond=None)[0]
 R=np.where(np.cos(az)<0,np.minimum(R,1/np.sqrt(d**2@k)+.002),R);R[:,-1]=R[:,0]
 liso_R=R
 for _ in range(6):
  M=liso_R[:,:-1];M=(2*M+np.roll(M,1,1)+np.roll(M,-1,1))/4
  M[1:-1]=(2*M[1:-1]+M[:-2]+M[2:])/4;liso_R=np.c_[M,M[:,0]]
 def radio(a,e,R=R):
  i=np.clip(np.interp(e,el,np.arange(len(el))),0,len(el)-1.001);j=np.clip(np.interp(a,az,np.arange(len(az))),0,len(az)-1.001)
  k,l=i.astype(int),j.astype(int);u,w=i-k,j-l
  return R[k,l]*(1-u)*(1-w)+R[k+1,l]*u*(1-w)+R[k,l+1]*(1-u)*w+R[k+1,l+1]*u*w
 punto=lambda a,e,aire,f:c+np.stack([np.cos(e)*np.sin(a),np.sin(e),np.cos(e)*np.cos(a)],-1)*(radio(a,e)*(1-f)+radio(a,e,liso_R)*f+aire)[...,None]
 # La elevación en la que cada rumbo llega a una altura dada.
 def llega(a,y):
  e=np.linspace(el[0],el[-1],600);alt=c[1]+radio(np.full(600,a),e)*np.sin(e)
  return e[np.argmax(alt>=y)]
 cols=np.linspace(-np.pi,np.pi,49)
 e0=np.array([llega(a,borde(a)) for a in cols]);e1=np.array([llega(a,borde(a)+.024) for a in cols])
 def capa(desde,hasta,filas,aire,color,franja,semilla):
  e=hasta+(desde-hasta)*np.linspace(0,1,filas)[:,None];f=np.clip((e-e0)/(np.pi/2-e0),0,1)
  puntos=punto(np.broadcast_to(cols,e.shape),e,aire(f),np.minimum(1,f*4))
  parche(m,lienzo,H,'Head',puntos,color,franja,semilla)
  return puntos
 tela=cfg.get('gorra',cfg.get('gorro'))
 if gorra:
  puntos=capa(e0,np.pi/2,11,lambda f:.0045+.006*np.sin(np.pi*np.minimum(1,f*1.3)/2),tela,0,semilla)
 else:
  aire=lambda f:.0045+.004*f
  puntos=capa(e0,e1,4,aire,np.array(tela)*.82,1,semilla+1)
  capa(e1,np.pi/2,10,aire,tela,0,semilla)
 # Lo que queda dentro se quita; lo que apenas asoma (punta de oreja, mechas) se mete bajo la tela.
 P=m['P'];a=np.arctan2(P[:,0]-c[0],P[:,2]-c[2])
 n=len(cabeza);sobre=np.zeros(len(P),bool);sobre[:n]=cabeza&(P[:n,1]>borde(a[:n])+.007)
 quita=sobre[m['I']].all(1)
 v=P-c;r=np.linalg.norm(v,axis=1);e=np.arcsin(v[:,1]/np.maximum(r,1e-6))
 q=np.zeros(len(P),bool);q[:n]=cabeza&(P[:n,1]>borde(a[:n])-.002)
 k=np.where(q,np.minimum(1,radio(a,e)/np.maximum(r,1e-6)),1)
 m['P']=c+v*k[:,None]
 m['I']=m['I'][~quita]
 medir(m,puntos[-1],n,cabeza)
 if not gorra:
  compactar(m);return
 zc=c[2];az=cols
 # Visera recta: plana, con su grosor.
 ab=np.linspace(-.95,.95,11)
 ri=np.interp(ab,az,np.hypot(puntos[-1,:,0],puntos[-1,:,2]-zc))
 yb=np.interp(ab,az,puntos[-1,:,1])
 dentro=np.stack([np.sin(ab)*ri*.97,yb+.004,zc+np.cos(ab)*ri*.97],-1)
 largo=.085*np.clip(1-(ab/1.02)**4,0,1)
 fuera=dentro+np.stack([np.sin(ab)*.012,np.full(11,.006),largo],-1)
 g=np.array([0,.007,0])
 color=np.array(cfg['gorra'])*.8
 parche(m,lienzo,H,'Head',np.stack([dentro+g,fuera+g]),cfg['gorra'],1,semilla+1)
 parche(m,lienzo,H,'Head',np.stack([fuera,dentro]),color,2,semilla+2)
 parche(m,lienzo,H,'Head',np.stack([fuera+g,fuera]),color,3,semilla+3)
 compactar(m)

# Separación entre el borde y la cabeza (piel o pelo): se informa al armar.
def medir(m,borde,n,cabeza):
 T=m['P'][m['I'][(m['I']<n).all(1)]];T=T[cabeza[m['I'][(m['I']<n).all(1)]].all(1)]
 u,v=np.meshgrid(np.linspace(0,1,13),np.linspace(0,1,13));u,v=u[u+v<=1],v[u+v<=1]
 S=(T[:,None,0]*(1-u-v)[:,None]+T[:,None,1]*u[:,None]+T[:,None,2]*v[:,None]).reshape(-1,3)
 B=np.r_[borde,(borde[1:]+borde[:-1])/2]
 d=np.array([np.sqrt(((S-b)**2).sum(1).min()) for b in B])*1000
 print('  borde a cabeza (mm): mín %.1f, mediana %.1f, p95 %.1f, máx %.1f'%(d.min(),np.median(d),np.percentile(d,95),d.max()))

# Quita los vértices que ya no usa ningún triángulo.
def compactar(m):
 usados,inv=np.unique(m['I'],return_inverse=True)
 for c in ('P','N','UV','W','fuente'):m[c]=m[c][usados]
 m['I']=inv.reshape(-1,3)

def bufanda(m,lienzo,H,A,color,semilla):
 alto=A['Neck'][1]
 sel=m['P'][(peso(m['W'],H,'Neck')>.5)&(np.abs(m['P'][:,1]-alto-.035)<.04)&(np.abs(m['P'][:,0])<.08)]
 cz=(sel[:,2].max()+sel[:,2].min())/2;rx=np.abs(sel[:,0]).max();rz=(sel[:,2].max()-sel[:,2].min())/2
 az=np.linspace(-np.pi,np.pi,21)
 anillo=lambda k,y,cae:np.stack([np.sin(az)*(rx+k),alto+y-cae*(1+np.cos(az))/2,cz+np.cos(az)*(rz+k)],-1)
 puntos=np.stack([anillo(.003,.05,.008),anillo(.026,.032,.02),anillo(.032,.002,.028),anillo(.048,-.035,.035)])
 parche(m,lienzo,H,'Chest',puntos,color,4,semilla)

# Del cuello al borde de la ropa puede quedar una rendija: una pendiente del tono de la piel, metida por dentro, la tapa.
def escote(m,lienzo,H,A,pieza,tela,semilla,abierto=False):
 alto=A['Neck'][1];n=len(m['cuello']);P=m['P'][:n]
 sel=np.flatnonzero(m['cuello']&(np.abs(P[:,1]-alto-.018)<.012)&(np.abs(P[:,0])<.085))
 P=m['P'][sel];cz=(P[:,2].max()+P[:,2].min())/2
 xy=np.clip((m['UV'][sel]*LADO).astype(int),0,LADO-1);color=np.median(lienzo[xy[:,1],xy[:,0],:3],0)
 a=np.arctan2(P[:,0],P[:,2]-cz);r=np.hypot(P[:,0],P[:,2]-cz);o=np.argsort(a)
 radio=lambda az:np.interp(az,a[o],r[o],period=2*np.pi)
 az=np.linspace(-np.pi,np.pi,25)
 # Con escote abierto el cuerpo ya trae el pecho: adelante la tela se queda por dentro.
 adentro=liso(-.2,.5,np.cos(az))*abierto
 def anillo(kx,kz,y):
  kx,kz=(k+(min(k,.6)-k)*adentro for k in (kx,kz))
  # Atrás la espalda queda más lejos del cuello que el pecho.
  kz=kz*(1+np.clip(-y/.07,0,1)*.3*np.maximum(0,-np.cos(az)))
  return np.stack([np.sin(az)*radio(az)*kx,np.full(25,alto+y),cz+np.cos(az)*radio(az)*kz],-1)
 parche(m,lienzo,H,'Chest',np.stack([anillo(.78,.78,.035),anillo(.82,.82,.004)]),color,6,semilla,0)
 parche(m,lienzo,H,'Chest',np.stack([anillo(.82,.82,.004),anillo(1.08,1.08,.004),anillo(1.45,1.25,-.025),anillo(2.1,1.4,-.07),anillo(1.9,1.2,-.14)]),tela,5,semilla+1,0)
 # El borde abierto de la ropa (capota o pelo que la foto tapaba) se cose hasta el cuello, sin salirse de la espalda.
 # Con escote abierto el cuerpo ya trae el pecho: solo se cose atrás.
 arriba=np.array([pieza[i]=='arriba' for i in range(len(pieza))])[m['isla'][:len(m['isla'])]]
 g=np.unique(np.round(m['P'],4),axis=0,return_inverse=True)[1].ravel()
 T=m['I'][:len(arriba)][arriba];E=np.r_[T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]
 _,uno,veces=np.unique(np.sort(g[E],1),axis=0,return_index=True,return_counts=True);E=E[uno[veces==1]]
 Q=m['P'][E]
 E=E[(Q[:,:,1]>alto-.2).all(1)&(np.abs(Q[:,:,0])<.15).all(1)&((Q[:,:,2]<cz-.02).all(1)|(not abierto))]
 if not len(E):return
 lados=m['P'][E[:,::-1]];az=np.arctan2(lados[...,0],lados[...,2]-cz)
 cuello=np.stack([np.sin(az)*radio(az)*.93,np.full(az.shape,alto+.004),cz+np.cos(az)*radio(az)*.93],-1)
 for i,(borde,dentro) in enumerate(zip(lados,cuello)):
  parche(m,lienzo,H,'Chest',np.stack([dentro,borde]),tela,5,semilla+1,0)
  # Un solo punto de la muestra: en tiras tan angostas el grano se vería como flecos.
  m['UV'][-4:]=m['UV'][-4:].mean(0)

# --- Escritura -------------------------------------------------------------------
def escribir(clave,cfg,m,lienzo,B,A):
 j=B['j'];datos=bytearray();vistas=[];acc=[]
 def vista(b,destino=None):
  while len(datos)%4:datos.append(0)
  v={'buffer':0,'byteOffset':len(datos),'byteLength':len(b)}
  if destino:v['target']=destino
  datos.extend(b);vistas.append(v);return len(vistas)-1
 def accesor(a,tipo,ct,limites=False,destino=34962):
  a=np.ascontiguousarray(a,C[ct]);x={'bufferView':vista(a.tobytes(),destino),'componentType':ct,'count':len(a),'type':tipo}
  if limites:x['min']=a.min(0).tolist();x['max']=a.max(0).tolist()
  acc.append(x);return len(acc)-1
 orden=np.argsort(-m['W'],axis=1)[:,:4];w=np.take_along_axis(m['W'],orden,1);w/=w.sum(1,keepdims=True);orden=np.where(w>0,orden,0)
 assert len(m['P'])<65536
 at={'POSITION':accesor(np.round(m['P'],4),'VEC3',5126,True),'NORMAL':accesor(np.round(m['N'],3),'VEC3',5126),
  'TEXCOORD_0':accesor(np.round(m['UV'],4),'VEC2',5126),'JOINTS_0':accesor(orden,'VEC4',5121),'WEIGHTS_0':accesor(w,'VEC4',5126)}
 indices=accesor(m['I'].reshape(-1,1),'SCALAR',5123,destino=34963)
 # Esqueleto y clips: los del cuerpo, tal cual.
 copia={}
 def copiar(i):
  if i not in copia:
   x=dict(j['accessors'][i]);assert not x.get('byteOffset')
   x['bufferView']=vista(B['vista'](x['bufferView']));acc.append(x);copia[i]=len(acc)-1
  return copia[i]
 piel=dict(j['skins'][0]);piel['inverseBindMatrices']=copiar(piel['inverseBindMatrices'])
 clips=[{**c,'samplers':[{**s,'input':copiar(s['input']),'output':copiar(s['output'])} for s in c['samplers']]} for c in j['animations']]
 img=io.BytesIO();Image.fromarray(lienzo.astype(np.uint8)).save(img,'WEBP',quality=86,method=6)
 nombre,licencia,url=cfg['credito']
 extras={'title':cfg['nombre'],'author':nombre,'license':licencia,'source':url,'credit':'"%s", derivado de %s (%s), %s'%(cfg['nombre'],nombre,url,licencia),
  'realista':True,'tipo':cfg['tipo'],'ojos':A['j']['asset']['extras']['ojos'],'coronilla':A['j']['asset']['extras']['coronilla'],'lejos':2600}
 # El pelo recortado de cualquiera de las dos fuentes necesita la prueba de alfa.
 material=next((q['j']['materials'][0] for q in (A,B) if 'alphaMode' in q['j']['materials'][0]),j['materials'][0])
 sal=dict(j);sal.update(asset={'version':'2.0','generator':'source/personas/barrio.py','extras':extras},materials=[material],
  images=[{'name':'atlas','mimeType':'image/webp','bufferView':vista(img.getvalue())}],skins=[piel],animations=clips,
  meshes=[{**j['meshes'][0],'primitives':[{'attributes':at,'indices':indices,'material':0,'mode':4}]}],accessors=acc,bufferViews=vistas)
 while len(datos)%4:datos.append(0)
 sal['buffers']=[{'byteLength':len(datos)}]
 t=json.dumps(sal,separators=(',',':'),ensure_ascii=False).encode();t+=b' '*(-len(t)%4)
 glb=struct.pack('<4sII',b'glTF',2,28+len(t)+len(datos))+struct.pack('<I4s',len(t),b'JSON')+t+struct.pack('<I4s',len(datos),b'BIN\0')+datos
 ruta=os.path.join(calle,clave+'.bin');open(ruta,'wb').write(gzip.compress(glb,9,mtime=0))
 print(clave,len(m['I']),'triángulos',os.path.getsize(ruta)//1024,'KB')

def armar(clave):
 cfg=json.load(open(os.path.join(aqui,'modelos',clave+'.json')))
 B=leer(cfg['derivado']['cuerpo']);A=leer(cfg['derivado']['cabeza']);H=B['huesos'];art=B['art']
 semilla=sum(map(ord,clave))
 m=unir(A,B,cfg);m['cadera']=art['Hips'][1]
 # En una lámina opaca el alfa no se ve y puede venir en cero; con el pelo recortado de la otra fuente sí se vería.
 for q in (A,B):
  if 'alphaMode' not in q['j']['materials'][0]:q['lamina'][...,3]=255
 lienzo,_=reacomodar(m,[B['lamina'],A['lamina']])
 pieza=clasificar(m,H)
 piel=pintar(m,H,art,lienzo,cfg,pieza,semilla)
 ensanchar(m,H,art,cfg,pieza,piel)
 if cfg.get('plano'):aplanar(m,pieza,art)
 destapar(m,pieza)
 if 'bufanda' not in cfg:escote(m,lienzo,H,art,pieza,cfg['ropa']['arriba'],semilla+40,cfg.get('escote_abierto',False))
 if 'gorra' in cfg or 'gorro' in cfg:tocado(m,lienzo,H,art,A['j']['asset']['extras']['ojos'],cfg,semilla+10)
 if 'bufanda' in cfg:bufanda(m,lienzo,H,art,cfg['bufanda'],semilla+20)
 escribir(clave,cfg,m,lienzo,B,A)

if __name__=='__main__':
 claves=sys.argv[1:] or [os.path.basename(f)[:-5] for f in sorted(glob.glob(os.path.join(aqui,'modelos','*.json'))) if 'derivado' in json.load(open(f))]
 for k in claves:armar(k)

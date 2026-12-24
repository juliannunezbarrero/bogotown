"""Cerramientos de los batallones: source/predios/cerramientos/batallon-*.json.
Parte de los trazados de source/batallones/rejas.json, por el lindero de OpenStreetMap, y los acomoda a las celdas: se corre
hacia adentro lo justo para no pisar el andén, se interrumpe donde el propio edificio es el lindero y pone un portón
cerrado donde entra una vía. Idempotente.
  python3 source/batallones/rejas.py && node source/predios/cerramientos.mjs"""
import gzip,json,math,os
RAIZ=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
memoria={}
def dentro(r,x,z):
 d=False;j=len(r)-1
 for i in range(len(r)):
  (a,b),(c,e)=r[i],r[j]
  if (b>z)!=(e>z) and x<(c-a)*(z-b)/(e-b)+a:d=not d
  j=i
 return d
def aSeg(x,z,a,b):
 u,w=b[0]-a[0],b[1]-a[1];t=max(0,min(1,((x-a[0])*u+(z-a[1])*w)/(u*u+w*w or 1)));return math.hypot(x-a[0]-u*t,z-a[1]-w*t)
def celda(i,j):
 if (i,j) in memoria:return memoria[i,j]
 o=[]
 for c in ('urbana/',''):
  p=os.path.join(RAIZ,'dist/ciudad',c+f'{i}_{j}.bin')
  if not os.path.exists(p):continue
  d=json.loads(gzip.open(p).read());m=lambda l:[(a[0]/10,a[1]/10) for a in l]
  for v in d[0]:
   q=m(v[3])
   for a,b in zip(q,q[1:]):o.append(('via',a,b,v[0]/100))
  for l in d[4]:
   q=m(l)
   for a,b in zip(q,q[1:]):
    n=math.dist(a,b)
    if n<.05:continue
    u,w=-(b[1]-a[1])/n*2.6,(b[0]-a[0])/n*2.6;o.append(('anden',[a,b,(b[0]+u,b[1]+w),(a[0]+u,a[1]+w)]))
  for e in d[1]:
   if len(e[3])>2:o.append(('edificio',m(e[3]),e[0]))
  break
 memoria[i,j]=o;return o
def que(x,z,saltar):
 i,j=math.floor((x+128)/256),math.floor((z+243)/256);s=set()
 for a in (-1,0,1):
  for b in (-1,0,1):
   for o in celda(i+a,j+b):
    if o[0] in s:continue
    if o[0]=='via':
     if aSeg(x,z,o[1],o[2])<o[3]:s.add('via')
    elif o[0]=='edificio' and o[2] in saltar:continue
    elif dentro(o[1],x,z):s.add(o[0])
 return s
def simple(p,tol=.12):
 if len(p)<3:return p
 d,k=max((aSeg(*p[i],p[0],p[-1]),i) for i in range(1,len(p)-1))
 return simple(p[:k+1],tol)[:-1]+simple(p[k:],tol) if d>tol else [p[0],p[-1]]
for nombre,ficha in json.load(open(os.path.join(RAIZ,'source/batallones/rejas.json'))).items():
 saltar=set(ficha.pop('sin',[]));tramos=[];puertas=ficha.get('porterias',[])
 for t in ficha['tramos']:
  c=t.get('dentro',ficha['dentro']);P=[]
  for a,b in zip(t['puntos'],t['puntos'][1:]):
   n=max(1,math.ceil(math.dist(a,b)));u=((b[0]-a[0]),(b[1]-a[1]));l=math.hypot(*u);w=(-u[1]/l,u[0]/l)
   if w[0]*(c[0]-a[0])+w[1]*(c[1]-a[1])<0:w=(-w[0],-w[1])
   P+=[(a[0]+u[0]*k/n,a[1]+u[1]*k/n,w) for k in range(n)]
  P.append((*t['puntos'][-1],w));S=[]
  for x,z,w in P:
   # Corrimiento: lo menos que libra el andén. Sobre una vía manda el de los vecinos.
   v=next((d/4 for d in range(0,21) if 'anden' not in que(x+w[0]*d/4,z+w[1]*d/4,saltar)),0);S.append(0 if 'via' in que(x,z,saltar) else v)
  S=[max(S[max(0,i-5):i+6]) for i in range(len(S))];S=[sum(S[max(0,i-3):i+4])/len(S[max(0,i-3):i+4]) for i in range(len(S))]
  Q=[(x+w[0]*(s+.05),z+w[1]*(s+.05)) for (x,z,w),s in zip(P,S)];partes=[[]];cruce=[]
  for x,z in Q:
   h=que(x,z,saltar)
   if 'edificio' in h:partes.append([])if partes[-1] else None
   else:partes[-1].append((x,z))
   if 'via' in h:cruce.append((x,z))
   elif cruce:
    m=cruce[len(cruce)//2]
    if all(math.dist(m,(g['x'],g['z']))>g['ancho']/2+5 for g in puertas):puertas.append({'x':round(m[0],1),'z':round(m[1],1),'ancho':min(12,len(cruce)+3),'abierta':False,'nota':'donde el mapa trae una vía'})
    cruce=[]
  for k,p in enumerate(q for q in partes if len(q)>3):tramos.append({**t,'puntos':[[round(a,2),round(b,2)] for a,b in simple(p)]})
 # Una portería sin reja a menos de 6 m estaría en un edificio.
 cerca=lambda g:min(aSeg(g['x'],g['z'],a,b) for t in tramos for a,b in zip(t['puntos'],t['puntos'][1:]))<6
 ficha['tramos']=tramos;ficha['porterias']=[g for g in puertas if cerca(g)]
 with open(os.path.join(RAIZ,f'source/predios/cerramientos/{nombre}.json'),'w') as f:json.dump(ficha,f,ensure_ascii=False,indent=1);f.write('\n')
 print(nombre,len(tramos),'tramos',len(ficha['porterias']),'porterías')

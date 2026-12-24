"""Datos de dist/prediosGrandes.js: Escuela Militar José María Córdova, parque y estadio Olaya Herrera y Zona Franca de Bogotá.
Toma las huellas de Catastro de las celdas y la ficha de cada predio de source/predios/datos/prediosGrandes.json
(linderos y vías: OpenStreetMap, ODbL; estilos y árboles, mirados en la aérea) y parte cada planta en los
rectángulos de sus cubiertas. Idempotente: no cambia las celdas.
  python3 source/predios/prediosGrandes.py"""
import gzip,json,math,os
RAIZ=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
FICHAS=json.load(open(os.path.join(RAIZ,'source/predios/datos/prediosGrandes.json')))
celda=lambda x,z:(math.floor((x+128)/256),math.floor((z+243)/256))
def dentro(r,x,z):
 d=False;j=len(r)-1
 for i in range(len(r)):
  (a,b),(c,e)=r[i],r[j]
  if (b>z)!=(e>z) and x<(c-a)*(z-b)/(e-b)+a:d=not d
  j=i
 return d
def area(p):return sum(p[i][0]*p[(i+1)%len(p)][1]-p[(i+1)%len(p)][0]*p[i][1] for i in range(len(p)))/2
def juntar(v,tol):
 v=sorted(v);g=[[v[0]]]
 for a in v[1:]:
  if a-g[-1][-1]<tol:g[-1].append(a)
  else:g.append([a])
 return [min(q) if i==0 else max(q) if i==len(g)-1 else sum(q)/len(q) for i,q in enumerate(g)]
def rectangulos(r,tol=1.6,minimo=.05):
 """Rectángulos en el rumbo dominante que cubren la planta, del que más aporta al que menos."""
 h={}
 for a,b in zip(r,r[1:]+r[:1]):
  l,t=math.dist(a,b),math.atan2(b[1]-a[1],b[0]-a[0])%(math.pi/2);h.setdefault(round(t/(math.pi/60))%30,[]).append((l,t))
 f=max(h[max(h,key=lambda k:sum(l for l,_ in h[k]))])[1];c,s=math.cos(f),math.sin(f);L=[(x*c+z*s,-x*s+z*c) for x,z in r]
 U,V=(juntar([p[k] for p in L],tol) for k in (0,1));n,m=len(U)-1,len(V)-1
 g=[[dentro(L,(U[i]+U[i+1])/2,(V[j]+V[j+1])/2) for j in range(m)] for i in range(n)]
 falta={(i,j) for i in range(n) for j in range(m) if g[i][j]};out=[];A=abs(area(r));ar=lambda i,j:(U[i+1]-U[i])*(V[j+1]-V[j])
 while falta and sum(ar(*q) for q in falta)>minimo*A and len(out)<9:
  mejor=(0,)
  for i in range(n):
   for j in range(m):
    if not g[i][j]:continue
    J=m
    for I in range(i,n):
     k=j
     while k<J and g[I][k]:k+=1
     J=k
     if J<=j:break
     nuevo=sum(ar(a,b) for a in range(i,I+1) for b in range(j,J) if (a,b) in falta);v=nuevo+.25*(U[I+1]-U[i])*(V[J]-V[j]) if nuevo>0 else 0
     if v>mejor[0]:mejor=(v,i,I+1,j,J)
  if not mejor[0]:break
  _,i,I,j,J=mejor;P=lambda u,v:[round(u*c-v*s,1),round(u*s+v*c,1)]
  out.append([P(U[i],V[j]),P(U[I],V[j]),P(U[I],V[J]),P(U[i],V[J])]);falta-={(a,b) for a in range(i,I) for b in range(j,J)}
 return out
def huellas(ficha):
 c=ficha['contorno'];X,Z=[p[0] for p in c],[p[1] for p in c];(i0,j0),(i1,j1)=celda(min(X),min(Z)),celda(max(X),max(Z));out=[];celdas=set()
 for i in range(i0,i1+1):
  for j in range(j0,j1+1):
   for dirc in ('urbana/',''):
    p=os.path.join(RAIZ,'dist/ciudad',dirc+f'{i}_{j}.bin')
    if os.path.exists(p):break
   else:continue
   # Sólo celdas que toca el predio.
   if not any(dentro(c,i*256-128+a*16,j*256-243+b*16) for a in range(17) for b in range(17)):continue
   celdas.add(f'{i}_{j}')
   for e in json.loads(gzip.open(p).read())[1]:
    r=[[q[0]/10,q[1]/10] for q in e[3]]
    if len(r)>2 and dentro(c,sum(q[0] for q in r)/len(r),sum(q[1] for q in r)/len(r)):out.append((f'{i}_{j}',e[0],e[1],r if area(r)>0 else r[::-1]))
 return out,celdas
def texto(v):return json.dumps(v,ensure_ascii=False,separators=(',',':'))
if __name__=='__main__':
 sal=['// Generado por source/predios/prediosGrandes.py. No editar a mano.','// Huellas: Catastro (mapa de referencia). Linderos, vías y canchas: OpenStreetMap (ODbL).']
 for nombre,f in FICHAS.items():
  es,celdas=huellas(f);quitar=set(f.get('quitar',[]));lista=[]
  for id_celda,i,h,r in es:
   if i in quitar:continue
   lista.append([id_celda,i,f['estilos'].get(str(i),f['base']),f.get('niveles',{}).get(str(i),h),r,rectangulos(r)]+([f['planas'][str(i)]] if str(i) in f.get('planas',{}) else []))
  for e in f.get('extras',[]):lista.append([('%d_%d'%celda(*e[2][0])),0,e[0],e[1],e[2],rectangulos(e[2])])
  mas={k:v for k,v in f.items() if k not in ('estilos','base','quitar','extras','niveles','planas','mas')}
  sal.append(f'// [celda, predio de Catastro (0: no está), estilo, pisos, planta, cubiertas, cuáles van en placa]\nexport const {nombre}={texto({"celdas":sorted(celdas|set(f.get('mas',[]))),"quitar":sorted(quitar),"edificios":lista,**mas})}')
  print(nombre,len(lista),'edificios',sum(len(e[5]) for e in lista),'cubiertas',len(celdas),'celdas')
 open(os.path.join(RAIZ,'dist/prediosGrandesDatos.js'),'w').write('\n'.join(sal)+'\n')

"""Franjas de relieve de la Calle 13 entre la Carrera 30 y la 68 para source/cruces/relieve_ideca.py.

  uv run -q --with numpy,scipy python -I source/calle13/franjas.py <resultado.npz del relieve 2025>

`puenteAranda`: la caja de la obra. `calle13`: la avenida, sólo donde el suelo de antes se aparta más de 2 m del de
2025 o ladea la calzada más de 5 %. Un trozo bueno de menos de 160 m entre dos malos va también: dejarlo haría dos
rampas seguidas. Los ejes son las calzadas de la 13 que ya están en las celdas; el desvío de la obra lo cubre su caja."""
import gzip,json,sys
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
R=Path(__file__).resolve().parents[2];D=R/'source/cruces/datos'
Z=np.load(sys.argv[1]);u0,v0=int(Z['u0']),int(Z['v0']);X0=(u0*96-51)*8;Z0=(v0*96-51)*8-115
SUELO={k:Z[k] for k in('hoy','final')}
def cota(k,x,z):return nd.map_coordinates(SUELO[k],[(np.asarray(z)-Z0)/8,(np.asarray(x)-X0)/8],order=1)
# De la orilla de la zona 30 a la de la 68, que ya traen su relieve.
OR,OC=-900,-4120
tramos=[]
for i in range(-18,-2):
    for j in range(28,34):
        d=json.loads(gzip.decompress((R/f'dist/ciudad/urbana/{i}_{j}.bin').read_bytes()))
        for v in d[0]:
            if v[2]=='Avenida Calle 13':
                p=np.array(v[3],float)/10;tramos+=[(a,b,v[0]/100) for a,b in zip(p,p[1:]) if np.hypot(*(b-a))>.5]
paso=20;malo={}
for a,b,w in tramos:
    L=np.hypot(*(b-a));n=max(1,int(L//8));t=(np.arange(n)+.5)/n
    P=a+(b-a)*t[:,None];u=(b-a)/L;N=np.array([-u[1],u[0]])*w
    h,f=cota('hoy',*P.T),cota('final',*P.T);lado=abs(cota('hoy',*(P+N).T)-cota('hoy',*(P-N).T))/(2*w)
    for q,x,y,l in zip(P,h,f,lado):
        k=int(q[0]//paso)
        if OC<q[0]<OR:m=malo.setdefault(k,[0,0,[]]);m[0]=max(m[0],abs(x-y));m[1]=max(m[1],l);m[2].append(q)
ks=sorted(malo);S=[malo[k][0]>2 or malo[k][1]>.05 for k in ks]
i=0
while i<len(ks):
    n=i
    while n+1<len(ks) and S[n+1]==S[i]:n+=1
    if not S[i] and i and n+1<len(ks) and (n-i+1)*paso<160:
        for k in range(i,n+1):S[k]=True
    i=n+1
trozos=[];i=0
while i<len(ks):
    n=i
    while n+1<len(ks) and S[n+1]==S[i]:n+=1
    print('arreglar' if S[i] else 'dejar',f'x {ks[i]*paso} a {(ks[n]+1)*paso}','dif máx %.1f m, ladeo máx %.0f %%'%(max(malo[k][0] for k in ks[i:n+1]),100*max(malo[k][1] for k in ks[i:n+1])))
    if S[i]:
        c=[np.mean(malo[k][2],axis=0) for k in ks[i:n+1]]
        trozos.append([[round(float(x),1),round(float(z),1)] for x,z in c] if len(c)>1 else [[round(float(v),1) for v in c[0]],[round(float(c[0][0])+1,1),round(float(c[0][1]),1)]])
    i=n+1
def escribir(n,o):
    p=D/f'franja_{n}.json';v=json.loads(p.read_text()) if p.exists() else {}
    if 'alisar' in v:o['alisar']=v['alisar']
    p.write_text(json.dumps(o,ensure_ascii=False)+'\n')
escribir('calle13',{'nota':'Lo escribe source/calle13/franjas.py; `alisar`, a mano','puro':90,'orilla':330,'ejes':trozos})
escribir('puenteAranda',{'nota':'Lo escribe source/calle13/franjas.py; `alisar`, a mano','puro':60,'orilla':330,'cajas':[[-3080,7460,-2470,7790]]})

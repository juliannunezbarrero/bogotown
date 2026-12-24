"""Franja de la Carrera 30 para relieve_ideca.py: python3 source/cruces/franja_30.py <osm del corredor en metros del juego>.
Sólo hace falta si cambia el trazado; el resultado ya está en datos/franja_30.json."""
import json,math,sys
from pathlib import Path
d=json.load(open(sys.argv[1]))
ejes=[]
def simple(p,m=25):
    r=[p[0]]
    for q in p[1:-1]:
        if math.dist(q,r[-1])>m:r.append(q)
    return [[round(a),round(b)] for a,b in r+[p[-1]]]
def corta(p,f):
    r=[];c=[]
    for a,b in zip(p,p[1:]):
        n=max(1,int(math.dist(a,b)/10))
        for k in range(n+1):
            q=(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n)
            if f(q):c.append(q)
            elif c:r.append(c);c=[]
    if c:r.append(c)
    return [simple(q) for q in r if len(q)>1]
for i,t,p in d['vias']:
    if t.get('highway')=='trunk' and (t.get('name') in('Avenida Carrera 30','Transversal 31','Transversal 35')) or t.get('highway')=='trunk' and 'Carrera 30' in t.get('name',''):
        ejes+=corta(p,lambda q:q[1]>2300 and not 6000<q[1]<6950)
cr={'Avenida Calle 63':(-1530,-960,3600,3860),'Avenida Calle 53':(-1130,-590,4600,4830),'Avenida Calle 45':(-620,-200,5400,5760),'Avenida Carrera 28':(-600,-200,5400,5900),'Avenida Calle 19':(-790,-310,7450,7750),'Avenida Calle 13':(-900,-480,8050,8300),'Avenida Calle 36 Sur':(-2480,-2320,12080,12380),'Avenida Carrera 33':(-2620,-2320,12080,12400),'Avenida Calle 6':(-1000,-650,9050,9400)}
for i,t,p in d['vias']:
    b=cr.get(t.get('name'))
    if b and t.get('highway') in('primary','secondary','trunk'):ejes+=corta(p,lambda q:b[0]<q[0]<b[1] and b[2]<q[1]<b[3])
alisar=[]
for x0,z0,x1,z1 in [(-1530,10650,-1395,10775),(-1670,10665,-1560,10775),(-2200,11290,-2140,11375),(-2235,11245,-2205,11280),(-2995,11835,-2885,11945),(-600,5520,-562,5592),(-1230,9145,-1175,9225),(-560,9262,-505,9320)]:
    for i,t,p in d['vias']:
        if t.get('highway') in('trunk','trunk_link','residential','secondary','tertiary','primary','unclassified') or t.get('name')=='TransMilenio':
            for e in corta(p,lambda q:x0<q[0]<x1 and z0<q[1]<z1):alisar.append([18 if z0<11000 else 12,e])
# Rellenos de los accesos: el tablero los vuelve a poner con sus muros (30.json).
def cadena(ids):
    r=[]
    for i in ids:r+=P[str(abs(i))][::1 if i>0 else -1][1 if r else 0:]
    return r
def tramo(e,a,b):
    r=[];s=0
    for p,q in zip(e,e[1:]):
        l=math.dist(p,q);n=max(1,int(l/8))
        r+=[[round(p[0]+(q[0]-p[0])*k/n),round(p[1]+(q[1]-p[1])*k/n)] for k in range(n+1) if a<=s+l*k/n<=b];s+=l
    return r
O=json.load(open(Path(__file__).parent/'datos/30.json'));P=O['vias']
for t in O['tableros']:
    alisar+=[[max(p[2] for p in t['planta'])+4,tramo(cadena(t['vias']),a,b)] for a,b in t['terraplen']]
# La zanja de cada deprimido: el juego abre la suya, con sus muros.
for t in O['pasos']:
    e=cadena(t['vias']);c=t.get('corre',0)
    lado=lambda q:[[round(b[0]-(d[1]-a[1])/(math.dist(a,d) or 1)*c,1),round(b[1]+(d[0]-a[0])/(math.dist(a,d) or 1)*c,1)] for a,b,d in zip([q[0]]+q,q,q[1:]+[q[-1]])]
    alisar+=[[8,lado(tramo(e,*t['alisar']))]]
    if 'cima' in t:alisar+=[[9,tramo(e,t['techado'][0]-4,t['techado'][1]+4),t['cima']]]
# Fosos de la obra del metro en la 8 Sur, abiertos el día del vuelo de IDECA.
alisar+=[[15,[[-1695,10806],[-1713,10852]]],[15,[[-1735,10776],[-1760,10834]]]]
# La 6 y la Carrera 32 empalman con el suelo vecino por encima del 8 % si la franja termina ahí.
# El canal del Arzobispo y el Salitre corre pegado a la 30: a 8 m por muestra, su hueco ladeaba la calzada hasta 25 %.
CANAL=[[-643,5082],[-674,5074],[-695,5063],[-710,5055],[-730,5039],[-733,5034],[-1260,3792],[-1271,3767],[-1277,3755],[-1349,3590],[-1384,3500],[-1418,3417],[-1458,3313],[-1479,3262],[-1550,3076],[-1559,3053],[-1579,2983],[-1593,2916],[-1603,2842],[-1633,2687]]
alisar+=[[20,CANAL]]
json.dump({'cajas':[[-1290,9080,-1130,9300],[-640,9200,-420,9400],[-2200,11880,-2040,12210],[-2600,12090,-2330,12400]],'puro':110,'orilla':360,'ejes':ejes,'alisar':alisar},open(Path(__file__).parent/'datos/franja_30.json','w'),separators=(',',':'))
print(len(alisar),len(ejes),sum(math.dist(a,b) for e in ejes for a,b in zip(e,e[1:])))

"""Celdas del hueco occidental de Guaymaral, que no estaban en el mapa: calles, edificios, bordillos y árboles.
   uv run --with shapely,numpy python source/guaymaral/celdas.py
Usa el mismo generador que el resto de la ciudad (source/urbana/sectores.py), con OSM en vez de Catastro.
Dentro del aeródromo sólo quedan los edificios; lo demás lo dibuja dist/guaymaral.js. Repetirlo da lo mismo."""
import json,re,sys
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from comun import *
import shapely as sh
sys.argv=[sys.argv[0],RAIZ];sys.path.insert(0,RAIZ+'/source/urbana')
import base
base.nuevas=base.urbanas=lambda:set(NUEVAS)
import sectores as S
S.ids={k:6400+n for n,k in enumerate(NUEVAS)}
red={k:[] for k in NUEVAS};casas={k:[] for k in NUEVAS}
fuera=campo.buffer(1)
def repartir(g,dato,pad=15):
    for k in NUEVAS:
        if g.intersects(base.caja(*k,pad)):red[k].append(dato)
for e in OSM:
    t=e['t'];r=W[e['id']]
    if len(r)<2:continue
    cerrada=len(r)>3 and r[0]==r[-1]
    if t.get('highway'):
        if t['highway'] in('proposed','construction') or t.get('tunnel')=='yes':continue
        for s in S.partes(LineString(r).difference(fuera),'LineString'):
            if s.length>3:repartir(s,(t,list(s.coords)))
    elif 'building' in t and cerrada:
        if t['building']=='roof' or t['building']=='school':continue # el de los colegios es el lote entero
        p=Polygon(r).buffer(0);k=celda(p.centroid.x,p.centroid.y)
        if k in casas and p.geom_type=='Polygon':
            n=t.get('building:levels','');pisos=int(n) if n.isdigit() and 0<int(n)<40 else 3 if p.area>1500 else 2 if p.area>420 else 1
            casas[k].append((pisos,sh.to_wkb(p.simplify(.3))))
    elif cerrada and S.regla(t) and not Polygon(r).buffer(0).intersects(campo):repartir(Polygon(r),(t,r),0)
# Hangares que se ven en la ortofoto y no están en OSM ni en Catastro.
for r in json.load(open(AQUI+'/trazos.json'))['edificios']:
    p=Polygon(r);casas[celda(p.centroid.x,p.centroid.y)].append((2,sh.to_wkb(p)))
S.datos=lambda dir,k:red[k] if dir=='red' else casas[k]
total=[0]*6
for k in NUEVAS:total=[a+b for a,b in zip(total,S.sector(k)[0])]
print(len(NUEVAS),'celdas',dict(zip('vías edificios zonas árboles bordillos nodos'.split(),total)))
f=RAIZ+'/dist/urbana.js';s=open(f).read()
def incluir(s,nombre,lista):
    def cambiar(m):
        o=json.loads(m.group(1))
        for i,j in lista:
            r=o.get(str(i),[]);filas=sorted({j}|{a for k in range(0,len(r),2) for a in range(r[k],r[k+1]+1)});n=[]
            for a in filas:
                if n and n[-1]==a-1:n[-1]=a
                else:n+=[a,a]
            o[str(i)]=n
        return 'const '+nombre+'='+json.dumps(dict(sorted(o.items(),key=lambda q:int(q[0]))),separators=(',',':'))
    return re.sub('const '+nombre+r'=(\{.*?\})',cambiar,s,count=1)
# Alrededor del aeródromo hay potreros, cultivos y quintas (ortoimagen 2025 de IDECA): el piso base de
# esas celdas, que ya existían, era una losa de concreto. Las calles y los edificios no cambian.
CAMPO=[(i,j) for i in range(-36,-26) for j in (-51,-50,-49,-48,-47) if (i,j) not in NUEVAS and os.path.exists(URBANA+f'{i}_{j}.bin')]
s=incluir(incluir(s,'ciudad',NUEVAS),'rural',NUEVAS+CAMPO)
open(f,'w').write(s)

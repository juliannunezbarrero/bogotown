"""Muros de lindero de los barrios de casa con jardín (San José de Bavaria, Guaymaral, Casablanca).
Uso: uv run --with shapely python source/predios/muros_jardin.py && node source/predios/cerramientos.mjs
El lindero sale del borde de cada manzana: lo que queda entre los andenes y las vías del mapa. Se parte
en frentes de predio, cada uno con su muro, y frente a cada casa se abre un portón.
Escribe source/predios/cerramientos/jardines.json. Idempotente: la semilla sale de la posición."""
import json,gzip,math,os,random
from collections import Counter
from shapely.geometry import Polygon,LineString,Point,box
from shapely.ops import unary_union,substring,linemerge
from shapely.strtree import STRtree
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
celdas=json.load(open(R+'/source/casas/familias/conjuntos_celdas.json'))['conjuntosBavaria']
otras=set()
for f in os.listdir(R+'/source/predios/cerramientos'):
    if f!='jardines.json' and f.endswith('.json') and f[0]!='_':
        for t in json.load(open(R+'/source/predios/cerramientos/'+f)).get('tramos',[]):otras.add(LineString(t['puntos']).buffer(12))
m=lambda p:[(x/10,z/10) for x,z in p]
def abrir(c):
    for d in('urbana/','','norte/'):
        f=f'{R}/dist/ciudad/{d}{c}.bin'
        if os.path.exists(f):return json.loads(gzip.decompress(open(f,'rb').read()))
def caja(c,g=0):i,j=map(int,c.split('_'));return box(i*256-128-g,j*256-243-g,i*256+128+g,j*256+13+g)
vias=[];andenes=[];casas={};zonas=[];densa=set();vistas=set()
for c in celdas:
    i,j=map(int,c.split('_'))
    for a in(-1,0,1):
        for b in(-1,0,1):vistas.add(f'{i+a}_{j+b}')
for c in sorted(vistas):
    d=abrir(c)
    if not d:continue
    for v in d[0]:
        if len(v[3])>1:vias.append(LineString(m(v[3])).buffer(v[0]/100+.3))
    for t in d[4] if len(d)>4 else []:
        p=m(t)
        for a,b in zip(p,p[1:]):
            l=math.dist(a,b)
            if l<.05:continue
            n=(-(b[1]-a[1])/l*2.6,(b[0]-a[0])/l*2.6);andenes.append(Polygon([a,b,(b[0]+n[0],b[1]+n[1]),(a[0]+n[0],a[1]+n[1])]).buffer(.12))
    s=0
    for e in d[1]:
        q=Polygon(m(e[3])).buffer(0)
        if not q.is_empty:casas[e[0]]=(q,e[1],c);s+=q.area
    if s/65536>.24:densa.add(c)
    for e in d[2]:
        q=m(e[1])
        if e[0] in(7,8):
            if len(q)>1:vias.append(LineString(q).buffer(1.5 if e[0]==7 else 2.8))
        elif len(q)>2 and e[0]!=1:zonas.append(Polygon(q).buffer(0))
suelo=unary_union([caja(c) for c in celdas if c not in densa]);calle=unary_union(vias+andenes)
manzanas=suelo.difference(calle.buffer(.25,join_style=2));manzanas=[p for p in getattr(manzanas,'geoms',[manzanas]) if 700<p.area<45000]
C=list(casas.values());arbol=STRtree([c[0] for c in C]);Z=STRtree(zonas) if zonas else None;O=STRtree(list(otras)) if otras else None
blancos=['#efece3','#e9e4d6','#f1efe8','#e6dfcd','#ebe6da'];tramos=[];puertas=[];largo=0;usadas=0
for M in manzanas:
    dentro=[C[k] for k in arbol.query(M) if M.contains(C[k][0].centroid)]
    # Sólo manzanas de casas con jardín: pocas, bajas y con aire.
    if not dentro or sum(c[0].area for c in dentro)/M.area>.42 or sum(c[1]>3 for c in dentro)>len(dentro)*.25:continue
    # Un parque o una zona ya modelada no lleva muro.
    if Z is not None and sum(zonas[k].intersection(M).area for k in Z.query(M))>M.area*.45:continue
    anillo=M.buffer(-.35,join_style=2)
    if anillo.is_empty:continue
    usadas+=1
    for P in getattr(anillo,'geoms',[anillo]):
        borde=P.exterior.simplify(.35)
        # Sólo donde da a la calle, y sin pasar sobre una casa.
        linea=borde.intersection(calle.buffer(1.6)).difference(unary_union([C[k][0].buffer(.6,join_style=2) for k in arbol.query(borde)]))
        if O is not None:
            for k in O.query(linea):linea=linea.difference(O.geometries[k])
        if linea.is_empty:continue
        if linea.geom_type!='LineString':linea=linemerge([g for g in getattr(linea,'geoms',[]) if g.geom_type=='LineString'])
        for L in getattr(linea,'geoms',[linea]):
            if L.length<4:continue
            x,z=L.interpolate(.5,normalized=True).coords[0];r=random.Random(f'{x:.0f},{z:.0f}');s=0
            while s<L.length-.5:
                w=min(L.length-s,r.uniform(22,46))
                if L.length-s-w<8:w=L.length-s
                p=[[round(a,1),round(b,1)] for a,b in substring(L,s,s+w).coords]
                p=[q for k,q in enumerate(p) if not k or math.dist(q,p[k-1])>.1]
                s+=w
                if len(p)<2:continue
                u=r.random();e=P.representative_point();t={'tipo':'muro-ladrillo' if u<.16 else 'muro-concreto','puntos':p,'alto':r.choice([2.2,2.4,2.6]),'dentro':[round(e.x,1),round(e.y,1)]}
                if u>=.16:t['color']=r.choice(blancos)
                if r.random()<.3:t['concertina']=True
                if r.random()<.42 and not any(C[k][0].distance(LineString(p))<2.2 for k in arbol.query(LineString(p).buffer(2.4))):t['seto']={'alto':round(r.uniform(2.9,3.5),1),'fondo':1.1}
                tramos.append(t);largo+=w
                # Portón al frente de la casa más cercana al tramo.
                g=LineString(p);k=arbol.nearest(g.interpolate(.5,normalized=True));q=C[k][0]
                if w>9 and g.distance(q)<45:
                    c=max(4.,min(g.length-4,g.project(q.centroid)));a=g.interpolate(c)
                    # Lejos de los quiebres, para que el portón quede plano.
                    if min(a.distance(Point(v)) for v in p)>2.6 and all(C[k][0].distance(a)>1.2 for k in arbol.query(a.buffer(1.3))) and all(math.dist((a.x,a.y),(o['x'],o['z']))>9 for o in puertas[-60:]):
                        puertas.append({'x':round(a.x,1),'z':round(a.y,1),'ancho':round(r.choice([3.2,3.6,4.4]),1),'relleno':'lamina','abierta':False,'color':r.choice(['#5a4232','#3a3d3f','#6b4a34','#2f3a34','#ded9cc']),'caseta':False,'hojas':'corrediza'})
e=manzanas and tramos[0]['dentro']
json.dump({'predio':'Barrios de casa con jardín','fuente':'Borde de manzana del mapa del juego; fotos de calle de la carrera 70 con calle 175 (2025) para el tipo de muro. Los frentes de predio y portones son supuestos.','dentro':e,'tramos':tramos,'porterias':puertas},open(R+'/source/predios/cerramientos/jardines.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(manzanas),'manzanas',usadas,'con muro',len(tramos),'tramos',round(largo/1000,1),'km',len(puertas),'portones',len(densa),'celdas densas')

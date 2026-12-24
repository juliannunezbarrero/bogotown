"""Obra del tramo 1 de la Nueva Calle 13 en Puente Aranda -> dist/calle13Datos.js

  uv run -q --with shapely,numpy python -I source/calle13/obra.py

Ejes de OSM (osm.json); calzadas y predios, de las celdas; losas de TransMilenio, de losas_tm.json. Nada queda a menos de 2 m
de una calzada ni de una losa. Corte del 15-oct-2026: 38 columnas, dos puentes de tercer nivel al 68 %, glorieta elevada de
TransMilenio al 54 % y siete carros de avance. Los ejes son los de OSM; dónde cae cada columna y qué trozo de tablero falta
es supuesto."""
import gzip,json,math
from pathlib import Path
import numpy as np
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union
A=Path(__file__).resolve().parent;R=A.parents[1];O=json.loads((A/'osm.json').read_text())
redondo=lambda p,n=2:[round(float(v),n) for v in p]
vias=[];predios=[]
for i in range(-13,-8):
    for j in range(29,33):
        d=json.loads(gzip.decompress((R/f'dist/ciudad/urbana/{i}_{j}.bin').read_bytes()))
        for v in d[0]:
            p=np.array(v[3],float)/10
            if len(p)>1:vias.append((LineString(p),v[0]/100))
        for q in d[1]:
            g=Polygon(np.array(q[3],float)/10).buffer(0)
            if not g.is_empty:predios.append(g)
losas=[(LineString([s[:2],s[2:4]]),s[4]) for s in json.loads((A/'losas_tm.json').read_text())]
def suelo(margen,anden=0):return unary_union([g.buffer(w+margen+anden) for g,w in vias]+[g.buffer(w+margen) for g,w in losas])
calzada=suelo(0);cerca2=suelo(2);edificios=unary_union(predios)
# ---------- Cerco ----------
C=Polygon(O['cerco']).buffer(0)
# El desvío del juego corre por dentro del cerco de OSM: se deja andén de 2,3 m y la fila de maletines antes de la lona.
libre=C.buffer(14).difference(suelo(1.9,1.8)).difference(edificios.buffer(1.5)).buffer(-2.2).buffer(2.2)
partes=[g.simplify(.5) for g in (libre.geoms if libre.geom_type=='MultiPolygon' else [libre]) if g.area>260]
partes=sorted(partes,key=lambda g:-g.area)
# Los cuatro lotes grandes van con lona; las orejas de afuera siguen en pasto, como se ven, y los retazos junto a la obra, en recebo.
orejas=[g for g in partes if 1500<g.area<3000];retazos=[g for g in partes if 700<g.area<=1500];partes=[g for g in partes if g.area>=3000];cerco=unary_union(partes)
print('cerco',[round(g.area) for g in partes],'pasto',[round(g.area) for g in orejas],'recebo suelto',[round(g.area) for g in retazos])
# ---------- Columnas ----------
W3,WG,WR=12.4,9.6,5.4 # anchos de tablero: tercer nivel, glorieta y rampas
def punto(l,s):
    p=l.interpolate(s);q=l.interpolate(min(l.length,s+1));r=l.interpolate(max(0,s-1));return p.x,p.y,math.atan2(q.y-r.y,q.x-r.x)
def sirve(x,z,a,l,w):
    c,s=math.cos(a),math.sin(a);f=lambda u,v:(x+c*u-s*v,z+s*u+c*v);b=Polygon([f(-l/2,-w/2),f(l/2,-w/2),f(l/2,w/2),f(-l/2,w/2)])
    return not b.intersects(cerca2) and not b.buffer(1).intersects(edificios)
def repartir(l,sitios,largo,ancho,puestas,corre=14):
    r=[]
    for s0 in sitios:
        mejor=None
        for d in np.arange(0,corre,.5):
            for s in (s0+d,s0-d):
                if not 0<=s<=l.length:continue
                x,z,a=punto(l,s)
                if sirve(x,z,a,largo,ancho) and all(math.hypot(x-p[0],z-p[1])>8.5 for p in puestas):mejor=(s,x,z,a);break
            if mejor:break
        if mejor:r.append(mejor);puestas.append(mejor[1:3])
    return r
puestas=[];puentes=[]
for lado in('sur','norte'):
    l=LineString(O['puentes'][lado]);p=repartir(l,np.linspace(6,l.length-6,8) if lado=='sur' else (70,135,200,262,322,372,424),2.4,6.4,puestas);puentes.append((lado,l,p));print(lado,round(l.length),'columnas en',[round(q[0]) for q in p])
an=LineString(O['anillo']+O['anillo'][:1]);pa=repartir(an,np.arange(12)*an.length/12,2.2,4.4,puestas,12);print('glorieta',round(an.length),[round(q[0]) for q in pa])
rampas=[]
for k,q in O['rampas'].items():
    l=LineString(q);c=an.distance(Point(q[0]));l=l if c<an.distance(Point(q[-1])) else LineString(q[::-1]);rampas.append((k,l))
faltan=38-sum(len(p) for _,_,p in puentes)-len(pa);pr=[]
for vuelta in(26,54,82,110):
    for k,l in rampas:
        if len(pr)>=faltan or vuelta>l.length-8:continue
        q=repartir(l,[vuelta],1.8,2.6,puestas,9)
        if q:pr.append((k,*q[0]))
print('rampas',len(pr),'de',faltan)
# ---------- Tableros: tramos construidos, en metros de cada eje ----------
def tramos(l,p,cortes):
    """cortes: (vano, hueco, corrido) deja un hueco de tantos metros en ese vano; hueco None: el vano entero falta."""
    s=[q[0] for q in p];r=[];ini=max(0,s[0]-5);carros=[]
    for v in range(len(s)-1):
        c=next((c for c in cortes if c[0]==v),None)
        if not c:continue
        m=(s[v]+s[v+1])/2+c[2];a,b=m-c[1]/2,m+c[1]/2;r.append([ini,a]);ini=b;carros+=[(a,1),(b,-1)]
    r.append([ini,min(l.length,s[-1]+5)]);return r,carros
datos=[]
for (lado,l,p),cortes in zip(puentes,([(3,7,0)],[(1,20,0),(4,26,1)])):
    t,c=tramos(l,p,cortes)
    datos.append({'eje':[redondo(q) for q in l.coords],'tramos':[redondo(q,1) for q in t],'carros':[[round(a,1),b] for a,b in c],'pilas':[round(q[0],1) for q in p]})
    hecho=sum(b-a for a,b in t)/l.length;print(lado,'construido %.0f %%'%(100*hecho),'carros',len(c))
# El séptimo carro: el voladizo que sale de la primera columna del puente norte hacia la 13.
n0=datos[1];n0['tramos'][0][0]=round(n0['pilas'][0]-21,1);n0['carros'].append([n0['tramos'][0][0],-1])
assert sum(len(d['carros']) for d in datos)==7
# La glorieta: siete vanos seguidos de doce ya vaciados y el octavo en cimbra.
assert len(pa)==11,len(pa) # el duodécimo caería sobre la losa de TransMilenio
s=[q[0] for q in pa];glorieta={'eje':[redondo(q) for q in an.coords],'tramos':[[round(s[2]-3,1),round(s[8]+4,1)]],'cimbra':[round(s[8]+4,1),round(s[9]-1.5,1)]}
print('glorieta construida %.0f %%'%(100*(s[8]-s[2]+7)/an.length))
pilas=[]
for n,(lado,l,p) in enumerate(puentes):
    for k,(q,x,z,a) in enumerate(p):pilas.append([round(x,2),round(z,2),round(a,3),n,round(q,1),1])
for k,(q,x,z,a) in enumerate(pa):pilas.append([round(x,2),round(z,2),round(a,3),2,round(q,1),.45 if k in(9,10) else 1])
for k,(_,q,x,z,a) in enumerate(pr):pilas.append([round(x,2),round(z,2),round(a,3),3,round(q,1),.35 if k>=len(pr)-2 else 1])
print(len(pilas),'columnas')
# ---------- Suelo de la obra y patio ----------
celdas={}
for i in range(-13,-8):
    for j in range(29,33):
        b=box(i*256-128,j*256-243,i*256+128,j*256+13);l=[]
        for h,tipo in [(h,'recebo') for h in partes+retazos]+[(h,'pasto') for h in orejas]:
            f=h.intersection(b)
            for q in (f.geoms if hasattr(f,'geoms') else [f]):
                if q.geom_type=='Polygon' and q.area>4:l.append([tipo]+[redondo(p) for p in Polygon(q.exterior).simplify(.05).exterior.coords[:-1]])
        if l:celdas[f'{i}_{j}']=l
ocupado=unary_union([Point(p[0],p[1]).buffer(5) for p in pilas]);dentro=cerco.buffer(-3.2);puesto=[];rnd=np.random.default_rng(1326)
radio={'contenedor':4.2,'bano':1.3,'carpa':3.6,'varilla':5,'formaleta':2.9,'dovela':3.8,'monton':3.9,'tubos':3.2,'canasta':4.4,'estiba':1.7,'retro':3.9,'grua':5.5,'luz':1.4,'planta':1.9,'escombro':3}
piezas=[]
def poner(tipo,x,z,a,k=0):
    p=Point(x,z);r=radio[tipo]
    if not dentro.contains(p.buffer(r*.8)) or p.buffer(r).intersects(ocupado) or any(math.hypot(x-u,z-v)<r+q+.5 for u,v,q in puesto):return False
    puesto.append((x,z,r));piezas.append([tipo,round(x,1),round(z,1),round(a,2),k%6]);return True
# Campamento: dos filas de contenedores contra el cerco oriental, con baños y carpa.
x0,z0,x1,z1=dentro.bounds
def cerca_de(tipo,x,z,a,k,rad=40):
    for t in range(400):
        d=rad*math.sqrt(t/400);b=t*2.4
        if poner(tipo,x+d*math.cos(b),z+d*math.sin(b),a,k):return True
for k in range(6):cerca_de('contenedor',-2716+(k%3)*7.4,7722-(k//3)*4.4,-.35,k)
for k in range(3):cerca_de('bano',-2704+k*1.6,7731,-.35,k)
cerca_de('carpa',-2722,7712,-.35,1)
for tipo,x,z,k in [('grua',-2800,7668,0),('grua',-2925,7700,1),('retro',-2776,7600,0),('retro',-2560,7532,1),('dovela',-2820,7700,0),('dovela',-2790,7650,1),('dovela',-2735,7575,2)]:cerca_de(tipo,x,z,float(rnd.uniform(-1,1)),k)
lista=['varilla','monton','formaleta','canasta','estiba','varilla','monton','tubos','estiba','escombro','formaleta','canasta','planta','luz','monton','estiba','varilla']*4
for k,tipo in enumerate(lista):
    if k>=58:break
    for _ in range(300):
        x,z=rnd.uniform(x0,x1),rnd.uniform(z0,z1)
        if poner(tipo,x,z,float(rnd.uniform(-1.6,1.6)),k):break
print(len(piezas),'piezas de patio')
# ---------- Maletines y señales de desvío, por fuera de la lona ----------
fuera=cerco.buffer(.85,join_style=2);hileras=0;limite=suelo(.55)
for g in (fuera.geoms if hasattr(fuera,'geoms') else [fuera]):
    l=LineString(g.exterior.coords);s=0
    while s<l.length-10:
        a,b=l.interpolate(s),l.interpolate(s+18);t=LineString([l.interpolate(min(l.length,s+d)) for d in(0,6,12,18)])
        frente=min((v.distance(l.interpolate(s+9))-w for v,w in vias))
        if frente<5.5 and not t.buffer(.35).intersects(limite) and not t.intersects(cerco.buffer(.3)):
            piezas.append(['hilera',*[round(float(v),1) for q in t.simplify(.25).coords for v in q]]);hileras+=1
            x,z,q=punto(l,s+9)
            if hileras%4==1:
                piezas.append(['senal',round(x,1),round(z,1),round(q+(0 if hileras%2 else math.pi),2),hileras])
            s+=44
        else:s+=6
print(hileras,'hileras de maletines')
# Un poste que cae en el borde de una calzada del juego se corre lo mínimo hasta dejar 1,1 m libres.
def orillar(q):
    if q[2]=='portal':return None
    r=.75 if q[2]=='tower' else .31;cerca=[(g,w) for g,w in todas_vias if g.distance(Point(q[0],q[1]))<30]
    for d in np.arange(0,9,.25):
        for a in np.arange(0,2*math.pi,.4):
            x,z=q[0]+d*math.cos(a),q[1]+d*math.sin(a)
            if all(g.distance(Point(x,z))-w>r+.8 for g,w in cerca):
                if d>0:print('poste corrido %.1f m en'%d,round(x),round(z))
                return [round(x,1),round(z,1),int(q[2]=='tower')]
    raise ValueError(q)
todas_vias=[]
for c in {(math.floor((q[0]+128)/256)+a,math.floor((q[1]+243)/256)+b) for l in O['lineas'] for q in l for a in(-1,0,1) for b in(-1,0,1)}:
    f=R/f'dist/ciudad/urbana/{c[0]}_{c[1]}.bin'
    if f.exists():todas_vias+=[(LineString(np.array(v[3],float)/10),v[0]/100) for v in json.loads(gzip.decompress(f.read_bytes()))[0] if len(v[3])>1]
def js(v):return json.dumps(v,separators=(',',':'))
S='// Lo escribe source/calle13/obra.py. Ejes: © colaboradores de OpenStreetMap (ODbL). No editar a mano.\n'
S+='// Corte de la obra: 15 de octubre de 2026. Los tramos son metros a lo largo de cada eje; carros, [metro, hacia dónde avanza].\n'
S+='export const puentesObra='+js(datos)+'\n'+'export const glorieta='+js(glorieta)+'\n'
S+='// [x, z, rumbo del tablero, qué carga (0 puente sur, 1 puente norte, 2 glorieta, 3 rampa), metro del eje, parte construida]\nexport const pilas='+js(pilas)+'\n'
S+='export const anchos='+js([W3,W3,WG,WR])+'\n'
S+='export const cerco='+js([[redondo(p) for p in g.exterior.coords[:-1]] for g in partes])+'\n'
S+='export const sueloObra='+js(celdas)+'\n'
S+='// Línea de 57,5 kV sobre la franja del Ferrocarril del Sur: [x, z, si es torre de celosía]\nexport const lineas='+js([[q for q in map(orillar,l) if q] for l in O['lineas']])+'\n'
S+='export const piezasObra='+js(piezas)+'\n'
(R/'dist/calle13Datos.js').write_text(S);print('dist/calle13Datos.js',len(S),'bytes; celdas',*celdas)

"""Llena los vacíos al lado de la Línea 1: lotes demolidos, frentes de obra, separadores y la franja central de la Caracas.

  uv run -q --with shapely,numpy python source/metro/lotes.py     idempotente
Después: node source/predios/cerramientos.mjs y node source/al_dia.mjs.

lotes.json dice qué hay en cada vacío (por un punto adentro). El contorno se calcula aquí con las celdas de hoy, de modo
que se acomoda solo si otra rama mueve una calle o un predio. Escribe:
  dist/ciudad/**/<celda>.bin                      el piso (tierra, recebo, asfalto viejo o pasto), marcado 'metro'
  source/predios/cerramientos/metro-obras.json    polisombra y lámina de los lotes
  dist/metroObrasDatos.js                         maquinaria, materiales, campamentos y maletines
"""
import gzip,json,math,random,re,shutil,subprocess,sys
from pathlib import Path
import shapely,shapely.geometry as sh
from shapely.ops import unary_union
from shapely.prepared import prep
AQUI=Path(__file__).resolve().parent;RAIZ=AQUI.parents[1];D=RAIZ/'dist'
def js(archivo,nombre):
    t=(D/archivo).read_text();i=t.index('[',t.index('export const '+nombre))
    return json.JSONDecoder().raw_decode(re.sub(r',\s*\]',']',t[i:]))[0]
eje=sh.LineString(js('metroDatos.js','ejeSurMetro')+js('metroDatos.js','ejeMetro'))
plan=json.loads((AQUI/'lotes.json').read_text())
MARCA='metro'
leer=lambda f:json.loads(gzip.decompress(f.read_bytes()))
def ruta(i,j):
    for s in('','norte/','urbana/'):
        f=D/f'ciudad/{s}{i}_{j}.bin'
        if f.exists():return f
celda=lambda x,z:(math.floor((x+128)/256),math.floor((z+243)/256))
caja=lambda i,j:sh.box(i*256-128,j*256-243,i*256+128,j*256+13)
partes=lambda g,t='Polygon':[g] if g.geom_type==t else [q for h in getattr(g,'geoms',()) for q in partes(h,t)]
m=lambda p:[(x/10,z/10) for x,z in p]
LADO=52
cerca=eje.buffer(LADO+60);cel=sorted({celda(x+a,z+b) for x,z in eje.segmentize(60).coords for a in(-125,0,125) for b in(-125,0,125)})
datos={};vias=[];predios=[];zonas=[];sendas=[];copas=[];bandas=[]
for k in cel:
    f=ruta(*k)
    if not f:continue
    d=datos[k]=leer(f)
    for w,_,nombre,p,*_r in d[0]:
        if len(p)>1:vias.append((sh.LineString(m(p)),w/100))
    for b in d[1]:
        if len(b[3])>2:predios.append((b[0],sh.Polygon(m(b[3])).buffer(0)))
    # Donde el sardinel no sigue una calzada de las celdas, el andén se mide desde él (como en cerramientos.mjs).
    for p in d[4]:
        for (x,z),(X,Z) in zip(m(p),m(p)[1:]):
            l=math.hypot(X-x,Z-z);u,v=(X-x)/(l or 1)*2.65,(Z-z)/(l or 1)*2.65
            if l>.05:bandas.append(sh.Polygon([(x,z),(X,Z),(X-v,Z+u),(x-v,z+u)]).buffer(.05,join_style='mitre'))
    copas+=[sh.Point(a[0]/10,a[1]/10).buffer(.7,quad_segs=2) for a in d[3]]
    for z in d[2]:
        if z[0]<=5 and len(z[1])>2 and MARCA not in z[3:]:zonas.append(sh.Polygon(m(z[1])).buffer(0))
        elif z[0] in(7,8) and len(z[1])>1:sendas.append(sh.LineString(m(z[1])).buffer(2.1 if z[0]==7 else 2.8))

fuera=set(js('metroDatos.js','prediosPlanoMetro'))|{1351651672,1784807027,1560059946}
cor=prep(cerca);en=lambda L:[g for g in L if cor.intersects(g)]
calle=unary_union(en([l.buffer(w,quad_segs=3) for l,w in vias]))
anden=unary_union(en([l.buffer(w+3.1,quad_segs=3) for l,w in vias]+bandas))
casas=unary_union(en([g for i,g in predios if i not in fuera]))
verde=unary_union(en(zonas))
tm=[sh.LineString(r['puntos']).buffer(3.17+.55) for r in js('redTM.js','rutas')]
tm+=[sh.LineString(c[0]).buffer((3.17 if c[1]==2 else 1.69)+.55) for f,n in(('operacionTM.js','calzadasDistritales'),('recorridosTM.js','calzadasFaltantes'),('estructurasTM.js','calzadasRas')) for c in js(f,n) if len(c[0])>1]
tm+=[sh.LineString([q[:2] for q in t[7]]).buffer(t[3]+1) for t in js('estructurasTM.js','tablerosTM')]
for p in js('estructurasTM.js','pasosTM'):
    for g in p[1]:tm.append(sh.LineString([q[:2] for q in g[-1]]).buffer(g[0]+1.4))
tm=unary_union(en(tm))
plantas=js('plantaTM.js','plantasTM')
estacion=unary_union(en([sh.Polygon(p[1]).buffer(1.4) for e in plantas for p in e['piezas'] if len(p[1])>2]+[sh.Point(e[0],e[1]).buffer(15) for q in plantas for e in q['entradas']]))
# Pasos a desnivel de la 26 y la 72, y cebras de los cruces: por ahí se camina y se maneja.
hundidos=unary_union(en([sh.LineString([q[:2] for q in g[-1]]).buffer(g[0]+2.2) for p in js('desnivelesDatos.js','pasosInferiores') for g in p[1] if isinstance(g[-1],list) and len(g[-1])>1 and isinstance(g[-1][0],list)]))
nod=shutil.which('node') if subprocess.run(['node','-v'],capture_output=True).returncode==0 else str(next(iter(sorted(Path.home().glob('.nvm/versions/node/v24*/bin/node'),reverse=True))))
previo=json.loads(subprocess.run([nod,str(AQUI/'obstaculos.mjs')],capture_output=True,check=True,text=True).stdout)
metro=[sh.Polygon(p) for p in previo['metro']]
otras=en([sh.Polygon(p).buffer(.6) for p in previo['obras']]+[sh.LineString(l).buffer(w) for l,w in previo['lineas']])
lotesMetro=unary_union([p.buffer(.4) for p in metro if p.area>30])
estorbo=unary_union([p.buffer(.7) for p in metro]+en(copas))
andenJusto=anden.buffer(-.06,quad_segs=1);estorboP=prep(estorbo);paredes=casas.buffer(1.3,quad_segs=2).union(lotesMetro.buffer(.9))
corredor=eje.buffer(LADO)
def rumbo(s):
    a=eje.interpolate(max(0,s-2));b=eje.interpolate(min(eje.length,s+2));return math.atan2(b.y-a.y,b.x-a.x)
def cruces():
    r=[]
    for l,w in vias:
        q=l.intersection(eje.buffer(14))
        for g in partes(q,'LineString'):
            if g.length<8:continue
            a,b=g.coords[0],g.coords[-1];t=math.atan2(b[1]-a[1],b[0]-a[0]);u=rumbo(eje.project(g.centroid))
            if abs(math.cos(t-u))<.8:r.append(g.buffer(w+5.5,cap_style='flat'))
    return unary_union(r)
cruce=cruces()
ocupado=unary_union([casas,tm,estacion,lotesMetro,hundidos,*en(sendas),*otras])
base=corredor.difference(ocupado)
# Lote: detrás del andén. Separador y franja: hasta el bordillo, sin pisar los cruces.
abrir=lambda g,r:g.buffer(-r).buffer(r)
libreLote=abrir(base.difference(unary_union([anden,verde])),2.4)
libreFranja=abrir(base.difference(unary_union([calle.buffer(.55),verde,cruce])),.9)
libreAncha=abrir(base.difference(unary_union([anden,verde,cruce])),2)
ancha={}
def lote(lado):
    """Los lotes de más de una cuadra siguen más allá de la franja común."""
    if lado not in ancha:ancha[lado]=abrir(eje.buffer(lado).difference(unary_union([ocupado,anden,verde])),2.4)
    return ancha[lado]
usados=set();zonasDe={}
def elegir(zona,p):
    gs=zonasDe.setdefault(id(zona),partes(zona));q=sh.Point(p);g=min(gs,key=lambda g:g.distance(q))
    if g.distance(q)>=9 or id(g) in usados:return None
    usados.add(id(g));return g
def sin_huecos(p):
    huecos=[h for h in map(sh.Polygon,p.interiors) if h.area>=6]
    if not huecos:yield sh.Polygon(p.exterior);return
    c=max(huecos,key=lambda h:h.area).centroid;a,b,d,e=p.bounds
    for lado in ([sh.box(a,b,c.x,e),sh.box(c.x,b,d,e)] if d-a>e-b else [sh.box(a,b,d,c.y),sh.box(a,c.y,d,e)]):
        for q in partes(p.intersection(lado)):yield from sin_huecos(q)
pisos=[];tramos=[];piezas=[];resumen=[];puesto=[]
r1=lambda v:round(v,1)
# Huella en planta de cada pieza [largo, ancho].
TALLA={'contenedor':(6.1,2.5),'bano':(1.2,1.2),'carpa':(5,4),'varilla':(9,1.3),'formaleta':(4.2,2.1),'dovela':(5.4,3.1),'monton':(6.5,5.6),'tubos':(5,3),
 'canasta':(7.5,1.7),'estiba':(2.6,1.3),'retro':(8.6,3.1),'grua':(6.4,4.2),'luz':(1.7,1.4),'planta':(2.6,1.2),'escombro':(4.6,3.8),'senal':(.9,.9)}
def cuadro(x,z,a,l,w):
    u,v=math.cos(a),math.sin(a);return sh.Polygon([(x+u*i-v*j,z+v*i+u*j) for i,j in((-l/2,-w/2),(l/2,-w/2),(l/2,w/2),(-l/2,w/2))])
def poner(tipo,x,z,a,dentro,azar,aire=.8):
    l,w=TALLA[tipo];q=cuadro(x,z,a,l,w)
    if not dentro.contains(q) or estorboP.intersects(q) or any(q.distance(o)<aire for o in puesto if abs(o.centroid.x-x)+abs(o.centroid.y-z)<30):return False
    puesto.append(q);piezas.append([tipo,r1(x),r1(z),round(a,2),azar.randrange(6)]);return True
def linderos(g,azar,tipo,alto):
    """Cerramiento por donde el lote da a la calle; contra una casa ya está el muro."""
    borde=sh.LineString(g.exterior.coords).simplify(.35).difference(paredes)
    if borde.geom_type=='MultiLineString':borde=shapely.line_merge(borde)
    c=g.representative_point();n=0
    for l in partes(borde,'LineString'):
        if l.length<4:continue
        t={'tipo':tipo,'puntos':[[r1(x),r1(z)] for x,z in l.coords],'alto':alto,'dentro':[r1(c.x),r1(c.y)]}
        if tipo=='polisombra':t['color']=azar.choice(['#2f6a48','#35806a','#3f8f86','#2f6a48'])
        else:
            t['color']=azar.choice(['#b9bdbd','#aeb4b5','#c9ccca'])
            if tipo=='muro-concreto':t['color']=azar.choice(['#3b3d40','#a9a59b','#77756f']);t['grafiti']=True
        if tipo=='polisombra' and azar.random()<.3:t['maleza']=True
        tramos.append(t);n+=l.length
    return n
def llenar(g,azar,carta,cuantas,a0=None):
    dentro=g.buffer(-1.1);xs=g.bounds;n=0
    if dentro.is_empty:return 0
    dentro=prep(dentro)
    for t in carta[:cuantas]:
        for _ in range(26):
            x=azar.uniform(xs[0],xs[2]);z=azar.uniform(xs[1],xs[3])
            if not dentro.contains(sh.Point(x,z)):continue
            a=(a0 if a0 is not None else rumbo(eje.project(sh.Point(x,z))))+azar.choice([0,0,math.pi/2,math.pi])+azar.uniform(-.09,.09)
            if poner(t,x,z,a,dentro,azar):n+=1;break
    return n
OBRA=['contenedor','monton','varilla','retro','bano','formaleta','tubos','contenedor','escombro','canasta','estiba','grua','carpa','dovela','monton','luz','bano','planta','varilla','formaleta','contenedor','estiba','dovela','canasta','monton','tubos']
for o in plan['lotes']:
    azar=random.Random(7919*o['id']+31);tipo=o['tipo'];franja=tipo in('franja','separador')
    g=elegir(lote(o['lado']) if 'lado' in o else libreLote if not franja else libreAncha if o.get('anden') else libreFranja,o['punto'])
    if g is None:resumen.append((o['id'],tipo,'sin espacio aparte',0,0,0));continue
    if not franja:
        g=g.simplify(.3).buffer(0);puestas=0;lon=0
        # Una mancha grande trae varios lotes unidos por un andén: se llena entera.
        if tipo=='prado':pisos.append((1,'cobertura',g))
        elif tipo=='baldio':
            pisos.append((5,'tierra',g));lon=linderos(g,azar,*(('muro-concreto',2.4) if o['id']%3 else ('lamina-obra',2.3)))
            puestas=llenar(g,azar,azar.sample(['escombro','monton','escombro','estiba','escombro','tubos'],6),max(1,min(6,int(g.area/260))))
        else:
            pisos.append((5,'recebo' if azar.random()<.6 else 'tierra',g))
            lon=linderos(g,azar,'polisombra' if o['id']%4 else 'lamina-obra',2.1 if o['id']%4 else 2.4)
            k=azar.randrange(6);carta=(OBRA[k:]+OBRA[:k])*3
            puestas=llenar(g,azar,carta,max(2,min(64,int(g.area/115))))
        resumen.append((o['id'],tipo,round(g.area),round(lon),puestas,o.get('nota','')));continue
    # Franja: se parte cada 45 a 75 m y cada pedazo es distinto del anterior.
    ss=[eje.project(sh.Point(c)) for c in g.exterior.coords];s=min(ss);fin=max(ss);area=0;puestas=0;lon=0;antes=None
    while s<fin-4:
        d=min(fin,s+azar.uniform(45,75));d=fin if fin-d<18 else d
        a,b=eje.interpolate(s),eje.interpolate(d);t0,t1=rumbo(s),rumbo(d)
        corte=sh.Polygon([(a.x-math.sin(t0)*h,a.y+math.cos(t0)*h) for h in(-40,40)]+[(b.x-math.sin(t1)*h,b.y+math.cos(t1)*h) for h in(40,-40)])
        opciones=['acopio','cerrado','despejado'] if tipo=='franja' else ['tierra','pasto','acopio','pasto','tierra']
        aire=azar.choice([x for x in opciones if x!=antes]);antes=aire
        for q in partes(g.intersection(corte.buffer(0))):
            if q.area<14:continue
            q=q.simplify(.25).buffer(0);area+=q.area;t=rumbo(eje.project(q.centroid))
            pisos.append((1,'cobertura',q) if aire=='pasto' else (5,{'acopio':'recebo','cerrado':'tierra','despejado':'asfalto','tierra':'tierra'}[aire],q))
            # Los dos bordes largos, medio metro adentro.
            orilla=sh.LineString(q.buffer(-.45).exterior.coords) if not q.buffer(-.45).is_empty and q.buffer(-.45).geom_type=='Polygon' else None
            ancho=q.area/max(1,d-s)
            if orilla is not None and aire in('acopio','cerrado') and ancho>3:
                lados=orilla.simplify(.3).difference(estorbo).difference(unary_union([corte.exterior.buffer(1.2).difference(corte.buffer(-1.2)).intersection(unary_union([sh.LineString(corte.exterior.coords[1:3]),sh.LineString([corte.exterior.coords[3],corte.exterior.coords[0]])]).buffer(1.6))]))
                largos=sh.MultiLineString([sh.LineString([x,y]) for l in partes(lados,'LineString') for x,y in zip(l.coords,l.coords[1:]) if abs(math.cos(math.atan2(y[1]-x[1],y[0]-x[0])-t))>.75 and math.dist(x,y)>2.4])
                for l in partes(shapely.line_merge(largos),'LineString') if not largos.is_empty else []:
                    # La punta que entra al andén de una esquina se recorta; un separador entero entre sardineles, no.
                    fuera=l.difference(andenJusto)
                    if 0<l.length-fuera.length<3:l=max(partes(fuera,'LineString'),key=lambda h:h.length)
                    if l.length<4:continue
                    if aire=='cerrado' and tipo=='franja':
                        c=q.representative_point();tramos.append({'tipo':'polisombra','puntos':[[r1(x),r1(z)] for x,z in l.coords],'alto':azar.choice([1.6,2.0,2.1]),'color':azar.choice(['#2f6a48','#3f8f86','#35806a']),'dentro':[r1(c.x),r1(c.y)]});lon+=l.length
                    else:piezas.append(['hilera',*[r1(v) for p in l.simplify(.4).coords for v in p]]);lon+=l.length
            if aire in('acopio','cerrado','despejado'):
                carta=azar.sample(['varilla','formaleta','canasta','estiba','tubos','bano','luz','planta','escombro','monton','contenedor','retro'],12) if aire!='despejado' else ['senal','luz']
                puestas+=llenar(q,azar,carta,2 if aire=='despejado' else max(2,min(9,int(q.area/62))),t)
        s=d
    resumen.append((o['id'],tipo,round(area),round(lon),puestas,o.get('nota','')))
# --- piso en las celdas
nuevas={}
for t,apellido,g in pisos:
    for p in partes(g):
        for h in sin_huecos(p):
            a,b,c,d=h.bounds
            for i in range(celda(a,b)[0],celda(c,d)[0]+1):
                for j in range(celda(a,b)[1],celda(c,d)[1]+1):
                    for q in partes(h.intersection(caja(i,j))):
                        if q.area<6:continue
                        r=[]
                        for x,z in shapely.geometry.polygon.orient(q).exterior.coords[:-1]:
                            w=[round(x*10),round(z*10)]
                            if not r or r[-1]!=w:r.append(w)
                        if len(r)>2:nuevas.setdefault((i,j),[]).append([t,r,apellido,MARCA])
cambios=0
for k,d in datos.items():
    antes=json.dumps(d[2]);d[2]=[z for z in d[2] if MARCA not in z[3:]]+nuevas.get(k,[])
    if json.dumps(d[2])!=antes:ruta(*k).write_bytes(gzip.compress(json.dumps(d,ensure_ascii=False,separators=(',',':')).encode(),compresslevel=9,mtime=0));cambios+=1
(RAIZ/'source/predios/cerramientos/metro-obras.json').write_text('{\n "predio":"metro-obras",\n "fuente":"Generado por source/metro/lotes.py. No editar a mano.",\n "tramos":[\n  '+',\n  '.join(json.dumps(t,ensure_ascii=False,separators=(',',':')) for t in tramos)+'\n ]\n}\n')
(D/'metroObrasDatos.js').write_text('// Generado por source/metro/lotes.py. [pieza, x, z, rumbo, variante], o [\'hilera\', x, z, x, z, ...] de maletines.\nexport const piezasMetro=[\n'+',\n'.join(json.dumps(p,separators=(',',':')) for p in piezas)+'\n]\n')
if '-v' in sys.argv:
    for t,z in(('lote',libreLote),('franja',libreFranja)):
        for g in partes(z):
            if g.area>70 and id(g) not in usados:c=g.representative_point();print('libre',t,round(eje.project(c)),[round(c.x,1),round(c.y,1)],round(g.area))
for r in resumen:print(*r)
print(len(resumen),'vacíos;',round(sum(g.area for *_,g in pisos)),'m² de piso;',len(tramos),'cerramientos;',len(piezas),'piezas;',cambios,'celdas cambiadas')

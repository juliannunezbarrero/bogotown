"""Cerramientos de la zona D: escribe source/predios/cerramientos/salitreD-*.json.
  uv run -q --with shapely python -I source/salitre/cerramientos_d.py && node source/predios/cerramientos.mjs
El lindero es el de OSM, ensanchado donde la huella de Catastro se sale (las dos fuentes difieren hasta 5 m).
La reja se corre a la línea de adentro del andén, se abre en cada vía interna con su portón y se corta
donde el edificio da directo a la calle. El tipo y el color salen de fotos de calle (columna «vista»)."""
import gzip,json,math,os
from shapely.geometry import Polygon,LineString,Point,MultiPoint
from shapely.ops import unary_union,linemerge
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'))+'/'
LOTES=json.load(open(R+'source/salitre/datos/lotes_osm.json'))['lotes'];TERM=json.load(open(R+'source/salitre/datos/terminal_osm.json'))
edif={};vias=[];anden=[];paso=[]
for i in range(-23,-14):
    for j in range(18,26):
        f=R+f'dist/ciudad/urbana/{i}_{j}.bin'
        if not os.path.exists(f):continue
        d=json.loads(gzip.open(f).read());m=lambda p:[(x/10,z/10) for x,z in p]
        for e in d[1]:edif[e[0]]=Polygon(m(e[3])).buffer(0)
        for v in d[0]:
            if len(v[3])>1:vias.append((v[0]/100,LineString(m(v[3]))))
        for t in d[4]:
            p=m(t)
            for a,b in zip(p,p[1:]):
                l=math.dist(a,b)
                if l<.05:continue
                n=(-(b[1]-a[1])/l*2.75,(b[0]-a[0])/l*2.75);anden.append(Polygon([a,b,(b[0]+n[0],b[1]+n[1]),(a[0]+n[0],a[1]+n[1])]))
        for t,g,*_ in d[2]:
            if t in(7,8) and len(g)>1:paso.append(LineString(m(g)).buffer(1.4 if t==7 else 2.6))
calles=unary_union([l.buffer(w+.1) for w,l in vias]);publico=unary_union(anden+paso)
NEGRO='#17191b';LAD='#a85f45'
def reja(alto=2.2,**k):return {'tipo':'reja-zocalo','alto':alto,'color':NEGRO,'zocalo':LAD,'altoZocalo':.45,**k}
def partes(g):return [q for q in getattr(g,'geoms',[g]) if not q.is_empty]
def predio(archivo,lote,vista,tramo,puertas=(),abierto=(),extra=()):
    """puertas: [x, z, ancho, tipo], donde OSM trae la vía o la reja de entrada, o donde se ven. abierto: [x, z, radio] sin reja."""
    L=Polygon(LOTES[lote]).buffer(0);C=L.centroid
    casas=unary_union([e for e in edif.values() if e.intersection(L).area>.5*e.area]+[edif[i] for i in extra])
    seto=tramo.get('seto',{}).get('fondo',0)
    # Cerco: lindero con las casas adentro, sin pisar andén ni calzada de los costados.
    q=unary_union([L.buffer(-.4,join_style=2),casas.buffer(1.1+(seto+.4 if seto else 0),join_style=2)]).buffer(3,join_style=2).buffer(-3,join_style=2)
    internas=[(w,l) for w,l in vias if l.intersection(q.buffer(-4)).length>6]
    ajenas=unary_union([l.buffer(w+.15) for w,l in vias if not any(l is x[1] for x in internas)]+[a for a in anden if not q.buffer(-7).intersects(a)]+[p for p in paso if not q.buffer(-7).intersects(p)])
    q=q.difference(ajenas).buffer(-.25,join_style=2).buffer(.25,join_style=2)
    q=max(partes(q),key=lambda p:p.area);anillo=LineString(q.simplify(.35).exterior.coords)
    corte=[casas.buffer(.35)]+[Point(x,z).buffer(r) for x,z,r in abierto]
    porterias=[]
    for x,z,ancho,tipo in puertas:
        c=anillo.interpolate(anillo.project(Point(x,z)));porterias.append({'x':round(c.x,1),'z':round(c.y,1),'ancho':ancho,'tipo':tipo})
    corte+= [a.intersection(q.buffer(1)) for a in anden+paso if a.intersects(anillo)]
    corte+= [l.buffer(w+.2) for w,l in vias if l.intersects(anillo)]
    g=anillo.difference(unary_union(corte));g=linemerge(g) if g.geom_type=='MultiLineString' else g
    tramos=[{**tramo,'puntos':[[round(x,2),round(z,2)] for x,z in p.coords]} for p in partes(g) if p.length>2.5]
    escribir(archivo,lote,'Lindero de OSM y huellas de Catastro. '+vista,[round(C.x,1),round(C.y,1)],tramos,[o for o in porterias if any(LineString(t['puntos']).distance(Point(o['x'],o['z']))<2 for t in tramos)])
    m=sum(p.length for p in partes(g));print(f'{archivo:12} {len(tramos)} tramos {m:.0f} m de {anillo.length:.0f}, porterías {[(o["x"],o["z"]) for o in porterias]}')
def escribir(archivo,nombre,fuente,dentro,tramos,porterias=()):
    json.dump({'predio':nombre,'fuente':fuente,'dentro':dentro,'tramos':tramos,'porterias':list(porterias)},open(R+f'source/predios/cerramientos/salitreD-{archivo}.json','w'),ensure_ascii=False,separators=(',',':'))
GRIS='#a39f95'
predio('bahia','Puerto Bahía','Vista: reja ocre baja, prado afuera y talanquera en la Calle 23',reja(2,color='#8a6a34',zocalo='#c4963f',altoZocalo=.35),[(-4054,5583,8,'talanquera')])
predio('adarves','Adarves Del Salitre','Vista: reja negra con postes de concreto y prado',reja(2.1,altoZocalo=.3,columnas={'cada':5,'color':GRIS,'ancho':.3}),[(-4065.5,5629.5,6,'porton')])
predio('aticos','Áticos del salitre','Vista: reja negra sobre muro bajo con seto; portería propia en la Carrera 68A',reja(2.1,seto={'alto':1,'fondo':.7}),abierto=[(-4158,5548,9.5)])
predio('guacari','Guacarí','Vista: reja negra corta sobre muro bajo de ladrillo con jardín',reja(1.9,altoZocalo=.55),[(-4131,5434,4,'porton')])
predio('santamaria','Santa María del Salitre','Vista: machones y muro bajo de ladrillo con reja corta y seto; plazoleta abierta en la 68B',reja(1.7,altoZocalo=.55,seto={'alto':1.6,'fondo':.7},columnas={'cada':3.4,'color':LAD,'ancho':.5,'material':'brick'}),abierto=[(-4338,5398,14.5)])
predio('avatar','Avatar','Vista: frente abierto con materas en la 68B. Los otros lados no se ven: reja negra supuesta',reja(2.1),abierto=[(-4362,5398,28)])
predio('central','Salitre Central','Vista: reja negra de barrotes sobre zócalo de concreto y prado',reja(2.4,zocalo='#a09d93',altoZocalo=.4),[(-4262,5512,5,'porton')])
predio('alcala','Parque Alcalá','Vista: seto continuo entre postes de concreto gris',reja(2,color='#4a4f50',zocalo='#8d8f8e',altoZocalo=.4,seto={'alto':1.95,'fondo':.8},columnas={'cada':3.2,'color':'#8d8f8e','ancho':.4}),[(-4381,5480,4.5,'porton')])
predio('casas1','Las Casas De Calidad Salitre 1','Vista: reja negra entre postes de concreto sobre muro bajo de ladrillo',reja(2.1,altoZocalo=.4,columnas={'cada':3,'color':GRIS,'ancho':.28}),[(-4178.7,5644.5,5,'porton')])
predio('casas2','Las Casas De Calidad Salitre 2','Vista: seto alto entre postes de concreto; portón bajo dos frontones',reja(2,altoZocalo=.4,seto={'alto':1.9,'fondo':.8},columnas={'cada':3,'color':GRIS,'ancho':.28}),[(-4385.8,5601.5,5,'porton')])
predio('club','Salitre Club Residencial','Vista: escalinata y materas en la 68B; reja negra a los lados',reja(2.2),[(-4417.5,5635,5,'talanquera')],[(-4413.8,5621,15)])
predio('altagracia','Altagracia','Vista: reja negra sobre muro bajo de ladrillo; locales abiertos en la Calle 23B',reja(2),abierto=[(-4545,5407,24),(-4497.6,5503.6,8)])
predio('alameira','Alameira','Vista: frente comercial con gradas en la 68D; reja negra y pérgola en la 68C',reja(2.1),abierto=[(-4610,5560,57),(-4515.6,5575,7.5)])
predio('monica','Santa Mónica Club House','Vista: reja negra alta sobre zócalo claro, con jardín',reja(2.6,zocalo='#d2d1c8',altoZocalo=.3),[(-4552.5,5647,5,'porton')],[(-4544.4,5648.8,3.4)])
predio('labrador','Labrador V','Vista: reja negra sobre muro bajo de ladrillo con dados de concreto',reja(2.2,altoZocalo=.55,columnas={'cada':6,'color':'#a09d93','ancho':.35}),[(-4519.6,5391.4,5.5,'porton')])
LLERAS={'A':[(-5309.8,5014.7,5)],'B':[(-5328.3,5203,4.5),(-5314.5,5144.8,4.5),(-5372,5037,5),(-5428.3,5271.6,4.5)],'C':[(-5471.2,5298,4.5),(-5380.4,5427.1,4.5),(-5410.4,5313,3)],'D':[(-5290.3,5330.3,6),(-5301.5,5328,4)],'E':[(-5222.9,5068.4,5),(-5284.1,5313.3,5)]}
for x in 'ABCDE':predio('lleras'+x,f'Carlos Lleras Restrepo ({x})','Vista: reja negra sobre muro bajo de ladrillo con dados de concreto'+('' if x!='E' else '. Este bloque no se vio de cerca: igual a sus vecinos'),
 reja(2,altoZocalo=.5,columnas={'cada':6,'color':'#a09d93','ancho':.35}),[(*p,'porton') for p in LLERAS[x]],extra=[2210260480] if x=='D' else ())
# Terminal: malla galvanizada en el lote (OSM lo marca cercado; se ve en la Diagonal 23) y rejas de la marquesina.
lote=LineString(TERM['lote']);casa=edif[2210764288]
frente=unary_union([Polygon(TERM['plaza']).buffer(9),casa.buffer(5)])
# Lejos de las dos calzadas del peaje, más anchas que las vías de OSM (terminal.py).
peaje=unary_union([LineString([(-4815,5727.4),(-4762,5745.3),(-4737,5753.6)]),LineString([(-4803.5,5719.5),(-4790,5728),(-4760,5738),(-4737,5745.7)])]).buffer(3.9)
g=lote.difference(unary_union([frente,peaje,calles.buffer(.4),publico,*[e.buffer(.5) for e in edif.values()]]));g=linemerge(g) if g.geom_type=='MultiLineString' else g
tramos=[{'tipo':'malla-eslabonada','alto':2.4,'puntos':[[round(x,2),round(z,2)] for x,z in p.simplify(.2).coords]} for p in partes(g) if p.length>4]
A,B=(-5012.78,5356.97),(-4944.2,5462.22);l=math.dist(A,B);u=((B[0]-A[0])/l,(B[1]-A[1])/l)
S=[-10,-1,8,17,26.5,37.2,46.8,55.6,64.6,73.6,82.6,91.6,100.6,109.6,118.6]
for a,b in zip(S,S[1:]):
    c=(a+b)/2;P=lambda s:[round(A[0]+u[0]*s-u[1]*.7,2),round(A[1]+u[1]*s+u[0]*.7,2)]
    tramos.append({'tipo':'reja-zocalo','alto':2.1,'color':NEGRO,'zocalo':NEGRO,'altoZocalo':0,'puntos':[P(c-1.9),P(c+1.9)]})
escribir('terminal','Terminal de Transporte de Bogotá','Lote OSM 1324736700; fotos de calle, julio de 2024',[-5040,5430],tramos)
print('terminal',len(tramos))

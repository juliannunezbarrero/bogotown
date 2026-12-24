"""Cuerpos y linderos de los 76 predios de Salitre occidental que faltaba ver en foto.

  uv run -q --with shapely python -I source/salitre/cuerposB.py [--bajar]

La capa urbana juntó en una sola huella todas las construcciones de cada pedazo de lote, con los pisos de la más alta:
porterías, salones y parqueaderos quedaban de 10 a 15 pisos. Aquí cada predio se vuelve a partir por la capa de
Construcción de Catastro (datosabiertos.bogota.gov.co, CC BY 4.0), recortada a la huella que ya estaba libre de calzadas.
Con --bajar consulta Catastro y OpenStreetMap local y rehace construccionB.json; sin él usa el que está guardado.
Escribe cuerposB.json, que leen zonaB.mjs (linderos y datos del juego). Idempotente.
"""
import json,gzip,os,sys,urllib.request,urllib.parse
from shapely.geometry import Polygon,MultiPolygon,box
from shapely.ops import unary_union
AQUI=os.path.dirname(os.path.abspath(__file__));RAIZ=AQUI+'/../../'
CATASTRO='https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/catastro/'
# conjunto: (lindero de OSM, o código de lote de Catastro, o None si no lleva reja), nombre y predios
CONJUNTOS={
 'oporto':(628377062,'Gran Reserva de Oporto',[2209736192,2209736193,2209736194,2210240000,2210240001,2210240002]),
 'vissani':(None,'Vissani',[2210240010,2210240011,2210240012,2210240013,2210244107]),
 'mallorca':(430667325,'Gran Reserva de Mallorca',[2210240007,2210240008,2210240009,2210244105,2210244106]),
 'valdivia':(896047420,'Gran Reserva de Valdivia',[2210244103,2210244104]),
 'rioja':(541911639,'Gran Reserva de Rioja',[2209740293,2209740294,2209740295,2209740296]),
 'navarra':(541911640,'Gran Reserva de Navarra',[2209740289,2209740290,2209740291,2209740292]),
 'mendoza':(718035070,'Gran Reserva de Mendoza',[2210244096,2210244097,2210244098,2210244099,2210244100,2210244101]),
 'piemonte':(541118937,'Gran Reserva de Piemonte',[2210248199,2210248200]),
 'chablis':(45735180,'Gran Reserva de Chablis',[2209744386,2210248198]),
 'carrera-70b':('006303055020','Conjunto de la Carrera 70B',[2210244102,2210248201,2210248202]),
 'ibiza':(645848156,'Ibiza III y IV',[2210747907,2210747908]),
 'portal':(645848157,'Portal del Salitre',[2210747906]),
 'avenida-parque':(674149301,'Avenida Parque',[2211255810]),
 'verde-69b':(827238604,'Conjunto verde de la Carrera 69B',[2210752005,2211259912,2211259913,2211259914,2211259915,2211259916,2211259917]),
 'salvatierra-2':(645848160,'Salvatierra II',[2211259923]),
 'calle-25b':(674149307,'Conjunto de la Calle 25B con 69',[2211259926,2211259927,2211751424,2211751425]),
 'arrayanes-verde':(529131222,'Arrayanes de Sauzalito, costado verde',[2210756097,2210756098,2211264000,2211264001,2211268096]),
 'etb':(24061698,'ETB',[2209740288]),
 'ghl':(None,'Hotel Capital',[2211259928]),
 'locales':(None,'Locales de la Carrera 69 frente a Maloka',[2211264014,2211264015,2211264016]),
 'lote-69d':(674149298,'Lote de la Carrera 69D con Calle 25B',[2210747904,2210747905,2211255809]),
 'suelto':(None,'Sin conjunto',[2210252291,2210756096,2211751427,2211759620,2211759621,2211759622]),
}
# Lo que la foto corrige del catastro: pisos por predio, para todos sus cuerpos.
FOTO={
 2209736193:14,                                   # 12 en catastro; en la foto es gemela de las otras tres
 2210240009:5,                                    # 2 en catastro; en la foto, cinco franjas de ladrillo, unos 15 m
 2210747907:6,2210747908:6,                       # 5 y 6 en catastro; la hilera de la Calle 25B tiene seis
 2211264014:3,2211264015:4,2211264016:3           # 2 en catastro; local y dos o tres pisos de vivienda
}
def geo(x,z):
 a=.889*x-.4579*z;b=-.4579*x-.889*z;return a/110954-74.0526848,b/110585+4.6771797
def juego(lon,lat):
 a=(lon+74.0526848)*110954;b=(lat-4.6771797)*110585;return round(.889*a-.4579*b,2),round(-.4579*a-.889*b,2)
def capa(nombre,campos,**mas):
 u=CATASTRO+nombre+'/MapServer/0/query?'+urllib.parse.urlencode({'where':'1=1','outSR':4326,'outFields':campos,'f':'geojson',**mas})
 return json.load(urllib.request.urlopen(u,timeout=60))['features']
def anillo(f):
 g=f['geometry'];p=g['coordinates'] if g['type']=='Polygon' else g['coordinates'][0]
 return [juego(*c[:2]) for c in p[0]]
def predios():
 r={}
 for i in range(-22,-15):
  for j in range(16,22):
   with gzip.open(f'{RAIZ}dist/ciudad/urbana/{i}_{j}.bin') as f:
    for e in json.load(f)[1]:r[e[0]]=[e[1],[(a/10,b/10) for a,b in e[3]]]
 return r
def bajar():
 osm=json.load(open(os.path.expanduser('~/bogotown-t-datos/osm-salitreB.json')));vias={w[0]:w for w in osm['vias']}
 q=[geo(x,z) for x in (-5380,-4230) for z in (4180,5280)];X=[a for a,_ in q];Y=[b for _,b in q]
 todas=[];n=0
 while True:
  d=capa('construccion','CONNPISOS,LOTECODIGO',geometry=f'{min(X)},{min(Y)},{max(X)},{max(Y)}',geometryType='esriGeometryEnvelope',inSR=4326,resultOffset=n,resultRecordCount=1000)
  todas+=[[f['properties']['LOTECODIGO'],f['properties']['CONNPISOS'],anillo(f)] for f in d];n+=len(d)
  if len(d)<1000:break
 nuestros=[Polygon(P[k][1]).buffer(0) for _,_,l in CONJUNTOS.values() for k in l]
 suyos={c[0] for c in todas for p in nuestros if p.intersects(Polygon(c[2]).buffer(0)) and p.intersection(Polygon(c[2]).buffer(0)).area>20}
 linderos={}
 for k,(o,nombre,_) in CONJUNTOS.items():
  if isinstance(o,int):linderos[k]=vias[o][2]
  elif o:linderos[k]=anillo(capa('lote','LOTCODIGO',where=f"LOTCODIGO='{o}'")[0])
 json.dump(dict(fuente='Construcción y Lote, Catastro de Bogotá (CC BY 4.0), 24-dic-2026; linderos de OpenStreetMap (ODbL). Metros del juego.',
  linderos=linderos,construcciones=[c for c in todas if c[0] in suyos]),open(AQUI+'/construccionB.json','w'),ensure_ascii=False,separators=(',',':'))
P=predios()
if '--bajar' in sys.argv:bajar()
D=json.load(open(AQUI+'/construccionB.json'))
def simple(g):
 g=g.buffer(-.12,join_style=2).buffer(.12,join_style=2).simplify(.15)
 return [p for p in (g.geoms if isinstance(g,MultiPolygon) else [g]) if p.area>18]
def lista(p):return [[round(a,2),round(b,2)] for a,b in p.exterior.coords[:-1]]
def sinPatio(p):
 """Un anillo con patio se corta en dos por el centro del patio: las huellas del juego no llevan huecos."""
 if not p.interiors:return [p]
 x,_=Polygon(p.interiors[0]).centroid.coords[0];a,b,c,d=p.bounds
 return [s for m in (box(a-1,b-1,x,d+1),box(x,b-1,c+1,d+1)) for q in simple(p.intersection(m)) for s in sinPatio(q)]
cuerpos={}
for k,(_,_,ids) in CONJUNTOS.items():
 for id in ids:
  pisos,r=P[id];base=Polygon(r).buffer(0);hay=[]
  for _,n,a in D['construcciones']:
   if not n:continue
   c=Polygon(a).buffer(0);i=c.intersection(base.buffer(.2))
   if i.area>max(12,.35*min(c.area,base.area)*(c.area<base.area)):hay.append([n,i])
  if id in FOTO:hay=[[FOTO[id],g] for _,g in hay]
  # Cuerpos altos pegados y con un piso de diferencia: una sola torre, sin muros medianeros.
  sigue=k!='vissani'
  while sigue:
   sigue=False
   for a in range(len(hay)):
    for b in range(a):
     if min(hay[a][0],hay[b][0])>2 and abs(hay[a][0]-hay[b][0])<2 and hay[a][1].buffer(.3).intersection(hay[b][1].buffer(.3)).area>1.5:
      u=unary_union([hay[a][1].buffer(.3,join_style=2),hay[b][1].buffer(.3,join_style=2)]).buffer(-.3,join_style=2)
      n=max(hay[a][0],hay[b][0]) if hay[a][0]==hay[b][0] else max(hay[a],hay[b],key=lambda t:t[1].area)[0]
      hay=[h for t,h in enumerate(hay) if t not in (a,b)]+[[n,u]];sigue=True;break
    if sigue:break
  hay.sort(key=lambda t:-t[1].area)
  if len(hay)==1 and hay[0][1].area>.9*base.area:cuerpos[id]=[[hay[0][0]]]
  elif hay:cuerpos[id]=[[n,lista(s)] for n,g in hay for p in simple(g) for s in sinPatio(p)]
  else:cuerpos[id]=[[pisos]]
# Los dos pedazos de la portería de Toscana son de la torre de 10 pisos que ya tiene fachada: una vía interna los separó.
for id in (2209744388,2209744389):cuerpos[id]=[[10]]
# Cuarta torre de Oporto: Catastro trae su huella (565 m2) con cero pisos, y por eso el juego no la tenía. En la foto de la
# Boyacá es la más cercana, igual a las otras tres.
T4=next(a for _,n,a in D['construcciones'] if not n and abs(Polygon(a).area-565)<3 and Polygon(a).centroid.distance(Polygon(P[2209736194][1]).centroid)<35)
cuerpos[2209736194]=[[1]]+[[14,lista(p)] for p in simple(Polygon(T4).buffer(0))]
json.dump(dict(fuente=D['fuente'],lotes={k:dict(osm=o,nombre=n,anillo=D['linderos'].get(k),predios=ids) for k,(o,n,ids) in CONJUNTOS.items()},cuerpos=cuerpos),
 open(AQUI+'/cuerposB.json','w'),ensure_ascii=False,separators=(',',':'))
for k,(_,_,ids) in CONJUNTOS.items():print(k,'; '.join(f'{id}: '+' '.join(f'{c[0]}p'+(f'/{Polygon(c[1]).area:.0f}m2/{len(c[1])}v' if len(c)>1 else '') for c in cuerpos[id]) for id in ids))
print(sum(len(i) for _,_,i in CONJUNTOS.values())+2,'predios')

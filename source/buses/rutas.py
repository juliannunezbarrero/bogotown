"""Qué rutas del SITP pasan por cada avenida del juego, y hacia dónde. Escribe dist/rutasBusDatos.js.

  curl https://storage.googleapis.com/gtfs-estaticos/GTFS_20261226.zip -o g.zip
  python3 source/buses/rutas.py g.zip

Lee el GTFS oficial de TransMilenio S.A. y las vías de las celdas de dist/ciudad. Solo cuenta lo que
corre un día hábil. Cada trazado se casa con la calzada de su mismo sentido (menos de RADIO metros y
rumbo parecido) y queda como tramos: por esta avenida, desde este punto hasta este otro, va esta ruta.
"""
import csv,glob,gzip,io,json,math,os,re,sys,zipfile
from collections import defaultdict,Counter
RAIZ=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
RADIO=24      # del trazado al eje de la calzada, en metros
MINIMO=400    # tramo más corto que se guarda
CUPO=2        # rutas distintas que bastan en cada punto de una avenida
BLOQUE=250    # cada cuánto se revisa ese cupo

def xy(lon,lat):
    n=(lat-4.6771797)*110585;e=(lon+74.0526848)*110954
    return -.4579*n+.889*e,-.889*n-.4579*e

# --- Avenidas por las que circulan los buses: el mismo criterio de enCorredor (transito.js) ---
SEPTIMA=re.compile(r'^(Avenida )?Carrera 7$')
def vias():
    vistos=set()
    for d in ('','norte/','urbana/'):
        for f in sorted(glob.glob(f'{RAIZ}/dist/ciudad/{d}*_*.bin')):
            if not re.fullmatch(r'-?\d+_-?\d+\.bin',os.path.basename(f)):continue
            b=open(f,'rb').read()
            for via in json.loads(gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b)[0]:
                ancho,tipo,nombre,eje,unico=via[:5]
                if ancho<340 or not(SEPTIMA.match(nombre) or tipo>=1 and nombre.startswith('Avenida ')):continue
                for (a,b_),(c,e) in zip(eje,eje[1:]):
                    k=(nombre,a,b_,c,e)
                    if k in vistos:continue
                    vistos.add(k)
                    yield nombre,a/10,b_/10,c/10,e/10,unico
CELDA=32
indice=defaultdict(list)
for nombre,a,b,c,e,unico in vias():
    l=math.hypot(c-a,e-b)
    if l<.05:continue
    u,v=(c-a)/l,(e-b)/l
    for i in range(max(1,math.ceil(l/8))):
        t=(i+.5)/max(1,math.ceil(l/8));x,z=a+t*(c-a),b+t*(e-b)
        for s in (1,) if unico else (1,-1):indice[x//CELDA,z//CELDA].append((x,z,u*s,v*s,nombre))
def avenida(x,z,u,v):
    mejor=None;d=RADIO*RADIO;I,J=x//CELDA,z//CELDA
    for i in (I-1,I,I+1):
        for j in (J-1,J,J+1):
            for X,Z,U,V,n in indice.get((i,j),()):
                k=(X-x)**2+(Z-z)**2
                if k<d and U*u+V*v>.9:d=k;mejor=n
    return mejor

# --- GTFS ---
z=zipfile.ZipFile(sys.argv[1]);R=lambda n:csv.DictReader(io.TextIOWrapper(z.open(n),'utf-8-sig'))
habil={c['service_id'] for c in R('calendar.txt') if c['wednesday']=='1'}
rutas={r['route_id']:r for r in R('routes.txt') if r['agency_id'] in('3','4','5','6') and 'iclov' not in r['route_long_name']}
viajes=defaultdict(Counter)
for t in R('trips.txt'):
    if t['route_id'] in rutas and t['service_id'] in habil:viajes[t['route_id']][t['shape_id']]+=1
usados={s for v in viajes.values() for s in v};trazos=defaultdict(list)
for p in R('shapes.txt'):
    if p['shape_id'] in usados:trazos[p['shape_id']].append((int(p['shape_pt_sequence']),*xy(float(p['shape_pt_lon']),float(p['shape_pt_lat']))))

CODIGO=re.compile(r'\b[A-Z]\d{2,3}[A-Z]?\b')
def limpio(s):
    s=CODIGO.sub('',s);s=re.sub(r'\bCLL ?(?=\d)','Calle ',s)
    if 'Calle' in s:s=re.sub(r'\bKR 7\b','',s) # los duales de la Séptima: basta la calle
    s=re.sub(r'\bEstaci[oó]n\b','Est.',s);s=re.sub(r'\bAvenida\b|\bAv\.?(?=\s)','Av.',s)
    return re.sub(r'\s+',' ',s).strip(' -.|')
def letreros(r):
    """Código y destino de la ida y de la vuelta. En las rutas de dos nombres el trazado es un solo circuito
    y el primer nombre es el extremo lejano: así ocurre en 170 de las 176 cuyas dos letras de zona son distintas."""
    partes=[p.strip() for p in r['route_long_name'].split('||')];corto=r['route_short_name']
    salen=[]
    for p in partes[:2]:
        m=CODIGO.search(p) or CODIGO.fullmatch(corto)
        if not m or not limpio(p):return None
        salen.append((m[0],limpio(p)))
    return salen
def puntos(t):
    """Un punto cada 10 m, con su rumbo."""
    falta=0
    for (_,a,b),(_,c,e) in zip(t,t[1:]):
        l=math.hypot(c-a,e-b)
        if l<.01:continue
        while falta<l:
            yield a+(c-a)*falta/l,b+(e-b)*falta/l,(c-a)/l,(e-b)/l
            falta+=10
        falta-=l
tramos=[]
for id_,formas in viajes.items():
    r=rutas[id_];nombres=letreros(r)
    if not nombres:continue
    forma,_=formas.most_common(1)[0];t=sorted(trazos[forma])
    if len(t)<2:continue
    P=list(puntos(t));ida=len(P)
    if len(nombres)==2:ida=max(range(len(P)),key=lambda i:math.dist(P[i][:2],P[0][:2]))
    dual=r['agency_id']=='6';actual=None
    def cerrar():
        if actual and (actual['b']-actual['a'])*10>=MINIMO:
            i,j=actual['a'],actual['b']
            tramos.append(dict(via=actual['via'],ruta=nombres[actual['vuelta']],dual=dual,p=P[i:j+1],l=(j-i)*10,viajes=sum(formas.values())))
    for i,(x,y,u,v) in enumerate(P):
        n=avenida(x,y,u,v);vuelta=int(i>=ida)
        if n and SEPTIMA.match(n):n='7'
        if actual and (vuelta!=actual['vuelta'] or i-actual['b']>8 or n and n!=actual['via'] and i-actual['b']>3):cerrar();actual=None
        if n and not actual:actual=dict(via=n,a=i,b=i,vuelta=vuelta)
        elif n and n==actual['via']:actual['b']=i
    cerrar()
# La Séptima es del dual en el juego; las demás, de los zonales.
tramos=[t for t in tramos if (t['via']=='7')==t['dual']]

# --- Quedarse con pocas: las más frecuentes y largas hasta llenar el cupo de cada bloque y sentido ---
def bloques(t):
    P=t['p'];ds=max(1,BLOQUE//20)
    # El final no cuenta: ahí el bus ya va a dejar la avenida.
    return {(round(P[i][0]/BLOQUE),round(P[i][1]/BLOQUE),round(math.atan2(P[i][3],P[i][2])/(math.pi/2))%4) for i in range(0,max(1,len(P)-20),ds)}
lleno=defaultdict(set);quedan=[]
for t in sorted(tramos,key=lambda t:-t['l']*math.sqrt(t['viajes'])):
    b=[(t['via'],*k) for k in bloques(t)]
    if sum(len(lleno[k])<CUPO and t['ruta'] not in lleno[k] for k in b)*2<=(0 if len(b)<4 else 1):continue
    for k in b:lleno[k].add(t['ruta'])
    quedan.append(t)

letras=sorted({t['ruta'] for t in quedan});orden={r:i for i,r in enumerate(letras)}
por=defaultdict(list)
for t in quedan:
    # Un vértice cada vez que el recorrido se aparta más de 40 m de la recta.
    P=[p[:2] for p in t['p']]
    def simple(i,j):
        (a,b),(c,e)=P[i],P[j];l=math.hypot(c-a,e-b) or 1
        k,d=max(((k,abs((P[k][0]-a)*(e-b)-(P[k][1]-b)*(c-a))/l) for k in range(i+1,j)),key=lambda q:q[1],default=(0,0))
        return simple(i,k)[:-1]+simple(k,j) if d>40 else [P[i],P[j]]
    por[t['via']].append([orden[t['ruta']],*[round(v) for p in simple(0,len(P)-1) for v in p]])
fecha=re.search(r'\d{8}',os.path.basename(sys.argv[1]))
with open(f'{RAIZ}/dist/rutasBusDatos.js','w',encoding='utf-8') as f:
    f.write('// Rutas del SITP por avenida, del GTFS'+(f' del {fecha[0]}' if fecha else '')+' de TransMilenio S.A. Generado por source/buses/rutas.py; no editar a mano.\n')
    f.write('// letreros: código y destino. tramos: por avenida («7» es la Séptima), [letrero, x,z, x,z…] en metros, en el sentido de la marcha.\n')
    f.write('export const letreros='+json.dumps(letras,ensure_ascii=False,separators=(',',':'))+'\n')
    f.write('export const tramos={\n'+',\n'.join(json.dumps(v)+':'+json.dumps(sorted(por[v]),separators=(',',':')) for v in sorted(por))+'\n}\n')
print(len(viajes),'rutas ·',len(tramos),'tramos casados ·',len(quedan),'guardados ·',len(letras),'letreros ·',len(por),'avenidas')

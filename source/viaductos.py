"""Genera los ejes vehiculares elevados y los apoyos a partir de OSM local."""
import json
import math
from collections import Counter, defaultdict
from heapq import heapify, heappop, heappush
from pathlib import Path

raiz = Path(__file__).resolve().parents[1]
entrada = raiz.parent.parent / 'work/city/osm.json'
vias, _ = json.loads(entrada.read_text())
vehiculares = {'motorway', 'trunk', 'primary', 'secondary', 'tertiary',
               'residential', 'unclassified', 'living_street', 'service', 'busway'}


def longitud(eje):
    return sum(math.dist(a, b) for a, b in zip(eje, eje[1:]))


def cerca(eje):
    return any(abs(x) < 2900 and abs(z + 115) < 2900 for x, z in eje)


def clasificar(etiquetas, eje):
    via = etiquetas.get('highway', '').removesuffix('_link')
    nombre = etiquetas.get('name', '')
    bus = nombre == 'TransMilenio' or etiquetas.get('bus') == 'designated' or via == 'busway'
    if etiquetas.get('bridge') not in {'yes', 'viaduct'} or not cerca(eje) or longitud(eje) < 8:
        return
    if not bus and (etiquetas.get('access') in {'no', 'private'} or etiquetas.get('motor_vehicle') in {'no', 'private'}):
        return
    if via == 'construction' and bus:
        # Los ejes de obra de la Calle 100 acompañan tableros viales abiertos.
        if not all(-1110 < x < 300 and -1030 < z < -650 for x, z in eje):
            return
    elif via not in vehiculares:
        return
    if via == 'construction' and not bus:
        return
    cruces_nqs = (-820 < eje[0][0] < -550 and -280 < eje[0][1] < 350)
    capa = max(1, min(2, int(etiquetas.get('layer', '1'))))
    nombre = nombre or ('Vía de servicio' if via == 'service' else 'Enlace vial')
    grupo = 'NQS · Calle 92' if cruces_nqs else nombre
    carriles = etiquetas.get('lanes', '')
    carriles = max(1, min(6, int(carriles))) if carriles.isdigit() else (1 if bus or via == 'service' or 'link' in etiquetas['highway'] else 2)
    sentido = etiquetas.get('oneway') in {'yes', '1', 'true'}
    return grupo, nombre, carriles, capa, bus, sentido


def unir(tramos):
    """Cose las aristas OSM que pertenecen al mismo tablero."""
    tramos = [(meta, list(eje)) for meta, eje in tramos]
    conexiones = Counter((*p, m[3], m[4]) for m, eje in tramos for p in (eje[0], eje[-1]))
    cambios = True
    while cambios:
        cambios = False
        for i, (meta, a) in enumerate(tramos):
            grupo, nombre, carriles, capa, bus, sentido = meta
            for j in range(i + 1, len(tramos)):
                detalles, b = tramos[j]
                if (grupo, carriles, capa, bus, sentido) != (detalles[0], *detalles[2:]):
                    continue
                if nombre != detalles[1] and grupo != 'NQS · Calle 92':
                    continue
                continua = bus or grupo == 'NQS · Calle 92'
                if a[-1] == b[0] and (continua or conexiones[(*a[-1], capa, bus)] == 2):
                    nuevo = a + b[1:]
                elif b[-1] == a[0] and (continua or conexiones[(*a[0], capa, bus)] == 2):
                    nuevo = b + a[1:]
                else:
                    continue
                tramos[i] = meta, nuevo
                tramos.pop(j)
                cambios = True
                break
            if cambios:
                break
    return tramos


def suave(x):
    x = max(0, min(1, x))
    return x*x*(3-2*x)


def rasantes_compartidas(tramos):
    """Conserva la altura del tablero al cambiar de ancho o dividirse en un ramal."""
    conexiones = defaultdict(list)
    longitudes = []
    for i, (meta, eje) in enumerate(tramos):
        largo = longitud(eje)
        longitudes.append(largo)
        if not meta[4]:
            for a in (eje[0], eje[-1]):
                conexiones[(*a, meta[3])].append(i)
    perfiles = {}
    vistos = set()
    for i, (meta, eje) in enumerate(tramos):
        if i in vistos or meta[4]:
            continue
        red = defaultdict(list)
        aristas = []
        cola = [i]
        vistos.add(i)
        for k in cola:
            m, puntos = tramos[k]
            a, b = (*puntos[0], m[3]), (*puntos[-1], m[3])
            largo = longitudes[k]
            red[a].append((b, largo))
            red[b].append((a, largo))
            aristas.append((k, a, b))
            for p in (a, b):
                for j in conexiones[p]:
                    if j not in vistos:
                        vistos.add(j)
                        cola.append(j)
        if len(aristas) < 2:
            continue
        extremos = {p: 0 for p, vecinos in red.items() if len(vecinos) == 1}
        if not extremos:
            continue
        pendientes = [(0, p) for p in extremos]
        heapify(pendientes)
        while pendientes:
            d, p = heappop(pendientes)
            if d != extremos[p]:
                continue
            for vecino, largo in red[p]:
                nuevo = d+largo
                if nuevo < extremos.get(vecino, math.inf):
                    extremos[vecino] = nuevo
                    heappush(pendientes, (nuevo, vecino))
        largo = sum(longitudes[k] for k in cola)
        cota = min(11.8 if meta[3] == 2 else 6.25, largo*.044)
        rampa = max(8, cota*15.5)
        for k, a, b in aristas:
            perfiles[k] = (cota, rampa, extremos[a], extremos[b])
    return perfiles


suelo = defaultdict(list)
celda = 18
for tags, eje in vias:
    if not tags.get('highway') or tags.get('bridge') not in (None, 'no'):
        continue
    if tags['highway'].removesuffix('_link') not in vehiculares:
        continue
    n = tags.get('lanes','')
    ancho = min(9, int(n)*1.58+.55) if n.isdigit() else 3.5
    for (x, z), (u, v) in zip(eje, eje[1:]):
        if (x, z) == (u, v):
            continue
        for i in range(math.floor((min(x,u)-ancho)/celda), math.floor((max(x,u)+ancho)/celda)+1):
            for j in range(math.floor((min(z,v)-ancho)/celda), math.floor((max(z,v)+ancho)/celda)+1):
                suelo[i,j].append((x,z,u-x,v-z,ancho))


def apoyo_libre(x, z):
    for a,b,u,v,r in suelo[math.floor(x/celda),math.floor(z/celda)]:
        dx,dz=x-a,z-b
        t=max(0,min(1,(dx*u+dz*v)/(u*u+v*v)))
        if math.hypot(dx-u*t,dz-v*t) < r+.65:
            return False
    return True


def preparar(meta, eje, perfil=None):
    grupo, nombre, carriles, capa, bus, sentido = meta
    largo = longitud(eje)
    cota = min(11.8 if capa==2 else 6.25, largo*.044)
    rampa = min(largo*.48, max(8, cota*15.5))
    empalme_nqs = 1.54 if tuple(eje[0]) == (-676.32,2.34) and carriles == 1 else 0
    septima_historica=grupo=='Avenida Calle 100' and eje[0][0]>900
    ancho = 1.95 if septima_historica else min(2.45,carriles*1.50+.10) if bus else max(2.15,carriles*1.57+.20)
    estaciones=[]
    s=0
    for (x,z),(u,v) in zip(eje,eje[1:]):
        d=math.hypot(u-x,v-z)
        if d < .01:
            continue
        n=math.ceil(d/4)
        for i in range(n):
            t=i/n
            estaciones.append((x+(u-x)*t,z+(v-z)*t,s+d*t))
        s+=d
    estaciones.append((*eje[-1],largo))
    apoyos=[]
    m=0
    puntos=[]
    for i,(x,z,s) in enumerate(estaciones):
        if empalme_nqs:
            h=empalme_nqs*(1-suave(s/largo))
        elif perfil:
            alto, subida, entrada, salida = perfil
            h=alto*suave(min(entrada+s,salida+largo-s)/subida)
        else:
            h=cota*suave(min(s,largo-s)/rampa)
        puntos.append([round(x,3),round(z,3),round(h,3)])
        if h<2.25 or s-m<18 or i==len(estaciones)-1:
            continue
        a,b=(x,z) if bus else estaciones[i-1][:2]
        X,Z,_=estaciones[i+1]
        L=math.hypot(X-a,Z-b)
        if L<.01:
            continue
        u,v=-(Z-b)/L,(X-a)/L
        margen=max(.65,ancho-.9)
        mascara=sum(bit for bit,signo in ((1,-1),(2,1))
                    if apoyo_libre(x+u*margen*signo,z+v*margen*signo))
        if mascara:
            apoyos.append([i,mascara])
            m=s
    return [grupo,nombre,carriles,round(ancho,3),capa,bus,sentido,puntos,apoyos]


def despejar_tableros(filas):
    """Los apoyos laterales dejan libre otro tablero alineado debajo."""
    superiores=defaultdict(list)
    for i,f in enumerate(filas):
        r=f[3]+.66
        for (x,z,h),(a,b,H) in zip(f[7],f[7][1:]):
            if max(h,H)<.28:
                continue
            for u in range(math.floor((min(x,a)-r)/celda),math.floor((max(x,a)+r)/celda)+1):
                for v in range(math.floor((min(z,b)-r)/celda),math.floor((max(z,b)+r)/celda)+1):
                    superiores[u,v].append((i,x,z,a-x,b-z,h,H,r))
    for i,f in enumerate(filas):
        eje=f[7]
        for apoyo in f[8]:
            j,mascara=apoyo
            x,z,h=eje[j]
            previo_x,previo_z=(x,z) if f[5] else eje[j-1][:2]
            a,b,_=eje[j+1]
            L=math.hypot(a-previo_x,b-previo_z)
            for bit,signo in ((1,-1),(2,1)):
                if not mascara&bit:
                    continue
                margen=max(.65,f[3]-.9)*signo
                X,Z=x-(b-previo_z)/L*margen,z+(a-previo_x)/L*margen
                for k,c,d,u,v,H,J,r in superiores[math.floor(X/celda),math.floor(Z/celda)]:
                    if k==i:
                        continue
                    dx,dz=X-c,Z-d
                    t=max(0,min(1,(dx*u+dz*v)/(u*u+v*v)))
                    if math.hypot(dx-t*u,dz-t*v)<r and .28 < H+(J-H)*t < h+.8:
                        apoyo[1]&=~bit
                        break
        f[8][:]=[q for q in f[8] if q[1]]


tramos=[]
for tags,puntos in vias:
    meta=clasificar(tags,puntos)
    if meta:
        tramos.append((meta,puntos))
# La 100 con la Séptima se representa antes del cierre por obras.
# Unir las dos orejas con el tablero antes de calcular la rasante.
# Separar las líneas OSM a eje de calzada para dejar sitio a las barandas.
def cien(*ids):
    puntos = []
    for i in ids:
        t, eje = vias[i]
        assert t.get('name') == 'Avenida Calle 100'
        if puntos:
            assert puntos[-1] == eje[0]
        puntos.extend(eje[1:] if puntos else eje)
    return puntos

ida = cien(36453,262,263)
vuelta = cien(5082,36471,36454)
ida[0] = [968.0,-988.0]
ida[1:1] = [[985.5,-989.8]]
for eje, signo in [(ida,1),(vuelta,-1)]:
    for k,(x,z) in enumerate(eje):
        t = suave((x-1030)/65)*suave((-925-z)/52)
        angulo = math.atan2(x-1320, -z-970) if x>1320 else 0
        eje[k] = [x-signo*1.95*t*math.sin(angulo), z+signo*1.95*t*math.cos(angulo)]
    # El IDU documentó dos carriles totales antes del cierre del puente.
    tramos.append((('Avenida Calle 100','Avenida Calle 100',1,1,False,True),eje))
tramos=unir(tramos)
perfiles=rasantes_compartidas(tramos)
filas=[preparar(meta,eje,perfiles.get(i)) for i,(meta,eje) in enumerate(tramos)]
despejar_tableros(filas)
filas.sort(key=lambda f:(f[0],f[4],f[5],f[7][0]))
out=raiz/'dist/tableros.js'
contenido='// Generado por source/viaductos.py. Coordenadas OSM en metros del juego.\nexport const tableros=[\n'
contenido+=',\n'.join(json.dumps(f,ensure_ascii=False,separators=(',',':')) for f in filas)+'\n]\n'
out.write_text(contenido)
print(f'{len(filas)} tableros, {sum(r[5] for r in filas)} de TransMilenio, {sum(len(r[8]) for r in filas)} estaciones con pilares')

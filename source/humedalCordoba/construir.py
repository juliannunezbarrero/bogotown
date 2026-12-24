"""Humedal Córdoba: celdas, datos del módulo, agua del catálogo y cerramiento. Idempotente.

uv run -q --with shapely,numpy python source/humedalCordoba/construir.py [--mirar]
Entradas: osm.json (OpenStreetMap, ODbL), trazos.json (a mano), capas.json (leer_orto.py) y arboles_jbb.tsv
(censo del Jardín Botánico, CC BY 4.0).
1. En las celdas, dentro del humedal: cambia pasto, bosque y agua de OSM por el prado, el bosque y los espejos de 2025,
   y siembra un árbol donde la ortofoto muestra copa, con la especie y altura del censo.
2. Quita de dist/aguaDatos.js el agua que ahora dibuja dist/humedalCordoba.js.
3. Escribe dist/humedalCordobaDatos.js y source/predios/cerramientos/humedalCordoba.json.
   Después corre node source/predios/cerramientos.mjs.
"""
import gzip, json, math, random, sys
from collections import Counter, defaultdict
from pathlib import Path
import numpy as np
from shapely import LineString, Point, Polygon, STRtree, box, prepare
from shapely.ops import unary_union

AQUI = Path(__file__).resolve().parent; RAIZ = AQUI.parents[1]; sys.path.insert(0, str(AQUI.parent))
from arbolado import forma
from perfiles_arbolado import perfil

MIRAR = '--mirar' in sys.argv; MARCA = 'humedal'; TOPE = 470; ARBUSTOS = 70
osm, T, capas = (json.loads((AQUI/f).read_text()) for f in ('osm.json', 'trazos.json', 'capas.json'))
canal = json.loads((AQUI.parent/'cruces/datos/canal_cordoba.json').read_text())
CELDAS = [f'{i}_{j}' for i in range(-19, -8) for j in range(-16, -2)]
# El juego busca primero el mapa urbano, luego el del centro y al final el del norte.
RUTAS = {k: next((p for d in ('urbana/', '', 'norte/') if (p := RAIZ/f'dist/ciudad/{d}{k}.bin').exists()), None) for k in CELDAS}
CELDAS = [k for k in CELDAS if RUTAS[k]]
celdas = {k: json.loads(gzip.decompress(RUTAS[k].read_bytes())) for k in CELDAS}; antes = {k: json.dumps(d) for k, d in celdas.items()}
caja = {k: box(i*256-128, j*256-243, i*256+128, j*256+13) for k in CELDAS for i, j in [map(int, k.split('_'))]}
celda_de = lambda x, z: f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
m = lambda r: [(x/10, z/10) for x, z in r]
dm = lambda r: [[round(x*10), round(z*10)] for x, z in r]
pol = lambda r: Polygon(r).buffer(0)


def partes(g, minimo=1.5, tipo='Polygon'):
    if g.is_empty: return []
    return [p for p in getattr(g, 'geoms', [g]) if p.geom_type == tipo and (p.area if tipo == 'Polygon' else p.length) >= minimo]


def sin_huecos(g, minimo=1.5):
    """Zonas y T.ShapeUtils van sin huecos: se corta por la mitad de cada uno."""
    sale, pila = [], partes(g, minimo)
    while pila:
        p = pila.pop()
        if not p.interiors: sale.append(p); continue
        c = Polygon(p.interiors[0]).centroid; a, b, c1, d = p.bounds
        for q in (box(a-1, b-1, c.x, d+1), box(c.x, b-1, c1+1, d+1)): pila += partes(p.intersection(q), minimo)
    return sale


def limpio(p, tol=.12):
    r = dm(list(p.simplify(tol).exterior.coords)[:-1]); s = [q for k, q in enumerate(r) if q != r[k-1]]
    return s if len(s) > 2 else None


def sombreado(p, borde, ancho, tol):
    """Anillo [x, z, t]: t va de 0 en el borde de la mancha a 9 cuando ya está `ancho` metros adentro."""
    r = limpio(p, tol)
    return r and [[x, z, round(9*min(1, borde.distance(Point(x/10, z/10))/ancho))] for x, z in r]


def manchas(g, ancho, tol, minimo):
    """Corona degradada y centro parejo, por celda: así la mancha se funde con el prado sin puntos de más."""
    borde = g.boundary; centro = g.buffer(-ancho).simplify(tol*1.5)
    for k, c in caja.items():
        if g.intersects(c):
            for parte in (g.difference(centro), centro):
                for q in sin_huecos(parte.intersection(c), minimo):
                    if (r := sombreado(q, borde, ancho, tol*.5)): yield k, r


def interpola(tabla, v):
    for (a, b), (c, d) in zip(tabla, tabla[1:]):
        if a <= v <= c: return b+(d-b)*(v-a)/(c-a)
    return tabla[0 if v < tabla[0][0] else -1][1]


def paginas():
    """El MDT del juego, con las mismas páginas que lee dist/relieve.js."""
    texto = (RAIZ/'dist/urbana.js').read_text(); i = texto.index('const terreno='); urbanas = json.loads(texto[i+14:texto.index('}', i)+1]); h = {}

    def pagina(u, v):
        if (u, v) not in h:
            f = urbanas.get(str(u), []); esta = any(a <= v <= b for a, b in zip(f[::2], f[1::2]))
            b = (RAIZ/f'dist/ciudad/{"urbana/" if esta else ""}mdt/{u}_{v}.bin').read_bytes()
            b = gzip.decompress(b) if b[:2] == b'\x1f\x8b' else b
            h[u, v] = np.cumsum(np.cumsum(np.frombuffer(b, '<i2').reshape(103, 103).astype(int), 1), 0)/40
        return h[u, v]

    def cota(x, z):
        u, v = math.floor(x/768+.5), math.floor((z+115)/768+.5); X, Z = x/8+51-u*96, (z+115)/8+51-v*96; i, j = int(X), int(Z); p = pagina(u, v); s, t = X-i, Z-j
        return (p[j, i]*(1-s)+p[j, i+1]*s)*(1-t)+(p[j+1, i]*(1-s)+p[j+1, i+1]*s)*t
    return cota


cota = paginas()


# --- Terreno: la reserva y los bosques que la orlan, sin calles ni predios ---
reserva = unary_union([pol(r) for r in osm['reserva']+T['anexos']]); bordes = unary_union([pol(r) for r in T['bordes']])
cauce_norte = LineString([p for p in canal['cordoba'] if -3880 <= p[1] <= -3080])
ambito = unary_union([reserva, bordes, cauce_norte.buffer(13)]); cerca_de = ambito.buffer(60)
calzadas, andenes, rutas, casas = [], [], [], []
for d in celdas.values():
    for v in d[0]:
        l = LineString(m(v[3]))
        if l.intersects(cerca_de): calzadas.append(l.buffer(v[0]/100+.2, cap_style='square')); andenes.append(l.buffer(v[0]/100+2.7, cap_style='square', join_style='mitre'))
    for e in d[1]:
        if len(e[3]) > 2 and (g := pol(m(e[3]))).intersects(cerca_de): casas.append((e[0], g))
    for z in d[2]:
        if z[0] in (7, 8) and len(z[1]) > 1 and (l := LineString(m(z[1]))).intersects(cerca_de): rutas.append(l.buffer(1.9))
calzada = unary_union(calzadas); vias = unary_union(andenes+rutas); vecinas = unary_union([g for _, g in casas]).buffer(.6, join_style='mitre')
# El prado empieza al pie de la malla: afuera el andén llega hasta ella.
todo = unary_union(partes(ambito.difference(vias.buffer(1.25)).difference(vecinas).buffer(-.5).buffer(.5), 60)).simplify(.3)

# --- Senderos ---
senderos = []
for s in T['senderos']:
    q = osm['senderos'][str(s['osm'])][s.get('desde', 0):] if 'osm' in s else s['puntos']
    q = s.get('antes', [])+q+s.get('despues', []); r = [q[0]]
    for p in q[1:]:
        if math.dist(p, r[-1]) > 1.2: r.append(p)
    # Las curvas de OSM vienen en quiebres: una pasada de Chaikin las suaviza sin mover las puntas.
    c = [r[0]]
    for a, b in zip(r, r[1:]): c += [[a[k]*.75+b[k]*.25 for k in (0, 1)], [a[k]*.25+b[k]*.75 for k in (0, 1)]]
    senderos.append((s['tipo'], LineString(c+[r[-1]]).simplify(.15)))
huella = unary_union([l.buffer(1.1) for _, l in senderos])

# --- Agua ---
lagos = unary_union([pol(r) for r in capas['agua']]).intersection(reserva)
cauces = []
for r in T['rios']:
    q = [p for p in canal[r['canal']] if p[1] >= r['desde_z']] if 'canal' in r else osm['rios'][str(r['osm'])]
    if 'hasta_x' in r: q = [p for p in q if p[0] <= r['hasta_x']]
    if 'canal' in r and q[0][1] > r['desde_z']+1:   # la punta exacta del tramo
        a = canal['cordoba'][canal['cordoba'].index(q[0])-1]; t = (r['desde_z']-a[1])/(q[0][1]-a[1]); q = [[a[0]+(q[0][0]-a[0])*t, r['desde_z']]]+q
    cauces.append((r, LineString(q), lambda p, r=r: r['ancho'] if 'ancho' in r else interpola(r['anchos'], p[1])))
lecho = unary_union([l.buffer(5) for _, l, _ in cauces])
# Los charcos que la foto deja ver sobre el río son el río mismo.
lagos = unary_union([p for p in partes(lagos, 25) if p.area > 900 or p.intersection(lecho).area < .4*p.area]).buffer(1).buffer(-1).difference(calzada.buffer(3)).simplify(.35)
lagos = unary_union(partes(lagos, 25)); espejos = sorted(partes(lagos), key=lambda p: -p.area)
rios, agua_rio = [], []
puente = calzada.buffer(1.5).buffer(6).buffer(-6)   # el separador de una avenida también queda sobre el tubo
for r, l, ancho in cauces:
    tramos = []
    for t in partes(l.difference(puente).difference(lagos.buffer(1.5)), 8, 'LineString'):
        n = max(1, math.ceil(t.length/9)); q = [t.interpolate(k/n, normalized=True) for k in range(n+1)]
        # En las bocas el suelo sube hasta la calle: el agua termina donde empieza esa subida.
        fondo = [cota(p.x, p.y) for p in q]; plano = sorted(fondo)[len(fondo)//2]
        while len(q) > 2 and fondo[0] > plano+.9: q.pop(0); fondo.pop(0)
        while len(q) > 2 and fondo[-1] > plano+.9: q.pop(); fondo.pop()
        if len(q) < 3 and max(fondo) > plano+.9: continue
        e = [[round(p.x, 1), round(p.y, 1), round(ancho((p.x, p.y)), 2)] for p in q]; tramos.append(e)
        agua_rio.append(unary_union([LineString([a[:2], b[:2]]).buffer(max(a[2], b[2])) for a, b in zip(e, e[1:])]))
    rios.append({'nombre': r['nombre'], 'canal': 'canal' in r, 'tramos': tramos})
rio = unary_union(agua_rio).difference(calzada.buffer(1)); agua = unary_union([lagos, rio]); prepare(agua)
flota = unary_union([pol(r) for r in capas['flota']]).intersection(todo).difference(agua.buffer(-.2)).difference(huella.buffer(.5)).buffer(-.8).buffer(.8).simplify(.5)
claro = unary_union([pol(r) for r in capas['claro']]).intersection(todo).difference(agua)

datos = defaultdict(lambda: defaultdict(list))
for n, p in enumerate(espejos):
    for k, c in caja.items():
        if not p.intersects(c): continue
        for q in sin_huecos(p.intersection(c), 1):
            if (r := limpio(q, .1)): datos[k]['w'].append([n, r])
        for l in [p.exterior, *p.interiors]:
            for t in partes(LineString(l.coords).intersection(c), .5, 'LineString'):
                # El agua queda a la izquierda del avance.
                a, b = t.coords[0], t.coords[1]; L = math.dist(a, b); u = ((a[0]+b[0])/2+(b[1]-a[1])/L*.05, (a[1]+b[1])/2-(b[0]-a[0])/L*.05)
                r = dm(t.simplify(.3).coords); datos[k]['o'].append([n, r[::-1] if p.contains(Point(u)) else r])
for p in partes(flota, 12):
    n = next((n for n, e in enumerate(espejos) if e.distance(p) < 1.5), -1)
    for k, r in manchas(p, 2.2, 1.1, 2): datos[k]['f'].append([n, r])


# --- Puntos que fijan el nivel de cada espejo: donde el fondo del juego queda más alto, sin pasar de la orilla ---
niveles = []
for p in espejos:
    a, b, c, d = p.bounds; paso = max(1, math.sqrt(p.area)/18); orilla = sorted(cota(*p.exterior.interpolate(k/40, normalized=True).coords[0]) for k in range(40))[22]
    q = sorted((cota(x, z), round(x, 1), round(z, 1)) for x in np.arange(a, c, paso) for z in np.arange(b, d, paso) if p.contains(Point(x, z)))
    if not q: s = p.representative_point(); q = [(cota(s.x, s.y), round(s.x, 1), round(s.y, 1))]
    # Que quede bajo el agua más del 90 %, sin pasar de la orilla: ahí el borde se vería colgado.
    alto = [e for e in q if e[0] <= max(orilla+.32, q[len(q)//2][0])]; niveles.append([[float(x), float(z)] for _, x, z in (alto[min(len(alto)-1, int(len(q)*f))] for f in (.89, .92, .94))])
nivel = [sum(cota(*q) for q in n)/len(n)+.16 for n in niveles]

# --- Pasos de madera donde un sendero de tierra cruza agua ---
pasos = []
for tipo, l in senderos:
    if tipo == 'madera': pasos.append(['madera', l]); continue
    cortes = []
    for t in sorted(partes(l.intersection(unary_union([agua.buffer(1.6), flota.buffer(-1)])), .3, 'LineString'), key=lambda t: l.project(Point(t.coords[0]))):
        a, b = sorted(l.project(Point(q)) for q in (t.coords[0], t.coords[-1])); a, b = max(0, a-6.5), min(l.length, b+6.5)
        if cortes and a-cortes[-1][1] < 6: cortes[-1][1] = max(b, cortes[-1][1])
        else: cortes.append([a, b])

    def tramo(a, b):
        q = [l.interpolate(a)]+[Point(c) for c in l.coords if a+.2 < l.project(Point(c)) < b-.2]+[l.interpolate(b)]
        return LineString([(p.x, p.y) for p in q])
    s = 0
    for a, b in cortes:
        if a-s > .5: pasos.append(['tierra', tramo(s, a)])
        pasos.append(['puente', tramo(a, b)]); s = b
    if l.length-s > .5: pasos.append(['tierra', tramo(s, l.length)])
# Miradores: ramal corto desde el sendero más cercano y plataforma con baranda.
for x, z, _ in T['miradores']:
    p = Point(x, z); l = min((q for _, q in senderos), key=p.distance); q = l.interpolate(l.project(p)); d = p.distance(q)
    if d < 5:   # el punto cae sobre el sendero: la plataforma sale hacia el agua
        o = min(partes(lagos, 60), key=q.distance).exterior; o = o.interpolate(o.project(q)); d = max(.1, q.distance(o))
        u = ((o.x-q.x)/d, (o.y-q.y)/d); p = Point(q.x+u[0]*6, q.y+u[1]*6); d = 6
    u = ((p.x-q.x)/d, (p.y-q.y)/d); pasos.append(['mirador', LineString([(q.x+u[0]*.8, q.y+u[1]*.8), (p.x+u[0]*2, p.y+u[1]*2)])])
lineas = [[t, [[round(x, 1), round(z, 1)] for x, z in l.coords]] for t, l in pasos]

# --- Árboles ---
censo = []
for l in (AQUI/'arboles_jbb.tsv').read_text().splitlines():
    if l[0] != '#': x, z, h, e = l.split('\t'); censo.append((float(x), float(z), float(h), e))
indice = STRtree([Point(a[0], a[1]) for a in censo])
cp = capas['copas']; W = cp['ancho']; plano = bytearray(); v = cp['primero']
for n in cp['rle']: plano += bytes([v])*n; v = 1-v
obra = [pol(T['aula']).buffer(3), Point(*T['caseta'][:2]).buffer(5)]+[LineString(l).buffer(2.7 if t == 'mirador' else 1.7) for t, l in lineas]+[Point(q).buffer(2) for q in T['estaciones']]+[Point(e[1], e[2]).buffer(4) for e in T['entradas']]+[LineString(T['reja_aula']).buffer(1.6)]
apto = todo.buffer(-1.4).difference(unary_union([agua.buffer(1.1), flota.buffer(-1.5), vecinas.buffer(2), *[pol(r) for r in T['claros']], *obra])); prepare(apto)
abiertos = unary_union([l for _, l in senderos]+[todo.boundary]); rejilla = defaultdict(list); siembra = defaultdict(list); cuenta = Counter()


def cabe(x, z, r):
    i, j = math.floor(x/12), math.floor(z/12)
    return all((x-a)**2+(z-b)**2 >= (.5*(r+s))**2 for u in (-1, 0, 1) for w in (-1, 0, 1) for a, b, s in rejilla[i+u, j+w])


def especie(x, z, radio, azar):
    """El árbol más alto del censo bajo la copa; si no hay, uno del censo a menos de 30 m con porte parecido."""
    junto = [censo[i] for i in indice.query(Point(x, z), predicate='dwithin', distance=max(3.5, min(6, radio)))]
    if junto: a = max(junto, key=lambda a: a[2]); return a[2], a[3]
    lejos = [censo[i] for i in indice.query(Point(x, z), predicate='dwithin', distance=30)]; meta = 4+radio*2.4
    if lejos: a = min(azar.sample(lejos, min(6, len(lejos))), key=lambda a: abs(a[2]-meta)); return a[2], a[3]
    return meta, azar.choice(('Sauco', 'Aliso, fresno, chaquiro', 'Sauce lloron', 'Arboloco', 'Mano de oso'))


def sembrar(x, z, radio):
    k = celda_de(x, z); r = min(8.5, max(4, radio*1.7))
    if k not in celdas or len(siembra[k]) >= cupo[k] or not apto.contains(Point(x, z)) or not cabe(x, z, r): return
    azar = random.Random(round(x*10)*73856093 ^ round(z*10)*19349663); h, e = especie(x, z, radio, azar); h = round(min(22, max(3, h))*2)/2
    rejilla[math.floor(x/12), math.floor(z/12)].append((x, z, r)); siembra[k].append([round(x*10), round(z*10), h, forma(h, e), perfil(e), MARCA]); cuenta[e] += 1


for k, d in celdas.items():
    d[3] = [a for a in d[3] if not (len(a) > 5 and a[5] == MARCA) and not todo.contains(Point(a[0]/10, a[1]/10)) and not agua.contains(Point(a[0]/10, a[1]/10))]
    for a in d[3]: rejilla[math.floor(a[0]/120), math.floor(a[1]/120)].append((a[0]/10, a[1]/10, 5))
cupo = {k: TOPE-len(d[3]) for k, d in celdas.items()}
cerca = lambda x, z: Point(x, z).distance(abiertos)
# Primero lo que se ve desde calles y senderos; si una celda llega al tope, lo que falta queda adentro del bosque.
for a in sorted((a for a in capas['arboles'] if a[2] >= 1.2), key=lambda a: (cerca(a[0], a[1]) > 13, -a[2], a[0], a[1])): sembrar(a[0], a[1], a[2])
azar = random.Random(26); relleno = []
for k in range(len(plano)):
    if plano[k] and azar.random() < .12:
        x, z = cp['x0']+k % W+azar.random(), cp['z0']+k//W+azar.random(); relleno.append((cerca(x, z) > 13, azar.random(), round(x, 1), round(z, 1)))
for lejos, _, x, z in sorted(relleno): sembrar(x, z, 3 if not lejos else 4)
# Arbustos bajos: en la enredadera clara y a la orilla del agua.
matas = defaultdict(int); bajo = todo.buffer(-1).difference(unary_union([agua.buffer(.5), *obra])); prepare(bajo)
sitios = [(x+azar.random()*3, z+azar.random()*3) for p in partes(claro, 20) for x in np.arange(p.bounds[0], p.bounds[2], 3.4) for z in np.arange(p.bounds[1], p.bounds[3], 3.4) if p.contains(Point(x, z))]
for p in espejos: sitios += [(q.x+azar.uniform(-3, 3), q.y+azar.uniform(-3, 3)) for q in (p.exterior.interpolate(s) for s in np.arange(0, p.exterior.length, 7))]
for x, z in sitios:
    k = celda_de(x, z)
    if k in celdas and matas[k] < ARBUSTOS and bajo.contains(Point(x, z)) and not flota.contains(Point(x, z)):
        matas[k] += 1; siembra[k].append([round(x*10), round(z*10), round(1.4+azar.random()*1.2, 1), 8, azar.choice((23, 11, 19)), MARCA])

# --- Zonas de las celdas ---
muestra = [box(cp['x0']+u*5, cp['z0']+w*5, cp['x0']+u*5+5, cp['z0']+w*5+5) for w in range(len(plano)//W//5) for u in range(W//5)
           if sum(plano[(w*5+q)*W+u*5+s] for q in (0, 2, 4) for s in (0, 2, 4)) > 5]
monte = unary_union(muestra).buffer(3).buffer(-5).buffer(2).intersection(todo.buffer(-.4)).difference(unary_union([agua.buffer(1.2), flota.buffer(.3), huella.buffer(.3), *[pol(r) for r in T['claros']], *obra]))
adentro = unary_union([reserva, huella.buffer(1.6)])
# Manchas grandes y redondeadas: los claros chicos los tapa la copa y costarían miles de triángulos.
monte = unary_union([Polygon(p.exterior, [h for h in p.interiors if Polygon(h).area > 500]) for p in partes(monte.buffer(4).buffer(-8).buffer(4), 450)]).difference(unary_union([agua.buffer(1.2), flota]))
for p in partes(monte, 450):
    for k, r in manchas(p, 4.5, 2.4, 4): datos[k]['b'].append(r)
nuestra = lambda z: len(z) > 2 and z[-1] == MARCA
nuestro = unary_union([todo, agua, puente.intersection(ambito)]); resumen = {}
nucleo = nuestro.buffer(-.5)   # lo ya cortado roza el borde: no se vuelve a cortar
# Bajo el prado y el agua la losa base va en pasto: en la ladera asoma entre las caras grandes.
base = unary_union([todo, agua]).buffer(9).difference(vias.buffer(.3)).difference(vecinas).buffer(-.5).buffer(.5)
for k, d in celdas.items():
    if not caja[k].intersects(ambito.buffer(5)): continue
    queda = []
    for z in d[2]:
        if nuestra(z): continue
        if z[0] in (1, 2, 3) and len(z[1]) > 2 and pol(m(z[1])).intersection(nucleo).area > 1:
            for p in sin_huecos(pol(m(z[1])).difference(nuestro), 6):
                if (r := limpio(p, .15)): queda.append([z[0], r, *z[2:]])
        elif z[0] in (6, 9, 10) and len(z[1]) > 1 and LineString(m(z[1])).intersection(adentro.buffer(-.4) if z[0] == 6 else nucleo).length > .3:
            # Los senderos de adentro los dibuja el módulo; los pedacitos de río bajo las avenidas sobran.
            fuera = LineString(m(z[1])).difference(adentro if z[0] == 6 else nuestro.buffer(3))
            queda += [[z[0], dm(g.coords), *z[2:]] for g in partes(fuera, 1.5 if z[0] == 6 else 45, 'LineString')]
        else: queda.append(z)
    d[2] = queda
    for p in sin_huecos(todo.intersection(caja[k]).difference(agua), 6):
        if (r := limpio(p, .25)): d[2].append([1, r, 'prado', MARCA])
    for p in sin_huecos(base.intersection(caja[k].buffer(20)), 60):
        if (r := limpio(p, .5)): datos[k]['q'].append(r)
    for p in sin_huecos(agua.intersection(caja[k]), 2):
        if (r := limpio(p, .15)): d[2].append([3, r, 'humedal', MARCA])
    for p in sin_huecos(monte.intersection(caja[k]), 100):
        if (r := limpio(p, 1)): d[2].append([2, r, 'mapa', MARCA])   # la dibuja el módulo, con el borde fundido
    d[3] += siembra[k]; resumen[k] = (len(json.loads(antes[k])[3]), len(d[3]))
    if json.dumps(d) != antes[k] and not MIRAR:
        RUTAS[k].write_bytes(gzip.compress(json.dumps(d, separators=(',', ':'), ensure_ascii=False).encode(), compresslevel=9, mtime=0))

# --- Catálogo de agua del centro ---
f = RAIZ/'dist/aguaDatos.js'; texto = f.read_text(); i = texto.index('{'); catalogo = json.loads(texto[i:]); fuera = 0
for k, filas in catalogo.items():
    quedan = []
    for a in filas:
        g = LineString(a[2]) if a[0] else pol(a[2])
        if (g.length and g.intersection(nuestro.buffer(2)).length > .6*g.length) if a[0] else g.representative_point().within(nuestro.buffer(1)): fuera += 1
        else: quedan.append(a)
    catalogo[k] = quedan
if not MIRAR:
    f.write_text(texto[:i]+'{\n'+',\n'.join(json.dumps(k)+':'+json.dumps(v, separators=(',', ':')) for k, v in sorted(catalogo.items()) if v)+'\n}\n')

# --- Aves: garzas en la orilla; patos y tinguas en el agua ---
azar = random.Random(7); aves = []
for p in [p for p in espejos if p.area > 400]:
    n = max(2, round(p.area/2600)); a, b, c, d = p.bounds; hondo = p.buffer(-2)
    for _ in range(n): q = p.exterior.interpolate(azar.random(), normalized=True); aves.append(['garza', round(q.x, 1), round(q.y, 1), round(azar.random()*6.28, 2)])
    for q in range(n*3):
        for _ in range(60):
            x, z = azar.uniform(a, c), azar.uniform(b, d)
            if hondo.contains(Point(x, z)): aves.append([('tingua', 'pato', 'pato')[q % 3], round(x, 1), round(z, 1), round(azar.random()*6.28, 2)]); break

# --- Cerramiento ---
salen = []; ax, bx = T['abierto_x']; vanos = unary_union([Point(e[1], e[2]).buffer(1.6) for e in T['entradas']]+[LineString(T['reja_aula']).buffer(4.5)]+[l.buffer(1.5) for _, l in senderos])
for p in partes(reserva.difference(vias.buffer(.35)).difference(vecinas).difference(puente).buffer(-1.2, join_style='mitre').buffer(1, join_style='mitre'), 3000):
    r = list(p.exterior.simplify(.25).coords); oeste = p.centroid.x < -3100; q = p.buffer(-6).representative_point(); grupos = []
    for a, b in zip(r, r[1:]):
        n = max(1, math.ceil(math.dist(a, b)/25))
        for k in range(n):
            s, t = [(a[0]+(b[0]-a[0])*w/n, a[1]+(b[1]-a[1])*w/n) for w in (k, k+1)]; x, z = (s[0]+t[0])/2, (s[1]+t[1])/2
            c = 'abierto' if oeste and ax < x < bx else 'puas' if abs(z+2575) < 30 and x > -2900 else 'malla'
            if grupos and grupos[-1][0] == c: grupos[-1][1].append(t)
            else: grupos.append([c, [s, t]])
    if len(grupos) > 1 and grupos[0][0] == grupos[-1][0]: grupos[0][1] = grupos[-1][1]+grupos[0][1][1:]; grupos.pop()
    for c, l in grupos:
        if c == 'abierto': continue
        for g in partes(LineString(l).difference(vanos), 1, 'LineString'):
            salen.append({**T['tipo_malla'], **({'concertina': True} if c == 'puas' else {}), 'puntos': [[round(x, 2), round(z, 2)] for x, z in g.simplify(.08).coords], 'dentro': [round(q.x, 1), round(q.y, 1)]})
# La reja blanca del aula ocupa su frente; la malla la busca en las dos puntas.
for p in (T['reja_aula'][0], T['reja_aula'][-1]):
    a = min((q for s in salen for q in (s['puntos'][0], s['puntos'][-1])), key=lambda q: math.dist(p, q)); salen.append({**T['tipo_malla'], 'puntos': [a, p], 'dentro': [-2925, -1530]})
if not MIRAR:
    centro = reserva.representative_point()
    (RAIZ/'source/predios/cerramientos/humedalCordoba.json').write_text(json.dumps({'predio': 'Humedal Córdoba', 'fuente': T['fuente_cierre'], 'dentro': [round(centro.x), round(centro.y)], 'tramos': salen, 'porterias': []}, ensure_ascii=False, indent=1)+'\n')
    J = lambda v: json.dumps(v, separators=(',', ':'), ensure_ascii=False)
    comunes = {'refs': niveles, 'rios': rios, 'senderos': lineas, 'aves': aves, 'entradas': T['entradas'], 'estaciones': T['estaciones'], 'caseta': T['caseta'], 'planta': T['aula'], 'reja': T['reja_aula'], 'barandas': T['barandas']}
    (RAIZ/'dist/humedalCordobaDatos.js').write_text('// Generado por source/humedalCordoba/construir.py. OpenStreetMap (ODbL) y lectura propia de la ortoimagen 2025 (SDP, IDECA, CC BY 4.0).\n'
        + '// refs: puntos cuyo fondo fija el nivel de cada espejo. Por celda, en decímetros: q donde el piso base es pasto, w espejos, o orillas y f plantas flotantes, con el número del espejo; b suelo de bosque. En f y b cada punto trae su sombra, de 0 en el borde a 9.\n'
        + ''.join(f'export const {k}={J(v)}\n' for k, v in comunes.items())+'export const celdas={\n'+',\n'.join(J(k)+':'+J(datos[k]) for k in sorted(datos) if datos[k])+'\n}\n')
print('terreno ha', round(todo.area/1e4, 1), 'espejos', [(round(p.area), round(n, 2)) for p, n in zip(espejos, nivel)], 'río m', round(sum(LineString([q[:2] for q in t]).length for r in rios for t in r['tramos'])), 'flotante ha', round(flota.area/1e4, 2))
print('senderos', Counter(t for t, _ in lineas), 'm', round(sum(LineString(l).length for t, l in lineas)), 'aves', Counter(a[0] for a in aves), 'agua del catálogo retirada', fuera)
print('árboles antes y ahora', resumen, 'total', [sum(v[i] for v in resumen.values()) for i in (0, 1)]); print('especies', cuenta.most_common(18))
emergen = []
for p, y in zip(espejos, nivel):
    a, b, c, d = p.bounds; q = [cota(x, z)+.15 > y for x in np.arange(a, c, 2.5) for z in np.arange(b, d, 2.5) if p.contains(Point(x, z))]; emergen.append(round(100*sum(q)/max(1, len(q))))
print('prado que asoma en cada espejo, %', emergen); print('malla m', round(sum(LineString(s['puntos']).length for s in salen)), 'en', len(salen), 'tramos')
print('celdas', ' '.join(k for k in sorted(datos) if datos[k]))
print('predios dentro', [(i, round(g.centroid.x), round(g.centroid.y), round(g.area)) for i, g in casas if g.centroid.within(reserva)])

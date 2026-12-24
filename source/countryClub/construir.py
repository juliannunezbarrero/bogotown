"""Country Club de Bogotá y Parque El Country: celdas, datos del módulo y cerramiento. Idempotente.

uv run -q --with shapely python source/countryClub/construir.py [--mirar]
Entradas: osm.json (OpenStreetMap, ODbL), trazos.json (hoyos y trazos a mano) y capas.json (leer_orto.py).
1. En las celdas, dentro del club y del parque: quita zonas y árboles anteriores, pone prado, lagos y arboledas
   y siembra cada árbol donde la ortofoto muestra copa, sin pisar juego, vías, edificios ni agua.
2. Escribe dist/countryClubDatos.js, partido por celda y en decímetros.
3. Escribe source/predios/cerramientos/country.json. Después corre node source/predios/cerramientos.mjs.
"""
import gzip, json, math, random, sys
from collections import Counter, defaultdict
from pathlib import Path
from shapely import LineString, MultiPolygon, Point, Polygon, STRtree, box, prepare
from shapely.affinity import rotate, scale, translate
from shapely.ops import unary_union

AQUI = Path(__file__).resolve().parent; RAIZ = AQUI.parents[1]
MIRAR = '--mirar' in sys.argv; TOPE = 330; MARCA = 'country'
osm = json.loads((AQUI/'osm.json').read_text()); T = json.loads((AQUI/'trazos.json').read_text()); capas = json.loads((AQUI/'capas.json').read_text())
VIA = {i: (t, p) for i, t, p in osm['vias']}
CELDAS = [f'{i}_{j}' for i in range(-6, 2) for j in range(-17, -11)]
RUTAS = {k: next((p for d in ('urbana/', '', 'norte/') if (p := RAIZ/f'dist/ciudad/{d}{k}.bin').exists()), None) for k in CELDAS}
ruta = RUTAS.get
CELDAS = [k for k in CELDAS if ruta(k)]
celdas = {k: json.loads(gzip.decompress(ruta(k).read_bytes())) for k in CELDAS}
antes = {k: json.dumps(d) for k, d in celdas.items()}
caja = {k: box(int(k.split('_')[0])*256-128, int(k.split('_')[1])*256-243, int(k.split('_')[0])*256+128, int(k.split('_')[1])*256+13) for k in CELDAS}
celda_de = lambda x, z: f'{math.floor((x+128)/256)}_{math.floor((z+243)/256)}'
m = lambda r: [(x/10, z/10) for x, z in r]
dm = lambda r: [[round(x*10), round(z*10)] for x, z in r]
pol = lambda r: Polygon(r).buffer(0)
via = lambda i: VIA[i][1]


def partes(g, minimo=1.5):
    if g.is_empty:
        return []
    return [p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'Polygon' and p.area >= minimo]


def sin_huecos(g, minimo=1.5):
    """Las zonas y T.ShapeUtils sin huecos: se corta por la mitad de cada uno."""
    sale, pila = [], partes(g, minimo)
    while pila:
        p = pila.pop()
        if not p.interiors:
            sale.append(p); continue
        c = Polygon(p.interiors[0]).centroid; a, b, c1, d = p.bounds
        for q in (box(a-1, b-1, c.x, d+1), box(c.x, b-1, c1+1, d+1)):
            pila += partes(p.intersection(q), minimo)
    return sale


def limpio(p, tol=.12):
    r = dm(list(p.simplify(tol).exterior.coords)[:-1]); s = [q for k, q in enumerate(r) if q != r[k-1]]
    return s if len(s) > 2 else None


club, parque = pol(osm['club']), pol(osm['parque'])
# OSM deja por fuera los galpones y el seto de la Calle 127C, y corta la fila de pesebreras.
ajuste = unary_union([pol(r) for r in T['ajuste_club']]); club = club.union(ajuste); parque = parque.difference(ajuste)
# --- El lindero verdadero: el de OSM cae sobre el andén. Se aparta de las calles y de los vecinos. ---
calles, internas, casas = [], [], []
# La red trae los senderos de recebo del parque como calles con andén y carros: salen, con sus bordillos.
senda = unary_union([LineString(via(i)).buffer(1.5) for i in T['sendas_parque']])
junto = senda.buffer(5).intersection(parque)
for d in celdas.values():
    fuera = [v for v in d[0] if v[2] == 'Vía de servicio' and LineString(m(v[3])).intersection(senda).length > .6*LineString(m(v[3])).length]
    d[0] = [v for v in d[0] if v not in fuera]
    quedan = []
    for r in d[4]:
        l = LineString(m(r)) if len(r) > 1 else None
        if l is None or l.intersection(junto).length < 1:
            quedan.append(r); continue
        resto = l.difference(junto); quedan += [dm(g.coords) for g in getattr(resto, 'geoms', [resto]) if g.length > 1]
    d[4] = quedan
for k, d in celdas.items():
    for v in d[0]:
        l = LineString(m(v[3]))
        (internas if v[2] == 'Vía de servicio' and l.centroid.within(club.buffer(2)) else calles).append(l.buffer(v[0]/100+2.7, cap_style='square', join_style='mitre'))
    for e in d[1]:
        if len(e[3]) > 2:
            casas.append((e[0], pol(m(e[3]))))
    for z in d[2]:
        if z[0] == 7:
            calles.append(LineString(m(z[1])).buffer(1.9))
vecinas = unary_union([g for i, g in casas if not g.centroid.within(club) and not g.centroid.within(parque)]).buffer(.5, join_style='mitre')
terreno = max(partes(club.difference(unary_union(calles)).difference(vecinas).difference(parque).buffer(-.6).buffer(.6)), key=lambda p: p.area)
terreno = Polygon(terreno.exterior).simplify(.35)
prado_parque = max(partes(parque.difference(unary_union(calles)).difference(vecinas).buffer(-.6).buffer(.6)), key=lambda p: p.area)
todo = unary_union([terreno, prado_parque])

# --- Campo de golf ---
agua = unary_union([pol(r) for r in capas['lagos'] if pol(r).area > 1000]+[Point(x, z).buffer(r) for x, z, r in T['fuentes_lago']])
agua = agua.buffer(1.6).buffer(-1.6).simplify(.45)
for a, b, w in T['puentes'][:3]:   # bajo los puentes sigue el agua
    agua = agua.union(LineString([a, b]).buffer(3, cap_style='flat').difference(Point(*a).buffer(3)).difference(Point(*b).buffer(3)))
agua = agua.buffer(.8).buffer(-.8)
elipse = lambda x, z, a, b, r: translate(rotate(scale(Point(0, 0).buffer(1, 10), a, b), r, use_radians=True), x, z)
caminos_osm = unary_union([LineString(via(i)).buffer(3.4) for i, (t, _) in VIA.items() if 'highway' in t])
sede = [pol(r) for r in T['sin_campo']]


def es_arena(p):
    lados = p.minimum_rotated_rectangle.exterior.coords
    a, b = sorted((math.dist(lados[0], lados[1]), math.dist(lados[1], lados[2])))
    return 16 < p.area < 700 and a > 3.2 and b/a < 4.5 and p.area/p.convex_hull.area > .72 and p.intersection(caminos_osm).area < .2*p.area


greens, juego, salidas, banderas, marcas = [], [], [], [], []
for h in T['hoyos']:
    g = pol(via(h['green'])).buffer(1).buffer(-1); greens.append(g); c = g.centroid; banderas.append((c.x, c.y, h['hoyo'], 0 if h['campo'] == 'Fundadores' else 1))
    q0 = h['quiebres'][0] if h['quiebres'] else (c.x, c.y)
    for s in h['salidas']:
        r = pol(via(s)) if isinstance(s, int) else rotate(box(s[0]-s[3]/2, s[1]-s[4]/2, s[0]+s[3]/2, s[1]+s[4]/2), s[2], use_radians=True)
        salidas.append(r); o = r.centroid; L = math.dist((o.x, o.y), q0); marcas.append((o.x, o.y, math.atan2(q0[1]-o.y, q0[0]-o.x)))
    for f in h['calle']:
        if isinstance(f, int):
            juego.append(pol(via(f)).buffer(2.5).buffer(-5).buffer(2.5))
        else:
            tramos = [unary_union([Point(a[0], a[1]).buffer(a[2]), Point(b[0], b[1]).buffer(b[2])]).convex_hull for a, b in zip(f, f[1:])]
            juego.append(unary_union(tramos).buffer(6).buffer(-6))
practica = [elipse(*e) for e in T['practica']]+[pol(via(i)) for i in T['greens_practica']]
verdes = unary_union(greens+practica)
arena = [p for p in map(pol, capas['arena']) if es_arena(p) and p.within(terreno) and not any(p.intersects(s) for s in sede) and not any(p.distance(Point(q)) < 4 for q in T['no_arena']) and p.distance(agua) > .3]
arenas = unary_union(arena).buffer(.4).buffer(-.4).difference(verdes)
duros = unary_union([pol(r) for _, r in T['pisos']]+[LineString(l).buffer(w/2) for _, w, l in T['lineas']]+[LineString(via(i)).buffer(w/2) for i, _, w in T['vias_osm']])
edif = unary_union([pol(e['r']) for e in T['edificios']])
canchas = unary_union([pol(c[1]) for c in T['canchas']]+[pol(c) for c in T['picaderos']])
collar = verdes.buffer(3.4).difference(verdes).difference(arenas).difference(agua.buffer(1.2)).difference(duros)
arenas = arenas.difference(agua.buffer(1))
tees = unary_union(salidas).difference(verdes.buffer(3.4)).difference(duros).difference(agua.buffer(1))
estorba = unary_union([verdes.buffer(3.4), arenas.buffer(.5), agua.buffer(2.2), tees, duros, unary_union(internas)])

datos = defaultdict(lambda: defaultdict(list))


def reparte(clave, g, extra=None, tol=.12, minimo=1.5):
    for k, c in caja.items():
        if g.intersects(c):
            for p in sin_huecos(g.intersection(c), minimo):
                r = limpio(p, tol)
                if r:
                    datos[k][clave].append([extra, r] if extra is not None else r)


# Calles segadas a franjas de 7 m en el sentido de su eje mayor.
hecho = Polygon()
for f in juego:
    f = f.intersection(terreno.buffer(-3)).difference(estorba).difference(hecho); hecho = hecho.union(f)
    if f.is_empty:
        continue
    q = list(f.minimum_rotated_rectangle.exterior.coords); a, b = q[0], q[1]
    if math.dist(q[1], q[2]) > math.dist(a, b):
        a, b = q[1], q[2]
    giro = math.atan2(b[1]-a[1], b[0]-a[0]); c = f.centroid; r = rotate(f, -giro, origin=c, use_radians=True); x0, z0, x1, z1 = r.bounds
    for n in range(math.ceil((z1-z0)/7)):
        reparte('c', rotate(r.intersection(box(x0, z0+7*n, x1, z0+7*n+7)), giro, origin=c, use_radians=True), n % 2)
reparte('k', collar); reparte('g', verdes); reparte('s', tees); reparte('a', arenas, tol=.2)
for x, z, n, campo in banderas:
    datos[celda_de(x, z)]['b'].append([round(x*10), round(z*10), n, campo])
for x, z, a in marcas:
    datos[celda_de(x, z)]['m'].append([round(x*10), round(z*10), round(a, 2)])
# Pisos: el último trazo va encima; se recortan entre sí para que no haya dos láminas juntas.
encima = Polygon(); fuera_piso = unary_union([agua, edif, canchas, unary_union([LineString(m(v[3])).buffer(v[0]/100+.1) for d in celdas.values() for v in d[0]])])
lista = [(c, pol(r)) for c, r in T['pisos']]+[(c, LineString(via(i)).buffer(w/2, join_style='round')) for i, c, w in T['vias_osm']]+[(c, LineString(l).buffer(w/2)) for c, w, l in T['lineas']]
for c, g in reversed(lista):
    reparte('p', g.intersection(todo.buffer(1.5)).difference(encima).difference(fuera_piso), c, .1); encima = encima.union(g)
for clave in ('edificios', 'canchas', 'picaderos', 'objetos'):
    for q in T[clave]:
        r = q['r'] if clave == 'edificios' else q[1] if clave == 'canchas' else q if clave == 'picaderos' else [q[1:3]]
        datos[celda_de(sum(p[0] for p in r)/len(r), sum(p[1] for p in r)/len(r))][clave].append(q)
# Orilla: se guarda como línea, sin los cortes entre celdas.
for p in partes(agua, 50):
    for l in [p.exterior, *p.interiors]:
        for k, c in caja.items():
            for t in getattr(l.intersection(c), 'geoms', [l.intersection(c)]):
                if t.geom_type == 'LineString' and t.length > .5:
                    # El agua queda a la izquierda del avance (dz, -dx apunta a tierra).
                    a, b = t.coords[0], t.coords[1]; L = math.dist(a, b); u = ((a[0]+b[0])/2+(b[1]-a[1])/L*.05, (a[1]+b[1])/2-(b[0]-a[0])/L*.05)
                    r = dm(t.simplify(.3).coords); datos[k]['o'].append(r[::-1] if p.contains(Point(u)) else r)
reparte('q', todo, tol=.3)
for k, c in caja.items():
    if agua.intersects(c):
        reparte_agua = [limpio(p, .1) for p in sin_huecos(agua.intersection(c), 3)]; datos[k]['w'] = [r for r in reparte_agua if r]

# --- Árboles ---
cp = capas['copas']; W = cp['ancho']; plano = bytearray(); v = cp['primero']
for n in cp['rle']:
    plano += bytes([v])*n; v = 1-v
es_copa = lambda x, z: 0 <= int(x-cp['x0']) < W and 0 <= int(z-cp['z0'])*W < len(plano) and plano[int(z-cp['z0'])*W+int(x-cp['x0'])]
prohibido = [(agua, 1.2), (hecho, .4), (verdes, 5), (arenas, 1.6), (tees, 2), (duros, 1), (edif, 2.2), (canchas, 1.6), (unary_union(internas), -1.6)]
prohibido = unary_union([g.buffer(r) for g, r in prohibido]+[p.buffer(1.2) for i, p in casas if p.centroid.within(todo)]
                        + [LineString([a, b]).buffer(w/2+1.5) for a, b, w in T['puentes']]+[Point(q[1], q[2]).buffer(1.6) for q in T['objetos']]+[pol(r) for r in T['sin_arboles']])
apto = todo.buffer(-1.5).difference(prohibido); prepare(apto)
borde = todo.exterior if todo.geom_type == 'Polygon' else unary_union([p.exterior for p in todo.geoms])
calle_viva = unary_union(calles)


def especie(r, g, b, n, copa, x, z):
    """[altura, forma, perfil] según el color y el tamaño de la copa. Perfiles de perfiles_arbolado.py."""
    s = random.Random(round(x*10)*73856093 ^ round(z*10)*19349663); luz = (r+g+b)/3; u = s.random()
    if b > g*.93 and luz > 50: return min(11, 4.5+copa*1.6), 5, 6            # acacia de hoja gris azulada
    if r > g*1.02: p, f, h = ((1, 4, 1.9), (12, 3, 1.6), (6, 5, 1.7))[0 if u < .5 else 1 if u < .75 else 2]   # copa parda
    elif luz < 40: p, f, h = ((13, 7, 2.1), (14, 7, 2.2), (2, 4, 2.5))[0 if u < .45 else 1 if u < .8 else 2]  # verde muy oscuro
    else: p, f, h = ((5, 5, 1.6), (1, 4, 1.9), (2, 4, 2.4), (4, 5, 1.7))[0 if u < .25 else 1 if u < .6 else 2 if u < .8 else 3]
    return max(5, min(21, 4.6+copa*h+s.random()*2)), f, p


rejilla = defaultdict(list); siembra = defaultdict(list)


def cabe(x, z, r):
    i, j = math.floor(x/12), math.floor(z/12)
    return all((x-a)**2+(z-b)**2 >= (.5*(r+s))**2 for u in (-1, 0, 1) for w in (-1, 0, 1) for a, b, s in rejilla[i+u, j+w])


def sembrar(x, z, r, color, copa):
    k = celda_de(x, z)
    if k not in celdas or len(siembra[k]) >= cupo[k] or not apto.contains(Point(x, z)) or not cabe(x, z, r): return
    rejilla[math.floor(x/12), math.floor(z/12)].append((x, z, r)); h, f, p = especie(*color, copa, x, z)
    siembra[k].append([round(x*10), round(z*10), round(h*2)/2, f, p, MARCA])


for k, d in celdas.items():
    d[3] = [a for a in d[3] if not (len(a) > 5 and a[5] == MARCA) and not todo.contains(Point(a[0]/10, a[1]/10))]
    for a in d[3]: rejilla[math.floor(a[0]/120), math.floor(a[1]/120)].append((a[0]/10, a[1]/10, 5))
cupo = {k: TOPE-len(d[3]) for k, d in celdas.items()}
cimas = [a for a in capas['arboles'] if a[2] >= 1.9]
cerca = lambda a: Point(a[0], a[1]).distance(calle_viva)
# Lo de la calle va primero: si una celda llega al tope, lo que falta queda adentro.
for a in sorted(cimas, key=lambda a: (cerca(a) > 14, -a[2], a[0], a[1])):
    sembrar(a[0], a[1], min(9, max(4.2, a[2]*1.75)), a[3:], a[2])
tono = STRtree([Point(a[0], a[1]) for a in capas['arboles']]); azar = random.Random(27); relleno = []
for k in range(len(plano)):
    if plano[k] and azar.random() < .3:
        x, z = cp['x0']+k % W+azar.random(), cp['z0']+k//W+azar.random(); relleno.append((cerca((x, z)) > 14, azar.random(), round(x, 1), round(z, 1)))
for lejos, _, x, z in sorted(relleno):
    a = capas['arboles'][tono.nearest(Point(x, z))]; sembrar(x, z, 5.2 if not lejos else 8, a[3:], max(2.2, min(3.4, a[2])))
# Hileras plantadas que la foto no separa: arbustos del parque junto a la Carrera 12.
for x0, z0, x1, z1, paso, h, f, p in T['hileras']:
    n = int(math.dist((x0, z0), (x1, z1))/paso)
    for q in range(n+1):
        x, z = round(x0+(x1-x0)*q/n, 1), round(z0+(z1-z0)*q/n, 1); k = celda_de(x, z)
        if todo.contains(Point(x, z)) and not duros.buffer(.5).contains(Point(x, z)) and cabe(x, z, 2.2):
            rejilla[math.floor(x/12), math.floor(z/12)].append((x, z, 2.2)); siembra[k].append([round(x*10), round(z*10), h, f, p, MARCA])

# --- Zonas ---
muestra = [box(cp['x0']+u*4, cp['z0']+w*4, cp['x0']+u*4+4, cp['z0']+w*4+4) for w in range(len(plano)//W//4) for u in range(W//4)
           if sum(plano[(w*4+q)*W+u*4+s] for q in (0, 2) for s in (0, 2)) > 2]
monte = unary_union(muestra).buffer(3).buffer(-5.5).buffer(2.5).intersection(todo.buffer(-.5))
monte = monte.difference(unary_union([hecho.buffer(1), verdes.buffer(5), arenas.buffer(1.5), agua.buffer(2), tees.buffer(1.5), duros.buffer(.4), edif.buffer(1), canchas.buffer(1), unary_union(internas)]))
zanja = unary_union([LineString(l).buffer(14) for l in T['zanjas']]); sin_zanja = terreno.buffer(-1).difference(zanja)


def sin_drenes(z):
    """Las quebradas del mapa que cruzan greens y no existen en la ortofoto salen del predio."""
    if z[0] != 9 or len(z[1]) < 2 or LineString(m(z[1])).intersection(sin_zanja).length < 1: return [z]
    resto = LineString(m(z[1])).difference(sin_zanja)
    return [[9, dm(g.coords), *z[2:]] for g in getattr(resto, 'geoms', [resto]) if g.length > 1.5]


nuestra = lambda z: len(z) > 2 and z[-1] == MARCA
resumen = {}
for k, d in celdas.items():
    dentro = lambda r: sum(todo.contains(Point(x, z)) for x, z in m(r)) > len(r)*.6
    # Del borde sólo se retira lo que cae casi entero adentro; quebradas y ciclorrutas no se tocan.
    d[2] = [z for z in d[2] if not nuestra(z) and not (z[0] in (1, 2, 3, 4, 5, 6, 8) and dentro(z[1]))]
    d[2] = [y for z in d[2] for y in sin_drenes(z)]
    for p in sin_huecos(todo.intersection(caja[k]).difference(agua), 8):
        r = limpio(p, .3); r and d[2].append([1, r, 'prado', MARCA])
    for r in datos[k].get('w', []): d[2].append([3, r, 'cobertura', MARCA])
    for p in sin_huecos(monte.intersection(caja[k]), 120):
        r = limpio(p, 1.2); r and d[2].append([2, r, MARCA, MARCA])
    d[3] += siembra[k]
    if json.dumps(d) != antes[k]:
        if not MIRAR:
            ruta(k).write_bytes(gzip.compress(json.dumps(d, separators=(',', ':'), ensure_ascii=False).encode(), compresslevel=9, mtime=0))
    if todo.intersects(caja[k]): resumen[k] = (len(json.loads(antes[k])[3]), len(d[3]))

# --- Cerramiento: el contorno del terreno, con un tipo por frente ---
contorno = list(terreno.exterior.coords)[:-1]


def frente(a, b):
    x, z = (a[0]+b[0])/2, (a[1]+b[1])/2; p = Point(x, z)
    if p.distance(parque) < 9 and z > -3815: return 'parque'
    for nombre, r in T['frentes']:
        if pol(r).contains(p): return nombre
    return 'vecinos'


puerta = T['porteria']; vano = Point(puerta['x'], puerta['z']).buffer(puerta['ancho']/2)
tramos = []
for a, b in zip(contorno, contorno[1:]+contorno[:1]):
    if math.dist(a, b) < .02: continue
    cortes = [0]+[t/40 for t in range(1, 40) if math.dist(a, b) > 40]+[1]
    for s, t in zip(cortes, cortes[1:]):
        p, q = [(a[0]+(b[0]-a[0])*u, a[1]+(b[1]-a[1])*u) for u in (s, t)]; f = frente(p, q)
        if tramos and tramos[-1][0] == f: tramos[-1][1].append(q)
        else: tramos.append([f, [p, q]])
if tramos[0][0] == tramos[-1][0] and len(tramos) > 1:
    tramos[0][1] = tramos[-1][1]+tramos[0][1][1:]; tramos.pop()
salen = []
for f, l in tramos:
    resto = LineString(l).simplify(.1).difference(vano)
    for g in getattr(resto, 'geoms', [resto]):
        if g.length > .3: salen.append({**T['tipos'][f], 'puntos': [[round(x, 2), round(z, 2)] for x, z in g.coords]})
for e in T['cercas']:
    salen.append(e)
def frente_parque(a, b):
    p = Point((a[0]+b[0])/2, (a[1]+b[1])/2); return next((n for n, r in T['frentes_parque'] if pol(r).contains(p)), None)


abierto = []; orilla = list(prado_parque.simplify(.3).exterior.coords)
for a, b in zip(orilla, orilla[1:]):
    n = max(1, math.ceil(math.dist(a, b)/4))
    for k in range(n):
        p, q = [(a[0]+(b[0]-a[0])*u/n, a[1]+(b[1]-a[1])*u/n) for u in (k, k+1)]; f = frente_parque(p, q)
        if f and abierto and abierto[-1][0] == f and abierto[-1][1][-1] == p: abierto[-1][1].append(q)
        elif f: abierto.append([f, [p, q]])
for f, l in abierto:
    salen.append({**T['tipos'][f], 'puntos': [[round(x, 2), round(z, 2)] for x, z in LineString(l).simplify(.1).coords], 'dentro': [20, -3560]})
cierre = {'predio': 'Country Club de Bogotá', 'fuente': T['fuente_cierre'], 'dentro': [-560, -4080], 'tramos': salen, 'porterias': T['porterias']}
texto = json.dumps(cierre, ensure_ascii=False, indent=1)
if not MIRAR:
    (RAIZ/'source/predios/cerramientos/country.json').write_text(texto+'\n')
    cuerpo = ',\n'.join(json.dumps(k)+':'+json.dumps(datos[k], separators=(',', ':'), ensure_ascii=False) for k in sorted(datos) if datos[k])
    comunes = {'puentes': T['puentes'], 'chorros': T['chorros'], 'porteria': T['porteria'], 'mallaBolas': T['mallaBolas'], 'propios': T['propios'], 'filas': T['cupos']}
    (RAIZ/'dist/countryClubDatos.js').write_text('// Generado por source/countryClub/construir.py. Trazos de OpenStreetMap (ODbL) y lectura propia de la ortoimagen 2025 (SDP, IDECA, CC BY 4.0).\n'
        + '// Por celda, en decímetros: q predio, c calles segadas, k antegreen, g greens, s salidas, a arena, p pisos, o orillas, b banderas, m marcas de salida.\n'
        + ''.join(f'export const {k}={json.dumps(v, separators=(",", ":"), ensure_ascii=False)}\n' for k, v in comunes.items())+'export const celdas={\n'+cuerpo+'\n}\n')
print('terreno ha', round(terreno.area/1e4, 1), 'parque ha', round(prado_parque.area/1e4, 1), 'lagos m²', round(agua.area), 'arena', len(partes(arenas)), 'calles ha', round(hecho.area/1e4, 1))
print('árboles antes y ahora', resumen, 'total', [sum(v[i] for v in resumen.values()) for i in (0, 1)])
print('cerramiento', [(f, round(LineString(l).length)) for f, l in tramos])

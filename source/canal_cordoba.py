"""Canal Córdoba, de la Calle 153 al puente que sigue al norte de la 163B: secciones hundidas, prado de las orillas y agua vieja.

    uv run -q --with shapely python source/canal_cordoba.py

Lee source/canalCordoba/trazos.json (eje de OSM y anchos medidos en la ortofoto), las celdas urbanas y su
relieve. Escribe dist/canalCordobaDatos.js. No toca las celdas: el agua que traían a ras del suelo la retira
dist/canalCordoba.js al cargarlas.
"""
import array, gzip, json, math
from pathlib import Path
from shapely import union_all, prepare
from shapely.geometry import LineString, Point, Polygon, box

RAIZ = Path(__file__).resolve().parent.parent
CELDAS = RAIZ / "dist/ciudad/urbana"
ANDEN = 2.57
CORRER = 2.05   # lo que se corre al oriente el sardinel de la Carrera 54 para dar cabida a la ciclorruta
SUR = -6015.5   # portal norte del puente de la Calle 153
NORTE = -7046   # puente vecino a la Calle 167: de ahí al norte el agua sigue a ras
ORIENTE, OCCIDENTE = 8.6, 9.2  # del eje al borde superior del talud
PASO = 6
entrada = json.loads((RAIZ / "source/canalCordoba/trazos.json").read_text())

# --- Relieve: el mismo spline de dist/relieve.js ---
paginas = {}
def pagina(u, v):
    if (u, v) not in paginas:
        d = array.array("h", gzip.decompress((CELDAS / f"mdt/{u}_{v}.bin").read_bytes()))
        a = [0.0] * len(d)
        for j in range(103):
            acum = 0
            for i in range(103):
                k = j * 103 + i
                acum += d[k]
                a[k] = acum + (a[k - 103] if j else 0)
        paginas[u, v] = [h / 40 for h in a]
    return paginas[u, v]
def redondo(x): return math.floor(x + 0.5)
def mezcla(a, b, c, d, t):
    return (a + 4*b + c + t*(3*(c - a) + t*(3*(a - 2*b + c) + t*(-a + 3*b - 3*c + d)))) / 6
def altura(x, z):
    u, v = redondo(x / 768), redondo((z + 115) / 768)
    d = pagina(u, v)
    X, Z = x / 8 + 51 - u * 96, (z + 115) / 8 + 51 - v * 96
    i, j = int(X), int(Z)
    f = [mezcla(*d[(j + q) * 103 + i - 1:(j + q) * 103 + i + 3], X - i) for q in (-1, 0, 1, 2)]
    return mezcla(*f, Z - j)

# --- Eje corregido, del nacimiento hacia el sur (sentido de la corriente) ---
def ajuste(z):
    t = entrada["ajuste"]
    for a, b in zip(t, t[1:]):
        if a[0] <= z <= b[0]:
            f = (z - a[0]) / (b[0] - a[0])
            return a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f
    return t[-1][1:] if z > t[-1][0] else t[0][1:]
osm = LineString(entrada["eje"])
def normal(linea, s):
    a, b = linea.interpolate(max(0, s - 6)), linea.interpolate(min(linea.length, s + 6))
    l = a.distance(b)
    return (a.y - b.y) / l, (b.x - a.x) / l  # hacia el occidente
puntos = []
for s in range(0, int(osm.length) + 1, 2):
    p = osm.interpolate(s); nx, nz = normal(osm, s); c, _ = ajuste(p.y)
    puntos.append((p.x - c * nx, p.y - c * nz))
eje = LineString(puntos)

# --- Lo que hay alrededor ---
def m(r): return [(x / 10, z / 10) for x, z in r]
celdas, cerca = {}, eje.buffer(45)
for i in range(-17, -11):
    for j in range(-31, -21):
        f = CELDAS / f"{i}_{j}.bin"
        if f.exists() and cerca.intersects(box(i*256 - 128, j*256 - 243, i*256 + 128, j*256 + 13)):
            celdas[i, j] = json.loads(gzip.decompress(f.read_bytes()))
calzadas, andenes, cruces = [], [], []
for d in celdas.values():
    for v in d[0]:
        if len(v[3]) < 2: continue
        g = LineString(m(v[3])); w = v[0] / 100
        if g.distance(eje) > 45: continue
        calzadas.append(g.buffer(w, cap_style="flat"))
        andenes.append(g.buffer(w + ANDEN, cap_style="flat" if g.crosses(eje) else "round"))
        if g.crosses(eje): cruces.append(g.buffer(w + ANDEN + .25))
        # Al sur de la 163B el sardinel oriental de la 54 va corrido.
        if v[2] == "Carrera 54" and all(z > -6740 for _, z in g.coords): andenes.append(g.buffer(w + ANDEN + CORRER))
anden, cruce, calzada = union_all(andenes), union_all(cruces), union_all(calzadas)
prepare(anden)

# --- Muestras cada metro ---
N = int(eje.length)
def libre(x, z, nx, nz):
    c = LineString([(x, z), (x + nx * 14, z + nz * 14)]).intersection(anden)
    return 99 if c.is_empty else Point(x, z).distance(c)
muestras = []
for s in range(N + 1):
    p = eje.interpolate(s); nx, nz = normal(eje, s)
    abierto = p.y < SUR and not cruce.contains(p)
    a, b = (min(q, libre(p.x, p.y, g * nx, g * nz) - .35) if abierto else q for g, q in ((-1, ORIENTE), (1, OCCIDENTE)))
    muestras.append([p.x, p.y, nx, nz, a, b, abierto and min(a, b) > 4.6])
# Sale de debajo del puente del norte y muere bajo la 153.
ini = next(k for k, q in enumerate(muestras) if q[1] > NORTE)
fin = next(k for k, q in enumerate(muestras) if q[1] > SUR + 22)
muestras = muestras[ini:fin + 1]; N = len(muestras) - 1
def rachas():
    a = 0
    for k in range(1, N + 2):
        if k > N or muestras[k][6] != muestras[a][6]:
            yield a, k - 1, muestras[a][6]
            a = k
lista = list(rachas())
for a, b, v in lista:
    if not v: continue
    for c in (4, 5):
        w = [q[c] for q in muestras[a:b + 1]]
        bajo = [min(w[max(0, k - 6):k + 7]) for k in range(len(w))]
        for k in range(len(w)):
            t = bajo[max(0, k - 6):k + 7]
            muestras[a + k][c] = sum(t) / len(t)
for a, b, v in lista:
    if v: continue
    A = muestras[a - 1] if a else muestras[b + 1]
    B = muestras[b + 1] if b < N else A
    for k in range(a, b + 1):
        t = (k - a + 1) / (b - a + 2)
        for c in (4, 5): muestras[k][c] = A[c] + (B[c] - A[c]) * t

# --- Cota del agua: sigue el terreno suavizado, de 2,5 a 3,7 m bajo la orilla más baja ---
orilla = [min(altura(q[0] + w * q[2], q[1] + w * q[3]) for w in (-q[4], 0, q[5])) for q in muestras]
def suave(v, r): return [sum(v[max(0, k - r):k + r + 1]) / len(v[max(0, k - r):k + r + 1]) for k in range(len(v))]
base = suave(suave(orilla, 50), 50)
agua = [min(h - 2.5, max(h - 3.7, b - 3)) for h, b in zip(orilla, base)]
bajo = [min(agua[max(0, k - 8):k + 9]) for k in range(N + 1)]
agua = [min(h - 2.5, a) for h, a in zip(orilla, suave(bajo, 8))]

# --- Perfiles por celda ---
def perfil(k):
    x, z, nx, nz, a, b, _ = muestras[k]
    return [round(x, 2), round(z, 2), round(nx, 4), round(nz, 4), round(a, 2), round(b, 2), round(agua[k], 2), round(ajuste(z)[1], 2)]
filas, contornos = {}, []
for n, (a, b, v) in enumerate(lista):
    a, b = (a, b) if v else (max(0, a - 1), min(N, b + 1))
    cortes = max(1, math.ceil((b - a) / PASO))
    ks = sorted({a + round((b - a) * t / cortes) for t in range(cortes + 1)})
    ps = [perfil(k) for k in ks]
    if v: contornos.append(Polygon([(p[0] - p[4]*p[2], p[1] - p[4]*p[3]) for p in ps] + [(p[0] + p[5]*p[2], p[1] + p[5]*p[3]) for p in reversed(ps)]).buffer(0))
    print("abierto" if v else "cubierto", b - a, "m", ps[0][:2], ps[-1][:2], "orillas", min(p[4] for p in ps), min(p[5] for p in ps))
    ultima = None
    for t, (p, q) in enumerate(zip(ps, ps[1:])):
        celda = (math.floor(((p[0] + q[0]) / 2 + 128) / 256), math.floor(((p[1] + q[1]) / 2 + 243) / 256))
        if celda != ultima:
            fila = {"fase": ks[t], "abierto": v, "puentes": [bool(v and t == 0 and n == 1), False], "topes": [t == 0 and n == 0, False], "perfiles": [p]}
            filas.setdefault(f"{celda[0]}_{celda[1]}", []).append(fila)
            ultima = celda
        fila["perfiles"].append(q)
        if t == len(ps) - 2: fila["topes"][1] = n == len(lista) - 1

# --- Prado de las orillas y contorno del agua, partidos por celda; agua y bosque viejos que se retiran ---
corredor = LineString([q[:2] for q in muestras]).buffer(24, cap_style="flat")
corredor = corredor.intersection(box(-4000, NORTE, -3000, SUR + .5))
# Al oriente llega hasta el cerco del Carmel; al norte de la 163B, hasta el andén de la otra calzada.
club = Polygon([(-3584, -6734.1), (-3314.1, -6134.4), (-3299.4, -6094.9), (-3269.6, -6025.8), (-3000, -6025), (-3000, -6760), (-3480, -6761)])
verde = corredor.difference(anden.buffer(-.12)).difference(club)
lados = [p for p in getattr(verde, "geoms", [verde]) if p.intersects(eje) and p.area > 200]
verde = union_all(lados)
salida = {"viejas": {}, "zanjas": {}, "prados": {}, "hilos": {}}
def trozos(g, marco):
    c = g.intersection(marco)
    for p in getattr(c, "geoms", [c]):
        if p.geom_type == "Polygon" and p.area > 3: yield p
for (i, j), d in sorted(celdas.items()):
    marco, id = box(i*256 - 128, j*256 - 243, i*256 + 128, j*256 + 13), f"{i}_{j}"
    for z in d[2]:
        if z[0] == 9:
            g = LineString(m(z[1]))
            if g.hausdorff_distance(osm.intersection(marco)) > 6 and not g.within(osm.buffer(5)): continue
            if not g.intersects(corredor): continue
            salida["viejas"].setdefault(id, []).append([9, *z[1][0]])
            for y0, y1 in ((-9999, NORTE + 8), (SUR + 1, 0)):
                q = g.intersection(box(-4000, y0, -3000, y1))
                if not q.is_empty: salida["hilos"].setdefault(id, []).append([[round(x, 1), round(y, 1)] for x, y in q.coords])
        elif z[0] in (2, 3) and len(z) < 3 and len(z[1]) > 2:
            p = Polygon(m(z[1])).buffer(0)
            if p.area and p.intersection(corredor).area > .8 * p.area and p.distance(eje) < 9: salida["viejas"].setdefault(id, []).append([z[0], *z[1][0]])
    for clave, g in (("zanjas", union_all(contornos)), ("prados", verde)):
        for p in trozos(g, marco):
            r = [[round(x, 1), round(z, 1)] for x, z in p.simplify(.12).exterior.coords[:-1]]
            salida[clave].setdefault(id, []).append([q for k, q in enumerate(r) if q != r[k - 1]])
def js(v): return json.dumps(v, separators=(",", ":"))
(RAIZ / "dist/canalCordobaDatos.js").write_text(
    "// Generado por source/canal_cordoba.py con datos de OpenStreetMap (ODbL) y la ortofoto distrital 2025. Metros del juego.\n"
    "// perfiles: [x, z, normalX, normalZ, orilla oriental, orilla occidental, cota absoluta del agua, semiancho del lecho]\n"
    "export const tramos=" + js(filas) + "\n"
    "// Zonas de la celda que se retiran: [tipo, x, z] del primer punto, en decímetros.\n"
    "export const viejas=" + js(salida["viejas"]) + "\n"
    "// Hilo de agua que sigue a ras al sur de la 153.\n"
    "export const hilos=" + js(salida["hilos"]) + "\n"
    "export const zanjas=" + js(salida["zanjas"]) + "\n"
    "export const prados=" + js(salida["prados"]) + "\n")
print({k: {c: len(v) for c, v in d.items()} for k, d in salida.items()}, "hondura", round(min(h - a for h, a in zip(orilla, agua)), 2), round(max(h - a for h, a in zip(orilla, agua)), 2))

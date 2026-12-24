"""Canal Comuneros en el separador de la Calle 6, de la Carrera 25 a la 38: escribe dist/calle6Canal.js.

    uv run -q --with shapely python source/calle6/canal.py

Mismo método y mismos perfiles que source/canal_san_francisco.py, que dibuja dist/canalSanFrancisco.js. Lee canal.json (eje de
OSM), las celdas urbanas y su relieve. No cambia celdas: dist/calle6.js las corrige al abrirlas.
Al oriente de la 34 el relieve ya trae la zanja: el corte llega hasta donde el talud alcanza el borde. Al occidente el terreno
es plano y la zanja se abre con ocho metros a cada lado.
"""
import array, gzip, json, math, re
from pathlib import Path
from shapely import union_all, prepare
from shapely.geometry import LineString, Point, Polygon, box

RAIZ = Path(__file__).resolve().parent.parent.parent
CELDAS = RAIZ / "dist/ciudad/urbana"
ANDEN, MINIMO, PASO = 3.0, 1.95, 6
entrada = json.loads((RAIZ / "source/calle6/canal.json").read_text())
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

eje = LineString(entrada["eje"])
celdas = {}
for i in range(-9, 1):
    for j in range(34, 39):
        f = CELDAS / f"{i}_{j}.bin"
        if f.exists(): celdas[i, j] = json.loads(gzip.decompress(f.read_bytes()))
def m(r): return [(x / 10, z / 10) for x, z in r]
estorbos, avenida = [], []
for d in celdas.values():
    for v in d[0]:
        if len(v[3]) > 1 and not (len(v) > 6 and abs(v[6] or 0) >= 1):
            g = LineString(m(v[3]))
            if g.distance(eje) < 45:
                estorbos.append(g.buffer(v[0] / 100 + ANDEN, cap_style=2, join_style=1))
                if v[2] == "Avenida Calle 6": avenida.append(g)
    for z in d[2]:
        if z[0] in (6, 7, 8) and len(z[1]) > 1:
            g = LineString(m(z[1]))
            if g.distance(eje) < 40: estorbos.append(g.buffer({6: .87, 7: 1.18, 8: 2.45}[z[0]] + .4))
    for p in d[1]:
        if len(p[3]) > 2:
            g = Polygon(m(p[3])).buffer(0)
            if g.distance(eje) < 25: estorbos.append(g.buffer(.6))
# Las estaciones pasan por encima de la orilla: la zanja va entre los dos andenes.
for l in (RAIZ / "dist/plantaTM.js").read_text().splitlines():
    if l.startswith('{"id":7201'):
        for _, r, *_ in json.loads(re.sub(r",\s*$", "", l))["piezas"]:
            if len(r) > 2: estorbos.append(Polygon(r).buffer(.35))
estorbo = union_all(estorbos); prepare(estorbo)
cubiertos = [sorted(eje.project(Point(p)) for p in c) for c in entrada["cubierto"]]
# Termina bajo la calzada sur, en la Carrera 38: de ahí al río sigue fuera de la avenida.
total = min(eje.project(p) for g in avenida for q in [eje.intersection(g)] if not q.is_empty for p in getattr(q, "geoms", [q]) if p.x < -1800)
N = int(total)
def normal(s):
    a, b = eje.interpolate(max(0, s - 4)), eje.interpolate(min(total, s + 4))
    l = a.distance(b)
    return (a.y - b.y) / l, (b.x - a.x) / l
muestras = []
for s in range(N + 1):
    p = eje.interpolate(s); nx, nz = normal(s); lados = []
    fondo = min(altura(p.x + w*nx, p.y + w*nz) for w in range(-5, 6))
    for signo in (-1, 1):
        c = LineString([(p.x, p.y), (p.x + signo*nx*20, p.y + signo*nz*20)]).intersection(estorbo)
        libre = 99 if c.is_empty else Point(p.x, p.y).distance(c)
        h = [altura(p.x + signo*nx*w, p.y + signo*nz*w) for w in range(0, 21)]
        borde = max(h)
        # Donde el relieve trae la zanja, hasta casi llegar al borde; donde es plano, ocho metros.
        real = next(w for w in range(21) if h[w] >= borde - .35) if borde - fondo > 1.6 else 8
        lados.append((min(14, max(5, real)), libre))
    abierto = not any(a - .5 <= s <= b + .5 for a, b in cubiertos) and s > 1 and all(l >= MINIMO for _, l in lados)
    muestras.append([p.x, p.y, nx, nz, min(lados[0]), min(lados[1]), abierto])
def rachas():
    a = 0
    for k in range(1, N + 2):
        if k > N or muestras[k][6] != muestras[a][6]:
            yield a, k - 1, muestras[a][6]; a = k
for valor, corto in ((True, 9), (False, 3)):
    for a, b, v in list(rachas()):
        if v == valor and b - a < corto and (valor or not any(estorbo.contains(Point(q[:2])) for q in muestras[a:b + 1])):
            for q in muestras[a:b + 1]: q[6] = not valor
lista = list(rachas())
for a, b, v in lista:
    if not v: continue
    for c in (4, 5):
        w = [q[c] for q in muestras[a:b + 1]]
        bajo = [min(w[max(0, k - 5):k + 6]) for k in range(len(w))]
        for k in range(len(w)):
            t = bajo[max(0, k - 5):k + 6]; muestras[a + k][c] = sum(t) / len(t)
for n, (a, b, v) in enumerate(lista):
    if v: continue
    A = muestras[a - 1] if a else muestras[b + 1]
    B = muestras[b + 1] if b < N else A
    for k in range(a, b + 1):
        t = (k - a + 1) / (b - a + 2)
        for c in (4, 5): muestras[k][c] = A[c] + (B[c] - A[c]) * t
# Cota del agua: 2,3 a 4,2 m bajo la orilla más baja, y nunca por encima del fondo que trae el relieve.
orilla = [min(altura(q[0] + w*q[2], q[1] + w*q[3]) for w in (-q[4], q[5])) for q in muestras]
lecho = [min(altura(q[0] + w*q[2], q[1] + w*q[3]) for w in (-3, 0, 3)) for q in muestras]
def suave(v, r): return [sum(v[max(0, k - r):k + r + 1]) / len(v[max(0, k - r):k + r + 1]) for k in range(len(v))]
base = suave(suave(orilla, 60), 60)
agua = [min(h - 2.3, max(h - 4.4, b - 3), f - .3 if h - f > 1.6 else 99) for h, b, f in zip(orilla, base, lecho)]
bajo = [min(agua[max(0, k - 8):k + 9]) for k in range(N + 1)]
agua = [min(h - 2.3, a) for h, a in zip(orilla, suave(bajo, 8))]
for k in range(1, N + 1): agua[k] = min(agua[k], agua[k - 1])  # corre hacia el occidente: nunca sube
filas, contornos = {}, {}
def perfil(k):
    x, z, nx, nz, a, b, _ = muestras[k]
    return [round(x, 2), round(z, 2), round(nx, 4), round(nz, 4), round(a, 2), round(b, 2), round(agua[k], 2)]
for n, (a, b, v) in enumerate(lista):
    a, b = (a, b) if v else (max(0, a - 1), min(N, b + 1))
    partes = max(1, math.ceil((b - a) / PASO))
    ks = sorted({a + round((b - a) * t / partes) for t in range(partes + 1)}); ps = [perfil(k) for k in ks]
    if v:
        g = Polygon([(p[0] - p[4]*p[2], p[1] - p[4]*p[3]) for p in ps] + [(p[0] + p[5]*p[2], p[1] + p[5]*p[3]) for p in reversed(ps)]).buffer(0)
        for (i, j) in celdas:
            q = g.intersection(box(i*256 - 128, j*256 - 243, i*256 + 128, j*256 + 13))
            for r in getattr(q, "geoms", [q]):
                if r.geom_type == "Polygon" and r.area > 3:
                    contornos.setdefault(f"{i}_{j}", []).append([[round(x, 1), round(z, 1)] for x, z in list(r.simplify(.05).exterior.coords)[:-1]])
    ultima = None
    for t, (p, q) in enumerate(zip(ps, ps[1:])):
        celda = (math.floor(((p[0] + q[0]) / 2 + 128) / 256), math.floor(((p[1] + q[1]) / 2 + 243) / 256))
        if celda != ultima:
            fila = {"fase": ks[t], "abierto": v, "puentes": [bool(v and t == 0), False], "topes": [t == 0 and n == 0, False], "perfiles": [p]}
            filas.setdefault(f"{celda[0]}_{celda[1]}", []).append(fila); ultima = celda
        fila["perfiles"].append(q)
        if t == len(ps) - 2:
            fila["puentes"][1] = bool(v); fila["topes"][1] = n == len(lista) - 1
# Agua a ras que ya traían las celdas: se cambia por la zanja; lo que sigue al sur de la avenida se conserva.
vieja, queda = {}, {}
from shapely.ops import substring
faja = substring(eje, 0, total).buffer(17, cap_style=2)
for (i, j), d in celdas.items():
    for z in d[2]:
        if z[0] not in (3, 9) or len(z) > 2 and z[2]: continue
        g = Polygon(m(z[1])).buffer(0) if z[0] == 3 else LineString(m(z[1]))
        if g.is_empty or not g.intersects(faja) or g.distance(eje) > 6: continue
        c = f"{i}_{j}"; vieja.setdefault(c, []).append([z[0], z[1][0][0], z[1][0][1]])
        r = g.difference(faja)
        for q in getattr(r, "geoms", [r]):
            if q.is_empty or (q.area < 12 if z[0] == 3 else q.length < 4): continue
            queda.setdefault(c, []).append([z[0], [[round(x, 1), round(y, 1)] for x, y in (list(q.exterior.coords)[:-1] if z[0] == 3 else q.coords)]])
J = lambda v: json.dumps(v, separators=(",", ":"))
(RAIZ / "dist/calle6Canal.js").write_text(
    "// Lo escribe source/calle6/canal.py con datos de OpenStreetMap (ODbL): no editar aquí. Metros del juego.\n"
    "// perfiles: [x, z, normalX, normalZ, semiancho izquierdo, semiancho derecho, cota absoluta del agua]\n"
    f"export const tramosComuneros={J(filas)}\n// Zanja abierta, por celda.\nexport const zanjas={J(contornos)}\n// Agua a ras que se retira: tipo y primer punto, en decímetros. Y lo que queda de ella al sur de la avenida.\nexport const aguaVieja={J(vieja)}\nexport const aguaQueda={J(queda)}\n")
print(f"{total:.0f} m,", sum(b - a for a, b, v in lista if v), "m abiertos;", " ".join(filas))
for a, b, v in lista: print("abierto " if v else "cubierto", a, b, [round(c) for c in muestras[a][:2]], "semi", [round(min(q[c] for q in muestras[a:b+1]),1) for c in (4,5)], [round(max(q[c] for q in muestras[a:b+1]),1) for c in (4,5)], "agua", round(agua[a],1), round(agua[b],1), "orilla", round(orilla[a],1), round(orilla[b],1))

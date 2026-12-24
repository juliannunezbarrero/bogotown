"""Canal San Francisco: secciones hundidas y zonas de agua de las celdas.

    uv run -q --with shapely python source/canal_san_francisco.py

Lee source/canal_san_francisco.json (eje y túnel de OSM, orillas de OSM ya recortadas), las celdas
urbanas y su relieve. Escribe dist/canalSanFranciscoDatos.js y, en las celdas, cambia el agua que
iba a ras del suelo (zonas 3 y 9 del canal) por el contorno de cada tramo abierto con la malla
'canal': sirve al mapa y a la colisión; el cauce lo dibuja dist/canalSanFrancisco.js.
Idempotente: una segunda pasada no cambia nada.
"""
import array, bisect, gzip, json, math
from pathlib import Path
from shapely import union_all, prepare
from shapely.geometry import LineString, Point, Polygon, box

RAIZ = Path(__file__).resolve().parent.parent
CELDAS = RAIZ / "dist/ciudad/urbana"
ANDEN = 3.3  # del borde de la calzada a la baranda: andén de 2,57 m más bordillo
MINIMO = 3.2  # semiancho por debajo del cual el canal pasa cubierto
PASO = 6
entrada = json.loads((RAIZ / "source/canal_san_francisco.json").read_text())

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

# --- Eje completo, de oriente a occidente (sentido de la corriente) ---
vias = {int(k): v for k, v in entrada["vias"].items()}
puntos = vias[383534042] + vias[383534044][1:] + vias[25445980][1:]
eje = LineString(puntos)
s_tunel = sorted(eje.project(Point(p)) for p in (vias[entrada["tunel"]][0], vias[entrada["tunel"]][-1]))
orillas = union_all([Polygon(r).buffer(0) for r in entrada["orillas"]])

celdas = {}
cerca = eje.buffer(40)
for i in range(-30, -6):
    for j in range(18, 28):
        f = CELDAS / f"{i}_{j}.bin"
        if f.exists() and cerca.intersects(box(i*256 - 128, j*256 - 243, i*256 + 128, j*256 + 13)):
            celdas[i, j] = json.loads(gzip.decompress(f.read_bytes()))
def m(r): return [(x / 10, z / 10) for x, z in r]
estorbos, calzadas, rios = [], [], []
for d in celdas.values():
    for v in d[0]:
        if len(v[3]) > 1 and not (len(v) > 6 and abs(v[6] or 0) >= 1):
            g = LineString(m(v[3]))
            if g.distance(eje) < 40:
                calzadas.append(g.buffer(v[0] / 100))
                estorbos.append(g.buffer(v[0] / 100 + ANDEN))
    for z in d[2]:
        if z[0] in (6, 7, 8) and len(z[1]) > 1:
            g = LineString(m(z[1]))
            if g.distance(eje) < 40: estorbos.append(g.buffer({6: .87, 7: 1.18, 8: 2.45}[z[0]] + .4))
        elif z[0] == 10 and len(z[1]) > 1: rios.append(LineString(m(z[1])).buffer(12))
    for p in d[1]:
        if len(p[3]) > 2:
            g = Polygon(m(p[3])).buffer(0)
            if g.distance(eje) < 25: estorbos.append(g.buffer(.6))
estorbo, rio, calzada = union_all(estorbos), union_all(rios), union_all(calzadas)
prepare(estorbo); prepare(calzada)
# El canal termina donde llega al río.
boca = eje.intersection(rio)
total = eje.length if boca.is_empty else min(eje.project(Point(p)) for g in getattr(boca, "geoms", [boca]) for p in g.coords)

# --- Muestras cada metro: normal suavizada, orilla real y espacio libre ---
N = int(total)
def normal(s):
    a, b = eje.interpolate(max(0, s - 4)), eje.interpolate(min(total, s + 4))
    l = a.distance(b)
    return (a.y - b.y) / l, (b.x - a.x) / l
def alcance(x, z, nx, nz, g, dentro):
    rayo = LineString([(x, z), (x + nx * 12, z + nz * 12)])
    c = rayo.intersection(g)
    if c.is_empty: return None
    if dentro: return max(Point(x, z).distance(Point(p)) for q in getattr(c, "geoms", [c]) for p in q.coords)
    return Point(x, z).distance(c)
muestras = []
for s in range(N + 1):
    p = eje.interpolate(s); nx, nz = normal(s)
    lados = []
    for signo in (-1, 1):
        real = alcance(p.x, p.y, signo * nx, signo * nz, orillas, True) or 6.5
        real = min(8.5, max(5, real))
        libre = alcance(p.x, p.y, signo * nx, signo * nz, estorbo, False)
        lados.append((real, 99 if libre is None else libre))
    abierto = not s_tunel[0] <= s <= s_tunel[1] and all(l >= max(MINIMO, .6 * r) for r, l in lados)
    muestras.append([p.x, p.y, nx, nz, min(lados[0]), min(lados[1]), abierto])
# Tramos abiertos o cubiertos demasiado cortos.
def rachas():
    a = 0
    for k in range(1, N + 2):
        if k > N or muestras[k][6] != muestras[a][6]:
            yield a, k - 1, muestras[a][6]
            a = k
for valor, corto in ((True, 7), (False, 3)):
    for a, b, v in list(rachas()):
        # Cubrir siempre se puede; abrir sólo si de verdad no hay nada encima.
        if v == valor and b - a < corto and (valor or not any(estorbo.contains(Point(q[:2])) for q in muestras[a:b + 1])):
            for q in muestras[a:b + 1]: q[6] = not valor
lista = [r for r in rachas()]
# El mínimo y luego el promedio en la misma ventana: nunca supera el espacio libre.
for a, b, v in lista:
    if not v: continue
    for c in (4, 5):
        w = [q[c] for q in muestras[a:b + 1]]
        bajo = [min(w[max(0, k - 5):k + 6]) for k in range(len(w))]
        for k in range(len(w)):
            t = bajo[max(0, k - 5):k + 6]
            muestras[a + k][c] = sum(t) / len(t)
for n, (a, b, v) in enumerate(lista):  # bajo un puente, de portal a portal
    if v: continue
    A = muestras[a - 1] if a else muestras[b + 1]
    B = muestras[b + 1] if b < N else A
    for k in range(a, b + 1):
        t = (k - a + 1) / (b - a + 2)
        for c in (4, 5): muestras[k][c] = A[c] + (B[c] - A[c]) * t

# --- Cota del agua: sigue el terreno suavizado, siempre de 2,3 a 4,2 m bajo la orilla más baja ---
orilla = [min(altura(q[0] + w * q[2], q[1] + w * q[3]) for w in (-q[4], 0, q[5])) for q in muestras]
def suave(v, r): return [sum(v[max(0, k - r):k + r + 1]) / len(v[max(0, k - r):k + r + 1]) for k in range(len(v))]
base = suave(suave(orilla, 60), 60)
agua = [min(h - 2.3, max(h - 4.2, b - 2.9)) for h, b in zip(orilla, base)]
bajo = [min(agua[max(0, k - 8):k + 9]) for k in range(N + 1)]
agua = [min(h - 2.3, a) for h, a in zip(orilla, suave(bajo, 8))]

# --- Perfiles y salida por celda ---
filas, contornos = {}, []
def perfil(k):
    x, z, nx, nz, a, b, _ = muestras[k]
    return [round(x, 2), round(z, 2), round(nx, 4), round(nz, 4), round(a, 2), round(b, 2), round(agua[k], 2)]
abiertos = 0
for n, (a, b, v) in enumerate(lista):
    # Los tramos cubiertos llegan hasta los portales de sus vecinos.
    a, b = (a, b) if v else (max(0, a - 1), min(N, b + 1))
    cortes = max(1, math.ceil((b - a) / PASO))
    ks = sorted({a + round((b - a) * t / cortes) for t in range(cortes + 1)})
    ps = [perfil(k) for k in ks]
    if v:
        abiertos += b - a
        contornos.append(Polygon([(p[0] - p[4]*p[2], p[1] - p[4]*p[3]) for p in ps] + [(p[0] + p[5]*p[2], p[1] + p[5]*p[3]) for p in reversed(ps)]).buffer(0))
    ultima = None
    for t, (p, q) in enumerate(zip(ps, ps[1:])):
        celda = (math.floor(((p[0] + q[0]) / 2 + 128) / 256), math.floor(((p[1] + q[1]) / 2 + 243) / 256))
        if celda != ultima:
            # puentes: baranda en el primero y en el último perfil. topes: extremos del canal.
            fila = {"fase": ks[t], "abierto": v, "puentes": [bool(v and t == 0 and n), False], "topes": [t == 0 and n == 0, False], "perfiles": [p]}
            filas.setdefault(f"{celda[0]}_{celda[1]}", []).append(fila)
            ultima = celda
        fila["perfiles"].append(q)
        if t == len(ps) - 2:
            fila["puentes"][1] = bool(v and n < len(lista) - 1)
            fila["topes"][1] = n == len(lista) - 1
(RAIZ / "dist/canalSanFranciscoDatos.js").write_text(
    "// Generado por source/canal_san_francisco.py con datos de OpenStreetMap (ODbL). Metros del juego.\n"
    "// perfiles: [x, z, normalX, normalZ, semiancho izquierdo, semiancho derecho, cota absoluta del agua]\n"
    "export const tramosSanFrancisco=" + json.dumps(filas, separators=(",", ":")) + "\n")

# --- Celdas: quitar el agua a ras y los árboles del cauce, poner los contornos ---
eje4, cauce = eje.buffer(4), union_all(contornos)
cambiadas = []
for (i, j), d in celdas.items():
    def sobra(z):
        if len(z) > 2: return z[0] == 3 and z[2] == "canal"
        if z[0] == 9: return LineString(m(z[1])).within(eje4)
        if z[0] != 3: return False
        p = Polygon(m(z[1])).buffer(0)
        return p.intersection(orillas.buffer(1)).area > .5 * p.area
    marco = box(i*256 - 128, j*256 - 243, i*256 + 128, j*256 + 13)
    zonas = [z for z in d[2] if not sobra(z)]
    for c in contornos:
        g = c.intersection(marco)
        for p in getattr(g, "geoms", [g]):
            if p.geom_type == "Polygon" and p.area > 3:
                r = [[round(x * 10), round(z * 10)] for x, z in p.exterior.coords[:-1]]
                zonas.append([3, [q for k, q in enumerate(r) if q != r[k - 1]], "canal"])
    arboles = [a for a in d[3] if not cauce.contains(Point(a[0] / 10, a[1] / 10))]
    if zonas == d[2] and arboles == d[3]: continue
    print(f"{i}_{j}", "zonas", len(d[2]), "->", len(zonas), "árboles fuera", len(d[3]) - len(arboles))
    d[2], d[3] = zonas, arboles
    (CELDAS / f"{i}_{j}.bin").write_bytes(gzip.compress(json.dumps(d, separators=(",", ":"), ensure_ascii=False).encode(), 9, mtime=0))
    cambiadas.append(f"{i}_{j}")
print(f"{total:.0f} m de canal, {abiertos} m abiertos, celdas con canal: {' '.join(filas)}")
print("celdas cambiadas:", " ".join(cambiadas) or "ninguna")
for a, b, v in lista: print("abierto " if v else "cubierto", a, b, *(round(c, 1) for c in muestras[a][:2] + muestras[a][4:6]), "agua", round(agua[a], 2), "orilla", round(orilla[a], 2))

"""Generar el mobiliario de 20 parques a partir de osm.json y la ciudad empaquetada.
Ejecutar desde la raíz del proyecto con python3 source/parques.py /ruta/osm.json
"""

import csv, gzip, json, math, random, sys
from collections import defaultdict
from pathlib import Path
from shapely import Polygon, Point, LineString, STRtree, union_all
from shapely.ops import nearest_points

nombres = """Parque El Virrey
Parque Lineal 92
Parque Chico Norte 2-3
Parque de México
Parque Gardel
Parque John Prieto
Parque El Japón
Parque Calle 98 Carrera 14
Parque Los Rosales
Parque Chicó Oriental
Parque Urbanización Los Pinos
Parque La Castellana
Parque de la Cabrera
Parque Navarra
Parque Santa Ana
Parque Público Santa Sofía
Parque Alcázares
Parque Molinos Norte
Parque El Chicó
Parque Urbanización Polo Club Centro Cívico""".splitlines()
ways, nodes = json.loads(Path(sys.argv[1]).read_text())
partes = defaultdict(list)
equipamiento = []
for t, r in ways:
    k = t.get("leisure")
    if len(r) < 4:
        continue
    if k == "park" and t.get("name") in nombres:
        partes[t["name"]].append(Polygon(r).buffer(0))
    if k in ["playground", "fitness_station", "pitch"]:
        equipamiento.append((k, Polygon(r).buffer(0), t.get("sport")))
for t, r in nodes:
    k = t.get("leisure")
    if k in ["playground", "fitness_station"]:
        equipamiento.append((k, Point(r).buffer(4), t.get("sport")))
calles = []
margenes = []
caminos = []
arboles = []


def obst(g, m):
    if g.is_empty:
        return
    calles.append(g)
    margenes.append(m)


def metros(r):
    return [(x * 0.1, z * 0.1) for x, z in r]


base = Path("dist/ciudad")
for f in sorted(base.glob("*_*.bin")):
    if not f.stem.replace("-", "").replace("_", "").isdigit():
        continue
    vias, predios, zonas, bosque, bordes = json.loads(gzip.decompress(f.read_bytes()))[
        :5
    ]
    for w, _, _, r, *_ in vias:
        obst(LineString(metros(r)), w / 100 + 2.15)
    for _, _, _, r, _ in predios:
        obst(Polygon(metros(r)).buffer(0), 0.55)
    for x, z, *_ in bosque:
        arboles.append(Point(x * 0.1, z * 0.1))
    for r in bordes:
        obst(LineString(metros(r)), 1.86)
    for k, r in zonas:
        if k in (3, 4):
            obst(Polygon(metros(r)).buffer(0), 0.32)
        if k in (6, 7, 8, 9, 10):
            l = LineString(metros(r))
            obst(l, {6: 1.55, 7: 1.93, 8: 3.2, 9: 6.1, 10: 7.6}[k])
            if k < 9:
                caminos.append(l)
indices = STRtree(calles)
verde = STRtree(arboles)
pasos = STRtree(caminos)
radios = dict(
    banca=1.05, mesa=1.8, cesta=0.4, luz=0.6, bici=1.6, juego=2.6, gym=1.6, arco=1.8
)
datos = defaultdict(list)
registro = []
ocupados = []
for i, n in enumerate(nombres):
    rng = random.Random(9407 + i)
    parque = union_all(partes[n])
    assert parque.area > 1000, n
    piezas = (
        [parque]
        if parque.geom_type == "Polygon"
        else sorted(parque.geoms, key=lambda p: -p.area)
    )
    zonas = [
        (k, g)
        for k, g, s in equipamiento
        if parque.contains(g.representative_point()) and k != "pitch"
    ]
    plan = [
        "banca",
        "cesta",
        "luz",
        "banca",
        "bici",
        "banca",
        "mesa",
        "cesta",
        "luz",
        "banca",
        "bici",
        "mesa",
        "banca",
    ]
    plan = plan[: (7 if parque.area < 3500 else 10 if parque.area < 9000 else 13)]
    if n == "Parque El Virrey":
        # Corredor lineal de 1.5 km. Refuerzo espaciado de estancia y servicios
        # junto a los paseos, sin entrar al cauce, ciclorruta, árboles ni pasos.
        # Las ubicaciones se resuelven con el muestreador de seguridad abajo.
        plan *= 2
        plan += ["banca"] * 12 + ["cesta"] * 8 + ["luz"] * 8 + ["bici"] * 4
    elif n == "Parque Lineal 92":
        plan *= 2
    tareas = [("juego" if k == "playground" else "gym", g) for k, g in zonas] + [
        (t, None) for t in plan
    ]
    inicio = len(registro)
    for j, (tipo, g) in enumerate(tareas):
        r = radios[tipo] + 0.08
        mejores = []
        for intento in range(240):
            area = g if g is not None else piezas[(j + intento // 80) % len(piezas)]
            x0, z0, x1, z1 = area.bounds
            x, z = round(rng.uniform(x0, x1), 2), round(rng.uniform(z0, z1), 2)
            p = Point(x, z)
            if (
                not area.contains(p)
                or not parque.contains(p)
                or parque.boundary.distance(p) < r
            ):
                continue
            if any(
                (x - X) ** 2 + (z - Z) ** 2 < (r + R + 1.25) ** 2
                for X, Z, R in ocupados
            ):
                continue
            if verde.query(p, predicate="dwithin", distance=r + 0.5).size:
                continue
            if any(
                calles[h].distance(p) < r + margenes[h]
                for h in indices.query(p, predicate="dwithin", distance=r + 13)
            ):
                continue
            senda = caminos[pasos.nearest(p)]
            q = nearest_points(p, senda)[1]
            giro = math.atan2(x - q.x, q.y - z)
            # Orientamos los asientos hacia el paseo, sin ocupar su sección.
            mejores.append(
                (
                    abs(q.distance(p) - r - 2.3) + rng.random() * 1.7,
                    x,
                    z,
                    round(giro, 4),
                )
            )
            if len(mejores) > 10:
                break
        if not mejores:
            continue
        _, x, z, a = min(mejores)
        sector = f"{math.floor((x+128)/256)}_{math.floor((z+243)/256)}"
        assert (
            abs(x) < 2900
            and abs(z + 115) < 2900
            and (base / (sector + ".bin")).exists()
        )
        ocupados.append((x, z, r))
        datos[sector].append([tipo, x, z, a, rng.randrange(4)])
        registro.append(
            [
                n,
                sector,
                tipo,
                x,
                z,
                round(parque.boundary.distance(Point(x, z)), 3),
                "zona OSM" if g is not None else "estimada",
            ]
        )
    print(n, len(registro) - inicio, [k for k, _ in zonas])
    assert len(registro) - inicio >= 4, n
# Los faroles del Virrey siguen sus senderos en farolesVirrey.js. Filtrar
# al final mantiene estable el muestreo aleatorio de los otros parques.
def sustituido(parque, sector, tipo, x, z, *_):
    # La cesta estimada en el interior del CAI se sustituye en la plaza.
    return parque == "Parque El Virrey" and (tipo == "luz" or (tipo, x, z) == ("cesta", 75.07, 454.4))

for parque, sector, tipo, x, z, *_ in registro:
    if sustituido(parque, sector, tipo, x, z):
        datos[sector] = [p for p in datos[sector] if p[:3] != [tipo, x, z]]
registro = [p for p in registro if not sustituido(*p)]
Path("dist/parquesDatos.js").write_text(
    "// Generado por source/parques.py. Coordenadas en metros, orientación en radianes.\nexport const parquesDatos={\n"
    + ",\n".join(
        json.dumps(k) + ":" + json.dumps(v, separators=(",", ":"))
        for k, v in sorted(datos.items())
    )
    + "\n}\n"
)
with open("source/parques.tsv", "w") as f:
    w = csv.writer(f, delimiter="\t", lineterminator="\n")
    w.writerow(
        ["Parque", "Sector", "Tipo", "X", "Z", "Margen al borde (m)", "Ubicación"]
    )
    w.writerows(registro)

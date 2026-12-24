"""Cobertura global de las aceras del nivel cercano (NumPy, Shapely 2 y Node).
Ejecutar python3 source/prueba_andenes.py o pasar la ruta de detalle generada con
node source/extraer_andenes.mjs directorio detalle.json para repetir la medición.
Los solapes se buscan después de unir el inventario de las 529 celdas.
"""
import json
from pathlib import Path
import subprocess
import sys
import tempfile

import numpy as np
import shapely as geo


def leer():
    if len(sys.argv) > 1:
        return json.loads(Path(sys.argv[1]).read_text())
    with tempfile.TemporaryDirectory() as carpeta:
        detalle = Path(carpeta) / 'detalle.json'
        extraer = Path(__file__).with_name('extraer_andenes.mjs')
        subprocess.run(['node', extraer, carpeta, detalle], check=True)
        # Simular el paso por el nivel de detalle 0 antes del cercano.
        lejos = Path(carpeta) / 'desde_lejos'
        subprocess.run(['node', extraer, lejos, '--desde-lejos'], check=True)
        for entrega in lejos.glob('*.json'):
            assert entrega.read_bytes() == (Path(carpeta)/entrega.name).read_bytes(), entrega.name
        return json.loads(detalle.read_text())


datos = leer()
assert len(datos) == len({(d['i'], d['j']) for d in datos}) == 529


def todos(nombre):
    return [p for d in datos for p in d[nombre]]


def validar(p):
    # Los contornos de fuente pueden tener puntos repetidos. Las losas
    # generadas se verifican por separado y deben ser válidas sin reparar.
    mal = ~geo.is_valid(p)
    p[mal] = geo.buffer(p[mal], 0)
    return p


def area(nombre):
    return validar(geo.polygons(np.array(todos(nombre))))


def rect(x, z, ancho, fondo, angulo):
    u, v = np.cos(angulo), np.sin(angulo)
    return [(x + u*a - v*b, z + v*a + u*b)
            for a in (-ancho/2, ancho/2)
            for b in ((-fondo/2, fondo/2) if a < 0 else (fondo/2, -fondo/2))]


def acceso(x, z, u, v, w, largo, giro, garaje):
    def punto(a, b):
        return x + a*u + b*v, z + a*v - b*u
    return [punto(-w, 0), punto(w, 0), punto(w, largo+w*giro), punto(-w, largo-w*giro)]


def colisiones(elementos, zonas, umbral=None):
    i, j = geo.STRtree(zonas).query(elementos, 'intersects')
    if umbral is not None:
        i = i[geo.area(geo.intersection(elementos[i], zonas[j])) > umbral]
    return np.unique(i)


def comprobar(nombre, valor, maximo=0):
    print(f'{nombre} {valor}')
    assert valor <= maximo, (nombre, valor, maximo)


def revisar_juntas(q, losas, edificios):
    # El extremo del bordillo se sitúa 2 cm hacia la calzada. Reconstruir
    # la junta al nivel de la línea de referencia y muestrear la cuña entre
    # ambos extremos posteriores. Se descartan juntas cubiertas por terceros.
    a, b, c, d = q.transpose(1, 0, 2)
    inicio = a + (d-a)*(.02/2.59)
    fin = b + (c-b)*(.02/2.59)

    def clave(p):
        x, z = np.rint(p*1000).astype(np.int64).T
        return x*10_000_000 + z

    _, i, j = np.intersect1d(clave(fin), clave(inicio), return_indices=True)
    casos = np.linalg.norm(c[i]-d[j], axis=1) > .05
    i, j = i[casos], j[casos]
    cunas = geo.polygons(np.stack([fin[i], c[i], d[j]], axis=1))
    centros = geo.centroid(cunas)
    libres = np.ones(len(cunas), bool)
    for capas in (losas, edificios):
        libres[colisiones(centros, capas)] = False
    print('Área aproximada de cuñas en m²', round(geo.area(cunas[libres]).sum(), 2))
    return int(libres.sum())


q = np.array(todos('losas'))
losas = geo.polygons(q)
assert len(losas) == 335633
comprobar('Losas inválidas', (~geo.is_valid(losas)).sum())
comprobar('Losas invertidas', (~geo.is_ccw(geo.get_exterior_ring(losas))).sum())
edificios = validar(np.array([geo.Polygon(p) for _, p in todos('predios') if len(p) >= 3]))
entradas = validar(geo.polygons([acceso(*a) for a in todos('accesos')]))
postes = geo.points(np.array(todos('postes'))[:, :2])
bancos = geo.polygons([rect(*b) for b in todos('bancos')])
marcos = geo.polygons(np.array(todos('alcorques'))[:, :, [0, 2]])
arboles, origen = np.array(todos('arboles')), np.array(todos('origen'))
troncos = geo.points(arboles[:, :2])
assert (len(edificios), len(entradas), len(postes), len(troncos)) == (39000, 18522, 15665, 76797)
assert len(bancos) >= 6049  # 5 listones por banca o un asiento de paradero.
assert len(marcos) >= 10113 and len(todos('pasos')) == 2412
assert np.array_equal(arboles[:, 2:], origen[:, 2:])
recorrido = np.linalg.norm(arboles[:, :2]-origen[:, :2], axis=1)
# Reubicaciones anteriores de dos ejemplares de la entrada del GNB.
manuales = {(76.9, 300.2, 76.9, 298.55), (82.2, 300.9, 82.24, 298.45)}
assert {(*a[:2], *b[:2]) for a, b in zip(origen, arboles)
        if a[3] >= 3 and not np.array_equal(a, b)} == manuales
assert recorrido.max() <= 2.51
comprobar('Accesos dentro de muros', len(colisiones(entradas, edificios, .03)))
comprobar('Postes dentro de muros', len(colisiones(postes, edificios)), 9)
comprobar('Listones o asientos dentro de muros', len(colisiones(bancos, edificios, .01)), 1)
comprobar('Alcorques dentro de muros', len(colisiones(marcos, edificios, .01)))
ciclos = [geo.LineString(p) for p in todos('ciclos') if len(p) > 1]
comprobar('Alcorques sobre ciclorrutas', len(colisiones(marcos, geo.buffer(ciclos, 1.17), .01)))
for nombre, maximo in [('entradas', 0), ('garajes', 0), ('rampas', 39), ('tactiles', 6)]:
    zonas = area(nombre)
    for tipo, objetos, tolerancia in [('postes', postes, None), ('marcos', marcos, .01), ('bancas', bancos, .01)]:
        comprobar(f'{nombre} con {tipo}', len(colisiones(objetos, zonas, tolerancia)))
    tocados = colisiones(troncos, zonas)
    comprobar(f'{nombre} con troncos', len(tocados), maximo)
    assert np.all(arboles[tocados, 3] >= 3)
# La cebra incluye la llegada de 1,80 m a cada lado de la calzada.
pasos = geo.polygons([rect(x, z, 2.34, 2*w+3.6, a) for x, z, a, w in todos('pasos')])
tocados = colisiones(troncos, pasos)
comprobar('Troncos en llegadas de cebra', len(tocados), 43)
comprobar('De ellos sintéticos', (arboles[tocados, 3] < 3).sum(), 1)
comprobar('Cuñas expuestas estimadas', revisar_juntas(q, losas, edificios), 319)

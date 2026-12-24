"""Inventario de las manzanas de Catastro y la geometría base de Bogotown.

python3 source/auditar_manzanas.py RUTA_CITY [--detalles detalles.csv]
Requiere Shapely >= 2.1 y NumPy. Alcance, origen, proyección y archivos
blocks*.json de UAECD según alcance.py. El CSV conserva MANCODIGO como texto
de nueve posiciones. Los centros son centroides del recorte en metros X,Z.

Las calles se infieren por proximidad y paralelismo con los ejes del juego.
anden_m mide bordillos base de las teselas, sin duplicar cruces ni sumar
tramos dibujados a mano. Un frente es una arista señalada en el binario,
y locales cuenta posiciones base de escaparates. En el núcleo se añaden
las huellas del barrio por identificador, sin repetir plantas superiores.
El arbolado incluye relleno y censo, con el subconjunto JBB en otra columna.
verde_m2 mide parques y zonas verdes identificadas en las teselas, recortadas
a la manzana y sin superposición. Los detalles de antejardín se leen de la
novena lista si existe. --detalles permite reemplazarlos con una simulación
en CSV (x,z,tipo). Árboles, locales y detalles se asignan al bloque más
cercano hasta 6 m y las huellas hasta 2 m. Lo no asignado se informa aparte.
No se cuentan retoques en tiempo de ejecución ni detalles manuales en JS.

Los avisos indican dónde revisar el inventario. Un cero puede corresponder
a un parque, una ladera o un tramo artesanal. La tabla no mide parecido con
fotografías ni certifica ausencia de elementos en la ciudad real.
"""
import argparse
import csv
import gzip
import json
import math
import re
from collections import Counter, defaultdict
from pathlib import Path

import numpy as np
import shapely as sh

from alcance import MUNDO, manzanas

RAIZ = Path(__file__).resolve().parents[1]
DIST = RAIZ / 'dist'
CENTRO = sh.union_all([sh.box(-97, -235, 102, 6), sh.box(94, -142.55, 176, -134.65),
                      sh.box(-41, 0, -33, 18)])


def poligonos(geo):
    if geo.geom_type == 'Polygon':
        return geo
    return sh.union_all([p for p in sh.get_parts(geo) if p.geom_type in ('Polygon', 'MultiPolygon')])


def leer_mapa():
    datos = [[] for _ in range(8)]
    items = defaultdict(list)
    for i in range(-11, 12):
        for j in range(-11, 12):
            archivo = DIST / 'ciudad' / f'{i}_{j}.bin'
            d = json.loads(gzip.decompress(archivo.read_bytes()))
            if len(d) not in (8, 9):
                raise ValueError(archivo)
            for total, trozos in zip(datos, d):
                total.extend(trozos)
            if len(d) == 9:
                for a, b, dx, dz, h, tipo in d[8]:
                    # Desplazar el punto medio del borde media profundidad.
                    f = h*.05 / math.hypot(dx, dz)
                    x = i*256 + (a+dx*.5)*.01 - dz*f
                    z = j*256 - 115 + (b+dz*.5)*.01 + dx*f
                    nombre = ('losas', 'cesped', 'jardin', 'adoquin')[tipo]
                    items[nombre].append((round(x, 2), round(z, 2)))
    return datos, items


def verde(geos, indice, zonas):
    parques = [sh.make_valid(sh.Polygon(np.asarray(r)/10))
               for t, r in zonas if t in (1, 2) and len(r) >= 3]
    partes = defaultdict(list)
    i, j = indice.query(parques, predicate='intersects')
    for parque, bloque in zip(i, j):
        partes[bloque].append(parques[parque])
    metros = np.zeros(len(geos))
    for bloque, zonas in partes.items():
        metros[bloque] = geos[bloque].intersection(sh.union_all(zonas)).area
    return np.rint(metros).astype(int)


def tramos(lineas, paso):
    """Punto medio, tangente, longitud y origen. Nunca unir líneas distintas."""
    segmentos, duenos = sh.get_parts(sh.segmentize(lineas, paso), return_index=True)
    xy, ids = sh.get_coordinates(segmentos, return_index=True)
    d = np.diff(xy, axis=0)
    largo = np.hypot(d[:, 0], d[:, 1])
    sel = (np.diff(ids) == 0) & (largo > 0)
    return (xy[:-1][sel]+d[sel]*.5, d[sel]/largo[sel, None],
            largo[sel], duenos[ids[:-1][sel]])


def calles(bordes, vias):
    """Filtrar roces de esquinas y calles perpendiculares al frente."""
    centros, uv, largo, bloque = tramos(bordes, 6.)
    traza, anchos, nombres = [], [], []
    for w, _, nombre, puntos, _ in vias:
        for a, b in zip(puntos, puntos[1:]):
            if a == b:
                continue
            traza.append([a, b])
            anchos.append(w/100)
            nombres.append(nombre)
    calle = np.asarray(traza)/10
    ab = calle[:, 1] - calle[:, 0]
    t = ab/np.hypot(ab[:, 0], ab[:, 1])[:, None]
    ejes = sh.STRtree(sh.linestrings(calle))
    puntos = sh.points(centros)
    i, j = ejes.query(puntos, predicate='dwithin', distance=19)
    separacion = np.abs(sh.distance(puntos[i], ejes.geometries[j])-np.asarray(anchos)[j])
    paralelo = np.abs((uv[i]*t[j]).sum(axis=1))
    sel = (separacion <= 8) & (paralelo > .8)
    i, j = i[sel], j[sel]
    orden = np.lexsort((j, separacion[sel]+6*(1-paralelo[sel]), i))
    indices = orden[np.r_[True, np.diff(i[orden]) != 0]]
    peso = [Counter() for _ in bordes]
    for n in indices:
        peso[bloque[i[n]]][nombres[j[n]]] += largo[i[n]]
    return ['|'.join(k for k, v in fila.most_common() if v >= 5) for fila in peso]


def eje(vias, nombre, norte, sur):
    """Interpolar el centro de las calzadas a lo largo del eje Z."""
    g = sh.MultiLineString([np.asarray(r)/10 for _, _, n, r, _ in vias if n == nombre])
    z = np.arange(norte, sur+1, 10.)
    cortes = sh.linestrings(np.stack([np.column_stack([np.full_like(z, x), z])
                                      for x in (-2900, 2900)], axis=1))
    x = sh.get_x(sh.centroid(sh.intersection(cortes, g)))
    ok = np.isfinite(x)
    return lambda alturas: np.interp(alturas, z[ok], x[ok])


def prioridad(vias, x, z):
    # Límites aproximados de la 90 a la 100 y de la 93 a la 94, según
    # los ejes de las dos avenidas. El tramo oriental de la 93 se interrumpe.
    oeste = eje(vias, 'Avenida Carrera 11', -1020, 300)(z)
    este = eje(vias, 'Avenida Carrera 7', -1020, 300)(z)
    zona = (x >= oeste) & (x <= este) & (z >= -1010) & (z <= 292)
    return np.where(zona, np.where((z >= -330) & (z <= 40), '93-94', '90-100'), '')


def asignar(indice, puntos, radio):
    """Un solo dueño por punto. En caso de empate, menor código de manzana."""
    duenio = np.full(len(puntos), -1, dtype=int)
    if len(puntos):
        i, j = indice.query_nearest(puntos, max_distance=radio)
        orden = np.lexsort((j, i))
        claves, primera = np.unique(i[orden], return_index=True)
        duenio[claves] = j[orden[primera]]
    return duenio


def inventario(ruta, detalles):
    codigos, bloques = manzanas(ruta)
    orden = np.argsort(codigos)
    codigos = np.asarray(codigos)[orden]
    originales = np.array([poligonos(g) for g in bloques.geometries[orden]])
    geos = sh.intersection(originales, MUNDO)
    if not np.all(sh.area(geos) > 0):
        raise ValueError('Hay códigos sin área jugable')
    indice = sh.STRtree(geos)
    limites = sh.intersection(sh.boundary(originales), MUNDO)
    x, z = sh.get_coordinates(sh.centroid(geos)).T
    bases, items = leer_mapa()
    vias, predios, zonas, arboles, bordillos, _, locales, _ = bases
    datos = dict(MANCODIGO=codigos, oriente=prioridad(vias, x, z),
                 x_m=x.round(1), z_m=z.round(1), area_m2=np.rint(sh.area(geos)).astype(int),
                 verde_m2=verde(geos, indice, zonas), perimetro_m=sh.length(limites).round(1),
                 calles=calles(limites, vias))
    control = {}

    def agregar(clave, ids, valores=None):
        ok = ids >= 0
        pesos = np.asarray(valores)[ok] if valores is not None else None
        v = np.bincount(ids[ok], weights=pesos, minlength=len(codigos))
        datos[clave] = v if pesos is None else v.round(1)

    def ubicar(clave, pts, radio=6, pesos=None, dentro=None):
        if dentro is None:
            dentro = sh.covers(MUNDO, pts)
        ids = np.full(len(pts), -1, dtype=int)
        ids[dentro] = asignar(indice, pts[dentro], radio)
        valores = np.ones(len(pts)) if pesos is None else pesos
        control[clave] = dict(jugable=round(float(valores[dentro].sum()), 1),
                              sin_asignar=round(float(valores[dentro & (ids < 0)].sum()), 1))
        agregar(clave, ids, pesos)
        return ids

    # El andén sigue el lado positivo de cada bordillo según ciudad.js.
    # Desplazar la consulta 1,2 m hacia él evita asignar el borde opuesto
    # a través de una calzada estrecha. La longitud medida es la del borde.
    bordes = sh.intersection([sh.LineString(np.asarray(b)/10) for b in bordillos], MUNDO)
    p, tang, l, _ = tramos(bordes, 4.)
    if not math.isclose(float(l.sum()), sh.length(bordes).sum()):
        raise ValueError('Error de segmentación en los bordillos')
    muestra = p+1.2*np.column_stack([-tang[:, 1], tang[:, 0]])
    ubicar('anden_m', sh.points(muestra), 5., l, np.ones(len(p), bool))
    # Elementos de calle. Una fila por huella, no por cada nivel de detalle.
    huellas, alturas, longitudes, frentes = [], [], [], []
    for _, h, _, r, f in predios:
        huellas.append(sh.Polygon(np.asarray(r)/10))
        alturas.append(h)
        frentes.append(len(f))
        longitudes.append(sum(math.dist(r[i], r[(i+1) % len(r)]) for i in f)/10)
    ids = ubicar('edificios_bin', sh.point_on_surface(huellas), 2.)
    agregar('frentes_bin', ids, frentes)
    datos['frentes_bin'] = datos['frentes_bin'].astype(int)
    agregar('frente_m', ids, longitudes)
    pisos = np.zeros(len(codigos), dtype=int)
    np.maximum.at(pisos, ids[ids >= 0], np.asarray(alturas)[ids >= 0])

    centro = set(json.loads((DIST/'ciudad'/'nucleo.json').read_bytes()))
    planos = defaultdict(list)
    altos = Counter()
    for clave, bajo, alto, r in json.loads((DIST/'barrio.json').read_bytes())[0]:
        if clave in centro:
            if bajo == 0:
                planos[clave].append(sh.Polygon(r))
            altos[clave] = max(altos[clave], alto)
    c = ubicar('edificios_nucleo', sh.point_on_surface([max(ps, key=lambda p:p.area)
                                                       for ps in planos.values()]), 2.)
    np.maximum.at(pisos, c[c >= 0], np.asarray([altos[k] for k in planos])[c >= 0])
    datos['pisos_max'] = pisos
    a = np.asarray(arboles)
    ids = ubicar('arboles_bin', sh.points(a[:, :2]/10))
    agregar('jbb', ids[a[:, 3] >= 3])
    ubicar('locales_bin', sh.points([(a/10, b/10) for a, b, *_ in locales]))

    if detalles:
        items = defaultdict(list)
        with detalles.open(encoding='utf-8-sig', newline='') as f:
            for fila in csv.DictReader(f):
                tipo = fila['tipo'].strip()
                if not re.fullmatch(r'[\w-]{1,48}', tipo):
                    raise ValueError('Tipo de detalle inválido')
                items[tipo].append((float(fila['x']), float(fila['z'])))
    for tipo, coordenadas in sorted(items.items()):
        ubicar('detalle_'+tipo, sh.points(coordenadas))

    avisos = [list() for _ in geos]
    def marcar(condicion, nombre):
        for i in np.flatnonzero(condicion):
            avisos[i].append(nombre)
    marcar(~sh.covers(MUNDO, originales), 'recorte')
    marcar(sh.intersects(CENTRO, geos) | (datos['edificios_nucleo'] > 0), 'manual')
    marcar(np.asarray(datos['calles']) == '', 'sin_eje')
    marcar(datos['anden_m'] == 0, 'sin_borde')
    marcar(datos['edificios_bin']+datos['edificios_nucleo'] == 0, 'sin_huella')
    marcar((datos['edificios_bin'] > 0) & (datos['frentes_bin'] == 0), 'sin_frente')
    marcar(datos['arboles_bin'] == 0, 'sin_arbol')
    datos['revisar'] = ['|'.join(a) for a in avisos]
    return datos, control


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('ruta', type=Path)
    p.add_argument('--detalles', type=Path)
    p.add_argument('--salida', type=Path, default=Path(__file__).with_name('manzanas.csv'))
    args = p.parse_args()
    datos, control = inventario(args.ruta, args.detalles)
    with args.salida.open('w', newline='', encoding='utf-8') as f:
        csv.writer(f, lineterminator='\n').writerows([datos.keys(), *zip(*datos.values(), strict=True)])
    print(json.dumps(control, ensure_ascii=False))
    for nombre, mascara in [('mapa', np.ones(len(datos['MANCODIGO']), bool)),
                            ('oriente', datos['oriente'] != ''),
                            ('parque', datos['oriente'] == '93-94')]:
        print(nombre, int(mascara.sum()), 'manzanas',
              {k:round(float(v[mascara].sum()), 1) for k, v in datos.items()
               if k in control or k in ('frentes_bin', 'frente_m', 'jbb', 'area_m2', 'verde_m2')})
        print(Counter(a for i in np.flatnonzero(mascara) for a in datos['revisar'][i].split('|') if a))


if __name__ == '__main__':
    main()

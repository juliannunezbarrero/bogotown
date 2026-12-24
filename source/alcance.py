"""Mide la extensión urbana en los ejes locales del juego, con Shapely >= 2.1.

    python3 source/alcance.py ruta/a/city [--detalle]

Entrada: blocks0.json, blocks1.json, ... GeoJSON paginado de UAECD Manzana
https://serviciosgis.catastrobogota.gov.co/arcgis/rest/services/catastro/manzana/MapServer/0/query
Consulta espacial de las cuatro esquinas del área jugable (intersects, WGS84,
MANCODIGO y OBJECTID, orden OBJECTID ASC, 1500 registros/página). Para el
desnivel opcional usa Pillow y las teselas Terrarium de zoom 12 demX_Y.png.
Solo lee datos y escribe el informe JSON en la salida estándar.

Cada corte recto parte del borde del núcleo y termina en el borde jugable.
Se descartan roces menores a 10 m, los códigos ya presentes en el núcleo
y las repeticiones de un mismo código dentro de un corte. Se incluyen parques
y otras manzanas sin edificios. La columna "enteras" además excluye manzanas
recortadas por el borde del mapa. Un corte que sigue una vía puede cruzar
pocas manzanas. No equivale a una ruta peatonal ni a una nota de fidelidad.
"""
import argparse
import json
import math
from pathlib import Path
from statistics import median

from shapely import STRtree, make_valid, transform
from shapely.geometry import LineString, box, shape

MUNDO = box(-2900, -3015, 2900, 2785)
NUCLEO = box(-120, -245, 120, 20)
PASO = 5
CORTE_MINIMO = 10
META = 20


def xy(lon, lat):
    # Misma proyección que map.py, con el eje norte girado hacia la Cra. 16.
    a = (lon + 74.0526848) * 110954
    b = (lat - 4.6771797) * 110585
    return (.889*a - .4579*b).round(2), (-.4579*a - .889*b).round(2)


def manzanas(ruta):
    datos = {}
    pagina = 0
    while True:
        lote = json.loads((ruta / f"blocks{pagina}.json").read_bytes())
        for f in lote["features"]:
            codigo = f["properties"]["MANCODIGO"]
            g = transform(shape(f["geometry"]), xy, interleaved=False)
            if not g.is_valid:
                g = make_valid(g)
            if g.intersects(MUNDO):
                datos[codigo] = g.union(datos[codigo]) if codigo in datos else g
        if not lote.get("properties", {}).get("exceededTransferLimit"):
            break
        pagina += 1
    return list(datos), STRtree(list(datos.values()))


def resumen(valores):
    return dict(minimo=min(valores), mediana=median(valores), maximo=max(valores))


def medir(codigos, indice, previas, enteras, eje, borde, limite, detalle):
    # eje=0 para norte/sur (X constante), eje=1 para occidente/oriente (Z constante).
    lo, hi = int(NUCLEO.bounds[eje]), int(NUCLEO.bounds[eje + 2])

    def corte(t):
        def punto(dist):
            return (t, dist) if eje == 0 else (dist, t)
        linea = LineString([punto(borde), punto(limite)])
        cruces = []
        for i in indice.query(linea, predicate="intersects"):
            if i in previas:
                continue
            tramo = indice.geometries[i].intersection(linea)
            if tramo.length < CORTE_MINIMO:
                continue
            b = tramo.bounds
            entrada = min(abs(b[1-eje] - borde), abs(b[3-eje] - borde))
            cruces.append((entrada, codigos[i], i in enteras))
        cruces.sort()
        fila = dict(transversal_m=t, cruzadas=len(cruces),
                    enteras=sum(completa for _, _, completa in cruces))
        if detalle:
            fila["codigos"] = [codigo for _, codigo, _ in cruces]
        return fila

    cortes = [corte(t) for t in range(lo, hi+1, PASO)]
    informe = dict(eje_fijo="xz"[eje], largo_m=abs(limite-borde), cortes=len(cortes))
    for tipo in ("cruzadas", "enteras"):
        valores = [fila[tipo] for fila in cortes]
        informe[tipo] = dict(**resumen(valores), con_20_o_mas=sum(n >= META for n in valores))
    # Dos cortes de referencia en los cuartos del lado, sin escoger los máximos.
    informe["ejemplos"] = [corte(lo + f*(hi-lo)) for f in (.25, .75)]
    if detalle:
        informe["muestras"] = cortes
    return informe


def ladera(ruta, indice):
    _, z0, x0, z1 = NUCLEO.bounds
    x1 = MUNDO.bounds[2]
    franja = box(x0, z0, x1, z1)
    ultima = max(indice.geometries[i].intersection(franja).bounds[2]
                 for i in indice.query(franja, predicate="intersects"))
    salida = dict(ultima_manzana_x_m=round(ultima, 2),
                  franja_final_sin_manzanas_m=round(x1-ultima, 2))
    # Que se acabe la capa de manzanas no excluye construcciones aisladas.
    teselas = {}

    def altitud(x, z):
        d = .889**2 + .4579**2
        lon = -74.0526848 + (.889*x - .4579*z)/(110954*d)
        lat = 4.6771797 + (-.4579*x - .889*z)/(110585*d)
        u = (lon+180)/360*4096
        v = (1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*4096
        archivo = ruta / f"dem{int(u)}_{int(v)}.png"
        if archivo not in teselas:
            with Image.open(archivo) as img:
                teselas[archivo] = img.convert("RGB")
        r, g, b = teselas[archivo].getpixel((int(u*256)%256, int(v*256)%256))
        return 256*r+g+b/256-32768

    try:
        from PIL import Image
        salida["ascenso_desde_nucleo_m"] = resumen([
            round(altitud(x1, z)-altitud(x0, z)) for z in range(int(z0), int(z1)+1, PASO)
        ])
    except (ImportError, FileNotFoundError):
        salida["ascenso_desde_nucleo_m"] = None
    return salida


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("ruta", type=Path)
    parser.add_argument("--detalle", action="store_true")
    args = parser.parse_args()
    codigos, indice = manzanas(args.ruta)
    previas = set(indice.query(NUCLEO, predicate="intersects"))
    enteras = set(indice.query(MUNDO, predicate="covers"))
    informe = dict(area_km2=MUNDO.area/1e6, manzanas=len(codigos), enteras=len(enteras),
                   nucleo=len(previas), adicionales=len(codigos)-len(previas),
                   paso_m=PASO, minimo_m=CORTE_MINIMO)
    for lado, eje, extremo in [("norte", 0, 1), ("sur", 0, 3),
                               ("occidente", 1, 0), ("oriente", 1, 2)]:
        informe[lado] = medir(codigos, indice, previas, enteras, eje,
                               NUCLEO.bounds[extremo], MUNDO.bounds[extremo], args.detalle)
    informe["ladera_oriental"] = ladera(args.ruta, indice)
    print(json.dumps(informe, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()

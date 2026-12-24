#!/usr/bin/env python3
"""Inventario reproducible, por way ID, de candidatos a desnivel del PBF.

Uso: python3 source/auditar_cruces.py [PBF] [--salida TSV]
La categoría "incluido_por_criterio" significa que supera los filtros de
selección del generador correspondiente; no afirma una coincidencia geométrica
individual cuando el generador une varias ways. Los candidatos peatonales se
marcan "pendiente_cruce" si el extracto no demuestra cruce de vía principal.
"""

import argparse, csv, math, osmium, subprocess, json
from pathlib import Path
from shapely.geometry import LineString, box

ROOT = Path(__file__).resolve().parents[1]
JUGABLE = (-2900, 2900, -3015, 2785)
VEH = {
    "motorway",
    "trunk",
    "primary",
    "secondary",
    "tertiary",
    "residential",
    "unclassified",
    "living_street",
    "service",
    "busway",
}
PEA = {"footway", "steps", "cycleway", "path"}


def xy(lon, lat):
    a = (lon + 74.0526848) * 110954
    b = (lat - 4.6771797) * 110585
    return (0.889 * a - 0.4579 * b, -0.4579 * a - 0.889 * b)


def inside(p):
    x, z = p
    return JUGABLE[0] <= x <= JUGABLE[1] and JUGABLE[2] <= z <= JUGABLE[3]


def reason(t, pts):
    highway = t.get("highway", "")
    bridged = t.get("bridge") in ("yes", "viaduct")
    tunneled = t.get("tunnel") == "yes"
    base = highway.removesuffix("_link")
    if not any(map(inside, pts)):
        return "fuera_area_jugable"
    if not (bridged or tunneled):
        return "sin_etiqueta_bridge_ni_tunnel"
    if bridged and base in VEH:
        if t.get("access") in ("no", "private") or t.get("motor_vehicle") in (
            "no",
            "private",
        ):
            return "excluido_acceso_privado"
        if math.dist(pts[0], pts[-1]) < 8:
            return "excluido_longitud_menor_8m"
        return "incluido_por_criterio_viaductos"
    if bridged and highway in PEA:
        if (
            t.get("access") in ("no", "private")
            or t.get("indoor") == "yes"
            or t.get("covered") == "yes"
        ):
            return "excluido_acceso_interior_o_cubierto"
        if t.get("bridge") not in ("yes", "viaduct") and highway != "steps":
            return "excluido_sin_puente"
        return "pendiente_cruce_pasarelas"
    if tunneled and base in VEH | PEA:
        if t.get("access") in ("no", "private") or t.get("indoor") == "yes":
            return "excluido_acceso_o_interior"
        return "candidato_tunel_revision_geometrica"
    return "excluido_tipo_no_vial_o_no_generado"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument(
        "pbf", nargs="?", type=Path, default=Path("/workspace/work/city/Bogota.osm.pbf")
    )
    ap.add_argument(
        "--salida", type=Path, default=ROOT / "source/inventario_cruces_osm.tsv"
    )
    a = ap.parse_args()
    # El exportador lee exactamente los datos que consume el cliente web.
    raw = subprocess.check_output(
        ["node", str(ROOT / "source/exportar_ejes_cruces.mjs")], cwd=ROOT, text=True
    )
    modelos = []
    for eje in json.loads(raw):
        if len(eje["puntos"]) >= 2:
            try:
                modelos.append((eje["tipo"], eje["nombre"], eje.get("bus",False), LineString(eje["puntos"])))
            except Exception:
                pass
    rows = []

    class H(osmium.SimpleHandler):
        def way(self, w):
            t = dict(w.tags)
            highway = t.get("highway", "")
            if not (t.get("bridge") in ("yes", "viaduct") or t.get("tunnel") == "yes"):
                return
            bridged = t.get("bridge") in ("yes", "viaduct")
            tunneled = t.get("tunnel") == "yes"
            pts = []
            for n in w.nodes:
                if n.location.valid():
                    pts.append(xy(n.lon, n.lat))
            if len(pts) < 2:
                return
            status = reason(t, pts)
            if status == "fuera_area_jugable":
                return
            linea = LineString(pts).intersection(box(JUGABLE[0],JUGABLE[2],JUGABLE[1],JUGABLE[3]))
            if not linea.length:
                return
            largo = linea.length
            mejor = (0.0, math.inf, "", "")
            for tipo, nombre, bus, eje in modelos:
                if t.get("railway") and not tipo.startswith("ferroviario_"):
                    continue
                if not t.get("railway") and tipo.startswith("ferroviario_"):
                    continue
                if tunneled and "inferior" not in tipo and not (highway=="cycleway" and tipo=="peatonal_superficie"):
                    continue
                if tunneled and highway in PEA and not tipo.startswith("peatonal_"):
                    continue
                if tunneled and highway.removesuffix("_link") in VEH and tipo!="vehiculo_inferior":
                    continue
                if bridged and highway.removesuffix("_link") in VEH and tipo != "vehiculo_superior":
                    continue
                if bridged and highway=="construction" and t.get("construction") in VEH and tipo!="vehiculo_superior":
                    continue
                if bridged and highway=="construction" and t.get("construction") in PEA and not tipo.startswith("peatonal_"):
                    continue
                if bridged and tipo=="vehiculo_superior" and bus!=(t.get("name")=="TransMilenio" or t.get("bus")=="designated"):
                    continue
                if bridged and highway in PEA and not tipo.startswith("peatonal_"):
                    continue
                if not (
                    linea.bounds[0] - 12 <= eje.bounds[2]
                    and eje.bounds[0] <= linea.bounds[2] + 12
                    and linea.bounds[1] - 12 <= eje.bounds[3]
                    and eje.bounds[1] <= linea.bounds[3] + 12
                ):
                    continue
                d = linea.distance(eje)
                cobertura = (
                    linea.intersection(eje.buffer(8)).length / largo if largo else 0
                )
                if cobertura > mejor[0] or (cobertura == mejor[0] and d < mejor[1]):
                    mejor = (cobertura, d, tipo, nombre)
            cobertura, dist, tipo_modelo, nombre_modelo = mejor
            if cobertura >= 0.7:
                estado_geo = "representado_geometria"
            elif cobertura >= 0.25:
                estado_geo = "coincidencia_parcial"
            else:
                estado_geo = "sin_coincidencia_geometrica"
            rows.append(
                [
                    w.id,
                    status,
                    estado_geo,
                    tipo_modelo,
                    nombre_modelo,
                    round(cobertura * 100, 1),
                    round(dist, 1) if math.isfinite(dist) else "",
                    highway,
                    t.get("name", ""),
                    t.get("bridge", ""),
                    t.get("tunnel", ""),
                    t.get("layer", ""),
                    t.get("access", ""),
                    round(largo, 1),
                    round(sum(x for x, z in pts) / len(pts), 1),
                    round(sum(z for x, z in pts) / len(pts), 1),
                ]
            )

    H().apply_file(str(a.pbf), locations=True, idx="flex_mem")
    rows.sort(key=lambda r: (r[1], r[0]))
    with a.salida.open("w", newline="") as f:
        w = csv.writer(f, delimiter="\t", lineterminator="\n")
        w.writerow(
            [
                "osm_way_id",
                "clasificacion",
                "estado_geometrico",
                "eje_modelo",
                "nombre_eje",
                "cobertura_en_buffer_8m_pct",
                "distancia_minima_m",
                "highway",
                "nombre",
                "bridge",
                "tunnel",
                "layer",
                "access",
                "longitud_m",
                "x_centroide_aprox",
                "z_centroide_aprox",
            ]
        )
        w.writerows(rows)
    from collections import Counter

    print(
        f"{len(rows)} ways dentro del área; {dict(Counter(r[1] for r in rows))}; informe {a.salida}"
    )


if __name__ == "__main__":
    main()

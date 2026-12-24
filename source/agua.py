"""Extrae una capa hidrográfica OSM simplificada. Uso: python source/agua.py PBF [salida.json]."""

import json, math, sys
from pathlib import Path
import osmium
from shapely.geometry import LineString, Polygon, box
from shapely import STRtree

src = Path(sys.argv[1])
out = (
    Path(sys.argv[2])
    if len(sys.argv) > 2
    else Path(__file__).resolve().parent / "agua.json"
)


def xy(lon, lat):
    a = (lon + 74.0526848) * 110954
    b = (lat - 4.6771797) * 110585
    return (0.889 * a - 0.4579 * b, -0.4579 * a - 0.889 * b)


class Data(osmium.SimpleHandler):
    def __init__(self, roads=None, collect=False):
        super().__init__()
        self.rows = []
        self.roads = roads or []
        self.collect = collect
        self.fountains = []

    def node(self, n):
        t = n.tags
        if not (t.get("amenity") == "fountain" or t.get("man_made") == "water_tower"):
            return
        if not n.location.valid():
            return
        x, z = xy(n.location.lon, n.location.lat)
        if -2900 < x < 2900 and -3015 < z < 2785:
            self.fountains.append(
                {
                    "id": n.id,
                    "kind": "fountain" if t.get("amenity") == "fountain" else "tower",
                    "name": t.get("name", ""),
                    "point": [round(x, 1), round(z, 1)],
                }
            )

    def way(self, w):
        if (
            self.collect
            and w.tags.get("highway")
            and w.tags.get("bridge") not in ("yes", "viaduct")
            and w.tags.get("tunnel") not in ("yes", "culvert")
            and w.tags.get("covered") != "yes"
        ):
            try:
                p = [xy(n.lon, n.lat) for n in w.nodes]
            except (osmium.InvalidLocationError, ValueError):
                p = []
            if len(p) > 1:
                self.roads.append(LineString(p).buffer(2.2, cap_style="flat"))
        if self.collect:
            return
        water = w.tags.get("waterway")
        natural = w.tags.get("natural")
        land = w.tags.get("landuse")
        amenity = w.tags.get("amenity")
        tunnel = w.tags.get("tunnel")
        covered = w.tags.get("covered")
        if tunnel in ("yes", "culvert") or covered == "yes":
            return
        is_closed_area = (
            natural == "water"
            or land in ("reservoir", "basin")
            or water == "riverbank"
            or amenity == "fountain"
        )
        if (
            water not in ("river", "stream", "canal", "ditch", "drain", "riverbank")
            and not is_closed_area
        ):
            return
        try:
            pts = [xy(n.lon, n.lat) for n in w.nodes]
        except (osmium.InvalidLocationError, ValueError):
            return
        if len(pts) < 2:
            return
        clip = box(-2900, -3015, 2900, 2785)
        if is_closed_area:
            if len(pts) < 4 or pts[0] != pts[-1]:
                return
            poly = Polygon(pts)
            if not poly.is_valid:
                poly = poly.buffer(0)
            if poly.is_empty:
                return
            clipped = poly.intersection(clip)
            if clipped.is_empty:
                return
            polygons = (
                [clipped]
                if clipped.geom_type == "Polygon"
                else [
                    p for p in getattr(clipped, "geoms", []) if p.geom_type == "Polygon"
                ]
            )
            for pi, p in enumerate(polygons):
                self.rows.append(
                    {
                        "id": w.id,
                        "name": w.tags.get("name", ""),
                        "kind": "fountain" if amenity == "fountain" else "water",
                        "width": 0,
                        "closed": True,
                        "points": [
                            [round(x, 1), round(z, 1)] for x, z in p.exterior.coords
                        ],
                    }
                )
            return
        line = LineString(pts)
        if not line.is_valid or line.length < 10:
            return
        if not line.intersects(clip):
            return
        line = line.intersection(clip)
        if line.geom_type == "MultiLineString":
            line_parts = list(line.geoms)
        elif line.geom_type == "LineString":
            line_parts = [line]
        else:
            return
        # El Virrey tiene geometría dedicada y detallada en virrey.js; excluir su eje.
        if (
            water
            and line.distance(
                LineString(
                    [
                        (-562.8, 533.6),
                        (-138.5, 489.3),
                        (294.7, 466.5),
                        (655.3, 454.4),
                        (1156.2, 449.5),
                    ]
                )
            )
            < 7
        ):
            return
        # Las vías a nivel cortan el cauce en la calzada; puentes y pasos
        # cubiertos conservan el agua, que pasa a cota inferior en el renderer.
        closed = False
        from shapely.ops import unary_union

        tags = w.tags
        kind = water or "water"
        width = tags.get("width")
        try:
            width = max(1.2, min(18, float(width)))
        except (TypeError, ValueError):
            width = {
                "river": 7,
                "canal": 4,
                "stream": 2.4,
                "ditch": 1.5,
                "drain": 1.2,
                "water": 0,
            }[kind]
        for line_part in line_parts:
            roads = (
                [self.roads[int(i)] for i in tree.query(line_part)]
                if self.roads
                else []
            )
            g = (
                line_part
                if len(roads) == 0
                else line_part.difference(unary_union(roads))
            )
            for part in (
                [g]
                if g.geom_type == "LineString"
                else list(g.geoms) if g.geom_type == "MultiLineString" else []
            ):
                if len(part.coords) > 1 and part.length > 5:
                    self.rows.append(
                        {
                            "id": w.id,
                            "name": tags.get("name", ""),
                            "kind": kind,
                            "width": width,
                            "closed": closed,
                            "points": [
                                [round(x, 1), round(z, 1)] for x, z in part.coords
                            ],
                        }
                    )


roads = Data(collect=True)
roads.apply_file(str(src), locations=True, idx="flex_mem")
tree = STRtree(roads.roads)
d = Data(roads=roads.roads)
d.apply_file(str(src), locations=True, idx="flex_mem")
payload = {"water": d.rows, "sources": d.fountains}
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(payload, separators=(",", ":")))
print(
    f"{len(d.rows)} trazados y {len(d.fountains)} fuentes/tanques -> {out} ({out.stat().st_size} bytes)"
)

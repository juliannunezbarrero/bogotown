"""Regresión del inventario por ID contra el PBF local de referencia."""

import csv, subprocess, tempfile
from pathlib import Path
from auditar_cruces import main
import sys

pbf = Path("/workspace/work/city/Bogota.osm.pbf")
assert pbf.exists(), "El cotejo requiere el PBF usado para este inventario"
with tempfile.TemporaryDirectory() as d:
    sys.argv = ["auditar_cruces.py", str(pbf), "--salida", str(Path(d) / "cruces.tsv")]
    main()
    rows = list(csv.DictReader(open(Path(d) / "cruces.tsv"), delimiter="\t"))
    salida=Path(d)/'revision.tsv'
    subprocess.run([sys.executable,str(Path(__file__).with_name('clasificar_cruces.py')),
                    '--inventario',str(Path(d)/'cruces.tsv'),'--salida',str(salida)],check=True)
    with salida.open() as f:
        revision={r['osm_way_id']:r for r in csv.DictReader(f,delimiter='\t')}
    assert len(revision)==130
ids = {r["osm_way_id"]: r for r in rows}
assert len(ids) == len(rows), "Cada way debe aparecer una sola vez"
esperados = {
    "344770359": "incluido_por_criterio_viaductos",
    "348317873": "incluido_por_criterio_viaductos",
    "89480581": "candidato_tunel_revision_geometrica",
    "1098941282": "candidato_tunel_revision_geometrica",
    "1200734240": "candidato_tunel_revision_geometrica",
    "67833578": "excluido_tipo_no_vial_o_no_generado",
    "369685474": "candidato_tunel_revision_geometrica",
}
for osm_id, clasificacion in esperados.items():
    assert ids[osm_id]["clasificacion"] == clasificacion, (osm_id, ids.get(osm_id))
for osm_id in (
    "89480581",
    "344870184",
    "369685474",
    "1098941282",
    "1200734240",
    "344770359",
    "348317873",
    "89581007",
    "534625482",
):
    assert ids[osm_id]["estado_geometrico"] == "representado_geometria", (
        osm_id,
        ids[osm_id],
    )
    assert float(ids[osm_id]["cobertura_en_buffer_8m_pct"]) >= 99
assert all(int(r["osm_way_id"]) > 0 and float(r["longitud_m"]) > 0 for r in rows)
assert sum(r['cotejo_inicial']=='sin_coincidencia_geometrica' for r in revision.values())==129
assert revision['1074348258']['cotejo_inicial']=='coincidencia_parcial'
assert revision['1074348258']['cotejo_actual']=='sin_coincidencia_geometrica'
assert revision['1074348258']['tratamiento']=='obra_brt_salitre_coincidencia_vecina'
for id,tipo in {'89502459':'vehiculo_inferior','88514793':'peatonal_footway','795757803':'peatonal_inferior',
                '344384216':'peatonal_inferior','188692619':'peatonal_footway',
                '1448325398':'peatonal_superficie','1015822270':'ferroviario_superior'}.items():
    assert ids[id]['eje_modelo']==tipo,(id,ids[id])
    assert float(ids[id]['cobertura_en_buffer_8m_pct'])>=99,(id,ids[id])
print(
    f"{len(rows)} IDs únicos; {len(esperados)} clases estables y 9 coincidencias geométricas comprobadas."
)

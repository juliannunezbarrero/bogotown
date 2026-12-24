# Ajuste del Mazda 3 BM (malla de David_Holiday).
# 1) Las ruedas delanteras vienen giradas (~16 grados): se enderezan y se
#    llevan al mismo eje.
# 2) Tres materiales mezclan piezas de adelante y de atrás: se parten por Y
#    (frente en -Y) para poder darles reglas distintas.
import bmesh, math
from mathutils import Matrix, Vector

objs = {o.name: o for o in bpy.data.objects if o.type == 'MESH' and len(o.data.polygons)}

def puntos(lista):
    return np.vstack([np.array([list(v.co) for v in o.data.vertices]) for o in lista])

# --- 1. ruedas delanteras -------------------------------------------------
def grupo(prefijos):
    return [o for n, o in objs.items() if any(n.startswith(p) for p in prefijos)]

delanteras = {'izq': grupo(['wheel.003_', 'cal.001_']), 'der': grupo(['wheel.004_', 'cal_'])}
centros = {}
for lado, lista in delanteras.items():
    llanta = [o for o in lista if 'Material.018' in o.name]
    P = puntos(llanta)
    c = (P.min(0) + P.max(0)) / 2
    # ángulo que deja la llanta más angosta en X (rueda derecha al frente)
    mejor = None
    for a10 in range(-300, 301):
        a = math.radians(a10 / 10)
        x = (P[:, 0] - c[0]) * math.cos(a) - (P[:, 1] - c[1]) * math.sin(a)
        span = x.max() - x.min()
        if mejor is None or span < mejor[0]:
            mejor = (span, a)
    a = mejor[1]
    M = Matrix.Translation(Vector(c)) @ Matrix.Rotation(a, 4, 'Z') @ Matrix.Translation(Vector(-c))
    for o in lista:
        o.data.transform(M)
    centros[lado] = c
    print('ajuste: rueda', lado, 'girada', round(math.degrees(a), 1), 'grados, ancho', round(mejor[0], 2))
eje_y = (centros['izq'][1] + centros['der'][1]) / 2
for lado, lista in delanteras.items():
    d = Matrix.Translation(Vector((0, eje_y - centros[lado][1], 0)))
    for o in lista:
        o.data.transform(d)

# --- 2. partir por Y ------------------------------------------------------
def partir(nombre, nuevo_del, nuevo_tras):
    o = objs[nombre]
    activar(o)
    bpy.ops.object.mode_set(mode='EDIT')
    b = bmesh.from_edit_mesh(o.data)
    for f in b.faces:
        f.select = f.calc_center_median().y > 0
    bmesh.update_edit_mesh(o.data)
    bpy.ops.mesh.separate(type='SELECTED')
    bpy.ops.object.mode_set(mode='OBJECT')
    tras = [x for x in bpy.context.selected_objects if x is not o][0]
    o.name = nuevo_del
    tras.name = nuevo_tras

partir('object.007_Material.007_0', 'faro_del', 'faro_tras')    # faros y exploradoras / reversa
partir('object.010_shiny_0', 'ala_cromo', 'aro_stop')          # ala cromada del frente / aros de los stops

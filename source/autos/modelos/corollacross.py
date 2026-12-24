# Ajuste de corollacross (Toyota Corolla Cross Hybrid, 2020-2023).
# El emblema de Toyota viene modelado adelante (parrilla) y atrás (portón) en
# tres materiales compartidos con otras piezas: anillos cromados (Chrome1),
# contorno azul de la versión híbrida (HybridBadge) y fondo negro (Grille1 y
# BlackTrims). Aquí se separan las caras dentro del óvalo de cada emblema para
# darles reglas propias sin reducir.
# Coordenadas de Blender de la malla original (metros, Z arriba, frente -Y).
import bmesh
# Centro (x, z) y semiejes (x, z) de cada óvalo, y franja en Y.
EMBLEMAS = [((1.0915, 0.824), (0.085, 0.060), (-1, 0.095)),
            ((1.0910, 1.1235), (0.075, 0.052), (4.44, 9))]

def dentro(c):
    for (cx, cz), (a, b), (y0, y1) in EMBLEMAS:
        if y0 < c.y < y1 and ((c.x - cx) / a) ** 2 + ((c.z - cz) / b) ** 2 < 1:
            return True
    return False

def partir(o, nuevo):
    activar(o)
    bpy.ops.object.mode_set(mode='EDIT')
    bm = bmesh.from_edit_mesh(o.data)
    n = 0
    for f in bm.faces:
        s = dentro(f.calc_center_median())
        f.select_set(s); n += s
    bmesh.update_edit_mesh(o.data)
    if n:
        bpy.ops.mesh.separate(type='SELECTED')
    bpy.ops.object.mode_set(mode='OBJECT')
    for x in [x for x in bpy.context.selected_objects if x != o]:
        x.name = nuevo
    return n

for o in [o for o in bpy.data.objects if o.type == 'MESH' and len(o.data.polygons)]:
    mt = next((s.material.name for s in o.material_slots if s.material), '')
    for clave, nuevo in (('Chrome1', 'emblema_cromo'), ('HybridBadge', 'emblema_azul'),
                         ('Grille1', 'emblema_fondo'), ('BlackTrims', 'emblema_fondo')):
        if clave in mt:
            n = partir(o, nuevo)
            if n:
                print('AJUSTE:', o.name, mt[27:], '->', nuevo, n, 'caras')
            break

# Letras "COROLLA CROSS" del portón (cromo): aparte, para reducirlas poco o
# quitarlas sin tocar el resto del cromo.
def letras(c):
    return c.y > 4.35 and 0.975 < c.z < 1.075 and abs(c.x - 1.091) < 0.5 and not dentro(c)
for o in [o for o in bpy.data.objects if o.type == 'MESH' and len(o.data.polygons)]:
    mt = next((s.material.name for s in o.material_slots if s.material), '')
    if 'Chrome1' not in mt or o.name.startswith('emblema'):
        continue
    activar(o)
    bpy.ops.object.mode_set(mode='EDIT')
    bm = bmesh.from_edit_mesh(o.data)
    n = 0
    for f in bm.faces:
        s = letras(f.calc_center_median()); f.select_set(s); n += s
    bmesh.update_edit_mesh(o.data)
    if n:
        bpy.ops.mesh.separate(type='SELECTED')
    bpy.ops.object.mode_set(mode='OBJECT')
    for x in [x for x in bpy.context.selected_objects if x != o]:
        x.name = 'letras'
    if n:
        print('AJUSTE:', o.name, '-> letras', n, 'caras')

# Tapa plana detrás de la parrilla: tapa los huecos de la rejilla reducida y,
# en el nivel lejano (sin rejilla), la reemplaza.
me = bpy.data.meshes.new('tapa_parrilla')
x0, x1, z0, z1, y = 0.60, 1.58, 0.40, 0.88, 0.13
me.from_pydata([(x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1)], [], [(0, 1, 2, 3)])
tapa = bpy.data.objects.new('tapa_parrilla', me)
bpy.context.scene.collection.objects.link(tapa)

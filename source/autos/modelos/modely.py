# Ajuste del Tesla Model Y (malla de 763468712, 2,4 millones de caras).
# Las luces traen cientos de piezas internas sueltas que la reducción no puede
# colapsar. Se usan solo las micas (superficie limpia) y cada cara de la mica
# toma la clase de la pieza interna más cercana: luz, reversa, direccional o
# carcasa oscura. Las piezas internas las descarta el json.
from mathutils.bvhtree import BVHTree
from mathutils import Matrix, Vector

objs = {o.name: o for o in bpy.data.objects if o.type == 'MESH' and len(o.data.polygons)}

# Proporciones: escalada al largo real (4,751 m), la malla sale 4 % angosta
# (1,85 m de carrocería contra 1,921 m) y 3 % baja (1,57 m contra 1,624 m).
# Se ensancha todo en X y se sube la carrocería (no las ruedas) desde el eje.
from mathutils import Matrix, Vector
ruedas = ('tires', 'wheels', 'brakedsk', 'calipers', 'calipers2', 'alum', 'metal')
eje_z = 0.025
for n, o in objs.items():
    mat = n.split('.')[0].rsplit('_', 1)[0].split('_', 1)[1]
    rueda = mat in ruedas and n.split('_')[0].isdigit() and int(n.split('_')[0]) <= 33
    sz = 1.0 if rueda else 1.033
    M = Matrix.Translation(Vector((0, 0, eje_z))) @ Matrix.Diagonal(Vector((1.04, 1.0, sz, 1.0))) @ Matrix.Translation(Vector((0, 0, -eje_z)))
    o.data.transform(M)

def arbol(prefijos):
    P, T, off = [], [], 0
    for n, o in objs.items():
        if n.split('.')[0] not in prefijos:
            continue
        me = o.data
        V = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', V); V = V.reshape(-1, 3)
        me.calc_loop_triangles()
        F = np.empty(len(me.loop_triangles) * 3, dtype=np.int64); me.loop_triangles.foreach_get('vertices', F)
        P.append(V); T.append(F.reshape(-1, 3) + off); off += len(V)
    P = np.vstack(P); T = np.vstack(T)
    return BVHTree.FromPolygons([tuple(p) for p in P], [tuple(t) for t in T])

def clasificar(micas, clases):
    # Lo que se ve a través de la mica: rayo hacia adentro (contra la normal)
    # desde cada cara; la primera pieza interna que toca da la clase. Si el
    # rayo no toca nada, la pieza más cercana.
    nombres = list(clases)
    for nombre in micas:
        o = objs[nombre]; me = o.data
        C = np.empty(len(me.polygons) * 3); me.polygons.foreach_get('center', C); C = C.reshape(-1, 3)
        N = np.empty(len(me.polygons) * 3); me.polygons.foreach_get('normal', N); N = N.reshape(-1, 3)
        clase = np.zeros(len(C), dtype=np.int32)
        for i, c in enumerate(C):
            d = []
            for k in nombres:
                r = clases[k].ray_cast(Vector(c) + Vector(N[i]) * 1e-4, Vector(-N[i]), 0.03)
                if r[0] is None:
                    r = clases[k].ray_cast(Vector(c) - Vector(N[i]) * 1e-4, Vector(N[i]), 0.03)
                d.append(r[3] if r[0] is not None else 9)
            if min(d) >= 9:
                d = []
                for k in nombres:
                    r = clases[k].find_nearest(c, 0.05)
                    d.append(r[3] if r[0] is not None else 9)
            clase[i] = int(np.argmin(d))
        at = me.attributes.new('clase', 'INT', 'FACE'); at.data.foreach_set('value', clase)
        print('ajuste: mica', nombre, {nombres[j]: int((clase == j).sum()) for j in np.unique(clase)})
        for j in np.unique(clase)[1:]:
            v = np.empty(len(o.data.polygons), dtype=np.int32)
            o.data.attributes['clase'].data.foreach_get('value', v)
            sel = (v == j)
            activar(o)
            bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='DESELECT'); bpy.ops.object.mode_set(mode='OBJECT')
            o.data.polygons.foreach_set('select', sel)
            bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.separate(type='SELECTED'); bpy.ops.object.mode_set(mode='OBJECT')
            nuevo = [x for x in bpy.context.selected_objects if x is not o][0]
            nuevo.name = nombres[j] + '_' + nombre
        o.name = nombres[int(np.unique(clase)[0])] + '_' + nombre

rojo = arbol(['34_chrome_rear_lights_0', '96_chrome_rear_lights_0'])
blanco = arbol(['61_chrome_rear_2_0', '62_chrome_rear_2_0'])
negro = arbol(['35_black2_0', '60_black2_0', '64_black2_0', '65_black2_0'])
clasificar(['40_glass_lights_0', '63_glass_lights_0', '67_glass_lights_0', '94_glass_lights_0'],
           {'stop': rojo, 'reversa': blanco, 'carcasa': negro})

faro = arbol([n + '_chrome_0' for n in ('69', '70', '71', '72', '74', '77', '78', '79', '82', '100')])
direc = arbol(['68_glass_front_lights_0'])
caja = arbol(['73_black_0'])
clasificar(['59_glass_lights_0'], {'farodel': faro, 'direc': direc, 'carcasa': caja})

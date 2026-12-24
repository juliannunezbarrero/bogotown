# Ajuste de la Nissan Navara NP300 D23 (malla SketchUp de David_Holiday).
# 1) Caras dobles: cada cara viene dos veces (frente y reverso, con otro
#    material). El juego pinta a dos caras, así que se deja solo el lado que da
#    al exterior (prueba de rayos, sin contar los vidrios).
# 2) Antena del techo: fuera (sube el alto total).
# 3) La malla trae llantas todo terreno gigantes (radio ~0,72 m) de taco suelto:
#    se quitan los tacos, el rin se encoge alrededor de su centro y se pone una
#    llanta generada de medida real (265/70 R17, radio ~0,40 m).
# 4) Sin los tacos la carrocería queda alta: se baja a 1,80 m (dentro del rango
#    real 1,795-1,84; así se cierra algo el arco de rueda, que es de la versión levantada).
# 6) Emblema de Nissan (aro con barra) en cromo claro, adelante y atrás: el de
#    la malla es oscuro y no se lee.
# 5) La malla es una versión ensanchada (2,0 m en puertas, 2,17 m en los
#    guardafangos traseros): se angosta en X para llevar las puertas a 1,85 m.
import bmesh, math
from mathutils import Vector
from mathutils.bvhtree import BVHTree

def mat(o):
    return o.material_slots[0].material.name if o.material_slots and o.material_slots[0].material else '-'

objs = [o for o in bpy.data.objects if o.type == 'MESH' and len(o.data.polygons)]
VIDRIO = ('vidros__spec', 'glass0__env')

# --- 1. caras dobles --------------------------------------------------------
V, F, dueño = [], [], []
for oi, o in enumerate(objs):
    base = len(V)
    V.extend(v.co.copy() for v in o.data.vertices)
    for p in o.data.polygons:
        dueño.append((oi, p.index))
        F.append([base + i for i in p.vertices])
opaco = [i for i, (oi, _) in enumerate(dueño) if mat(objs[oi]) not in VIDRIO]
arbol = BVHTree.FromPolygons(V, [F[i] for i in opaco])

def abierto(c, n):
    # Rayos en la normal y cuatro inclinados: cuántos salen sin chocar.
    t1 = n.orthogonal().normalized(); t2 = n.cross(t1)
    k = 0
    for d in (n, n + .7 * t1, n - .7 * t1, n + .7 * t2, n - .7 * t2):
        d = d.normalized()
        if arbol.ray_cast(c + n * .05, d, 500)[0] is None:
            k += 1
    return k

clave = {}
for oi, o in enumerate(objs):
    for p in o.data.polygons:
        k = tuple(sorted(tuple(round(c, 1) for c in o.data.vertices[i].co) for i in p.vertices))
        clave.setdefault(k, []).append((oi, p.index))
borrar = {oi: set() for oi in range(len(objs))}
pares = iguales = 0
for k, l in clave.items():
    if len(l) < 2:
        continue
    (oa, pa), (ob, pb) = l[0], l[1]
    A, B = objs[oa].data.polygons[pa], objs[ob].data.polygons[pb]
    if A.normal.dot(B.normal) > 0:
        borrar[ob].add(pb); iguales += 1
        continue
    pares += 1
    sa, sb = abierto(A.center, A.normal), abierto(B.center, B.normal)
    if sa == sb:
        # Empate: el material por defecto de SketchUp (Matte__FFFFF) es el reverso.
        quita_b = mat(objs[ob]) == 'Matte__FFFFF' and mat(objs[oa]) != 'Matte__FFFFF'
        if not quita_b and mat(objs[oa]) == mat(objs[ob]):
            quita_b = True
    else:
        quita_b = sa > sb
    if quita_b:
        borrar[ob].add(pb)
    else:
        borrar[oa].add(pa)
for oi, s in borrar.items():
    if not s:
        continue
    o = objs[oi]
    b = bmesh.new(); b.from_mesh(o.data); b.faces.ensure_lookup_table()
    bmesh.ops.delete(b, geom=[b.faces[i] for i in s], context='FACES')
    b.to_mesh(o.data); b.free(); o.data.update()
print('ajuste: pares dobles', pares, 'iguales', iguales, 'caras quitadas', sum(len(s) for s in borrar.values()))

# --- 2 y 3. antena y ruedas ---------------------------------------------------
YD, YT, ZC = 105.14, -20.49, 13.875          # centros de rueda (unidades de la malla)
XI, XD = -1.11, 67.2                          # centro en X de cada lado
R_TACO = 28.8; R_RIN = 16.5
k_m = cfg['largo'] / 211.39                   # metros por unidad
r_llanta = .40 / k_m                          # 265/70 R17 (cierra un poco el arco)
f = 9.0 / R_RIN                               # rin de ~0,224 m de radio (18")
ancho = .255 / k_m
centros = [(x, y) for x in (XI, XD) for y in (YD, YT)]

def en_rueda(c):
    for x, y in centros:
        if abs(c.x - x) < 6.3 and (c.y - y) ** 2 + (c.z - ZC) ** 2 < 17.3 ** 2:
            return x, y
    return None

for o in [o for o in bpy.data.objects if o.type == 'MESH' and len(o.data.polygons)]:
    m = mat(o)
    if m in ('Color_008', 'Charcoal_1'):
        # Tacos de las llantas: todos los objetos de estos materiales cerca de una rueda.
        P = [v.co for v in o.data.vertices]
        c = sum(P, Vector()) / len(P)
        if any(abs(c.x - x) < 9 and abs(c.y - y) < 32 for x, y in centros):
            bpy.data.objects.remove(o)
            continue
    b = bmesh.new(); b.from_mesh(o.data); b.faces.ensure_lookup_table()
    antena = [fc for fc in b.faces if (lambda c: c.z > 74.6 and 22 < c.x < 45 and -14 < c.y < 14)(fc.calc_center_median())]
    rueda = [fc for fc in b.faces if en_rueda(fc.calc_center_median())]
    if not antena and not rueda:
        b.free(); continue
    if antena:
        bmesh.ops.delete(b, geom=antena, context='FACES')
        b.faces.ensure_lookup_table()
        rueda = [fc for fc in b.faces if en_rueda(fc.calc_center_median())]
    if rueda:
        dup = bmesh.ops.duplicate(b, geom=rueda)
        nuevas = [g for g in dup['geom'] if isinstance(g, bmesh.types.BMFace)]
        bmesh.ops.delete(b, geom=rueda, context='FACES')
        nb = bmesh.new()
        mapa = {}
        for fc in nuevas:
            x, y = en_rueda(fc.calc_center_median())
            vs = []
            for v in fc.verts:
                if v not in mapa:
                    p = v.co
                    mapa[v] = nb.verts.new((x + (p.x - x) * .87, y + (p.y - y) * f, ZC + (p.z - ZC) * f))
                vs.append(mapa[v])
            try:
                nb.faces.new(vs)
            except ValueError:
                pass
        bmesh.ops.delete(b, geom=[g for g in dup['geom'] if isinstance(g, bmesh.types.BMVert)], context='VERTS')
        me = bpy.data.meshes.new('rueda_' + o.name)
        nb.to_mesh(me); nb.free()
        r = bpy.data.objects.new('rueda_' + o.name, me)
        me.materials.append(o.material_slots[0].material)
        bpy.context.scene.collection.objects.link(r)
    b.to_mesh(o.data); b.free(); o.data.update()

# Llanta generada: anillo de revolución con flancos redondeados.
goma = bpy.data.materials.new('goma')
b = bmesh.new()
w = ancho / 2; ri = 8.6
perfil = [(-w, ri), (-w * .98, r_llanta * .86), (-w * .8, r_llanta * .985), (-w * .45, r_llanta),
          (w * .45, r_llanta), (w * .8, r_llanta * .985), (w * .98, r_llanta * .86), (w, ri)]
lados = 22
for x, y in centros:
    s = 1 if x > 33 else -1
    anillos = []
    for i in range(lados):
        t = 2 * math.pi * i / lados
        anillos.append([b.verts.new((x + s * d, y + r * math.cos(t), ZC + r * math.sin(t))) for d, r in perfil])
    for i in range(lados):
        a, c = anillos[i], anillos[(i + 1) % lados]
        for j in range(len(perfil) - 1):
            b.faces.new((a[j], a[j + 1], c[j + 1], c[j]))
# Labio del rin: anillo plano redondo (el barril original se rompe al reducirlo).
aro = bmesh.new()
for x, y in centros:
    s = 1 if x > 33 else -1
    xa = x + s * w * .97
    A = [aro.verts.new((xa, y + r * math.cos(2 * math.pi * i / lados), ZC + r * math.sin(2 * math.pi * i / lados))) for i in range(lados) for r in (6.9, 8.8)]
    for i in range(lados):
        j = (i + 1) % lados
        aro.faces.new((A[2 * i], A[2 * i + 1], A[2 * j + 1], A[2 * j]))
ma = bpy.data.meshes.new('aro'); aro.to_mesh(ma); aro.free()
ma.materials.append(bpy.data.materials.new('aro'))
bpy.context.scene.collection.objects.link(bpy.data.objects.new('aro', ma))
me = bpy.data.meshes.new('llanta'); b.to_mesh(me); b.free()
me.materials.append(goma)
ll = bpy.data.objects.new('llanta', me); bpy.context.scene.collection.objects.link(ll)
print('ajuste: radio llanta', round(r_llanta * k_m, 3), 'm, rin', round(9.0 * k_m, 3), 'm')

# --- 6. emblemas ----------------------------------------------------------------
# Aro de ~15 cm con la barra horizontal, plano, 1 cm delante de la superficie que
# encuentra un rayo en el eje (sin contar vidrios). Se crea aquí para que lo
# bajen y lo angosten igual que la carrocería; el ancho se precompensa.
XE = (XI + XD) / 2
em = bmesh.new()
for z0, y0, sentido in ((38.1, 200.0, -1), (43.0, -150.0, 1)):
    hit = arbol.ray_cast(Vector((XE, y0, z0)), Vector((0, sentido, 0)), 400)[0]
    ye = hit.y - sentido * .4
    R1, R0 = 3.0, 2.35
    q = lambda x, z: em.verts.new((XE + x / .925, ye, z0 + z))
    n = 28
    A = [(q(R0 * math.cos(2 * math.pi * i / n), R0 * math.sin(2 * math.pi * i / n)),
          q(R1 * math.cos(2 * math.pi * i / n), R1 * math.sin(2 * math.pi * i / n))) for i in range(n)]
    for i in range(n):
        a, c = A[i], A[(i + 1) % n]
        em.faces.new((a[0], a[1], c[1], c[0]))
    bw, bh = 4.1, .8
    em.faces.new((q(-bw, -bh), q(bw, -bh), q(bw, bh), q(-bw, bh)))
    print('ajuste: emblema en y', round(ye, 2), 'z', z0)
mem = bpy.data.meshes.new('emblema'); em.to_mesh(mem); em.free()
mem.materials.append(bpy.data.materials.new('emblema'))
bpy.context.scene.collection.objects.link(bpy.data.objects.new('emblema', mem))

# --- 4. bajar la carrocería -----------------------------------------------------
resto = [o for o in bpy.data.objects if o.type == 'MESH' and len(o.data.polygons) and not o.name.startswith(('rueda_', 'llanta', 'aro'))]
techo = max(v.co.z for o in resto for v in o.data.vertices)
bajar = techo - ((ZC - r_llanta) + 1.80 / k_m)
if bajar > 0:
    for o in resto:
        o.data.transform(Matrix.Translation((0, 0, -bajar)))
print('ajuste: carrocería bajada', round(bajar * k_m, 3), 'm')

# --- 5. angostar ----------------------------------------------------------------
XC = (XI + XD) / 2
for o in [o for o in bpy.data.objects if o.type == 'MESH' and len(o.data.polygons)]:
    o.data.transform(Matrix.Translation((XC, 0, 0)) @ Matrix.Diagonal((.925, 1, 1, 1)) @ Matrix.Translation((-XC, 0, 0)))

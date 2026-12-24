# Ajuste del BYD Dolphin (malla de Nazh Design, 430 mil caras).
# La malla trae un solo material y el color va por cara en un atributo de
# vértice con siete tonos: azul (pintura), negro (vidrios, llantas, plásticos,
# capó y techo del bitono), gris medio (rines, molduras, panel frontal y letras
# BYD), gris claro (todo el interior y algunos cromos), blanco (faros) y dos
# rojos (stops). Aquí se parte en piezas por tono, isla conectada, posición y
# visibilidad desde afuera, y se les pone un material con el nombre de la pieza.
# Coordenadas de trabajo: metros con el carro a 4,125 m, x desde el centro
# (+x es la izquierda del carro, el timón viene a la derecha), y desde la
# punta delantera hacia atrás, z desde el suelo.
import bmesh, math, os
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

objs = [o for o in bpy.data.objects if o.type == 'MESH' and len(o.data.polygons)]
for x in bpy.context.view_layer.objects:
    x.select_set(False)
for x in objs:
    x.select_set(True)
bpy.context.view_layer.objects.active = objs[0]
bpy.ops.object.join()
o = objs[0]
o.name = 'dolphin'
me = o.data

# Color de cada cara (todas las esquinas de una cara traen el mismo).
at = me.color_attributes[0]
C = np.empty(len(at.data) * 4, dtype=np.float32)
at.data.foreach_get('color', C)
C = C.reshape(-1, 4)
L0 = np.empty(len(me.polygons), dtype=np.int64)
me.polygons.foreach_get('loop_start', L0)
RGB = np.round(C[L0, :3] * 255).astype(int)
TONOS = {(58, 133, 188): 'azul', (0, 0, 0): 'negro', (128, 128, 128): 'gris',
         (188, 188, 188): 'claro', (255, 255, 255): 'blanco', (235, 27, 35): 'rojo', (136, 0, 21): 'vino'}
tono = [TONOS.get(tuple(c), 'claro') for c in RGB]

V = np.empty(len(me.vertices) * 3)
me.vertices.foreach_get('co', V)
V = V.reshape(-1, 3)
Y0 = V[:, 1].min()
K = 4.125 / (V[:, 1].max() - Y0)
XC = (V[:, 0].min() + V[:, 0].max()) / 2
def a_m(p):
    return np.array([(p[0] - XC) * K, (p[1] - Y0) * K, p[2] * K])
def de_m(x, y, z):
    return Vector((x / K + XC, y / K + Y0, z / K))

bm = bmesh.new()
bm.from_mesh(me)
bm.faces.ensure_lookup_table()
nf = len(bm.faces)
FC = np.array([f.calc_center_median()[:] for f in bm.faces])
FM = (FC - [XC, Y0, 0]) * K
AR = np.array([f.calc_area() for f in bm.faces]) * K * K
NO = np.array([f.normal[:] for f in bm.faces])

# Islas conectadas.
isla = np.full(nf, -1, dtype=np.int64)
n_isla = 0
for f in bm.faces:
    if isla[f.index] >= 0:
        continue
    pila = [f]
    isla[f.index] = n_isla
    while pila:
        g = pila.pop()
        for e in g.edges:
            for h in e.link_faces:
                if isla[h.index] < 0:
                    isla[h.index] = n_isla
                    pila.append(h)
    n_isla += 1
miembros = [[] for _ in range(n_isla)]
for i, j in enumerate(isla):
    miembros[j].append(i)

# Visibilidad desde afuera: fracción de caras de muestra con algún rayo que
# sale sin tocar nada (los vidrios cuentan como opacos).
bvh = BVHTree.FromBMesh(bm)
dirs = []
for i in range(26):
    z = 1 - 2 * (i + 0.5) / 26
    r = math.sqrt(1 - z * z)
    t = i * 2.39996
    dirs.append(Vector((r * math.cos(t), r * math.sin(t), z)))
rng = np.random.default_rng(0)
def visible(caras):
    m = caras if len(caras) <= 10 else rng.choice(caras, 10, replace=False)
    v = 0
    for f in m:
        p = Vector(FC[f])
        for d in dirs:
            if bvh.ray_cast(p + d * 1e-5, d)[0] is None:
                v += 1
                break
    return v / len(m)

RUEDAS = [0.7075, 3.399]   # y de los ejes; centro de rueda a 0,3435 m del suelo
def en_rueda(caras):
    # Todos los vértices de la isla dentro del cilindro de una rueda.
    P = (np.array([v.co[:] for f in caras for v in bm.faces[f].verts]) - [XC, Y0, 0]) * K
    if (np.abs(P[:, 0]) < 0.6).any():
        return False
    for yc in RUEDAS:
        if (np.hypot(P[:, 1] - yc, P[:, 2] - 0.3435) < 0.35).all():
            return True
    return False
def en_cabina(lo, hi):
    return (np.abs(lo[0]) < 0.92 and np.abs(hi[0]) < 0.92 and lo[1] > 0.85 and hi[1] < 3.75
            and lo[2] > 0.2 and hi[2] < 1.5)

clase = [None] * nf
letras = []
for j, caras in enumerate(miembros):
    caras = np.array(caras)
    P = FM[caras]
    lo, hi = P.min(0), P.max(0)
    area = AR[caras].sum()
    cuenta = {}
    for f in caras:
        cuenta[tono[f]] = cuenta.get(tono[f], 0) + 1
    t = max(cuenta, key=cuenta.get)
    vis = visible(caras)
    oculto = vis <= 0.15
    nz = (NO[caras, 2] * AR[caras]).sum() / max(area, 1e-12)
    densidad = len(caras) / max(area, 1e-9)
    tipo_vidrio = (t == 'negro' and area > 0.05 and lo[2] > 0.95 and hi[2] > 1.2 and densidad < 2100
                   and not (lo[1] > 3.3 and hi[2] > 1.5) and nz > -0.95)
    if np.abs(lo[0]) > 0.6 and np.abs(hi[0]) > 0.6 and lo[0] * hi[0] > 0 and hi[2] < 0.72 and en_rueda(caras):
        c = None if oculto else {'negro': 'rueda_llanta', 'gris': 'rueda_rin'}.get(t, 'rueda_claro')
    elif t == 'gris' and -0.16 < lo[0] and hi[0] < 0.135 and lo[1] > 0.15 and hi[1] < 0.2 and lo[2] > 0.755 and hi[2] < 0.835 and area < 0.006:
        c = 'emblema'
        letras.extend(caras.tolist())
    elif oculto:
        if tipo_vidrio:
            c = None   # capa interior de los vidrios dobles
        elif en_cabina(lo, hi) and t in ('claro', 'negro', 'gris') and area > 0.1:
            c = 'interior_oscuro' if t == 'negro' else 'interior'
        else:
            c = None
    elif t == 'azul':
        c = 'pintura'
    elif t == 'negro':
        if tipo_vidrio:
            c = 'vidrio'
        elif (lo[2] + hi[2]) / 2 > 0.95 or lo[2] > 0.85:
            # Capó, techo, parales y marcos: gris oscuro del bitono. Los paneles
            # grandes van aparte para que el nivel lejano los conserve.
            c = 'bitono_grande' if area > 0.1 else 'bitono'
        else:
            c = 'plastico'
    elif t == 'gris':
        if lo[1] < 0.2 and abs(lo[0]) < 0.48 and hi[0] < 0.48 and lo[2] > 0.7 and hi[2] < 0.89:
            c = 'panel'
        else:
            c = 'cromo'
    elif t == 'claro':
        if lo[1] < 1.0 and lo[2] > 0.95:
            c = 'plastico'   # plumillas
        elif lo[1] > 3.8 and lo[2] > 0.7 and hi[2] < 0.85:
            c = 'plastico'   # manija del portón
        elif en_cabina(lo, hi) and abs(hi[0]) < 0.8 and abs(lo[0]) < 0.8:
            c = 'interior'
        else:
            c = 'cromo'
    elif t == 'blanco':
        c = 'faro'
    elif t == 'rojo':
        c = 'stop'
    else:
        c = 'stop_oscuro'
    for f in caras:
        clase[f] = c
if os.environ.get('DEPURAR'):
    for c in sorted({c for c in clase if c}):
        sel = np.array([x == c for x in clase])
        print('ajuste: clase', c, int(sel.sum()), np.round(FM[sel].min(0), 2), np.round(FM[sel].max(0), 2))
# Direccional delantera: punta exterior de cada faro.
for f in range(nf):
    if clase[f] == 'faro' and abs(FM[f, 0]) > 0.675:
        clase[f] = 'direccional'

# Vidrios: el juego los pinta solo por la cara de afuera; se voltean las caras
# que miran hacia adentro del carro.
centro = Vector(de_m(0, 2.0, 0.85))
voltear = [bm.faces[f] for f in range(nf) if clase[f] == 'vidrio' and
           Vector(NO[f]).dot(Vector(FC[f]) - centro) < 0]
bmesh.ops.reverse_faces(bm, faces=voltear)

# Emblema trasero: copia de las letras BYD del frente, girada y puesta en el
# centro del portón, debajo de la barra de luces (como en el carro real).
Lc = FC[letras].mean(0)
def superficie(p, d):
    h = bvh.ray_cast(p, d)
    return h[0], h[1]
pan = [f for f in range(nf) if clase[f] == 'panel' and np.linalg.norm(FC[f] - Lc) < 0.15 / K]
nf_ = Vector(sum((Vector(NO[f]) * AR[f] * (1 if NO[f][1] < 0 else -1) for f in pan), Vector()))
nf_.normalize()
pr, nr = superficie(de_m(0, 4.6, 0.895), Vector((0, -1, 0)))
if nr.y < 0:
    nr = -nr
# La malla trae el timón a la derecha y al final se espeja entera (ver abajo);
# las letras se espejan antes sobre su centro para que sigan diciendo BYD.
vl = {v for f in letras for v in bm.faces[f].verts}
for v in vl:
    v.co.x = 2 * Lc[0] - v.co.x
bmesh.ops.reverse_faces(bm, faces=[bm.faces[f] for f in letras])
R1 = Matrix.Rotation(math.pi, 4, 'Z')
n1 = (R1 @ nf_.to_4d()).to_3d()
R2 = n1.rotation_difference(nr).to_matrix().to_4x4()
copia = bmesh.ops.duplicate(bm, geom=[bm.faces[f] for f in letras])
nuevas = [g for g in copia['geom'] if isinstance(g, bmesh.types.BMFace)]
vn = [g for g in copia['geom'] if isinstance(g, bmesh.types.BMVert)]
M = Matrix.Translation(pr) @ R2 @ R1 @ Matrix.Translation(-Vector(Lc))
for v in vn:
    v.co = M @ v.co
fondo = min((v.co - pr).dot(nr) for v in vn)
for v in vn:
    v.co -= nr * (fondo + 0.004 / K)
print('ajuste: letras BYD', len(letras), 'caras; frente normal', tuple(round(x, 2) for x in nf_),
      'portón', tuple(round(x, 2) for x in pr), tuple(round(x, 2) for x in nr))

# Materiales por pieza.
nombres = sorted({c for c in clase if c}) + ['emblema_atras']
me.materials.clear()
for n in nombres:
    me.materials.append(bpy.data.materials.get(n) or bpy.data.materials.new(n))
borrar = []
bm.faces.ensure_lookup_table()
for f in range(nf):
    if clase[f] is None:
        borrar.append(bm.faces[f])
    else:
        bm.faces[f].material_index = nombres.index(clase[f])
for g in nuevas:
    g.material_index = nombres.index('emblema_atras')
bmesh.ops.delete(bm, geom=borrar, context='FACES')
# Ancho: la malla sale 1,905 m de carrocería contra 1,770 m del carro real
# (batalla, largo y alto sí calzan). Se angosta todo en x desde el centro y a
# la vez se espeja para pasar el timón a la izquierda. Se hace aquí y no con
# "espejar" porque el conversor no invierte el orden de los triángulos y los
# vidrios, que el juego pinta por una sola cara, quedarían mirando adentro.
bmesh.ops.transform(bm, matrix=Matrix.Translation((XC, 0, 0)) @ Matrix.Diagonal((-0.929, 1, 1, 1)) @ Matrix.Translation((-XC, 0, 0)), verts=bm.verts)
bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
bm.to_mesh(me)
bm.free()
me.update()
activar(o)
bpy.ops.object.mode_set(mode='EDIT')
bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.mesh.separate(type='MATERIAL')
bpy.ops.object.mode_set(mode='OBJECT')
for x in bpy.data.objects:
    if x.type == 'MESH' and len(x.data.polygons):
        mi = np.empty(len(x.data.polygons), dtype=np.int64)
        x.data.polygons.foreach_get('material_index', mi)
        m = x.data.materials[int(mi[0])]
        x.data.materials.clear()
        x.data.materials.append(m)
        x.data.polygons.foreach_set('material_index', np.zeros(len(mi), dtype=np.int64))
        x.name = m.name
        print('ajuste: pieza', x.name, len(x.data.polygons))

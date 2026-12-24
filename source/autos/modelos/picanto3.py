# Ajuste del Kia Picanto JA (malla de niev, copia reducida con meshopt).
# La malla viene en cientos de trozos sueltos (paneles, rejillas, marcos) y
# la reducción fuerte del nivel lejano, hecha sobre todo junto, se come el
# capó y deja picos. Para el nivel lejano se arman copias aparte ("lejos_*"):
# se separan por islas, se botan las diminutas y cada isla se reduce según su
# área. Las reglas "^lejos_" del JSON solo se usan en el nivel lejano
# ("tris":0) y no se vuelven a reducir ("lejos":1).

# Emblemas de Kia (logotipo 2021) adelante y atrás: vienen en el material
# Color_M02 junto con otras letras. Se separan a un objeto propio con material
# "Emblema" para no reducirlos, y se adelantan 4 mm sobre la lámina para que
# la pintura reducida no los tape.
import bmesh
for o in [o for o in bpy.data.objects if o.type == 'MESH' and o.material_slots and o.material_slots[0].material
          and o.material_slots[0].material.name == 'Color_M02']:
    b = bmesh.new(); b.from_mesh(o.data); b.verts.ensure_lookup_table()
    visto = set(); elegidas = []
    for v0 in b.verts:
        if v0.index in visto: continue
        pila = [v0]; isla = []; visto.add(v0.index)
        while pila:
            v = pila.pop(); isla.append(v)
            for e in v.link_edges:
                w = e.other_vert(v)
                if w.index not in visto: visto.add(w.index); pila.append(w)
        P = np.array([list(v.co) for v in isla]); c = (P.min(0) + P.max(0)) / 2
        if abs(c[0] - 1.09) < 0.15 and (c[1] < 0.3 or c[1] > 3.9) and c[2] > 0.8:
            d = -0.004 if c[1] < 0.3 else 0.004
            for v in isla: v.co.y += d
            elegidas += [f.index for v in isla for f in v.link_faces]
    b.to_mesh(o.data); b.free(); o.data.update()
    elegidas = set(elegidas)
    activar(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='DESELECT'); bpy.ops.object.mode_set(mode='OBJECT')
    for i in elegidas: o.data.polygons[i].select = True
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.separate(type='SELECTED'); bpy.ops.object.mode_set(mode='OBJECT')
    emblema = o.material_slots[0].material.copy(); emblema.name = 'Emblema'
    for x in bpy.context.selected_objects:
        if x is not o:
            x.name = 'emblema'; x.material_slots[0].material = emblema
            print('emblemas', len(x.data.polygons), 'caras; quedan', len(o.data.polygons), 'en Color_M02')

def grupo(sufijos):
    return [o for o in bpy.data.objects if o.type == 'MESH' and len(o.data.polygons) and not o.name.startswith('lejos_')
            and any(s.material and any(s.material.name.endswith(x) for x in sufijos) for s in o.material_slots)]

def unir(lista):
    for x in bpy.context.view_layer.objects: x.select_set(False)
    for x in lista: x.select_set(True)
    bpy.context.view_layer.objects.active = lista[0]
    if len(lista) > 1: bpy.ops.object.join()
    return lista[0]

def lejos(nombre, sufijos, meta, area_min, minimo, filtro=None):
    origen = grupo(sufijos)
    copias = []
    for o in origen:
        c = o.copy(); c.data = o.data.copy(); bpy.context.scene.collection.objects.link(c); copias.append(c)
    c = unir(copias)
    activar(c)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.separate(type='LOOSE'); bpy.ops.object.mode_set(mode='OBJECT')
    partes = list(bpy.context.selected_objects)
    area = {p: sum(f.area for f in p.data.polygons) for p in partes}
    def centro(p):
        P = np.array([list(v.co) for v in p.data.vertices]); return (P.min(0) + P.max(0)) / 2
    vivas = [p for p in partes if area[p] >= area_min and (filtro is None or filtro(centro(p)))]
    for p in partes:
        if p not in vivas: bpy.data.objects.remove(p)
    total = sum(area[p] for p in vivas)
    for p in vivas:
        p.data.calc_loop_triangles(); t = len(p.data.loop_triangles)
        q = max(minimo, meta * area[p] / total)
        if q < t:
            m = p.modifiers.new('r', 'DECIMATE'); m.ratio = q / t; m.use_collapse_triangulate = True
            activar(p); bpy.ops.object.modifier_apply(modifier='r')
    c = unir(vivas); c.name = nombre
    for s in c.material_slots: s.material = origen[0].material_slots[0].material
    c.data.calc_loop_triangles()
    print('lejos', nombre, len(partes), 'islas,', len(vivas), 'quedan,', len(c.data.loop_triangles), 'triángulos')

lejos('lejos_chapa', ['_Titanium_Grey'], 380, 0.002, 6)
lejos('lejos_negro', ['_Grille1', '_WindowsTrims', '_Black1', '_UnderCarrier', '_Grille2'], 160, 0.05, 4)
lejos('lejos_faro_del', ['_HeadLightsBase'], 30, 0.08, 4, lambda c: c[1] < 1.0)
# El material de los stops tiene también un trozo en el tablero: solo la cola.
lejos('lejos_faro_tras', ['_DarkRed1'], 40, 0.04, 4, lambda c: c[1] > 3.3)

# Ajuste de prado150 (Toyota Land Cruiser Prado J150, 2010-2013).
# 1. La malla viene 5 % más ancha y 2 % más baja que el carro real frente al
#    largo: se corrige el ancho (x 0.96) y el alto (z 1.017) para calzar con la
#    ficha (1.885 de ancho, 1.845 de alto, vía 1.585).
# 2. El reflector cromado de la calavera inferior (chrome03) se parte: arriba
#    direccional, la franja de abajo reversa. Del marco chrome1 sale el
#    tercer stop (lo más alto).
import bmesh
M = Matrix.Diagonal((0.96, 1.0, 1.017, 1.0))
for o in bpy.data.objects:
    if o.type == 'MESH':
        o.data.transform(M)

def partir(nombre, cond, nuevo):
    o = bpy.data.objects.get(nombre)
    if o is None:
        print('AJUSTE: no existe', nombre); return
    activar(o)
    bpy.ops.object.mode_set(mode='EDIT')
    bm = bmesh.from_edit_mesh(o.data)
    for f in bm.faces:
        c = f.calc_center_median()
        f.select_set(bool(cond(c)))
    bmesh.update_edit_mesh(o.data)
    n = sum(f.select for f in bm.faces)
    if n:
        bpy.ops.mesh.separate(type='SELECTED')
    bpy.ops.object.mode_set(mode='OBJECT')
    nuevos = [x for x in bpy.context.selected_objects if x != o]
    for x in nuevos:
        x.name = nuevo
    print('AJUSTE:', nombre, '->', nuevo, n, 'caras')

# Altura en mm de la malla original, ya escalada por 1.017.
partir('chrome03_chrome_0', lambda c: c.z < 180 * 1.017, 'reversa_trasera')
partir('chrome1_chrome_0', lambda c: c.z > 780 * 1.017 and abs(c.x) < 400, 'tercer_stop')

# El reflector de los cocuyos del bumper trasero queda detrás del vidrio rojo:
# fuera, para que no se asome blanco al reducir.
partir('reversa_trasera', lambda c: c.z < 0, 'reflector_bumper')

# 3. La malla viene en trozos con vértices repetidos: soldar a medio milímetro
#    antes de reducir. Sin esto el colapso deshace los rines (probado: soldar y
#    colapsar a 450 caras conserva los seis rayos dobles; disolver caras
#    planas o remallar los rompe). Solo rines y marcos negros de ventanas:
#    en el resto soldar impide llegar a la meta de triángulos.
for o in list(bpy.data.objects):
    if o.type != 'MESH' or not o.name.startswith(('silver_', 'silver03_', 'silver06_', 'silver09_', 'black')):
        continue
    b = bmesh.new(); b.from_mesh(o.data)
    bmesh.ops.remove_doubles(b, verts=b.verts, dist=0.5)
    b.to_mesh(o.data); b.free(); o.data.update()

# 4. Las llantas originales no aguantan la reducción y se cambian por las lisas
#    del conversor ("llantas"). Para que ejes, vía y radio sigan saliendo de la
#    llanta real (no del rin), cada llanta deja un triángulo sin área en la
#    diagonal de su caja: no se ve y marca la medida.
for i, n in enumerate(('gum3_gum_0', 'gum11_gum_0', 'gum15_gum_0', 'gum19_gum_0')):
    o = bpy.data.objects[n]
    P = np.array([v.co[:] for v in o.data.vertices])
    a, b = P.min(0), P.max(0)
    me = bpy.data.meshes.new('marca_rueda%d' % i)
    me.from_pydata([tuple(a), tuple(b), tuple((a + b) / 2)], [], [(0, 1, 2)])
    x = bpy.data.objects.new('marca_rueda%d' % i, me)
    bpy.context.scene.collection.objects.link(x)
